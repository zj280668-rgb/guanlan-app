// Presentation only. All day data, pillars and compatibility points come from existing charts.
(() => {
  const by = (id) => document.getElementById(id),
    english = () => document.documentElement.lang === "en";

  const headings = {
    bazi: ["八字命盘", "BaZi"],
    hepan: ["双人合盘", "Synastry"],
    qimen: ["奇门遁甲", "Qi Men"],
    meihua: ["梅花易数", "Plum Blossom"],
    liuyao: ["六爻", "Liu Yao"],
    ziwei: ["紫微斗数", "Zi Wei"],
    name: ["姓名五行", "Names"],
    zodiac: ["星座运势", "Zodiac"],
    huangli: ["万年历", "Calendar"],
    hehun: ["八字合婚", "Marriage"],
    mianxiang: ["面相", "Face"],
    shouxiang: ["手相", "Palm"],
    chenggu: ["称骨算命", "Bone weight"],
    dream: ["周公解梦", "Dreams"],
    more: ["探索", "Explore"],
    mine: ["我的", "Me"],
  };
  function labels() {
    const en = english();
    for (const [key, pair] of Object.entries(headings)) {
      const panel = by("panel-" + key);
      let h = panel.querySelector(".pageBrush");
      if (!h) {
        h = document.createElement("h1");
        h.className = "pageBrush";
        panel.prepend(h);
      }
      h.textContent = pair[+en]; h.dataset.seal=({hepan:"合",bazi:"命",mine:"我",more:"探",huangli:"历"})[key]||pair[0][0];
    }
    [...by("depth").children].forEach(
      (el, i) => (el.textContent = (en ? ["Basic", "Pro"] : ["普通", "专业"])[i]),
    );
    [...by("palette").children].forEach(
      (el, i) => (el.textContent = (en ? ["Paper", "Ink", "Jade"] : ["宣纸", "玄黑", "青黛"])[i]),
    );
    document
      .querySelectorAll(".editChart")
      .forEach((el) => (el.textContent = en ? "Edit inputs" : "修改资料"));
  }
  labels();
  const palette = {木:1,火:1,土:1,金:1,水:1};
  const swatches=elements=>window.wardrobe(elements[1]);
  const link = by("detailsLink"),
    detail = by("dayDetail");
  function renderDay(open) {
    const en = english();
    link.setAttribute("aria-expanded", String(open));
    link.textContent = open ? (en ? "Back to home" : "返回首页") : en ? "Daily details" : "查看详解 〉";
    detail.hidden = !open;
    by("choices").hidden = open;
    if (!open) return;
    const a = Day44.readDay(new Date(), computeUserChart()),
      w = a.sw;
    detail.innerHTML =
      "<h2>" +
      (en ? "Colors to wear" : "五行穿衣") +
      "</h2>" +
      swatches([wxShengWo(w), w, wxSheng(w), wxKe(w), wxKeWo(w)]) +
      '<button class="btn btn-secondary" onclick="switchTab(\'huangli\')">' +
      (en ? "Calendar" : "查看万年历") +
      "</button>";
  }
  link.onclick = () => {
    renderDay(detail.hidden);
    if(!detail.hidden){
      const data=Day44.readDay(new Date(),computeUserChart());
      const intro=document.createElement("p");
      intro.textContent=[data.idea,data.avoid].filter(x=>typeof x==="string").join(" ");
      detail.prepend(intro);
      detail.scrollIntoView({block:"start",behavior:"smooth"});
    }
  };
  by("dock").addEventListener("click", e => { if (!e.target.closest("#deepButton")) renderDay(false) });
  by("brand").addEventListener("click", () => renderDay(false));
  new MutationObserver(() => {
    labels();
    renderDay(!detail.hidden);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  renderDay(false);
  const pillars = by("bazi-pillars");
  new MutationObserver(() => {
    pillars.querySelectorAll(".pillar-gan,.pillar-zhi").forEach((el) => {
      const v = el.textContent.trim();
      el.dataset.element = TG_WX[v] || DZ_WX[v] || "";
    });
  }).observe(pillars, { childList: true });
  by("depth").onclick = (e) => {
    if (!e.target.matches("button")) return; localStorage.setItem("gl-mode",e.target===by("depth").lastElementChild?"pro":"basic");
    for (const b of by("depth").children) b.setAttribute("aria-pressed", String(e.target === b));
  };
  for (const id of ["bazi-result", "syn26"]) {
    const result = by(id);
    const toggle = document.createElement("button");
    toggle.className = "editChart";
    result.before(toggle);
    toggle.onclick = () => {
      result.closest(".card").classList.remove("viewChart");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    new MutationObserver(() => {
      const ready = id === "syn26" ? !!result.querySelector(".hp-charts") : result.classList.contains("show");
      toggle.textContent = english() ? "Edit inputs" : "修改资料";
      result.closest(".card").classList.toggle("viewChart", ready);
      if (ready && result.closest(".active")) window.scrollTo({ top: 0, behavior: "instant" });
    }).observe(result, { childList: true, attributes: true, attributeFilter: ["class"] });
  }
  // The radar axes count visible stems and branches, without changing the weighted score.
  window.chartArtwork = (people, score, en) => {
    const keys = Object.keys(palette);
    const values = people.map((p) =>
      keys.map(
        (k) =>
          Object.values(p.pillars)
            .flatMap((v) => [v.stemElement, v.branchElement])
            .filter((x) => x === k).length,
      ),
    );
    const max = Math.max(4, ...values.flat());
    const point = (i, r) => [
      100 + Math.sin((i * 2 * Math.PI) / 5) * r,
      97 - Math.cos((i * 2 * Math.PI) / 5) * r,
    ];
    const polygon = (v, style = "") =>
      '<polygon points="' +
      keys.map((_, i) => point(i, (66 * v[i]) / max).join(",")).join(" ") +
      '" ' +
      style +
      "/>";
    const rings = [1, 2, 3, 4].map((n) => polygon(Array(5).fill((n * max) / 4))).join("");
    const axes = keys
      .map((k, i) => {
        const [x, y] = point(i, 85);
        return `<path d="M100 97L${point(i, 66)}"/><text x="${x}" y="${y + 5}" data-element="${k}">${en ? ["W", "F", "E", "M", "Wa"][i] : k}</text>`;
      })
      .join("");
    const shapes = values.map((v, i) => {
      const dots = v.map((n,j) => {
        const [x,y] = point(j,66*n/max);
        return `<circle cx="${x}" cy="${y}" r="3.6"/>`;
      }).join("");
      return `<g class="series${i}">${polygon(v)}${dots}</g>`;
    }).join("");
    return `<div class="comparison"><div class="scoreRing"><svg viewBox="0 0 120 120" aria-hidden="true"><defs>
      <linearGradient id="pairGold" x1="0" y1="1" x2="1" y2="0">
        <stop stop-color="#94662f"/><stop offset=".36" stop-color="#e7b768"/><stop offset=".62" stop-color="#fff1c2"/><stop offset="1" stop-color="#bc863c"/>
      </linearGradient>
      <path id="pairCloud" d="M37 5Q48 5 51 0C52 -5 56 -4 57 -6Q60 -12 63 -6C64 -4 68 -5 69 0Q72 5 83 5M47 4Q55 3 55 0C55 -3 59 -3 59 0Q59 2 57 1M73 4Q65 3 65 0C65 -3 61 -3 61 0Q61 2 63 1"/>
      </defs>
      <g stroke="url(#pairGold)" stroke-width=".7"><use href="#pairCloud"/><use href="#pairCloud" transform="rotate(180 60 60)"/>
      <circle cx="60" cy="60" r="58"/><circle cx="60" cy="60" r="55"/><circle cx="60" cy="60" r="46"/></g>
      <circle cx="60" cy="60" r="50" stroke="#e1c493" stroke-opacity=".45" stroke-width="4"/>
      <path d="M60 3l3 5-3 5-3-5zM15 60l2-2 2 2-2 2zM101 60l2-2 2 2-2 2z" fill="#c59549" stroke="none"/>
      <circle cx="60" cy="60" r="50" stroke-width="4" stroke-linecap="round" stroke="url(#pairGold)" pathLength="100" stroke-dasharray="${score} 100" transform="rotate(-90 60 60)"/></svg><small>${en ? "Zi Wei" : "紫微合盘"}</small><strong>${score}</strong><small>/ 100</small></div><div><svg viewBox="0 0 200 185" role="img" aria-label="${en ? "Element counts" : "干支五行计数"} · ${keys.join(" ")} · ${values.map((v) => v.join(" ")).join(" / ")}"><title>${en ? "Element counts" : "干支五行计数"} · ${keys.join(" ")} · ${values.map((v) => v.join(" ")).join(" / ")}</title>${rings + axes + shapes}</svg><div class="legend">${en ? "A" : "第一人"}<span>${en ? "B" : "第二人"}</span></div></div></div>`;
  };
})();
