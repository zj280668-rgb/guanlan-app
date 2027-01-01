// Only live labels need JS. The artwork is scoped in CSS, including pseudo-elements.
(() => {
  const detail = document.getElementById("dayDetail");
  const mine = document.querySelector(".mineArt:has(img[src$='/namecard.webp'])");
  const ink = () => document.body.dataset.theme === "ink" && document.documentElement.lang !== "en";
  const directory = document.getElementById("directory");
  const quiz = document.getElementById("qz2-prog-pill");
  function syncCatalog() {
    const catalog = directory.querySelector(".previews");
    if (!catalog) return;
    if (!ink()) {
      catalog.querySelector(".inkAll")?.remove();
      catalog.querySelector(".inkProgress")?.remove();
      return;
    }
    if (!catalog.querySelector(".inkAll")) {
      const all = document.createElement("button");
      all.className = "inkAll";
      all.type = "button";
      all.setAttribute("aria-label", "全部工具");
      all.onclick = () => directory.querySelector(".exBar [data-focus]").click();
      catalog.append(all);
    }
    const progress = catalog.querySelector(".inkProgress") || document.createElement("small");
    progress.className = "inkProgress";
    progress.textContent = quiz?.textContent || "开始闯关";
    if (!progress.parentNode) catalog.append(progress);
  }
  new MutationObserver(syncCatalog).observe(directory, {childList:true});
  if (quiz) new MutationObserver(syncCatalog).observe(quiz, {childList:true});
  const tree = document.getElementById("alive2-tree");
  function syncTree() {
    const wrap = tree?.querySelector(".at-imgwrap");
    if (!wrap) return;
    if (!ink()) {
      delete wrap.dataset.days;
      delete wrap.dataset.leaves;
      return;
    }
    const state = window.__alive2.treeState();
    wrap.dataset.days = "已浇灌 " + state.days.length + " 天";
    wrap.dataset.leaves = "福叶 " + state.leaves + " 枚";
  }
  if (tree) new MutationObserver(syncTree).observe(tree, {childList:true});
  function render() {
    syncTree();
    syncCatalog();
    if (!ink()) {
      detail.querySelector(".inkDay")?.remove();
      detail.querySelector(".inkHours")?.remove();
      mine?.querySelector(".inkIdentity")?.remove();
      return;
    }
    if (mine && document.getElementById("panel-mine").classList.contains("active")) {
      const c = computeUserChart();
      const label = mine.querySelector(".inkIdentity") || document.createElement("span");
      label.className = "inkIdentity";
      label.textContent = c ? [c.p.name || "我的命盘", getLunarDateStr(c.lunar), [c.yearP,c.monthP,c.dayP,c.hourP].map(p => p ? p.gan + p.zhi : "时辰不详").join("  ")].join("\n") : "尚未建立生辰档案\n查看命盘名片  〉";
      if (!label.parentNode) mine.append(label);
    }
    if (detail.hidden || detail.querySelector(".inkDay")) return;
    const now = new Date();
    const a = Day44.readDay(now, computeUserChart());
    const header = document.createElement("section");
    header.className = "inkDay";
    header.innerHTML = '<header><small></small><strong></strong><span></span><p></p></header><div><article>宜</article><article>忌</article></div>';
    header.querySelector("small").textContent = now.getFullYear() + " 年";
    header.querySelector("strong").textContent = (now.getMonth()+1) + "月" + now.getDate() + "日";
    header.querySelector("span").textContent = "农历" + a.l.getMonthInChinese() + "月" + a.l.getDayInChinese() + " · " + a.day + "日";
    header.querySelector("p").textContent = a.l.getDayTianShen() + " · " + a.officer + "日 · 冲" + a.chong + " 煞" + a.sha;
    header.querySelectorAll("article").forEach((col,i) => {
      for (const item of (i ? a.ji : a.yi).slice(0,4)) {
        const row = document.createElement("div");
        row.textContent = item;
        col.append(row);
      }
    });
    detail.prepend(header);
    const extra = document.createElement("section");
    extra.className = "inkHours";
    extra.innerHTML = '<button type="button" aria-label="每日一签">求签</button><aside><strong>今日物候</strong><p></p><small></small></aside><h3>今日时辰 · 吉凶</h3><div></div>';
    extra.querySelector("button").onclick = () => window.openSign2();
    extra.querySelector("p").textContent = a.l.getWuHou();
    extra.querySelector("small").textContent = document.querySelector("#blessing b").textContent;
    for (const hour of a.l.getTimes()) {
      const cell = document.createElement("span");
      cell.textContent = [hour.getZhi()+"时", hour.getMinHm(), hour.getTianShenLuck()].join("\n");
      extra.lastChild.append(cell);
    }
    detail.querySelector(".silks")?.after(extra);
  }
  const observer = new MutationObserver(render);
  observer.observe(document.body, {attributes:true,attributeFilter:["data-theme"]});
  observer.observe(document.documentElement, {attributes:true,attributeFilter:["lang"]});
  observer.observe(detail, {childList:true,attributes:true,attributeFilter:["hidden"]});
  observer.observe(document.getElementById("panel-mine"), {attributes:true,attributeFilter:["class"]});
  observer.observe(document.getElementById("list27"), {childList:true});
  render();
})();
