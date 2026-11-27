# Tradutor de Bolso

Traduza entre **38 idiomas** (português, inglês, espanhol, francês, italiano, alemão, japonês, coreano, chinês, russo, árabe, hindi e muitos outros) falando, digitando, **tirando foto** de um texto ou **abrindo um arquivo** (PDF, Word, texto ou imagem). O app mostra a pronúncia aproximada e lê a tradução em voz alta.

- Qualquer idioma → até 4 idiomas ao mesmo tempo, com busca por nome
- Botão ⇄ para inverter as línguas numa conversa
- **Câmera:** aponte para uma placa, cardápio ou documento e toque no botão redondo
- **Imagem:** foto da galeria, print, ou cole com Ctrl+V
- **Arquivo:** PDF (até 40 páginas; PDF escaneado lê as 5 primeiras), Word .docx, .txt, .srt, .html. No computador, dá para arrastar o arquivo para a página
- Histórico das frases recentes, opção de falar devagar
- Roda no celular e no computador, e pode ser instalado como app (botão **Instalar**)

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app (tela, microfone, voz) |
| `langs.js` | Lista de idiomas (para acrescentar um idioma, basta incluir uma linha aqui) |
| `api/translate.js` | Função do Vercel que faz a tradução (textos longos em partes) |
| `api/ocr.js` | Função do Vercel que lê o texto das fotos com o Claude |
| `vercel.json` | Libera câmera e microfone e dá mais tempo às funções |
| `manifest.json`, `sw.js`, `icon*.png`, `apple-touch-icon.png`, `icon.svg` | Instalação como app no celular e no computador |

## Tradução

- **Sem configurar nada:** usa o MyMemory (gratuito, cerca de 5.000 caracteres por dia). Traz só a tradução.
- **Com o Claude (melhor):** no Vercel, vá em *Settings → Environment Variables* e crie `ANTHROPIC_API_KEY` com a sua chave de <https://console.anthropic.com>. Depois faça *Redeploy*. A tradução fica mais natural e vem com pronúncia e dica de uso.

## Leitura de fotos

- **Com `ANTHROPIC_API_KEY`:** o Claude lê o texto da foto (melhor com letra pequena, foto torta ou manuscrito).
- **Sem a chave:** a leitura é feita no próprio aparelho com o Tesseract. Funciona bem com texto impresso, nítido e de perto. Na primeira vez baixa uns 10 MB.

## Microfone

O reconhecimento de voz é do próprio navegador: funciona no **Chrome** e no **Edge** (computador e Android) e no Safari do iPhone. Se não houver microfone, dá para digitar.
O site precisa estar em `https://` (o Vercel já entrega assim).

## Instalar como app

- **Android (Chrome):** botão **Instalar** no topo, ou menu ⋮ → *Instalar app*.
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
- **Computador (Chrome ou Edge):** botão **Instalar** no topo, ou o ícone de instalar na barra de endereço.

No celular o microfone ouve uma frase e para sozinho na pausa; no computador ele ouve até você tocar de novo.
