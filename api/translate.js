// Função do Vercel: POST /api/translate  { text, src, targets: ["en","es"] }
// Com a variável ANTHROPIC_API_KEY configurada no Vercel, usa o Claude (tradução natural + pronúncia + dica).
// Sem a chave, usa o MyMemory (gratuito, só a tradução).

const NAMES = { pt: 'português do Brasil', en: 'inglês americano', es: 'espanhol (neutro, latino-americano)' };
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5';

async function viaClaude(text, src, targets) {
  const prompt =
    'Você é um intérprete. Traduza o texto abaixo, escrito em ' + NAMES[src] + ', para: ' +
    targets.map(l => NAMES[l] + ' (código "' + l + '")').join(' e ') + '.\n' +
    'Regras: tradução natural, como um nativo diria, não literal. Se for uma palavra solta, traduza a palavra. ' +
    'Corrija pequenos erros de reconhecimento de voz se o sentido for óbvio.\n' +
    'Para cada idioma de destino que NÃO seja português, inclua "pron": a pronúncia aproximada escrita com sons do ' +
    'português brasileiro, sílabas separadas por hífen e a sílaba tônica com acento. Para português, "pron" é "".\n' +
    '"note": uma dica curta em português (uma frase) sobre uso, formalidade ou outra forma de dizer; ou "".\n' +
    'Responda SOMENTE com JSON: {"outs":[{"lang":"en","text":"...","pron":"...","note":"..."}]} na ordem: ' +
    targets.join(', ') + '.\n\nTexto: """' + text + '"""';

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({ model: MODEL, max_tokens: 600, messages: [{ role: 'user', content: prompt }] })
  });
  if (!r.ok) throw new Error('claude ' + r.status);
  const j = await r.json();
  const raw = (j.content || []).map(c => c.text || '').join('');
  const m = raw.match(/\{[\s\S]*\}/);
  const data = JSON.parse(m ? m[0] : raw);
  return data.outs;
}

async function viaMyMemory(text, src, targets) {
  const outs = [];
  for (const l of targets) {
    const u = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + src + '|' + l;
    const r = await fetch(u);
    const j = await r.json();
    outs.push({ lang: l, text: (j.responseData && j.responseData.translatedText) || '', pron: '', note: '' });
  }
  return outs;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Use POST' }); return; }
  try {
    let body = req.body;
    if (typeof body === 'string') body = JSON.parse(body || '{}');
    const text = String((body && body.text) || '').slice(0, 1000).trim();
    const src = body && body.src;
    const targets = Array.isArray(body && body.targets) ? body.targets.filter(l => NAMES[l] && l !== src) : [];
    if (!text || !NAMES[src] || !targets.length) { res.status(400).json({ error: 'Pedido inválido' }); return; }

    let outs;
    if (process.env.ANTHROPIC_API_KEY) {
      try { outs = await viaClaude(text, src, targets); }
      catch (e) { outs = await viaMyMemory(text, src, targets); }
    } else {
      outs = await viaMyMemory(text, src, targets);
    }
    res.status(200).json({ outs });
  } catch (e) {
    res.status(500).json({ error: 'Falha na tradução' });
  }
};
