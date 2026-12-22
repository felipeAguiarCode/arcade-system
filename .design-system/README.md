# AFTERBURN — Millennium 2K Edition 4.0

Design system autoral para interfaces de corrida arcade. Esta edição busca a
linguagem dos consoles e jogos de corrida da virada do milênio (1999–2003):
placas cromadas, resina brilhante, vidro fumê, formas orbitais, menus elípticos,
renderizações CGI de carros e tipografia esportiva. O preto e o amarelo continuam
sendo a identidade principal; a prata metálica e os tons de aço completam a paleta.
Não copia uma interface ou assets de um jogo existente.

## Abrir o catálogo
Abra `index.html` em um navegador moderno. Não requer servidor, conta,
pagamento ou build. Os créditos são virtuais, e START abre a demonstração do HUD.
A biblioteca é um catálogo interativo, não um motor de corrida.

## Estrutura
- `index.html`: catálogo, tela de seleção de modos e exemplos interativos.
- `styles.css`: tokens canônicos no início, classes base e camada Millennium 2K.
- `app.js`: estados, eventos, demonstrações e preferências locais.
- `tokens.json`: tokens portáveis, acabamentos cromados e propriedades dos
  botões físicos.
- `assets/`: imagens originais e fontes web locais.
- `licenses/`: licenças de fontes abertas.
- `tests/core.test.cjs`: testes unitários em Node 18+.

## Paleta: Chrome 2K
- #101319 — asfalto/grafite.
- #202731 — superfície fumê.
- #303944 — superfície elevada.
- #7E8994 — contorno metálico.
- #FFDA30 — ação, foco de menu e seleção.
- #FFE25C — sinalização e destaque.
- #CDE2EF — prata de telemetria/frosted glass.
- #F6F8FC — texto.
- #80EDB2 / #FF9B9B — sucesso/erro (feedback semântico).

Night 2K é a variante mais escura, mantendo cromados frios e amarelo.
Os pares principais de texto e fundo foram conferidos acima de 4.5:1. Para
gradientes, imagens e novos estados, faça uma verificação visual no contexto; isso
não é uma auditoria completa WCAG.

## Acabamentos e formas
Os acabamentos `--chrome`, `--chrome-light`, `--lens-gold` e `--lens-dark`
compõem metal, resina, botões e barras. Use gradientes de brilho concentrados
na borda superior com transição na metade da peça. Alie cápsulas ovais a painéis
assimétricos e filetes inclinados. Não use a aparência cromada indiscriminadamente:
reserve-a para estruturas e controles. Dados permanecem em superfícies fumê.

## Tipografia
- **Barlow Condensed Bold Italic**: títulos, velocidade, posições e resultados.
- **Space Grotesk Bold**: marca, textos de menu técnico, rótulos e metadados.
- **Inter**: leitura, formulários e textos de suporte.
- **DM Mono**: números, tempos e coordenadas.

As fontes são incorporadas localmente sob SIL OFL 1.1. Espaçamento base 4 px;
radius de 8 px para painéis e 999 px para cápsulas; recorte angular de 12 px.

## Biblioteca
| Grupo | Componentes |
|---|---|
| Console front-end | Marca cromada, menu de modo, indicador de crédito, START, tela cheia, CRT opcional |
| Botões | Caps de resina amarela/prata/fumê, estados ativo/hover/pressionado/loading/disabled, tipos e tamanhos |
| Hardware | Botões elevados circulares e oblongos, colar cromado, curso visual, painel de testes |
| Badges | Classes, online, erro, recorde, filtros selecionáveis |
| Cards | Veículo, pista, desafio, indicadores e seletor de três veículos |
| Inputs | Text, select, textarea, radio, checkbox, switch, slider, stepper e erros |
| Navegação | Sidebar recolhível, tabs, segmented control, breadcrumb, paginação, menu contextual |
| Disclosure | Acordeon |
| Feedback | Toast, alertas, skeleton, empty state e progresso |
| Overlays | Modal, drawer, tooltip, busca |
| HUD | Posição, volta, tempo ilustrativo, velocímetro analógico/digital, gear, RPM, nitro, drift e minimapa |
| Dados | Ranking ordenável, XP, avatar e resultados |
| Motion | Nove transições e animações demonstráveis |
| Templates | Garagem, seleção de pista, resultados |

## Botões
- `.btn`: cápsula amarela com reflexo, face elevada, base e colar metálico.
- `.btn.secondary`: prata cromada.
- `.btn.ghost`: lente fumê.
- `.btn.info`: prata glacial.
- `.btn.danger`: tom de erro, somente para ações destrutivas.
- `.arcade-round`: botão circular de resina.
- `.hardware-silver`, `.hardware-gold`, `.hardware-black`: acabamentos.
- `.simulate-hover`, `.simulate-pressed`: amostras de estados.
- `--button-travel:5px` e `--button-transition:130ms cubic-bezier(.18,.82,.24,1)`:
  deslocamento físico visual e retorno. Em mobile, alguns controles têm curso menor.
- `disabled`: estado não interativo.

O painel CONTROL PANEL demonstra SHIFT, BOOST e BRAKE e atualiza um placar de
velocidade, marcha e entradas. SFX de botão é opcional e desligado inicialmente.
O som é sintetizado localmente com Web Audio, sem música.

## Motion
120 ms: microinterações; 220 ms: transições; 420 ms: ênfase.
Easing padrão: `cubic-bezier(.18,.82,.24,1)`.
- Fade/rise, Speed slide, Impact pop, Side in, Focus pulse, Error nudge.
- Chrome wipe (460 ms): entrada veloz de menu com inclinação angular.
- Lens lock (300 ms): estabilização da lente ao selecionar.
- Orbital sweep (520 ms): transição curva de tela.
Respeita redução de movimento do navegador e escolha manual.

## Atalhos
- M abre/fecha o catálogo, / pesquisa componentes, Esc fecha overlays.
- Setas nos seletores escolhem modos e carros sem loop.
- INSERT COIN adiciona crédito virtual; START abre HUD.
- CRT alterna scanlines; FULL SCREEN alterna tela cheia.

## Integrar ao jogo real
Copie CSS, os assets e o HTML dos componentes. `app.js` controla o catálogo;
adapte seus eventos ao motor real, pois não é uma biblioteca isolada de DOM.
Classes como `.console-shell`, `.arcade-mode`, `.arcade-round`, `.game-titlebar`,
`.garage-arena` e `.machine-choice` oferecem os padrões específicos de console.
Observe que a folha preserva camadas base de versões anteriores por
compatibilidade; a seção MILLENNIUM 2K contém o acabamento atual.

## Verificação
`node --test tests/core.test.cjs`: 11 testes de lógica passaram.
IDs, ARIA, âncoras, assets, sintaxe JavaScript, tokens, contrastes-base e
as definições das nove transições foram conferidos. Não havia executável Chromium
utilizável no ambiente, portanto valem uma validação visual e sonora no navegador
antes de integração ao jogo.

## Arte e fontes
Todas as artes de corrida e carros foram geradas para o design system usando
ImageGen integrado. Os modelos e dados são fictícios.

- `assets/cabinet.webp`: nova arte CGI 2K.
  Prompt: Wide 16:9 original key art for an imaginary 2000–2002 home-console arcade
  racing game menu, Japanese Y2K racing magazine aesthetic and early 128-bit-console
  3D CGI. Not a screenshot, no UI, no text, no logos. A vivid yellow and black
  original custom late-1990s Japanese-inspired FR sports coupe in right half of image,
  aerodynamic body kit, angular headlights, polished alloy wheels, chrome reflections,
  very low sporty stance, dynamic front three-quarter view, accelerating along a
  futuristic elevated urban expressway at dawn. Bright silver-white overcast sky,
  sweeping concrete flyovers, geometric silver sound barriers, graphite asphalt,
  subtle motion blur and yellow streaks. Characteristic early-2000s textured 3D render
  with sharply defined polygon silhouettes, realistic specular highlights and slightly
  game-like texture, energetic polished Y2K tech-commercial atmosphere, NOT cyberpunk
  and NOT pixel art. Palette mostly graphite, silver, white and racing yellow.
  The left 40% is dark textured negative space with subdued road and dark structural
  shadows, reserved for readable overlaid navigation. Right side very luminous silver
  and yellow, sense of speed. Entirely original vehicles and scenery, no recognizable
  existing game content, no writing, no watermark.
- `assets/car-sprint.webp`, `assets/car-drift.webp`, `assets/car-grip.webp`:
  recortes da nova cartela CGI de seleção de veículos.
  Prompt: Original 2000–2002 home-console arcade racing game vehicle selection
  artwork, a landscape contact sheet with exactly THREE equal square panels side by
  side, sharp panel boundaries at one third and two thirds. Three separate fictional
  heavily stylized 1990s Japanese-inspired sports cars, each completely visible in a
  low front three-quarter view, matching scale, clean aerodynamic silhouettes, early
  2000s textured polygonal 3D CGI, high-gloss clearcoat and chrome wheels, subtle
  early console anti-aliased appearance. Left car: vivid yellow aerodynamic wedge
  coupe with black details and pop-up lights; middle car: pearl silver drift coupe
  with black details and small yellow racing accent; right car: midnight graphite AWD
  sports coupe with yellow accents. Each panel has a clean futuristic silver-white
  racing showfloor with smooth reflective metallic base, light-gray curved shell
  architecture, fine yellow circular racing graphics on the floor. Each car has enough
  clear margin around wheels and body, no overlapping panels. High contrast, glossy
  futuristic Y2K magazine aesthetic. Mostly silver, black, white and racing yellow.
  No words, text, UI, watermarks, recognizable existing games, logos or trademarked
  designs.
- `assets/hero.webp`: arte da primeira edição, estrada costeira noturna e
  cupê branco, preservada no fundo da demonstração de HUD.
- Fontes: Barlow Condensed, Inter, DM Mono e Space Grotesk; consulte `licenses/`.
