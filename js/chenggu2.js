/* Cheng Gu assembled from approved mockup (chenggu A): decoration cropped
   from the mockup into assets/chenggu2/. The bone-weight algorithm and
   result rendering stay in js/bone-locale.js untouched; this script only
   adds the mockup header/title row and rearranges the rendered result
   nodes into mockup order (main card, fortune verse, four pillars),
   plus the existing AI banner. Five-tab bottom nav is the site dock. */
(() => {
  const panel = document.getElementById("panel-chenggu");
  if (!panel || document.getElementById("chengguHead")) return;
  const card = panel.querySelector(".card");
  const form = document.getElementById("chenggu-form");
  const result = document.getElementById("chenggu-result");
  if (!card || !form || !result) return;
  const A = "assets/chenggu2/";
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* ---- header artwork (观澜阁 · pavilion, cropped from mockup) ---- */
  const head = el("header");
  head.id = "chengguHead";
  head.innerHTML =
    '<img src="' + A + 'bg-top.webp" alt="观澜阁 · 观澜知命，称骨论命" width="828" height="210">';
  panel.prepend(head);

  /* ---- title row: seal + 骨重命格 + dynamic date pill ---- */
  const title = el("section", "cg2-title");
  title.innerHTML =
    '<img class="cg2-seal" src="' + A + 'seal-chenggu.webp" alt="" width="40" height="70">' +
    "<div><h2>骨重命格</h2><small>BONE WEIGHT FORTUNE</small></div>" +
    '<div class="cg2-pill" id="cg2-pill">' +
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4M7 14h2m3 0h2m3 0h2M7 17.5h2m3 0h2"/></svg>' +
    "<div><b>称骨论命</b><span>填生辰 · 称骨重</span></div></div>";
  card.prepend(title);
  const pillB = title.querySelector(".cg2-pill b");
  const pillS = title.querySelector(".cg2-pill span");
  const pillDefault = () => {
    pillB.textContent = "称骨论命";
    pillS.textContent = "填生辰 · 称骨重";
  };

  /* ---- placeholder main card until a result is rendered ---- */
  const empty = el("section", "cg2-card cg2-main cg2-empty");
  empty.innerHTML =
    '<p class="cg2-eyebrow">YOUR BONE WEIGHT</p>' +
    '<div class="cg2-totalrow"><div class="cg2-big" aria-hidden="true"><b>—</b><i>两</i>' +
    '<span class="cg2-qian"><b>—</b><i>钱</i></span></div>' +
    '<img class="cg2-scale" src="' + A + 'scale.webp" alt="" width="110" height="124">' +
    '<span class="cg2-vert">骨重</span></div>' +
    '<p class="cg2-empty-hint">填入生辰，称一称骨重<small>ENTER YOUR BIRTH DATE &amp; TIME</small></p>';
  result.before(empty);

  /* ---- existing AI banner + note (same as liuyao2) ---- */
  const banner = el("button", "cg2-ai");
  banner.type = "button";
  banner.innerHTML =
    '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180">';
  banner.onclick = () => window.openDepth && window.openDepth();
  card.append(banner);
  card.append(el("p", "cg2-note", "* AI 仅供参考 · 宜静心自省"));

  /* ---- grade tiers derived from the rendered total (display only) ---- */
  const TIERS = [
    [60, "上格 · 骨重命佳", "UPPER GRADE · EXCELLENT FORTUNE",
      "命带文昌，福禄双全，宜静不宜躁",
      "A life blessed with talent and abundance, best to stay calm and steady.",
      [["ico-lotus", "福星高照", "Fortune"], ["ico-owl", "贵人相助", "Noble Support"],
       ["ico-mount", "稳中求进", "Steady Progress"]]],
    [50, "上中格 · 福禄渐隆", "UPPER-MIDDLE GRADE · RISING FORTUNE",
      "早年耕耘，中年渐入佳境，宜守正待时",
      "Early effort gives way to a brighter middle age; stay upright and bide your time.",
      [["ico-lotus", "渐入佳境", "Rising Fortune"], ["ico-owl", "贵人相助", "Noble Support"],
       ["ico-mount", "守正待时", "Patient Timing"]]],
    [40, "中格 · 稳中求进", "MIDDLE GRADE · STEADY PATH",
      "平生衣禄自经营，勤俭持家，晚景渐安",
      "A livelihood built by one's own hands; thrift brings ease in later years.",
      [["ico-lotus", "自力更生", "Self-Reliance"], ["ico-owl", "勤俭持家", "Thrift"],
       ["ico-mount", "晚景渐安", "Later Ease"]]],
    [30, "中下格 · 先难后易", "LOWER-MIDDLE GRADE · HARD THEN EASY",
      "初年多磨砺，贵在坚持，换个环境或有转机",
      "A testing start; persistence — or a change of place — brings the turning point.",
      [["ico-lotus", "磨砺成长", "Growth"], ["ico-owl", "坚持不懈", "Persistence"],
       ["ico-mount", "转机在望", "Turning Point"]]],
    [0, "下格 · 韬光养晦", "LOWER GRADE · QUIET STRENGTH",
      "骨轻莫自轻，时运有起落，脚踏实地自有出路",
      "A light weight is no verdict; grounded steps find their own way out.",
      [["ico-lotus", "韬光养晦", "Quiet Strength"], ["ico-owl", "脚踏实地", "Grounded"],
       ["ico-mount", "自有出路", "Own Path"]]],
  ];
  const PILLARS = [
    ["ico-p-mount", "年柱", "YEAR PILLAR", "祖上庇荫", "Ancestral blessing"],
    ["ico-moon", "月令", "MONTH", "父母缘厚", "Parental support"],
    ["ico-p-lotus", "日令", "DAY", "自立自强", "Self-reliance"],
    ["ico-sun", "时柱", "HOUR PILLAR", "晚运亨通", "Late fortune flows"],
  ];
  const NUM = { 零: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const CN = "零一二三四五六七八九";
  /* "六两三钱" / "6 liang 3 qian" / "一两" -> qian */
  function qianOf(text) {
    const s = String(text || "");
    let m = s.match(/([一二三四五六七])两(?:([一二三四五六七八九])钱)?/);
    if (m) return NUM[m[1]] * 10 + (m[2] ? NUM[m[2]] : 0);
    m = s.match(/(\d+)\s*liang(?:\s*(\d+)\s*qian)?/i);
    if (m) return +m[1] * 10 + +(m[2] || 0);
    m = s.match(/([一二三四五六七八九])钱/) || s.match(/(\d+)\s*qian/i);
    return m ? (NUM[m[1]] ?? +m[1]) : NaN;
  }
  const cnNum = (n) =>
    n < 10 ? CN[n] : (n >= 20 ? CN[Math.floor(n / 10)] : "") + "十" + (n % 10 ? CN[n % 10] : "");
  const liangQian = (q) =>
    Math.floor(q / 10) + "两" + (q % 10) + "钱";

  /* ---- rearrange rendered result into mockup order ---- */
  function assemble() {
    const totalEl = result.querySelector(".cg-total");
    if (!totalEl) {
      empty.hidden = false;
      delete result.dataset.cg2done;
      pillDefault();
      return;
    }
    empty.hidden = true;
    if (result.dataset.cg2done) return;
    const metas = [...result.querySelectorAll(":scope > .cg-meta")];
    const parts = result.querySelector(":scope > .cg-parts");
    const verse = result.querySelector(":scope > .cg-verse");
    const gloss = result.querySelector(":scope > .cg-gloss");
    const heads = [...result.querySelectorAll(":scope > h3")];
    if (!parts || !verse) return;
    result.dataset.cg2done = "1";

    const total = qianOf(totalEl.dataset.cgEn || totalEl.textContent);
    const tier = TIERS.find(([min]) => total >= min) || TIERS.at(-1);
    const partQian = [...parts.querySelectorAll("dd > small")].map((s) =>
      qianOf(s.dataset.cgEn || s.textContent));
    const partVals = [...parts.querySelectorAll("dd > span")].map((s) => s.textContent.trim());

    /* main card */
    const main = el("section", "cg2-card cg2-main");
    const big = el("div", "cg2-big");
    big.setAttribute("aria-hidden", "true");
    big.innerHTML =
      "<b>" + Math.floor(total / 10) + '</b><i data-en38="liang">两</i>' +
      '<span class="cg2-qian"><b>' + (total % 10) + '</b><i data-en38="qian">钱</i></span>';
    const row = el("div", "cg2-totalrow");
    row.append(big);
    row.insertAdjacentHTML("beforeend",
      '<img class="cg2-scale" src="' + A + 'scale.webp" alt="" width="110" height="124">' +
      '<span class="cg2-vert">骨重</span>');
    const grade = el("div", "cg2-grade",
      "<b>◆ " + tier[1] + "</b><small>" + tier[2] + "</small>");
    const saying = el("p", "cg2-saying",
      '<span data-en38="' + tier[4] + '">' + tier[3] + "</span><small>" + tier[4] + "</small>");
    const feats = el("div", "cg2-feats");
    feats.innerHTML = tier[5].map(([ico, zh, en]) =>
      '<div><img src="' + A + ico + '.webp" alt="" width="55" height="46">' +
      "<div><b>" + zh + "</b><small>" + en + "</small></div></div>").join("");
    const basis = el("div", "cg2-basis");
    main.append(el("p", "cg2-eyebrow", "YOUR BONE WEIGHT"), row, grade, saying, feats, basis);
    totalEl.classList.add("cg2-sr");
    main.append(totalEl);
    if (metas[0]) basis.append(metas[0]); /* 男命 · 总骨重 */
    if (metas[1]) basis.append(metas[1]); /* 钟表 → 真太阳时 basis */

    /* fortune verse card */
    const poem = el("section", "cg2-card cg2-poem");
    const label = el("div", "cg2-poem-label",
      '<img src="' + A + 'scroll.webp" alt="" width="50" height="46">' +
      "<div><b>命格诗签</b><small>FORTUNE VERSE</small></div>");
    const foot = el("div", "cg2-poem-foot",
      "<span>— 观澜阁签诗 · 第" + cnNum(total) + "签 —</span>" +
      '<img src="' + A + 'seal-guanlan.webp" alt="" width="50" height="76">');
    heads.forEach((h) => h.classList.add("cg2-sr"));
    poem.append(label, ...heads, verse);
    if (gloss) poem.append(gloss);
    poem.append(foot);

    /* four pillars breakdown */
    const pHead = el("div", "cg2-pillars-head",
      '<img src="' + A + 'ico-pillars.webp" alt="" width="54" height="44">' +
      "<div><h3>四柱骨重</h3><small>FOUR PILLARS BREAKDOWN</small></div>");
    const detail = el("button", "cg2-detail", "查看详解 ›<span>Details ›</span>");
    detail.type = "button";
    detail.onclick = () => {
      const method = panel.querySelector(".cg-method details");
      if (method) method.open = true;
      panel.querySelector(".cg-method")?.scrollIntoView({ block: "center", behavior: "smooth" });
    };
    pHead.append(detail);
    [...parts.children].forEach((cell, i) => {
      const [ico, zh, en, phrase, phraseEn] = PILLARS[i] || PILLARS[0];
      if (i === 2) cell.classList.add("cg2-day");
      cell.querySelector("dt")?.classList.add("cg2-sr");
      cell.insertAdjacentHTML("afterbegin",
        '<img class="cg2-pico" src="' + A + ico + '.webp" alt="" width="84" height="46">' +
        '<span class="cg2-ptitle">' + zh + '</span><span class="cg2-pen">' + en + "</span>");
      cell.insertAdjacentHTML("beforeend",
        '<span class="cg2-phrase">' + phrase + "<small>" + phraseEn + "</small></span>");
    });
    const sum = el("p", "cg2-sum",
      "合计 " + liangQian(total) + " = " + partQian.map(liangQian).join(" + "));
    sum.setAttribute("aria-hidden", "true");
    if (metas[2]) metas[2].classList.add("cg2-sr"); /* original sum, kept for AT */

    /* disclaimer + existing AI/copy/poster tools */
    const tools = el("div", "cg2-tools");
    if (metas[3]) tools.append(metas[3]);
    [...result.children].forEach((n) => tools.append(n));

    result.append(main, poem, pHead, parts, sum, tools);
    if (metas[2]) result.append(metas[2]);

    /* dynamic date pill from rendered rows/basis */
    const stamp = (metas[1]?.textContent || "").match(/\d{4}-\d{2}-\d{2}/)?.[0];
    if (partVals[0]) {
      pillB.textContent = /[\u3400-\u9fff]/.test(partVals[0])
        ? partVals[0] + "年 · " + (partVals[1] || "")
        : partVals[0] + " · " + (partVals[1] || "");
      pillS.textContent =
        (stamp ? stamp.replaceAll("-", " · ") + " " : "") + (partVals[3] || "");
    }
  }
  new MutationObserver(assemble).observe(result, { childList: true });
  assemble();
})();
