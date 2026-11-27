// Função do Vercel: POST /api/ocr  { image: "data:image/jpeg;base64,...", lang: "pt"|"en"|"es" }
// Lê o texto de uma foto com o Claude (precisa da variável ANTHROPIC_API_KEY).
// Sem a chave responde 501 e o app lê a foto no próprio aparelho (Tesseract).

const { BY } = require('../langs.js');
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5';

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Use POST' }); return; }
  if (!process.env.ANTHROPIC_API_KEY) { res.status(501).json({ error: 'sem chave' }); return; }
  try {
    let body = req.body;
    if (typeof body === 'string') body = JSON.parse(body || '{}');
    const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,(.+)$/.exec((body && body.image) || '');
    if (!m) { res.status(400).json({ error: 'Imagem inválida' }); return; }
    const lang = BY[body.lang] ? BY[body.lang].en : 'any language';

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4000,
        messages: [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } },
            { type: 'text', text: 'Transcribe exactly all readable text in this image (it is mostly in ' + lang + '), in its original script. ' +
              'Keep reading order and paragraph breaks. Do not translate, comment or describe the image. ' +
              'If there is no text, reply with an empty line.' }
          ]
        }]
      })
    });
    if (!r.ok) { res.status(502).json({ error: 'claude ' + r.status }); return; }
    const j = await r.json();
    const text = (j.content || []).map(c => c.text || '').join('').trim();
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: 'Falha ao ler a imagem' });
  }
};
