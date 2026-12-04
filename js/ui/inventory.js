/* Inventário (HTML): barra de 5 slots + mochila (5 da mão + 10 guardados).
   Arrastar move/junta pilhas · segurar numa pilha divide ao meio · soltar fora do inventário joga no chão. */
import { GAME_INFO } from "../data/gameInfo.js";
import { ui } from "../core/state.js";
import { addItem, transfer, takeFromSlot } from "../core/inventory.js";
import { iconUrl } from "../data/assets.js";

const DRAG_PX = 8; // movimento mínimo para começar a arrastar
const HOLD_MS = 450; // tempo segurando para dividir a pilha

export function initInventory() {
  const HS = GAME_INFO.inventory.handSlots,
    BS = GAME_INFO.inventory.bagSlots;
  const inv = document.getElementById("inv"),
    bag = document.getElementById("bag");
  const slots = []; // { el, i, kind: 'hot' | 'hand' | 'store' }
  let pend = -1; // slot marcado por toque (troca de lugar na mochila)
  let drag = null; // { from, qty } enquanto arrasta
  const ghost = document.createElement("div");
  ghost.id = "ghost";
  document.body.appendChild(ghost);

  const render = () =>
    slots.forEach(({ el, i, kind }) => {
      const it = ui.inv[i];
      el.innerHTML =
        (it
          ? '<img src="' +
            iconUrl(it.id) +
            '" draggable="false">' +
            (it.qty > 1 ? "<b>" + it.qty + "</b>" : "")
          : "") + (kind !== "store" ? "<i>" + (i + 1) + "</i>" : "");
      el.classList.toggle("on", kind === "hot" && i === ui.sel);
      el.classList.toggle("pend", kind !== "hot" && i === pend);
      el.classList.toggle("dragging", !!drag && drag.from === i);
    });

  const moveGhost = (e) => {
    ghost.style.transform =
      "translate(" + (e.clientX - 21) + "px," + (e.clientY - 21) + "px)";
  };
  const startDrag = (from, qty, e) => {
    drag = { from, qty };
    ghost.innerHTML =
      '<img src="' +
      iconUrl(ui.inv[from].id) +
      '">' +
      (qty > 1 ? "<b>" + qty + "</b>" : "");
    ghost.style.display = "block";
    moveGhost(e);
    render();
  };
  const endDrag = (e, cancel) => {
    const d = drag;
    drag = null;
    ghost.style.display = "none";
    if (!cancel) {
      const t = document.elementFromPoint(e.clientX, e.clientY),
        slot = t && t.closest(".slot");
      if (slot && slot.dataset.i !== undefined)
        transfer(d.from, +slot.dataset.i, d.qty);
      else if (!(t && t.closest("#inv, #bag"))) {
        // soltou fora do inventário: joga no chão
        const it = takeFromSlot(d.from, d.qty);
        if (it && !(ui.dropToWorld && ui.dropToWorld(it.id, it.qty)))
          addItem(it.id, it.qty);
      }
    }
    render();
  };

  const tapBag = (i) => {
    if (pend < 0) {
      if (ui.inv[i]) pend = i;
    } else {
      transfer(pend, i, ui.inv[pend].qty);
      pend = -1;
    }
    render();
  };

  const bind = (el, i, kind) => {
    let st = null; // gesto em andamento: { id, x, y, last, timer }
    el.dataset.i = i;
    el.oncontextmenu = (ev) => ev.preventDefault();
    el.onpointerdown = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      st = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e, timer: 0 };
      const it = ui.inv[i];
      if (it && it.qty > 1)
        st.timer = setTimeout(() => {
          // segurou parado: divide a pilha ao meio
          const cur = ui.inv[i];
          if (!st || drag || !cur || cur.qty < 2) return;
          startDrag(i, Math.floor(cur.qty / 2), st.last);
          if (navigator.vibrate) navigator.vibrate(15);
        }, HOLD_MS);
    };
    el.onpointermove = (e) => {
      if (!st || e.pointerId !== st.id) return;
      st.last = e;
      if (drag) return moveGhost(e);
      if (
        ui.inv[i] &&
        Math.hypot(e.clientX - st.x, e.clientY - st.y) > DRAG_PX
      ) {
        clearTimeout(st.timer);
        startDrag(i, ui.inv[i].qty, e);
      }
    };
    const finish = (e, cancel) => {
      if (!st || e.pointerId !== st.id) return;
      clearTimeout(st.timer);
      st = null;
      if (drag) endDrag(e, cancel);
      else if (!cancel) {
        if (kind === "hot") ui.select(i);
        else tapBag(i);
      }
    };
    el.onpointerup = (e) => finish(e, false);
    el.onpointercancel = (e) => finish(e, true);
  };

  const add = (parent, i, kind) => {
    const el = document.createElement("button");
    el.className = "slot";
    bind(el, i, kind);
    parent.appendChild(el);
    slots.push({ el, i, kind });
  };
  for (let i = 0; i < HS; i++) add(inv, i, "hot");
  const bb = document.createElement("button");
  bb.className = "slot bagbtn";
  bb.innerHTML = '<img src="' + iconUrl("bag") + '">';
  bb.onpointerdown = (e) => {
    e.preventDefault();
    bag.classList.toggle("open");
    pend = -1;
    render();
  };
  inv.appendChild(bb);
  for (let i = 0; i < HS; i++) add(document.getElementById("bhand"), i, "hand");
  for (let i = 0; i < BS; i++)
    add(document.getElementById("bstore"), HS + i, "store");
  document.getElementById("bx").onpointerdown = (e) => {
    e.preventDefault();
    bag.classList.remove("open");
    pend = -1;
    render();
  };

  ui.select = (i) => {
    ui.sel = ui.sel === i ? -1 : i;
    render();
  };
  ui.render = render;
  ui.give = (id, qty = 1) => {
    const left = addItem(id, qty);
    render();
    return qty - left;
  }; // devolve quantas couberam
  ui.select(0);
}
