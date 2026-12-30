/* 前世今生 assembled from approved mockup （前世 B): decoration cropped
   from the mockup into assets/pastlife2/, layout follows the mockup,
   five-tab dock and AI banner are the existing site ones. Real logic,
   explicitly entertainment: with a saved profile a fictional story is
   generated deterministically from that profile (seed = birth fields +
   four pillars; identity pool by day-master element, traits/task by the
   dominant ten-god group, 桃花/喜用 from the chart), so the same profile
   always reads the same story and different profiles read different
   ones. It is labelled 娱乐故事 everywhere and states it has no 命理
   basis. Without a profile it falls back to the labelled 示例 sample.
   The explore page 前世今生 card opens this panel. */
(() => {
  if (document.getElementById("panel-pastlife")) return;
  const A = "assets/pastlife2/";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hash = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  /* deterministic RNG from a seed string */
  function rngOf(seed) {
    let s = hash(seed) || 1;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length) % arr.length];

  function chartOf() {
    try {
      const p = typeof loadProfile === "function" ? loadProfile() : null;
      if (!p || !p.year || !p.month || !p.day
        || typeof buildChartCore !== "function") return null;
      const core = buildChartCore({
        year: p.year, month: p.month, day: p.day,
        clock: p.unknown ? 12 : (p.clock ?? 12),
        minute: p.unknown ? 0 : (p.minute ?? 0),
        gender: p.gender || "male", useTrueSolar: !!p.useTrueSolar, longitude: p.lng,
      });
      const pillars = p.unknown ? core.pillars.slice(0, 3) : core.pillars;
      return { p, core, pillars, xy: core.xy };
    } catch (e) { return null; }
  }

  /* ---- entertainment story pools ---- */
  const IDENTITIES = {
    木: [["书院先生", "江南临安", "清雅"], ["医者", "巴蜀成都", "仁心"],
      ["园丁", "苏州城外", "仁厚"], ["刻书匠", "徽州歙县", "守拙"]],
    火: [["灯匠", "长安西市", "热忱"], ["说书人", "汴京茶楼", "爽朗"],
      ["驿站信使", "塞北驿道", "疏朗"], ["陶匠", "景德镇", "专注"]],
    土: [["粮仓管事", "中原腹地", "踏实"], ["修桥匠", "临安水乡", "可靠"],
      ["茶农", "武夷山麓", "沉稳"], ["城门吏", "大同古城", "守信"]],
    金: [["铸剑匠", "龙泉溪畔", "果决"], ["账房先生", "晋商故里", "精明"],
      ["琴师", "扬州瘦西湖", "清冷"], ["镖师", "镖局途中", "义气"]],
    水: [["摆渡人", "江南水乡", "通达"], ["抄经人", "长安寺院", "沉静"],
      ["渔翁", "洞庭湖畔", "自在"], ["茶馆掌柜", "成都宽巷", "圆融"]],
  };
  const ERAS = ["东晋 · 永和年间", "唐 · 开元年间", "宋 · 嘉祐年间",
    "明 · 万历年间", "清 · 乾隆年间", "汉 · 建安年间", "隋 · 大业年间",
    "元 · 至正年间"];
  const GROUP = {
    正官: "官杀", 七杀: "官杀", 正印: "印星", 偏印: "印星",
    食神: "食伤", 伤官: "食伤", 正财: "财星", 偏财: "财星",
    比肩: "比劫", 劫财: "比劫",
  };
  const GROUP_STORY = {
    官杀: { trait: "自律 · 重诺", task: "学会松弛，不必事事自己扛",
      past: "一生重诺守约，答应过的事熬夜也要做完，乡里都说他/她是靠得住的人" },
    印星: { trait: "好学 · 念旧", task: "把所学用出来，少想多做",
      past: "爱书如命，抄过的经卷堆满半间屋子，临终还惦记着未读完的那一卷" },
    食伤: { trait: "灵动 · 善表达", task: "收束锋芒，把才华做成作品",
      past: "一开口满座生风，诗文书画样样沾边，可惜总是兴起而作、兴尽而止" },
    财星: { trait: "务实 · 重情义", task: "先立业再谈远方，守住自己的节奏",
      past: "精打细算却从不亏待朋友，攒下的家业大半散给了落难的故人" },
    比劫: { trait: "仗义 · 独立", task: "学会借力，不必单打独斗",
      past: "朋友遍天下，有难第一个到场，自己的难处却从不肯开口" },
  };
  const WX_COLOR = { 金: "白色", 木: "青绿", 水: "黑色", 火: "红色", 土: "黄色" };
  const QUOTES = [
    "前尘已远，今生可期。", "前世种因，今生结果。", "一念落尘，一生回响。",
    "故事是假的，感动是真的。", "借一世故事，照今生课题。",
    "莫问来处，但问去向。", "山水有相逢，故人自重逢。", "心存善念，静候花开。",
  ];

  function dominantGroup(ctx) {
    const dayGan = ctx.core.dayPillar.gan;
    const g = { 官杀: 0, 印星: 0, 食伤: 0, 财星: 0, 比劫: 0 };
    const add = (gan, w) => {
      const god = typeof getShiShen === "function" ? getShiShen(dayGan, gan) : "";
      if (god && GROUP[god]) g[GROUP[god]] += w;
    };
    ctx.pillars.forEach((q, i) => {
      if (i !== 2) add(q.gan, 1);
      (DZ_CG[q.zhi] || []).forEach((x, j) => add(x, j === 0 ? 1 : 0.5));
    });
    return Object.entries(g).sort((a, b) => b[1] - a[1])[0][0];
  }

  /* generate the whole story for a profile — pure function of the chart */
  function storyOf(ctx) {
    const { p, core, pillars, xy } = ctx;
    const gz = pillars.map((q) => q.gan + q.zhi).join("");
    const seed = [p.year, p.month, p.day, p.clock, p.minute, p.gender, gz].join("-");
    const rnd = rngOf(seed);
    const dayGan = core.dayPillar.gan, dayWx = TG_WX[dayGan];
    const [role, place, trait] = pick(rnd, IDENTITIES[dayWx]);
    const era = pick(rnd, ERAS);
    const era2 = pick(rnd, ERAS.filter((e) => e !== era));
    const [role2, place2, trait2] = pick(rnd, IDENTITIES[xy.xiShen] || IDENTITIES[dayWx]);
    const group = dominantGroup(ctx);
    const gs = GROUP_STORY[group];
    const taoHua = typeof TAO_HUA !== "undefined"
      ? (TAO_HUA[core.dayPillar.zhi] || TAO_HUA[core.yearPillar.zhi]) : "";
    const taoAnimal = taoHua ? SHENG_XIAO[DI_ZHI.indexOf(taoHua)] : "";
    const year = new Date().getFullYear();
    const who = p.name ? String(p.name).slice(0, 6) : "你";
    return {
      real: true, seed, role, place, trait, era, group,
      pill: [
        ["前世 · " + role, place + " · " + trait],
        ["今生课题", gs.task],
        ["喜用指引", "喜" + xy.xiShen + "用" + xy.yongShen
          + " · " + WX_COLOR[xy.yongShen] + "衣饰"],
      ],
      timeline: [
        ["medal-past.webp", era, place + " · " + role,
          "故事里，" + who + "前世是" + place + "的" + role + "，性情" + trait
          + "。" + gs.past + "。（娱乐故事，纯属虚构）",
          [["身份", role], ["特质", trait + " · " + gs.trait]]],
        ["medal-now.webp",
          '今生<span class="pl2-now-year">' + year + " · 当下</span>",
          "日主" + dayGan + dayWx + " · " + xy.strengthName
            + " · 喜" + xy.xiShen + "用" + xy.yongShen,
          "这一世的课题（故事版）：命局" + group + "最旺，"
          + gs.task + "。把前世的" + trait + "，用在今生真正想做的事上。",
          [["状态", "观照 · 沉淀 · 向新"], ["课题", gs.task]]],
      ],
      extra: [
        ["medal-past.webp", era2, place2 + " · " + role2,
          "更早一世的故事里，你是" + place2 + "的" + role2 + "，性情" + trait2
          + "，与后来的" + role + "遥遥呼应。（娱乐故事）",
          [["身份", role2], ["特质", trait2]]],
        ["medal-now.webp", "来世 · 未定", "尚未书写 · 由今生决定",
          "来世如何，故事说了不算，取决于今生种下的因。心存善念，静候花开。",
          [["状态", "未定"], ["课题", "心存善念"]]],
      ],
      stories: [
        ["card-shanshui.webp", role, "前世 · " + era.split(" · ")[0], trait + " · " + gs.trait,
          "前世居" + place + "，以" + role + "的身份过了一生：" + gs.past
          + "。这份" + trait + "，像是刻进了今生的性情里。（娱乐故事）"],
        ["card-yinyuan.webp", "未了姻缘", "前世 · 一段错过", "心有牵挂 · 待续今生",
          "故事里曾与一人约在" + pick(rnd, ["桃花汛时", "中秋月圆", "初雪那日", "荷花开时"])
          + "重逢，终因世事辗转未能赴约。"
          + (taoAnimal ? "今生若遇属" + taoAnimal + "之人，不妨多聊两句——"
            + "桃花在" + taoHua + "，是命盘给的小提示。" : "今生把话说出口，就是续上前缘。")
          + "（娱乐故事）"],
        ["card-keti.webp", "宿命课题", "今生 · 待修之功", gs.task,
          "今生要修的功课，是" + gs.task + "。命局" + group + "最旺、喜"
          + xy.xiShen + "用" + xy.yongShen + "，日常多亲近" + WX_COLOR[xy.yongShen]
          + "与" + xy.yongShen + "气旺的场合，故事里说这叫顺势。（娱乐故事）"],
      ],
      moreStories: [
        ["card-yinyuan.webp", "故人重逢", "今生 · 一次相遇", "似曾相识 · 莫问来处",
          "有些相遇初见如故，未必是巧合，也许是" + era.split(" · ")[0]
          + "那段故事的回响。珍惜眼前人即可。（娱乐故事）"],
        ["card-shanshui.webp", "旧梦重温", "前世 · 一场清梦", "梦里" + place + " · 醒后安宁",
          "反复梦见" + place + "的山水街巷，或是故事里" + role
          + "留下的印记。梦醒之后，把日子过好最重要。（娱乐故事）"],
        ["card-keti.webp", "来世之约", "来世 · 未定之篇", "心存善念 · 静候花开",
          "来世如何，取决于今生种下的因。这一页留白，等你自己来写。（娱乐故事）"],
      ],
      note: "* 娱乐故事 · 已按当前档案（" + gz + " · 日主" + dayGan + dayWx
        + "）生成，同一档案故事不变，切换档案换一个故事；纯属虚构娱乐，"
        + "无命理依据，不构成任何建议",
    };
  }

  /* ---- sample fallback: only when no profile （示例） ---- */
  const SAMPLE = {
    real: false,
    pill: [
      ["前世 · 甲辰年生人", "文人 · 江南 · 清雅"],
      ["今生课题", "学会放下 · 勇于表达"],
      ["喜用指引", "填写档案后生成"],
    ],
    timeline: [
      ["medal-past.webp", "东晋 · 永和年间", "江南临安 · 书院学子",
        "性情淡泊，喜山水诗文。曾为友人抄经题画，虽未入仕，却以清名结交四方。（示例故事）",
        [["身份", "文人清客"], ["特质", "清雅 · 仁和 · 善思"]]],
      ["medal-now.webp",
        '今生<span class="pl2-now-year">' + new Date().getFullYear() + " · 当下</span>",
        "此时此刻 · 观澜阁前",
        "心思细腻，常在书卷与山水间寻一分安宁。这一世的课题，是让内在的清雅，"
        + "化为照亮他人的力量。（示例故事）",
        [["状态", "观照 · 沉淀 · 向新"], ["课题", "以柔克刚 · 行稳致远"]]],
    ],
    extra: [
      ["medal-past.webp", "唐 · 开元年间", "长安西市 · 抄经人",
        "更早一世曾在长安抄经度日，笔下安稳，心里却向往山水。（示例）",
        [["身份", "抄经人"], ["特质", "沉静 · 守拙"]]],
      ["medal-now.webp", "来世 · 未定", "尚未书写 · 由今生决定",
        "来世如何，取决于今生种下的因。（示例）",
        [["状态", "未定"], ["课题", "心存善念"]]],
    ],
    stories: [
      ["card-shanshui.webp", "山水文人", "前世 · 一生清游", "爱诗书 · 慕江湖",
        "前世居江南临安，临水读书、为友人抄经题画。未入仕途，却以清名结交四方，"
        + "把一生过成了山水之间的一页闲章。（示例故事）"],
      ["card-yinyuan.webp", "未了姻缘", "前世 · 一段错过", "心有牵挂 · 待续今生",
        "前世曾与一人约在桃花汛时重逢，终因世事辗转未能赴约。那份未说出口的牵挂，"
        + "化作今生对真诚表达的课题。（示例故事）"],
      ["card-keti.webp", "宿命课题", "今生 · 待修之功", "学会放下 · 勇于表达",
        "今生要修的功课，是让内在的清雅化为照亮他人的力量：以柔克刚，行稳致远，"
        + "该放下的放下，该说出口的说出口。（示例故事）"],
    ],
    moreStories: [
      ["card-yinyuan.webp", "故人重逢", "今生 · 一次相遇", "似曾相识 · 莫问来处",
        "有些相遇初见如故，未必是巧合，也许是前缘未尽的回响。（示例故事）"],
      ["card-shanshui.webp", "旧梦重温", "前世 · 一场清梦", "梦里山水 · 醒后安宁",
        "反复出现的山水梦境，或是前世清游留下的印记。（示例故事）"],
      ["card-keti.webp", "来世之约", "来世 · 未定之篇", "心存善念 · 静候花开",
        "来世如何，取决于今生种下的因。心存善念，静候花开。（示例故事）"],
    ],
    note: "* 示例故事 · 填写生辰档案后，将按你的四柱生成专属娱乐故事（纯属虚构）",
  };

  const tag = (k, v) =>
    '<span class="pl2-tag"><b>' + esc(k) + "</b>" + esc(v) + "</span>";
  const entry = ([medal, title, sub, body, tags]) =>
    '<div class="pl2-entry"><div class="pl2-rail">'
    + '<img src="' + A + medal + '" alt="" aria-hidden="true"><i></i></div>'
    + "<div><h4>" + title + '</h4><p class="pl2-sub">' + esc(sub) + "</p>"
    + "<p>" + esc(body) + '</p><div class="pl2-tags">'
    + tags.map(([k, v]) => tag(k, v)).join("") + "</div></div></div>";
  const card = ([img, name, line1, line2], i, real) =>
    '<button type="button" class="pl2-card" data-story="' + i + '" '
    + 'style="background-image:url(' + A + img + ')" aria-pressed="false" '
    + 'aria-label="' + esc(name) + "（" + (real ? "娱乐故事" : "示例故事") + '）"><b>'
    + esc(name) + "</b><span>" + esc(line1) + "</span><span>" + esc(line2)
    + "</span><i>→</i></button>";

  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-pastlife";
  panel.setAttribute("aria-label", "前世今生（娱乐故事）");

  panel.innerHTML =
    '<header class="pl2-hero">'
    + '<img src="' + A + 'hero.webp" alt="" aria-hidden="true" width="1088" height="575">'
    + '<h2 class="pl2-sr">前世今生 · 一念落尘，一生回响（娱乐故事）</h2>'
    + '<button type="button" class="pl2-back" aria-label="返回观澜"></button>'
    + '<button type="button" class="pl2-rules-btn" aria-label="解读规则" '
    + 'aria-expanded="false" aria-controls="pl2-rules"></button>'
    + '<button type="button" class="pl2-pill" id="pl2-pill" '
    + 'aria-label="前世身份（娱乐故事，点击查看课题与指引）">'
    + '<img src="' + A + 'pill-flower.webp" alt="" aria-hidden="true">'
    + "<span><b id=\"pl2-pill-title\"></b>"
    + '<span id="pl2-pill-sub"></span></span></button>'
    + "</header>"

    + '<section class="pl2-rules" id="pl2-rules" hidden>'
    + "<h3>解读规则 · 先说清楚</h3><p>前世今生是明确的娱乐故事，不是命理结论："
    + "填写档案后，故事由你的生辰与四柱作为种子在本机生成——同一档案每次读到"
    + "同一个故事，换一个档案就换一个故事；身份按日主五行、课题按命局最旺的"
    + "十神取材。故事纯属虚构，没有命理依据，不构成任何建议，看个乐呵就好。</p></section>"

    + '<div class="pl2-head"><h3>命途回响<small>PAST LIFE TIMELINE</small></h3>'
    + '<span class="pl2-sample" id="pl2-badge">示例故事</span>'
    + '<button type="button" class="pl2-more" id="pl2-all" '
    + 'aria-expanded="false">全部 ›</button></div>'

    + '<section class="pl2-timeline" aria-label="命途回响（娱乐故事）">'
    + '<div id="pl2-timeline-main"></div>'
    + '<div class="pl2-extra" id="pl2-extra" hidden></div>'
    + '<p class="pl2-foot">前世种因 · 今生结果</p></section>'

    + '<div class="pl2-head"><h3>故事卡片<small>STORY CARDS</small></h3>'
    + '<button type="button" class="pl2-more" id="pl2-more" '
    + 'aria-expanded="false">更多 ›</button></div>'
    + '<div class="pl2-cards" id="pl2-cards"></div>'
    + '<div class="pl2-cards" id="pl2-more-cards" hidden></div>'
    + '<p class="pl2-detail" id="pl2-detail" hidden></p>'

    + '<button type="button" class="pl2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="pl2-note" id="pl2-note"></p>'
    + '<button type="button" class="pl2-cta" id="pl2-cta" hidden>填写生辰档案，生成我的前世故事 ›</button>'

    + '<button type="button" class="pl2-quote" id="pl2-quote" '
    + 'aria-label="每日一言（点击换一句）">'
    + "<b id=\"pl2-quote-text\"></b>"
    + "<span>— 观澜阁 · 每日一言 —</span>"
    + '<img src="' + A + 'seal-guanlan.webp" alt="" aria-hidden="true"></button>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  const $ = (id) => panel.querySelector("#" + id);
  panel.querySelector(".pl2-back").addEventListener("click",
    () => switchTab("more"));

  let story = SAMPLE, ctx = null, profileKey = "__init__", facet = 0;
  function renderPill() {
    const [t, s] = story.pill[facet % story.pill.length];
    $("pl2-pill-title").textContent = t;
    $("pl2-pill-sub").textContent = s;
  }
  $("pl2-pill").addEventListener("click", () => {
    facet = (facet + 1) % story.pill.length;
    renderPill();
  });

  const rulesBtn = panel.querySelector(".pl2-rules-btn");
  rulesBtn.addEventListener("click", () => {
    const box = $("pl2-rules");
    box.hidden = !box.hidden;
    rulesBtn.setAttribute("aria-expanded", String(!box.hidden));
  });

  $("pl2-all").addEventListener("click", (e) => {
    const extra = $("pl2-extra");
    extra.hidden = !extra.hidden;
    e.currentTarget.textContent = extra.hidden ? "全部 ›" : "收起 ‹";
    e.currentTarget.setAttribute("aria-expanded", String(!extra.hidden));
  });
  $("pl2-more").addEventListener("click", (e) => {
    const extra = $("pl2-more-cards");
    extra.hidden = !extra.hidden;
    e.currentTarget.textContent = extra.hidden ? "更多 ›" : "收起 ‹";
    e.currentTarget.setAttribute("aria-expanded", String(!extra.hidden));
  });

  /* story cards (delegated: re-rendered per profile) */
  panel.addEventListener("click", (e) => {
    const el = e.target.closest(".pl2-card");
    if (!el) return;
    const all = story.stories.concat(story.moreStories);
    const s = all[Number(el.dataset.story)];
    if (!s) return;
    panel.querySelectorAll(".pl2-card").forEach((c) => {
      const on = c === el;
      c.classList.toggle("on", on);
      c.setAttribute("aria-pressed", String(on));
    });
    const detail = $("pl2-detail");
    detail.innerHTML = "<b>" + esc(s[1]) + "</b>　" + esc(s[4]);
    detail.hidden = false;
  });

  /* daily quote: seeded by date + profile, click cycles */
  let quote = 0;
  $("pl2-quote").addEventListener("click", () => {
    quote = (quote + 1) % QUOTES.length;
    $("pl2-quote-text").textContent = QUOTES[quote];
  });

  $("pl2-cta").addEventListener("click", () => {
    switchTab("mine");
    if (typeof editProfile === "function") setTimeout(editProfile, 60);
  });
  panel.querySelector(".pl2-ai").addEventListener("click", () => {
    if (!window.openDepth) return;
    if (ctx) {
      window.openDepth("请把下面这个前世今生娱乐故事扩写成一篇短故事，并聊聊它照见的今生课题。"
        + "先声明：这是按我的档案种子生成的虚构娱乐故事，没有命理依据。"
        + "故事梗概：前世是" + story.era + "、" + story.place + "的" + story.role
        + "，性情" + story.trait + "；今生课题是" + story.pill[1][1]
        + "。我的日主" + ctx.core.dayPillar.gan + TG_WX[ctx.core.dayPillar.gan]
        + "，喜" + ctx.xy.xiShen + "用" + ctx.xy.yongShen + "。");
    } else {
      window.openDepth("请从传统文化角度，聊聊前世今生这类民俗娱乐故事的由来与看点。"
        + "注意：我还没有填写生辰档案，页面为示例故事，请先说明填写档案后能生成什么。");
    }
  });

  function refresh() {
    let key = "none";
    try {
      const p = typeof loadProfile === "function" ? loadProfile() : null;
      key = p ? JSON.stringify([p.name, p.year, p.month, p.day, p.clock,
        p.minute, p.gender, p.unknown, p.useTrueSolar, p.lng]) : "none";
    } catch (e) { key = "none"; }
    if (key === profileKey) return;
    profileKey = key;
    ctx = chartOf();
    story = ctx ? storyOf(ctx) : SAMPLE;
    facet = 0;
    renderPill();
    const badge = $("pl2-badge");
    badge.textContent = story.real ? "娱乐故事" : "示例故事";
    badge.classList.toggle("pl2-real", story.real);
    panel.setAttribute("aria-label",
      story.real ? "前世今生（按当前档案生成的娱乐故事）" : "前世今生（示例故事）");
    $("pl2-timeline-main").innerHTML = story.timeline.map(entry).join("");
    $("pl2-extra").innerHTML = story.extra.map(entry).join("");
    $("pl2-cards").innerHTML = story.stories
      .map((s, i) => card(s, i, story.real)).join("");
    $("pl2-more-cards").innerHTML = story.moreStories
      .map((s, i) => card(s, i + story.stories.length, story.real)).join("");
    $("pl2-detail").hidden = true;
    $("pl2-note").textContent = story.note;
    $("pl2-cta").hidden = story.real;
    const d = new Date();
    quote = hash(d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()
      + "|" + (story.seed || "guest")) % QUOTES.length;
    $("pl2-quote-text").textContent = QUOTES[quote];
  }
  new MutationObserver(() => {
    if (panel.classList.contains("active")) refresh();
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  refresh();

  /* ---- explore page 前世今生 entry opens this panel ---- */
  window.openPastlife2 = () => { refresh(); switchTab("pastlife"); };
  const isEntry = (target) => {
    const el = target.closest?.("#directory .previews article");
    if (!el) return false;
    const alt = el.querySelector("img")?.alt;
    return alt === "前世今生" || alt === "Past lives";
  };
  document.addEventListener("click", (e) => {
    if (isEntry(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      window.openPastlife2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isEntry(e.target) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      window.openPastlife2();
    }
  }, true);
})();
