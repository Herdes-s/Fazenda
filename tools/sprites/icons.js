/* Sprites de galinha (16x16) e vaca (32x32): frames 0 parado, 1-2 andando, 3 comendo. */
export function drawChicken(c, ox, f, col) {
  const R = (x, y, w, h, k) => {
    c.fillStyle = k;
    c.fillRect(ox + x, y, w, h);
  };
  const eat = f === 3,
    s = f === 1 ? 1 : f === 2 ? -1 : 0,
    or = "#e8a020",
    red = "#d33";
  R(4, 14, 9, 1, "rgba(0,0,0,.25)");
  R(5 + s, 11, 1, 3, or);
  R(8 - s, 11, 1, 3, or);
  R(3, 6, 8, 6, col);
  R(1, 4, 3, 5, col);
  R(1, 4, 1, 5, "rgba(0,0,0,.15)");
  R(5, 8, 4, 3, "rgba(0,0,0,.15)");
  if (!eat) {
    R(10, 3, 4, 4, col);
    R(11, 2, 2, 1, red);
    R(14, 5, 2, 1, or);
    R(12, 4, 1, 1, "#111");
    R(13, 7, 1, 1, red);
  } else {
    R(10, 8, 4, 4, col);
    R(11, 7, 2, 1, red);
    R(13, 12, 1, 2, or);
    R(12, 9, 1, 1, "#111");
  }
}
export function drawCow(c, ox, f, spot) {
  const R = (x, y, w, h, k) => {
    c.fillStyle = k;
    c.fillRect(ox + x, y, w, h);
  };
  const eat = f === 3,
    s = f === 1 ? 1 : f === 2 ? -1 : 0,
    W = "#f4f0e8",
    Sh = "#d9d4c8",
    pink = "#e8a0a0";
  R(5, 27, 24, 2, "rgba(0,0,0,.25)");
  [8, 12, 19, 23].forEach((x, i) => {
    const up = (i % 2 === 0 ? s : -s) > 0 ? 1 : 0;
    R(x, 19, 3, 7 - up, W);
    R(x, 25 - up, 3, 2, "#3a2a20");
  });
  R(5, 9, 20, 11, W);
  R(5, 17, 20, 3, Sh);
  R(8, 10, 6, 5, spot);
  R(17, 12, 5, 5, spot);
  R(3, 10, 2, 9, spot);
  R(14, 19, 5, 2, pink);
  const hy = eat ? 16 : 7;
  R(22, 9, 4, hy - 4, W);
  R(24, hy, 8, 8, W);
  R(28, hy + 4, 4, 4, pink);
  R(27, hy + 2, 1, 2, "#111");
  R(25, hy - 2, 2, 3, "#e8d9a8");
  R(23, hy + 1, 2, 2, spot);
}
