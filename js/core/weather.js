/* Clima: sorteio diário (cadeia de Markov seco/chuvoso por mês), quantidade em mm, horário da chuva,
   temperaturas, eventos raros e água no solo. Parâmetros em GAME_INFO.climate. */
import { GAME_INFO } from "../data/gameInfo.js";
import { clock, weather } from "./state.js";
import { rng } from "./utils.js";
import { dateOf } from "./calendar.js";

const C = GAME_INFO.climate;
const gauss = (r) => (r() + r() + r() - 1.5) * 2; // ~ normal (média 0, desvio 1)

function rainAmount(r) {
  // muita garoa, poucos temporais
  const u = r();
  if (u < 0.6) return 2 + r() * 8;
  if (u < 0.9) return 10 + r() * 20;
  if (u < 0.97) return 30 + r() * 20;
  return 50 + r() * 40;
}

/** Sorteia o tempo do dia `day` (determinístico pela semente) e guarda em weather. */
export function rollWeather(day) {
  const w = weather,
    E = C.events,
    month = dateOf(day).month,
    m = C.months[month];
  const r = rng(C.seed + day * 7919);
  if (w.dryLeft > 0) w.dryLeft--;
  if (w.heatLeft > 0) w.heatLeft--;
  if (
    !w.dryLeft &&
    E.veranico.months.includes(month) &&
    r() < E.veranico.chance
  )
    w.dryLeft = 7 + Math.floor(r() * 15);
  if (
    !w.heatLeft &&
    E.ondaDeCalor.months.includes(month) &&
    r() < E.ondaDeCalor.chance
  )
    w.heatLeft = 3 + Math.floor(r() * 3);
  const frost = E.geada.months.includes(month) && r() < E.geada.chance;
  const rainy =
    w.dryLeft > 0 ? false : r() < (w.rainy ? m.pWetAfterWet : m.pWetAfterDry);
  const mm = rainy ? Math.round(rainAmount(r) * 10) / 10 : 0;

  let tmax = m.tmax + gauss(r) * 1.5,
    tmin = m.tmin + gauss(r) * 1.2;
  if (rainy) {
    tmax -= 2 + Math.min(4, mm / 12);
    tmin += 1;
  }
  if (w.heatLeft > 0) {
    tmax += 5;
    tmin += 2;
  }
  if (frost) {
    tmin = 1 + r() * 2;
    tmax -= 4;
  }
  tmax = Math.max(tmax, tmin + 4);

  const durH = !rainy
    ? 1
    : mm < 10
      ? 3 + r() * 5
      : mm < 30
        ? 2 + r() * 4
        : mm < 50
          ? 1.5 + r() * 2.5
          : 1 + r() * 1.5;
  const startH = !rainy
    ? 0
    : Math.min(r() < 0.6 ? 13 + r() * 7 : r() * 22, 24 - durH); // chuva mais comum à tarde
  const cloud = rainy ? Math.min(0.95, 0.6 + mm / 100) : r() * 0.45;
  const kind = rainy
    ? mm < 10
      ? "garoa"
      : mm < 30
        ? "chuva"
        : mm < 50
          ? "chuva forte"
          : "temporal"
    : cloud > 0.3
      ? "nublado"
      : "ensolarado";
  const event = frost
    ? "Geada"
    : w.heatLeft > 0
      ? "Onda de calor"
      : w.dryLeft > 0
        ? "Veranico"
        : "";
  Object.assign(w, {
    day,
    rainy,
    mm,
    tmin: Math.round(tmin),
    tmax: Math.round(tmax),
    startH,
    durH,
    cloud,
    kind,
    event,
  });
}

export function initWeather() {
  rollWeather(clock.day);
}

const hourOf = (minutes) => minutes / 60;
/** Está chovendo agora? */
export const isRaining = (minutes) =>
  weather.mm > 0 &&
  hourOf(minutes) >= weather.startH &&
  hourOf(minutes) < weather.startH + weather.durH;
/** Intensidade da chuva em mm/h. */
export const rainPerHour = () => weather.mm / weather.durH;
/** Chuva acumulada hoje até agora (mm). */
export const mmSoFar = (minutes) =>
  weather.mm *
  Math.min(1, Math.max(0, (hourOf(minutes) - weather.startH) / weather.durH));
/** Céu neste momento (antes e depois da chuva fica nublado). */
export const skyNow = (minutes) =>
  isRaining(minutes) ? weather.kind : weather.mm > 0 ? "nublado" : weather.kind;
/** Fator de escurecimento por nuvens (1 = sem nuvens). */
export const cloudDim = (minutes) =>
  1 - 0.4 * (isRaining(minutes) ? weather.cloud : weather.cloud * 0.5);

/** Atualiza a água do solo (mm) durante um passo de `step` minutos que começa em `t0` (minutos do dia). */
export function stepSoil(t0, step) {
  const w = weather,
    rs = w.startH * 60,
    re = rs + w.durH * 60;
  const overlap =
    w.mm > 0 ? Math.max(0, Math.min(t0 + step, re) - Math.max(t0, rs)) : 0;
  const rain = overlap * (w.mm / (w.durH * 60));
  const evap = (2 + Math.max(0, w.tmax - 20) * 0.25) * (step / 1440); // mm/dia: mais calor, mais evaporação
  w.soilWater = Math.min(C.soilMax, Math.max(0, w.soilWater + rain - evap));
}
