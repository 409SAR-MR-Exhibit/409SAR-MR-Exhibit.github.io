// Separate stills allow Panel 01 to use its natural 3:1 ratio while Panels 02
// and 03 retain their original 1280 × 240 pixels and animation durations.
(() => {
  const panels = [
    {
      number: "01", width: 2172, height: 724, duration: 1700,
      alt: "01 — S2 & S3 CELL. A SHARED UNDERSTANDING. The team shares information so everyone has a common understanding of the situation. ONE SHARED PICTURE. Tropical atlas with purple names Emma, Lucy, Grace and Sophie, and marker pens and caps."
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
    panel.src = `/media/function-08-panel-${panel.number}.png`;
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
