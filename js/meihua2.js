/* Mei Hua assembled from approved mockup (meihua B · 雪梅映山): decoration
   cropped from the mockup into assets/meihua2/, whole-card backgrounds use
   those crops, dynamic data/algorithm untouched. This script only moves
   existing controls and re-presents the rendered board (#mh-board) in
   mockup order: hero, meta strip, upper/lower trigrams, five elements,
   interpretation, then the original board as the detail section. */
(() => {
  const panel = document.getElementById("panel-meihua");
  if (!panel || document.getElementById("meihuaHead")) return;
  const card = panel.querySelector(".card");
  const mh24 = document.getElementById("mh24");
  if (!card || !mh24) return;
  const en = () => document.documentElement.lang === "en";
  const L = (a, b) => (en() ? b : a);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const TRI = {
    "乾": { nature: "天", el: "金", py: "QIAN", nen: "HEAVEN", keys: "健 · 行 · 刚", line: "天行健，自强不息" },
    "兑": { nature: "泽", el: "金", py: "DUI", nen: "LAKE", keys: "悦 · 说 · 润", line: "泽润万物，言悦人和" },
    "离": { nature: "火", el: "火", py: "LI", nen: "FIRE", keys: "明 · 丽 · 附", line: "火明于外，附丽而行" },
    "震": { nature: "雷", el: "木", py: "ZHEN", nen: "THUNDER", keys: "动 · 奋 · 起", line: "雷动于下，奋起而行" },
    "巽": { nature: "风", el: "木", py: "XUN", nen: "WIND", keys: "入 · 顺 · 通", line: "风无定势，随物而动" },
    "坎": { nature: "水", el: "水", py: "KAN", nen: "WATER", keys: "陷 · 险 · 润", line: "水行险中，守正待时" },
    "艮": { nature: "山", el: "土", py: "GEN", nen: "MOUNTAIN", keys: "止 · 静 · 阻", line: "山重水复，行止有度" },
    "坤": { nature: "地", el: "土", py: "KUN", nen: "EARTH", keys: "顺 · 载 · 藏", line: "地势坤，厚德载物" },
  };
  const PY2TRI = Object.fromEntries(Object.entries(TRI).map(([k, v]) => [v.py, k]));
  const ELEN = { "木": "WOOD", "火": "FIRE", "土": "EARTH", "金": "METAL", "水": "WATER" };
  const SHENG = { "木": "火", "火": "土", "土": "金", "金": "水", "水": "木" };
  const KE = { "木": "土", "土": "水", "水": "火", "火": "金", "金": "木" };
  const MOVING = ["初", "二", "三", "四", "五", "上"];

  /* ---- header row (mockup title row) ---- */
  const head = document.createElement("header");
  head.id = "meihuaHead";
  head.innerHTML =
    '<img class="mh2-seal" src="assets/meihua2/seal.webp" alt="" width="84" height="78">' +
    '<div class="mh2-head-title"><h2>梅花易数</h2><small>MEI HUA DIVINATION</small></div>' +
    '<span class="mh2-head-rule" aria-hidden="true"></span>' +
    '<p class="mh2-slogan">观象知心 · 以梅占吉</p>' +
    '';
  panel.prepend(head);

  /* ---- hero card: painting crop as whole-card background ---- */
  const hero = document.createElement("section");
  hero.className = "mh2-hero";
  hero.innerHTML =
    '<img class="mh2-calligraphy" src="assets/meihua2/calligraphy.webp" alt="雪里探梅 · 山自有意" width="110" height="212">' +
    '<div class="mh2-hero-body" id="mh2-hero-body"></div>';

  /* ---- cast card: existing intro + time/number controls, moved ---- */
  const cast = document.createElement("section");
  cast.className = "mh2-card mh2-cast";
  cast.innerHTML =
    '<div class="mh2-card-head"><span class="mh2-seal-ico">占</span>' +
    "<h3>" + L("起卦", "CAST") + "</h3><small>CAST A HEXAGRAM</small></div>";
  const intro = card.querySelector(":scope > p.read24");
  const timeBtn = document.getElementById("time24");
  const numForm = document.getElementById("num24");
  const castRow = document.createElement("div");
  castRow.className = "mh2-cast-row";
  if (timeBtn) castRow.append(timeBtn);
  if (numForm) castRow.append(numForm);
  cast.append(castRow);
  if (intro) cast.append(intro);

  /* ---- dynamic mockup sections (filled from the rendered board) ---- */
  const meta = document.createElement("section");
  meta.className = "mh2-meta";
  const duo = document.createElement("section");
  duo.className = "mh2-duo-wrap";
  const wuxing = document.createElement("section");
  wuxing.className = "mh2-card mh2-wuxing";
  const xiaojie = document.createElement("section");
  xiaojie.className = "mh2-xiaojie";
  const actions = document.createElement("div");
  actions.className = "mh2-actions";
  actions.innerHTML =
    '<button type="button" class="mh2-again">' + L("再占一卦", "Cast again") + ' <span aria-hidden="true">❀</span></button>' +
    '<button type="button" class="mh2-save">▭ ' + L("保存卦例", "Save reading") + "</button>";
  actions.querySelector(".mh2-again").onclick = () => {
    document.getElementById("time24")?.click();
    hero.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  actions.querySelector(".mh2-save").onclick = () => {
    if (typeof window.exportActiveResult === "function") window.exportActiveResult();
  };
  const detailHead = document.createElement("div");
  detailHead.className = "mh2-section-head mh2-detail-head";
  detailHead.innerHTML =
    '<span class="mh2-seal-ico">辞</span><div><h3>' + L("卦辞与三卦详解", "Hexagram detail") +
    "</h3><small>PRIMARY · NUCLEAR · CHANGED</small></div>";
  const copySlot = document.createElement("div");
  copySlot.className = "mh2-copy-slot";
  const banner = document.createElement("button");
  banner.type = "button";
  banner.className = "mh2-ai";
  banner.innerHTML =
    '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180">';
  banner.onclick = () => window.openDepth && window.openDepth();
  const note = document.createElement("p");
  note.className = "mh2-note";
  note.textContent = "* AI 仅供参考 · 宜静心自省";

  card.prepend(hero, cast, meta, duo, wuxing, xiaojie, actions, detailHead);
  mh24.after(copySlot, banner, note);

  /* ---- parse the rendered board (algorithm output stays the source) ---- */
  function parseBoard() {
    const board = document.getElementById("mh-board");
    if (!board) return null;
    const articles = [...board.querySelectorAll(".mh-trio article")];
    if (articles.length < 3) return null;
    const cards = articles.map((a) => ({
      title: a.querySelector("div")?.textContent.trim() || "",
      name: a.querySelector("b")?.textContent.trim() || "",
      order: a.querySelector(".mh-order")?.textContent.replace(/\s+/g, "") || "",
      pair: a.querySelector(".mh-pair")?.textContent.trim() || "",
      relation: a.querySelector("strong")?.textContent.trim() || "",
      bits: [...a.querySelectorAll(".mh-bar")].map((i) => ({
        bit: i.dataset.bit === "true" || i.dataset.bit === "1",
        hot: i.classList.contains("hot"),
        line: Number(i.dataset.line),
      })),
    }));
    const metaLines = (board.querySelector(".mh-meta")?.innerText || "").split("\n").map((s) => s.trim());
    const movingMatch = (metaLines[1] || "").match(/第(\d)爻动|Line (\d) moves/);
    const moving = movingMatch ? Number(movingMatch[1] || movingMatch[2]) : 0;
    let upper = "", lower = "";
    const zh = cards[0].order.match(/上(.)\W*下(.)/);
    if (zh) { upper = zh[1]; lower = zh[2]; }
    else {
      const py = cards[0].order.toUpperCase().match(/ABOVE([A-Z]+).*BELOW([A-Z]+)/);
      if (py) { upper = PY2TRI[py[1]] || ""; lower = PY2TRI[py[2]] || ""; }
    }
    const sections = [...board.querySelectorAll(".mh-sections section")];
    const mathText = [...board.querySelectorAll("details p")].map((p) => p.textContent).join(" ");
    const sums = [...mathText.matchAll(/=\s*(\d+)/g)].map((m) => m[1]);
    return {
      cards, metaLines, moving, upper, lower, sums,
      id: (cards[0].title.match(/(\d+)\s*$/) || [])[1] || "",
      idea: sections[0]?.querySelector(".mh-idea")?.textContent.trim() || "",
      cause: sections[0]?.querySelector("strong")?.textContent.trim() || "",
      states: sections[0]?.querySelector("small")?.textContent.trim() || "",
      evidence: sections[0]?.querySelectorAll("p")[1]?.textContent.trim() || "",
      verdict: board.querySelector(".mh-verdict h3")?.textContent.trim() || "",
      score: board.querySelector(".mh-verdict div")?.textContent.trim() || "",
      verdictText: board.querySelector(".mh-verdict p")?.textContent.trim() || "",
      verse: board.querySelector(".mh-sections blockquote")?.innerText.trim() || "",
    };
  }

  function lunarSub(datetime) {
    try {
      const d = datetime ? new Date(datetime.replace(" ", "T")) : new Date();
      const lunar = Solar.fromDate(d).getLunar();
      return lunar.getYearInGanZhiExact() + "年 · " + lunar.getMonthInChinese() +
        "月 · " + lunar.getDayInChinese();
    } catch (e) { return ""; }
  }
  function hourChip() {
    try {
      const lunar = Solar.fromDate(new Date()).getLunar();
      return lunar.getYearInGanZhiExact() + "年 · " + lunar.getTimeZhi() + "时";
    } catch (e) { return ""; }
  }

  function relationOf(lowerEl, upperEl) {
    if (lowerEl === upperEl)
      return { verb: "比和", head: "下" + lowerEl + "上" + upperEl + "比和", pill: lowerEl + upperEl + "比和", tag: "和", tone: "same" };
    if (SHENG[lowerEl] === upperEl)
      return { verb: "生", head: "下" + lowerEl + "生上" + upperEl, tag: "吉", tone: "sheng" };
    if (SHENG[upperEl] === lowerEl)
      return { verb: "生", head: "上" + upperEl + "生下" + lowerEl, tag: "吉", tone: "sheng" };
    if (KE[lowerEl] === upperEl)
      return { verb: "克", head: "下" + lowerEl + "克上" + upperEl, tag: "慎", tone: "ke" };
    return { verb: "克", head: "上" + upperEl + "克下" + lowerEl, tag: "慎", tone: "ke" };
  }

  function barsHtml(bits, from, to) {
    /* bits are bottom-to-top (data-line 1..6); render top line first */
    return bits.filter((b) => b.line >= from && b.line <= to)
      .sort((a, b) => b.line - a.line)
      .map((b) => '<i class="mh2-bar' + (b.bit ? "" : " yin") + (b.hot ? " hot" : "") + '"></i>')
      .join("");
  }

  function trigramCard(pos, name, bits, from, to) {
    const t = TRI[name] || { nature: "", el: "", py: "", nen: "", keys: "", line: "" };
    const labels = [from, from + 1, from + 2].map((n) => MOVING[n - 1]).reverse();
    return '<article class="mh2-tri mh2-tri-' + pos + '">' +
      '<div class="mh2-tri-top"><span class="mh2-tri-pos">' +
        (pos === "upper" ? L("上 卦", "UPPER") : L("下 卦", "LOWER")) +
        "<small>" + (pos === "upper" ? "UPPER" : "LOWER") + "</small></span></div>" +
      '<div class="mh2-tri-main"><div class="mh2-tri-bars">' + barsHtml(bits, from, to) + "</div>" +
      '<div class="mh2-tri-name"><b>' + esc(name) + " " + esc(t.nature) + "</b>" +
      "<small>" + esc(t.py) + " · " + esc(t.nen) + "</small>" +
      '<span class="mh2-el-pill el-' + esc(t.el) + '">' + esc(t.el) + " " + esc(ELEN[t.el] || "") + "</span></div></div>" +
      '<div class="mh2-tri-lines"><div class="mh2-long-bars">' + barsHtml(bits, from, to) + "</div>" +
      '<span class="mh2-line-labels">' + labels.map((s) => "<i>" + s + "</i>").join("") + "</span></div>" +
      '<p class="mh2-tri-keys">' + esc(t.keys) + "</p>" +
      '<p class="mh2-tri-line">' + esc(t.line) + "</p></article>";
  }

  function render() {
    const d = parseBoard();
    const heroBody = document.getElementById("mh2-hero-body");
    if (!d || !TRI[d.upper] || !TRI[d.lower]) {
      heroBody.innerHTML =
        '<span class="mh2-hero-pill">B · 雪梅映山</span>' +
        "<h3>" + L("梅花易数", "Plum Blossom") + "</h3>" +
        '<p class="mh2-hero-en">MEI HUA DIVINATION</p>' +
        '<p class="mh2-hero-sub">' + L("观象知心 · 以梅占吉", "Read the image, know the heart") + "</p>" +
        '<p class="mh2-hero-sub">' + L("以当前农历年月日时，或所报之数起卦", "Cast by the present hour or a number") + "</p>" +
        '<button type="button" class="mh2-hero-btn" id="mh2-hero-cast">→ ' +
        L("时间起卦", "Cast by time") + "</button>";
      heroBody.querySelector("#mh2-hero-cast").onclick = () =>
        document.getElementById("time24")?.click();
      meta.innerHTML =
        '<div><small>▦ ' + L("今日农历", "Lunar today") + "</small><b>" + esc(lunarSub("")) + "</b></div>" +
        '<div><small>❀ ' + L("起卦之法", "Method") + "</small><b>" + L("时间 · 报数", "Time · Number") + "</b>" +
        "<span>" + L("心诚则灵", "Sincerity reads true") + "</span></div>" +
        '<div><small>' + L("动爻", "Moving line") + '</small><b class="mh2-meta-wait">' +
        L("待起卦", "Awaiting cast") + "</b><span>" + L("本卦 · 互卦 · 变卦", "Primary · Nuclear · Changed") + "</span></div>";
      duo.innerHTML = ""; wuxing.innerHTML = ""; xiaojie.innerHTML = "";
      duo.hidden = wuxing.hidden = xiaojie.hidden = actions.hidden = detailHead.hidden = true;
      return;
    }
    duo.hidden = wuxing.hidden = xiaojie.hidden = actions.hidden = detailHead.hidden = false;
    const up = TRI[d.upper], lo = TRI[d.lower];
    const movingName = MOVING[d.moving - 1] || "";
    const rel = relationOf(lo.el, up.el);
    const changedName = d.cards[2].name;

    heroBody.innerHTML =
      '<span class="mh2-hero-pill">B · 雪梅映山</span>' +
      "<h3>" + esc(d.cards[0].name) + "</h3>" +
      '<p class="mh2-hero-en">' + esc(up.nen) + " " + esc(lo.nen) +
        (d.id ? " · No." + esc(d.id) : "") + "</p>" +
      '<p class="mh2-hero-sub">' + L("上" + d.upper + up.nature + " · 下" + d.lower + lo.nature,
        "Above " + up.py + " · Below " + lo.py) + "</p>" +
      '<p class="mh2-hero-sub">' + (d.id ? L("第" + d.id + "卦", "Hexagram " + d.id) + " · " : "") +
        L("动爻" + movingName + "爻", "Line " + d.moving + " moves") + "</p>" +
      '<button type="button" class="mh2-hero-btn" id="mh2-hero-verse">→ ' +
        L("查看卦辞", "Read the verse") + "</button>";
    heroBody.querySelector("#mh2-hero-verse").onclick = () =>
      detailHead.scrollIntoView({ behavior: "smooth", block: "start" });

    const dt = (d.metaLines[0] || "").match(/(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})/);
    const method = (d.metaLines[0] || "").split("·").slice(1).join("·").trim();
    const reported = method.match(/(\d+)/);
    const nums = d.sums.length >= 2 ? d.sums[0] + " · " + d.sums[1]
      : reported && d.sums.length === 1 ? reported[1] + " · " + d.sums[0]
      : (d.id || "—") + " · " + d.moving;
    meta.innerHTML =
      '<div><small>▦ ' + L("起卦时间", "Cast at") + "</small><b>" +
        (dt ? dt[1] + "." + dt[2] + "." + dt[3] + " " + dt[4] : esc(d.metaLines[0] || "")) + "</b>" +
        "<span>" + esc(lunarSub(dt ? dt[0] : "")) + "</span></div>" +
      '<div><small>❀ ' + L("起卦之数", "Cast numbers") + "</small><b>" + esc(nums) + "</b>" +
        "<span>" + esc(method) + "</span></div>" +
      '<div><small>' + L("动爻", "Moving line") + '</small><b class="mh2-moving-pill">' +
        esc(movingName) + L("爻动", " moves") + "</b><span>" +
        L("化变卦 " + changedName, "Changes to " + changedName) + "</span></div>";

    const caption = (d.upper !== d.lower && d.cards[0].name.length === 3 && !d.cards[0].name.includes("为"))
      ? lo.nature + "入" + up.nature + "中为" + d.cards[0].name[2]
      : L("变卦 " + changedName, "Changed: " + changedName);
    duo.innerHTML =
      '<div class="mh2-section-head"><span class="mh2-seal-ico">卦</span>' +
      "<div><h3>" + L("上下卦", "Trigrams") + "</h3><small>UPPER · LOWER TRIGRAMS</small></div>" +
      '<button type="button" class="mh2-head-link" id="mh2-duo-link">' +
        L("本卦 · " + d.cards[0].name, "Primary · " + d.cards[0].name) + " ›</button></div>" +
      '<div class="mh2-duo">' +
        trigramCard("upper", d.upper, d.cards[0].bits, 4, 6) +
        '<span class="mh2-dong" aria-hidden="true">动</span>' +
        trigramCard("lower", d.lower, d.cards[0].bits, 1, 3) +
      "</div>" +
      '<p class="mh2-duo-caption">' + esc(movingName) + L("爻动", " line moves") +
        " &nbsp;—&nbsp; " + esc(d.lower + lo.el + rel.verb + d.upper + up.el) +
        " &nbsp; " + esc(caption) + "</p>";
    duo.querySelector("#mh2-duo-link").onclick = () =>
      detailHead.scrollIntoView({ behavior: "smooth", block: "start" });

    wuxing.innerHTML =
      '<div class="mh2-section-head"><span class="mh2-seal-ico mh2-seal-soft">行</span>' +
      "<div><h3>" + L("五行生克", "Five elements") + "</h3><small>FIVE ELEMENTS RELATION</small></div>" +
      '<span class="mh2-rel-pill tone-' + rel.tone + '">' +
        esc(rel.pill || (lo.el + rel.verb + up.el)) + " · " + esc(rel.tag) + "</span></div>" +
      '<div class="mh2-wuxing-body">' +
      '<img class="mh2-cycle" src="assets/meihua2/cycle.webp" alt="五行生克图" width="452" height="316">' +
      '<div class="mh2-wuxing-text">' +
      '<p class="mh2-wuxing-q">' + esc(d.upper + up.el) + " " + esc(rel.verb) + " " + esc(d.lower + lo.el) + "？" +
        "<span>" + L("当前关系", "Relation") + "</span></p>" +
      "<h4>" + esc(rel.head) + "</h4>" +
      '<p class="mh2-wuxing-sub">' + esc(rel.pill || (lo.el + rel.verb + up.el)) + " · " + esc(d.cards[0].relation) + "</p>" +
      "<p>" + esc(d.cause) + (d.states ? "。" + esc(d.states) : "") + "。</p>" +
      '<div class="mh2-wuxing-pills"><span>❧ ' + L("生 · 助力", "Feeds · support") + "</span>" +
      "<span>△ " + L("克 · 需防阻滞", "Checks · mind friction") + "</span></div>" +
      '<button type="button" class="mh2-text-link" id="mh2-wuxing-link">' +
        L("详解生克", "Relation detail") + " ›</button>" +
      "</div></div>";
    wuxing.querySelector("#mh2-wuxing-link").onclick = () =>
      board0()?.scrollIntoView({ behavior: "smooth", block: "start" });
    function board0() {
      return document.querySelector("#mh-board .mh-sections section");
    }

    const support = Number((d.score.match(/(\d+)/) || [])[1] || 0);
    const strain = Number((d.score.match(/\d+\D+(\d+)/) || [])[1] || 0);
    xiaojie.innerHTML =
      '<div class="mh2-xiaojie-text"><h3>' + L("卦象小解", "Interpretation") +
      ' <span class="mh2-xiaojie-verdict">' + esc(d.verdict) + "</span></h3>" +
      "<small>INTERPRETATION</small>" +
      "<p>" + esc(d.idea) + (d.verdictText ? " " + esc(d.verdictText) : "") + "</p></div>" +
      '<span class="mh2-ji-seal">' + (support >= strain ? "吉" : "慎") + "</span>" +
      '<span class="mh2-xiaojie-arrow" aria-hidden="true">›</span>';
    xiaojie.onclick = () => detailHead.scrollIntoView({ behavior: "smooth", block: "start" });

    /* keep copy/poster buttons in their slot below the detail board */
    const copy = mh24.querySelector(":scope > .copy27");
    if (copy) { copySlot.replaceChildren(copy); }
  }

  render();
  new MutationObserver(render).observe(mh24, { childList: true });
})();
