/* 命理知识闯关 (问心塔) assembled from approved mockup (闯关 B): decoration
   cropped from the mockup into assets/quiz2/, layout follows the mockup,
   five-tab dock and AI banner are the existing site ones. The feature does
   not exist yet: levels / questions / ranking are placeholder sample data,
   labelled 示例数据 / 占位题库 on the page. Answering runs in-memory only;
   finishing a level unlocks the next one for this visit. The explore page
   命理知识闯关 card opens this panel. */
(() => {
  if (document.getElementById("panel-quiz")) return;
  const A = "assets/quiz2/";

  /* ---- placeholder levels: node centre + label position (% of tower card,
     measured on the mockup) ---- */
  const LEVELS = [
    { n: 1, name: "初入心境", node: [44.3, 87.2], label: [49, 83.6] },
    { n: 2, name: "情绪之海", node: [41.8, 74.7], label: [46.5, 71.1] },
    { n: 3, name: "性格之镜", node: [46.8, 61.3], label: [54, 56.1] },
    { n: 4, name: "人际密码", node: [32.8, 42.5], label: [36.2, 39.3] },
    { n: 5, name: "缘分回响", node: [41.8, 28.4], label: [45.5, 25.3] },
    { n: 10, name: "见心台", node: [47.2, 15.9], label: [51.2, 12.3], final: true },
  ];
  /* placeholder question bank （占位题库）: sample 命理知识 questions only */
  const QUESTIONS = [
    { q: "五行相生之中，木生什么？", opts: ["金", "火", "土", "水"], right: 1,
      why: "相生次序为木生火、火生土、土生金、金生水、水生木。（示例解析）" },
    { q: "天干共有几位？", opts: ["十位", "十二位", "八位", "六位"], right: 0,
      why: "天干十位：甲乙丙丁戊己庚辛壬癸；地支才是十二位。（示例解析）" },
    { q: "子时对应的时间是？", opts: ["23:00–01:00", "01:00–03:00", "11:00–13:00", "05:00–07:00"], right: 0,
      why: "子时为夜半 23 点至次日 1 点，11–13 点是午时。（示例解析）" },
  ];
  const DAILY = {
    q: "你更常在何种状态下做出决定？",
    opts: ["直觉先行", "理性分析", "倾听内心", "询问他人"],
  };

  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-quiz";
  panel.setAttribute("aria-label", "命理知识闯关 · 问心塔（示例数据）");

  const now = new Date();
  const hour = now.getHours();
  const phase = hour < 5 ? "夜阑" : hour < 9 ? "晨光" : hour < 12 ? "晴昼"
    : hour < 17 ? "午后" : hour < 20 ? "薄暮" : "入夜";
  let yearLine = "观澜阁", dateLine = now.getFullYear() + "年" + (now.getMonth() + 1)
    + "月" + now.getDate() + "日 星期" + "日一二三四五六"[now.getDay()],
    gzLine = "层层问道 · 步步见心";
  try {
    const lunar = Solar.fromDate(now).getLunar();
    yearLine = lunar.getYearInGanZhiExact() + "年";
    gzLine = lunar.getMonthInGanZhiExact() + "月 " + lunar.getDayInGanZhi() + "日 · " + phase;
  } catch (e) { /* static fallback */ }

  panel.innerHTML =
    '<header class="qz2-hero">'
    + '<img class="qz2-hero-left" src="' + A + 'hero-left.webp" alt="" aria-hidden="true">'
    + '<img class="qz2-hero-peak" src="' + A + 'hero-peak.webp" alt="" aria-hidden="true">'
    + '<img class="qz2-cranes" src="' + A + 'cranes.webp" alt="" aria-hidden="true">'
    + '<div class="qz2-daterow">'
    + '<button type="button" class="qz2-back" aria-label="返回观澜">‹</button>'
    + '<img class="qz2-avatar" src="' + A + 'avatar.webp" alt="">'
    + '<div class="qz2-date"><b>' + yearLine + ' <i>⌄</i></b>'
    + '<span>' + dateLine + '<br>' + gzLine + '</span></div>'
    + '<button type="button" class="qz2-bell" aria-label="闯关提醒（占位）">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg></button>'
    + '</div>'
    + '<img class="qz2-title" src="' + A + 'title.webp" alt="问心塔" width="672" height="210">'
    + '<p class="qz2-sub">层层问道 · 步步见心</p>'
    + '<div class="qz2-side" aria-hidden="true">心测 · 性格<i>·&nbsp;&nbsp;·</i>缘分 · 选择</div>'
    + '</header>'

    + '<section class="qz2-tower" aria-label="登塔之路关卡（示例数据）">'
    + '<div class="qz2-tower-head"><h2>登塔之路</h2><small>QUIZ TOWER</small>'
    + '<span class="qz2-sample">示例数据</span></div>'
    + '<div class="qz2-progress"><b id="qz2-prog-pill">第 3 层 / 共 10 层</b>'
    + '<i><u id="qz2-prog-bar"></u></i>'
    + '<span id="qz2-prog-text">已完成 2 层 · 继续向上</span></div>'
    + '<span class="qz2-startpoint">起点</span>'
    + '<div id="qz2-levels"></div>'
    + '</section>'

    + '<section class="qz2-daily" aria-label="今日挑战（占位）">'
    + '<img class="qz2-scroll" src="' + A + 'scroll.webp" alt="" aria-hidden="true">'
    + '<img class="qz2-pine" src="' + A + 'pine.webp" alt="" aria-hidden="true">'
    + '<h3>今日挑战 <span class="qz2-limit">限时</span></h3>'
    + '<p class="qz2-daily-sub">每日一测 · 随机抽题</p>'
    + '<p class="qz2-daily-q">' + DAILY.q + '</p>'
    + '<div class="qz2-chips" role="group" aria-label="今日挑战选项（占位）">'
    + DAILY.opts.map((o, i) =>
      '<button type="button" class="qz2-chip" data-daily="' + i + '" aria-pressed="false">' + o + '</button>').join("")
    + '</div>'
    + '<div class="qz2-daily-foot"><span>◷ 剩余 <b id="qz2-countdown">--:--:--</b></span>'
    + '<span class="qz2-gift">✦ +20 心光值</span>'
    + '<button type="button" class="qz2-challenge" id="qz2-challenge">开始挑战 ›</button></div>'
    + '</section>'

    + '<div class="qz2-rank-head"><div><h3>心光榜</h3><small>WEEKLY RANKING</small></div>'
    + '<span class="qz2-sample">示例数据</span>'
    + '<button type="button" id="qz2-week">本周 ›</button></div>'
    + '<section class="qz2-rank" aria-label="心光榜（示例数据）">'
    + '<div class="qz2-top3">'
    + '<div><span class="qz2-medal">2</span><img src="' + A + 'av2.webp" alt="">'
    + '<div><b>清风徐来</b><span>1,280 心光值↑</span></div></div>'
    + '<div class="qz2-first"><img src="' + A + 'av1.webp" alt="">'
    + '<div><b>山海一念</b><span>1,560 心光值↑</span></div></div>'
    + '<div><span class="qz2-medal bronze">3</span><img src="' + A + 'av3.webp" alt="">'
    + '<div><b>听澜</b><span>1,120 心光值↑</span></div></div>'
    + '</div>'
    + '<div class="qz2-rank-rows">'
    + '<div class="qz2-rank-row"><i>4</i><img src="' + A + 'av2.webp" alt=""><b>云舒</b>'
    + '<span class="qz2-dots"></span><span>980 心光值</span></div>'
    + '<div class="qz2-rank-row"><i>5</i><img src="' + A + 'av3.webp" alt=""><b>半亩田</b>'
    + '<span class="qz2-dots"></span><span>920 心光值</span>'
    + '<button type="button" class="qz2-my-rank" id="qz2-my-rank">我的排名 第 28 名 ›</button></div>'
    + '</div></section>'

    + '<button type="button" class="qz2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<footer class="qz2-verse">'
    + '<img class="qz2-verse-mount" src="' + A + 'verse-mount.webp" alt="" aria-hidden="true">'
    + '<p>塔上一层，心明一分。<small>— 每日一问 · 问心塔 —</small></p>'
    + '<img class="qz2-seal" src="' + A + 'seal.webp" alt="" aria-hidden="true">'
    + '</footer>'
    + '<p class="qz2-note">* 示例数据 · 占位题库：关卡、题目与心光榜均为占位预览，正式题库与排名待接入</p>'

    + '<div class="qz2-sheet" id="qz2-sheet" hidden>'
    + '<div class="qz2-sheet-card" role="dialog" aria-modal="true" aria-labelledby="qz2-sheet-title">'
    + '<div class="qz2-sheet-head"><h3 id="qz2-sheet-title">开始闯关</h3>'
    + '<span class="qz2-sample">占位题库</span>'
    + '<button type="button" class="qz2-sheet-close" id="qz2-sheet-close" aria-label="关闭答题">×</button></div>'
    + '<div class="qz2-sheet-prog"><i id="qz2-sheet-bar" style="width:0%"></i></div>'
    + '<div class="qz2-sheet-meta" id="qz2-sheet-meta"></div>'
    + '<p class="qz2-sheet-q" id="qz2-sheet-q"></p>'
    + '<div class="qz2-opts" id="qz2-opts"></div>'
    + '<p class="qz2-feedback" id="qz2-feedback" hidden></p>'
    + '<div class="qz2-sheet-foot"><button type="button" class="qz2-next" id="qz2-next" disabled>下一题</button></div>'
    + '</div></div>'
    + '<div class="qz2-toast" id="qz2-toast" role="status" hidden></div>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  document.body.append(panel.querySelector("#qz2-sheet"), panel.querySelector("#qz2-toast"));
  const $ = (id) => document.getElementById(id);

  /* ---- toast (placeholder notices) ---- */
  let toastTimer;
  function toast(msg) {
    const el = $("qz2-toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ---- level state (in-memory placeholder) ---- */
  const done = new Set([1, 2]);
  let current = 3;
  let dailyDone = false;
  let dailyPick = -1;

  function renderLevels() {
    const wrap = $("qz2-levels");
    wrap.innerHTML = "";
    for (const lv of LEVELS) {
      const isDone = done.has(lv.n);
      const isCurrent = lv.n === current;
      if (isCurrent) {
        const card = document.createElement("div");
        card.className = "qz2-current-card";
        card.style.cssText = "left:" + (lv.node[0] - 6.3) + "%;top:" + (lv.label[1] - 3.8)
          + "%;width:" + (lv.label[0] - lv.node[0] + 26) + "%;height:18.5%";
        wrap.append(card);
        const tag = document.createElement("span");
        tag.className = "qz2-current-tag";
        tag.textContent = "当前";
        tag.style.cssText = "left:" + (lv.label[0] - 1.5) + "%;top:" + (lv.label[1] - 6.4) + "%";
        wrap.append(tag);
      }
      if (isDone && lv.n > 2) {
        const check = document.createElement("span");
        check.className = "qz2-check";
        check.textContent = "✓";
        check.style.cssText = "left:calc(" + lv.node[0] + "% + 12px);top:calc(" + lv.node[1] + "% - 22px)";
        wrap.append(check);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qz2-level" + (isCurrent ? " current" : isDone ? " done" : " locked");
      btn.style.cssText = "left:" + lv.label[0] + "%;top:" + lv.label[1] + "%";
      const state = isDone ? "<em>✓</em> 已完成"
        : isCurrent ? "12道题 · 约3分钟"
        : (lv.final ? "终章 · " : "") + "未解锁";
      btn.innerHTML = '<span class="qz2-lab">' + lv.name + '</span>'
        + '<span class="qz2-state">' + state + '</span>';
      btn.setAttribute("aria-label", "第" + lv.n + "层 " + lv.name + "，"
        + (isDone ? "已完成" : isCurrent ? "当前关卡，开始答题（占位题库）" : "未解锁"));
      btn.addEventListener("click", () => onLevel(lv));
      wrap.append(btn);
      if (isCurrent) {
        const start = document.createElement("button");
        start.type = "button";
        start.className = "qz2-start";
        start.textContent = "开始 ›";
        start.style.cssText = "left:" + (lv.label[0] + 20.5) + "%;top:" + (lv.label[1] + 6.2) + "%";
        start.setAttribute("aria-label", "开始第" + lv.n + "层 " + lv.name + "（占位题库）");
        start.addEventListener("click", () => openQuiz(lv));
        wrap.append(start);
      }
    }
    $("qz2-prog-pill").textContent = "第 " + current + " 层 / 共 10 层";
    $("qz2-prog-bar").style.width = (done.size * 10) + "%";
    $("qz2-prog-text").textContent = "已完成 " + done.size + " 层 · 继续向上";
  }

  function onLevel(lv) {
    if (done.has(lv.n)) return toast("第" + lv.n + "层「" + lv.name + "」已完成（示例数据）");
    if (lv.n !== current)
      return toast("第" + lv.n + "层「" + lv.name + "」未解锁，先完成第" + current + "层（占位）");
    openQuiz(lv);
  }

  /* ---- answer sheet: level quiz / daily challenge (placeholder) ---- */
  const sheet = $("qz2-sheet");
  let quiz = null; /* {kind, level, idx, picked, score, answered} */

  function openSheet() { sheet.hidden = false; $("qz2-sheet-close").focus(); }
  function closeSheet() { sheet.hidden = true; quiz = null; }

  function openQuiz(lv) {
    quiz = { kind: "level", level: lv, idx: 0, picked: -1, score: 0, answered: false };
    $("qz2-sheet-title").textContent = "第" + lv.n + "层 · " + lv.name;
    renderQuestion();
    openSheet();
  }
  function openDaily() {
    quiz = { kind: "daily", idx: 0, picked: dailyPick, score: 0, answered: false };
    $("qz2-sheet-title").textContent = "今日挑战";
    renderQuestion();
    openSheet();
  }

  function renderQuestion() {
    const isDaily = quiz.kind === "daily";
    const item = isDaily ? DAILY : QUESTIONS[quiz.idx];
    const total = isDaily ? 1 : QUESTIONS.length;
    $("qz2-sheet-bar").style.width = ((quiz.idx) / total * 100) + "%";
    $("qz2-sheet-meta").textContent = isDaily
      ? "每日一测 · 随机抽题（占位） · 完成 +20 心光值"
      : "占位题库 · 示例题 " + (quiz.idx + 1) + " / " + total + "（正式为 12 道题）";
    $("qz2-sheet-q").textContent = item.q;
    const opts = $("qz2-opts");
    opts.innerHTML = "";
    item.opts.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "qz2-opt";
      b.setAttribute("aria-pressed", String(quiz.picked === i));
      b.innerHTML = "<i>" + "ABCD"[i] + "</i><span></span>";
      b.querySelector("span").textContent = text;
      b.addEventListener("click", () => pick(i));
      opts.append(b);
    });
    const fb = $("qz2-feedback");
    fb.hidden = true;
    fb.textContent = "";
    const next = $("qz2-next");
    next.disabled = quiz.picked < 0;
    next.textContent = isDaily ? "提交答案" : "下一题";
  }

  function pick(i) {
    if (!quiz || quiz.answered) return;
    quiz.picked = i;
    [...$("qz2-opts").children].forEach((b, j) =>
      b.setAttribute("aria-pressed", String(j === i)));
    $("qz2-next").disabled = false;
  }

  function submit() {
    if (!quiz || quiz.picked < 0) return;
    const fb = $("qz2-feedback");
    const next = $("qz2-next");
    if (quiz.kind === "daily") {
      if (!quiz.answered) {
        quiz.answered = true;
        dailyDone = true;
        $("qz2-sheet-bar").style.width = "100%";
        fb.hidden = false;
        fb.textContent = "你选择了「" + DAILY.opts[quiz.picked] + "」。今日挑战完成，+20 心光值（占位结算，正式结果待接入）。";
        next.textContent = "完成";
        return;
      }
      closeSheet();
      return toast("今日挑战已完成，+20 心光值（占位）");
    }
    const item = QUESTIONS[quiz.idx];
    if (!quiz.answered) {
      quiz.answered = true;
      const right = quiz.picked === item.right;
      if (right) quiz.score++;
      [...$("qz2-opts").children].forEach((b, j) => {
        if (j === item.right) b.classList.add("right");
        else if (j === quiz.picked) b.classList.add("wrong");
      });
      fb.hidden = false;
      fb.textContent = (right ? "答对了。" : "答错了，正确答案是「" + item.opts[item.right] + "」。")
        + item.why;
      next.textContent = quiz.idx === QUESTIONS.length - 1 ? "查看结果" : "下一题";
      return;
    }
    if (quiz.idx < QUESTIONS.length - 1) {
      quiz.idx++; quiz.picked = -1; quiz.answered = false;
      renderQuestion();
      return;
    }
    /* finish level (placeholder settlement) */
    const lv = quiz.level;
    done.add(lv.n);
    const nextLevel = LEVELS.find((l) => !done.has(l.n));
    current = nextLevel ? nextLevel.n : 10;
    $("qz2-sheet-bar").style.width = "100%";
    $("qz2-sheet-meta").textContent = "占位结算 · 正式题库与心光值待接入";
    $("qz2-sheet-q").textContent = "第" + lv.n + "层「" + lv.name + "」完成";
    $("qz2-opts").innerHTML = "";
    fb.hidden = false;
    fb.textContent = "示例题答对 " + quiz.score + " / " + QUESTIONS.length
      + "，+20 心光值（占位）。"
      + (nextLevel ? "已解锁第" + nextLevel.n + "层「" + nextLevel.name + "」，继续向上。"
        : "登塔之路已全部完成（示例）。");
    next.textContent = "回到登塔之路";
    quiz = { kind: "done" };
    renderLevels();
  }

  $("qz2-next").addEventListener("click", () => {
    if (quiz && quiz.kind === "done") return closeSheet();
    submit();
  });
  $("qz2-sheet-close").addEventListener("click", closeSheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sheet.hidden) closeSheet();
  });

  /* ---- daily challenge chips + countdown ---- */
  panel.querySelectorAll("[data-daily]").forEach((chip) => {
    chip.addEventListener("click", () => {
      dailyPick = Number(chip.dataset.daily);
      panel.querySelectorAll("[data-daily]").forEach((c) =>
        c.setAttribute("aria-pressed", String(c === chip)));
    });
  });
  $("qz2-challenge").addEventListener("click", () => {
    if (dailyDone) return toast("今日挑战已完成，明日再来（占位）");
    if (dailyPick < 0) return toast("先选一个选项，再开始挑战（占位）");
    openDaily();
  });
  function tickCountdown() {
    const end = new Date(); end.setHours(24, 0, 0, 0);
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const pad = (v) => String(v).padStart(2, "0");
    $("qz2-countdown").textContent =
      pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s % 3600 / 60)) + ":" + pad(s % 60);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ---- chrome: back / bell / ranking / AI banner ---- */
  panel.querySelector(".qz2-back").addEventListener("click", () => switchTab("more"));
  panel.querySelector(".qz2-bell").addEventListener("click", () =>
    toast("闯关提醒筹备中（占位）"));
  $("qz2-week").addEventListener("click", () =>
    toast("心光榜为示例数据，正式排名待接入"));
  $("qz2-my-rank").addEventListener("click", () =>
    toast("我的排名第 28 名（示例数据）"));
  panel.querySelector(".qz2-ai").addEventListener("click", () => {
    if (window.openDepth) window.openDepth(
      "请从传统文化角度，聊聊命理知识闯关（问心塔）当前关卡与今日挑战。"
      + "注意：当前页面为示例数据占位，缺少真实答题记录时请先说明需要补充的内容。");
  });

  renderLevels();

  /* ---- explore page 命理知识闯关 entry opens this panel ---- */
  window.openQuiz2 = () => switchTab("quiz");
  const isQuizCard = (el) => {
    const card = el.closest?.("#directory .previews article");
    if (!card) return false;
    const alt = card.querySelector("img")?.alt;
    return alt === "命理知识闯关" || alt === "Quiz";
  };
  document.addEventListener("click", (e) => {
    if (isQuizCard(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("quiz");
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (["Enter", " "].includes(e.key) && isQuizCard(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("quiz");
    }
  }, true);
})();
