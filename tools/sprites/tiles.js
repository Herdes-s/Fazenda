/* Sprite do player (3 direções x 3 frames). */
export function drawPlayer(c, ox, oy, dir, f) {
  const r = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(ox + x, oy + y, w, h);
  };
  const s = f === 1 ? 1 : f === 2 ? -1 : 0;
  const skin = "#f1c9a0",
    shirt = "#d9534f",
    pants = "#3b66b0",
    boot = "#4a2f1a",
    hair = "#5b3a1e",
    straw = "#e3c26b";
  r(9, 27, 14, 3, "rgba(0,0,0,.28)");
  if (dir === "side") {
    r(14 + s * 2, 22, 4, 6, "#2f538f");
    r(14 - s * 2, 22, 4, 6, pants);
    r(14 + s * 2, 27, 5, 2, boot);
    r(14 - s * 2, 27, 5, 2, boot);
    r(12, 13, 9, 10, shirt);
    r(12, 18, 9, 5, pants);
    r(14 - s * 2, 14, 4, 7, "#c0443f");
    r(14 - s * 2, 20, 4, 2, skin);
    r(11, 5, 10, 8, skin);
    r(10, 6, 5, 5, hair);
    r(19, 8, 2, 2, "#222");
  } else {
    r(12, 22, 4, 6 - (s > 0 ? 1 : 0), pants);
    r(17, 22, 4, 6 - (s < 0 ? 1 : 0), pants);
    r(12, 27 - (s > 0 ? 1 : 0), 4, 2, boot);
    r(17, 27 - (s < 0 ? 1 : 0), 4, 2, boot);
    r(11, 13, 10, 10, shirt);
    r(12, 18, 8, 5, pants);
    r(8, 14 + (s > 0 ? 1 : 0), 3, 7, shirt);
    r(21, 14 + (s < 0 ? 1 : 0), 3, 7, shirt);
    r(8, 20 + (s > 0 ? 1 : 0), 3, 2, skin);
    r(21, 20 + (s < 0 ? 1 : 0), 3, 2, skin);
    r(11, 5, 10, 8, skin);
    if (dir === "down") {
      r(10, 6, 2, 4, hair);
      r(20, 6, 2, 4, hair);
      r(13, 9, 2, 2, "#222");
      r(18, 9, 2, 2, "#222");
    } else {
      r(11, 5, 10, 7, hair);
    }
  }
  r(11, 0, 10, 4, straw);
  r(8, 4, 16, 2, straw);
  r(11, 3, 10, 1, "#b5532f");
}
