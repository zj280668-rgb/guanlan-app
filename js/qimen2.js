/* Qi Men assembled from approved mockup (qimen C · 观澜亭九宫): decoration
   cropped from the mockup into assets/qimen2/, whole-card backgrounds use
   those crops, dynamic data/algorithm untouched. This script only moves
   existing nodes into mockup order (head, hero, cast card, nine-palace
   grid, fortune directions, reading detail, existing AI banner) and
   re-presents the rendered board: per-palace verdict from its gate
   (开休生吉 / 景杜平 / 伤惊死凶, 三奇临吉门为大吉) and fortune directions
   from gate/deity palaces (休门喜 / 生门财 / 景门文昌 / 六合桃花).
   Board/detail stay inside #qm-result so its click delegation keeps working. */
(() => {
  const panel = document.getElementById("panel-qimen");
  if (!panel || document.getElementById("qimenHead")) return;
  const result = document.getElementById("qm-result");
  const form = document.getElementById("qm-form");
  const board = document.getElementById("qm-board");
  if (!result || !form || !board) return;
  const en = () => document.documentElement.lang === "en";
  const L = (a, b) => (en() ? b : a);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const PALACE = {
    4: { tri: "巽", dir: "东南", en: "SOUTHEAST", el: "木" },
    9: { tri: "离", dir: "正南", en: "SOUTH", el: "火" },
    2: { tri: "坤", dir: "西南", en: "SOUTHWEST", el: "土" },
    3: { tri: "震", dir: "正东", en: "EAST", el: "木" },
    5: { tri: "中", dir: "中宫", en: "CENTRE", el: "土" },
    7: { tri: "兑", dir: "正西", en: "WEST", el: "金" },
    8: { tri: "艮", dir: "东北", en: "NORTHEAST", el: "土" },
    1: { tri: "坎", dir: "正北", en: "NORTH", el: "水" },
    6: { tri: "乾", dir: "西北", en: "NORTHWEST", el: "金" },
  };
  const GATE = {
    "开门": ["吉", "宜出行", "Travel"], "休门": ["吉", "宜安坐", "Rest"],
    "生门": ["大吉", "宜求财", "Wealth"], "景门": ["平", "宜文书", "Writing"],
    "杜门": ["平", "宜收纳", "Gather"], "伤门": ["凶", "宜静守", "Stillness"],
    "惊门": ["凶", "宜慎言", "Careful speech"], "死门": ["凶", "宜静守", "Stillness"],
    Open: ["吉", "宜出行", "Travel"], Rest: ["吉", "宜安坐", "Rest"],
    Life: ["大吉", "宜求财", "Wealth"], Display: ["平", "宜文书", "Writing"],
    Seclusion: ["平", "宜收纳", "Gather"], Injury: ["凶", "宜静守", "Stillness"],
    Alarm: ["凶", "宜慎言", "Careful speech"], Death: ["凶", "宜静守", "Stillness"],
  };
  const ELEN = { "木": "Wood", "火": "Fire", "土": "Earth", "金": "Metal", "水": "Water" };
  const EL_ICON = {
    "木": '<path d="M12 3C7 8 5 13 12 21C19 13 17 8 12 3ZM12 8v10"/>',
    "火": '<path d="M12 3c1 4-4 6-4 10a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-5 0 2-1 3-2 3 .5-3 0-6-1-8Z"/>',
    "土": '<path d="M3 19 9 8l4 6 3-4 5 9ZM9 8l1.5 3M16 10l1 2"/>',
    "金": '<circle cx="10" cy="10" r="4"/><path d="M4 20c3-2 5-2 8 0s5 2 8 0M10 2v2M3 10H1.5M18.5 10H17"/>',
    "水": '<path d="M3 8c3-2.5 6-2.5 9 0s6 2.5 9 0M3 13c3-2.5 6-2.5 9 0s6 2.5 9 0M3 18c3-2.5 6-2.5 9 0s6 2.5 9 0"/>',
  };
  const elIcon = (el) =>
    '<svg class="qm2-el-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (EL_ICON[el] || "") + "</svg>";

  /* ---- header row (mockup brand row, module name) ---- */
  const head = document.createElement("header");
  head.id = "qimenHead";
  head.innerHTML =
    '<div class="qm2-head-title"><h2>' + L("奇门遁甲", "Qi Men") + "</h2>" +
    "<small>QI MEN DUN JIA</small></div>" +
    '<img class="qm2-seal" src="assets/qimen2/seal.webp" alt="" width="68" height="110">' +
    '<span class="qm2-head-rule" aria-hidden="true"></span>' +
    '<p class="qm2-slogan">' + L("观山水 · 知流向 · 居安然", "Mountains · Flow · Ease") + "</p>";
  panel.prepend(head);

  /* ---- hero card: painting crops as whole-card background ---- */
  const hero = document.createElement("section");
  hero.className = "qm2-hero";
  hero.innerHTML =
    '<div class="qm2-hero-body">' +
    '<span class="qm2-hero-pill">◎ ' + L("时家 · 拆补 · 转盘", "Hour chart · Rotating plate") + "</span>" +
    "<h3>" + L("梅枝影里 见山湖", "Plum shade, mountain lake") + "</h3>" +
    '<p class="qm2-hero-en">PLUM BRANCH · MOUNTAIN · PAVILION</p></div>' +
    '<p class="qm2-hero-vertical" id="qm2-vertical" aria-hidden="true"></p>' +
    '<div class="qm2-hero-strip" id="qm2-strip"></div>';
  head.after(hero);

  function heroDate() {
    const v = document.getElementById("qm-date")?.value;
    const d = v ? new Date(v + "T12:00:00") : new Date();
    return Number.isNaN(d.getTime()) ? new Date() : d;
  }
  function syncHero() {
    const d = heroDate();
    let lunarTxt = "", gz = "", yi = [], ji = [];
    try {
      const lunar = Solar.fromDate(d).getLunar();
      gz = lunar.getYearInGanZhiExact() + "年";
      lunarTxt = gz + lunar.getMonthInChinese() + "月" + lunar.getDayInChinese();
      yi = lunar.getDayYi() || [];
      ji = lunar.getDayJi() || [];
    } catch (e) { /* strip falls back to solar date only */ }
    const summary = document.getElementById("qm-summary")?.textContent.trim() || "";
    const ju = (summary.match(/[阴阳]遁.局/) || [""])[0];
    const leaders = (document.getElementById("qm-leaders")?.textContent || "")
      .replace(/\s+/g, "").replace(/·[^值]+(?=值使)/, " · ").replace(/·\S+$/, "").replace("值使", "").replace(" · ", "·");
    const week = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"][d.getDay()];
    const mmdd = String(d.getMonth() + 1).padStart(2, "0") + "." + String(d.getDate()).padStart(2, "0");
    document.getElementById("qm2-vertical").textContent = gz ? gz + (lunarTxt.slice(gz.length).split("月")[0] + "月") : "";
    document.getElementById("qm2-strip").innerHTML =
      '<div class="qm2-strip-date"><b>' + mmdd + "</b><small>" + week + "</small></div>" +
      '<div><b>' + esc(lunarTxt || L("农历", "Lunar")) + "</b><small>" +
      esc(yi.length ? L("农历 · 宜", "Fit · ") + yi[0] : L("农历 · 宜静观", "Fit · stillness")) +
      "</small></div>" +
      '<div><b>☁ ' + esc(ju || L("时家奇门", "Qi Men")) + "</b><small>" +
      esc(leaders && !result.hidden ? leaders : L("中五寄坤二 · 值符值使", "Centre via Kun 2")) + "</small></div>" +
      '<button type="button" class="qm2-strip-yiji" id="qm2-yiji"><span><b>' +
      L("今日宜忌", "Today") + " ›</b><small>" +
      esc(yi.length ? L("宜 ", "Fit ") + yi[0] : L("宜 赏梅 宜临水", "Plum · waterside")) +
      '</small></span><i aria-hidden="true">↗</i></button>';
    document.getElementById("qm2-yiji").onclick = () =>
      cast.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---- cast card: existing form moved, untouched ---- */
  const cast = document.createElement("section");
  cast.className = "qm2-card qm2-cast";
  cast.innerHTML =
    '<div class="qm2-card-head"><span class="qm2-seal-ico">局</span><div><h3>' +
    L("起局", "Cast") + "</h3><small>CAST THE CHART</small></div>" +
    '<span class="qm2-method">' + L("时家 · 拆补 · 转盘 · 中五寄坤二", "Hour · Chaibu · Rotating") + "</span></div>";
  cast.append(form);
  const hint = panel.querySelector(".empty46");
  if (hint) cast.append(hint);
  hero.after(cast);

  /* ---- nine-palace grid card inside #qm-result ---- */
  const layout = result.querySelector(".qm-layout");
  const boardSide = layout?.firstElementChild;
  const summaryRow = document.getElementById("qm-summary")?.parentElement;
  const grid = document.createElement("section");
  grid.className = "qm2-card qm2-grid-card";
  grid.innerHTML =
    '<div class="qm2-card-head"><img class="qm2-flower" src="assets/qimen2/flower.webp" alt="" width="66" height="62">' +
    "<div><h3>" + L("九宫格", "Nine Palaces") + "</h3><small>NINE PALACE GRID</small></div>" +
    '<button type="button" class="qm2-head-link" id="qm2-grid-link"></button></div>';
  if (summaryRow) grid.append(summaryRow);
  const manual = document.getElementById("qm-manual");
  if (manual) grid.append(manual);
  if (boardSide) grid.append(boardSide);

  /* ---- fortune directions (mockup four cards) ---- */
  const FORTUNE = [
    { key: "xi", name: "喜神位", en: "JOY", icon: "icon-xi", phrase: "喜乐相逢", phraseEn: "Joy meets you", basis: "休门落宫", find: (c) => c.door === "休门" || c.door === "Rest" },
    { key: "cai", name: "财神位", en: "WEALTH", icon: "icon-cai", phrase: "财星亨通", phraseEn: "Wealth flows", basis: "生门落宫", find: (c) => c.door === "生门" || c.door === "Life" },
    { key: "wen", name: "文昌位", en: "WISDOM", icon: "icon-wen", phrase: "文思有成", phraseEn: "Words take form", basis: "景门落宫", find: (c) => c.door === "景门" || c.door === "Display" },
    { key: "tao", name: "桃花位", en: "LOVE", icon: "icon-tao", phrase: "缘分自来", phraseEn: "Fate arrives", basis: "六合落宫", find: (c) => c.god === "六合" || c.god === "Harmony" },
  ];
  const fortune = document.createElement("section");
  fortune.className = "qm2-fortune";
  fortune.innerHTML =
    '<div class="qm2-fortune-head"><div><h3>' + L("吉位方位", "Fortune Directions") +
    "</h3><small>FORTUNE DIRECTIONS</small></div>" +
    '<button type="button" class="qm2-head-link" id="qm2-fortune-all">' +
    L("查看全部", "View all") + " ›</button></div>" +
    '<div class="qm2-fortune-row">' +
    FORTUNE.map((f) =>
      '<button type="button" class="qm2-fortune-card tone-' + f.key + '" data-fortune="' + f.key + '">' +
      '<img src="assets/qimen2/' + f.icon + '.webp" alt="" width="114" height="114">' +
      "<b>" + L(f.name, f.en) + '</b><span class="qm2-fortune-dir">—</span>' +
      "<small>" + L(f.basis + " · " + f.phrase, f.phraseEn) + '</small><i aria-hidden="true"></i></button>'
    ).join("") + "</div>";

  /* ---- reading detail card ---- */
  const reading = document.createElement("section");
  reading.className = "qm2-card qm2-reading-card";
  reading.innerHTML =
    '<div class="qm2-card-head"><span class="qm2-seal-ico">断</span><div><h3>' +
    L("断语与格局", "Reading & Patterns") + "</h3><small>READING · SIGNIFICATORS · PATTERNS</small></div></div>";
  result.append(grid, fortune, reading);
  for (const id of ["qm-stamp", "qm-leaders", "qm-info", "qm-detail"]) {
    const n = document.getElementById(id);
    if (n) reading.append(n);
  }
  /* keep .qm-layout (with its last child) intact: qimen-view writes the
     reading into layout.lastElementChild on every cast */
  if (layout) reading.append(layout);

  /* ---- existing AI banner + note ---- */
  const banner = document.createElement("button");
  banner.type = "button";
  banner.className = "qm2-ai";
  banner.innerHTML =
    '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180">';
  banner.onclick = () => window.openDepth && window.openDepth();
  const note = document.createElement("p");
  note.className = "qm2-note";
  note.textContent = L("* AI 仅供参考 · 宜静心自省", "* AI for reference only");
  result.after(banner, note);

  /* ---- re-present rendered board in mockup cell layout ---- */
  function cellData(cell) {
    const gong = +cell.dataset.gong;
    const door = cell.querySelector(".qm-door")?.textContent.trim() || "";
    const rows = cell.querySelectorAll(".qm-row");
    const god = rows[1]?.firstElementChild?.textContent.trim() || "";
    const sky = (cell.querySelector(".qm-stems")?.firstElementChild?.textContent || "")
      .replace(/^[天H]\s*/, "").trim();
    const mark = rows[2]?.querySelector(".qm-mark")?.textContent.trim() || "";
    return { gong, door, god, sky, mark, cell, ...(PALACE[gong] || {}) };
  }
  function decorate() {
    const cells = [...board.querySelectorAll(".qm-cell")];
    if (!cells.length) return;
    const data = cells.map(cellData);
    for (const d of data) {
      const cell = d.cell;
      if (cell.querySelector(".qm2-verdict")) continue;
      if (d.gong === 5) {
        const b = cell.querySelector("b");
        if (b) b.textContent = L("中宫", "Centre");
        const v = document.createElement("span");
        v.className = "qm2-verdict qm2-center-verdict";
        v.innerHTML =
          '<img class="qm2-compass" src="assets/qimen2/compass.webp" alt="" width="64" height="64">' +
          '<span class="qm2-center-en">CENTRE</span>' +
          '<span class="qm2-verdict-sub">' + L("土 · 宜观澜", "Earth · Observe") + "</span>" +
          '<span class="qm2-wang" aria-hidden="true">' + L("旺", "旺") + "</span>";
        cell.append(v);
        continue;
      }
      const meta = cell.querySelector(".qm-meta");
      const b = meta?.querySelector("b");
      if (b && d.tri) b.textContent = d.tri;
      const dirEl = meta?.querySelector(".qm-dir");
      if (dirEl && d.dir) dirEl.textContent = en() ? d.en : d.dir;
      let [verdict, fit, fitEn] = GATE[d.door] || ["平", "宜静观", "Observe"];
      if (verdict === "吉" && (/[乙丙丁]/.test(d.sky) || /(^|\+)(Yi|Bing|Ding)(\+|$)/.test(d.sky))) verdict = "大吉";
      const v = document.createElement("span");
      v.className = "qm2-verdict tone-" + verdict;
      v.innerHTML =
        '<span class="qm2-verdict-main">' + elIcon(d.el) +
        '<b class="qm2-verdict-word">' + L(verdict, { "大吉": "Great", "吉": "Good", "平": "Calm", "凶": "Avoid" }[verdict]) + "</b></span>" +
        '<span class="qm2-verdict-sub">' + esc(en() ? ELEN[d.el] + " · " + fitEn : d.el + " · " + fit) + "</span>" +
        '<span class="qm2-cell-en">' + d.en + "</span>";
      meta?.after(v);
    }
    /* fortune directions follow the board */
    for (const f of FORTUNE) {
      const hit = data.find((d) => d.gong !== 5 && f.find(d));
      const card = fortune.querySelector('[data-fortune="' + f.key + '"]');
      if (!card) continue;
      card.querySelector(".qm2-fortune-dir").textContent =
        hit ? (en() ? hit.en : hit.dir) : "—";
      card.onclick = hit
        ? () => { hit.cell.click(); board.scrollIntoView({ behavior: "smooth", block: "center" }); }
        : null;
    }
    /* grid head link: chief palace */
    const chief = data.find((d) => d.mark.includes(en() ? "C" : "符"));
    const link = document.getElementById("qm2-grid-link");
    if (link) {
      link.textContent = chief
        ? L("本局气场 · " + chief.tri + "位最旺 ›", "Chief at " + chief.en + " ›")
        : L("上南下北 · 左东右西 ›", "South up ›");
      link.onclick = chief
        ? () => { chief.cell.click(); board.scrollIntoView({ behavior: "smooth", block: "center" }); }
        : null;
    }
    syncHero();
  }
  new MutationObserver(decorate).observe(board, { childList: true });
  document.getElementById("qm2-fortune-all").onclick = () =>
    reading.scrollIntoView({ behavior: "smooth", block: "start" });
  form.addEventListener("submit", () => setTimeout(syncHero, 60));
  document.getElementById("qm-date")?.addEventListener("change", syncHero);
  document.getElementById("qm-now")?.addEventListener("click", () => setTimeout(syncHero, 60));
  syncHero();
  decorate();
})();
