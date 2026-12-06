/* Manifesto de imagens (PNG em assets/). No build em arquivo único, window.__ASSETS__ traz os PNGs embutidos. */
export const TILE_KEYS = [
  "grass0",
  "grass1",
  "grass2",
  "road",
  "tilled",
  "fence_h",
  "fence_v",
]; // assets/tiles/<key>.png
export const ICON_IDS = [
  "pickaxe",
  "axe",
  "hoe",
  "shovel",
  "watering",
  "corn_seed",
  "manure",
  "bag",
  "soil_kit",
  "lime",
  "urea",
  "ssp",
  "kcl",
]; // assets/icons/<id>.png

/** Spritesheets (frames em grade, numerados da esquerda para a direita, de cima para baixo). */
export const SHEETS = [
  { key: "player", file: "sprites/player.png", w: 32, h: 32 }, // 3 colunas (parado, andando A/B) x 3 linhas (down, side, up)
  { key: "chicken", file: "sprites/chicken.png", w: 16, h: 16 }, // 4 frames: parado, andando A/B, comendo
  { key: "chicken2", file: "sprites/chicken2.png", w: 16, h: 16 },
  { key: "cow", file: "sprites/cow.png", w: 32, h: 32 },
  { key: "cow2", file: "sprites/cow2.png", w: 32, h: 32 },
];

export const assetUrl = (path) =>
  (window.__ASSETS__ && window.__ASSETS__["assets/" + path]) ||
  "assets/" + path;
export const iconUrl = (id) => assetUrl("icons/" + id + ".png");
