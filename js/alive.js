/* 活气层：仪式感 / 记忆 / 人味 / 声音触感。
   只在外层包裹现有入口，不改任何排盘算法与结果数据。 */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const MEM_KEY = "guanlan_alive_memory_v1";
  const SOUND_KEY = "guanlan_alive_sound_v1";
  const RITUAL_MS = 2000;

  /* ---------- 3. 人味：师傅口吻每日一句（50 条，按日轮换） ---------- */
  const QUOTES = [
    "急什么，茶还没凉，事就还有转机。",
    "今天宜慢，慢不是怂，是把力气用在刀刃上。",
    "心里有事就说出来，闷着只会越闷越沉。",
    "好运多半是给先伸手的人留的，别光等。",
    "今日忌翻旧账，旧账翻不出新日子。",
    "把一件小事做完，比想十件大事强。",
    "贵人不一定穿金戴银，有时就是多提醒你一句的人。",
    "顺的时候别飘，逆的时候别躺，这就叫稳。",
    "今天适合把欠人情的话说清，清爽。",
    "别跟天气较劲，雨天就把伞撑好走路。",
    "想不通的事先放一放，睡一觉，明天自有分晓。",
    "财不入急门，越急越漏，先把口袋扎紧。",
    "今日宜早睡，熬夜熬掉的是明天的运气。",
    "话到嘴边留三分，留的不是怂，是余地。",
    "缘分这东西，追太紧会跑，晾太久会凉。",
    "今天的运气藏在老地方，回去看看。",
    "别小看重复的日子，功夫都是这么磨出来的。",
    "遇事先喝口水，水顺了，气就顺了。",
    "今日宜整理，屋子清了，心里就亮了。",
    "想赚钱先想清楚卖什么，别光想赚多少。",
    "人到难处别硬撑，喊一声不丢人。",
    "今天适合学习新东西，脑子越用越灵光。",
    "别拿别人的地图，走自己的路。",
    "气顺则事顺，今天先把气理顺。",
    "小人不可怕，可怕的是自己先乱了阵脚。",
    "今日宜表白心意，藏着掖着容易错过。",
    "把钱花在刀刃上，把话说在点子上。",
    "山不过来，你就过去；路不通，就绕一绕。",
    "今天别做重大决定，先把信息凑齐。",
    "福气是攒的，一天攒一点，攒多了就显灵。",
    "对家里人说话轻一点，外面再大的本事也比不上。",
    "今日宜出门走走，运气在路上，不在屋里。",
    "别怕慢，就怕站。走起来，风就来了。",
    "心诚则灵，心不诚，求什么都白搭。",
    "今天适合还愿、道谢，把好意传下去。",
    "火气大时别回消息，凉一凉再说。",
    "把目标写下来，写下来的事更容易成。",
    "今日忌借钱给人，也忌向人借钱，清清爽爽。",
    "老天爷饿不死瞎家雀，何况你还睁着眼。",
    "运气好时多帮人，运气差时有人帮。",
    "别总盯着没得到的，手里的先握稳。",
    "今天宜静心，静下来答案自己就浮出来了。",
    "事缓则圆，人缓则安，急的都是吃亏的。",
    "想通了就去做，做错了也比没做强。",
    "今日宜穿亮色，人精神了，事也精神。",
    "别跟自己较劲，你已经比去年强了。",
    "贵人运在东边，今天往东走走。",
    "把抱怨换成办法，一天能多出两个时辰。",
    "命是天给的，运是自己走的，今天走好这一步。",
    "收工前夸夸自己，日子就是这么一天天过好的。",
  ];
  const dayKey = (d) => {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  const quoteOfDay = (d) => {
    d = d || new Date();
    const start = new Date(d.getFullYear(), 0, 0);
    const doy = Math.floor((d - start) / 864e5);
    return QUOTES[(doy + d.getFullYear()) % QUOTES.length];
  };

  /* ---------- 4. 声音触感：WebAudio 合成木鱼/铜铃 + 震动，可关 ---------- */
  let soundOn = true;
  try { soundOn = localStorage.getItem(SOUND_KEY) !== "off"; } catch (e) {}
  let actx = null;
  const audio = () => {
    if (!soundOn) return null;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      return actx;
    } catch (e) { return null; }
  };
  const tone = (freq, dur, gain, type, slideTo) => {
    const ctx = audio(); if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  };
  const woodFish = () => { tone(880, 0.09, 0.06, "triangle", 520); tone(1760, 0.05, 0.02, "sine", 1100); };
  const bell = () => { tone(1568, 1.1, 0.05, "sine"); tone(2093, 0.8, 0.028, "sine"); tone(2637, 0.5, 0.014, "sine"); };
  const shakeSound = () => { for (let i = 0; i < 5; i++) setTimeout(() => tone(620 + Math.random() * 260, 0.06, 0.035, "triangle", 420), i * 170); };
  const buzz = (pattern) => { try { if (soundOn && navigator.vibrate) navigator.vibrate(pattern); } catch (e) {} };
  let lastClickBuzz = 0;
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("button, a, [role='button']")) return;
    if (e.target.closest("#alive-ritual")) return;
    woodFish();
    const now = Date.now();
    if (now - lastClickBuzz > 350) { lastClickBuzz = now; buzz(8); }
  }, true);

  /* ---------- 1. 仪式感：2 秒动画，可跳过 ---------- */
  const ritualEl = document.createElement("div");
  ritualEl.id = "alive-ritual";
  ritualEl.setAttribute("role", "status");
  ritualEl.innerHTML =
    '<div class="ar-stage"><div class="ar-cloud c1"></div><div class="ar-cloud c2"></div>' +
    '<div class="ar-compass"></div><div class="ar-ring"></div><div class="ar-core">☯</div>' +
    '<div class="ar-tube" hidden><img src="assets/lot.webp" alt="" width="72"></div></div>' +
    '<div class="ar-text"></div><div class="ar-sub"></div>' +
    '<button type="button" class="ar-skip">跳过 ›</button>';
  document.body.appendChild(ritualEl);
  let ritualTimer = null, ritualDone = null;
  const finishRitual = () => {
    if (!ritualDone) return;
    clearTimeout(ritualTimer);
    ritualEl.classList.remove("on");
    const done = ritualDone; ritualDone = null;
    bell(); buzz([35, 45, 35]);
    done();
  };
  ritualEl.addEventListener("click", finishRitual);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") finishRitual(); });
  const ritual = (kind, text, sub, done) => {
    if (ritualDone) { done(); return; } /* 已在仪式中不叠加 */
    const lot = kind === "lot";
    ritualEl.querySelector(".ar-tube").hidden = !lot;
    ritualEl.querySelector(".ar-compass").style.display = lot ? "none" : "";
    ritualEl.querySelector(".ar-ring").style.display = lot ? "none" : "";
    ritualEl.querySelector(".ar-core").style.display = lot ? "none" : "";
    ritualEl.querySelector(".ar-text").textContent = text;
    ritualEl.querySelector(".ar-sub").textContent = sub || "心诚则灵 · 云雾散开见分晓";
    ritualDone = done;
    ritualEl.classList.add("on");
    if (lot) { shakeSound(); buzz([20, 60, 20, 60, 20]); } else { woodFish(); buzz(15); }
    ritualTimer = setTimeout(finishRitual, RITUAL_MS);
  };

  /* 包裹现有入口（不改算法，只延后出结果） */
  const wrap = (name, kind, text, sub, guard) => {
    const orig = window[name];
    if (typeof orig !== "function" || orig.__aliveWrapped) return;
    const fn = function () {
      const args = arguments, self = this;
      if (guard && !guard()) return orig.apply(self, args); /* 输入无效时直接走原校验提示 */
      ritual(kind, text, sub, () => orig.apply(self, args));
    };
    fn.__aliveWrapped = true;
    window[name] = fn;
  };
  wrap("calculateBazi", "compass", "正在排盘", "罗盘转动 · 四柱将现", () => {
    const y = parseInt(($("bazi-year") || {}).value, 10);
    return y >= 1900 && y <= 2100;
  });
  wrap("calculateZiwei", "compass", "正在排盘", "星盘转动 · 命宫将现");
  wrap("calculateHehun", "compass", "正在合盘", "双星交汇 · 缘分将现");
  wrap("openDailyFortuneSlip", "lot", "摇签中", "默念心中所求 · 一签一问");

  /* 合盘表单 hp26：在 document 捕获阶段拦 submit，仪式后放行一次 */
  let hepanBypass = false;
  document.addEventListener("submit", (e) => {
    if (e.target.id !== "hp26" || hepanBypass) return;
    const f = e.target.elements;
    const ready = f.adate && f.adate.value && f.atime && f.atime.value &&
                  f.bdate && f.bdate.value && f.btime && f.btime.value;
    if (!ready) return; /* 没填全走原校验 */
    e.preventDefault(); e.stopPropagation();
    ritual("compass", "正在合盘", "双星交汇 · 缘分将现", () => {
      hepanBypass = true;
      try { e.target.requestSubmit(); } finally { hepanBypass = false; }
    });
  }, true);

  /* 每日求签页 sg2-draw：捕获点击，仪式后放行（原页自带摇签动画随后播放） */
  let signBypass = false;
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#sg2-draw");
    if (!btn || btn.disabled || signBypass) return;
    e.preventDefault(); e.stopPropagation();
    ritual("lot", "摇签中", "默念心中所求 · 一签一问", () => {
      signBypass = true;
      try { btn.click(); } finally { signBypass = false; }
    });
  }, true);

  /* ---------- 2. 记忆 + 3. 每日一句：首页横幅 ---------- */
  const readMem = () => { try { return JSON.parse(localStorage.getItem(MEM_KEY)) || {}; } catch (e) { return {}; } };
  const writeMem = (m) => { try { localStorage.setItem(MEM_KEY, JSON.stringify(m)); } catch (e) {} };
  const today = dayKey();
  const yestDate = new Date(); yestDate.setDate(yestDate.getDate() - 1);
  const yesterday = dayKey(yestDate);
  const mem = readMem();
  const isReturn = !!mem.lastDate;
  if (mem.lastDate === today) { /* 同日重访，天数不变 */ }
  else if (mem.lastDate === yesterday) mem.streak = (mem.streak || 1) + 1;
  else mem.streak = 1;
  mem.scores = mem.scores || {};
  mem.lastVisit = Date.now();
  const prevDate = mem.lastDate;
  mem.lastDate = today;
  writeMem(mem);

  const checkinStreak = () => {
    try {
      const raw = JSON.parse(localStorage.getItem("xuanxu_fortune_checkin_v1") || "{}");
      const days = Array.isArray(raw) ? raw : Object.keys(raw || {});
      const set = new Set(days.map((d) => (typeof d === "string" ? d : d && d.date)).filter(Boolean));
      let n = 0; const cur = new Date();
      if (!set.has(dayKey(cur))) cur.setDate(cur.getDate() - 1);
      while (set.has(dayKey(cur))) { n++; cur.setDate(cur.getDate() - 1); }
      return n;
    } catch (e) { return 0; }
  };
  const scoreOf = (dateObj) => {
    try {
      if (!window.Day44 || typeof Day44.readDay !== "function") return null;
      const chart = typeof computeUserChart === "function" ? computeUserChart() : null;
      const a = Day44.readDay(dateObj, chart);
      return a && typeof a.score === "number" ? a.score : null;
    } catch (e) { return null; }
  };

  const banner = document.createElement("section");
  banner.id = "alive-memory";
  const glass = $("todayGlass");
  if (glass && glass.parentNode) glass.parentNode.insertBefore(banner, glass.nextSibling);
  else document.body.prepend(banner);

  const renderBanner = () => {
    const luckEl = document.querySelector("#luck em");
    let score = luckEl ? parseInt(luckEl.textContent, 10) : NaN;
    if (isNaN(score)) score = scoreOf(new Date());
    if (typeof score === "number" && !isNaN(score) && mem.scores[today] !== score) {
      mem.scores[today] = score; writeMem(mem);
    }
    let yScore = mem.scores[yesterday];
    if (typeof yScore !== "number") yScore = scoreOf(yestDate);
    let cmp = "";
    if (typeof score === "number" && typeof yScore === "number") {
      const diff = score - yScore;
      cmp = " · 昨日 " + yScore + " 分 " +
        (diff > 0 ? '<span class="am-up">↑ ' + diff + "</span>"
          : diff < 0 ? '<span class="am-down">↓ ' + (-diff) + "</span>"
          : '<span class="am-flat">— 持平</span>');
    }
    const ck = checkinStreak();
    const hello = !isReturn ? "初次见面" : prevDate === today ? "欢迎回来" : "欢迎回来";
    banner.innerHTML =
      '<div class="am-top"><div class="am-hello">' + hello +
      "<small>连续第 " + mem.streak + " 天" + (ck > 0 ? " · 打卡连续 " + ck + " 天" : "") + "</small></div>" +
      '<button type="button" id="alive-sound" aria-pressed="' + soundOn + '">' +
      (soundOn ? "🔔 音效开" : "🔇 音效关") + "</button></div>" +
      '<div class="am-score">今日运势 <b>' + (typeof score === "number" && !isNaN(score) ? score : "--") + "</b> 分" + cmp + "</div>" +
      '<div class="am-quote"><i>师傅今日一句</i>“' + quoteOfDay() + "”</div>";
    $("alive-sound").addEventListener("click", () => {
      soundOn = !soundOn;
      try { localStorage.setItem(SOUND_KEY, soundOn ? "on" : "off"); } catch (e) {}
      if (soundOn) bell();
      renderBanner();
    });
  };
  renderBanner();
  /* 首页分数重算（填档案/切语言）后同步记忆与对比 */
  const luckBox = $("luck");
  if (luckBox) new MutationObserver(() => renderBanner()).observe(luckBox, { childList: true, subtree: true, characterData: true });
  const homePanel = $("panel-home");
  if (homePanel) new MutationObserver(() => {
    if (homePanel.classList.contains("active")) renderBanner();
  }).observe(homePanel, { attributes: true, attributeFilter: ["class"] });

  /* ---------- 3. 结果页一句人话总结 ---------- */
  const WX_LINE = {
    木: "你这盘木气当头，性子直、想往上长，记住：枝叶再茂，也得给根留点水。",
    火: "你这盘火气旺，热闹是你的主场，就是说话前先在心里过一遍，省得烧着自己人。",
    土: "你这盘土气厚重，是个能扛事的人，就是别什么都往自己肩上揽，山也需要歇。",
    金: "你这盘金气利落，眼睛毒、标准高，偶尔放自己一马，刀太快容易伤手。",
    水: "你这盘水气灵动，脑子活、路子多，记住把一条路走到底，比十条路都摸一摸强。",
  };
  const putSummary = (host, key, text) => {
    if (!host || !text) return;
    let el = host.querySelector(":scope > .alive-summary");
    if (!el) {
      el = document.createElement("div");
      el.className = "alive-summary";
      host.prepend(el);
    }
    if (el.dataset.key !== key) {
      el.dataset.key = key;
      el.innerHTML = "<i>师傅一句话</i>" + text;
    }
  };
  const watchResult = (id, make) => {
    const host = $(id);
    if (!host) return;
    let busy = false;
    const run = () => {
      if (busy) return; busy = true;
      requestAnimationFrame(() => { busy = false; try { make(host); } catch (e) {} });
    };
    new MutationObserver(run).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    run();
  };
  watchResult("bazi-result", (host) => {
    if (!host.classList.contains("show")) return;
    const st = window.BAZI_STATE;
    const gan = st && st.dayPillar && st.dayPillar.gan;
    const wx = gan && window.TG_WX ? TG_WX[gan] : null;
    putSummary(host, "bazi-" + (gan || ""), wx && WX_LINE[wx] ? WX_LINE[wx]
      : "盘排出来了，先别急着对号入座，挑一句最扎心的，慢慢品。");
  });
  watchResult("syn26", (host) => {
    if (!host.querySelector(".hp-charts")) return;
    const m = host.innerText.match(/缘分评分\s*(\d{1,3})/);
    const score = m ? parseInt(m[1], 10) : NaN;
    const line = isNaN(score)
      ? "两个人合不合，分数只占三分，剩下七分看你们愿不愿意好好说话。"
      : score >= 85 ? "这缘分底子是真不错，别作，好好珍惜，日子是两个人一起过的。"
      : score >= 70 ? "底子不差，小摩擦难免，记住吵架不翻旧账，日子就能过顺。"
      : score >= 55 ? "不是天作之合，是磨合之合——磨得好，比天生的还结实。"
      : "分数不高别慌，盘是参考，人是活的，先把话说开再看以后。";
    putSummary(host, "hepan-" + (isNaN(score) ? "x" : score), line);
  });
  watchResult("info-modal", (host) => {
    const slip = host.querySelector(".fortune-slip .fs-level");
    if (!slip) return;
    const lv = slip.textContent.trim();
    const line = /上上|上签/.test(lv) ? "签是好签，但好签也得靠人走，今天该出手就出手。"
      : /中/.test(lv) ? "中签最实在，不贪不躁，把手头事做完就是福。"
      : "签意提醒你慢一点，这不是坏事，是老天爷让你喘口气。";
    putSummary(host.querySelector(".fortune-slip"), "slip-" + lv, line);
  });

  window.__alive = { quotes: QUOTES.length, quoteOfDay, streak: mem.streak, ritualMs: RITUAL_MS };
})();
