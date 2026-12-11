# Pazeto & Guimarães — Advocacia Associada

Landing page do escritório de **Vitor Guimarães (OAB/ES 41.252)** e **Rafael Pazeto (OAB/ES 28.047)**.

Site estático (HTML + CSS + JS, sem build), hospedado na Vercel.
Paleta: verde-floresta profundo + creme + bronze. Logo: monograma P&G solto, sem moldura — P e G desenhados à mão em traço único, com o "&" em bronze itálico entre eles; as letras usam currentColor (verde no cabeçalho claro, creme no rodapé e no hero escuros). Arquivos da marca em `assets/`: `logo-emblema.svg` (só o monograma) e `logo-horizontal.svg` (monograma + nome, para fundos claros). Cabeçalho sempre claro, sem mudança de cor ao rolar.

## Estrutura (curta)

- Hero → letreiro de áreas → Atuação (6 cards compactos) → Advogados → Como funciona (faixa de 3 passos) → Contato → rodapé
- `index.html` — conteúdo
- `styles.css` — visual (Fraunces + Inter)
- `script.js` — animações de rolagem, contadores, menu mobile e formulário

## Animações

Cada seção entra com fade + subida + desfoque ao rolar (`IntersectionObserver`, classe `.reveal`).
O hero tem animação de subida linha a linha, o letreiro de áreas rola em loop e a
linha do "Como funciona" se preenche conforme a rolagem.

## Inspiração (pesquisa em 11/12/2026)

Detalhes trazidos dos sites de Mattos Filho, Pinheiro Neto, TozziniFreire, Machado Meyer, Demarest, Veirano, Baker McKenzie, Clifford Chance, Linklaters e White & Case: barra bronze curta acima dos eyebrows (Pinheiro Neto), cards de áreas numerados com seta (Machado Meyer), foto do sócio em quadro angular com filete bronze deslocado (Baker McKenzie — as fotos reais entram nesse mesmo quadro quando chegarem) e botão quadrado de voltar ao topo (Pinheiro Neto). Deliberadamente fora: seção de Insights e faixa de reconhecimentos — precisam de conteúdo real (artigos e prêmios) e não foram inventados.

- **E-mail de contato:** hoje o formulário abre o e-mail para `contato@pazetoguimaraes.adv.br`
  (provisório). Trocar em `script.js` (`EMAIL_CONTATO`) e no `index.html` quando houver o oficial.
- **WhatsApp:** adicionar o número no `index.html` (seção de contato) quando definido.
- **Fotos:** os cartões dos advogados usam monograma (RP / VG). Para usar foto real,
  substituir o conteúdo de `.lawyer-photo` por `<img>`.
