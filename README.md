# Guimarães & Pazeto — Advocacia Associada

Landing page do escritório de **Vitor Guimarães (OAB/ES 41.252)** e **Rafael Pazeto (OAB/ES 28.047)**.

Site estático (HTML + CSS + JS, sem build), hospedado na Vercel.
Paleta: verde-floresta profundo + creme + bronze. Logo: emblema em SVG desenhado à mão — arco-portal em bronze com losango no ápice e base dupla, monograma GP em traço único (o G é um arco com barra, o P é haste com bojo) e filete com losango na base; o mesmo símbolo aparece no cabeçalho, no rodapé, como marca d'água no hero e no favicon. Arquivos da marca em `assets/`: `logo-emblema.svg` (emblema sobre fundo verde) e `logo-horizontal.svg` (emblema + nome, para fundos claros). Cabeçalho sempre claro, sem mudança de cor ao rolar.

## Estrutura (curta)

- Hero → letreiro de áreas → Atuação (6 cards compactos) → Advogados → Como funciona (faixa de 3 passos) → Contato → rodapé
- `index.html` — conteúdo
- `styles.css` — visual (Fraunces + Inter)
- `script.js` — animações de rolagem, contadores, menu mobile e formulário

## Animações

Cada seção entra com fade + subida + desfoque ao rolar (`IntersectionObserver`, classe `.reveal`).
O hero tem animação de subida linha a linha, o letreiro de áreas rola em loop e a
linha do "Como funciona" se preenche conforme a rolagem.

## Configuração pendente

- **E-mail de contato:** hoje o formulário abre o e-mail para `contato@guimaraespazeto.adv.br`
  (provisório). Trocar em `script.js` (`EMAIL_CONTATO`) e no `index.html` quando houver o oficial.
- **WhatsApp:** adicionar o número no `index.html` (seção de contato) quando definido.
- **Fotos:** os cartões dos advogados usam monograma (RP / VG). Para usar foto real,
  substituir o conteúdo de `.lawyer-photo` por `<img>`.
