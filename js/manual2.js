/* BaZi Life Manual （八字人生说明书） assembled from approved mockup
   (说明书 A): decoration cropped from the mockup into assets/manual2/,
   layout follows the mockup, five-tab dock and AI banner are the existing
   site ones. Real logic: with a saved profile the cover shows that
   profile's actual four pillars （纳音/日主/强弱/喜用神 from buildChartCore
   + computeXiYong2) and the 事业/财运/感情/健康 chapters are generated
   from its ten-god counts, five-element energy, spouse palace, 桃花 and
   current 大运/流年. Without a profile it falls back to the labelled
   示例 sample below with a fill-in entry. Chapter rows expand/collapse;
   全部展开 toggles all four; the explore page card opens this panel. */
(() => {
  if (document.getElementById("panel-manual")) return;
  const A = "assets/manual2/";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hash = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  /* current profile -> chart (same engines as kline2/bazi page) */
  function chartOf() {
    try {
      const p = typeof loadProfile === "function" ? loadProfile() : null;
      if (!p || !p.year || !p.month || !p.day
        || typeof buildChartCore !== "function") return null;
      const clock = p.unknown ? 12 : (p.clock ?? 12);
      const minute = p.unknown ? 0 : (p.minute ?? 0);
      const core = buildChartCore({
        year: p.year, month: p.month, day: p.day, clock, minute,
        gender: p.gender || "male", useTrueSolar: !!p.useTrueSolar, longitude: p.lng,
      });
      const pillars = p.unknown ? core.pillars.slice(0, 3) : core.pillars;
      let xy = core.xy;
      if (p.unknown && typeof computeXiYong2 === "function") {
        /* 时辰不详：只按年月日三柱算能量与喜用，不拿正午时柱冒充 */
        const energy = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
        pillars.forEach((q) => {
          energy[TG_WX[q.gan]] += 100;
          const cg = DZ_CG[q.zhi] || [];
          const w = cg.length === 1 ? [100] : cg.length === 2 ? [70, 30] : [60, 30, 10];
          cg.forEach((g, i) => { energy[TG_WX[g]] += w[i] || 0; });
        });
        core.energy = energy;
        xy = computeXiYong2(energy, core.dayPillar, core.monthPillar.zhi, pillars);
      }
      return { p, core, pillars, xy };
    } catch (e) { return null; }
  }

  const NAYIN = ["海中金", "炉中火", "大林木", "路旁土", "剑锋金", "山头火",
    "涧下水", "城头土", "白蜡金", "杨柳木", "泉中水", "屋上土", "霹雳火",
    "松柏木", "长流水", "沙中金", "山下火", "平地木", "壁上土", "金箔金",
    "覆灯火", "天河水", "大驿土", "钗钏金", "桑柘木", "大溪水", "沙中土",
    "天上火", "石榴木", "大海水"];
  const nayinOf = (gz) => {
    for (let i = 0; i < 60; i++)
      if (TIAN_GAN[i % 10] === gz.gan && DI_ZHI[i % 12] === gz.zhi)
        return NAYIN[i >> 1];
    return "";
  };
  const WX_JOB = {
    木: "文化、教育、出版、园林绿化等需要耐心与审美的领域",
    火: "传媒、演艺、餐饮、能源等需要表达与热度的领域",
    土: "房产、建筑、农业、仓储等需要稳重与信用的领域",
    金: "金融、机械、法律、精密制造等需要条理与决断的领域",
    水: "贸易、物流、咨询、旅游等需要流动与变通的领域",
  };
  const WX_BODY = {
    木: "肝胆与筋骨伸展", 火: "心血管、睡眠与情绪", 土: "脾胃与消化",
    金: "肺、呼吸道与皮肤", 水: "肾、泌尿与畏寒怕冷",
  };
  const WX_COLOR = { 金: "白色、金色", 木: "青绿、嫩绿", 水: "黑色、深蓝", 火: "红色、紫色", 土: "黄色、棕色" };
  const WX_DIR = { 金: "正西", 木: "正东", 水: "正北", 火: "正南", 土: "西南" };
  const DAY_TRAIT = {
    甲: "如参天大树，目标感强、好担当，怕被束缚",
    乙: "如藤萝花草，柔韧细腻、擅借势，怕硬碰硬",
    丙: "如太阳当空，热情外放、感染力强，怕被冷落",
    丁: "如灯烛之火，内秀专注、重感受，怕被忽视",
    戊: "如高山厚土，稳重守信、能扛事，怕变动无常",
    己: "如田园之土，包容务实、善经营，怕被催促",
    庚: "如刀剑之金，果决义气、执行力强，怕拖泥带水",
    辛: "如珠玉之金，精致敏锐、重体面，怕被粗糙对待",
    壬: "如江河之水，格局开阔、点子多，怕被定型",
    癸: "如雨露之水，心思细腻、善体察，怕被误解",
  };
  const GROUP = {
    正官: "官杀", 七杀: "官杀", 正印: "印星", 偏印: "印星",
    食神: "食伤", 伤官: "食伤", 正财: "财星", 偏财: "财星",
    比肩: "比劫", 劫财: "比劫",
  };
  const GROUP_TIP = {
    官杀: "重规则与名分，适合在体制、平台与明确的晋升通道里发力",
    印星: "重学习与贵人，靠学历、证书、师承与口碑积累身价",
    食伤: "重表达与才华，靠作品、内容与手艺把想法变成收入",
    财星: "重经营与结果，靠业务、资源整合与现金流意识立身",
    比劫: "重伙伴与自主，适合合伙、团队作战或自立门户",
  };

  function tenGodCounts(ctx) {
    const dayGan = ctx.core.dayPillar.gan;
    const counts = {};
    const add = (gan, w) => {
      const god = typeof getShiShen === "function" ? getShiShen(dayGan, gan) : "";
      if (god) counts[god] = (counts[god] || 0) + w;
    };
    ctx.pillars.forEach((q, i) => {
      if (i !== 2) add(q.gan, 1);
      (DZ_CG[q.zhi] || []).forEach((g, j) => add(g, j === 0 ? 1 : 0.5));
    });
    return counts;
  }
  const groupCounts = (counts) => {
    const g = { 官杀: 0, 印星: 0, 食伤: 0, 财星: 0, 比劫: 0 };
    Object.entries(counts).forEach(([god, n]) => { g[GROUP[god]] += n; });
    return g;
  };

  function realChapters(ctx) {
    const { p, core, pillars, xy } = ctx;
    const dayGan = core.dayPillar.gan, dayWx = TG_WX[dayGan];
    const counts = tenGodCounts(ctx), groups = groupCounts(counts);
    const dominant = Object.entries(groups).sort((a, b) => b[1] - a[1])[0];
    const monthGod = typeof getShiShen === "function"
      ? getShiShen(dayGan, core.monthPillar.gan) : "";
    const energy = core.energy || {};
    const totalE = Object.values(energy).reduce((a, b) => a + b, 0) || 1;
    const pct = (wx) => Math.round((energy[wx] || 0) / totalE * 100);
    const sortedWx = ["金", "木", "水", "火", "土"]
      .sort((a, b) => (energy[b] || 0) - (energy[a] || 0));
    const weakWx = sortedWx.filter((wx) => pct(wx) <= 8);
    const strong = /强/.test(xy.strengthName);
    const nowYear = new Date().getFullYear();

    let luckLine = "";
    try {
      if (p.gender && typeof calculateDaYun === "function") {
        const info = calculateDaYun(core.yearPillar, core.monthPillar, p.gender,
          p.year, p.month, p.day, {
            basePillars: pillars, dayPillar: core.dayPillar, xy,
            clock: p.unknown ? 12 : (p.clock ?? 12),
            minute: p.unknown ? 0 : (p.minute ?? 0), throughYear: nowYear + 9,
          });
        const cur = info.dayuns.find((d) => nowYear >= d.startYear && nowYear <= d.endYear);
        const lp = typeof getYearPillar === "function" ? getYearPillar(nowYear) : null;
        const lpGod = lp && typeof getShiShen === "function"
          ? getShiShen(dayGan, lp.gan) : "";
        if (cur) luckLine = "当前行" + cur.gan + cur.zhi + "大运（"
          + cur.startYear + "–" + cur.endYear + "，约" + cur.startAge + "–"
          + cur.endAge + "岁）";
        if (lp) luckLine += (luckLine ? "；" : "") + nowYear + "年流年"
          + lp.gan + lp.zhi + (lpGod ? "，天干为你的" + lpGod : "");
        if (luckLine) luckLine += "。大运定十年节奏，流年定当年发力点，"
          + "逢喜用" + xy.xiShen + xy.yongShen + "旺的年份宜主动争取，"
          + "逢忌" + xy.jiShen + "旺的年份宜守成复盘。";
      }
    } catch (e) { luckLine = ""; }

    const cai = (counts["正财"] || 0) + (counts["偏财"] || 0);
    const spouseGod = p.gender === "female" ? "正官" : "正财";
    const spouseN = counts[spouseGod] || 0;
    const dayZhi = core.dayPillar.zhi;
    const spouseMain = (DZ_CG[dayZhi] || [])[0];
    const spousePalaceGod = spouseMain && typeof getShiShen === "function"
      ? getShiShen(dayGan, spouseMain) : "";
    const taoHua = typeof TAO_HUA !== "undefined"
      ? (TAO_HUA[dayZhi] || TAO_HUA[core.yearPillar.zhi]) : "";
    const taoAnimal = taoHua ? SHENG_XIAO[DI_ZHI.indexOf(taoHua)] : "";
    const clash = pillars.some((q, i) => i !== 2
      && typeof LIU_CHONG !== "undefined" && LIU_CHONG[dayZhi] === q.zhi);
    const harmony = pillars.some((q, i) => i !== 2
      && typeof LIU_HE !== "undefined" && LIU_HE[dayZhi] === q.zhi);

    return [
      {
        icon: "ico-career.webp", name: "事业", en: "CAREER", water: "事",
        desc: "性格特质 · 适合方向 · 流年运势", pages: "P.03-08",
        body: [
          "性格特质：日主" + dayGan + dayWx + "（" + xy.strengthName + "），"
            + DAY_TRAIT[dayGan] + "。命局中" + dominant[0] + "最旺（约"
            + dominant[1] + "分），" + GROUP_TIP[dominant[0]] + "。",
          "适合方向：月柱" + core.monthPillar.gan + core.monthPillar.zhi
            + (monthGod ? "，月干为" + monthGod + "，" : "，")
            + "喜用神为" + xy.xiShen + "、" + xy.yongShen + "，优先考虑"
            + WX_JOB[xy.yongShen] + "；忌神" + xy.jiShen + "过旺的环境与节奏"
            + "容易内耗，能避则避。",
          luckLine ? "大运流年：" + luckLine
            : "大运流年：填写性别与完整生辰后，这里会按你的大运与当年流年给出节奏建议。",
        ],
      },
      {
        icon: "ico-wealth.webp", name: "财运", en: "WEALTH", water: "财",
        desc: "正财偏财 · 收入结构 · 储蓄建议", pages: "P.09-14",
        body: [
          "正财偏财：命局财星约" + cai + "分（正财" + (counts["正财"] || 0)
            + "、偏财" + (counts["偏财"] || 0) + "），"
            + (cai >= 2.5 ? "财星不弱，机会面宽，但要防贪多嚼不烂"
              : cai >= 1 ? "财星适中，收入以技能与职位为主，副业添花"
                : "财星偏弱，不宜重仓投机，先把主业现金流做稳")
            + "；日主" + xy.strengthName + "，"
            + (strong ? "身强能担财，敢于争取大单与晋升"
              : "身弱担财吃力，合作分工、借平台之力更合命局") + "。",
          "收入结构：比劫约" + groups["比劫"] + "分、食伤约" + groups["食伤"]
            + "分——" + (groups["食伤"] >= groups["比劫"]
              ? "适合靠作品与专业输出变现，把一门手艺做到可复购"
              : "适合靠伙伴与渠道变现，但合伙账目务必先说清再合作") + "。",
          "储蓄建议：喜用" + xy.yongShen + "，日常开运色可参考"
            + WX_COLOR[xy.yongShen] + "、方位" + WX_DIR[xy.yongShen]
            + "；先留六个月应急金再谈投资，忌神" + xy.jiShen
            + "旺的年份控制大额支出与担保。",
        ],
      },
      {
        icon: "ico-love.webp", name: "感情", en: "LOVE", water: "缘",
        desc: "桃花格局 · 伴侣缘分 · 关系建议", pages: "P.15-20",
        body: [
          "桃花格局：" + (taoHua
            ? "以日支" + dayZhi + "查桃花在" + taoHua + "（属" + taoAnimal
              + "），缘分多在社交与工作场景里出现，主动表达更易成局"
            : "桃花信息不足，缘分重在日常相处中慢慢确认")
            + (harmony ? "；日支与命局他支相合，关系里容易互相迁就"
              : clash ? "；日支与命局他支相冲，关系里忌硬碰硬，留一点空间反而长久"
                : "") + "。",
          "伴侣缘分：配偶宫为日支" + dayZhi + "（" + DZ_WX[dayZhi] + "）"
            + (spousePalaceGod ? "，藏干主气为你的" + spousePalaceGod : "")
            + "；配偶星" + spouseGod + "约" + spouseN + "分，"
            + (spouseN >= 1.5 ? "缘分信号明显，遇到合适的人宜认真推进"
              : spouseN > 0 ? "缘分不算张扬，细水长流型关系更合你"
                : "配偶星不显，感情宜顺其自然，先把自己过好") + "。",
          "关系建议：日主" + dayGan + dayWx + DAY_TRAIT[dayGan].split("，")[1]
            + "——把需求说出口，别用沉默试探；喜用" + xy.xiShen + xy.yongShen
            + "旺的年份，适合定大事、见家长或推进关系。",
        ],
      },
      {
        icon: "ico-health.webp", name: "健康", en: "HEALTH", water: "健",
        desc: "五行调候 · 体质倾向 · 生活建议", pages: "P.21-26",
        body: [
          "五行分布：" + sortedWx.map((wx) => wx + " " + pct(wx) + "%").join("、")
            + "（按四柱干支能量估算" + (p.unknown ? "，时辰不详按三柱" : "") + "）。",
          "体质倾向：" + (weakWx.length
            ? weakWx.join("、") + "偏弱，民俗上对应留意"
              + weakWx.map((wx) => WX_BODY[wx]).join("；")
            : "五行分布相对均衡，无明显偏弱项")
            + "；" + sortedWx[0] + "最旺（" + pct(sortedWx[0])
            + "%），过旺之气宜疏泄——多运动、多出汗、规律作息。",
          "生活建议：喜用" + xy.xiShen + "、" + xy.yongShen
            + "，日常可多亲近" + WX_COLOR[xy.yongShen] + "的衣物与"
            + WX_DIR[xy.yongShen] + "方位的活动空间；少熬夜、饮食有节。"
            + "本章仅为民俗参考，不替代医疗建议，身体不适请及时就医。",
        ],
      },
    ];
  }

  /* ---- sample fallback: only when no profile （示例） ---- */
  const SAMPLE_CHAPTERS = [
    {
      icon: "ico-career.webp", name: "事业", en: "CAREER", water: "事",
      desc: "性格特质 · 适合方向 · 流年运势", pages: "P.03-08",
      body: [
        "性格特质：示例——日主乙木身弱，行事柔韧细腻，擅长借势与协作，不宜单打独斗硬碰硬。",
        "适合方向：示例——文化、教育、策划等需要耐心与审美的领域，木火通明时更易出成绩。",
        "流年运势：示例——近三年宜积累作品与口碑，逢火土旺年再主动争取晋升与曝光。",
      ],
    },
    {
      icon: "ico-wealth.webp", name: "财运", en: "WEALTH", water: "财",
      desc: "正财偏财 · 收入结构 · 储蓄建议", pages: "P.09-14",
      body: [
        "正财偏财：示例——正财稳、偏财弱，收入以技能与职位为主，不宜重仓投机。",
        "收入结构：示例——主业打底、副业添花，两条腿走路比押注单一来源更合命局。",
        "储蓄建议：示例——先留六个月应急金，再谈投资；土旺之年注意大额支出。",
      ],
    },
    {
      icon: "ico-love.webp", name: "感情", en: "LOVE", water: "缘",
      desc: "桃花格局 · 伴侣缘分 · 关系建议", pages: "P.15-20",
      body: [
        "桃花格局：示例——桃花在卯，缘分多来自朋友圈与工作场景，主动表达更易成局。",
        "伴侣缘分：示例——适合温和包容、能给情绪回应的伴侣，忌强势控制型关系。",
        "关系建议：示例——把需求说出口，别用沉默试探；水木相生之年宜定大事。",
      ],
    },
    {
      icon: "ico-health.webp", name: "健康", en: "HEALTH", water: "健",
      desc: "五行调候 · 体质倾向 · 生活建议", pages: "P.21-26",
      body: [
        "五行调候：示例——命局水木偏旺，宜多晒太阳、多运动，以火土暖局。",
        "体质倾向：示例——留意脾胃与睡眠，湿气重时易疲乏，饮食宜温不宜凉。",
        "生活建议：示例——规律作息、少熬夜；本章仅为民俗参考，不替代医疗建议。",
      ],
    },
  ];
  const SAMPLE_PILLARS = [
    ["年柱", "YEAR", "甲辰", "覆灯火"],
    ["月柱", "MONTH", "己卯", "城头土"],
    ["日柱", "DAY", "乙亥", "山头火"],
    ["时柱", "HOUR", "丙子", "涧下水"],
  ];

  const chapterHtml = (c, i, real) =>
    '<article class="mn2-ch" data-mn2-ch="' + i + '">'
    + '<span class="mn2-water" aria-hidden="true">' + c.water + "</span>"
    + '<button type="button" class="mn2-ch-head-btn" aria-expanded="false" '
    + 'aria-controls="mn2-body-' + i + '" aria-label="' + c.name + "章（"
    + (real ? "按当前档案生成" : "示例内容") + '，点击展开）">'
    + '<img src="' + A + c.icon + '" alt="" width="119" height="119">'
    + '<span class="mn2-ch-txt"><b>' + c.name + "</b><small>" + c.en + "</small>"
    + "<span>" + c.desc + "</span></span>"
    + '<span class="mn2-ch-side"><em>' + c.pages
    + '<span class="mn2-chev" aria-hidden="true">›</span></em>'
    + '<span class="mn2-bar" aria-hidden="true"></span><small>'
    + (real ? "已生成" : "示例") + "</small></span>"
    + "</button>"
    + '<div class="mn2-ch-body" id="mn2-body-' + i + '" hidden>'
    + (real ? "" : "<p><b>【示例内容】</b>" + c.name
      + "章占位解读，填写生辰档案后替换为你的专属内容。</p>")
    + "<ul>" + c.body.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>"
    + "<small>* " + (real ? "按当前档案四柱生成 · 民俗参考，不构成任何建议"
      : "示例数据 · 仅供预览，不构成任何建议") + "</small>"
    + "</div></article>";

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-manual";
  panel.setAttribute("aria-label", "八字人生说明书");
  panel.innerHTML =
    '<header class="mn2-hero">'
    + '<img class="mn2-hero-art" src="' + A + 'hero.webp" alt="" width="543" height="595">'
    + '<div class="mn2-brand"><img src="' + A + 'logo.webp" alt="" width="110" height="110">'
    + "<div><small>GUANLAN PAVILION</small><b>观澜阁<i>观澜</i></b></div></div>"
    + '<img class="mn2-title" src="' + A + 'title.webp" alt="八字人生手册 BAZI LIFE MANUAL" width="450" height="296">'
    + '<p class="mn2-sub">洞悉命局 · 把握流年</p>'
    + '<div class="mn2-pillrow"><span class="mn2-pill"><b>●</b> 报告 A 卷　'
    + "<span>REPORT PAGE A</span></span>"
    + '<span class="mn2-sample" id="mn2-badge">示例数据</span></div>'
    + "</header>"

    + '<section class="mn2-cover" aria-label="报告封面" id="mn2-cover"></section>'

    + '<div class="mn2-ch-head"><h3>章节目录</h3><small>CHAPTERS</small><i></i>'
    + '<span id="mn2-ch-state">共 4 章 · 示例 <b>●</b></span>'
    + '<button type="button" id="mn2-all" aria-expanded="false">全部展开 ⌄</button></div>'
    + '<div id="mn2-chapters"></div>'

    + '<button type="button" class="mn2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="mn2-note" id="mn2-note"></p>'
    + '<button type="button" class="mn2-cta" id="mn2-cta" hidden>填写生辰档案，生成我的说明书 ›</button>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  const $ = (id) => panel.querySelector("#" + id);
  const allBtn = $("mn2-all");
  let ctx = null, profileKey = "__init__";
  const openSet = new Set();

  function coverHtml(c) {
    const now = new Date();
    const dateStr = now.getFullYear() + "."
      + String(now.getMonth() + 1).padStart(2, "0") + "."
      + String(now.getDate()).padStart(2, "0");
    let rows, no, who, foot;
    if (c) {
      const { p, core, xy } = c;
      const labels = [["年柱", "YEAR"], ["月柱", "MONTH"], ["日柱", "DAY"], ["时柱", "HOUR"]];
      rows = labels.map(([zh, en], i) => {
        if (p.unknown && i === 3) return [zh, en, "不详", "时柱未计"];
        const q = core.pillars[i];
        return [zh, en, q.gan + q.zhi, nayinOf(q)];
      });
      no = "GL-" + now.getFullYear() + "-A-"
        + String(hash(JSON.stringify([p.year, p.month, p.day, p.clock, p.gender])) % 10000)
          .padStart(4, "0");
      who = (p.name ? String(p.name).slice(0, 6) + " · " : "")
        + (p.gender === "female" ? "坤造" : p.gender === "male" ? "乾造" : "命局");
      const groups = groupCounts(tenGodCounts(c));
      const dominant = Object.entries(groups).sort((a, b) => b[1] - a[1])[0][0];
      foot = "<span><i>◎</i>日主 " + core.dayPillar.gan + TG_WX[core.dayPillar.gan]
        + " · " + xy.strengthName + "</span><span>命局倾向 " + dominant + "最旺</span>"
        + "<span><i>❀</i>喜用神 " + xy.xiShen + " " + xy.yongShen + "</span>";
    } else {
      rows = SAMPLE_PILLARS;
      no = "GL-2026-A-0428";
      who = "命局：坤造（示例）";
      foot = "<span><i>◎</i>日主 乙木 · 身弱</span><span>格局 清正 · 仁和</span>"
        + "<span><i>❀</i>喜用神 水 木</span>";
    }
    return '<div class="mn2-cover-main"><small>REPORT COVER</small>'
      + "<h2>报告封面</h2><span>Report Overview</span>"
      + '<div class="mn2-meta">'
      + "<div><small>报告编号</small><b>" + no + "</b></div>"
      + "<div><small>生成日期</small><b>" + dateStr + "</b></div>"
      + "<em>" + esc(who) + "</em></div>"
      + '<div class="mn2-pillars">'
      + rows.map(([zh, en, gz, ny]) =>
        '<div class="mn2-pillar"><small>' + zh + "<i>" + en + "</i></small>"
        + "<b>" + gz + "</b><span>" + ny + "</span></div>").join("")
      + "</div>"
      + '<div class="mn2-cover-foot">' + foot + "</div></div>"
      + '<div class="mn2-cover-side">'
      + '<button type="button" id="mn2-full" aria-label="查看完整报告（展开全部章节）"></button>'
      + "</div>";
  }

  function chapters() { return [...panel.querySelectorAll(".mn2-ch")]; }
  function setOpen(ch, open) {
    ch.classList.toggle("open", open);
    ch.querySelector(".mn2-ch-head-btn").setAttribute("aria-expanded", String(open));
    ch.querySelector(".mn2-ch-body").hidden = !open;
    const i = Number(ch.dataset.mn2Ch);
    if (open) openSet.add(i); else openSet.delete(i);
  }
  function syncAll() {
    const all = chapters().every((ch) => ch.classList.contains("open"));
    allBtn.setAttribute("aria-expanded", String(all));
    allBtn.textContent = all ? "全部收起 ⌃" : "全部展开 ⌄";
  }
  function toggleAll(force) {
    const open = force ?? !chapters().every((ch) => ch.classList.contains("open"));
    chapters().forEach((ch) => setOpen(ch, open));
    syncAll();
    return open;
  }
  allBtn.addEventListener("click", () => toggleAll());
  $("mn2-chapters").addEventListener("click", (e) => {
    const btn = e.target.closest(".mn2-ch-head-btn");
    if (!btn) return;
    const ch = btn.closest(".mn2-ch");
    setOpen(ch, !ch.classList.contains("open"));
    syncAll();
  });
  $("mn2-cover").addEventListener("click", (e) => {
    if (!e.target.closest("#mn2-full")) return;
    toggleAll(true);
    panel.querySelector(".mn2-ch-head").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("mn2-cta").addEventListener("click", () => {
    switchTab("mine");
    if (typeof editProfile === "function") setTimeout(editProfile, 60);
  });
  panel.querySelector(".mn2-ai").addEventListener("click", () => {
    if (!window.openDepth) return;
    if (ctx) {
      const gz = ctx.pillars.map((q) => q.gan + q.zhi).join(" ");
      window.openDepth("请从传统文化角度，解读我的八字人生说明书四章（事业、财运、感情、健康）。"
        + "我的四柱为 " + gz + (ctx.p.unknown ? "（时辰不详，三柱）" : "")
        + "，日主" + ctx.core.dayPillar.gan + TG_WX[ctx.core.dayPillar.gan]
        + "，" + ctx.xy.strengthName + "，喜" + ctx.xy.xiShen + "用" + ctx.xy.yongShen
        + "，忌" + ctx.xy.jiShen + "。请结合大运流年给出可执行的节奏建议，"
        + "健康部分只谈生活习惯，不作医疗判断。");
    } else {
      window.openDepth("请从传统文化角度，解读八字人生说明书的事业、财运、感情、健康四章。"
        + "注意：我还没有填写生辰档案，页面为示例数据，请先说明需要补充的内容。");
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
    const real = !!ctx;
    const badge = $("mn2-badge");
    badge.textContent = real ? "档案生成" : "示例数据";
    badge.classList.toggle("mn2-real", real);
    panel.setAttribute("aria-label",
      real ? "八字人生说明书（按当前档案生成）" : "八字人生说明书（示例数据）");
    $("mn2-cover").innerHTML = coverHtml(ctx);
    $("mn2-cover").setAttribute("aria-label", real ? "报告封面（当前档案四柱）" : "报告封面（示例）");
    const list = real ? realChapters(ctx) : SAMPLE_CHAPTERS;
    $("mn2-chapters").innerHTML = list.map((c, i) => chapterHtml(c, i, real)).join("");
    chapters().forEach((ch) => {
      if (openSet.has(Number(ch.dataset.mn2Ch))) setOpen(ch, true);
    });
    syncAll();
    $("mn2-ch-state").innerHTML = real
      ? "共 4 章 · 已生成 <b>●</b>" : "共 4 章 · 示例 <b>●</b>";
    $("mn2-note").textContent = real
      ? "* 已按当前档案" + (ctx.p.unknown ? "年月日三柱（时辰不详）" : "四柱")
        + "生成：日主" + ctx.core.dayPillar.gan + TG_WX[ctx.core.dayPillar.gan]
        + " · " + ctx.xy.strengthName + " · 喜" + ctx.xy.xiShen + "用"
        + ctx.xy.yongShen + "；切换档案后自动重算。民俗参考，不构成建议"
      : "* 示例数据 · 填写生辰档案后，封面四柱与四章内容将按你的命盘生成";
    $("mn2-cta").hidden = real;
  }
  new MutationObserver(() => {
    if (panel.classList.contains("active")) refresh();
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  refresh();

  /* ---- explore page 八字人生说明书 entry opens this panel ---- */
  window.openManual2 = () => { refresh(); switchTab("manual"); };
  const isEntry = (e) => {
    const el = e.target.closest?.("#directory .previews article");
    if (!el) return false;
    const alt = el.querySelector("img")?.alt;
    return alt === "八字人生说明书" || alt === "Life guide";
  };
  document.addEventListener("click", (e) => {
    if (isEntry(e)) {
      e.preventDefault();
      e.stopPropagation();
      window.openManual2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isEntry(e) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      window.openManual2();
    }
  }, true);
})();
