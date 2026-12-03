/* Estado compartilhado entre a UI (HTML) e o jogo (Phaser). */
import { GAME_INFO } from "../data/gameInfo.js";

/** Joystick virtual: x e y entre -1 e 1. */
export const joy = { x: 0, y: 0 };

const { inventory, startBag } = GAME_INFO;

/** Inventário: slots 0-4 = mãos, 5-14 = mochila. sel = slot da mão em uso (-1 = nenhum). */
export const ui = {
  sel: -1,
  onAction: null, // definido por systems/farming.js
  select: null, // definidos por ui/inventory.js
  render: null,
  give: null,
  inv: [
    ...inventory.items,
    ...startBag,
    ...Array(inventory.bagSlots - startBag.length).fill(null),
  ],
};
