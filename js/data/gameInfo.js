/* Roça Viva — informações do jogo (versão, mundo, tiles, player, itens, animais, changelog). */
export const GAME_INFO = {
  name: "Roça Viva",
  version: "0.9.0",
  engine: "Phaser 3.80.1",
  tileSize: 32,
  perspective: "top-down",
  orientation: "landscape",
  controls: {
    mobile: "Joystick (esquerda), inventário (centro), botão de ação (direita)",
    desktop:
      "WASD/setas, 1-5 seleciona item, Espaço ou E = ação, F = pegar do chão, Q = soltar 1 item",
  },
  inventory: {
    handSlots: 5,
    bagSlots: 10, // slots 1-5 = mãos; mochila guarda +10
    items: [
      // itens iniciais nas mãos
      { id: "pickaxe", name: "Picareta" },
      { id: "axe", name: "Machado", icon: "🪓" },
      { id: "watering", name: "Regador", icon: "💧" },
      { id: "corn_seed", name: "Semente de milho", qty: 10 },
      { id: "hoe", name: "Enxada", icon: "🪏" },
    ],
  },
  player: {
    speed: 90, // px/s
    frame: { w: 32, h: 32 },
    hitbox: { w: 14, h: 10, offsetX: 9, offsetY: 20 }, // só os pés colidem
    directions: ["down", "side", "up"], // side é espelhado para esquerda
    framesPerDirection: 3, // 0 parado, 1 e 2 caminhada
  },
  tiles: {
    grass: { variants: 3, solid: false },
    road: { solid: false },
    tilled: { solid: false, from: "grass", tool: "hoe" },
    fence_h: { solid: true, hitbox: { w: 32, h: 14, offsetY: 9 } },
    fence_v: { solid: true, hitbox: { w: 12, h: 32, offsetX: 10 } },
  },
  world: {
    cols: 40,
    rows: 30, // em tiles
    spawn: { x: 20, y: 12 },
    roads: [
      { x: 0, y: 14, w: 40, h: 2 },
      { x: 19, y: 0, w: 2, h: 30 },
    ],
    // linhas de cerca em tiles: [x1, y1, x2, y2]
    fences: [
      [4, 4, 13, 4],
      [4, 4, 4, 10],
      [13, 4, 13, 10],
      [4, 10, 7, 10],
      [10, 10, 13, 10], // curral 1 (portão em x=8..9)
      [26, 18, 35, 18],
      [26, 18, 26, 25],
      [35, 18, 35, 25],
      [26, 25, 29, 25],
      [32, 25, 35, 25], // curral 2 (portão em x=30..31)
    ],
  },
  items: {
    // catálogo: nome e tamanho máximo da pilha (itens acumuláveis têm maxStack > 1)
    pickaxe: { name: "Picareta", maxStack: 1 },
    axe: { name: "Machado", maxStack: 1 },
    watering: { name: "Regador", maxStack: 1 },
    hoe: { name: "Enxada", maxStack: 1 },
    shovel: { name: "Pá", maxStack: 1 },
    corn_seed: { name: "Semente de milho", maxStack: 99 },
    manure: { name: "Esterco", maxStack: 99 },
  },
  time: {
    // relógio do jogo (ver documento de design: Tempo, Solo e Clima)
    gameMinutesPerRealSecond: 2.4, // 5 min reais = 12 h de jogo -> 1 dia = 10 min reais (144x)
    startHour: 6,
    wakeHour: 6, // começa e acorda às 06:00
    speeds: [1, 5, 20],
  },
  climate: {
    // valores ILUSTRATIVOS (Brasil central, exemplo do documento de design): validar com INMET e definir a região
    region: "Brasil central (exemplo ilustrativo; região a definir)",
    seed: 20261204,
    startMonth: 10,
    startDay: 1, // Dia 1 = 1 de outubro, começo das chuvas
    soilMax: 60, // água máxima no solo (mm); o excesso escoa
    // por mês (jan a dez): temperaturas médias (°C) e chance de chover amanhã se hoje foi seco / chuvoso (cadeia de Markov)
    months: [
      { tmin: 20, tmax: 30, pWetAfterDry: 0.28, pWetAfterWet: 0.6 }, // jan
      { tmin: 20, tmax: 31, pWetAfterDry: 0.28, pWetAfterWet: 0.6 }, // fev
      { tmin: 20, tmax: 31, pWetAfterDry: 0.24, pWetAfterWet: 0.58 }, // mar
      { tmin: 19, tmax: 31, pWetAfterDry: 0.12, pWetAfterWet: 0.4 }, // abr
      { tmin: 16, tmax: 30, pWetAfterDry: 0.06, pWetAfterWet: 0.35 }, // mai
      { tmin: 14, tmax: 29, pWetAfterDry: 0.02, pWetAfterWet: 0.25 }, // jun
      { tmin: 14, tmax: 30, pWetAfterDry: 0.02, pWetAfterWet: 0.25 }, // jul
      { tmin: 16, tmax: 32, pWetAfterDry: 0.03, pWetAfterWet: 0.28 }, // ago
      { tmin: 19, tmax: 33, pWetAfterDry: 0.1, pWetAfterWet: 0.4 }, // set
      { tmin: 20, tmax: 32, pWetAfterDry: 0.18, pWetAfterWet: 0.48 }, // out
      { tmin: 20, tmax: 31, pWetAfterDry: 0.28, pWetAfterWet: 0.6 }, // nov
      { tmin: 20, tmax: 30, pWetAfterDry: 0.3, pWetAfterWet: 0.62 }, // dez
    ],
    events: {
      // months: 0 = jan ... 11 = dez; chance por dia
      veranico: { months: [10, 11, 0, 1, 2], chance: 0.01 }, // 7 a 21 dias sem chuva na estação chuvosa
      geada: { months: [5, 6, 7], chance: 0.02 }, // mínima de 1 a 3 °C
      ondaDeCalor: { months: [8, 9], chance: 0.03 }, // 3 a 5 dias, +5 °C
    },
  },
  startBag: [{ id: "shovel", name: "Pá" }], // itens iniciais na mochila
  animals: {
    speed: { chicken: 20, cow: 14 }, // px/s ao andar
    states: ["idle", "walk", "eat", "poop"], // depois de comer, 40% de chance de fazer cocô
    list: [
      { kind: "chicken", tex: "chicken", x: 6, y: 6 },
      { kind: "chicken", tex: "chicken2", x: 10, y: 8 },
      { kind: "cow", tex: "cow", x: 29, y: 21 },
      { kind: "cow", tex: "cow2", x: 32, y: 22 },
    ],
  },
  changelog: [
    {
      version: "0.9.0",
      date: "2026-12-05",
      added: [
        "Clima: sorteio diário de chuva por cadeia de Markov (seco/chuvoso) com probabilidades por mês",
        "Quantidade de chuva em mm (muita garoa, poucos temporais) e horário da chuva, mais comum à tarde",
        "Temperaturas mínima e máxima por dia; eventos raros: veranico, geada e onda de calor",
        "Efeitos: chuva animada, céu mais escuro com nuvens e terra arada mais escura quando o solo está úmido",
        "Água no solo (mm): chuva entra, calor evapora; dormir também deixa o clima e o solo evoluírem",
        "HUD do clima (data, céu, temperaturas, mm) e calendário do jogo (Dia 1 = 1 de outubro)",
        "Valores de clima são ilustrativos (Brasil central) até a região ser definida",
      ],
    },
    {
      version: "0.8.0",
      date: "2026-12-04",
      added: [
        "Relógio do jogo: 5 min reais = 12 h de jogo (1 dia = 10 min reais); começa no Dia 1 às 06:00",
        "Controle de velocidade x1, x5 e x20 no topo da tela",
        "Botão Dormir: escurece a tela e pula para as 06:00 do próximo dia",
        "Ciclo dia/noite: a cor da tela acompanha a hora (amanhecer, dia, entardecer, noite)",
      ],
    },
    {
      version: "0.7.0",
      date: "2026-12-02",
      added: [
        "Arrastar itens no inventário (dedo ou mouse): move, junta pilhas iguais e troca de lugar",
        "Segurar uma pilha acumulável divide ao meio; soltar a metade em outro slot ou fora do inventário",
        "Arrastar para fora do inventário joga o item no chão (tecla Q solta 1 da mão)",
        "Botão Pegar (tecla F) coleta os itens do chão ao alcance",
        "Catálogo de itens com tamanho de pilha; semente de milho começa com 10 unidades",
      ],
    },
    {
      version: "0.6.0",
      date: "2026-12-02",
      added: [
        "Sprites e ícones agora são PNG na pasta assets/ (tiles/, sprites/, icons/), carregados por scenes/PreloadScene.js",
        "Manifesto de imagens em js/data/assets.js; animações em systems/animations.js",
        "Os desenhos em código viraram fonte em tools/sprites; npm run export:sprites regenera os PNGs",
      ],
    },
    {
      version: "0.5.0",
      date: "2026-12-02",
      added: [
        "Projeto componentizado: index.html, css/ (4 arquivos) e js/ em módulos ES (data, core, sprites, systems, ui, scenes)",
        "Jogo batizado de Roça Viva",
        "Build opcional em arquivo único (tools/build-single.mjs)",
      ],
    },
    {
      version: "0.4.0",
      date: "2026-12-01",
      added: [
        "Ícones de todos os itens e da mochila em pixel art (drawIcon); o campo icon dos itens é legado",
        "Novo item: Pá (começa na mochila). Coleta o cocô à frente do player e vira o item Esterco (empilha)",
        "2 galinhas e 2 vacas com IA: andam, param, comem e fazem cocô; colidem com cercas e com o player",
        "Curral 2 ganhou portão (x=30..31)",
      ],
    },
    {
      version: "0.3.0",
      date: "2026-12-01",
      added: [
        "6º slot do inventário abre a mochila: 5 slots da mão + 10 para guardar (toque em um item e depois em outro slot para trocar)",
        "Novo item: Enxada; “Sementes” virou “Semente de milho”",
        "Enxada transforma a grama à frente do player em terra arada (cerca e estrada não aram)",
        "Contorno branco mostra o tile alvo da ação",
      ],
    },
    {
      version: "0.2.0",
      date: "2026-12-01",
      added: [
        "Jogo em modo horizontal (aviso para girar o celular)",
        "Faixa inferior: joystick, inventário de 5 espaços e botão redondo de ação",
        "Seleção de item no inventário; item aparece na mão do player",
        'Botão de ação (por enquanto só mostra "Usou <item>"); atalhos 1-5 e Espaço/E no teclado',
      ],
    },
    {
      version: "0.1.0",
      date: "2026-12-01",
      added: [
        "Base do projeto com Phaser, mundo plano de 40x30 tiles (32px)",
        "Joystick virtual (touch) e teclado (WASD/setas)",
        "Player com sprite 32x32, 3 direções e animação de caminhada",
        "Colisão: hitbox nos pés do player contra cercas",
        "Tiles: grama (3 variações), estrada, cerca horizontal e vertical",
        "Botão de debug para exibir hitboxes",
        "Ordenação de profundidade (player passa atrás/na frente da cerca)",
      ],
    },
  ],
};
