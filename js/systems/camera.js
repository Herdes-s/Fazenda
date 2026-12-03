/* Câmera: segue o player e ajusta o zoom ao tamanho da tela. */
import { W, H } from "../core/utils.js";

export function setupCamera(scene, target) {
  const cam = scene.cameras.main;
  cam.setBounds(0, 0, W, H).startFollow(target, true, 0.15, 0.15);
  const fit = () => {
    const m = Math.min(scene.scale.width, scene.scale.height);
    cam.setZoom(m < 520 ? 1.5 : Math.min(3, Math.floor(m / 260)));
  };
  fit();
  scene.scale.on("resize", fit);
}
