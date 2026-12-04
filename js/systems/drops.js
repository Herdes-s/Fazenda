/* Itens no chão: soltar do inventário (arrastar para fora ou tecla Q) e pegar com o botão "Pegar" (ou tecla F). */
import { W, H, facing } from "../core/utils.js";
import { ui } from "../core/state.js";
import { nameOf, takeFromSlot } from "../core/inventory.js";
import { say } from "./toast.js";

const PICK_RADIUS = 36; // alcance do botão Pegar, em px

export class Drops {
  constructor(scene, player) {
    this.scene = scene;
    this.p = player;
    this.list = [];
    ui.dropToWorld = (id, qty) => {
      this.dropFromPlayer(id, qty);
      return true;
    }; // true = o item saiu do inventário
    ui.pickup = () => this.pickup();
    scene.input.keyboard.on("keydown", (e) => {
      if (e.code === "KeyF") this.pickup();
      if (e.code === "KeyQ") this.dropHeld();
    });
  }

  /** Joga 1 unidade do item na mão (tecla Q). */
  dropHeld() {
    const it = takeFromSlot(ui.sel, 1);
    if (it) {
      this.dropFromPlayer(it.id, 1);
      ui.render();
    }
  }

  /** Joga o item à frente do player. */
  dropFromPlayer(id, qty) {
    const b = this.p.body,
      f = facing(this.p),
      jit = () => (Math.random() - 0.5) * 8;
    const x = Phaser.Math.Clamp(b.center.x + f[0] * 22 + jit(), 8, W - 8);
    const y = Phaser.Math.Clamp(b.center.y + f[1] * 22 + jit(), 8, H - 8);
    this.spawn(id, qty, x, y);
  }

  spawn(id, qty, x, y) {
    const img = this.scene.add
      .image(x, y - 10, "icon_" + id)
      .setScale(0.75)
      .setDepth(y);
    this.scene.tweens.add({
      targets: img,
      y,
      duration: 280,
      ease: "Bounce.easeOut",
    });
    const label = this.scene.add
      .text(x + 7, y + 3, "", {
        fontSize: "8px",
        color: "#fff",
        stroke: "#000",
        strokeThickness: 2,
        resolution: 2,
      })
      .setOrigin(0.5)
      .setDepth(y + 1);
    const d = { id, qty, x, y, img, label };
    this.setQty(d, qty);
    this.list.push(d);
  }

  setQty(d, qty) {
    d.qty = qty;
    d.label.setText(qty > 1 ? String(qty) : "");
  }

  /** Pega tudo que estiver ao alcance, do mais perto para o mais longe. */
  pickup() {
    const b = this.p.body;
    const near = this.list
      .map((d) => ({ d, dist: Math.hypot(d.x - b.center.x, d.y - b.center.y) }))
      .filter((o) => o.dist < PICK_RADIUS)
      .sort((a, c) => a.dist - c.dist);
    if (!near.length) return say(this.scene, this.p, "Nada no chão");
    const got = {};
    for (const { d } of near) {
      const n = ui.give(d.id, d.qty);
      if (!n) break; // mochila cheia
      got[d.id] = (got[d.id] || 0) + n;
      if (n >= d.qty) {
        d.img.destroy();
        d.label.destroy();
        this.list.splice(this.list.indexOf(d), 1);
      } else {
        this.setQty(d, d.qty - n);
        break;
      }
    }
    const msg = Object.entries(got)
      .map(([id, n]) => "+" + n + " " + nameOf(id))
      .join(", ");
    say(this.scene, this.p, msg || "Mochila cheia");
  }
}
