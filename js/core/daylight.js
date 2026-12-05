/* Ciclo dia/noite: cor do filtro (aplicado com multiply) para cada hora do dia. Branco = dia claro. */
const KEYS = [
  [0, [43, 53, 102]],
  [5, [58, 70, 120]],
  [6.5, [255, 185, 138]],
  [8, [255, 255, 255]],
  [17, [255, 255, 255]],
  [18.5, [255, 168, 112]],
  [20, [74, 85, 136]],
  [22, [43, 53, 102]],
  [24, [43, 53, 102]],
];

export function daylightColor(hour, dim = 1) {
  // dim < 1 escurece (nuvens)
  let i = 1;
  while (i < KEYS.length - 1 && hour > KEYS[i][0]) i++;
  const [h0, c0] = KEYS[i - 1],
    [h1, c1] = KEYS[i];
  const k = Math.min(1, Math.max(0, (hour - h0) / (h1 - h0)));
  return (
    "rgb(" +
    c0.map((v, j) => Math.round((v + (c1[j] - v) * k) * dim)).join(",") +
    ")"
  );
}
