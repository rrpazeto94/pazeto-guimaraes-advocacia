# Pazeto & Guimarães — Advocacia Associada

Landing page do escritório de **Rafael Pazeto (OAB/ES 28.047)** e **Vitor Guimarães (OAB/ES 41.252)**.

Site estático (HTML + CSS + JS, sem build), hospedado na Vercel.

## Estrutura

- `index.html` — conteúdo: hero, áreas de atuação, advogados, como funciona, diferenciais, FAQ e contato
- `styles.css` — visual (azul-marinho + dourado, Fraunces + Inter)
- `script.js` — animações de rolagem, contadores, expansão das áreas, menu mobile e formulário

## Animações

Cada seção entra com fade + subida + desfoque ao rolar (`IntersectionObserver`, classe `.reveal`).
O hero tem animação de subida linha a linha, o letreiro de áreas rola em loop e a
linha do "Como funciona" se preenche conforme a rolagem.

## Configuração pendente

- **E-mail de contato:** hoje o formulário abre o e-mail para `contato@pazetoguimaraes.adv.br`
  (provisório). Trocar em `script.js` (`EMAIL_CONTATO`) e no `index.html` quando houver o oficial.
- **WhatsApp:** adicionar o número no `index.html` (seção de contato) quando definido.
- **Fotos:** os cartões dos advogados usam monograma (RP / VG). Para usar foto real,
  substituir o conteúdo de `.lawyer-photo` por `<img>`.
