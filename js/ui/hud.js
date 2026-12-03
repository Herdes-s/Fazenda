/* HUD: nome/versão e tentativa de tela cheia horizontal no primeiro toque. */
import { GAME_INFO } from "../data/gameInfo.js";

export function initHud() {
  document.getElementById("ver").textContent =
    GAME_INFO.name + " v" + GAME_INFO.version;
  addEventListener(
    "pointerdown",
    () => {
      try {
        document.documentElement
          .requestFullscreen()
          .then(() => screen.orientation.lock("landscape"))
          .catch(() => {});
      } catch (e) {
        /* sem suporte */
      }
    },
    { once: true },
  );
}
