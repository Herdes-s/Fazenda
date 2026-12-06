/* Painel "Análise do solo" (HTML): valores da parcela, nível de cada um e diagnóstico (modo aprendizado). */
import { GAME_INFO } from "../data/gameInfo.js";
import { ui } from "../core/state.js";

const LEVEL = { low: "baixo", ok: "adequado", high: "alto" };

export function initSoilPanel() {
  const el = document.getElementById("soil"),
    body = document.getElementById("soil-body"),
    title = document.getElementById("soil-title");
  document.getElementById("soil-x").onpointerdown = (e) => {
    e.preventDefault();
    el.classList.remove("open");
  };
  ui.showSoil = (a) => {
    const learn = GAME_INFO.mode === "aprendizado"; // no modo realista só aparecem os números
    title.textContent =
      "Análise do solo · parcela " + a.x + "," + a.y + " · dia " + a.day;
    body.innerHTML =
      '<div class="srows">' +
      a.rows
        .map(
          (r) =>
            '<div class="srow"><span>' +
            r.label +
            "</span><b>" +
            r.text +
            "</b>" +
            (learn
              ? '<i class="lv ' + r.level + '">' + LEVEL[r.level] + "</i>"
              : "") +
            "</div>",
        )
        .join("") +
      "</div>" +
      (learn && a.notes.length
        ? '<div class="snotes"><b>Diagnóstico</b><ul>' +
          a.notes.map((n) => "<li>" + n + "</li>").join("") +
          "</ul></div>"
        : "");
    el.classList.add("open");
  };
}
