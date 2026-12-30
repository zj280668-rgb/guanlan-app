/* Swap dock SVG glyphs for icons cropped from the user's reference
   image (assets/nav2/). Second tab stays 观澜, centre reads 观澜AI/问事.
   shell.js may redraw the dock (language/profile change), so re-apply. */
(() => {
  const dock = document.getElementById("dock");
  if (!dock) return;
  const icons = {
    home: "assets/nav2/home.png",
    more: "assets/nav2/guanlan.png",
    oracle: "assets/nav2/ai.png",
    archive: "assets/nav2/archive.png",
    mine: "assets/nav2/mine.png",
  };
  let applying = false;
  function apply() {
    if (applying) return;
    applying = true;
    for (const btn of dock.querySelectorAll("button[data-key]")) {
      const src = icons[btn.dataset.key];
      if (!src || btn.querySelector("img.nav2-ic")) continue;
      const svg = btn.querySelector("svg");
      const img = document.createElement("img");
      img.className = "nav2-ic";
      img.src = src;
      img.alt = "";
      if (svg) svg.replaceWith(img);
      else btn.prepend(img);
      if (btn.dataset.key === "oracle" && document.documentElement.lang !== "en") {
        const span = btn.querySelector("span");
        if (span) span.textContent = "观澜AI问事";
      }
    }
    applying = false;
  }
  new MutationObserver(apply).observe(dock, { childList: true });
  apply();
})();
