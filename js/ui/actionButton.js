/* Botões redondos: Ação (usar o item da mão) e Pegar (coletar itens do chão). */
import { ui } from "../core/state.js";

export function initActionButton() {
  const bind = (id, fn) => {
    document.getElementById(id).onpointerdown = (e) => {
      e.preventDefault();
      fn();
    };
  };
  bind("act", () => ui.onAction && ui.onAction());
  bind("pick", () => ui.pickup && ui.pickup());
}
