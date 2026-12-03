// Exporta os sprites desenhados em código (tools/sprites) para PNG em assets/.
// Serve só para gerar a arte-base: depois edite os PNGs à mão e NÃO rode de novo (sobrescreve).
// Uso: npm i && npm run export:sprites
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { GAME_INFO } from "../js/data/gameInfo.js";
import { ICON_IDS } from "../js/data/assets.js";
import {
  drawGrass,
  drawRoad,
  drawTilled,
  drawFenceH,
  drawFenceV,
} from "./sprites/tiles.js";
import { drawPlayer } from "./sprites/player.js";
import { drawIcon } from "./sprites/icons.js";
import { drawChicken, drawCow } from "./sprites/animals.js";

const T = GAME_INFO.tileSize;
const save = (file, w, h, fn) => {
  const cv = createCanvas(w, h);
  fn(cv.getContext("2d"));
  mkdirSync(dirname("assets/" + file), { recursive: true });
  writeFileSync("assets/" + file, cv.toBuffer("image/png"));
};

for (let i = 0; i < 3; i++)
  save(`tiles/grass${i}.png`, T, T, (c) => drawGrass(c, 11 + i * 17));
save("tiles/road.png", T, T, drawRoad);
save("tiles/tilled.png", T, T, drawTilled);
save("tiles/fence_h.png", T, T, drawFenceH);
save("tiles/fence_v.png", T, T, drawFenceV);

const P = GAME_INFO.player,
  fpd = P.framesPerDirection;
save("sprites/player.png", T * fpd, T * P.directions.length, (c) =>
  P.directions.forEach((d, row) => {
    for (let f = 0; f < fpd; f++) drawPlayer(c, f * T, row * T, d, f);
  }),
);

const sheet4 = (file, w, h, fn) =>
  save(file, w * 4, h, (c) => {
    for (let f = 0; f < 4; f++) fn(c, f * w, f);
  });
sheet4("sprites/chicken.png", 16, 16, (c, ox, f) =>
  drawChicken(c, ox, f, "#f5f5f0"),
);
sheet4("sprites/chicken2.png", 16, 16, (c, ox, f) =>
  drawChicken(c, ox, f, "#b9703a"),
);
sheet4("sprites/cow.png", 32, 32, (c, ox, f) => drawCow(c, ox, f, "#2b2b2b"));
sheet4("sprites/cow2.png", 32, 32, (c, ox, f) => drawCow(c, ox, f, "#8a5a2b"));

ICON_IDS.forEach((id) =>
  save(`icons/${id}.png`, 16, 16, (c) => drawIcon(c, id)),
);
console.log("PNGs gerados em assets/");
