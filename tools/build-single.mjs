// Gera dist/roca-viva.html: tudo (CSS + JS empacotado + PNGs em data URI) em um único arquivo.
// Uso: npm i && npm run build:single
import { build } from "esbuild";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  readdirSync,
  statSync,
} from "node:fs";

const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = `${d}/${f}`;
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const assets = Object.fromEntries(
  walk("assets")
    .filter((p) => p.endsWith(".png"))
    .map((p) => [
      p,
      "data:image/png;base64," + readFileSync(p).toString("base64"),
    ]),
);

const css = [
  "base",
  "controls",
  "inventory",
  "overlays",
  "clock",
  "weather",
  "soil",
]
  .map((f) => readFileSync(`css/${f}.css`, "utf8"))
  .join("\n");
const out = await build({
  entryPoints: ["js/main.js"],
  bundle: true,
  format: "iife",
  write: false,
});
const js = out.outputFiles[0].text;

const html = readFileSync("index.html", "utf8")
  .replace(/<link rel="stylesheet"[^>]*>\s*/g, "")
  .replace("</head>", () => `<style>\n${css}</style>\n</head>`)
  .replace(
    '<script type="module" src="js/main.js"></script>',
    () =>
      `<script>window.__ASSETS__=${JSON.stringify(assets)};</script>\n<script>\n${js}</script>`,
  );

mkdirSync("dist", { recursive: true });
writeFileSync("dist/roca-viva.html", html);
console.log("dist/roca-viva.html", (html.length / 1024).toFixed(1) + " KB");
