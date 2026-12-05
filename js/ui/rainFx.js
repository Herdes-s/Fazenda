/* Efeito de chuva: canvas 2D sobre o jogo. A intensidade segue mm/h e aparece/some devagar. */
import { clock, weather } from "../core/state.js";
import { isRaining, rainPerHour } from "../core/weather.js";

export function initRainFx() {
  const cv = document.getElementById("rain"),
    ctx = cv.getContext("2d");
  const resize = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
  };
  addEventListener("resize", resize);
  resize();

  const drops = [];
  const spawn = (anywhere) => ({
    x: Math.random() * (cv.width + 200) - 100,
    y: anywhere ? Math.random() * cv.height : -20,
    len: 10 + Math.random() * 12,
    v: 14 + Math.random() * 8,
  });
  let level = 0,
    last = performance.now();

  const frame = (now) => {
    const dt = Math.min(50, now - last) / 16.7;
    last = now;
    const target = isRaining(clock.minutes)
      ? Math.min(1, Math.max(0.15, rainPerHour() / 25))
      : 0;
    level += (target - level) * Math.min(1, 0.03 * dt);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (level > 0.01) {
      const want = Math.round(450 * level),
        slant = weather.mm >= 50 ? 0.45 : 0.18; // temporal: chuva inclinada
      while (drops.length < want) drops.push(spawn(true));
      drops.length = want;
      ctx.strokeStyle = "rgba(200,220,255,.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const d of drops) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * slant, d.y + d.len);
        d.y += d.v * dt;
        d.x += d.v * slant * dt;
        if (d.y > cv.height) Object.assign(d, spawn(false));
      }
      ctx.stroke();
    } else drops.length = 0;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
