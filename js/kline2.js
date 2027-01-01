/* Life K-Line assembled from approved mockup (kline C): decoration cropped
   from the mockup into assets/kline2/, layout follows the mockup.
   Real data when a profile exists: reuses calculateDaYun (calendar-adapter)
   for the 8 大运 and analyzeBaziDynamic (bazi.js, same scoring as the
   bazi 流年 list / overview life curve) per year; point = 1000 + 流年评分 x10,
   a 大运 segment shows 10 yearly candles, 全程 aggregates each 大运 into
   one OHLC candle. Without a profile it falls back to the labelled
   示例数据 sample below. Explore page K-line card opens this panel. */
(() => {
  if (document.getElementById("panel-kline")) return;
  const A = "assets/kline2/";
  const fmt = (n) =>
    n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---- sample segments: fallback only when no profile （示例数据） ---- */
  const SEGMENTS = {
    all: {
      range: "2015 – 2025", start: 1602.1, end: 2847.36, pct: "+18.62%",
      fromStart: "+1,247.36", open: 1602.1, high: 2891.2, low: 1548.3, vol: "86.4M",
      years: [2015, 2017, 2019, 2021, 2023, 2025], seed: 20150523,
      stage: ["高位震荡", "平稳向好", "持续蓄力", "温和上行"],
    },
    s20: {
      range: "2015 – 2019", start: 1428, end: 1602, pct: "+12.18%",
      years: [2015, 2016, 2017, 2018, 2019], seed: 201520,
      stage: ["蓄势起步", "好奇探索", "持续积累", "缓步上行"],
    },
    s30: {
      range: "2020 – 2024", start: 1602, end: 2105, pct: "+31.40%",
      years: [2020, 2021, 2022, 2023, 2024], seed: 202030,
      stage: ["耕耘突破", "坚定向上", "全力蓄能", "加速上行"],
    },
    s40: {
      range: "2025 – 2029", start: 2105, end: 2847.36, pct: "+35.27%",
      years: [2025, 2026, 2027, 2028, 2029], seed: 202540,
      stage: ["高位震荡", "平稳向好", "持续蓄力", "温和上行"],
    },
    s50: {
      range: "2030 – 2034", start: 2847.36, end: 3120, pct: "--",
      years: [2030, 2031, 2032, 2033, 2034], seed: 203050, future: true,
      stage: ["敬请期待", "从容自在", "静水深流", "徐徐展开"],
    },
    s60: {
      range: "2035 – 2039", start: 3120, end: 3305, pct: "--",
      years: [2035, 2036, 2037, 2038, 2039], seed: 203560, future: true,
      stage: ["敬请期待", "守成安然", "厚积薄发", "稳健前行"],
    },
    s70: {
      range: "2040 – 2044", start: 3305, end: 3420, pct: "--",
      years: [2040, 2041, 2042, 2043, 2044], seed: 204070, future: true,
      stage: ["敬请期待", "归朴自然", "心安即归", "云淡风轻"],
    },
  };
  const CARDS = [
    ["s20", "card-20s.webp", "20s", "启航", "探索 · 积累", "1,602", "▲ 12%", "2015–2019"],
    ["s30", "card-30s.webp", "30s", "耕耘", "成长 · 突破", "2,105", "▲ 31%", "2020–2024"],
    ["s40", "card-40s.webp", "40s", "丰盈", "沉淀 · 绽放", "2,847", "▲ 35%", "2025–2029"],
    ["s50", "card-50s.webp", "50s", "通透", "从容 · 自在", "敬请期待", "--", "2030–2034"],
  ];
  const EXTRA = [
    ["s60", "mountain-l.webp", "60s", "守成", "安然 · 厚积", "敬请期待", "--", "2035–2039"],
    ["s70", "plum-branch.webp", "70s", "归朴", "自然 · 心安", "敬请期待", "--", "2040–2044"],
  ];
  const ICONS = [
    '<path d="M12 21v-8m0 0c0-4 3-7 8-7 0 5-3 8-8 7Zm0-2c0-3-2.4-5.4-6.5-5.4C5.5 9.6 8 11.4 12 11Z"/>',
    '<path d="M12 20.5C5 15.5 3 11.8 3 8.6 3 5.9 5 4 7.4 4c1.8 0 3.5 1 4.6 2.6C13.1 5 14.8 4 16.6 4 19 4 21 5.9 21 8.6c0 3.2-2 6.9-9 11.9Z"/>',
    '<path d="M5 19C5 10 11 4.5 20 4c.5 9-4.5 15-13.5 15M5 19c2-5 5.5-8.5 10-10.5"/>',
    '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
  ];
  const STAGE_LABELS = [["阶段", "Stage"], ["情绪", "Mood"], ["能量", "Energy"], ["趋势", "Trend"]];

  /* ---- seeded placeholder candles ---- */
  function candles(seg) {
    if (seg.candlesData) return seg.candlesData;
    let s = seg.seed >>> 0;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const N = 48, out = [];
    let price = seg.start;
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const target = seg.start + (seg.end - seg.start) * Math.pow(t, 1.32)
        - Math.sin(t * Math.PI * 2.4) * (seg.end - seg.start) * 0.05;
      const open = price;
      const close = i === N - 1 ? seg.end
        : open + (target - open) * 0.38 + (rnd() - 0.465) * seg.start * 0.058;
      const hi = Math.max(open, close) + rnd() * seg.start * 0.02;
      const lo = Math.min(open, close) - rnd() * seg.start * 0.02;
      out.push({ open, close, hi, lo, vol: 0.3 + rnd() * 0.7 + t * 0.35 });
      price = close;
    }
    return out;
  }
  const ma = (data, n) => data.map((_, i) => {
    const from = Math.max(0, i - n + 1);
    const slice = data.slice(from, i + 1);
    return slice.reduce((a, c) => a + c.close, 0) / slice.length;
  });
  /* placeholder MA fan: longer windows lag further behind price (mockup) */
  const maLine = (seg, data, n) => {
    if (seg.maBase) { /* real trailing MA over yearly closes, sampled per candle */
      const base = seg.maBase.map((close) => ({ close }));
      const line = ma(base, n);
      return seg.maAt ? seg.maAt.map((i) => line[i]) : line.slice(-data.length);
    }
    const anchor = seg.start * 0.95;
    const k = { 5: 0.72, 20: 0.52, 60: 0.3 }[n] ?? 0.5;
    return ma(data, Math.min(n, 20)).map((v) => anchor + (v - anchor) * k);
  };

  /* ---- real 大运 data from the saved profile (existing engines) ---- */
  const CARD_IMGS = ["card-20s.webp", "card-30s.webp", "card-40s.webp",
    "card-50s.webp", "mountain-l.webp", "plum-branch.webp"];
  function buildReal() {
    try {
      const p = typeof loadProfile === "function" ? loadProfile() : null;
      if (!p || !p.year || !p.gender || typeof buildChartCore !== "function"
        || typeof calculateDaYun !== "function"
        || typeof analyzeBaziDynamic !== "function") return null;
      const clock = p.unknown ? 12 : (p.clock ?? 12);
      const minute = p.unknown ? 0 : (p.minute ?? 0);
      const core = buildChartCore({
        year: p.year, month: p.month, day: p.day, clock, minute,
        gender: p.gender, useTrueSolar: !!p.useTrueSolar, longitude: p.lng,
      });
      const base = p.unknown ? core.pillars.slice(0, 3) : core.pillars;
      const nowYear = new Date().getFullYear();
      const info = calculateDaYun(core.yearPillar, core.monthPillar, p.gender,
        p.year, p.month, p.day, {
          basePillars: base, dayPillar: core.dayPillar, xy: core.xy,
          clock, minute, throughYear: nowYear + 9,
        });
      const pt = (score) => 1000 + score * 10; /* 点位=1000+评分x10（评分5-100 -> 1050-2000） */
      const yearlyCloses = [];
      const segs = {};
      const dyList = info.dayuns.map((dy, i) => {
        const cs = [];
        let prevClose = null, prevScore = null;
        for (let y = dy.startYear; y <= dy.endYear; y++) {
          const lp = getYearPillar(y);
          const score = analyzeBaziDynamic(base, core.dayPillar,
            core.monthPillar.zhi, dy, lp, core.xy).score;
          const close = pt(score);
          const open = prevClose ?? close;
          const wick = Math.abs(score - (dy.dynamic ? dy.dynamic.score : score)) * 2;
          cs.push({
            open, close,
            hi: Math.max(open, close) + wick,
            lo: Math.min(open, close) - wick,
            vol: prevScore == null ? 0 : Math.abs(score - prevScore),
            year: y, score, gz: lp.gan + lp.zhi,
          });
          yearlyCloses.push(close);
          prevClose = close; prevScore = score;
        }
        const dyn = dy.dynamic ? Math.round(dy.dynamic.score) : Math.round(
          cs.reduce((a, c) => a + c.score, 0) / cs.length);
        const trend = cs.at(-1).score - cs[0].score;
        const seg = {
          range: dy.startYear + " – " + dy.endYear,
          start: cs[0].close, end: cs.at(-1).close,
          pct: ((cs.at(-1).close / cs[0].close - 1) * 100 >= 0 ? "+" : "")
            + ((cs.at(-1).close / cs[0].close - 1) * 100).toFixed(2) + "%",
          open: cs[0].close,
          high: Math.max(...cs.map((c) => c.hi)),
          low: Math.min(...cs.map((c) => c.lo)),
          vol: String(cs.reduce((a, c) => a + c.vol, 0)),
          years: cs.map((c) => c.year),
          candlesData: cs,
          maBase: yearlyCloses.slice(),
          maAt: cs.map((_, j) => i * 10 + j),
          future: dy.startYear > nowYear,
          stage: [dy.gan + dy.zhi + "大运",
            dyn >= 62 ? "平稳向好" : dyn >= 50 ? "温和运行" : "宜守宜缓",
            "动态分 " + dyn,
            trend > 3 ? "温和上行" : trend < -3 ? "回落调整" : "高位震荡"],
        };
        segs["dy" + i] = seg;
        return { dy, dyn, seg, key: "dy" + i };
      });
      let curIdx = dyList.findIndex(({ dy }) =>
        nowYear >= dy.startYear && nowYear <= dy.endYear);
      if (curIdx < 0) curIdx = nowYear < dyList[0].dy.startYear ? 0 : dyList.length - 1;
      const cur = dyList[curIdx];
      const allCandles = dyList.map(({ dy, dyn, seg }) => ({
        open: seg.candlesData[0].close, close: seg.end,
        hi: Math.max(...seg.candlesData.map((c) => c.close)),
        lo: Math.min(...seg.candlesData.map((c) => c.close)),
        vol: seg.candlesData.reduce((a, c) => a + c.vol, 0),
        year: dy.startYear, score: dyn, gz: dy.gan + dy.zhi + "大运",
      }));
      const curCandle = cur.seg.candlesData.find((c) => c.year === nowYear)
        || cur.seg.candlesData.at(-1);
      segs.all = {
        range: dyList[0].dy.startYear + " – " + dyList.at(-1).dy.endYear,
        start: allCandles[0].open, end: curCandle.close, nowIndex: curIdx,
        pct: ((curCandle.close / allCandles[0].open - 1) * 100 >= 0 ? "+" : "")
          + ((curCandle.close / allCandles[0].open - 1) * 100).toFixed(2) + "%",
        open: allCandles[0].open,
        high: Math.max(...allCandles.map((c) => c.hi)),
        low: Math.min(...allCandles.map((c) => c.lo)),
        vol: String(allCandles.reduce((a, c) => a + c.vol, 0)),
        years: dyList.map(({ dy }) => dy.startYear),
        candlesData: allCandles,
        maBase: yearlyCloses.slice(),
        maAt: dyList.map((_, i) => i * 10 + 9),
        stage: cur.seg.stage,
      };
      const startIdx = Math.max(0, Math.min(curIdx - 2, dyList.length - 6));
      const six = dyList.slice(startIdx, startIdx + 6);
      const cardOf = ({ dy, dyn, seg, key }, i) => [
        key, CARD_IMGS[i % CARD_IMGS.length],
        dy.startAge + "–" + dy.endAge + "岁", dy.gan + dy.zhi,
        (dyn >= 62 ? "吉" : dyn <= 42 ? "凶" : "平") + " · 动态分" + dyn,
        Math.round(seg.end).toLocaleString("en-US"),
        (seg.pct.startsWith("-") ? "▼ " : "▲ ") + seg.pct.replace("+", ""),
        dy.startYear + "–" + dy.endYear,
      ];
      return {
        segs,
        cards: six.slice(0, 4).map(cardOf),
        extra: six.slice(4).map((x, i) => cardOf(x, i + 4)),
        currentKey: cur.key,
        meta: "日主" + core.dayPillar.gan + TG_WX[core.dayPillar.gan]
          + " · 喜" + core.xy.xiShen + "用" + core.xy.yongShen
          + " · 当前" + cur.dy.gan + cur.dy.zhi + "大运",
      };
    } catch (e) { return null; }
  }

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-kline";
  panel.setAttribute("aria-label", "人生K线");

  const now = new Date();
  const hour = now.getHours();
  const greet = hour < 6 ? "夜深了" : hour < 9 ? "早上好" : hour < 12 ? "上午好"
    : hour < 18 ? "下午好" : "晚上好";
  let lunarLine = "观澜知命 · 一线人生";
  try {
    const lunar = Solar.fromDate(now).getLunar();
    lunarLine = lunar.getYearInGanZhiExact() + "年 · "
      + lunar.getMonthInChinese() + "月" + lunar.getDayInChinese();
  } catch (e) { /* static fallback */ }
  const dateLine = now.getFullYear() + "."
    + String(now.getMonth() + 1).padStart(2, "0") + "."
    + String(now.getDate()).padStart(2, "0")
    + " 星期" + "日一二三四五六"[now.getDay()];

  const spark = (seed, color) => {
    let s = seed, pts = [];
    for (let i = 0; i <= 10; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      pts.push((i * 7) + "," + (20 - i * 1.35 - (s / 4294967296) * 5).toFixed(1));
    }
    return '<svg class="kl2-spark" viewBox="0 0 70 24" aria-hidden="true">'
      + '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + color
      + '" stroke-width="1.4"/></svg>';
  };
  const cardHtml = ([key, img, age, name, desc, val, pct, years], i) =>
    '<button type="button" class="kl2-decade" data-seg="' + key + '" '
    + 'style="background-image:url(' + A + img + ')" '
    + 'aria-pressed="false" aria-label="' + age + " " + name + "大运段\">"
    + "<b>" + age + "</b><strong>" + name + "</strong><span>" + desc + "</span>"
    + spark(1000 + i * 777, ["#8a4a6b", "#a8843c", "#7a2e4f", "#5f7a6a"][i % 4])
    + '<span class="kl2-dval"><i>' + val + "</i><i>" + pct + "</i></span>"
    + "<small>" + years + "</small></button>";

  panel.innerHTML =
    '<header class="kl2-head">'
    + '<button type="button" class="kl2-back" aria-label="返回观澜">‹</button>'
    + '<div class="kl2-greet"><small>' + lunarLine + "</small>"
    + "<h2>" + greet + "，观澜人</h2></div>"
    + '<div class="kl2-date">' + dateLine + " ⌄</div></header>"

    + '<section class="kl2-card">'
    + '<div class="kl2-title">'
    + '<img class="kl2-seal" src="' + A + 'seal-rensheng.webp" alt="" width="38" height="67">'
    + "<div><h2>人生K线</h2><small>LIFE K-LINE</small></div>"
    + '<span class="kl2-sample" id="kl2-badge">示例数据</span>'
    + '<button type="button" class="kl2-pill kl2-pill-main" id="kl2-hall">C：梅阁 ⌄</button>'
    + '<button type="button" class="kl2-pill" id="kl2-range" aria-label="切换全程与当前大运段">2015 – 2025 ⌄</button>'
    + '<button type="button" class="kl2-eye" id="kl2-eye" aria-label="隐藏或显示点位数字" aria-pressed="false">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12Q12 3 22 12Q12 21 2 12Z"/><circle cx="12" cy="12" r="3.2"/></svg></button>'
    + "</div>"

    + '<div class="kl2-stats"><div class="kl2-current">'
    + "<small>当前点位 Current</small>"
    + '<p><b id="kl2-now">2,847.36</b><span id="kl2-pct">▲ +18.62%</span></p>'
    + '<small id="kl2-from">较起点 +1,247.36</small>'
    + '<svg class="kl2-mini" viewBox="0 0 110 22" aria-hidden="true">'
    + '<polyline points="0,16 14,12 28,15 42,9 56,13 70,7 84,10 98,4 110,6" fill="none" stroke="#b8934a" stroke-width="1.2"/></svg>'
    + "</div>"
    + '<dl class="kl2-ohlc">'
    + "<div><dt>开<small>Open</small></dt><dd id=\"kl2-open\">1,602.10</dd></div>"
    + "<div><dt>高<small>High</small></dt><dd id=\"kl2-high\">2,891.20</dd></div>"
    + "<div><dt>低<small>Low</small></dt><dd id=\"kl2-low\">1,548.30</dd></div>"
    + "<div><dt id=\"kl2-vol-label\">量<small>Volume</small></dt><dd id=\"kl2-vol\">86.4M</dd></div>"
    + "</dl></div>"

    + '<div class="kl2-ma"><span><i class="kl2-dot-p"></i>MA5 <b id="kl2-ma5"></b></span>'
    + '<span><i class="kl2-dot-g"></i>MA20 <b id="kl2-ma20"></b></span>'
    + '<span><i class="kl2-dot-t"></i>MA60 <b id="kl2-ma60"></b></span>'
    + '<span class="kl2-ma-note">日K · 前复权 ⓘ</span></div>'

    + '<div class="kl2-chartwrap"><canvas id="kl2-chart" role="img" '
    + 'aria-label="人生K线走势图"></canvas>'
    + '<output class="kl2-tip" id="kl2-tip" hidden></output></div>'

    + '<div class="kl2-stage" id="kl2-stage">'
    + STAGE_LABELS.map(([zh, en], i) =>
      '<div><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[i] + "</svg>"
      + "<p>" + zh + " " + en + "<b></b></p></div>").join("")
    + "</div></section>"

    + '<div class="kl2-decade-head"><div><h3>十年卡片</h3><small>DECADE CARDS</small></div>'
    + '<button type="button" id="kl2-all" aria-expanded="false">查看全部 ›</button></div>'
    + '<div class="kl2-decades" id="kl2-cards"></div>'
    + '<div class="kl2-decades kl2-extra" id="kl2-extra" hidden></div>'

    + '<button type="button" class="kl2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="kl2-note" id="kl2-note">* 示例数据 · 填写生辰档案后按你的八字大运实算</p>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  /* ---- state + rendering ---- */
  const $ = (id) => panel.querySelector("#" + id);
  let currentKey = "all";
  let data = candles(SEGMENTS.all);
  let hover = -1;
  let SEG = SEGMENTS, isReal = false, realMeta = "", currentDyKey = "s40";
  let profileKey = "__init__";

  function draw() {
    const canvas = $("kl2-chart");
    const wrap = canvas.parentElement;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if (!W || !H) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    const inkChart = document.body.dataset.theme === "ink";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const seg = SEG[currentKey];
    const axisW = 34, plotW = W - axisW - 4;
    const volH = 26, labelH = 16, plotH = H - volH - labelH - 8;
    const rawHi = Math.max(...data.map((c) => c.hi));
    const rawLo = Math.min(...data.map((c) => c.lo));
    const span = Math.max(100, rawHi - rawLo);
    const stepAxis = span > 1200 ? 500 : span > 600 ? 250 : span > 300 ? 100 : 50;
    const hi = Math.ceil((rawHi + span * 0.06) / stepAxis) * stepAxis;
    const lo = Math.floor((rawLo - span * 0.06) / stepAxis) * stepAxis;
    const y = (v) => 6 + (hi - v) / (hi - lo) * plotH;
    const step = plotW / data.length;
    const x = (i) => 2 + step * (i + 0.5);

    ctx.font = "9px Georgia,serif";
    ctx.fillStyle = inkChart ? "#dfbd82" : "#8a6a35";
    ctx.textAlign = "left";
    for (let g = 0; g <= 3; g++) {
      const v = lo + (hi - lo) * g / 3, yy = y(v);
      ctx.strokeStyle = "rgba(168,132,60,.16)";
      ctx.beginPath(); ctx.moveTo(2, yy); ctx.lineTo(plotW + 2, yy); ctx.stroke();
      ctx.fillText(Math.round(v).toLocaleString("en-US"), plotW + 7, yy + 3);
    }
    /* volume */
    const volMax = Math.max(...data.map((c) => c.vol));
    data.forEach((c, i) => {
      const h = c.vol / volMax * (volH - 4);
      ctx.fillStyle = inkChart ? (c.close >= c.open ? "#d6a45d88" : "#98543899") : c.close >= c.open ? "rgba(122,46,79,.38)" : "rgba(95,122,106,.42)";
      ctx.fillRect(x(i) - step * 0.3, 6 + plotH + volH - h, step * 0.6, h);
    });
    /* MA lines under candles */
    [[5, "rgba(91,42,74,.75)"], [20, "rgba(168,132,60,.8)"], [60, "rgba(95,122,106,.7)"]]
      .forEach(([n, color]) => {
        const line = maLine(seg, data, n);
        ctx.strokeStyle = inkChart ? ({5:"#ffe5a6",20:"#c99047",60:"#996d53"})[n] : color; ctx.lineWidth = 1;
        ctx.beginPath();
        line.forEach((v, i) => i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v)));
        ctx.stroke();
      });
    /* candles */
    data.forEach((c, i) => {
      const up = c.close >= c.open;
      const color = inkChart ? (seg.future ? "#b7a385" : up ? "#efc070" : "#d47652") : seg.future ? "rgba(138,106,53,.75)"
        : up ? "#7a2e4f" : "#5f7a6a";
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x(i), y(c.hi)); ctx.lineTo(x(i), y(c.lo)); ctx.stroke();
      const top = y(Math.max(c.open, c.close));
      const h = Math.max(1.6, Math.abs(y(c.open) - y(c.close)));
      ctx.fillRect(x(i) - step * 0.34, top, step * 0.68, h);
    });
    /* current price tag (全程时落在当前大运，其余落在段末) */
    const tagIdx = seg.nowIndex ?? data.length - 1;
    const ly = y(seg.end);
    ctx.strokeStyle = "rgba(91,42,74,.45)";
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(2, ly); ctx.lineTo(plotW + 2, ly); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = inkChart ? "#98692c" : "#5b2a4a";
    const tag = fmt(seg.end), tw = ctx.measureText(tag).width + 12;
    const tx = Math.min(plotW - tw + 2, Math.max(2, x(tagIdx) - tw - 4));
    ctx.beginPath();
    ctx.roundRect(tx, Math.max(2, ly - 20), tw, 15, 4);
    ctx.fill();
    ctx.fillStyle = "#fff3df"; ctx.textAlign = "center";
    ctx.fillText(tag, tx + tw / 2, Math.max(2, ly - 20) + 11);
    ctx.fillStyle = inkChart ? "#98692c" : "#5b2a4a";
    ctx.beginPath(); ctx.arc(x(tagIdx), ly, 2.6, 0, 7); ctx.fill();
    /* hover marker */
    if (hover >= 0 && data[hover]) {
      ctx.strokeStyle = "rgba(91,42,74,.5)";
      ctx.beginPath(); ctx.moveTo(x(hover), 6); ctx.lineTo(x(hover), 6 + plotH + volH); ctx.stroke();
      ctx.beginPath(); ctx.arc(x(hover), y(data[hover].close), 3, 0, 7);
      ctx.fillStyle = "#fffaf0"; ctx.fill(); ctx.stroke();
    }
    /* year labels */
    ctx.fillStyle = inkChart ? "#dfbd82" : "#8a6a35"; ctx.textAlign = "center";
    const labelEvery = seg.years.length > 6 ? Math.ceil(seg.years.length / 4) : 1;
    seg.years.forEach((yr, i) => {
      if (i % labelEvery && i !== seg.years.length - 1) return;
      const fx = 2 + plotW * (seg.years.length === 1 ? 0 : i / (seg.years.length - 1));
      ctx.fillText(String(yr), Math.min(Math.max(fx, 14), plotW - 10), H - 4);
    });
  }

  function select(key) {
    currentKey = key;
    const seg = SEG[key];
    data = candles(seg);
    hover = -1;
    $("kl2-tip").hidden = true;
    $("kl2-range").textContent = seg.range + " ⌄";
    $("kl2-now").textContent = fmt(seg.end);
    $("kl2-pct").textContent = seg.pct === "--" ? "敬请期待"
      : (seg.pct.startsWith("-") ? "▼ " : "▲ ") + seg.pct;
    $("kl2-from").textContent = "较起点 " + (seg.fromStart
      || ((seg.end - seg.start >= 0 ? "+" : "") + fmt(seg.end - seg.start)));
    $("kl2-open").textContent = fmt(seg.open ?? data[0].open);
    $("kl2-high").textContent = fmt(seg.high ?? Math.max(...data.map((c) => c.hi)));
    $("kl2-low").textContent = fmt(seg.low ?? Math.min(...data.map((c) => c.lo)));
    $("kl2-vol").textContent = seg.vol
      || (data.reduce((a, c) => a + c.vol, 0) * 1.9).toFixed(1) + "M";
    $("kl2-ma5").textContent = fmt(maLine(seg, data, 5).at(-1));
    $("kl2-ma20").textContent = fmt(maLine(seg, data, 20).at(-1));
    $("kl2-ma60").textContent = fmt(maLine(seg, data, 60).at(-1));
    [...$("kl2-stage").querySelectorAll("b")].forEach((b, i) => {
      b.textContent = seg.stage[i];
    });
    panel.querySelectorAll(".kl2-decade").forEach((el) => {
      const on = el.dataset.seg === key;
      el.classList.toggle("on", on);
      el.setAttribute("aria-pressed", String(on));
    });
    draw();
  }

  panel.addEventListener("click", (e) => {
    const el = e.target.closest(".kl2-decade");
    if (el) select(el.dataset.seg);
  });
  $("kl2-range").addEventListener("click", () =>
    select(currentKey === "all" ? currentDyKey : "all"));

  function renderCards(cards, extra) {
    $("kl2-cards").innerHTML = cards.map(cardHtml).join("");
    $("kl2-extra").innerHTML = extra.map((c, i) => cardHtml(c, i + 4)).join("");
  }
  /* 有档案按大运实算，无档案示例；档案变更后重算 */
  function refresh() {
    let key = "";
    try { key = JSON.stringify(typeof loadProfile === "function" ? loadProfile() : null); }
    catch (e) { key = ""; }
    if (key === profileKey) { draw(); return; }
    profileKey = key;
    const real = buildReal();
    if (real) {
      SEG = real.segs; isReal = true; realMeta = real.meta;
      currentDyKey = real.currentKey;
      renderCards(real.cards, real.extra);
      $("kl2-badge").textContent = "大运实算";
      $("kl2-vol-label").innerHTML = "量<small>评分波动</small>";
      $("kl2-note").textContent = "* " + real.meta
        + " · 点位=1000+流年评分×10（八字大运/流年动态评分），量=评分波动合计，影线为与大运均分差；民俗参考，不构成建议";
      panel.setAttribute("aria-label", "人生K线（大运实算）");
    } else {
      SEG = SEGMENTS; isReal = false; realMeta = ""; currentDyKey = "s40";
      renderCards(CARDS, EXTRA);
      $("kl2-badge").textContent = "示例数据";
      $("kl2-vol-label").innerHTML = "量<small>Volume</small>";
      $("kl2-note").textContent = "* 示例数据 · 填写生辰档案后按你的八字大运实算，走势仅供预览";
      panel.setAttribute("aria-label", "人生K线（示例数据）");
    }
    select(SEG[currentKey] ? currentKey : "all");
    if (currentKey === "all") { /* highlight current 大运 card */
      const cur = panel.querySelector('[data-seg="' + currentDyKey + '"]');
      if (cur) { cur.classList.add("on"); cur.setAttribute("aria-pressed", "true"); }
    }
  }
  const halls = ["梅阁", "松阁", "兰阁", "竹阁"];
  let hall = 0;
  $("kl2-hall").addEventListener("click", (e) => {
    hall = (hall + 1) % halls.length;
    e.currentTarget.textContent = "C：" + halls[hall] + " ⌄";
  });
  $("kl2-eye").addEventListener("click", (e) => {
    const hidden = panel.classList.toggle("kl2-hide-num");
    e.currentTarget.setAttribute("aria-pressed", String(hidden));
  });
  $("kl2-all").addEventListener("click", (e) => {
    const extra = $("kl2-extra");
    extra.hidden = !extra.hidden;
    e.currentTarget.textContent = extra.hidden ? "查看全部 ›" : "收起 ‹";
    e.currentTarget.setAttribute("aria-expanded", String(!extra.hidden));
  });
  panel.querySelector(".kl2-back").addEventListener("click", () => switchTab("more"));
  panel.querySelector(".kl2-ai").addEventListener("click", () => {
    if (window.openDepth) window.openDepth(isReal
      ? "请从传统文化角度，解读我的人生K线大运走势：" + realMeta
        + "。当前查看段 " + SEG[currentKey].range + "，阶段 "
        + SEG[currentKey].stage.join(" / ")
        + "。点位为1000+流年动态评分×10，请说明评分口径的限度，并给出各大运段的节奏建议。"
      : "请从传统文化角度，解读人生K线图的大运段走势与十年卡片。"
        + "注意：当前页面为示例数据，缺少真实命盘资料时请先说明需要补充的内容。");
  });

  /* crosshair readout (tap / hover) */
  const wrap = panel.querySelector(".kl2-chartwrap");
  function pointAt(clientX) {
    const rect = wrap.getBoundingClientRect();
    const plotW = rect.width - 38;
    const i = Math.floor((clientX - rect.left - 2) / (plotW / data.length));
    return Math.max(0, Math.min(data.length - 1, i));
  }
  wrap.addEventListener("pointermove", (e) => {
    hover = pointAt(e.clientX);
    const seg = SEG[currentKey];
    const y0 = seg.years[0], y1 = seg.years.at(-1);
    const yr = Math.round(y0 + (y1 - y0) * hover / (data.length - 1));
    const tip = $("kl2-tip");
    tip.hidden = false;
    tip.textContent = yr + " · " + fmt(data[hover].close) + "（示例）";
    const rect = wrap.getBoundingClientRect();
    tip.style.left = Math.min(rect.width - 118, Math.max(2, e.clientX - rect.left - 40)) + "px";
    draw();
  });
  wrap.addEventListener("pointerleave", () => {
    hover = -1; $("kl2-tip").hidden = true; draw();
  });

  /* draw when shown / resized (canvas has no size while panel hidden) */
  new MutationObserver(() => {
    if (panel.classList.contains("active")) requestAnimationFrame(refresh);
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", () => {
    if (panel.classList.contains("active")) draw();
  });
  new MutationObserver(() => {
    if (panel.classList.contains("active")) requestAnimationFrame(draw);
  }).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  refresh(); /* 全程图 + 当前大运卡高亮（无档案时示例） */

  /* ---- explore page K-line entry opens this panel ---- */
  window.openKline2 = () => { refresh(); switchTab("kline"); };
  document.addEventListener("click", (e) => {
    if (e.target.closest("#directory .kline")) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("kline");
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (e.target.matches?.("#directory .kline") && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("kline");
    }
  }, true);
})();
