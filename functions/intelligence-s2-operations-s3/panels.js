// Separate stills preserve the original 1280 × 240 panel dimensions and
// animation durations while allowing individual artwork updates.
(() => {
  const panels = [
    {
      number: "01", width: 1280, height: 240, duration: 1700,
      alt: "01 — S2 & S3 CELL. SEE THE SITUATION. We gather information, study the ground and piece together a clearer picture of the battlefield so commanders can understand what lies ahead. CLARITY STARTS WITH INFORMATION."
    },
    {
      number: "02", width: 1280, height: 240, duration: 1650,
      alt: "02 — TURN INTENT INTO A PLAN. We translate understanding into a workable plan, synchronising movement, tasks and support so the battalion can act together. GOOD PLANS CREATE COORDINATED ACTION."
    },
    {
      number: "03", width: 1280, height: 240, duration: 1650,
      alt: "03 — DIRECT THE FIGHT. By linking information, decisions and action, the cell helps the battalion coordinate its forces and execute the commander's intent. ONE PICTURE. ONE PLAN. ONE FORCE."
    }
  ];
  const images = document.querySelectorAll("[data-s2-panel]");
  const stage = document.querySelector(".visual-stage");
  const fullscreen = document.querySelector("[data-viewer]");
  const ready = panels.map((panel) => {
    panel.src = `/media/function-08-panel-${panel.number}.png?v=2`;
    const preload = new Image();
    preload.src = panel.src;
    return preload.decode();
  });
  let index = 0;
  function showPanel() {
    const panel = panels[index];
    images.forEach((image) => {
      image.src = panel.src;
      image.width = panel.width;
      image.height = panel.height;
      image.alt = panel.alt;
    });
    stage.dataset.panel = fullscreen.dataset.panel = panel.number;
    window.setTimeout(() => {
      index = (index + 1) % panels.length;
      showPanel();
    }, panel.duration);
  }
  // As with the original animated WebP, begin playback only once its artwork
  // is decoded, so slow connections cannot skip the first panel.
  Promise.all(ready).then(() => {
    stage.dataset.panelsReady = "true";
    showPanel();
  }).catch(() => {
    // Keep the supplied first panel visible if a later asset cannot load.
  });
})();
