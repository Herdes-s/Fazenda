/* Ícones pixel art 16x16 (fonte para tools/export-sprites.mjs). */
export function drawIcon(c, id) {
  const R = (x, y, w, h, k) => {
    c.fillStyle = k;
    c.fillRect(x, y, w, h);
  };
  const handle = (x0, y0, n) => {
    for (let i = 0; i < n; i++) {
      R(x0 + i, y0 - i, 2, 1, "#8a5a2b");
      R(x0 + i, y0 - i + 1, 1, 1, "#6e4a22");
    }
  };
  const G = "#aab4bd",
    L = "#e3e9ee",
    D = "#6c7782";
  const sack = (body, band) => {
    R(3, 4, 10, 11, body);
    R(4, 3, 8, 2, "#c9b98a");
    R(3, 8, 10, 3, band);
    R(3, 14, 10, 1, "rgba(0,0,0,.2)");
    R(3, 4, 1, 10, "rgba(0,0,0,.12)");
  };
  if (id === "pickaxe") {
    handle(2, 14, 11);
    R(6, 2, 9, 2, G);
    R(5, 3, 2, 4, G);
    R(14, 3, 2, 4, G);
    R(7, 2, 6, 1, L);
    R(5, 6, 1, 1, D);
    R(15, 6, 1, 1, D);
  } else if (id === "axe") {
    handle(2, 14, 11);
    R(7, 3, 7, 5, G);
    R(13, 2, 2, 7, L);
    R(7, 3, 1, 5, D);
    R(8, 7, 5, 1, D);
  } else if (id === "hoe") {
    handle(2, 14, 11);
    R(8, 1, 7, 2, G);
    R(8, 1, 2, 6, G);
    R(9, 1, 5, 1, L);
    R(8, 6, 2, 1, D);
  } else if (id === "shovel") {
    handle(5, 11, 8);
    R(1, 10, 6, 5, G);
    R(2, 10, 4, 1, L);
    R(2, 14, 4, 1, D);
    R(11, 2, 5, 2, "#8a5a2b");
  } else if (id === "watering") {
    R(2, 5, 6, 1, "#2f6aa8");
    R(2, 5, 1, 5, "#2f6aa8");
    R(3, 7, 8, 7, "#4a8fd9");
    R(3, 7, 8, 1, "#8fc4f5");
    R(3, 13, 8, 1, "#2f6aa8");
    R(11, 10, 2, 1, "#4a8fd9");
    R(12, 9, 2, 1, "#4a8fd9");
    R(13, 7, 2, 2, "#4a8fd9");
    R(14, 5, 2, 3, "#2f6aa8");
    R(15, 9, 1, 1, "#8fc4f5");
  } else if (id === "corn_seed") {
    R(3, 2, 10, 13, "#efe2b0");
    R(3, 2, 10, 2, "#c9a85c");
    R(5, 9, 2, 4, "#4a9a3a");
    R(9, 9, 2, 4, "#4a9a3a");
    R(6, 5, 4, 7, "#f2c230");
    R(7, 6, 1, 1, "#d89a10");
    R(9, 8, 1, 1, "#d89a10");
    R(7, 10, 1, 1, "#d89a10");
  } else if (id === "manure") {
    R(4, 12, 8, 2, "#4a2f17");
    R(4, 10, 8, 3, "#6b4423");
    R(5, 7, 6, 3, "#6b4423");
    R(6, 5, 4, 3, "#7a5230");
    R(7, 3, 2, 2, "#7a5230");
    R(6, 6, 1, 1, "#946a40");
    R(5, 9, 1, 1, "#946a40");
  } else if (id === "lime") sack("#e8e8e2", "#9aa0a6");
  else if (id === "urea") sack("#f2f2f2", "#3b82d6");
  else if (id === "ssp") sack("#cfcfcf", "#8a5a2b");
  else if (id === "kcl") sack("#f2dcd6", "#d33a3a");
  else if (id === "soil_kit") {
    R(5, 2, 5, 2, "#8a8f99");
    R(5, 4, 5, 10, "#cfe8f5");
    R(5, 9, 5, 5, "#8a5a2b");
    R(6, 5, 1, 6, "#ffffff");
    R(11, 3, 3, 11, "#f4f4f4");
    R(11, 4, 3, 2, "#d33a3a");
    R(11, 6, 3, 2, "#f0a030");
    R(11, 8, 3, 2, "#e8d040");
    R(11, 10, 3, 2, "#6cc070");
    R(11, 12, 3, 2, "#4a8fd9");
  } else if (id === "bag") {
    R(6, 1, 4, 2, "#7a3a1f");
    R(3, 3, 10, 12, "#b5532f");
    R(3, 3, 10, 5, "#d0693a");
    R(7, 6, 2, 3, "#e3c26b");
    R(4, 10, 3, 4, "#8f3f20");
    R(9, 10, 3, 4, "#8f3f20");
  }
}
