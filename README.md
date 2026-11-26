# Tradutor de Bolso

Fale uma palavra ou frase em **português, inglês ou espanhol** e o app traduz, mostra a pronúncia aproximada e lê em voz alta.

- Português → inglês, espanhol ou os dois ao mesmo tempo
- Inglês ou espanhol → português
- Botão ⇄ para inverter as línguas numa conversa
- Histórico das frases recentes, opção de falar devagar
- Roda no celular e no computador, e pode ser instalado como app (botão **Instalar**)

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app (tela, microfone, voz) |
| `api/translate.js` | Função do Vercel que faz a tradução |
| `manifest.json`, `sw.js`, `icon*.png`, `apple-touch-icon.png`, `icon.svg` | Instalação como app no celular e no computador |

## Tradução

- **Sem configurar nada:** usa o MyMemory (gratuito, cerca de 5.000 caracteres por dia). Traz só a tradução.
- **Com o Claude (melhor):** no Vercel, vá em *Settings → Environment Variables* e crie `ANTHROPIC_API_KEY` com a sua chave de <https://console.anthropic.com>. Depois faça *Redeploy*. A tradução fica mais natural e vem com pronúncia e dica de uso.

## Microfone

O reconhecimento de voz é do próprio navegador: funciona no **Chrome** e no **Edge** (computador e Android) e no Safari do iPhone. Se não houver microfone, dá para digitar.
O site precisa estar em `https://` (o Vercel já entrega assim).

## Instalar como app

- **Android (Chrome):** botão **Instalar** no topo, ou menu ⋮ → *Instalar app*.
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
- **Computador (Chrome ou Edge):** botão **Instalar** no topo, ou o ícone de instalar na barra de endereço.

No celular o microfone ouve uma frase e para sozinho na pausa; no computador ele ouve até você tocar de novo.
