/* Umidade do solo (visual): a terra arada escurece quando o solo está úmido ou encharcado. */
import { weather } from "../core/state.js";

const TINTS = [0xffffff, 0xd6c4b4, 0xa8978a]; // seco, úmido, encharcado
export const soilTint = () =>
  TINTS[weather.soilWater > 30 ? 2 : weather.soilWater > 12 ? 1 : 0];

export class Soil {
  constructor(world) {
    this.world = world;
    this.tint = null;
  }

  update() {
    const t = soilTint();
    if (t === this.tint) return;
    this.tint = t;
    const { kind, tileImg } = this.world;
    kind.forEach((row, y) =>
      row.forEach((k, x) => {
        if (k === "tilled") tileImg[y][x].setTint(t);
      }),
    );
  }
}
