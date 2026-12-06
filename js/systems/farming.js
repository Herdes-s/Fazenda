/* Ações com itens: enxada ara e revolve, pá coleta esterco, kit analisa o solo, calcário/adubos/esterco vão na terra arada. */
import { T, facing } from "../core/utils.js";
import { ui, plots, clock } from "../core/state.js";
import { GAME_INFO } from "../data/gameInfo.js";
import { takeFromSlot } from "../core/inventory.js";
import { newPlot, applyInput, analyse, plotKey } from "../core/soilChem.js";
import { Hand } from "./hand.js";
import { say } from "./toast.js";
import { soilTint } from "./soil.js";

export class Farming {
  constructor(scene, player, world, animals) {
    this.scene = scene;
    this.p = player;
    this.world = world;
    this.animals = animals;
    this.hand = new Hand(scene);
    ui.onAction = () => this.act();
    scene.input.keyboard.on("keydown", (e) => {
      if (e.key >= "1" && e.key <= "5") ui.select(+e.key - 1);
      if (e.code === "Space" || e.code === "KeyE") this.act();
    });
  }

  /** Tile (x, y) logo à frente do player. */
  target() {
    const b = this.p.body,
      d = facing(this.p);
    return {
      x: Math.floor((b.center.x + d[0] * 18) / T),
      y: Math.floor((b.center.y + d[1] * 18) / T),
    };
  }

  /** Parcela de terra arada à frente: { x, y, plot } ou null. */
  plotAhead() {
    const { x, y } = this.target(),
      plot = plots.get(plotKey(x, y));
    return plot ? { x, y, plot } : null;
  }

  /** Enxada: ara a grama (cria a parcela com a química do solo) ou revolve a terra arada (diminui a compactação). */
  till() {
    const { x, y } = this.target(),
      { kind, tileImg } = this.world;
    if (kind[y] && kind[y][x] === "grass") {
      kind[y][x] = "tilled";
      tileImg[y][x].setTexture("tilled").setTint(soilTint());
      plots.set(plotKey(x, y), newPlot(x, y));
      return "Terra arada";
    }
    const p = plots.get(plotKey(x, y));
    if (p) {
      p.compaction = Math.max(0, p.compaction - 0.15);
      return "Solo revolvido";
    }
    return "Não dá para arar aqui";
  }

  collect() {
    const b = this.p.body,
      d = facing(this.p);
    const i = this.animals.nearestPoop(
      b.center.x + d[0] * 14,
      b.center.y + d[1] * 14,
    );
    if (i < 0) return "Nada para coletar";
    if (!ui.give("manure", 1)) return "Mochila cheia";
    this.animals.removePoop(i);
    return "+1 Esterco";
  }

  /** Kit de análise: abre o painel com a química da parcela à frente. */
  sample() {
    const a = this.plotAhead();
    if (!a) return "Use em terra arada";
    ui.showSoil({ x: a.x, y: a.y, day: clock.day, ...analyse(a.plot) });
    return "Amostra analisada";
  }

  /** Calcário, adubos e esterco: gasta 1 unidade e aplica na parcela à frente. */
  fertilize(it) {
    const a = this.plotAhead();
    if (!a) return "Só em terra arada";
    if (!takeFromSlot(ui.sel, 1)) return "Acabou";
    const effect = applyInput(a.plot, it.id);
    ui.render();
    return "Aplicou " + it.name.split(" (")[0] + " · " + effect;
  }

  say(msg) {
    say(this.scene, this.p, msg);
  }

  act() {
    const it = ui.inv[ui.sel];
    let msg = it ? "Usou " + it.name : "Mão vazia";
    if (it && it.id === "shovel") msg = this.collect();
    else if (it && it.id === "hoe") msg = this.till();
    else if (it && it.id === "soil_kit") msg = this.sample();
    else if (it && GAME_INFO.soil.inputs[it.id]) msg = this.fertilize(it);
    if (it) this.hand.swing();
    this.say(msg);
  }

  update() {
    this.hand.update(this.p, this.target());
  }
}
