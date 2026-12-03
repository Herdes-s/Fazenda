/* Item na mão do player + contorno do tile alvo. */
import { T, facing } from "../core/utils.js";
import { ui } from "../core/state.js";

export class Hand {
  constructor(scene) {
    this.scene = scene;
    this.img = scene.add.image(0, 0, "pixel").setScale(0.75).setVisible(false);
    this.cursor = scene.add
      .rectangle(0, 0, T, T)
      .setOrigin(0)
      .setStrokeStyle(1, 0xffffff, 0.7)
      .setDepth(1);
  }

  swing() {
    this.scene.tweens.add({
      targets: this.img,
      angle: 60,
      duration: 100,
      yoyo: true,
    });
  }

  update(p, target) {
    const it = ui.inv[ui.sel],
      f = facing(p);
    const hx = p.dir === "side" ? 7 * f[0] : p.dir === "down" ? 6 : -7;
    if (it) this.img.setTexture("icon_" + it.id);
    this.img
      .setVisible(!!it)
      .setPosition(p.x + hx, p.y + 5)
      .setDepth(p.depth + (p.dir === "up" ? -0.1 : 0.1));
    this.cursor.setVisible(!!it).setPosition(target.x * T, target.y * T);
  }
}
