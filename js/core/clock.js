/* Relógio do jogo: 5 min reais = 12 h de jogo (1 dia = 10 min reais, 144x). Estado em clock (core/state.js).
   Ao virar o dia sorteia o clima novo; a cada passo atualiza a água do solo. */
import { GAME_INFO } from "../data/gameInfo.js";
import { clock } from "./state.js";
import { rollWeather, stepSoil } from "./weather.js";
import { soilDaily } from "./soilChem.js";

const DAY = 1440; // minutos em um dia

/** Avança o relógio em minutos de jogo (em passos de até 30 min, sem atravessar a meia-noite). */
function advance(min) {
  while (min > 0) {
    const step = Math.min(min, 30, DAY - clock.minutes);
    stepSoil(clock.minutes, step);
    clock.minutes += step;
    min -= step;
    if (clock.minutes >= DAY - 1e-9) {
      soilDaily();
      clock.minutes = 0;
      clock.day++;
      rollWeather(clock.day);
    } // o solo usa o tempo do dia que acabou
  }
}

/** Avança pelo tempo real decorrido (dtMs) na velocidade atual. */
export function tick(dtMs) {
  advance(
    (Math.min(dtMs, 250) / 1000) *
      GAME_INFO.time.gameMinutesPerRealSecond *
      clock.speed,
  );
}

export function setSpeed(n) {
  if (GAME_INFO.time.speeds.includes(n)) clock.speed = n;
}

/** Dormir: avança até a próxima manhã (wakeHour), com clima e solo evoluindo, e volta à velocidade normal. */
export function sleep() {
  const wake = GAME_INFO.time.wakeHour * 60;
  advance(
    clock.minutes >= wake ? DAY - clock.minutes + wake : wake - clock.minutes,
  );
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
