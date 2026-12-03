/* Inventário: barra de 5 slots + botão da mochila (5 da mão + 10 guardados, troca por toque). */
import { GAME_INFO } from "../data/gameInfo.js";
import { ui } from "../core/state.js";
import { iconUrl } from "../data/assets.js";

export function initInventory() {
  const HS = GAME_INFO.inventory.handSlots,
    BS = GAME_INFO.inventory.bagSlots;
  const inv = document.getElementById("inv"),
    bag = document.getElementById("bag");
  const hot = [],
    hand2 = [],
    store = [];
  let pend = -1; // slot marcado para trocar de lugar

  const label = (i, num) => {
    const it = ui.inv[i];
    return (
      (it
        ? '<img src="' +
          iconUrl(it.id) +
          '">' +
          (it.qty > 1 ? "<b>" + it.qty + "</b>" : "")
        : "") + (num ? "<i>" + (i + 1) + "</i>" : "")
    );
  };
  const render = () => {
    hot.forEach((b, i) => {
      b.innerHTML = label(i, true);
      b.classList.toggle("on", i === ui.sel);
    });
    hand2.forEach((b, i) => {
      b.innerHTML = label(i, true);
      b.classList.toggle("pend", i === pend);
    });
    store.forEach((b, i) => {
      b.innerHTML = label(HS + i, false);
      b.classList.toggle("pend", HS + i === pend);
    });
  };
  const tapBag = (i) => {
    if (pend < 0) {
      if (ui.inv[i]) pend = i;
    } else {
      if (pend !== i) [ui.inv[pend], ui.inv[i]] = [ui.inv[i], ui.inv[pend]];
      pend = -1;
    }
    render();
  };
  const add = (parent, list, i, fn) => {
    const b = document.createElement("button");
    b.className = "slot";
    b.onpointerdown = (e) => {
      e.preventDefault();
      fn(i);
    };
    parent.appendChild(b);
    list.push(b);
  };

  for (let i = 0; i < HS; i++) {
    add(inv, hot, i, (j) => ui.select(j));
    add(document.getElementById("bhand"), hand2, i, tapBag);
  }
  for (let i = 0; i < BS; i++)
    add(document.getElementById("bstore"), store, HS + i, tapBag);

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
  ui.give = (id, name) => {
    // empilha se já existe; senão usa slot livre (mochila primeiro)
    const s = ui.inv.find((x) => x && x.id === id);
    if (s) s.qty = (s.qty || 1) + 1;
    else {
      const free = ui.inv
        .map((x, k) => (x ? -1 : k))
        .filter((k) => k >= 0)
        .sort((a, b) => (b >= HS) - (a >= HS) || a - b)[0];
      if (free === undefined) return false;
      ui.inv[free] = { id, name, qty: 1 };
    }
    render();
    return true;
  };
  ui.select(0);
}
