/* Mundo: chão (grama/estrada), cercas e colisões. Retorna { kind, tileImg, blockers }. */
import { GAME_INFO } from "../data/gameInfo.js";
import { T, W, H, rng } from "../core/utils.js";

// kind[y][x]: 'grass' | 'road' | 'tilled' | 'fence'; tileImg[y][x]: imagem do tile
function buildGround(scene) {
  const world = GAME_INFO.world,
    road = new Set();
  world.roads.forEach((a) => {
    for (let y = a.y; y < a.y + a.h; y++)
      for (let x = a.x; x < a.x + a.w; x++) road.add(x + "," + y);
  });
  const hr = rng(5),
    kind = [],
    tileImg = [];
  for (let y = 0; y < world.rows; y++) {
    kind[y] = [];
    tileImg[y] = [];
    for (let x = 0; x < world.cols; x++) {
      const isRoad = road.has(x + "," + y);
      const k = isRoad
        ? "road"
        : "grass" + (hr() < 0.72 ? 0 : hr() < 0.5 ? 1 : 2);
      kind[y][x] = isRoad ? "road" : "grass";
      tileImg[y][x] = scene.add
        .image(x * T, y * T, k)
        .setOrigin(0)
        .setDepth(0);
    }
  }
  return { kind, tileImg };
}

function buildFences(scene, kind) {
  const th = GAME_INFO.tiles,
    blockers = scene.physics.add.staticGroup();
  const block = (x, y, w, h) =>
    blockers
      .create(x + w / 2, y + h / 2, "pixel")
      .setDisplaySize(w, h)
      .setVisible(false)
      .refreshBody();
  GAME_INFO.world.fences.forEach(([x1, y1, x2, y2]) => {
    const horiz = y1 === y2;
    for (let x = x1; x <= x2; x++)
      for (let y = y1; y <= y2; y++) {
        const px = x * T,
          py = y * T;
        kind[y][x] = "fence";
        if (horiz) {
          const h = th.fence_h.hitbox;
          scene.add
            .image(px, py, "fence_h")
            .setOrigin(0)
            .setDepth(py + h.offsetY + h.h);
          block(px, py + h.offsetY, h.w, h.h);
        } else {
          const h = th.fence_v.hitbox;
          scene.add
            .image(px, py, "fence_v")
            .setOrigin(0)
            .setDepth(py + T);
          block(px + h.offsetX, py, h.w, h.h);
        }
      }
  });
  return blockers;
}

export function buildWorld(scene) {
  scene.physics.world.setBounds(0, 0, W, H);
  const { kind, tileImg } = buildGround(scene);
  const blockers = buildFences(scene, kind);
  return { kind, tileImg, blockers };
}
