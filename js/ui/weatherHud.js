/* HUD do clima: data, céu agora, temperaturas do dia, chuva acumulada e evento raro. */
import { clock, weather } from "../core/state.js";
import { dateText } from "../core/calendar.js";
import { skyNow, mmSoFar } from "../core/weather.js";

export function initWeatherHud() {
  const el = document.getElementById("wx");
  let last = "";
  const render = () => {
    const sky = skyNow(clock.minutes),
      mm = mmSoFar(clock.minutes);
    const parts = [
      dateText(clock.day),
      sky[0].toUpperCase() + sky.slice(1),
      weather.tmin + "°/" + weather.tmax + "°",
    ];
    if (mm >= 0.5) parts.push(Math.round(mm) + " mm");
    if (weather.event) parts.push(weather.event);
    const s = parts.join(" · ");
    if (s !== last) {
      el.textContent = s;
      last = s;
    }
  };
  render();
  setInterval(render, 250);
}
