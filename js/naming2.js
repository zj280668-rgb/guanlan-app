/* Baby naming assembled from approved mockup (naming A): decoration cropped
   from the mockup into assets/naming2/, layout follows the mockup, five-tab
   dock and AI banner are the existing site ones. Real logic: the baby's
   birth date (+gender) is charted with buildChartCore (midday, no birth
   time known) for 五行喜用； every candidate full name (surname + given)
   is scored with the same formula as the 八字页名命协调度
   (renderBaziNameBridge in js/bazi.js: 命局适配/五格数理/三才流通/字表置信，
   using calcNameFiveGrid + getNameCharInfo primitives), so a name's score
   is a pure function of surname + given + 喜用 — identical across batches
   and revisits. Candidates are recommended in score order; 换一批 pages
   through that ranking. Favourites persist in localStorage only. The
   explore page 姓名起名 card opens this panel. */
(() => {
  if (document.getElementById("panel-naming")) return;
  const A = "assets/naming2/";
  const FAV_KEY = "guanlan-naming-favs";

  /* ---- candidate name pools: [given, pinyin1, pinyin2, element1,
         element2, meaning, five-element line, detail] ---- */
  const POOLS = {
    m: [
      ["清晏", "qīng", "yàn", "水", "火", "清晏：清澈明净，安然自在；取自《诗经》清风至，意境悠远，温润平和。", "木旺生火 · 水润其心", "典籍出处：《诗经·大雅》「清风至」意象。"],
      ["疏桐", "shū", "tóng", "木", "金", "疏桐：疏朗清雅，如桐花绽放；寓意品性高洁，聪慧灵秀，未来可期。", "木旺生金 · 清雅通透", "典籍出处：桐花清疏之象。"],
      ["知遥", "zhī", "yáo", "火", "土", "知遥：知书达礼，志向高远；寓意心怀家国，见识广博，行稳致远。", "木火相生 · 智慧开阔", "典籍出处：「知」取知书达礼，「遥」取志存高远。"],
      ["景行", "jǐng", "xíng", "木", "水", "景行：高山仰止，景行行止；寓意品行端方，为人所敬。", "木水相涵 · 行稳致远", "典籍出处：《诗经·小雅》「高山仰止，景行行止」。"],
      ["承泽", "chéng", "zé", "金", "水", "承泽：承天之祐，泽被四方；寓意福泽深厚，胸怀宽广。", "金水相生 · 福泽绵长", "典籍出处：「承」取承继家风，「泽」取恩泽。"],
      ["亦舟", "yì", "zhōu", "土", "金", "亦舟：泛舟江海，行者无疆；寓意自在从容，勇于远行。", "土金相生 · 乘风破浪", "典籍出处：取李清照「只恐双溪舴艋舟」之舟意象。"],
      ["修远", "xiū", "yuǎn", "金", "土", "修远：路漫漫其修远兮；寓意志向坚定，上下求索。", "金土相扶 · 志存高远", "典籍出处：《楚辞·离骚》「路漫漫其修远兮，吾将上下而求索」。"],
      ["怀瑾", "huái", "jǐn", "水", "火", "怀瑾：怀瑾握瑜，品性高洁；寓意内有锦绣，不露锋芒。", "水火既济 · 温润如玉", "典籍出处：《楚辞·九章》「怀瑾握瑜兮，穷不知所示」。"],
      ["书珩", "shū", "héng", "金", "木", "书珩：书香门第，佩玉珩璜；寓意知书达礼，温润有节。", "金木相成 · 书香致远", "典籍出处：「珩」为佩玉上端之衡。"],
    ],
    f: [
      ["若溪", "ruò", "xī", "木", "水", "若溪：上善若水，溪流清澈；寓意温婉灵秀，心性澄明。", "木水相涵 · 清润灵秀", "典籍出处：《道德经》「上善若水」。"],
      ["令仪", "lìng", "yí", "火", "木", "令仪：令仪令色，端庄大方；寓意举止有度，气质出众。", "木火相生 · 端庄明丽", "典籍出处：《诗经·大雅》「令仪令色，小心翼翼」。"],
      ["昭宁", "zhāo", "níng", "火", "火", "昭宁：昭昭日月，宁静致远；寓意光明磊落，安宁顺遂。", "火光昭然 · 安宁致远", "典籍出处：「昭」取光明，「宁」取安宁。"],
      ["婉清", "wǎn", "qīng", "土", "水", "婉清：有美一人，清扬婉兮；寓意温婉清丽，楚楚动人。", "土水相润 · 温婉清丽", "典籍出处：《诗经·郑风》「有美一人，清扬婉兮」。"],
      ["栖梧", "qī", "wú", "木", "木", "栖梧：凤凰栖梧桐，非梧不栖；寓意高洁自持，前程锦绣。", "双木成林 · 凤栖梧桐", "典籍出处：《庄子·秋水》「非梧桐不止」之凤凰意象。"],
      ["念安", "niàn", "ān", "火", "土", "念安：念念不忘，岁岁平安；寓意平安顺遂，心有所安。", "火土相生 · 岁岁平安", "典籍出处：取「平安」之愿。"],
      ["嘉禾", "jiā", "hé", "木", "木", "嘉禾：嘉禾生于野，丰年之兆；寓意生机勃勃，福气满满。", "木气充盈 · 丰年嘉兆", "典籍出处：古以嘉禾为祥瑞丰年之兆。"],
      ["知夏", "zhī", "xià", "火", "火", "知夏：知了鸣夏，生机盎然；寓意明媚活泼，热情开朗。", "火气明媚 · 生机盎然", "典籍出处：取夏日生机之意象。"],
      ["映雪", "yìng", "xuě", "土", "水", "映雪：映雪读书，勤勉向学；寓意聪慧好学，清雅脱俗。", "土水相映 · 清雅向学", "典籍出处：孙康映雪读书之典。"],
    ],
  };
  const EL_COLOR = { "木": "#3d9970", "火": "#c0392b", "土": "#a9743f", "金": "#d9a441", "水": "#3a7bd5" };
  const COMMON = ["王", "李", "张", "刘", "陈", "杨", "黄", "周", "吴", "徐", "孙", "胡"];
  const MORE = ["赵", "钱", "冯", "于", "董", "萧", "程", "曹", "袁", "邓", "许", "傅",
    "沈", "曾", "彭", "吕", "苏", "卢", "蒋", "蔡", "贾", "丁", "魏", "薛"];

  const bookSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3.5 3 4.5v14Q8 17.5 12 20q4-2.5 9-1.5v-14Q16 3.5 12 6Zm0 0v14"/></svg>';
  const sparkSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z"/></svg>';
  const heartSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 3 11.8 3 8.6 3 5.9 5 4 7.4 4c1.8 0 3.5 1 4.6 2.6C13.1 5 14.8 4 16.6 4 19 4 21 5.9 21 8.6c0 3.2-2 6.9-9 11.9Z"/></svg>';
  const laurelSvg = '<svg viewBox="0 0 12 18" aria-hidden="true"><path d="M9 1Q4 4 3.5 9T7 17M6.5 4.5 4 4M5.8 8 3.2 7.6M6 11.5l-2.6.2M7 15l-2.4.8"/></svg>';
  const refreshSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4.5h-4.5"/></svg>';
  const calSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4ZM4 10h16M8 3v4m8-4v4"/></svg>';
  const boySvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3.5 3 4.5v14Q8 17.5 12 20q4-2.5 9-1.5v-14Q16 3.5 12 6Zm0 0v14"/></svg>';
  const girlSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/></svg>';

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-naming";
  panel.setAttribute("aria-label", "姓名起名");

  const today = new Date();
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0")
    + "-" + String(d.getDate()).padStart(2, "0");
  const chip = (s) => '<button type="button" data-surname="' + s + '">' + s + "</button>";

  panel.innerHTML =
    '<div class="nm2-hero"><img src="' + A + 'bg-top.webp" alt="观澜阁 · 宝宝起名，好名润一生" width="1008" height="310">'
    + '<button type="button" class="nm2-back" aria-label="返回观澜">‹</button></div>'

    + '<section class="nm2-card">'
    + '<div class="nm2-cardhead"><img class="nm2-book" src="' + A + 'book.webp" alt="" width="76" height="52">'
    + "<h2>宝宝姓氏<i></i></h2>"
    + '<div class="nm2-verse">姓氏定乾坤<br>名字载春秋</div>'
    + '<img class="nm2-sprig" src="' + A + 'sprig.webp" alt="" width="80" height="90"></div>'

    + '<div class="nm2-inputrow"><span class="nm2-big" id="nm2-big" aria-hidden="true">林</span>'
    + '<input id="nm2-surname" type="text" maxlength="2" value="" autocomplete="off" '
    + 'placeholder="请输入宝宝姓氏" aria-label="宝宝姓氏">'
    + '<button type="button" class="nm2-clear" id="nm2-clear" aria-label="清空姓氏">×</button>'
    + '<button type="button" class="nm2-confirm" id="nm2-confirm">确认姓氏 ›</button></div>'
    + '<p class="nm2-hint" id="nm2-hint" role="status" hidden>请先输入宝宝姓氏，再确认生成好名。</p>'

    + '<div class="nm2-chips"><span>常用姓氏</span>' + COMMON.map(chip).join("")
    + '<button type="button" class="nm2-more" id="nm2-more" aria-expanded="false">更多 ›</button></div>'
    + '<div class="nm2-chips nm2-extra" id="nm2-extra" hidden><span></span>'
    + MORE.map(chip).join("") + "</div>"
    + "</section>"

    + '<div class="nm2-meta"><span>宝宝性别</span>'
    + '<button type="button" class="nm2-seg on" data-gender="m" aria-pressed="true">'
    + boySvg + "男宝宝</button>"
    + '<button type="button" class="nm2-seg" data-gender="f" aria-pressed="false">'
    + girlSvg + "女宝宝</button>"
    + "<span>出生日期</span>"
    + '<label class="nm2-date">' + calSvg + '<b id="nm2-date-text"></b><i>⌄</i>'
    + '<input type="date" id="nm2-date" aria-label="出生日期"></label>'
    + "</div>"

    + '<div class="nm2-secthead"><img class="nm2-brush" src="' + A + 'brush.webp" alt="" width="120" height="100">'
    + "<h3>精选好名</h3>"
    + '<img class="nm2-leaf" src="' + A + 'leaf.webp" alt="" width="85" height="62">'
    + '<span class="nm2-sample" id="nm2-xy-badge">喜用待算</span>'
    + "<small>结合音韵 · 五行 · 寓意 · 典籍</small>"
    + '<button type="button" class="nm2-refresh" id="nm2-refresh">换一批' + refreshSvg + "</button></div>"
    + '<p class="nm2-note" id="nm2-xy-line" style="margin-top:20px"></p>'
    + '<div class="nm2-list" id="nm2-list"></div>'

    + '<button type="button" class="nm2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="nm2-note">* 按出生日期排盘取五行喜用（时辰未知以正午计），'
    + '评分与八字页名命协调度同一公式；同名同分，换一批只是翻看排名。'
    + '<span id="nm2-fav-count"></span></p>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  /* ---- state ---- */
  const $ = (id) => panel.querySelector("#" + id);
  const state = { surname: "林", gender: "m", date: "", batch: 0 };
  let favs = [];
  try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { favs = []; }
  if (!Array.isArray(favs)) favs = [];

  /* 五行喜用 from the birth date: midday chart (birth time unknown) */
  function babyXy() {
    const [y, m, d] = state.date.split("-").map(Number);
    if (!y || !m || !d || typeof buildChartCore !== "function") return null;
    try {
      const core = buildChartCore({
        year: y, month: m, day: d, clock: 12, minute: 0,
        gender: state.gender === "f" ? "female" : "male",
      });
      return core.xy ? { xy: core.xy, core } : null;
    } catch (e) { return null; }
  }
  /* Same scoring as renderBaziNameBridge （名命协调度） in js/bazi.js,
     computed here without touching the bazi page DOM. Pure function of
     full name + 喜用： the same name always gets the same score. */
  function scoreName(full, xy) {
    const chars = Array.from(full);
    if (typeof calcNameFiveGrid !== "function"
      || chars.some((ch) => !getNameCharInfo(ch))) return null;
    const grid = calcNameFiveGrid(chars);
    const wxCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
    grid.infos.forEach((info) => { wxCount[info.wx] += 1; });
    const good = xy.wxGood || [xy.xiShen, xy.yongShen];
    const avoid = xy.wxAvoid || [xy.jiShen, xy.chouShen];
    const xiHit = wxCount[xy.xiShen] || 0;
    const yongHit = wxCount[xy.yongShen] || 0;
    const avoidHit = avoid.reduce((sum, w) => sum + (wxCount[w] || 0), 0);
    const surnameAvoidHit = grid.infos[0] && avoid.includes(grid.infos[0].wx) ? 1 : 0;
    const adjustedAvoidHit = Math.max(0, avoidHit - surnameAvoidHit * 0.65);
    const goodOtherHit = good.reduce((sum, w) => sum + (wxCount[w] || 0), 0)
      - xiHit - yongHit;
    const bothHitBonus = xiHit > 0 && yongHit > 0 ? 7 : 0;
    const baziFit = Math.max(45, Math.min(98,
      74 + xiHit * 13 + yongHit * 11 + goodOtherHit * 5 + bothHitBonus
      - Math.min(adjustedAvoidHit, 2) * 3));
    const nums = [grid.tian, grid.ren, grid.di, grid.wai, grid.zong];
    const meanings = nums.map(nameNumMeaning);
    const coreMeanings = [meanings[1], meanings[2], meanings[3], meanings[4]];
    const coreGood = coreMeanings.filter((x) => x.level === "good").length;
    const coreWatch = coreMeanings.filter((x) => x.level === "watch").length;
    const tianWatch = meanings[0].level === "watch" ? 1 : 0;
    const fiveGrid = Math.max(35, Math.min(98,
      70 + coreGood * 6 - coreWatch * 8 - tianWatch * 2));
    const sancai = [nameNumberWx(grid.tian), nameNumberWx(grid.ren), nameNumberWx(grid.di)];
    let sancaiScore = 64;
    for (let i = 0; i < 2; i++) {
      if (wxSheng(sancai[i]) === sancai[i + 1]) sancaiScore += 16;
      else if (sancai[i] === sancai[i + 1]) sancaiScore += 10;
      else if (wxKe(sancai[i]) === sancai[i + 1]) sancaiScore -= 7;
      else sancaiScore += 3;
    }
    sancaiScore = Math.max(35, Math.min(98, sancaiScore));
    const knownRate = Math.round(
      grid.infos.filter((x) => !x.estimated).length / grid.infos.length * 100);
    const clarity = Math.max(50, knownRate);
    let total = Math.round(baziFit * 0.42 + fiveGrid * 0.28
      + sancaiScore * 0.2 + clarity * 0.1);
    if (coreGood >= 4 && sancaiScore >= 88 && (xiHit > 0 || yongHit > 0))
      total = Math.max(total, xiHit > 0 && yongHit > 0 ? 93 : 91);
    return {
      total, baziFit, fiveGrid, sancaiScore, sancai, grid,
      xiHit, yongHit, avoidHit,
      els: grid.infos.map((x) => x.wx),
    };
  }
  const dot = (el) => '<span class="nm2-dot"><i style="background:' + EL_COLOR[el]
    + '"></i>' + el + "</span>";

  function render() {
    const list = $("nm2-list");
    if (!state.surname) {
      $("nm2-xy-badge").textContent = "喜用待算";
      list.innerHTML = '<p class="nm2-empty">输入宝宝姓氏后，这里按出生日期的五行喜用推荐好名。</p>';
      updateFavCount();
      return;
    }
    const baby = babyXy();
    if (!baby) {
      $("nm2-xy-badge").textContent = "喜用待算";
      $("nm2-xy-line").textContent = "";
      list.innerHTML = '<p class="nm2-empty">请先选择宝宝出生日期，再按五行喜用生成好名。</p>';
      updateFavCount();
      return;
    }
    const { xy, core } = baby;
    $("nm2-xy-badge").textContent = "喜" + xy.xiShen + "用" + xy.yongShen;
    $("nm2-xy-line").textContent = "日主" + core.dayPillar.gan + TG_WX[core.dayPillar.gan]
      + " · 喜" + xy.xiShen + "用" + xy.yongShen + "忌" + xy.jiShen + xy.chouShen
      + " · 按分推荐";
    const surnameInfo = Array.from(state.surname).map((ch) => getNameCharInfo(ch));
    if (surnameInfo.some((x) => !x)) {
      list.innerHTML = '<p class="nm2-empty">姓氏「' + state.surname
        + '」有字未收录字库，无法按笔画五行评分，请核对姓氏。</p>';
      updateFavCount();
      return;
    }
    /* rank every candidate by its (constant) score, then page by batch */
    const ranked = POOLS[state.gender]
      .map((n) => ({ n, full: state.surname + n[0], s: scoreName(state.surname + n[0], xy) }))
      .filter((x) => x.s)
      .sort((a, b) => b.s.total - a.s.total
        || (a.full < b.full ? -1 : a.full > b.full ? 1 : 0));
    if (!ranked.length) {
      list.innerHTML = '<p class="nm2-empty">候选名字字库未收录，暂无法评分。</p>';
      updateFavCount();
      return;
    }
    const pages = Math.ceil(ranked.length / 3);
    const page = ((state.batch % pages) + pages) % pages;
    const shown = ranked.slice(page * 3, page * 3 + 3);
    list.innerHTML = shown.map(({ n, full, s }, i) => {
      const [given, py1, py2, , , meaning, , detail] = n;
      const fav = favs.includes(full);
      const rank = page * 3 + i + 1;
      const fiveLine = "喜" + xy.xiShen + "用" + xy.yongShen + " · 名中"
        + (s.xiHit + s.yongHit > 0
          ? "命中喜用 " + (s.xiHit + s.yongHit) + " 字"
          : "未命中喜用")
        + (s.avoidHit ? " · 含忌避 " + s.avoidHit + " 字" : "")
        + " · 三才" + s.sancai.join("");
      const gridLine = s.grid.grids
        ? s.grid.grids.map((g) => g.name + g.num + g.wx).join(" · ")
        : "天格" + s.grid.tian + " · 人格" + s.grid.ren + " · 地格" + s.grid.di
          + " · 外格" + s.grid.wai + " · 总格" + s.grid.zong;
      return '<article class="nm2-name">'
        + '<span class="nm2-ribbon">0' + rank + "</span>"
        + '<div class="nm2-namerow"><h4 class="nm2-fullname">' + full + "</h4>"
        + '<span class="nm2-pinyin"><span>' + py1 + "</span><span>" + py2 + "</span></span>"
        + '<span class="nm2-score" aria-label="评分 ' + s.total + ' 分">' + laurelSvg
        + s.total + "<small>分</small>" + laurelSvg + "</span>"
        + '<button type="button" class="nm2-fav' + (fav ? " on" : "") + '" data-fav="' + full
        + '" aria-pressed="' + fav + '" aria-label="收藏 ' + full + '">' + heartSvg + "</button></div>"
        + '<div class="nm2-dots">' + s.els.map(dot).join("<em>·</em>")
        + '<span class="nm2-subscore">命局 ' + s.baziFit + " · 五格 " + s.fiveGrid + "</span></div>"
        + '<div class="nm2-meaning">'
        + '<p><span class="nm2-tag">' + bookSvg + "寓意</span><span>" + meaning + "</span></p>"
        + '<p><span class="nm2-tag">' + sparkSvg + "五行</span><span>" + fiveLine + "</span>"
        + '<button type="button" class="nm2-detail-btn" aria-expanded="false">查看详情 ›</button></p>'
        + '<div class="nm2-detail" hidden>' + detail
        + "<br>五格（康熙笔画）：" + gridLine + "；三才 " + s.sancai.join("·")
        + "（" + s.sancaiScore + " 分）；命局适配 " + s.baziFit + " 分、五格数理 "
        + s.fiveGrid + " 分，与八字页名命协调度同一公式。</div>"
        + "</div></article>";
    }).join("");
    updateFavCount();
  }
  function updateFavCount() {
    $("nm2-fav-count").textContent = favs.length
      ? "已收藏 " + favs.length + " 个好名（保存在本机）：" + favs.join("、") + "。"
      : "点名字卡右上角爱心可收藏好名。";
  }
  function syncChips() {
    panel.querySelectorAll("[data-surname]").forEach((b) => {
      b.classList.toggle("on", b.dataset.surname === state.surname);
    });
  }
  function setSurname(v, regenerate) {
    state.surname = (v || "").trim().slice(0, 2);
    $("nm2-big").textContent = state.surname[0] || "姓";
    $("nm2-hint").hidden = !!state.surname;
    syncChips();
    if (regenerate) { state.batch = 0; render(); }
  }
  function fmtDate() {
    const [y, m, d] = state.date.split("-").map(Number);
    $("nm2-date-text").textContent = y && m && d ? y + "年" + m + "月" + d + "日" : "请选择";
  }

  /* ---- events ---- */
  const input = $("nm2-surname");
  input.addEventListener("input", () => setSurname(input.value, false));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("nm2-confirm").click();
  });
  $("nm2-clear").addEventListener("click", () => {
    input.value = "";
    setSurname("", false);
    input.focus();
  });
  $("nm2-confirm").addEventListener("click", () => {
    if (!state.surname) {
      $("nm2-hint").hidden = false;
      input.focus();
      return;
    }
    state.batch = 0;
    render();
    $("nm2-list").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  panel.querySelectorAll("[data-surname]").forEach((b) => {
    b.addEventListener("click", () => {
      input.value = b.dataset.surname;
      setSurname(b.dataset.surname, true);
    });
  });
  $("nm2-more").addEventListener("click", (e) => {
    const extra = $("nm2-extra");
    extra.hidden = !extra.hidden;
    e.currentTarget.textContent = extra.hidden ? "更多 ›" : "收起 ‹";
    e.currentTarget.setAttribute("aria-expanded", String(!extra.hidden));
  });
  panel.querySelectorAll(".nm2-seg").forEach((b) => {
    b.addEventListener("click", () => {
      state.gender = b.dataset.gender;
      panel.querySelectorAll(".nm2-seg").forEach((x) => {
        const on = x === b;
        x.classList.toggle("on", on);
        x.setAttribute("aria-pressed", String(on));
      });
      state.batch = 0;
      render();
    });
  });
  $("nm2-date").addEventListener("change", (e) => {
    if (e.target.value) state.date = e.target.value;
    fmtDate();
    state.batch = 0;
    render();
  });
  $("nm2-refresh").addEventListener("click", () => {
    if (!state.surname) { $("nm2-hint").hidden = false; return; }
    state.batch += 1;
    render();
  });
  $("nm2-list").addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      const name = favBtn.dataset.fav;
      const i = favs.indexOf(name);
      if (i >= 0) favs.splice(i, 1); else favs.push(name);
      try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (err) { /* private mode */ }
      const on = favs.includes(name);
      favBtn.classList.toggle("on", on);
      favBtn.setAttribute("aria-pressed", String(on));
      updateFavCount();
      return;
    }
    const detailBtn = e.target.closest(".nm2-detail-btn");
    if (detailBtn) {
      const box = detailBtn.closest(".nm2-meaning").querySelector(".nm2-detail");
      box.hidden = !box.hidden;
      detailBtn.textContent = box.hidden ? "查看详情 ›" : "收起详情 ‹";
      detailBtn.setAttribute("aria-expanded", String(!box.hidden));
    }
  });
  panel.querySelector(".nm2-back").addEventListener("click", () => switchTab("more"));
  panel.querySelector(".nm2-ai").addEventListener("click", () => {
    if (window.openDepth) window.openDepth(
      "请从传统文化角度，为宝宝起名提供思路：结合姓氏「" + (state.surname || "（未填）")
      + "」、性别与出生日期，谈音韵、五行、寓意与典籍出处。"
      + "页面已按出生日期排盘取喜用并按名命协调度评分，请结合排名靠前的候选名点评。");
  });

  fmtDate();
  setSurname(state.surname, false);
  render();

  /* ---- explore page 姓名起名 entry opens this panel ---- */
  window.openNaming2 = () => switchTab("naming");
  const isNamingEntry = (el) => {
    const art = el?.closest?.("#directory .catalog.previews article");
    if (!art) return false;
    const alt = art.querySelector("img")?.alt || "";
    return alt === "姓名起名" || alt === "Naming";
  };
  document.addEventListener("click", (e) => {
    if (isNamingEntry(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("naming");
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isNamingEntry(e.target) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("naming");
    }
  }, true);
})();
