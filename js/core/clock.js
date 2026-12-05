/* Relógio do jogo: 5 min reais = 12 h de jogo (1 dia = 10 min reais, 144x). Estado em clock (core/state.js). */
import { GAME_INFO } from "../data/gameInfo.js";
import { clock } from "./state.js";

const DAY = 1440; // minutos em um dia

/** Avança o relógio; dtMs é o tempo real desde o último quadro. */
export function tick(dtMs) {
  const T = GAME_INFO.time;
  clock.minutes +=
    (Math.min(dtMs, 250) / 1000) * T.gameMinutesPerRealSecond * clock.speed;
  while (clock.minutes >= DAY) {
    clock.minutes -= DAY;
    clock.day++;
  }
}

export function setSpeed(n) {
  if (GAME_INFO.time.speeds.includes(n)) clock.speed = n;
}

/** Dormir: pula para a próxima manhã (wakeHour) e volta à velocidade normal. */
export function sleep() {
  const wake = GAME_INFO.time.wakeHour * 60;
  if (clock.minutes >= wake) clock.day++;
  clock.minutes = wake;
  clock.speed = 1;
}

const pad = (n) => String(n).padStart(2, "0");
export function timeText() {
  const m = Math.floor(clock.minutes + 1e-6); // tolera erro de ponto flutuante (05:59.9999 -> 06:00)
  return (
    "Dia " + clock.day + " · " + pad(Math.floor(m / 60)) + ":" + pad(m % 60)
  );
}
