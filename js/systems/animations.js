/* Animações do player e dos animais (os spritesheets são carregados em scenes/PreloadScene.js). */
import { GAME_INFO } from "../data/gameInfo.js";

const frames = (key, list, base = 0) =>
  list.map((f) => ({ key, frame: base + f }));

export function createAnimations(scene) {
  const P = GAME_INFO.player;
  P.directions.forEach((d, row) =>
    scene.anims.create({
      key: "walk-" + d,
      frameRate: 8,
      repeat: -1,
      frames: frames("player", [1, 0, 2, 0], row * P.framesPerDirection),
    }),
  );
  new Set(GAME_INFO.animals.list.map((a) => a.tex)).forEach((key) => {
    scene.anims.create({
      key: key + "-walk",
      frameRate: 5,
      repeat: -1,
      frames: frames(key, [1, 0, 2, 0]),
    });
    scene.anims.create({
      key: key + "-eat",
      frameRate: 2,
      repeat: -1,
      frames: frames(key, [3, 0]),
    });
  });
}
