/* Sprites dos tiles: grama, estrada, terra arada e cercas (desenhadas em código). */
import { T, rng } from '../../js/core/utils.js';

export function drawGrass(c, seed) {
  const r = rng(seed);
  c.fillStyle = '#5fa33f'; c.fillRect(0, 0, T, T);
  for (let i = 0; i < 22; i++) { c.fillStyle = r() > .5 ? '#52913a' : '#6db448'; c.fillRect(r() * 30 | 0, r() * 30 | 0, 2, 2); }
  for (let i = 0; i < 3; i++) { const x = 3 + (r() * 24 | 0), y = 4 + (r() * 22 | 0); c.fillStyle = '#4a8734'; c.fillRect(x, y, 1, 3); c.fillRect(x + 2, y + 1, 1, 2); c.fillRect(x - 2, y + 1, 1, 2); }
}
export function drawRoad(c) {
  const r = rng(77);
  c.fillStyle = '#b99b6b'; c.fillRect(0, 0, T, T);
  for (let i = 0; i < 30; i++) { c.fillStyle = r() > .5 ? '#a58759' : '#cdb283'; c.fillRect(r() * 30 | 0, r() * 30 | 0, 2, 1); }
  for (let i = 0; i < 5; i++) { c.fillStyle = '#8c7350'; c.fillRect(r() * 28 | 0, r() * 28 | 0, 3, 2); }
}
export function drawTilled(c) {
  const r = rng(33);
  c.fillStyle = '#7a5230'; c.fillRect(0, 0, T, T);
  for (let y = 4; y < T; y += 8) { c.fillStyle = '#5e3d22'; c.fillRect(0, y, T, 3); c.fillStyle = '#8f6238'; c.fillRect(0, y - 2, T, 1); }
  for (let i = 0; i < 14; i++) { c.fillStyle = r() > .5 ? '#6a4527' : '#946a40'; c.fillRect(r() * 30 | 0, r() * 30 | 0, 2, 1); }
}
export function drawFenceH(c) {
  c.fillStyle = '#8a5a2b'; c.fillRect(0, 12, T, 4); c.fillRect(0, 19, T, 4);
  c.fillStyle = '#b57c3e'; c.fillRect(0, 12, T, 1); c.fillRect(0, 19, T, 1);
  c.fillStyle = '#6e4a22'; c.fillRect(13, 8, 6, 19);
  c.fillStyle = '#a8743a'; c.fillRect(14, 8, 3, 19);
}
export function drawFenceV(c) {
  c.fillStyle = '#6e4a22'; c.fillRect(13, 0, 6, T);
  c.fillStyle = '#a8743a'; c.fillRect(14, 0, 3, T);
  c.fillStyle = '#8a5a2b'; c.fillRect(9, 9, 14, 4); c.fillRect(9, 20, 14, 4);
  c.fillStyle = '#b57c3e'; c.fillRect(9, 9, 14, 1); c.fillRect(9, 20, 14, 1);
}
