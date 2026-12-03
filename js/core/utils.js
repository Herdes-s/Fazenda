/* Constantes derivadas e utilidades compartilhadas. */
import { GAME_INFO } from "../data/gameInfo.js";

export const T = GAME_INFO.tileSize;
export const W = GAME_INFO.world.cols * T;
export const H = GAME_INFO.world.rows * T;

/** Gerador pseudo-aleatório determinístico (mesma semente = mesmo mapa). */
export const rng = (s) => () =>
  (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

/** Vetor [dx, dy] para onde o player está olhando. */
export const facing = (p) =>
  p.dir === "side"
    ? [p.flipX ? -1 : 1, 0]
    : p.dir === "down"
      ? [0, 1]
      : [0, -1];
