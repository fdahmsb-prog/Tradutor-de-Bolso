// Função do Vercel: POST /api/translate  { text, src: "pt", targets: ["en","ja",...] }
// Com a variável ANTHROPIC_API_KEY configurada no Vercel, usa o Claude (tradução natural + pronúncia + dica).
// Sem a chave, usa o MyMemory (gratuito, só a tradução).

const { BY } = require('../langs.js');
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5';

async function viaClaude(text, src, targets) {
  const short = text.length <= 220;
  const prompt =
    'You are a professional interpreter. Translate the text below, written in ' + BY[src].en + ', into: ' +
    targets.map(l => BY[l].en + ' (code "' + l + '")').join('; ') + '.\n' +
    'Rules: natural translation, the way a native speaker would say it, not word-for-word. If it is a single word, translate the word. ' +
    'Silently fix small speech-recognition or OCR errors when the meaning is obvious. Use the target language\'s own script.\n' +
    (short
      ? 'For each target that is NOT Portuguese, add "pron": an approximate pronunciation written with Brazilian Portuguese spelling and sounds ' +
        '(so a Brazilian can read it aloud), syllables separated by hyphens, stressed syllable with an accent mark. For Portuguese, "pron" is "".\n' +
        'Add "note": one short tip IN BRAZILIAN PORTUGUESE about usage, formality or another common way to say it; or "" if nothing useful.\n'
      : 'This is a long text: keep the paragraphs and line breaks of the original. "pron" and "note" must be "".\n') +
    'Reply ONLY with JSON: {"outs":[{"lang":"<code>","text":"...","pron":"...","note":"..."}]} in this order: ' +
    targets.join(', ') + '.\n\nText: """' + text + '"""';

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({ model: MODEL, max_tokens: short ? 1200 : 8000, messages: [{ role: 'user', content: prompt }] })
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
  const pieces = text.match(/[\s\S]{1,450}(?=\s|$)|[\s\S]{1,450}/g) || [text];
  for (const l of targets) {
    let acc = '';
    for (const p of pieces) {
      const u = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(p.trim()) + '&langpair=' + BY[src].mm + '|' + BY[l].mm;
      const r = await fetch(u);
      const j = await r.json();
      acc += (acc ? ' ' : '') + ((j.responseData && j.responseData.translatedText) || '');
    }
    outs.push({ lang: l, text: acc, pron: '', note: '' });
  }
  return outs;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Use POST' }); return; }
  try {
    let body = req.body;
    if (typeof body === 'string') body = JSON.parse(body || '{}');
    const text = String((body && body.text) || '').slice(0, 4000).trim();
    const src = body && body.src;
    const targets = Array.isArray(body && body.targets) ? body.targets.filter(l => BY[l] && l !== src).slice(0, 4) : [];
    if (!text || !BY[src] || !targets.length) { res.status(400).json({ error: 'Pedido inválido' }); return; }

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
