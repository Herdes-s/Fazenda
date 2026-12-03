/* Joystick virtual (touch/mouse): escreve em joy.x e joy.y. */
import { joy } from "../core/state.js";

export function initJoystick() {
  const base = document.getElementById("joy"),
    stick = document.getElementById("stick");
  let id = null;
  const move = (e) => {
    const b = base.getBoundingClientRect(),
      r = b.width / 2;
    let dx = e.clientX - (b.left + r),
      dy = e.clientY - (b.top + r);
    const d = Math.hypot(dx, dy);
    if (d > r) {
      dx *= r / d;
      dy *= r / d;
    }
    joy.x = dx / r;
    joy.y = dy / r;
    stick.style.transform = "translate(" + dx + "px," + dy + "px)";
  };
  const end = () => {
    id = null;
    joy.x = joy.y = 0;
    stick.style.transform = "";
  };
  base.addEventListener("pointerdown", (e) => {
    id = e.pointerId;
    base.setPointerCapture(id);
    move(e);
  });
  base.addEventListener("pointermove", (e) => {
    if (e.pointerId === id) move(e);
  });
  base.addEventListener("pointerup", end);
  base.addEventListener("pointercancel", end);
}
