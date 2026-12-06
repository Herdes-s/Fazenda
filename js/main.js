/* Roça Viva — ponto de entrada. */
import { PreloadScene } from "./scenes/PreloadScene.js";
import { MainScene } from "./scenes/MainScene.js";
import { initHud } from "./ui/hud.js";
import { initJoystick } from "./ui/joystick.js";
import { initInventory } from "./ui/inventory.js";
import { initActionButton } from "./ui/actionButton.js";
import { initClockHud } from "./ui/clockHud.js";
import { initWeatherHud } from "./ui/weatherHud.js";
import { initRainFx } from "./ui/rainFx.js";
import { initSoilPanel } from "./ui/soilPanel.js";
import { initWeather } from "./core/weather.js";

// UI primeiro: a cena já espera ui.select/ui.give prontos.
initWeather();
initHud();
initJoystick();
initInventory();
initActionButton();
initClockHud();
initWeatherHud();
initRainFx();
initSoilPanel();

new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  backgroundColor: "#3f7a2c",
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight,
  },
  physics: { default: "arcade", arcade: { debug: false } },
  scene: [PreloadScene, MainScene],
});
