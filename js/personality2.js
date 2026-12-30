/* Eastern personality test （十干性格测评） assembled from approved mockup
   (personality C): decoration cropped from the mockup into
   assets/personality2/, layout follows the mockup, five-tab dock and AI
   banner are the existing site ones. The question bank: 20 scenario + 20 intuition
   questions (40 total), each option scores one of the ten stems
   (option coverage is balanced: 16 options per stem); the result card shows
   the leading stem, five-element shares and top-3 ranking from those
   answers. The explore page 东方人格测试 card opens this panel. */
(() => {
  if (document.getElementById("panel-personality")) return;
  const A = "assets/personality2/";

  /* ---- ten stems （天干）: trait copy is placeholder sample text ---- */
  const STEMS = [
    { ch: "甲", py: "JIA", img: "stem-jia.webp", wx: "木", title: "参天之木",
      kw: ["进取", "担当", "向上生长"],
      inner: "如参天大树，目标感强、越挫越直。你的驱动力来自「要长成什么样」，认定的方向很少半途改道。",
      social: "在关系里是靠得住的主干：愿意扛事、给方向，但有时显得强势，需要给身边人留出舒展的空间。",
      growth: "课题是柔韧：学会弯而不折，把「必须赢」换成「长久地长」，根扎得深，枝才伸得远。" },
    { ch: "乙", py: "YI", img: "stem-yi.webp", wx: "木", title: "藤萝之木",
      kw: ["柔韧", "敏锐", "借势而生"],
      inner: "如藤萝花草，感知细腻、适应力强。你不硬碰硬，而是顺势缠绕、悄悄抵达想去的地方。",
      social: "人际里温和体贴、很会共情，是让人放松的存在；但也要留意别把自己的需求藏得太深。",
      growth: "课题是立主干：为自己定一个不依附他人的方向，柔韧加上定力，就是最难被折断的组合。" },
    { ch: "丙", py: "BING", img: "stem-bing.webp", wx: "火", title: "太阳之火",
      kw: ["热情", "坦荡", "感染力"],
      inner: "如正午太阳，能量外放、喜怒分明。你喜欢把事情摊在阳光下，行动快、感染力强。",
      social: "在人群中自带光源，朋友多、气氛担当；直来直去的表达偶尔会灼伤人，收一点锋芒更受欢迎。",
      growth: "课题是恒久：把爆发力变成持续的光照，学会在无人喝彩时也稳定发光。" },
    { ch: "丁", py: "DING", img: "stem-ding.webp", wx: "火", title: "灯烛之火",
      kw: ["专注", "细腻", "内在光亮"],
      inner: "如灯烛星火，不喧哗却照得深。你专注、敏锐，喜欢在安静里把一件事做到极致。",
      social: "关系里重质不重量，对在乎的人极尽体贴；情绪内收，偶尔需要主动说出自己的感受。",
      growth: "课题是添油：别只燃烧自己，学会求助与休息，让这盏灯照得更久、更远。" },
    { ch: "戊", py: "WU", img: "stem-wu.webp", wx: "土", title: "高山之土",
      kw: ["稳重", "可靠", "包容"],
      inner: "如高山厚土，沉稳有定力。你做事讲根基、重承诺，风浪里是最先稳住的那一个。",
      social: "是朋友眼中的靠山，包容大度、不计较；但也容易把情绪压在山底，久了需要出口。",
      growth: "课题是松动：允许计划被打乱、允许自己示弱，山也可以有云雾缭绕的柔软时刻。" },
    { ch: "己", py: "JI", img: "stem-ji.webp", wx: "土", title: "田园之土",
      kw: ["滋养", "务实", "细水长流"],
      inner: "如田园沃土，温润务实。你擅长把想法一点点耕种成现实，耐心是你的超能力。",
      social: "在关系里滋养型：照顾人、记细节、润物无声；要小心别把所有人的需求都排在自己前面。",
      growth: "课题是留一块地给自己：滋养他人之前，先确认自己的土壤也得到了灌溉。" },
    { ch: "庚", py: "GENG", img: "stem-geng.webp", wx: "金", title: "刀剑之金",
      kw: ["果断", "仗义", "锋芒"],
      inner: "如刀剑斧钺，果断利落、是非分明。你讨厌拖泥带水，认定的事出手快、执行力强。",
      social: "朋友有难第一个到，仗义直接；说话太直偶尔伤人，锋刃之外包一层鞘会更得人心。",
      growth: "课题是收锋：真正的强者知道何时出鞘、何时归鞘，刚柔并济才是大器。" },
    { ch: "辛", py: "XIN", img: "stem-xin.webp", wx: "金", title: "珠玉之金",
      kw: ["精致", "敏锐", "品味"],
      inner: "如珠玉首饰，精致敏锐、重质感。你对美和细节有天然的挑剔，宁缺毋滥。",
      social: "在关系里讲究分寸与体面，欣赏你的人很懂你；别让高标准变成与人保持距离的理由。",
      growth: "课题是接纳不完美：玉有瑕才温润，允许自己和生活都有毛边，反而更动人。" },
    { ch: "壬", py: "REN", img: "stem-ren.webp", wx: "水", title: "江河之水",
      kw: ["奔放", "智慧", "不拘一格"],
      inner: "如江河奔流，思维活跃、格局开阔。你点子多、变化快，天生不喜欢被框住。",
      social: "交友广、聊得来，是打开局面的人；热度来得快去得也快，重要关系需要刻意维护。",
      growth: "课题是筑堤：给奔流的能量一个河道，专注一处深挖，江河才能汇成海。" },
    { ch: "癸", py: "GUI", img: "stem-gui.webp", wx: "水", title: "雨露之水",
      kw: ["灵秀", "内敛", "洞察"],
      inner: "如雨露甘霖，灵秀内敛、洞察力强。你想得多、说得少，心里自有一片湖。",
      social: "在关系里安静体贴、善解人意，是很好的倾听者；别总做解语花，也让别人走进你的世界。",
      growth: "课题是显形：把内在的灵感说出来、做出来，雨露汇聚之处，自会生出溪流。" },
  ];
  const WX_ORDER = ["木", "火", "土", "金", "水"];
  const WX_COLOR = { 木: "#7a9a5b", 火: "#c96a4a", 土: "#b8934a", 金: "#9a8a6a", 水: "#5f7a9a" };

  /* ---- question bank (40): [tag, question, [[text, stemIndex] x4]] ---- */
  const QUESTIONS = [
    ["情境题", "团队项目卡住了，deadline 就在明天，你会先做什么？", [
      ["站出来定方向，带大家往前冲", 0], ["先安抚情绪，把分工理顺", 5],
      ["快速砍掉次要部分，只保核心", 6], ["连夜想出一个新方案破局", 8]]],
    ["情境题", "朋友向你倾诉烦恼，你更像哪一种陪伴？", [
      ["给明确建议，帮他拿主意", 0], ["安静听完，陪他慢慢理", 9],
      ["带他出去吃顿好的，换换心情", 2], ["帮他分析利弊，列出选项", 7]]],
    ["情境题", "突然多出一个完全自由的周末，你会？", [
      ["去爬山或运动，把能量用掉", 0], ["宅家做手工、看书、侍弄花草", 1],
      ["约朋友聚会，热热闹闹", 2], ["一个人去陌生的地方走走", 8]]],
    ["情境题", "工作中被当众质疑，你的第一反应是？", [
      ["当场把逻辑讲清楚，不退让", 6], ["先稳住场面，事后复盘", 4],
      ["笑笑化解，回去默默补强", 3], ["反问回去，把问题抛给对方", 8]]],
    ["情境题", "要选一份长期投入的事业，你最看重？", [
      ["成长空间，能不断向上", 0], ["稳定可靠，细水长流", 4],
      ["自由度，不被框住", 8], ["质感与品味，做精品", 7]]],
    ["情境题", "家里要添置一件大件，你的风格是？", [
      ["做足功课，选最耐用的", 4], ["看颜值和质感，宁缺毋滥", 7],
      ["实用优先，性价比拉满", 5], ["喜欢就买，享受当下", 2]]],
    ["情境题", "和恋人吵架了，你通常怎么处理？", [
      ["把话说开，当天解决", 2], ["先冷静，给彼此空间", 9],
      ["主动示好，做点好吃的", 5], ["讲道理，分清对错", 6]]],
    ["情境题", "面对一个全新的领域，你的学习方式是？", [
      ["先搭框架，再填细节", 0], ["边做边学，试错中前进", 8],
      ["找老师系统学，打好基础", 4], ["挑最感兴趣的点深挖", 3]]],
    ["情境题", "朋友聚会里，你最常扮演的角色是？", [
      ["组织者，定时间地点", 0], ["气氛担当，笑声来源", 2],
      ["倾听者，谁都能聊两句", 1], ["幕后功臣，默默安排好一切", 5]]],
    ["情境题", "计划被突发状况打乱，你会？", [
      ["立刻调整，顺势而为", 1], ["有点烦躁，但很快重排计划", 6],
      ["先稳住，按原节奏能做多少做多少", 4], ["干脆换个玩法，说不定更好", 8]]],
    ["直觉题", "凭直觉选一个你最想久待的地方：", [
      ["山顶，看云海日出", 4], ["湖边小屋，听雨读书", 9],
      ["热闹的市集，烟火气十足", 2], ["竹林深处，清风徐来", 1]]],
    ["直觉题", "如果是一种植物，你觉得自己更像？", [
      ["参天大树", 0], ["向日葵", 2], ["兰花", 7], ["青苔", 5]]],
    ["直觉题", "选一种你最喜欢的天气：", [
      ["晴空万里", 2], ["细雨绵绵", 9], ["秋高气爽", 6], ["春风拂面", 1]]],
    ["直觉题", "朋友常用哪个词形容你？", [
      ["靠谱", 4], ["有趣", 8], ["温柔", 1], ["利落", 6]]],
    ["直觉题", "你更向往哪种人生状态？", [
      ["不断突破，站上高处", 0], ["岁月静好，家人安康", 5],
      ["自由自在，浪迹天涯", 8], ["精致讲究，活成作品", 7]]],
    ["直觉题", "深夜睡不着时，你脑子里多半在想？", [
      ["明天的计划和目标", 0], ["白天没说出口的话", 3],
      ["天马行空的奇思妙想", 8], ["家人的事、生活的账", 5]]],
    ["直觉题", "选一件你最想拥有的器物：", [
      ["一把好剑", 6], ["一盏明灯", 3], ["一块美玉", 7], ["一艘小船", 9]]],
    ["直觉题", "你觉得自己的能量更像？", [
      ["太阳，照亮周围", 2], ["大地，承载一切", 4],
      ["溪流，滋润无声", 9], ["春风，催发生机", 1]]],
    ["直觉题", "做决定时，你更依赖？", [
      ["直觉，第一感觉", 3], ["数据和逻辑", 7],
      ["经验，稳妥为先", 4], ["当下的心情", 2]]],
    ["直觉题", "凭直觉选一个字：", [
      ["进", 0], ["守", 4], ["变", 8], ["润", 5]]],
    ["情境题", "收到一笔意外之财，你第一件想做的事是？", [
      ["投入一个能长期增值的计划", 3], ["给家人添置实用的东西", 5],
      ["买一件心仪已久的精品", 7], ["存起来，心里先踏实", 4]]],
    ["情境题", "要带一个新人上手，你的教法更像？", [
      ["手把手陪练，细节都盯着", 3], ["给他空间自己摸索，关键处点拨", 1],
      ["立好规矩和标准，按流程走", 6], ["先讲清大方向，再让他发挥", 0]]],
    ["情境题", "旅行中行程被天气打乱，你会？", [
      ["找家小店坐下，慢慢等雨停", 9], ["立刻改去室内景点，不浪费一天", 6],
      ["干脆淋雨走走，别有一番滋味", 8], ["回酒店休息，把状态养好", 5]]],
    ["情境题", "朋友借钱迟迟不还，你更可能？", [
      ["找个时机温和提醒，不伤和气", 1], ["直接说清，亲兄弟明算账", 6],
      ["心里记着，下次不再借", 3], ["算了，就当帮他渡过难关", 5]]],
    ["情境题", "团队要选一个新方向，你最先考虑？", [
      ["哪个最有想象空间", 8], ["哪个最稳妥、风险最低", 4],
      ["哪个最能体现我们的品味", 7], ["哪个大家最愿意一起做", 1]]],
    ["情境题", "独处一整天，你最享受的状态是？", [
      ["专注做一件喜欢的事，做到忘我", 3], ["听雨看书，心里一片安静", 9],
      ["整理房间，把生活打理精致", 7], ["去田野或菜市场，沾点烟火气", 5]]],
    ["情境题", "被误解时，你的第一反应是？", [
      ["立刻解释清楚，不留疙瘩", 2], ["先忍住，找合适时机再说", 9],
      ["用行动证明，时间会说话", 4], ["有点委屈，但很快自我消化", 1]]],
    ["情境题", "要完成一个长期目标，你靠什么坚持？", [
      ["每天一小步，积少成多", 5], ["想着登顶那一刻的画面", 0],
      ["把它做成精品，不容将就", 7], ["保持好奇，边走边发现新乐趣", 8]]],
    ["情境题", "聚会冷场了，你会怎么做？", [
      ["抛个有趣的话题，把气氛带起来", 2], ["挨个关心大家最近怎么样", 1],
      ["提议玩个小游戏", 8], ["安静陪着，冷场也没关系", 9]]],
    ["情境题", "面对诱人的捷径，你的态度是？", [
      ["先想清楚代价，不贪快", 3], ["能走为什么不走，效率优先", 6],
      ["看是否违背自己的原则", 7], ["稳扎稳打的路更安心", 4]]],
    ["直觉题", "选一种你最想拥有的能力：", [
      ["一眼看穿人心", 9], ["过目不忘的专注", 3],
      ["点石成金的巧手", 7], ["呼风唤雨的气场", 2]]],
    ["直觉题", "如果是一件乐器，你更像？", [
      ["古琴，沉静悠远", 3], ["大鼓，气势磅礴", 2],
      ["竹笛，清亮灵动", 1], ["号角，催人奋进", 0]]],
    ["直觉题", "选一个你最喜欢的季节画面：", [
      ["霜降的清晨", 6], ["夏夜萤火虫", 3],
      ["秋收的田野", 5], ["冬雪压青松", 6]]],
    ["直觉题", "你希望别人记住你的哪一点？", [
      ["眼光独到", 7], ["内心强大", 6],
      ["温柔细腻", 9], ["永远有新想法", 8]]],
    ["直觉题", "选一种你最向往的住所：", [
      ["山间小院，种菜养花", 5], ["临山而居，推窗见峰", 0],
      ["高层公寓，俯瞰城市", 0], ["老城小巷，烟火人间", 1]]],
    ["直觉题", "遇到瓶颈时，你更像哪种水？", [
      ["绕石而行的溪流", 1], ["蓄势待发的江河", 8],
      ["润物无声的细雨", 9], ["静水深流的湖泊", 3]]],
    ["直觉题", "选一件你会珍藏一生的小物：", [
      ["一枚温润的玉佩", 7], ["一本写满批注的旧书", 3],
      ["一把陪你多年的工具", 6], ["一颗在山顶捡的石头", 4]]],
    ["直觉题", "你觉得自己的人生课题更像？", [
      ["学会放下锋芒", 6], ["学会表达自己", 9],
      ["学会坚持到底", 0], ["学会享受过程", 2]]],
    ["直觉题", "凭直觉选一种光：", [
      ["清晨第一缕阳光", 2], ["深夜书桌的台灯", 3],
      ["月光洒在水面", 9], ["炉火的暖光", 5]]],
    ["直觉题", "最后一题，选一句最像你的话：", [
      ["柔能克刚", 1], ["精益求精", 7],
      ["厚德载物", 4], ["上善若水", 9]]],
  ];

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-personality";
  panel.setAttribute("aria-label", "东方人格测试 · 十干性格测评");

  const stemBtns = STEMS.map((s, i) =>
    '<button type="button" class="ps2-stem" data-stem="' + i + '" aria-pressed="false" '
    + 'aria-label="' + s.ch + " " + s.title + '">'
    + '<img src="' + A + s.img + '" alt="" width="88" height="88">'
    + "<b>" + s.ch + "</b><small>" + s.py + "</small></button>").join("");

  panel.innerHTML =
    /* ---- home view (mockup) ---- */
    '<div class="ps2-view" id="ps2-home">'
    + '<div class="ps2-hero">'
    + '<button type="button" class="ps2-back" data-ps2-back aria-label="返回观澜">‹</button>'
    + '<img src="' + A + 'hero.webp" alt="十干性格测评 · 梅阁春日" width="972" height="740"></div>'

    + '<div class="ps2-stems-head"><div><h3>十天干图鉴</h3><small>THE TEN STEMS</small></div>'
    + '<button type="button" id="ps2-all" aria-expanded="false">全部 10 干 ›</button></div>'
    + '<div class="ps2-stems">' + stemBtns + "</div>"
    + '<p class="ps2-stem-detail" id="ps2-stem-detail" hidden></p>'

    + '<button type="button" class="ps2-start" id="ps2-start">'
    + '<img src="' + A + 'flower-btn.webp" alt="">'
    + "<b>开始测评</b><small>START TEST</small><i>→</i></button>"
    + '<p class="ps2-start-note">约 5 分钟 · 共 40 题 · 无需注册</p>'

    + '<section class="ps2-intro">'
    + '<img class="ps2-plum" src="' + A + 'plum-deco.webp" alt="">'
    + '<div class="ps2-intro-head"><img src="' + A + 'ico-book.webp" alt="">'
    + "<div><h3>测评简介</h3><small>ABOUT THIS TEST</small></div>"
    + '<span class="ps2-sample">十干计分</span></div>'
    + "<p>基于东方天干五行与气质心理学，20 道情境题 + 20 道直觉题，"
    + "探寻你的主导天干，看见你的驱动、盲点与天赋。</p>"
    + '<div class="ps2-intro-cols">'
    + '<div><img src="' + A + 'ico-lotus.webp" alt=""><b>内在特质</b><span>你的核心驱动与能量来源</span></div>'
    + '<div><img src="' + A + 'ico-people.webp" alt=""><b>人际风格</b><span>你在关系中的表达方式</span></div>'
    + '<div><img src="' + A + 'ico-leaf.webp" alt=""><b>成长课题</b><span>你的天赋与待解锁的课题</span></div>'
    + "</div>"
    + '<div class="ps2-chips"><span>☰ 40 道题目</span><span>◷ 5 分钟完成</span>'
    + "<span>专属天干解析</span></div></section>"

    + '<button type="button" class="ps2-ai" data-ps2-ai>'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="ps2-note">* 40 题按十天干计分 · 结果供娱乐参考，非心理测评</p>'
    + "</div>"

    /* ---- quiz view ---- */
    + '<div class="ps2-view" id="ps2-quiz" hidden>'
    + '<div class="ps2-quiz-head">'
    + '<button type="button" class="ps2-back" id="ps2-quit" aria-label="退出测评">‹</button>'
    + "<div><h3>十干性格测评</h3><small>TEN STEMS PERSONALITY TEST</small></div>"
    + '<span class="ps2-sample">十干计分</span>'
    + '<span class="ps2-quiz-count" id="ps2-count"></span></div>'
    + '<div class="ps2-progress" role="progressbar" aria-label="答题进度" '
    + 'aria-valuemin="0" aria-valuemax="40" aria-valuenow="0" id="ps2-bar"><i></i></div>'
    + '<section class="ps2-qcard"><div class="ps2-qmeta">'
    + '<span class="ps2-qtag" id="ps2-qtag"></span>'
    + '<span class="ps2-sample">凭直觉作答</span></div>'
    + '<p class="ps2-qtext" id="ps2-qtext"></p></section>'
    + '<div class="ps2-opts" id="ps2-opts"></div>'
    + '<div class="ps2-quiz-foot">'
    + '<button type="button" class="ps2-prev" id="ps2-prev">‹ 上一题</button>'
    + "<span>凭第一直觉作答即可</span></div>"
    + '<button type="button" class="ps2-ai" data-ps2-ai>'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + "</div>"

    /* ---- result view (filled by renderResult) ---- */
    + '<div class="ps2-view" id="ps2-result" hidden></div>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  const $ = (id) => panel.querySelector("#" + id);
  const views = { home: $("ps2-home"), quiz: $("ps2-quiz"), result: $("ps2-result") };
  function show(name) {
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== name; });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ---- stem atlas detail ---- */
  const detail = $("ps2-stem-detail");
  let pickedStem = -1;
  function pickStem(i) {
    pickedStem = i;
    panel.querySelectorAll(".ps2-stem").forEach((el) =>
      el.setAttribute("aria-pressed", String(+el.dataset.stem === i)));
    if (i < 0) { detail.hidden = true; return; }
    const s = STEMS[i];
    detail.innerHTML = "<b>" + s.ch + s.wx + " · " + s.title + "</b>"
      + "<span>" + s.kw.join(" · ") + "</span><br>" + s.inner;
    detail.hidden = false;
  }
  panel.querySelectorAll(".ps2-stem").forEach((el) =>
    el.addEventListener("click", () =>
      pickStem(+el.dataset.stem === pickedStem ? -1 : +el.dataset.stem)));
  $("ps2-all").addEventListener("click", (e) => {
    const open = detail.hidden || pickedStem >= 0;
    if (open) {
      pickedStem = -1;
      panel.querySelectorAll(".ps2-stem").forEach((el) =>
        el.setAttribute("aria-pressed", "false"));
      detail.innerHTML = STEMS.map((s) =>
        "<b>" + s.ch + "</b>" + s.title).join("　·　");
      detail.hidden = false;
    } else detail.hidden = true;
    e.currentTarget.setAttribute("aria-expanded", String(open));
    e.currentTarget.textContent = open ? "收起 ‹" : "全部 10 干 ›";
  });

  /* ---- quiz flow ---- */
  let answers = [], current = 0, advancing = false, lastResult = null;
  function renderQuestion() {
    const [tag, text, opts] = QUESTIONS[current];
    $("ps2-count").textContent = (current + 1) + " / " + QUESTIONS.length;
    $("ps2-qtag").textContent = tag;
    $("ps2-qtext").textContent = text;
    const bar = $("ps2-bar");
    bar.setAttribute("aria-valuenow", String(current));
    bar.querySelector("i").style.width = (current / QUESTIONS.length * 100) + "%";
    $("ps2-prev").disabled = current === 0;
    $("ps2-opts").innerHTML = opts.map(([t], i) =>
      '<button type="button" class="ps2-opt" data-opt="' + i + '" aria-pressed="'
      + String(answers[current] === i) + '"><i>' + "ABCD"[i] + "</i><span>"
      + t + "</span></button>").join("");
    $("ps2-opts").querySelectorAll(".ps2-opt").forEach((el) =>
      el.addEventListener("click", () => choose(+el.dataset.opt)));
  }
  function choose(i) {
    if (advancing) return;
    answers[current] = i;
    $("ps2-opts").querySelectorAll(".ps2-opt").forEach((el) =>
      el.setAttribute("aria-pressed", String(+el.dataset.opt === i)));
    advancing = true;
    setTimeout(() => {
      advancing = false;
      if (current < QUESTIONS.length - 1) { current++; renderQuestion(); }
      else renderResult();
    }, 320);
  }
  $("ps2-start").addEventListener("click", () => {
    answers = []; current = 0; lastResult = null;
    show("quiz"); renderQuestion();
  });
  $("ps2-prev").addEventListener("click", () => {
    if (current > 0) { current--; renderQuestion(); }
  });
  $("ps2-quit").addEventListener("click", () => show("home"));
  panel.querySelector("[data-ps2-back]").addEventListener("click", () => switchTab("more"));

  /* ---- result card ---- */
  function renderResult() {
    const scores = STEMS.map(() => 0);
    answers.forEach((opt, q) => { scores[QUESTIONS[q][2][opt][1]]++; });
    const total = answers.length || 1;
    const ranked = STEMS.map((s, i) => ({ s, i, n: scores[i] }))
      .sort((a, b) => b.n - a.n || a.i - b.i);
    const top = ranked[0], s = top.s;
    const share = Math.round(top.n / total * 100);
    lastResult = { stem: s, share, top3: ranked.slice(0, 3) };
    const wxBars = WX_ORDER.map((wx) => {
      const n = STEMS.reduce((a, st, i) => a + (st.wx === wx ? scores[i] : 0), 0);
      const pct = Math.round(n / total * 100);
      return '<div class="ps2-bar"><b>' + wx + '</b><i><em style="width:' + pct
        + "%;background:" + WX_COLOR[wx] + '"></em></i><span>' + pct + "%</span></div>";
    }).join("");
    views.result.innerHTML =
      '<section class="ps2-result">'
      + '<div class="ps2-rhead"><img src="' + A + s.img + '" alt="">'
      + "<div><small>你的主导天干</small>"
      + "<h3>" + s.ch + s.wx + " · " + s.title + "</h3>"
      + "<p>" + s.py + " · " + s.wx + "行气质 · 40 题计分</p></div>"
      + '<div class="ps2-rshare"><b>' + share + "%</b><span>主导占比</span></div></div>"
      + '<div class="ps2-keywords">' + s.kw.map((k) => "<span>" + k + "</span>").join("") + "</div>"
      + '<div class="ps2-rsec"><h4>内在特质</h4><p>' + s.inner + "</p></div>"
      + '<div class="ps2-rsec"><h4>人际风格</h4><p>' + s.social + "</p></div>"
      + '<div class="ps2-rsec"><h4>成长课题</h4><p>' + s.growth + "</p></div>"
      + '<div class="ps2-rsec"><h4>五行能量分布</h4><div class="ps2-bars">' + wxBars + "</div></div>"
      + '<div class="ps2-rsec"><h4>天干排行 TOP 3</h4><div class="ps2-top3">'
      + ranked.slice(0, 3).map((r, i) =>
        "<span>" + (i + 1) + ". <b>" + r.s.ch + r.s.wx + "</b> " + r.s.title
        + " · " + r.n + " 分</span>").join("")
      + "</div></div></section>"
      + '<div class="ps2-result-btns">'
      + '<button type="button" class="ps2-retake" id="ps2-retake">重新测评</button>'
      + '<button type="button" class="ps2-home-btn" id="ps2-tohome">返回测评首页</button></div>'
      + '<button type="button" class="ps2-ai" data-ps2-ai>'
      + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
      + '<p class="ps2-note">* 40 题按十天干计分 · 仅供娱乐参考，非心理测评</p>';
    views.result.querySelector("#ps2-retake").addEventListener("click", () => {
      answers = []; current = 0; lastResult = null;
      show("quiz"); renderQuestion();
    });
    views.result.querySelector("#ps2-tohome").addEventListener("click", () => show("home"));
    bindAi(views.result);
    show("result");
  }

  /* ---- existing AI banner ---- */
  function bindAi(root) {
    root.querySelectorAll("[data-ps2-ai]").forEach((el) => {
      if (el.dataset.bound) return;
      el.dataset.bound = "1";
      el.addEventListener("click", () => {
        if (!window.openDepth) return;
        window.openDepth(lastResult
          ? "请从传统文化角度，结合十天干五行气质，解读我的性格测评结果：主导天干为"
            + lastResult.stem.ch + lastResult.stem.wx + "（" + lastResult.stem.title
            + "），主导占比 " + lastResult.share + "%，TOP3 为"
            + lastResult.top3.map((r) => r.s.ch + r.s.wx).join("、")
            + "。注意：这是 40 题十干计分的娱乐测评，请说明其参考限度，并给出内在特质、人际风格与成长课题的解读。"
          : "请从传统文化角度，介绍十天干（甲乙丙丁戊己庚辛壬癸）各自的五行气质与性格倾向。"
            + "缺少我的测评结果时请先说明需要先完成测评。");
      });
    });
  }
  bindAi(panel);

  /* ---- explore page 东方人格测试 entry opens this panel ---- */
  window.openPersonality2 = () => { show("home"); switchTab("personality"); };
  const isEntry = (e) => {
    const el = e.target.closest?.("#directory .previews article");
    if (!el) return false;
    const alt = el.querySelector("img")?.alt;
    return alt === "东方人格测试" || alt === "Personality";
  };
  document.addEventListener("click", (e) => {
    if (isEntry(e)) {
      e.preventDefault();
      e.stopPropagation();
      window.openPersonality2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isEntry(e) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      window.openPersonality2();
    }
  }, true);
})();
