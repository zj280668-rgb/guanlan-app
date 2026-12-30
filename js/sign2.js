/* Daily Sign （每日求签） assembled from approved mockup （一签A): artwork
   cropped from the mockup into assets/sign2/, layout follows the mockup,
   five-tab dock and AI banner are the existing site ones. Real logic:
   the day's sign is uniquely determined by date + current profile
   (hash of the profile's birth fields; guest when no profile), drawn
   once per day per profile and persisted in localStorage with a
   per-profile history. Reopening / redrawing the same day shows the
   same sign; switching profile shows that profile's own sign. The
   幸运指引 line uses the profile's real 喜用神 when a profile exists.
   The explore page 每日一签 entry opens this panel. */
(() => {
  if (document.getElementById("panel-sign")) return;
  const A = "assets/sign2/";
  const STORE_KEY = "xuanxu_sign2_v2";
  const REMIND_KEY = "xuanxu_sign2_remind";
  const hash = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  /* ---- sign library (folk entertainment texts) ---- */
  const SIGNS = [
    { no: "第 037 签", level: "上签",
      poem: ["云开雾散见青山", "柳暗花明又一村", "静待东风吹好运", "自有福泽到门前"],
      meaning: "运势回升，宜主动把握，贵人相助，事多顺遂。",
      yi: "表白、签约、出行、访友", ji: "急躁、冲动决策",
      luck: "喜用神 水 · 木　幸运色 青 · 金　方位 东南" },
    { no: "第 012 签", level: "上上签",
      poem: ["晨光初照满庭芳", "一帆风顺过沧浪", "心头所愿皆如意", "笑看春风入画堂"],
      meaning: "气势正盛，所谋易成，宜趁势推进要紧事。",
      yi: "开业、求职、表白、远行", ji: "贪多求全、轻诺寡信",
      luck: "喜用神 火 · 土　幸运色 红 · 黄　方位 正南" },
    { no: "第 058 签", level: "中上签",
      poem: ["山重水复疑无路", "转过溪桥见小舟", "莫向人前争意气", "从容一步自通幽"],
      meaning: "先难后易，绕路反成捷径，宜换个角度再试。",
      yi: "请教、改稿、换路线", ji: "硬碰硬、意气用事",
      luck: "喜用神 木 · 水　幸运色 绿 · 蓝　方位 正东" },
    { no: "第 021 签", level: "中签",
      poem: ["守得云开月自明", "灯前且把旧书温", "不贪一时风头盛", "稳步徐行到远村"],
      meaning: "宜守不宜攻，把基础打稳，慢即是快。",
      yi: "复盘、储蓄、修养身心", ji: "冲动承诺、借贷担保",
      luck: "喜用神 土 · 金　幸运色 黄 · 白　方位 西北" },
    { no: "第 066 签", level: "小吉",
      poem: ["雨歇初晴路未干", "行人缓步过桥栏", "小小心愿先落袋", "莫把宏图一口吞"],
      meaning: "阻力渐松，小事可成，大事宜缓图之。",
      yi: "低调推进、整理收纳", ji: "争辩输赢、熬夜透支",
      luck: "喜用神 金 · 水　幸运色 白 · 黑　方位 正西" },
    { no: "第 009 签", level: "末吉",
      poem: ["石上行舟费力多", "回头寻水便成河", "今日且把心收住", "明日东风再扬帆"],
      meaning: "方向比努力重要，先停一停再定去向。",
      yi: "暂停、避险、重新排期", ji: "赌气加码、深夜决策",
      luck: "喜用神 水 · 金　幸运色 黑 · 银　方位 正北" },
    { no: "第 045 签", level: "上签",
      poem: ["竹外桃花三两枝", "春江水暖鸭先知", "莫愁前路无知己", "自有清风送我诗"],
      meaning: "人缘渐旺，先行一步的人先得机会，宜主动联络。",
      yi: "访友、投稿、面试、约见", ji: "闭门造车、错过邀约",
      luck: "喜用神 木 · 火　幸运色 绿 · 红　方位 正东" },
    { no: "第 003 签", level: "上上签",
      poem: ["金榜题名会有时", "鲤鱼一跃过龙门", "十年磨剑今朝试", "不负青云万里身"],
      meaning: "积累到了兑现的时候，考试、评审、晋升皆有佳音。",
      yi: "应试、答辩、竞聘、发布", ji: "临阵退缩、自我怀疑",
      luck: "喜用神 金 · 土　幸运色 白 · 黄　方位 西北" },
    { no: "第 074 签", level: "中上签",
      poem: ["半亩方塘一鉴开", "天光云影共徘徊", "问渠那得清如许", "为有源头活水来"],
      meaning: "答案在源头：补上基础与信息差，局面自然打开。",
      yi: "学习、查证、请教前辈", ji: "道听途说、跳过基础",
      luck: "喜用神 水 · 木　幸运色 蓝 · 绿　方位 正北" },
    { no: "第 029 签", level: "中签",
      poem: ["千磨万击还坚劲", "任尔东西南北风", "咬定青山不放松", "立根原在破岩中"],
      meaning: "外界杂音多，守住自己的节奏，坚持即是进展。",
      yi: "深耕、健身、长期计划", ji: "随波逐流、频繁改道",
      luck: "喜用神 木 · 土　幸运色 绿 · 黄　方位 东南" },
    { no: "第 088 签", level: "小吉",
      poem: ["小荷才露尖尖角", "早有蜻蜓立上头", "莫嫌今日花开小", "他日清香满池洲"],
      meaning: "新苗初露，宜呵护小成果，别急着和大树比高。",
      yi: "试水、内测、小步快跑", ji: "拔苗助长、过度曝光",
      luck: "喜用神 水 · 火　幸运色 粉 · 青　方位 正南" },
    { no: "第 051 签", level: "上签",
      poem: ["海内存知己", "天涯若比邻", "无为在歧路", "儿女共沾巾"],
      meaning: "远方有贵人，旧友有消息，适合跨城跨界合作。",
      yi: "联络旧友、远程合作、出行", ji: "独断专行、拒绝帮助",
      luck: "喜用神 金 · 水　幸运色 银 · 蓝　方位 正西" },
    { no: "第 017 签", level: "中上签",
      poem: ["不畏浮云遮望眼", "自缘身在最高层", "登高望远心胸阔", "小事何须挂齿间"],
      meaning: "把格局放大，眼前的纠结会自动变小。",
      yi: "规划、登高、做年度计划", ji: "斤斤计较、钻牛角尖",
      luck: "喜用神 土 · 火　幸运色 黄 · 红　方位 西南" },
    { no: "第 093 签", level: "末吉",
      poem: ["病树前头万木春", "沉舟侧畔千帆过", "今日且随流水去", "明朝自有好风波"],
      meaning: "旧局已散不必恋战，腾出位置，新机会才进得来。",
      yi: "断舍离、止损、换赛道", ji: "沉没成本、恋战旧局",
      luck: "喜用神 木 · 水　幸运色 绿 · 黑　方位 正东" },
    { no: "第 064 签", level: "上签",
      poem: ["春风得意马蹄疾", "一日看尽长安花", "好事成双临门到", "笑把红绸系天涯"],
      meaning: "喜事临门，感情与事业可双线推进，宜定大事。",
      yi: "订婚、签约、乔迁、庆祝", ji: "得意忘形、铺张浪费",
      luck: "喜用神 火 · 木　幸运色 红 · 绿　方位 东南" },
    { no: "第 033 签", level: "中签",
      poem: ["山不在高有仙则名", "水不在深有龙则灵", "斯是陋室惟吾德馨", "苔痕上阶绿草色入帘青"],
      meaning: "不慕虚名，把手头的小事做到极致，自有回响。",
      yi: "打磨作品、整理居所、独处", ji: "攀比、追逐虚名",
      luck: "喜用神 土 · 木　幸运色 米 · 绿　方位 西南" },
    { no: "第 079 签", level: "小吉",
      poem: ["随风潜入夜", "润物细无声", "野径云俱黑", "江船火独明"],
      meaning: "好事在暗处生长，低调行事，静待花开。",
      yi: "幕后准备、存钱、养精蓄锐", ji: "高调宣扬、提前庆功",
      luck: "喜用神 水 · 土　幸运色 黑 · 黄　方位 正北" },
    { no: "第 026 签", level: "上上签",
      poem: ["长风破浪会有时", "直挂云帆济沧海", "停杯投箸不能食", "拔剑四顾心茫然"],
      meaning: "低谷已过，方向已明，扬帆即可，不必再回头确认。",
      yi: "创业、远行、启动大计划", ji: "犹豫观望、反复改稿",
      luck: "喜用神 水 · 金　幸运色 蓝 · 白　方位 东北" },
  ];

  /* ---- profile identity + chart (喜用神 for 幸运指引) ---- */
  function profileOf() {
    try {
      const p = typeof loadProfile === "function" ? loadProfile() : null;
      return p && p.year && p.month && p.day ? p : null;
    } catch (e) { return null; }
  }
  const profileKeyOf = (p) => p
    ? "p" + hash([p.year, p.month, p.day, p.clock, p.minute, p.gender, p.unknown].join("-"))
    : "guest";
  function luckLine(p, sign) {
    if (!p) return sign.luck;
    try {
      const core = buildChartCore({
        year: p.year, month: p.month, day: p.day,
        clock: p.unknown ? 12 : (p.clock ?? 12),
        minute: p.unknown ? 0 : (p.minute ?? 0),
        gender: p.gender || "male", useTrueSolar: !!p.useTrueSolar, longitude: p.lng,
      });
      const xy = core.xy;
      const color = (typeof WX_LUCKY_COLOR !== "undefined" && WX_LUCKY_COLOR[xy.yongShen])
        || { 金: "白色", 木: "青绿", 水: "黑色", 火: "红色", 土: "黄色" }[xy.yongShen];
      const dir = (typeof WX_DIRECTION !== "undefined" && WX_DIRECTION[xy.yongShen])
        || { 金: "正西", 木: "正东", 水: "正北", 火: "正南", 土: "西南" }[xy.yongShen];
      return "日主" + core.dayPillar.gan + TG_WX[core.dayPillar.gan]
        + " · 喜" + xy.xiShen + "用" + xy.yongShen
        + "　幸运色 " + color + "　方位 " + dir;
    } catch (e) { return sign.luck; }
  }

  /* ---- persisted store: { profiles: { key: { date: {i, t} } } } ---- */
  function readStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s && typeof s === "object" && s.profiles) return s;
    } catch (e) { /* fresh store */ }
    return { profiles: {} };
  }
  function writeStore(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); return true; }
    catch (e) { return false; }
  }
  const todayKey = (d = new Date()) => d.getFullYear() + "-"
    + String(d.getMonth() + 1).padStart(2, "0") + "-"
    + String(d.getDate()).padStart(2, "0");
  /* the one sign for this profile on this date — deterministic, so the
     saved record and any recomputation always agree */
  const signIndexFor = (date, pkey) => hash(date + "|" + pkey) % SIGNS.length;

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-sign";
  panel.setAttribute("aria-label", "每日求签");

  panel.innerHTML =
    '<header class="sg2-head">'
    + '<button type="button" class="sg2-back" aria-label="返回探索">‹</button>'
    + '<img class="sg2-avatar" src="' + A + 'avatar.webp" alt="" width="116" height="116">'
    + '<div class="sg2-date"><b><span id="sg2-year">观澜阁</span> ⌄'
    + '<span class="sg2-sample sg2-real" id="sg2-badge">每日一签</span></b>'
    + '<span id="sg2-dateline"></span><span id="sg2-lunarline"></span></div>'
    + '<button type="button" class="sg2-bell" id="sg2-bell" aria-label="求签提醒（本机开关）" aria-pressed="false">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg></button>'
    + "</header>"

    + '<div class="sg2-hero">'
    + '<img src="' + A + 'title.webp" alt="每日求签 · 心诚则灵，一签一问" width="1088" height="365">'
    + '<div class="sg2-pill" id="sg2-pill"></div>'
    + '<div class="sg2-scene" id="sg2-scene">'
    + '<img src="' + A + 'scene.webp" alt="观澜阁签筒与山间楼阁" width="1088" height="585">'
    + '<div class="sg2-stick" id="sg2-stick" aria-hidden="true"></div>'
    + "</div></div>"

    + '<p class="sg2-hint" id="sg2-hint">默念心中所求，轻点下方按钮摇签</p>'
    + '<button type="button" class="sg2-draw" id="sg2-draw" '
    + 'aria-label="抽取今日一签">'
    + '<img src="' + A + 'btn-icon.webp" alt="" width="105" height="112">'
    + '<span><b id="sg2-draw-main">抽取一支</b>'
    + '<small id="sg2-draw-sub">今日一签 · 心诚所至</small></span></button>'

    + '<div class="sg2-count"><span id="sg2-count-text">◯ 今日已抽 0 / 1 次</span>'
    + '<button type="button" id="sg2-record-btn" aria-expanded="false">抽签记录 ›</button></div>'
    + '<div class="sg2-record" id="sg2-record" hidden></div>'

    + '<section class="sg2-card" aria-label="今日签文">'
    + '<div class="sg2-card-head"><h3 id="sg2-card-title">签文</h3>'
    + '<span class="sg2-no" id="sg2-no"></span></div>'
    + '<div class="sg2-body" id="sg2-body">'
    + '<div class="sg2-level"><b id="sg2-level"></b>'
    + '<img src="' + A + 'seal.webp" alt="" width="64" height="80"></div>'
    + '<div class="sg2-poem" id="sg2-poem"></div></div>'
    + '<div class="sg2-rows">'
    + '<div><i>☀</i><b>签意</b><span id="sg2-meaning"></span></div>'
    + '<div><i>❀</i><b>宜忌</b><span id="sg2-yiji"></span></div>'
    + '<div><i>✦</i><b>幸运指引</b><span id="sg2-luck"></span></div>'
    + "</div>"
    + '<div class="sg2-actions">'
    + '<button type="button" class="sg2-ai-btn" id="sg2-ai-btn">✦ AI 解签</button>'
    + '<button type="button" class="sg2-share" id="sg2-share">分享签文 ↗</button>'
    + "</div></section>"

    + '<button type="button" class="sg2-ai" id="sg2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="sg2-note" id="sg2-note"></p>'
    + '<div class="sg2-toast" id="sg2-toast" role="status" aria-live="polite"></div>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  const $ = (id) => panel.querySelector("#" + id);
  let toastTimer;
  function toast(msg) {
    const el = $("sg2-toast");
    el.textContent = msg;
    el.classList.add("sg2-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("sg2-show"), 2400);
  }

  /* ---- state: today's record for the current profile ---- */
  let profile = null, pkey = "guest", today = todayKey(), drawnIdx = null;

  function dateLines() {
    const now = new Date(), hour = now.getHours();
    const phase = hour < 5 ? "夜深" : hour < 9 ? "晨光" : hour < 12 ? "上午"
      : hour < 14 ? "午间" : hour < 18 ? "午后" : hour < 22 ? "晚间" : "夜深";
    const SHICHEN = [["子", 23, 1], ["丑", 1, 3], ["寅", 3, 5], ["卯", 5, 7],
      ["辰", 7, 9], ["巳", 9, 11], ["午", 11, 13], ["未", 13, 15],
      ["申", 15, 17], ["酉", 17, 19], ["戌", 19, 21], ["亥", 21, 23]];
    const sc = SHICHEN.find(([, a, b]) =>
      a > b ? hour >= a || hour < b : hour >= a && hour < b) || SHICHEN[0];
    let yearLine = "观澜阁", lunarLine = "心诚则灵 · 一签一问";
    try {
      const lunar = Solar.fromDate(now).getLunar();
      yearLine = lunar.getYearInGanZhiExact() + "年";
      lunarLine = lunar.getMonthInGanZhiExact() + "月 "
        + lunar.getDayInGanZhiExact() + "日 · " + phase;
    } catch (e) { /* static fallback */ }
    $("sg2-year").textContent = yearLine;
    $("sg2-dateline").textContent = now.getFullYear() + "年" + (now.getMonth() + 1)
      + "月" + now.getDate() + "日 星期" + "日一二三四五六"[now.getDay()];
    $("sg2-lunarline").textContent = lunarLine;
    $("sg2-pill").textContent = "▣ " + now.getFullYear() + "年" + (now.getMonth() + 1)
      + "月" + now.getDate() + "日 · " + sc[0] + "时 " + sc[1] + "-" + sc[2]
      + "点 · 宜求签问卜";
  }

  function renderSign(sign) {
    $("sg2-card-title").textContent = "签文 · 今日";
    $("sg2-no").textContent = sign.no;
    $("sg2-level").textContent = sign.level;
    $("sg2-poem").innerHTML = sign.poem.map((l) => "<p>" + l + "</p>").join("");
    $("sg2-meaning").textContent = sign.meaning;
    $("sg2-yiji").textContent = "宜：" + sign.yi + "　忌：" + sign.ji;
    $("sg2-luck").textContent = luckLine(profile, sign);
  }
  function renderPending() {
    $("sg2-card-title").textContent = "签文 · 待抽";
    $("sg2-no").textContent = today;
    $("sg2-level").textContent = "待抽";
    $("sg2-poem").innerHTML = ["默念心中所求", "轻点按钮摇签", "一签一问", "心诚则灵"]
      .map((l) => "<p>" + l + "</p>").join("");
    $("sg2-meaning").textContent = "抽签后显示今日签意。同一档案同一天只抽一签。";
    $("sg2-yiji").textContent = "宜：静心一问　忌：一日多抽";
    $("sg2-luck").textContent = profile
      ? luckLine(profile, SIGNS[0]) : "填写生辰档案后，按你的喜用神给出指引";
  }
  function renderState() {
    const who = profile ? (profile.name || "当前档案") : "访客";
    const drawn = drawnIdx !== null;
    $("sg2-count-text").textContent = "◯ 今日已抽 " + (drawn ? 1 : 0)
      + " / 1 次 · " + who;
    const btn = $("sg2-draw");
    btn.disabled = drawn;
    $("sg2-draw-main").textContent = drawn ? "今日已抽" : "抽取一支";
    $("sg2-draw-sub").textContent = drawn
      ? "明日再来 · 同一档案只抽一签" : "今日一签 · 心诚所至";
    btn.setAttribute("aria-label", drawn ? "今日已抽签，明日再来" : "抽取今日一签");
    $("sg2-hint").textContent = drawn
      ? "今日一签已定，细看签意，明日再来"
      : "默念心中所求，轻点下方按钮摇签";
    $("sg2-badge").textContent = profile ? "档案一签" : "每日一签";
    $("sg2-note").textContent = profile
      ? "* 已按日期 + 当前档案唯一保存（本机记录），同一天重复打开仍是同一签；"
        + "切换档案各抽各的。签文为民俗娱乐，不构成任何建议"
      : "* 未填档案按访客抽签并保存在本机；填写生辰档案后，将按日期 + 档案唯一保存，"
        + "幸运指引也会换成你的喜用神。签文为民俗娱乐，不构成任何建议";
    if (drawn) renderSign(SIGNS[drawnIdx]);
    else renderPending();
    renderRecord();
  }
  function renderRecord() {
    const box = $("sg2-record");
    if (box.hidden) return;
    const mine = readStore().profiles[pkey] || {};
    const dates = Object.keys(mine).sort().reverse().slice(0, 30);
    box.innerHTML = dates.length
      ? dates.map((d) => {
          const s = SIGNS[mine[d].i];
          return d + " · " + (s ? s.no + " " + s.level : "签文已更新")
            + (d === today ? "（今日）" : "");
        }).join("<br>")
        + "<br><small>记录保存在本机，按档案分别保存</small>"
      : "尚无记录 · 抽取今日一签后在此显示（保存在本机）";
  }

  function refresh() {
    profile = profileOf();
    pkey = profileKeyOf(profile);
    today = todayKey();
    const rec = (readStore().profiles[pkey] || {})[today];
    drawnIdx = rec && SIGNS[rec.i] ? rec.i : null;
    dateLines();
    renderState();
  }

  let shaking = false;
  $("sg2-draw").addEventListener("click", () => {
    if (shaking || drawnIdx !== null) return;
    shaking = true;
    const btn = $("sg2-draw"), scene = $("sg2-scene"), stick = $("sg2-stick");
    btn.disabled = true;
    $("sg2-draw-main").textContent = "摇签中…";
    scene.classList.remove("sg2-shaking");
    stick.classList.remove("sg2-falling");
    void scene.offsetWidth; /* restart animations */
    scene.classList.add("sg2-shaking");
    stick.classList.add("sg2-falling");
    setTimeout(() => {
      /* re-read identity at draw time: date/profile may have changed */
      profile = profileOf();
      pkey = profileKeyOf(profile);
      today = todayKey();
      const store = readStore();
      store.profiles[pkey] = store.profiles[pkey] || {};
      let rec = store.profiles[pkey][today];
      if (!rec || !SIGNS[rec.i]) {
        rec = { i: signIndexFor(today, pkey), t: Date.now() };
        store.profiles[pkey][today] = rec;
        if (!writeStore(store)) toast("本机存储不可用，本次签文仅本次有效");
      }
      drawnIdx = rec.i;
      const body = $("sg2-body");
      body.classList.add("sg2-fading");
      setTimeout(() => {
        renderState();
        body.classList.remove("sg2-fading");
      }, 220);
      shaking = false;
      const sign = SIGNS[drawnIdx];
      toast("已抽得" + sign.no + " " + sign.level + " · 已保存");
      if (typeof renderHomePlayState === "function") renderHomePlayState();
    }, 980);
  });

  $("sg2-record-btn").addEventListener("click", (e) => {
    const box = $("sg2-record");
    box.hidden = !box.hidden;
    e.currentTarget.setAttribute("aria-expanded", String(!box.hidden));
    renderRecord();
  });

  $("sg2-share").addEventListener("click", async () => {
    if (drawnIdx === null) { toast("先抽今日一签，再分享"); return; }
    const sign = SIGNS[drawnIdx];
    const text = "观澜阁每日求签 " + today + " " + sign.no + " " + sign.level + "\n"
      + sign.poem.join("\n") + "\n签意：" + sign.meaning;
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        toast("签文已复制");
      }
    } catch (e) { /* user cancelled share sheet */ }
  });

  const askAi = () => {
    if (drawnIdx === null) { toast("先抽今日一签，再请 AI 解签"); return; }
    const sign = SIGNS[drawnIdx];
    if (window.openDepth) window.openDepth(
      "请从传统文化角度，解读我今天（" + today + "）抽到的每日求签："
      + sign.no + " " + sign.level + "，签诗「" + sign.poem.join("，")
      + "」，签意「" + sign.meaning + "」，宜：" + sign.yi + "，忌：" + sign.ji + "。"
      + (profile
        ? "请结合我的八字喜用神与流日，给出今天可执行的小建议。"
        : "我还没有填写生辰档案，请先按签文本身解读，并说明补充生辰后能多看什么。"));
    else toast("AI 问事暂不可用");
  };
  $("sg2-ai-btn").addEventListener("click", askAi);
  $("sg2-ai").addEventListener("click", askAi);

  const bell = $("sg2-bell");
  const syncBell = () => {
    let on = false;
    try { on = localStorage.getItem(REMIND_KEY) === "1"; } catch (e) { /* ignore */ }
    bell.setAttribute("aria-pressed", String(on));
    return on;
  };
  syncBell();
  bell.addEventListener("click", () => {
    const on = !syncBell();
    try { localStorage.setItem(REMIND_KEY, on ? "1" : "0"); } catch (e) { /* ignore */ }
    syncBell();
    toast(on ? "已开启求签提醒（本机记录，打开观澜时提示）" : "已关闭求签提醒");
  });
  panel.querySelector(".sg2-back").addEventListener("click", () => switchTab("more"));

  new MutationObserver(() => {
    if (panel.classList.contains("active")) refresh();
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  refresh();

  /* ---- explore page 每日一签 entry opens this panel ---- */
  window.openSign2 = () => { refresh(); switchTab("sign"); };
  const isEntry = (e) => !!e.target.closest?.("#directory [data-slip]");
  document.addEventListener("click", (e) => {
    if (isEntry(e)) {
      e.preventDefault();
      e.stopPropagation();
      window.openSign2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isEntry(e) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      window.openSign2();
    }
  }, true);
})();
