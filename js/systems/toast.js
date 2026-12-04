/* Mensagem flutuante curta sobre o player. */
export function say(scene, p, msg) {
  const t = scene.add
    .text(p.x, p.y - 26, msg, {
      fontSize: "9px",
      color: "#fff",
      backgroundColor: "rgba(0,0,0,.55)",
      padding: { x: 3, y: 1 },
      resolution: 2,
    })
    .setOrigin(0.5)
    .setDepth(1e5);
  scene.tweens.add({
    targets: t,
    y: t.y - 14,
    alpha: 0,
    duration: 700,
    onComplete: () => t.destroy(),
  });
}
