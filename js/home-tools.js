(() => {
  const root = document.getElementById("choices");
  if (!root) return;
  const tools = ["ziwei","hehun","qimen","meihua","name","dream","chenggu",
    "zodiac","mianxiang","shouxiang","huangli"];
  function decorate(btn, key) {
    if (!btn || btn.querySelector("img.ht-img")) return;
    const label = btn.textContent.trim();
    btn.setAttribute("aria-label", label);
    btn.innerHTML = '<img class="ht-img" alt="" src="assets/home-tools/' + key +
      '.webp"><span class="ht-sr">' + label + "</span>";
  }
  function apply() {
    const personal = root.querySelector(".personal");
    const extras = root.querySelector(".extras");
    if (!personal || !extras) return;
    for (const h of root.querySelectorAll(":scope > h2")) {
      if (h.classList.contains("ht-head")) continue;
      const en = document.documentElement.lang === "en";
      const isPersonal = h.nextElementSibling === personal ||
        /我的专属|For you/.test(h.textContent);
      h.classList.add("ht-head");
      h.insertAdjacentHTML("beforeend",
        "<small>" + (isPersonal ? "MY EXCLUSIVE" : "MORE TOOLS") + "</small>" +
        (en ? "" : '<span class="ht-all">全部 ›</span>'));
    }
    for (const btn of personal.querySelectorAll("button[data-key]"))
      decorate(btn, btn.dataset.key);
    for (const key of tools)
      decorate(extras.querySelector('button[data-key="' + key + '"]'), key);
    decorate(extras.querySelector("#draw"), "lot");
  }
  new MutationObserver(apply).observe(root, { childList: true, subtree: true });
  apply();
})();
