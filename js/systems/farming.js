/* Ações com itens: enxada ara a grama, pá coleta esterco. Liga o botão de ação e o teclado. */
import { T, facing } from "../core/utils.js";
import { ui } from "../core/state.js";
import { Hand } from "./hand.js";

export class Farming {
  constructor(scene, player, world, animals) {
    this.scene = scene;
    this.p = player;
    this.world = world;
    this.animals = animals;
    this.hand = new Hand(scene);
    ui.onAction = () => this.act();
    scene.input.keyboard.on("keydown", (e) => {
      if (e.key >= "1" && e.key <= "5") ui.select(+e.key - 1);
      if (e.code === "Space" || e.code === "KeyE") this.act();
    });
  }

  /** Tile (x, y) logo à frente do player. */
  target() {
    const b = this.p.body,
      d = facing(this.p);
    return {
      x: Math.floor((b.center.x + d[0] * 18) / T),
      y: Math.floor((b.center.y + d[1] * 18) / T),
    };
  }

  till() {
    const { x, y } = this.target(),
      { kind, tileImg } = this.world;
    if (kind[y] && kind[y][x] === "grass") {
      kind[y][x] = "tilled";
      tileImg[y][x].setTexture("tilled");
    }
  }

  collect() {
    const b = this.p.body,
      d = facing(this.p);
    const i = this.animals.nearestPoop(
      b.center.x + d[0] * 14,
      b.center.y + d[1] * 14,
    );
    if (i < 0) return "Nada para coletar";
    if (!ui.give("manure", "Esterco")) return "Mochila cheia";
    this.animals.removePoop(i);
    return "+1 Esterco";
  }

  say(msg) {
    const t = this.scene.add
      .text(this.p.x, this.p.y - 26, msg, {
        fontSize: "9px",
        color: "#fff",
        backgroundColor: "rgba(0,0,0,.55)",
        padding: { x: 3, y: 1 },
        resolution: 2,
      })
      .setOrigin(0.5)
      .setDepth(1e5);
    this.scene.tweens.add({
      targets: t,
      y: t.y - 14,
      alpha: 0,
      duration: 700,
      onComplete: () => t.destroy(),
    });
  }

  act() {
    const it = ui.inv[ui.sel];
    let msg = it ? "Usou " + it.name : "Mão vazia";
    if (it && it.id === "shovel") msg = this.collect();
    if (it && it.id === "hoe") this.till();
    if (it) this.hand.swing();
    this.say(msg);
  }

  update() {
    this.hand.update(this.p, this.target());
  }
}
