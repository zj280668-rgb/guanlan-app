/* Birth-hour comparison （出生时辰对比） assembled from approved mockup
   (时辰 A): decoration cropped from the mockup into assets/hour2/, layout
   follows the mockup, five-tab dock and AI banner are the existing site
   ones. Real logic: the current profile （档案） is charted twice with
   buildChartCore, changing ONLY the birth hour (branch centre hour,
   minute 0); every row （时柱/五行/格局/喜用/十神特质/命宫） comes from that
   chart. Without a profile no values are shown. The explore page
   出生时辰对比 card opens this panel. */
(() => {
  if (document.getElementById("panel-hour")) return;
  const A = "assets/hour2/";

  /* ---- twelve branches: label + clock range; charting uses the
         branch centre hour so only the hour changes between 甲/乙 ---- */
  const HOURS = [
    ["子", "23:00–01:00"], ["丑", "01:00–03:00"], ["寅", "03:00–05:00"],
    ["卯", "05:00–07:00"], ["辰", "07:00–09:00"], ["巳", "09:00–11:00"],
    ["午", "11:00–13:00"], ["未", "13:00–15:00"], ["申", "15:00–17:00"],
    ["酉", "17:00–19:00"], ["戌", "19:00–21:00"], ["亥", "21:00–23:00"],
  ];
  const centreHour = (i) => (2 * i) % 24; /* 子0 丑2 … 亥22 */
  /* 时柱十神 -> trait / career lines (derived from the real chart) */
  const GOD_TRAIT = {
    比肩: "自立自强 朋友助力", 劫财: "果敢好胜 敢闯敢拼",
    食神: "温和有福 才艺生财", 伤官: "聪慧锋芒 表达出众",
    偏财: "活络善交 财路宽广", 正财: "踏实勤勉 守财有道",
    七杀: "威严果断 魄力担当", 正官: "端方守序 名誉加身",
    偏印: "悟性独到 偏门有成", 正印: "仁厚好学 贵人扶持",
  };
  const GOD_CAREER = {
    比肩: "宜合伙协作 自立门户", 劫财: "宜开拓竞争 慎防破耗",
    食神: "宜技艺餐饮 衣食丰足", 伤官: "宜创意表达 以才扬名",
    偏财: "宜商贸投资 机遇得财", 正财: "宜稳业正财 积少成多",
    七杀: "宜军警管理 险中求成", 正官: "宜公职管理 步步高升",
    偏印: "宜研究玄学 独辟蹊径", 正印: "宜文教学术 贵人提携",
  };
  function currentProfile() {
    try {
      const db = JSON.parse(localStorage.getItem("xuanxu_profiles_v27") || "null");
      if (db && Array.isArray(db.items) && db.items[db.index]) return db.items[db.index];
      const p = JSON.parse(localStorage.getItem("xuanxu_profile_v1") || "null");
      if (p && p.year) return p;
    } catch (e) { /* storage unavailable */ }
    return null;
  }
  /* chart the profile at branch i: same date/gender/solar settings,
     only the hour changes */
  function chartAt(p, i) {
    return buildChartCore({
      year: p.year, month: p.month, day: p.day,
      clock: centreHour(i), minute: 0, gender: p.gender,
      useTrueSolar: !!(p.useTrueSolar && p.lng != null), longitude: p.lng,
    });
  }
  const EL_COLORS = ["#4a7a4f", "#b5341f", "#a8843c", "#c9b458", "#3d5a73"];
  const ROW_ICONS = ["柱", "行", "格", "用", "性", "业"];

  /* ---- wheel geometry: 子 centred at top, clockwise ---- */
  const C = 180, R_OUT = 170, R_IN = 106;
  const pt = (r, deg) => {
    const a = (deg - 90) * Math.PI / 180;
    return (C + r * Math.cos(a)).toFixed(1) + "," + (C + r * Math.sin(a)).toFixed(1);
  };
  const sector = (i) => {
    const a0 = i * 30 - 15, a1 = i * 30 + 15;
    return "M" + pt(R_OUT, a0) + " A" + R_OUT + "," + R_OUT + " 0 0 1 " + pt(R_OUT, a1)
      + " L" + pt(R_IN, a1) + " A" + R_IN + "," + R_IN + " 0 0 0 " + pt(R_IN, a0) + " Z";
  };
  const labelAt = (r, i) => {
    const a = (i * 30 - 90) * Math.PI / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  };
  const wheelSvg =
    '<svg class="hr2-wheel" viewBox="0 0 360 360" role="group" aria-label="十二时辰地支轮，点选时辰进行对比">'
    + '<circle cx="180" cy="180" r="174" class="hr2-ring"/>'
    + '<circle cx="180" cy="180" r="102" class="hr2-ring"/>'
    + HOURS.map((h, i) => {
      const [bx, by] = labelAt(150, i);
      const [tx, ty] = labelAt(122, i);
      return '<g class="hr2-sector" data-hour="' + i + '" role="button" tabindex="0"'
        + ' aria-label="' + h[0] + "时 " + h[1] + '对比">'
        + '<path d="' + sector(i) + '"/>'
        + '<text class="hr2-branch" x="' + bx.toFixed(1) + '" y="' + (by + 9).toFixed(1) + '">' + h[0] + "</text>"
        + '<text class="hr2-time" x="' + tx.toFixed(1) + '" y="' + (ty + 3).toFixed(1) + '">' + h[1] + "</text></g>";
    }).join("")
    + "</svg>";

  const cardHtml = (slot) =>
    '<article class="hr2-card hr2-card-' + slot + '" id="hr2-card-' + slot + '">'
    + '<header><div><h3>' + (slot === "a" ? "甲盘" : "乙盘") + "</h3>"
    + '<p><span class="hr2-card-when"></span><span class="hr2-card-clock"></span></p></div>'
    + '<span class="hr2-water" aria-hidden="true"></span></header>'
    + '<dl>' + ["八字时柱", "五行分布", "格局倾向", "用神喜忌", "性格特质", "事业财运"].map((label, i) =>
      "<div><dt><i aria-hidden=\"true\">" + ROW_ICONS[i] + "</i>" + label + "</dt>"
      + '<dd data-row="' + i + '"></dd></div>').join("")
    + '</dl><p class="hr2-card-foot"></p></article>';

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-hour";
  panel.setAttribute("aria-label", "出生时辰对比");
  panel.innerHTML =
    '<header class="hr2-hero">'
    + '<img class="hr2-hero-art" src="' + A + 'hero.webp" alt="" width="661" height="494">'
    + '<div class="hr2-brandrow">'
    + '<button type="button" class="hr2-back" aria-label="返回观澜">‹</button>'
    + '<img class="hr2-logo" src="' + A + 'logo.webp" alt="" width="96" height="93">'
    + '<div class="hr2-brand"><b>观澜阁</b><small>观古今 · 觉命局 <i>澜</i></small></div></div>'
    + '<h2 class="hr2-title">出生时辰对比'
    + '<img src="' + A + 'seal-shichen.webp" alt="" width="56" height="98"></h2>'
    + '<p class="hr2-sub">同一命局 · 两时入命 <span class="hr2-sample" id="hr2-badge">待建档案</span></p>'
    + '<p class="hr2-desc">选定十二地支时辰，横向对照排盘差异，<br>助你明晰取舍。</p>'
    + '<img class="hr2-verse" src="' + A + 'verse.webp" alt="" width="48" height="145">'
    + "</header>"

    + '<section class="hr2-wheelcard" aria-label="十二时辰地支轮">'
    + '<div class="hr2-secthead"><img src="' + A + 'compass.webp" alt="" width="50" height="59">'
    + "<h3>十二时辰地支轮<i aria-hidden=\"true\"></i></h3>"
    + '<button type="button" class="hr2-pickpill" id="hr2-slot" aria-label="切换点选替换甲盘或乙盘">点选时辰进行对比 ›</button></div>'
    + '<div class="hr2-wheelwrap">'
    + '<img class="hr2-cloud hr2-cloud-l" src="' + A + 'cloud-l.webp" alt="" width="191" height="158">'
    + '<img class="hr2-cloud hr2-cloud-r" src="' + A + 'cloud-r.webp" alt="" width="191" height="163">'
    + wheelSvg
    + '<button type="button" class="hr2-tag hr2-tag-a" id="hr2-tag-a" aria-label="点选时辰替换甲盘"></button>'
    + '<button type="button" class="hr2-tag hr2-tag-b" id="hr2-tag-b" aria-label="点选时辰替换乙盘"></button>'
    + '<div class="hr2-center"><img src="' + A + 'center-mount.webp" alt="" width="154" height="72">'
    + "<small>已选两时</small>"
    + '<p><b id="hr2-center-a"></b><span class="hr2-dui">对</span><b id="hr2-center-b"></b></p>'
    + "<span>左右滑动或点选切换</span></div>"
    + "</div></section>"

    + '<div class="hr2-secthead hr2-comparehead"><img src="' + A + 'compass.webp" alt="" width="50" height="59">'
    + "<h3>两盘对照</h3><span class=\"hr2-compare-sub\">同日生人 · 仅时辰不同</span>"
    + '<button type="button" class="hr2-full" id="hr2-full">查看完整排盘 ›</button></div>'
    + '<p class="hr2-base" id="hr2-base" role="status"></p>'
              + '<div class="hr2-compare">' + cardHtml("a") + cardHtml("b")
    + '<span class="hr2-bi" aria-hidden="true">比</span></div>'

    + '<button type="button" class="hr2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="hr2-note" id="hr2-note">* 以当前档案同日排盘两次、仅变时辰对照；无档案时不显示数值。</p>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  /* ---- state: 甲 defaults to the profile's own branch when known ---- */
  const sel = { a: 0, b: 5 };
  let slot = "b"; /* tapping a branch replaces 乙 by default */
  let profile = null;
  let charts = { a: null, b: null };
  const $ = (id) => panel.querySelector("#" + id);

  function renderCard(slotKey) {
    const i = sel[slotKey];
    const h = HOURS[i];
    const card = $("hr2-card-" + slotKey);
    card.querySelector(".hr2-card-when").textContent = h[0] + "时出生";
    card.querySelector(".hr2-card-clock").textContent = h[1];
    card.querySelector(".hr2-water").textContent = h[0];
    const rows = card.querySelectorAll("[data-row]");
    const core = charts[slotKey];
    if (!core) {
      rows[0].innerHTML = '<b class="hr2-stem">—</b>';
      rows[1].textContent = "待建档案";
      rows[2].textContent = "—";
      rows[3].textContent = "—";
      rows[4].textContent = "—";
      rows[5].textContent = "—";
      card.querySelector(".hr2-card-foot").textContent = "• 先到「我的 · 档案」添加生辰";
      return;
    }
    const hp = core.hourPillar;
    const hidden = (DZ_CG[hp.zhi] || []).join("");
    const god = getShiShen(core.dayPillar.gan, hp.gan);
    const els = ["木", "火", "土", "金", "水"];
    const total = els.reduce((sum, w) => sum + (core.energy[w] || 0), 0) || 1;
    const pct = els.map((w) => Math.round((core.energy[w] || 0) / total * 100));
    const maxEl = els[pct.indexOf(Math.max(...pct))];
    const minEl = els[pct.indexOf(Math.min(...pct))];
    const xy = core.xy || {};
    let geju = "";
    try { geju = detectGeju(core.dayPillar, core.monthPillar, xy)?.name || ""; }
    catch (e) { geju = ""; }
    let ming = "";
    try {
      const m = getBaziMingShenTai(core.yearPillar, core.monthPillar, hp).mingGong;
      ming = m.gan + m.zhi;
    } catch (e) { ming = ""; }
    rows[0].innerHTML = '<b class="hr2-stem">' + hp.gan + hp.zhi + '</b>'
      + '<i class="hr2-dot" aria-hidden="true"></i>'
      + "<small>时干十神 " + god + " · 藏干 " + hidden + "</small>";
    rows[1].innerHTML = '<span class="hr2-elbar" role="img" aria-label="五行分布：'
      + els.map((w, k) => w + pct[k] + "%").join(" ") + '">'
      + pct.map((w, k) => '<i style="width:' + w + "%;background:" + EL_COLORS[k] + '"></i>').join("")
      + "</span><small>" + els.map((w, k) => w + pct[k]).join(" ")
      + " · " + maxEl + "旺 " + minEl + "弱</small>";
    rows[2].textContent = (geju || xy.strengthName || "—")
      + (xy.strengthName && geju ? " · " + xy.strengthName : "");
    rows[3].textContent = "喜" + [xy.yongShen, xy.xiShen].filter(Boolean).join("")
      + " 忌" + [xy.jiShen, xy.chouShen].filter(Boolean).join("");
    rows[4].textContent = GOD_TRAIT[god] || "—";
    rows[5].textContent = GOD_CAREER[god] || "—";
    card.querySelector(".hr2-card-foot").textContent =
      "• 时柱藏" + hidden + (ming ? " · 命宫" + ming : "")
      + " · 日主" + core.dayPillar.gan + TG_WX[core.dayPillar.gan];
  }

  function render() {
    profile = currentProfile();
    charts = { a: null, b: null };
    if (profile && profile.year && typeof buildChartCore === "function") {
      try {
        charts.a = chartAt(profile, sel.a);
        charts.b = chartAt(profile, sel.b);
      } catch (e) { charts = { a: null, b: null }; }
    }
    panel.querySelectorAll(".hr2-sector").forEach((g) => {
      const i = Number(g.dataset.hour);
      g.classList.toggle("is-a", i === sel.a);
      g.classList.toggle("is-b", i === sel.b && i !== sel.a);
      g.setAttribute("aria-pressed", String(i === sel.a || i === sel.b));
    });
    $("hr2-tag-a").textContent = "甲 · " + HOURS[sel.a][0] + "时";
    $("hr2-tag-b").textContent = "乙 · " + HOURS[sel.b][0] + "时";
    $("hr2-tag-a").classList.toggle("on", slot === "a");
    $("hr2-tag-b").classList.toggle("on", slot === "b");
    $("hr2-center-a").textContent = HOURS[sel.a][0] + "时";
    $("hr2-center-b").textContent = HOURS[sel.b][0] + "时";
    $("hr2-slot").textContent = "点选时辰替换" + (slot === "a" ? "甲" : "乙") + "盘 ›";
    if (charts.a && charts.b) {
      const base = charts.a;
      const sameBase = ["yearPillar", "monthPillar", "dayPillar"].every((k) =>
        base[k].gan + base[k].zhi === charts.b[k].gan + charts.b[k].zhi);
      $("hr2-badge").textContent = "同日双排";
      $("hr2-base").textContent = (profile.name || "当前档案") + " · "
        + profile.year + "年" + profile.month + "月" + profile.day + "日 · 年月日柱 "
        + [base.yearPillar, base.monthPillar, base.dayPillar]
          .map((x) => x.gan + x.zhi).join(" ")
        + (sameBase ? "（两盘相同，仅时柱不同）" : "（近节气/子时交界，年月日柱亦有变化）")
        + (profile.useTrueSolar && profile.lng != null ? " · 已按真太阳时校正" : "");
      $("hr2-note").textContent = "* 以当前档案同日排盘两次、仅变时辰（取时辰中点）对照，"
        + "格局与喜用随整盘重算；仅供参考。";
    } else {
      $("hr2-badge").textContent = "待建档案";
      $("hr2-base").textContent = "尚无档案：先到「我的 · 档案」添加出生日期，"
        + "再回来同日双排对照两时辰。";
      $("hr2-note").textContent = "* 以当前档案同日排盘两次、仅变时辰对照；无档案时不显示数值。";
    }
    renderCard("a");
    renderCard("b");
  }

  function pick(i) {
    if (i === sel.a || i === sel.b) { /* tapping a chosen branch arms its slot */
      slot = i === sel.a ? "a" : "b";
    } else {
      sel[slot] = i;
    }
    render();
  }
  panel.querySelectorAll(".hr2-sector").forEach((g) => {
    g.addEventListener("click", () => pick(Number(g.dataset.hour)));
    g.addEventListener("keydown", (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        pick(Number(g.dataset.hour));
      }
    });
  });
  $("hr2-tag-a").addEventListener("click", () => { slot = "a"; render(); });
  $("hr2-tag-b").addEventListener("click", () => { slot = "b"; render(); });
  $("hr2-slot").addEventListener("click", () => {
    slot = slot === "a" ? "b" : "a";
    render();
  });

  /* swipe on the wheel cycles 乙 through the twelve branches */
  const wrap = panel.querySelector(".hr2-wheelwrap");
  let startX = null;
  wrap.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  wrap.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 42) return;
    const step = dx < 0 ? 1 : -1;
    let next = (sel.b + step + 12) % 12;
    if (next === sel.a) next = (next + step + 12) % 12;
    sel.b = next;
    slot = "b";
    render();
  });

  panel.querySelector(".hr2-back").addEventListener("click", () => switchTab("more"));
  $("hr2-full").addEventListener("click", () => switchTab("bazi"));
  panel.querySelector(".hr2-ai").addEventListener("click", () => {
    if (!window.openDepth) return;
    if (!charts.a || !charts.b) {
      window.openDepth("出生时辰对比尚无档案命盘，请先说明对比两个出生时辰需要补充的资料。");
      return;
    }
    const line = (label, i, core) => label + HOURS[i][0] + "时（" + HOURS[i][1]
      + "）时柱" + core.hourPillar.gan + core.hourPillar.zhi
      + "、喜" + [core.xy?.yongShen, core.xy?.xiShen].filter(Boolean).join("")
      + "忌" + [core.xy?.jiShen, core.xy?.chouShen].filter(Boolean).join("")
      + "、" + (core.xy?.strengthName || "");
    window.openDepth("请从传统文化角度，综合解读出生时辰对比：同一人 "
      + profile.year + "年" + profile.month + "月" + profile.day + "日生，年月日柱 "
      + [charts.a.yearPillar, charts.a.monthPillar, charts.a.dayPillar]
        .map((x) => x.gan + x.zhi).join(" ")
      + "；" + line("甲盘", sel.a, charts.a) + "；" + line("乙盘", sel.b, charts.b)
      + "。哪个时辰更合命局，给出两盘优劣与适配建议。");
  });
  /* 甲 starts at the profile's own branch when the hour is known */
  const p0 = currentProfile();
  if (p0 && !p0.unknown && p0.clock != null && p0.clock >= 0) {
    sel.a = clockToShichenIdx(p0.clock);
    if (sel.b === sel.a) sel.b = (sel.a + 5) % 12;
  }
  render();
  new MutationObserver(() => {
    if (panel.classList.contains("active")) render();
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });

  /* ---- explore page 出生时辰对比 entry opens this panel ---- */
  window.openHour2 = () => { render(); switchTab("hour"); };
  const isEntry = (e) => {
    const el = e.target.closest?.("#directory .previews article");
    if (!el) return false;
    const alt = el.querySelector("img")?.alt;
    return alt === "出生时辰对比" || alt === "Birth time";
  };
  document.addEventListener("click", (e) => {
    if (isEntry(e)) {
      e.preventDefault();
      e.stopPropagation();
      window.openHour2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isEntry(e) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      window.openHour2();
    }
  }, true);
})();
