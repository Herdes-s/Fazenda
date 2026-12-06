# Roça Viva

RPG de fazenda top-down em pixel art (tiles de 32px), feito com Phaser 3. Roda no navegador e pode virar PWA ou APK (Capacitor).

## Rodar

Os módulos ES e os PNGs exigem servidor HTTP (não abre com duplo clique):

    npx serve .          # ou: python3 -m http.server

## Controles

- Mobile: joystick, inventário, botão Ação e botão Pegar.
- PC: WASD/setas, 1-5 escolhe o item, Espaço ou E = ação, F = pegar do chão, Q = soltar 1 item.
- Inventário: arraste um item para mover ou juntar pilhas; segure uma pilha para dividir ao meio; arraste para fora para jogar no chão.

## Tempo

5 min reais = 12 h de jogo (1 dia = 10 min reais). Velocidades x1, x5 e x20 no topo; **Dormir** pula para as 06:00 do próximo dia. Config em `GAME_INFO.time`.

## Clima

A cada dia o jogo sorteia chuva (cadeia de Markov seco/chuvoso por mês), quantidade em mm, horário, temperaturas e eventos raros (veranico, geada, onda de calor). Os valores em `GAME_INFO.climate` são **ilustrativos** (Brasil central) e devem ser trocados por dados do INMET da região escolhida.

## Solo

Cada tile arado com a enxada vira uma parcela (100 m²) com química própria. Use o **Kit de análise de solo** na terra arada para ver pH, CTC, V%, nutrientes, água e compactação, com diagnóstico e dose de calcário. Calcário, ureia, superfosfato, cloreto de potássio e esterco corrigem o solo (segure o item e use Ação). Valores em `GAME_INFO.soil` são **ilustrativos** e devem ser validados com a Embrapa.

## Estrutura

    index.html           marcação (HUD, joystick, inventário, mochila)
    css/                 base · controls · inventory · overlays · clock · weather · soil
    assets/              imagens PNG (edite aqui a arte do jogo)
      tiles/             grass0-2, road, tilled, fence_h, fence_v (32x32)
      sprites/           player (96x96: 3 colunas x 3 linhas), chicken/chicken2 (64x16), cow/cow2 (128x32)
      icons/             um PNG 16x16 por item (usado no jogo e na mochila)
    js/
      main.js            entrada: inicia a UI e o Phaser
      data/              gameInfo (versão, mundo, itens, animais, changelog) · assets (manifesto das imagens)
      core/              utils (constantes, rng) · state (joystick e inventário) · inventory (empilhar, dividir, mover) · clock (relógio do jogo) · calendar · weather (clima e água no solo) · soilChem (química do solo) · daylight (cor do dia/noite)
      systems/           animations · world · player · animals · hand · farming · drops · soil · toast · camera
      ui/                hud · joystick · inventory · actionButton · clockHud · weatherHud · rainFx · soilPanel · debug
      scenes/            PreloadScene (carrega PNGs) · MainScene (monta e atualiza os sistemas)
    tools/
      sprites/           desenhos em código (arte-base original)
      export-sprites.mjs gera os PNGs de assets/ a partir de tools/sprites (só na primeira vez!)
      build-single.mjs   gera dist/roca-viva.html (arquivo único, PNGs embutidos)

## Trocar a arte

Substitua o PNG mantendo o nome e o tamanho (ex.: `assets/tiles/road.png` 32x32). Para um novo item/tile, adicione o arquivo e registre em `js/data/assets.js`.

## Versões

O histórico fica em `GAME_INFO.changelog` (js/data/gameInfo.js). Atualize `version` e o changelog a cada versão.

## Deploy (Vercel)

Projeto estático: framework "Other", sem build, diretório raiz. Para um arquivo só: `npm i && npm run build:single` e publique `dist/`.
