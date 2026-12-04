/* Regras do inventário (sem DOM): empilhar, mover/dividir e retirar itens. Opera em ui.inv. */
import { GAME_INFO } from "../data/gameInfo.js";
import { ui } from "./state.js";

export const maxStack = (id) => (GAME_INFO.items[id] || {}).maxStack || 1;
export const nameOf = (id) => (GAME_INFO.items[id] || {}).name || id;

/** Guarda qty de id: completa pilhas existentes e depois usa slots livres (mochila primeiro). Retorna o que NÃO coube. */
export function addItem(id, qty = 1) {
  const max = maxStack(id),
    HS = GAME_INFO.inventory.handSlots;
  for (const s of ui.inv) {
    if (qty <= 0) break;
    if (s && s.id === id && s.qty < max) {
      const n = Math.min(max - s.qty, qty);
      s.qty += n;
      qty -= n;
    }
  }
  const order = ui.inv
    .map((_, i) => i)
    .sort((a, b) => (b >= HS) - (a >= HS) || a - b);
  for (const i of order) {
    if (qty <= 0) break;
    if (!ui.inv[i]) {
      const n = Math.min(max, qty);
      ui.inv[i] = { id, name: nameOf(id), qty: n };
      qty -= n;
    }
  }
  return qty;
}

/** Move qty unidades de um slot para outro: junta pilhas iguais, ocupa slot vazio ou troca (só se for a pilha inteira). */
export function transfer(from, to, qty) {
  if (from === to) return;
  const src = ui.inv[from],
    dst = ui.inv[to];
  if (!src) return;
  qty = Math.min(qty, src.qty);
  if (!dst) {
    if (qty >= src.qty) {
      ui.inv[to] = src;
      ui.inv[from] = null;
    } else {
      ui.inv[to] = { ...src, qty };
      src.qty -= qty;
    }
  } else if (dst.id === src.id && maxStack(src.id) > 1) {
    const n = Math.min(maxStack(src.id) - dst.qty, qty);
    dst.qty += n;
    src.qty -= n;
    if (src.qty <= 0) ui.inv[from] = null;
  } else if (qty >= src.qty) {
    ui.inv[to] = src;
    ui.inv[from] = dst;
  }
}

/** Retira até qty de um slot e devolve { id, name, qty } (ou null se vazio). */
export function takeFromSlot(i, qty) {
  const s = ui.inv[i];
  if (!s) return null;
  const n = Math.min(qty, s.qty),
    out = { ...s, qty: n };
  s.qty -= n;
  if (s.qty <= 0) ui.inv[i] = null;
  return out;
}
