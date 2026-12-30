/* Dream assembled from approved mockup (dream A): decoration cropped from
   the mockup into assets/dream2/, entry search/AI logic in data/dream.js
   untouched. This script only rearranges existing nodes into mockup order
   and adds the header artwork, try-chips, hot-dream card grid, result-card
   header/tabs/summary strip and the existing AI banner. */
(() => {
  const panel = document.getElementById("panel-dream");
  if (!panel || document.getElementById("dreamHead")) return;
  const card = panel.querySelector(".card");
  const form = document.getElementById("dream-form");
  const input = document.getElementById("dream-input");
  const quick = document.getElementById("dream-quick");
  const status = document.getElementById("dream-status");
  const result = document.getElementById("dream-result");
  const list = document.getElementById("dream-list");
  if (!card || !form || !input || !result || !list) return;
  const en = () => document.documentElement.lang === "en";
  const L = (a, b) => (en() ? b : a);

  /* ---- header artwork ---- */
  const head = document.createElement("header");
  head.id = "dreamHead";
  head.innerHTML =
    '<img src="assets/dream2/bg-top.webp" alt="解梦 · 梦中一世界，醒来有回响" width="1008" height="452">';
  panel.prepend(head);

  /* ---- search capsule: lotus divider + mockup wording, same form ---- */
  input.placeholder = L("输入梦境关键词，如：蛇、飞翔、掉牙…", "Dream keywords, e.g. snake, flying…");
  const submit = form.querySelector('button[type="submit"]');
  if (submit) {
    submit.innerHTML = L("解梦", "Read") + ' <span aria-hidden="true">✦</span>';
    const lotus = document.createElement("img");
    lotus.className = "dr2-lotus";
    lotus.src = "assets/dream2/lotus-search.webp";
    lotus.alt = "";
    lotus.width = 54;
    lotus.height = 54;
    const div = document.createElement("span");
    div.className = "dr2-div";
    div.setAttribute("aria-hidden", "true");
    submit.before(lotus, div);
  }

  /* ---- hot-dream grid (whole-card backgrounds are the cropped cards) ---- */
  const hot = [
    ["掉牙", "card-teeth"], ["飞翔", "card-flying"], ["蛇", "card-snake"], ["水", "card-water"],
    ["坠落", "card-falling"], ["考试", "card-exam"], ["龙", "card-dragon"], ["前任", "card-ex"],
  ];
  const enName = {
    "掉牙": "Teeth Falling", "飞翔": "Flying", "蛇": "Dreaming of a Snake", "水": "Water",
    "坠落": "Falling", "考试": "Exam", "龙": "Dragon", "前任": "Ex-lover", "下雨": "Rain",
  };
  let query = "";
  const grid = document.createElement("div");
  grid.className = "dr2-grid";
  for (const [name, art] of hot) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.q = name;
    b.setAttribute("aria-label", "梦见" + name);
    b.setAttribute("aria-pressed", "false");
    b.style.backgroundImage = "url(assets/dream2/" + art + ".webp)";
    b.onclick = () => run(name);
    grid.append(b);
  }
  function markGrid() {
    for (const b of grid.children)
      b.setAttribute("aria-pressed", String(b.dataset.q === query));
  }
  function run(q) {
    query = q;
    input.value = q;
    markGrid();
    form.requestSubmit();
  }
  form.addEventListener("submit", () => {
    query = input.value.trim().replace(/^梦见/, "");
    markGrid();
  });
  input.addEventListener("input", () => { query = ""; markGrid(); });

  /* ---- try chips ---- */
  const tryRow = document.createElement("div");
  tryRow.className = "dr2-try";
  tryRow.innerHTML = "<span>" + L("试试：", "Try:") + "</span>";
  for (const name of ["前任", "下雨", "考试"]) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "梦见" + name;
    b.onclick = () => run(name);
    tryRow.append(b);
  }

  /* ---- hot header; 查看全部 reveals the existing quick chips ---- */
  const hotHead = document.createElement("div");
  hotHead.className = "dr2-hot";
  hotHead.innerHTML =
    '<img src="assets/dream2/leaf.webp" alt="" width="68" height="66">' +
    "<h3>" + L("热门梦境", "Popular Dreams") + "<small>Popular Dreams</small></h3>";
  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.textContent = L("查看全部 ›", "All ›");
  allBtn.setAttribute("aria-expanded", "false");
  allBtn.onclick = () => {
    const open = quick.classList.toggle("dr2-open");
    allBtn.setAttribute("aria-expanded", String(open));
    allBtn.textContent = open ? L("收起 ›", "Less ›") : L("查看全部 ›", "All ›");
  };
  hotHead.append(allBtn);

  /* ---- result card header, view tabs, lead, summary strip, footer ---- */
  const rhead = document.createElement("div");
  rhead.className = "dr2-rhead";
  rhead.innerHTML =
    '<img class="dr2-seal" src="assets/dream2/seal-result.webp" alt="解梦结果" width="126" height="54">' +
    '<div><h3 id="dr2-title"></h3><small id="dr2-sub"></small></div>' +
    '<span class="dr2-rico" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21Z"/></svg>' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="5.5" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="m8.3 10.8 7.4-4M8.3 13.2l7.4 4"/></svg></span>';

  const tabs = document.createElement("div");
  tabs.className = "dr2-tabs";
  const sourceDetails = card.querySelector("details");
  for (const [view, label] of [
    ["all", "整体寓意"], ["quote", "原文断语"], ["plain", "白话解读"], ["source", "典籍来源"],
  ]) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-pressed", String(view === "all"));
    b.onclick = () => {
      if (view === "source") {
        if (sourceDetails) {
          sourceDetails.open = true;
          sourceDetails.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      panel.dataset.view = view;
      for (const t of tabs.children)
        t.setAttribute("aria-pressed", String(t === b));
    };
    tabs.append(b);
  }
  panel.dataset.view = "all";

  const lead = document.createElement("p");
  lead.className = "dr2-lead";
  const strip = document.createElement("div");
  strip.className = "dr2-strip";
  strip.innerHTML = [
    ["icon-mountain", "相关原文"], ["icon-lotus", "出处典籍"], ["icon-compass", "所属章节"],
  ].map(([art, label]) =>
    '<div><img src="assets/dream2/' + art + '.webp" alt=""><small>' + label + "</small><b></b></div>",
  ).join("");
  const rfoot = document.createElement("div");
  rfoot.className = "dr2-rfoot";
  const detailBtn = document.createElement("button");
  detailBtn.type = "button";
  detailBtn.textContent = L("查看详细解读 ›", "Full reading ›");
  detailBtn.onclick = () => {
    const more = document.getElementById("dream-more");
    if (more && !more.hidden) more.click();
    list.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const footNote = document.createElement("span");
  footNote.textContent = L("古籍原文 · 仅供参考", "Classical text · for reference");
  rfoot.append(detailBtn, footNote);

  /* summary follows the rendered entries: lead = first 白话解读,
     strip = entry count / source book / chapter of the first entry */
  function syncResult() {
    const title = document.getElementById("dr2-title");
    const sub = document.getElementById("dr2-sub");
    const firstTitle = list.querySelector("article h3")?.textContent || "";
    const shown = query.length <= 5 ? query : firstTitle || query.slice(0, 8);
    if (title) title.textContent = shown ? "梦见" + shown : "解梦结果";
    if (sub) sub.textContent = enName[query] || "Dream Interpretation";
    const firstP = list.querySelector("article p");
    lead.textContent = firstP
      ? firstP.textContent.replace(/^白话解读\s*/, "")
      : "";
    const cells = strip.querySelectorAll("b");
    const counts = [...(status?.textContent || "").matchAll(/(\d+)\s*[条则]/g)]
      .reduce((n, m) => n + Number(m[1]), 0);
    const srcText = list.querySelector("article header span")?.textContent || "";
    const [book, chapter] = srcText.split("·").map((s) => s.trim());
    cells[0].textContent = counts ? counts + " 条" : "未收录";
    cells[1].textContent = book || "—";
    cells[2].textContent = chapter || "—";
  }
  new MutationObserver(syncResult).observe(list, { childList: true });
  if (status) new MutationObserver(syncResult).observe(status, { childList: true, characterData: true, subtree: true });

  /* ---- assemble in mockup order ---- */
  const tools = document.getElementById("dream-tools");
  const more = document.getElementById("dream-more");
  result.prepend(rhead, tabs, lead, strip);
  if (more) list.after(more);
  if (tools && more) more.after(tools);
  result.append(rfoot);
  form.after(tryRow, hotHead, quick, grid, status, result);

  const banner = document.createElement("button");
  banner.type = "button";
  banner.className = "dr2-ai";
  banner.innerHTML =
    '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180">';
  banner.onclick = () => window.openDepth && window.openDepth();
  result.after(banner);
  const emptyHint = panel.querySelector(".empty46");
  if (emptyHint) banner.before(emptyHint);

  /* Empty state: hot-dream recommendations only. No entry (the mockup's
     snake result) is shown until the user picks a hot dream or searches. */
  result.hidden = true;
  if (status)
    status.textContent = L(
      "点选热门梦境，或输入关键词查词条。",
      "Pick a popular dream or enter a keyword.",
    );
})();
