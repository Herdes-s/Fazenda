/* Estado compartilhado entre a UI (HTML) e o jogo (Phaser). */
import { GAME_INFO } from "../data/gameInfo.js";

/** Joystick virtual: x e y entre -1 e 1. */
export const joy = { x: 0, y: 0 };

const { inventory, startBag } = GAME_INFO;
const norm = (it) => it && { ...it, qty: it.qty || 1 }; // cópia própria de cada pilha

/** Relógio do jogo (atualizado por core/clock.js): day, minutes (0-1440) e speed (x1, x5, x20). */
export const clock = {
  day: 1,
  minutes: GAME_INFO.time.startHour * 60,
  speed: 1,
};

/** Clima do dia atual (sorteado por core/weather.js) e água no solo em mm. */
export const weather = {
  day: 0,
  rainy: false,
  dryLeft: 0,
  heatLeft: 0,
  mm: 0,
  startH: 0,
  durH: 1,
  tmin: 20,
  tmax: 30,
  cloud: 0.1,
  kind: "ensolarado",
  event: "",
  soilWater: 20,
};

/** Parcelas de terra arada ("x,y" -> química do solo, ver core/soilChem.js). */
export const plots = new Map();

/** Inventário: slots 0-4 = mãos, 5-14 = mochila. Cada slot é null ou { id, name, qty }. sel = slot da mão em uso (-1 = nenhum). */
export const ui = {
  sel: -1,
  onAction: null, // definido por systems/farming.js
  dropToWorld: null, // (id, qty) => joga o item no chão; definido por systems/drops.js
  pickup: null, // () => pega itens do chão perto do player; definido por systems/drops.js
  showSoil: null, // (análise) => abre o painel; definido por ui/soilPanel.js
  select: null, // definidos por ui/inventory.js
  render: null,
  give: null, // (id, qty) => quantas unidades couberam
  inv: [
    ...inventory.items,
    ...startBag,
    ...Array(inventory.bagSlots - startBag.length).fill(null),
  ].map(norm),
};
