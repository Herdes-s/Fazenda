/* HUD do relógio: dia/hora, botões de velocidade (x1, x5, x20), Dormir (com fade) e filtro dia/noite. */
import { clock } from "../core/state.js";
import { setSpeed, sleep, timeText } from "../core/clock.js";
import { daylightColor } from "../core/daylight.js";
import { cloudDim } from "../core/weather.js";

export function initClockHud() {
  const text = document.getElementById("clk-text"),
    night = document.getElementById("night"),
    fade = document.getElementById("fade");
  const speedBtns = [...document.querySelectorAll("#clock [data-speed]")];
  speedBtns.forEach((b) => {
    b.onpointerdown = (e) => {
      e.preventDefault();
      setSpeed(+b.dataset.speed);
    };
  });

  let sleeping = false;
  document.getElementById("sleep").onpointerdown = (e) => {
    e.preventDefault();
    if (sleeping) return;
    sleeping = true;
    fade.classList.add("on");
    setTimeout(() => {
      sleep();
      fade.classList.remove("on");
      sleeping = false;
    }, 700);
  };

  let last = "";
  const frame = () => {
    const t = timeText();
    if (t !== last) {
      text.textContent = t;
      last = t;
    }
    speedBtns.forEach((b) =>
      b.classList.toggle("on", +b.dataset.speed === clock.speed),
    );
    night.style.background = daylightColor(
      clock.minutes / 60,
      cloudDim(clock.minutes),
    );
    requestAnimationFrame(frame);
  };
  frame();
}
