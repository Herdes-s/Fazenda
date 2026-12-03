/* Player: criação, movimento (joystick/teclado), animação e profundidade. */
import { GAME_INFO } from "../data/gameInfo.js";
import { T } from "../core/utils.js";
import { joy } from "../core/state.js";

export function createPlayer(scene, blockers) {
  const P = GAME_INFO.player,
    hb = P.hitbox,
    sp = GAME_INFO.world.spawn;
  const p = scene.physics.add.sprite(sp.x * T + T / 2, sp.y * T, "player", 0);
  p.body.setSize(hb.w, hb.h).setOffset(hb.offsetX, hb.offsetY);
  p.setCollideWorldBounds(true);
  scene.physics.add.collider(p, blockers);
  p.dir = "down"; // down | side | up
  p.keys = scene.input.keyboard.createCursorKeys();
  p.wasd = scene.input.keyboard.addKeys("W,A,S,D");
  return p;
}

export function updatePlayer(p) {
  const P = GAME_INFO.player,
    k = p.keys,
    w = p.wasd;
  let vx = joy.x,
    vy = joy.y;
  if (!vx && !vy) {
    vx =
      (k.right.isDown || w.D.isDown ? 1 : 0) -
      (k.left.isDown || w.A.isDown ? 1 : 0);
    vy =
      (k.down.isDown || w.S.isDown ? 1 : 0) -
      (k.up.isDown || w.W.isDown ? 1 : 0);
  }
  const len = Math.hypot(vx, vy);
  if (len > 1) {
    vx /= len;
    vy /= len;
  }
  p.setVelocity(vx * P.speed, vy * P.speed);

  if (len > 0.15) {
    if (Math.abs(vx) > Math.abs(vy)) {
      p.dir = "side";
      p.setFlipX(vx < 0);
    } else p.dir = vy > 0 ? "down" : "up";
    p.anims.play("walk-" + p.dir, true);
  } else {
    p.setVelocity(0, 0);
    p.anims.stop();
    p.setFrame(P.directions.indexOf(p.dir) * P.framesPerDirection);
  }
  p.setDepth(p.body.bottom);
}
