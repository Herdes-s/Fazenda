/* Química do solo por parcela de terra arada (1 tile = GAME_INFO.soil.plotAreaM2).
   Valores ILUSTRATIVOS (Cerrado/Brasil central): validar com Embrapa antes de usar de verdade.
   V%, pH, alumínio e CTC são derivados: o estado guardado são os nutrientes e a matéria orgânica. */
import { GAME_INFO } from "../data/gameInfo.js";
import { plots, weather } from "./state.js";
import { rng } from "./utils.js";

const S = GAME_INFO.soil;
export const plotKey = (x, y) => x + "," + y;

/** Parcela nova: perfil inicial da região com pequena variação por tile. */
export function newPlot(x, y) {
  const r = rng(S.seed + x * 131 + y * 7),
    v = () => 0.9 + r() * 0.2,
    i = S.initial;
  const MO = i.MO * v();
  return {
    x,
    y,
    Ca: i.Ca * v(),
    Mg: i.Mg * v(),
    K: i.K * v(),
    N: i.N * v(),
    P: i.P * v(),
    S: i.S * v(),
    B: i.B * v(),
    Zn: i.Zn * v(),
    MO,
    MO0: MO,
    ctcBase: i.CTC * v(),
    CE: i.CE,
    compaction: i.compaction * v(),
    limePending: 0,
  };
}

// derivados (cmolc/dm³ para bases e CTC; K em mg/dm³ — 391 mg/dm³ = 1 cmolc)
export const ctc = (p) => p.ctcBase + (p.MO - p.MO0) * 0.8; // matéria orgânica aumenta a CTC
export const bases = (p) => p.Ca + p.Mg + p.K / 391;
export const V = (p) => Math.min(100, (100 * bases(p)) / ctc(p)); // saturação por bases (%)
export const pH = (p) => Math.min(7.2, Math.max(4.3, 4.3 + 0.032 * V(p)));
export const Al = (p) => Math.max(0, (60 - V(p)) * 0.024); // alumínio tóxico some quando V% sobe

const limeBases = (p, c) => {
  p.Ca += c * S.inputs.lime.caShare;
  p.Mg += c * (1 - S.inputs.lime.caShare);
};
const fmt = (v, q) =>
  v.toFixed(q.dec).replace(".", ",") + (q.unit ? " " + q.unit : "");

/** Aplica 1 unidade de adubo/calcário/esterco. Devolve um texto curto com o efeito. */
export function applyInput(p, id) {
  const inp = S.inputs[id];
  if (id === "lime") {
    // calcário reage devagar (~30 dias)
    const tha = inp.kg / (S.plotAreaM2 / 10000) / 1000; // t/ha
    const c = (tha * inp.prnt) / 100; // cmolc/dm³ de bases (Ca + Mg)
    p.limePending += c;
    return "+" + c.toFixed(1).replace(".", ",") + " cmolc em ~30 dias";
  }
  const parts = [];
  for (const [k, v] of Object.entries(inp)) {
    p[k] = (p[k] || 0) + v;
    parts.push(k + " +" + String(v).replace(".", ","));
  }
  return parts.join(" ");
}

/** Um dia de química do solo, com o tempo do dia que acabou (chamar antes de sortear o clima novo). */
export function soilDaily() {
  const w = weather;
  plots.forEach((p) => {
    if (p.limePending > 0.001) {
      const r = p.limePending * 0.08;
      p.limePending -= r;
      limeBases(p, r);
    }
    if (w.soilWater > 8 && w.tmax > 20) p.N += p.MO * 0.03; // matéria orgânica libera N aos poucos
    if (w.mm >= 50) {
      p.N *= 0.75;
      p.K *= 0.9;
      p.MO = Math.max(0.5, p.MO - 0.03);
      p.compaction = Math.min(1, p.compaction + 0.03);
    } // temporal: lixiviação + erosão
    else if (w.mm >= 30) {
      p.N *= 0.85;
      p.K *= 0.95;
    } // chuva forte lava nitrogênio (lixiviação)
    else if (w.mm >= 10) p.N *= 0.97;
    p.CE = Math.max(S.initial.CE, p.CE - 0.02 - w.mm * 0.002); // a chuva lava os sais
  });
}

const read = (p, key) =>
  key === "pH"
    ? pH(p)
    : key === "Al"
      ? Al(p)
      : key === "CTC"
        ? ctc(p)
        : key === "V"
          ? V(p)
          : key === "agua"
            ? weather.soilWater
            : key === "compaction"
              ? p.compaction * 100
              : p[key];

/** Resultado da análise: linhas com valor e nível (low/ok/high) e diagnóstico para o modo aprendizado. */
export function analyse(p) {
  const rows = [],
    notes = [],
    val = {};
  S.params.forEach((q) => {
    const v = read(p, q.key),
      level = v < q.ok[0] ? "low" : v > q.ok[1] ? "high" : "ok";
    val[q.key] = { v, level };
    rows.push({ label: q.label, text: fmt(v, q), level });
    if (level !== "ok" && q[level])
      notes.push(
        q.label + (level === "low" ? " baixo: " : " alto: ") + q[level],
      );
  });
  const Veff = V(p) + (p.limePending * 100) / ctc(p); // já conta o calcário que ainda vai reagir
  if (Veff < S.targetV - 3) {
    // método da saturação por bases: NC (t/ha) = (V2 - V1) x CTC / PRNT
    const nc = ((S.targetV - Veff) * ctc(p)) / S.inputs.lime.prnt,
      kg = (nc * 1000 * S.plotAreaM2) / 10000;
    notes.unshift(
      "Calagem: para chegar a V% " +
        S.targetV +
        ", aplique cerca de " +
        nc.toFixed(1).replace(".", ",") +
        " t/ha (≈ " +
        Math.round(kg) +
        " kg nesta parcela, " +
        Math.max(1, Math.round(kg / S.inputs.lime.kg)) +
        " saco(s) de " +
        S.inputs.lime.kg +
        " kg). O calcário leva cerca de 30 dias para reagir.",
    );
  } else if (p.limePending > 0.05)
    notes.push("O calcário aplicado ainda está reagindo no solo.");
  if (val.K.level === "high" && val.Mg.level === "low")
    notes.push("O excesso de K está bloqueando a absorção de Mg e Ca.");
  if (val.P.level === "high" && val.Zn.level === "low")
    notes.push("O excesso de P está bloqueando o zinco e o ferro.");
  if (val.Ca.level === "high" && val.Mg.level === "low")
    notes.push("O excesso de Ca sobe o pH e bloqueia Mg e K.");
  return { rows, notes };
}
