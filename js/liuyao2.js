/* Liu Yao assembled from approved mockup (liuyao C): decoration cropped from
   the mockup into assets/liuyao2/, dynamic data/algorithm untouched.
   This script only rearranges existing nodes into mockup order and adds
   decorative headers, chips, progress dots and the existing AI banner. */
(() => {
  const panel = document.getElementById("panel-liuyao");
  if (!panel || document.getElementById("liuyaoHead")) return;
  const card = panel.querySelector(".card");
  if (!card) return;
  const en = () => document.documentElement.lang === "en";
  const L = (a, b) => (en() ? b : a);

  /* ---- header artwork + dynamic chips ---- */
  const head = document.createElement("header");
  head.id = "liuyaoHead";
  let gz = "";
  try {
    const lunar = Solar.fromDate(new Date()).getLunar();
    gz = lunar.getYearInGanZhiExact() + "年";
  } catch (e) { /* chips fall back to static text */ }
  head.innerHTML =
    '<img src="assets/liuyao2/bg-top.webp" alt="六爻占卜 · 摇三枚铜钱，断六十四卦" width="828" height="444">' +
    '<div class="ly2-chips">' +
    '<span>◷ ' + (gz ? "今日 " + gz : "今日问事") + "</span>" +
    "<span>☀ 心诚则灵 · 宜问事</span>" +
    "<span>❧ 六十四卦</span></div>";
  panel.prepend(head);

  /* ---- question card: move existing topic + question fields ---- */
  const topicGroup = document.getElementById("ly-topic")?.closest(".form-group");
  const questionGroup = document.getElementById("liuyao-question")?.closest(".form-group");
  const question = document.createElement("section");
  question.className = "ly2-card ly2-question";
  question.innerHTML =
    '<div class="ly2-card-head"><span class="ly2-dot"></span><h3>所问之事</h3>' +
    '<small>YOUR QUESTION</small><span class="ly2-pen" aria-hidden="true">✎</span></div>';
  if (questionGroup) question.append(questionGroup);
  if (topicGroup) question.append(topicGroup);

  /* ---- toss card: move coin stage + shake/reset buttons ---- */
  const stageWrap = document.getElementById("coin-stage")?.parentElement;
  const shakeBtn = document.getElementById("btn-shake");
  const resetBtn = document.getElementById("btn-reset-yao");
  const toss = document.createElement("section");
  toss.className = "ly2-card ly2-toss";
  toss.innerHTML =
    '<div class="ly2-card-head"><span class="ly2-coins-ico" aria-hidden="true">◉</span>' +
    "<h3>摇卦区</h3><small>COIN TOSS</small>" +
    '<span class="ly2-count" id="ly2-count"></span></div>';
  if (stageWrap) {
    stageWrap.classList.add("ly2-stage");
    stageWrap.removeAttribute("style");
    toss.append(stageWrap);
  }
  const hint = document.createElement("p");
  hint.className = "ly2-hint";
  hint.innerHTML = "点击下方按钮，诚心摇卦<small>Tap to toss · 心诚则灵</small>";
  toss.append(hint);
  if (shakeBtn) toss.append(shakeBtn);
  if (resetBtn) toss.append(resetBtn);
  const dots = document.createElement("div");
  dots.className = "ly2-dots";
  dots.setAttribute("aria-hidden", "true");
  dots.innerHTML = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"]
    .map((t) => "<span><i></i>" + t + "</span>").join("");
  toss.append(dots);

  /* ---- assemble order: question, toss, manual, result, AI banner ---- */
  const manual = document.getElementById("manual25");
  const result = document.getElementById("liuyao-result");
  card.prepend(question, toss);
  if (manual) toss.after(manual);
  if (result && manual) manual.after(result);

  const banner = document.createElement("button");
  banner.type = "button";
  banner.className = "ly2-ai";
  banner.innerHTML =
    '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180">';
  banner.onclick = () => window.openDepth && window.openDepth();
  card.append(banner);
  const note = document.createElement("p");
  note.className = "ly2-note";
  note.textContent = "* AI 仅供参考 · 宜静心自省";
  card.append(note);

  /* ---- progress dots + toss counter follow existing shake state ---- */
  const remain = document.getElementById("shake-remain");
  const count = document.getElementById("ly2-count");
  function syncProgress() {
    const left = parseInt(remain?.textContent, 10);
    let done = Number.isFinite(left) ? Math.min(6, Math.max(0, 6 - left)) : 0;
    if (document.getElementById("board25")) done = 6; /* manual cast */
    hint.innerHTML = done >= 6
      ? "六爻已成，观象断事<small>Hexagram complete</small>"
      : "点击下方按钮，诚心摇卦<small>Tap to toss · 心诚则灵</small>";
    [...dots.children].forEach((d, i) => {
      d.classList.toggle("done", i < done);
      d.classList.toggle("now", i === done && done < 6);
    });
    if (count) {
      count.textContent = done >= 6
        ? L("六爻已成", "Complete")
        : L("第 " + (done + 1) + " 次摇卦", "Toss " + (done + 1) + " of 6");
    }
  }
  if (remain) {
    new MutationObserver(syncProgress).observe(remain, {
      childList: true, characterData: true, subtree: true,
    });
  }
  syncProgress();

  /* ---- summary strip under the duo cards, parsed from rendered board ---- */
  const host = document.getElementById("liuyao-hexagram");
  function addStrip() {
    const board = document.getElementById("board25");
    if (!board || board.querySelector(".ly2-strip")) return;
    const duo = board.querySelector(".ly-duo");
    const caption = board.querySelector(".ly-caption");
    if (!duo) return;
    const sections = board.querySelectorAll(".ly-grid section");
    const focus = sections[0]?.querySelector("strong")?.textContent.trim() || "";
    const pair = sections[1]?.querySelector("strong")?.textContent.trim() || "";
    const move = (caption?.childNodes[0]?.textContent || "").trim();
    const cells = [
      ["用神", focus],
      ["世应", pair],
      ["动爻", move],
    ].filter(([, v]) => v);
    if (!cells.length) return;
    const strip = document.createElement("div");
    strip.className = "ly2-strip";
    strip.innerHTML = cells
      .map(([k, v]) => "<div><small>" + k + "</small><b></b></div>")
      .join("");
    [...strip.querySelectorAll("b")].forEach((b, i) => { b.textContent = cells[i][1]; });
    (caption || duo).after(strip);
  }
  if (host) {
    new MutationObserver(() => { addStrip(); syncProgress(); })
      .observe(host, { childList: true, subtree: true });
    addStrip();
  }
})();
