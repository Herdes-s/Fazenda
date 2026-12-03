/* Animais: IA simples (parado, andando, comendo, fazendo cocô) e cocôs no chão. */
import { GAME_INFO } from "../data/gameInfo.js";
import { T } from "../core/utils.js";

const HITBOX = { cow: [18, 8, 7, 19], chicken: [8, 4, 4, 11] }; // w, h, offsetX, offsetY
const rand = (lo, hi) => lo + Math.random() * (hi - lo);

export class Animals {
  constructor(scene, blockers, player) {
    this.scene = scene;
    this.poops = [];
    this.group = scene.physics.add.group();
    GAME_INFO.animals.list.forEach((d) => this.spawn(d));
    scene.physics.add.collider(this.group, blockers);
    scene.physics.add.collider(this.group, this.group);
    scene.physics.add.collider(player, this.group);
  }

  spawn(d) {
    const a = this.group.create(d.x * T + T / 2, d.y * T + T / 2, d.tex, 0);
    const [bw, bh, bx, by] = HITBOX[d.kind];
    a.body.setSize(bw, bh).setOffset(bx, by);
    a.setCollideWorldBounds(true);
    a.kind = d.kind;
    a.tex = d.tex;
    a.ai = "idle";
    a.t = rand(500, 2000);
  }

  update(dt) {
    this.group.getChildren().forEach((a) => {
      a.t -= dt;
      if (a.t <= 0) this.nextState(a);
      a.setDepth(a.body.bottom);
    });
  }

  nextState(a) {
    const sp = GAME_INFO.animals.speed[a.kind];
    a.setVelocity(0, 0);
    if (a.ai === "eat" && Math.random() < 0.4) {
      // depois de comer, às vezes faz cocô
      a.ai = "poop";
      a.t = 900;
      a.anims.stop();
      a.setFrame(0);
      this.scene.tweens.add({
        targets: a,
        angle: -5,
        duration: 120,
        yoyo: true,
        repeat: 3,
      });
      return;
    }
    if (a.ai === "poop") this.dropPoop(a);
    const r = Math.random();
    if (r < 0.5) {
      const ang = Math.random() * 6.283,
        vx = Math.cos(ang) * sp;
      a.ai = "walk";
      a.t = rand(1500, 4000);
      a.setVelocity(vx, Math.sin(ang) * sp);
      a.setFlipX(vx < 0);
      a.anims.play(a.tex + "-walk", true);
    } else if (r < 0.8) {
      a.ai = "eat";
      a.t = rand(2000, 4000);
      a.anims.play(a.tex + "-eat", true);
    } else {
      a.ai = "idle";
      a.t = rand(800, 2000);
      a.anims.stop();
      a.setFrame(0);
    }
  }

  dropPoop(a) {
    if (this.poops.length >= 20) return;
    const x = a.x + (a.flipX ? 1 : -1) * (a.kind === "cow" ? 12 : 5),
      y = a.body.bottom - 1;
    const s = this.scene.add
      .image(x, y, "icon_manure")
      .setScale(0.4)
      .setDepth(y);
    this.scene.tweens.add({ targets: s, scale: 0.75, duration: 200 });
    this.poops.push(s);
  }

  /** Índice do cocô mais próximo de (x, y) dentro do raio, ou -1. */
  nearestPoop(x, y, max = 30) {
    let best = -1,
      bd = max;
    this.poops.forEach((s, i) => {
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  }

  removePoop(i) {
    this.poops.splice(i, 1)[0].destroy();
  }
}
