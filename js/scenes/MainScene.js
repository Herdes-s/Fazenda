/* Cena principal: só monta e atualiza os sistemas. */
import { buildWorld } from "../systems/world.js";
import { createPlayer, updatePlayer } from "../systems/player.js";
import { Animals } from "../systems/animals.js";
import { Farming } from "../systems/farming.js";
import { Drops } from "../systems/drops.js";
import { Soil } from "../systems/soil.js";
import { tick } from "../core/clock.js";
import { setupCamera } from "../systems/camera.js";
import { setupDebug } from "../ui/debug.js";

export class MainScene extends Phaser.Scene {
  constructor() {
    super("Main");
  }

  create() {
    const world = buildWorld(this);
    this.player = createPlayer(this, world.blockers);
    this.animals = new Animals(this, world.blockers, this.player);
    this.farming = new Farming(this, this.player, world, this.animals);
    this.drops = new Drops(this, this.player);
    this.soil = new Soil(world);
    setupCamera(this, this.player);
    setupDebug(this);
  }

  update(_, dt) {
    tick(dt);
    this.soil.update();
    this.animals.update(dt);
    updatePlayer(this.player);
    this.farming.update();
  }
}
