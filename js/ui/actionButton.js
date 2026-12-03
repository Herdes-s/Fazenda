/* Botão redondo de ação. */
import { ui } from "../core/state.js";

export function initActionButton() {
  document.getElementById("act").onpointerdown = (e) => {
    e.preventDefault();
    ui.onAction && ui.onAction();
  };
}
