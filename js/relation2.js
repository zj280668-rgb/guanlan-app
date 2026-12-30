/* Dual relationship report （双人关系报告） assembled from approved mockup
   （关系C新）: decoration cropped from the mockup into assets/relation2/,
   layout follows the mockup, five-tab dock and AI banner are the existing
   site ones. Real logic: pick two saved profiles （档案）; until both are
   chosen (distinct, with birth time) NO score is shown. The score is the
   existing 合盘 algorithm (HP43 in js/synastry.js, not exported, so the
   same iztro 紫微 computation is mirrored here with identical components
   and weights: 命宫星性 20 / 双向映照 30 / 夫妻福德双宫 25 / 四化流动 25),
   plus the 八字喜用互补 coverage used on the 合盘 page. Chapters map to
   those components: 感情 = 双向映照， 沟通 = 四化流动， 未来 = 双宫联参.
   The explore page 双人关系报告 card opens this panel. */
(() => {
  if (document.getElementById("panel-relation")) return;
  const A = "assets/relation2/";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cap = (x) => Math.max(0, Math.min(100, Math.round(x)));
  const mean = (a) => Math.round(a.reduce((s, v) => s + v, 0) / a.length);

  const CHAPTER_META = [
    { key: "love", img: "ch-love.webp", title: "感情", tag: "桃花" },
    { key: "talk", img: "ch-talk.webp", title: "沟通", tag: "默契" },
    { key: "future", img: "ch-future.webp", title: "未来", tag: "长远" },
  ];
  const ADVICE = [
    ["ico-heart.webp", "多一些陪伴", "梅亭赏花 闲谈散步 增进感情温度"],
    ["ico-chat.webp", "学会倾听", "不急于争对错 以温柔化解分歧"],
    ["ico-pavilion.webp", "共定小目标", "一起旅行 存钱计划 让未来更清晰"],
  ];

  /* ---- profiles （档案） ---- */
  function readProfiles() {
    try {
      const db = JSON.parse(localStorage.getItem("xuanxu_profiles_v27") || "null");
      if (db && Array.isArray(db.items)) return { items: db.items, index: db.index };
      const p = JSON.parse(localStorage.getItem("xuanxu_profile_v1") || "null");
      if (p && p.year) return { items: [p], index: 0 };
    } catch (e) { /* storage unavailable */ }
    return { items: [], index: -1 };
  }
  const usable = (p) => !!(p && p.year && p.month && p.day && !p.unknown
    && p.clock != null && p.clock >= 0);
  const labelOf = (p, i) => (p.name || "档案 " + (i + 1)) + " · " + p.year + "年"
    + (usable(p) ? "" : "（时辰不详）");

  /* ---- 合盘 algorithm mirrored from HP43 (js/synastry.js) ---- */
  const palaceOrder = "命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 仆役 官禄 田宅 福德 父母".split(" ");
  const good = "左辅 右弼 天魁 天钺 文昌 文曲 禄存".split(" ");
  const hard = "擎羊 陀罗 火星 铃星 地空 地劫".split(" ");
  function natal(core, p) {
    const h = core.solarClock, m = core.solarMinute;
    const dt = new Date(Date.UTC(p.year, p.month - 1,
      p.day + core.dayShift + (h === 23 ? 1 : 0)));
    const date = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()].join("-");
    const z = iztro.astro.bySolar(date, clockToShichenIdx(h),
      p.gender === "female" ? "女" : "男", true, "zh-CN");
    const palaces = palaceOrder.map((name) => {
      const pal = z.palaces.find((x) => x.name === name);
      const stars = [...pal.majorStars, ...pal.minorStars];
      return {
        name,
        main: pal.majorStars.map((s) => s.name),
        plus: stars.filter((s) => good.includes(s.name)).map((s) => s.name),
        minus: stars.filter((s) => hard.includes(s.name)).map((s) => s.name),
        hua: stars.filter((s) => s.mutagen).map((s) => [s.name, s.mutagen]),
      };
    });
    return { stem: z.rawDates.chineseDate.yearly[0], palaces };
  }
  const effective = (z, i) => (z.palaces[i].main.length
    ? z.palaces[i].main : z.palaces[(i + 6) % 12].main);
  const palaceTone = (p) => cap(60 + 10 * p.plus.length - 10 * p.minus.length
    + p.hua.reduce((s, [, k]) => s + ({ 禄: 16, 权: 0, 科: 10, 忌: -18 }[k] || 0), 0));
  function affinity(a, b) {
    const pair = (s, t) => (a === s && b === t) || (a === t && b === s);
    if (pair("紫微", "天府")) return 96;
    if (pair("廉贞", "七杀") || pair("廉贞", "破军")) return 28;
    if (pair("七杀", "七杀") || pair("破军", "破军")) return 38;
    if (pair("天梁", "天同") || pair("太阳", "太阴")) return 86;
    if ([a, b].includes("天相")) return 78;
    if (pair("武曲", "天同")) return 68;
    if (a === b) return 72;
    return 60;
  }
  function direction(a, b) {
    const mirror = effective(a, 2).map((star) => {
      const at = b.palaces.findIndex((p) => p.main.includes(star));
      return { star, at, v: at === 0 ? 100 : at === 4 || at === 8 ? 76 : at === 6 ? 62 : 44 };
    });
    const flight = iztro.util.getMutagensByHeavenlyStem(a.stem).map((star, i) => {
      const at = b.palaces.findIndex((p) =>
        [...p.main, ...p.plus, ...p.minus].includes(star));
      if (at < 0) throw new RangeError("四化星未定位");
      const main = [0, 2, 4, 8, 10].includes(at);
      return { star, at, k: "禄权科忌"[i], delta: (main ? [18, 0, 12, -20] : [8, 0, 6, -9])[i] };
    });
    return {
      mirror, flight,
      echo: Math.max(...mirror.map((x) => x.v)),
      flow: cap(60 + flight.reduce((s, x) => s + x.delta, 0)),
    };
  }
  function analyze(pa, pb) {
    const people = [pa, pb].map((p) => {
      const core = buildChartCore({
        year: p.year, month: p.month, day: p.day,
        clock: p.clock, minute: p.minute || 0, gender: p.gender,
        useTrueSolar: !!(p.useTrueSolar && p.lng != null), longitude: p.lng,
      });
      return { p, core, chart: natal(core, p) };
    });
    const [a, b] = people.map((x) => x.chart);
    const dirs = [direction(a, b), direction(b, a)];
    const links = effective(a, 0).flatMap((x) =>
      effective(b, 0).map((y) => ({ x, y, v: affinity(x, y) })));
    const tones = [a, b].map((z) => [2, 10].map((i) => palaceTone(z.palaces[i])));
    const scores = [
      mean(links.map((r) => r.v)),
      mean(dirs.map((d) => d.echo)),
      mean(tones.flat()),
      mean(dirs.map((d) => d.flow)),
    ];
    const weights = [20, 30, 25, 25];
    const score = Math.round(scores.reduce((s, v, i) => s + v * weights[i], 0) / 100);
    /* 八字喜用互补： same coverage count as the 合盘 page （喜用在对方四柱
       干支主气出现处数 / 16) */
    const mainWx = (core) => core.pillars.flatMap((x) => [TG_WX[x.gan], DZ_WX[x.zhi]]);
    const cover = (self, other) => {
      const fav = [...new Set([self.core.xy?.yongShen, self.core.xy?.xiShen].filter(Boolean))];
      return mainWx(other.core).filter((w) => fav.includes(w)).length;
    };
    const covered = cover(people[0], people[1]) + cover(people[1], people[0]);
    return { people, dirs, links, tones, scores, score, covered };
  }

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-relation";
  panel.setAttribute("aria-label", "双人关系报告");

  const now = new Date();
  let dateLine = now.getFullYear() + "年" + (now.getMonth() + 1) + "月"
    + now.getDate() + "日 生成";
  try {
    const lunar = Solar.fromDate(now).getLunar();
    dateLine += " · 农历" + lunar.getMonthInChinese() + "月" + lunar.getDayInChinese();
  } catch (e) { /* solar date only */ }

  panel.innerHTML =
    '<header class="rl2-head">'
    + '<button type="button" class="rl2-back" aria-label="返回观澜">‹</button>'
    + "<h2>关系报告<small>· C</small></h2>"
    + '<p class="rl2-sub">梅下亭 · 双人关系报告'
    + '<span class="rl2-sample" id="rl2-badge">待选两人</span></p>'
    + '<div class="rl2-tools">'
    + '<button type="button" id="rl2-share" aria-label="分享报告">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.6"/>'
    + '<circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/>'
    + '<path d="m8.3 10.8 6.9-4M8.3 13.2l6.9 4"/></svg></button>'
    + '<button type="button" id="rl2-save" aria-label="收藏报告" aria-pressed="false">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M6.5 3.5h11V21L12 16.6 6.5 21Z"/></svg></button>'
    + "</div></header>"

    + '<section class="rl2-picker" aria-label="选择两人档案">'
    + '<label>甲方<select id="rl2-sel-a"></select></label>'
    + '<span class="rl2-picker-vs" aria-hidden="true">与</span>'
    + '<label>乙方<select id="rl2-sel-b"></select></label>'
    + '<p class="rl2-picker-note" id="rl2-picker-note" role="status"></p>'
    + "</section>"

    + '<section class="rl2-hero">'
    + '<img class="rl2-corner rl2-corner-l" src="' + A + 'plum-corner-l.webp" alt="" aria-hidden="true">'
    + '<img class="rl2-corner rl2-corner-r" src="' + A + 'plum-corner-r.webp" alt="" aria-hidden="true">'
    + '<div class="rl2-pair">'
    + '<figure class="rl2-person"><img id="rl2-img-a" src="' + A + 'avatar-him.webp" alt="" width="226" height="226">'
    + '<figcaption><span class="rl2-who" id="rl2-who-a">甲方</span><b id="rl2-pillars-a">未选择</b>'
    + '<small id="rl2-kind-a">从档案中选择</small></figcaption></figure>'
    + '<div class="rl2-ring" id="rl2-ring" role="img" aria-label="缘分契合度：选满两人后生成">'
    + '<svg viewBox="0 0 150 158" aria-hidden="true"><defs>'
    + '<path id="rl2-arc-t" d="M9 79 A66 66 0 0 1 141 79"/>'
    + '<path id="rl2-arc-b" d="M6 79 A69 69 0 0 0 144 79"/></defs>'
    + '<circle cx="75" cy="79" r="56" fill="none" stroke="#c9a45c" stroke-width="1.6"/>'
    + '<circle cx="75" cy="79" r="50" fill="none" stroke="#d9bd83" stroke-width="3.2"/>'
    + '<circle cx="75" cy="79" r="44" fill="none" stroke="#e3cf9f" stroke-width="1"/>'
    + '<text><textPath href="#rl2-arc-t" startOffset="50%" text-anchor="middle">缘分契合度</textPath></text>'
    + '<text><textPath href="#rl2-arc-b" id="rl2-arc-grade" startOffset="50%" text-anchor="middle">选满两人 · 生成报告</textPath></text>'
    + "</svg>"
    + '<span class="rl2-heart rl2-heart-l" aria-hidden="true">♥</span>'
    + '<span class="rl2-heart rl2-heart-r" aria-hidden="true">♥</span>'
    + '<div class="rl2-score" aria-hidden="true"><i>❀</i>'
    + '<p><b id="rl2-total">—</b><span id="rl2-total-unit"></span></p><em>♥</em></div></div>'
    + '<figure class="rl2-person"><img id="rl2-img-b" src="' + A + 'avatar-her.webp" alt="" width="226" height="226">'
    + '<figcaption><span class="rl2-who" id="rl2-who-b">乙方</span><b id="rl2-pillars-b">未选择</b>'
    + '<small id="rl2-kind-b">从档案中选择</small></figcaption></figure>'
    + "</div>"
    + '<p class="rl2-date"><span>❀ ' + dateLine + " ❀</span></p>"
    + "</section>"

    + '<div class="rl2-sec-head"><img src="' + A + 'flower.webp" alt="" aria-hidden="true">'
    + "<h3>报告章节</h3>"
    + '<button type="button" id="rl2-all" aria-expanded="false">查看全部 ›</button></div>'
    + '<div class="rl2-chapters">'
    + CHAPTER_META.map((c) =>
      '<article class="rl2-ch"><img src="' + A + c.img + '" alt="" aria-hidden="true">'
      + "<h4>" + c.title + "<small>" + c.tag + "</small></h4>"
      + '<p class="rl2-ch-score"><b id="rl2-ch-' + c.key + '">—</b><span></span></p>'
      + '<span class="rl2-bar" aria-hidden="true"><i id="rl2-bar-' + c.key + '" style="width:0%"></i></span>'
      + '<p><span id="rl2-line-' + c.key + '">选满两人后生成</span>'
      + '<small id="rl2-desc-' + c.key + '">分数来自双人合盘算法</small></p>'
      + '<button type="button" data-ch="' + c.key + '" aria-expanded="false" '
      + 'aria-controls="rl2-detail-' + c.key + '">查看详解 ›</button></article>'
    ).join("")
    + "</div>"
    + CHAPTER_META.map((c) =>
      '<section class="rl2-detail" id="rl2-detail-' + c.key + '" hidden>'
      + '<h4 id="rl2-dhead-' + c.key + '">' + c.title + " · " + c.tag + "</h4>"
      + '<div id="rl2-dbody-' + c.key + '"><p>选满两人后，这里按双方命盘生成详解。</p></div>'
      + "</section>"
    ).join("")

    + '<div class="rl2-sec-head"><img src="' + A + 'brush.webp" alt="" aria-hidden="true">'
    + "<h3>缘分建议</h3></div>"
    + '<section class="rl2-advice">'
    + '<img class="rl2-advice-plum" src="' + A + 'advice-plum.webp" alt="" aria-hidden="true">'
    + '<img class="rl2-advice-side" src="' + A + 'advice-side.webp" alt="" aria-hidden="true">'
    + '<ul id="rl2-advice-list">'
    + ADVICE.map(([img, title, desc]) =>
      '<li><img src="' + A + img + '" alt="" aria-hidden="true">'
      + "<div><b>" + title + "</b><span>" + desc + "</span></div></li>"
    ).join("")
    + "</ul></section>"

    + '<button type="button" class="rl2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="rl2-note" id="rl2-note">* 从档案中选满两人（需出生时辰）后，按双人合盘算法生成；未选满不出分。</p>'
    + '<p class="rl2-status" id="rl2-status" role="status" hidden></p>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  /* ---- state + render ---- */
  const $ = (id) => panel.querySelector("#" + id);
  const sel = { a: -1, b: -1 };
  let result = null;
  let statusTimer;
  function status(text) {
    const el = $("rl2-status");
    el.textContent = text;
    el.hidden = false;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }
  const gradeOf = (s) => (s >= 90 ? "天作之合" : s >= 75 ? "相映成趣"
    : s >= 60 ? "求同存异" : "多听多问");
  const lineOf = (s, lines) => (s >= 85 ? lines[0] : s >= 70 ? lines[1]
    : s >= 55 ? lines[2] : lines[3]);

  function fillOptions() {
    const { items, index } = readProfiles();
    for (const side of ["a", "b"]) {
      const select = $("rl2-sel-" + side);
      const keep = sel[side];
      select.innerHTML = '<option value="-1">请选择档案</option>'
        + items.map((p, i) => '<option value="' + i + '">' + esc(labelOf(p, i)) + "</option>").join("");
      sel[side] = keep >= 0 && keep < items.length ? keep : -1;
      select.value = String(sel[side]);
    }
    if (!fillOptions.done) {
      fillOptions.done = true;
      if (sel.a < 0 && index >= 0 && items[index]) {
        sel.a = index;
        $("rl2-sel-a").value = String(index);
      }
    }
    return items;
  }

  function personCard(side, person, profile, idx) {
    const who = $("rl2-who-" + side), pillars = $("rl2-pillars-" + side),
      kind = $("rl2-kind-" + side), img = $("rl2-img-" + side);
    if (!profile) {
      who.textContent = side === "a" ? "甲方" : "乙方";
      pillars.textContent = "未选择";
      kind.textContent = "从档案中选择";
      img.src = A + (side === "a" ? "avatar-him.webp" : "avatar-her.webp");
      return;
    }
    who.textContent = (profile.name || "档案 " + (idx + 1)).slice(0, 6);
    img.src = A + (profile.gender === "female" ? "avatar-her.webp" : "avatar-him.webp");
    if (person) {
      const c = person.core;
      pillars.textContent = c.yearPillar.gan + c.yearPillar.zhi + "年 "
        + c.monthPillar.gan + c.monthPillar.zhi + "月";
      kind.textContent = (profile.gender === "female" ? "坤造" : "乾造")
        + " · 日主" + c.dayPillar.gan + TG_WX[c.dayPillar.gan];
    } else {
      pillars.textContent = profile.year + "年" + profile.month + "月" + profile.day + "日";
      kind.textContent = usable(profile) ? "待另一人选满" : "时辰不详 · 补时辰后可合盘";
    }
  }

  function clearScores(note) {
    result = null;
    $("rl2-badge").textContent = "待选两人";
    $("rl2-total").textContent = "—";
    $("rl2-total-unit").textContent = "";
    $("rl2-arc-grade").textContent = "选满两人 · 生成报告";
    $("rl2-ring").setAttribute("aria-label", "缘分契合度：选满两人后生成");
    $("rl2-picker-note").textContent = note;
    CHAPTER_META.forEach((c) => {
      $("rl2-ch-" + c.key).textContent = "—";
      $("rl2-ch-" + c.key).nextElementSibling.textContent = "";
      $("rl2-bar-" + c.key).style.width = "0%";
      $("rl2-line-" + c.key).textContent = "选满两人后生成";
      $("rl2-desc-" + c.key).textContent = "分数来自双人合盘算法";
      $("rl2-dhead-" + c.key).textContent = c.title + " · " + c.tag;
      $("rl2-dbody-" + c.key).innerHTML = "<p>选满两人后，这里按双方命盘生成详解。</p>";
    });
    $("rl2-note").textContent =
      "* 从档案中选满两人（需出生时辰）后，按双人合盘算法生成；未选满不出分。";
  }

  function render() {
    const items = fillOptions();
    const pa = items[sel.a] || null, pb = items[sel.b] || null;
    if (!pa || !pb) {
      personCard("a", null, pa, sel.a);
      personCard("b", null, pb, sel.b);
      clearScores(items.length < 2
        ? "档案不足两人：先到「我的 · 档案」添加两人（需出生时辰），再回来选满生成报告。"
        : "选满两人后生成报告，未选满不出分。");
      return;
    }
    if (sel.a === sel.b) {
      personCard("a", null, pa, sel.a);
      personCard("b", null, pb, sel.b);
      clearScores("甲乙不能是同一档案，请为乙方另选一人。");
      return;
    }
    if (!usable(pa) || !usable(pb)) {
      personCard("a", null, pa, sel.a);
      personCard("b", null, pb, sel.b);
      clearScores((!usable(pa) ? "甲方" : "乙方")
        + "时辰不详：合盘需要双方出生时辰，补全档案时辰后再生成。");
      return;
    }
    let r;
    try {
      r = analyze(pa, pb);
    } catch (e) {
      personCard("a", null, pa, sel.a);
      personCard("b", null, pb, sel.b);
      clearScores("排盘失败，请核对两人出生日期与时辰。");
      return;
    }
    result = r;
    const [na, nb] = [pa, pb].map((p, i) => p.name || "档案 " + ([sel.a, sel.b][i] + 1));
    personCard("a", r.people[0], pa, sel.a);
    personCard("b", r.people[1], pb, sel.b);
    $("rl2-badge").textContent = "合盘生成";
    $("rl2-picker-note").textContent = "已按双人合盘算法生成：紫微合参 + 八字喜用互补 "
      + r.covered + "/16。";
    $("rl2-total").textContent = r.score;
    $("rl2-total-unit").textContent = "分";
    $("rl2-arc-grade").textContent = gradeOf(r.score) + " · 梅影相随";
    $("rl2-ring").setAttribute("aria-label",
      "缘分契合度 " + r.score + " 分，" + gradeOf(r.score));

    const dayWx = r.people.map((x) => TG_WX[x.core.dayPillar.gan]);
    const dayRel = dayWx[0] === dayWx[1] ? "日主同气"
      : wxSheng(dayWx[0]) === dayWx[1] || wxSheng(dayWx[1]) === dayWx[0]
        ? "日主相生" : "日主相克";
    const favOf = (x) => [x.core.xy?.yongShen, x.core.xy?.xiShen].filter(Boolean).join("、");
    const chapters = [
      {
        meta: CHAPTER_META[0], score: r.scores[1],
        line: lineOf(r.scores[1], ["彼此映照 心意相通", "互有回响 渐入佳境", "回响偏弱 需多表达", "映照不足 宜慢热经营"]),
        desc: "双向映照 " + r.scores[1] + " 分<br>" + dayRel,
        subs: [["甲方映照乙方", r.dirs[0].echo], ["乙方映照甲方", r.dirs[1].echo],
          ["命宫星性", r.scores[0]]],
        body: [
          esc(na) + "夫妻宫主星「" + esc(effective(r.people[0].chart, 2).join("、") || "借对宫")
            + "」在" + esc(nb) + "命盘落" + palaceOrder[r.dirs[0].mirror[0].at] + "；"
            + esc(nb) + "夫妻宫主星「" + esc(effective(r.people[1].chart, 2).join("、") || "借对宫")
            + "」在" + esc(na) + "命盘落" + palaceOrder[r.dirs[1].mirror[0].at]
            + "。落命宫为强映照，落三方为助力，落对宫为互补课题。",
          "两人" + dayRel + "（" + dayWx.join(" · ") + "），八字喜用互补覆盖 "
            + r.covered + "/16：" + esc(na) + "喜" + favOf(r.people[0]) + "，"
            + esc(nb) + "喜" + favOf(r.people[1]) + "。",
        ],
      },
      {
        meta: CHAPTER_META[1], score: r.scores[3],
        line: lineOf(r.scores[3], ["四化流通 话语投机", "沟通顺畅 少有隔阂", "偶有卡点 说清即好", "忌星入局 宜缓不宜急"]),
        desc: "四化流动 " + r.scores[3] + " 分<br>禄权科忌互参",
        subs: [["甲方四化入乙方", r.dirs[0].flow], ["乙方四化入甲方", r.dirs[1].flow],
          ["命宫星性", r.scores[0]]],
        body: [
          esc(na) + "生年四化入" + esc(nb) + "命盘："
            + r.dirs[0].flight.map((f) => f.star + "化" + f.k + "落" + palaceOrder[f.at]).join("、") + "。",
          esc(nb) + "生年四化入" + esc(na) + "命盘："
            + r.dirs[1].flight.map((f) => f.star + "化" + f.k + "落" + palaceOrder[f.at]).join("、")
            + "。化禄、化科落命宫三方利沟通，化忌落处是两人最容易卡住的话题。",
        ],
      },
      {
        meta: CHAPTER_META[2], score: r.scores[2],
        line: lineOf(r.scores[2], ["双宫明润 前程可期", "根基稳固 共同规划", "稳中求进 宜定小目标", "双宫承压 先稳后进"]),
        desc: "夫妻福德双宫 " + r.scores[2] + " 分<br>喜用互补 " + r.covered + "/16",
        subs: [[na.slice(0, 4) + "夫妻宫", r.tones[0][0]], [nb.slice(0, 4) + "夫妻宫", r.tones[1][0]],
          ["福德宫均值", mean([r.tones[0][1], r.tones[1][1]])]],
        body: [
          esc(na) + "夫妻宫 " + r.tones[0][0] + " 分、福德宫 " + r.tones[0][1] + " 分；"
            + esc(nb) + "夫妻宫 " + r.tones[1][0] + " 分、福德宫 " + r.tones[1][1]
            + " 分（吉星、四化加分，煞星、化忌减分）。",
          "长远相处看双宫根基与喜用互补：覆盖 " + r.covered + "/16，"
            + (r.covered >= 6 ? "互补较足，适合一起做长线规划。"
              : r.covered >= 3 ? "互补适中，共同目标越具体越稳。"
                : "互补偏少，更需要把分工与期待说在前面。"),
        ],
      },
    ];
    chapters.forEach((c) => {
      $("rl2-ch-" + c.meta.key).textContent = c.score;
      $("rl2-ch-" + c.meta.key).nextElementSibling.textContent = "分";
      $("rl2-bar-" + c.meta.key).style.width = c.score + "%";
      $("rl2-line-" + c.meta.key).textContent = c.line;
      $("rl2-desc-" + c.meta.key).innerHTML = c.desc;
      $("rl2-dhead-" + c.meta.key).textContent =
        c.meta.title + " · " + c.meta.tag + " " + c.score + "分";
      $("rl2-dbody-" + c.meta.key).innerHTML =
        c.body.map((t) => "<p>" + t + "</p>").join("")
        + '<ul class="rl2-subs">'
        + c.subs.map(([name, v]) =>
          "<li><span>" + esc(name) + '</span><span class="rl2-bar" aria-hidden="true">'
          + '<i style="width:' + v + '%"></i></span><b>' + v + "</b></li>").join("")
        + "</ul>"
        + '<p class="rl2-ph">* 分数与详解由双方命盘按合盘算法生成，仅供参考</p>';
    });
    const weakest = chapters.reduce((m, c) => (c.score < m.score ? c : m), chapters[0]);
    const adviceDesc = {
      love: "先补「感情」：多一些陪伴，把惦记落在日常小事上",
      talk: "先补「沟通」：不急于争对错，先复述对方的意思",
      future: "先补「未来」：共定小目标，一起旅行、存钱计划",
    };
    $("rl2-advice-list").innerHTML = ADVICE.map(([img, title, desc], i) =>
      '<li><img src="' + A + img + '" alt="" aria-hidden="true"><div><b>' + title
      + "</b><span>" + (CHAPTER_META[i].key === weakest.meta.key
        ? adviceDesc[weakest.meta.key] : desc) + "</span></div></li>").join("");
    $("rl2-note").textContent = "* 总分与双人合盘页同一算法（紫微合参四项加权），"
      + "章节分取其对应分项；仅供参考，缘分贵在珍惜与经营。";
  }

  $("rl2-sel-a").addEventListener("change", (e) => { sel.a = Number(e.target.value); render(); });
  $("rl2-sel-b").addEventListener("change", (e) => { sel.b = Number(e.target.value); render(); });

  /* ---- interactions ---- */
  panel.querySelector(".rl2-back").addEventListener("click", () => switchTab("more"));
  panel.querySelector(".rl2-ai").addEventListener("click", () => {
    if (!window.openDepth) return;
    if (!result) {
      window.openDepth("双人关系报告尚未选满两人，缺少双方命盘资料，"
        + "请先说明生成关系报告需要补充的内容。");
      return;
    }
    const items = readProfiles().items;
    const names = [items[sel.a], items[sel.b]]
      .map((p, i) => (p?.name || "档案 " + ([sel.a, sel.b][i] + 1)));
    window.openDepth("请从传统文化角度，解读这份双人关系报告："
      + names.join(" 与 ") + "，缘分契合度 " + result.score + " 分（" + gradeOf(result.score)
      + "），感情（双向映照）" + result.scores[1] + " 分、沟通（四化流动）" + result.scores[3]
      + " 分、未来（夫妻福德双宫）" + result.scores[2] + " 分，八字喜用互补覆盖 "
      + result.covered + "/16。结合双方命盘谈相处建议。");
  });
  $("rl2-save").addEventListener("click", (e) => {
    if (!result) { status("选满两人生成报告后再收藏"); return; }
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(on));
    status(on ? "已收藏本页报告" : "已取消收藏");
  });
  $("rl2-share").addEventListener("click", async () => {
    if (!result) { status("选满两人生成报告后再分享"); return; }
    const data = {
      title: "双人关系报告 · 梅下亭",
      text: "双人关系报告：缘分契合度 " + result.score + " 分（" + gradeOf(result.score) + "）",
      url: location.href,
    };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(data.text + " " + data.url);
        status("分享文案已复制");
      } else status("当前浏览器不支持分享");
    } catch (e) {
      if (e?.name !== "AbortError") status("分享未完成");
    }
  });

  const open = new Set();
  function syncChapters() {
    CHAPTER_META.forEach((c) => {
      $("rl2-detail-" + c.key).hidden = !open.has(c.key);
      const btn = panel.querySelector('[data-ch="' + c.key + '"]');
      btn.setAttribute("aria-expanded", String(open.has(c.key)));
      btn.textContent = open.has(c.key) ? "收起详解 ‹" : "查看详解 ›";
    });
    const all = open.size === CHAPTER_META.length;
    $("rl2-all").textContent = all ? "收起全部 ‹" : "查看全部 ›";
    $("rl2-all").setAttribute("aria-expanded", String(all));
  }
  panel.querySelectorAll("[data-ch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.ch;
      if (open.has(key)) open.delete(key);
      else open.add(key);
      syncChapters();
      if (open.has(key))
        $("rl2-detail-" + key).scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  });
  $("rl2-all").addEventListener("click", () => {
    if (open.size === CHAPTER_META.length) open.clear();
    else CHAPTER_META.forEach((c) => open.add(c.key));
    syncChapters();
  });

  render();
  /* profiles may change elsewhere; refresh whenever the panel opens */
  new MutationObserver(() => {
    if (panel.classList.contains("active")) render();
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });

  /* ---- explore page 双人关系报告 entry opens this panel ---- */
  window.openRelation2 = () => { render(); switchTab("relation"); };
  const isEntry = (el) => {
    const card = el.closest?.("#directory .catalog.previews article");
    if (!card) return false;
    const alt = card.querySelector("img")?.alt || "";
    return alt.includes("双人关系报告") || alt === "Relationships"
      || [...card.parentElement.children].indexOf(card) === 2;
  };
  document.addEventListener("click", (e) => {
    if (isEntry(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      window.openRelation2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (["Enter", " "].includes(e.key) && isEntry(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      window.openRelation2();
    }
  }, true);
})();
