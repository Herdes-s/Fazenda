/* Calendário do jogo: converte o número do dia em data (ano de 365 dias, sem bissexto). */
import { GAME_INFO } from "../data/gameInfo.js";

const LEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTHS = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

/** Dia 1 = climate.startDay/startMonth. Retorna { month (0-11), day (1-31), year (anos desde o início) }. */
export function dateOf(n) {
  const C = GAME_INFO.climate;
  let m = C.startMonth - 1,
    d = C.startDay - 1 + (n - 1),
    year = 0;
  while (d >= LEN[m]) {
    d -= LEN[m];
    m = (m + 1) % 12;
    if (m === 0) year++;
  }
  return { month: m, day: d + 1, year };
}

export const dateText = (n) => {
  const t = dateOf(n);
  return t.day + " " + MONTHS[t.month];
};
