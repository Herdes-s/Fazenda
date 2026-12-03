/* Botão que mostra/esconde as hitboxes de colisão. */
export function setupDebug(scene) {
  const btn = document.getElementById("dbg"),
    dbg = scene.physics.world.createDebugGraphic();
  dbg.setDepth(99999);
  let on = false;
  const apply = () => {
    scene.physics.world.drawDebug = on;
    dbg.setVisible(on);
    if (!on) dbg.clear();
    btn.textContent = "Hitbox: " + (on ? "on" : "off");
  };
  apply();
  btn.onclick = () => {
    on = !on;
    apply();
  };
}
