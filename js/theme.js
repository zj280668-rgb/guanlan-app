(function () {
  var THEME_COLOR = { parchment: "#f8f5ed", light: "#e6efed", ink: "#101114" };
  function syncThemeColor(set) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLOR[set] || "#f8f5ed");
  }
  var saved = localStorage.getItem("xuanxu_theme") || "parchment";
  document.body.setAttribute("data-theme", saved);
  syncThemeColor(saved);
  document.querySelectorAll(".theme-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-set") === saved);
    btn.setAttribute("aria-pressed", String(btn.dataset.set === saved));
    btn.addEventListener("click", function () {
      var set = btn.getAttribute("data-set");
      document.body.setAttribute("data-theme", set);
      localStorage.setItem("xuanxu_theme", set);
      syncThemeColor(set);
      document.querySelectorAll(".theme-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.set === set);
        b.setAttribute("aria-pressed", String(b.dataset.set === set));
      });
    });
  });
})();
