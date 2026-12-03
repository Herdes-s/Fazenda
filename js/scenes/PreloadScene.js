/* Carrega os PNGs de assets/, cria as animações e abre a cena principal. */
import {
  TILE_KEYS,
  ICON_IDS,
  SHEETS,
  assetUrl,
  iconUrl,
} from "../data/assets.js";
import { createAnimations } from "../systems/animations.js";

const loadImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error("Falha ao carregar " + url.slice(0, 60)));
    img.src = url;
  });

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super("Preload");
  }

  create() {
    const images = [
      ...TILE_KEYS.map((k) => [k, assetUrl("tiles/" + k + ".png")]),
      ...ICON_IDS.map((id) => ["icon_" + id, iconUrl(id)]),
    ];
    Promise.all([
      ...images.map(([key, url]) =>
        loadImage(url).then((img) => this.textures.addImage(key, img)),
      ),
      ...SHEETS.map((s) =>
        loadImage(assetUrl(s.file)).then((img) =>
          this.textures.addSpriteSheet(s.key, img, {
            frameWidth: s.w,
            frameHeight: s.h,
          }),
        ),
      ),
    ])
      .then(() => {
        const px = this.textures.createCanvas("pixel", 1, 1); // 1x1 branco: base das colisões invisíveis
        px.getContext().fillStyle = "#fff";
        px.getContext().fillRect(0, 0, 1, 1);
        px.refresh();
        createAnimations(this);
        this.scene.start("Main");
      })
      .catch((err) => {
        console.error(err);
        this.add.text(16, 48, "Erro ao carregar as imagens", {
          fontSize: "14px",
          color: "#fff",
          backgroundColor: "#a33",
        });
      });
  }
}
