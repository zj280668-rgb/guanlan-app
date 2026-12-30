/* Folk date-choosing （民俗择日/择吉） assembled from approved mockup
   (zeri C new): hero landscape + calligraphy, AI-card side art, rank-card
   mountain/cloud and tip-card ornaments cropped from the mockup into
   assets/zeri2/, layout follows the mockup, five-tab dock and AI banner
   are the existing site ones. Real data: scans the next 30 days
   (range button cycles 30/60/90) with the existing almanac source
   (lunar getDayYi/getDayJi/getDayJiShen/getDayXiongSha/值神黄黑道，
   same as Day44/almanac.js) and ranks the top 3 per matter; scoring
   formula is stated in the page note. The explore page 民俗择日 card
   opens this panel. */
(() => {
  if (document.getElementById("panel-zeri")) return;
  const A = "assets/zeri2/";

  /* ---- 事项 -> 黄历宜忌词（与 almanac.js/Day44 同源 lunar 宜忌） ---- */
  const MATTERS = {
    jiaqu: ["嫁娶", ["嫁娶", "订盟", "纳采", "会亲友"]],
    kaiye: ["开业", ["开市", "交易", "立券", "纳财", "挂匾"]],
    dongtu: ["动土", ["动土", "修造", "起基", "上梁", "竖柱"]],
    chuxing: ["出行", ["出行", "赴任", "移徙"]],
    qianyue: ["签约", ["立券", "交易", "纳财", "订盟"]],
    ruzhai: ["入宅", ["入宅", "移徙", "安床", "安门"]],
    banjia: ["搬家", ["移徙", "入宅", "安床"]],
    dingmeng: ["订盟", ["订盟", "纳采", "会亲友"]],
    jisi: ["祭祀", ["祭祀", "祈福", "求嗣", "斋醮"]],
  };
  const MAIN = ["jiaqu", "kaiye", "dongtu", "chuxing", "qianyue"];
  const EXTRA = ["ruzhai", "banjia", "dingmeng", "jisi"];
  const ICONS = {
    jiaqu: '<circle cx="9" cy="15" r="5.5"/><path d="m9 9.5-2.5-4h5Z"/>',
    kaiye: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5a2.6 2.6 0 0 0 5.2 0 2.6 2.6 0 0 0 5.6 0 2.6 2.6 0 0 0 5.2 0M5.5 13v7h13v-7M9.5 20v-4h5v4"/>',
    dongtu: '<path d="m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    chuxing: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    qianyue: '<path d="M15.5 4.5 19.5 8.5 9 19l-4.5 1L5.5 15.5Z"/><path d="m13.5 6.5 4 4"/>',
    ruzhai: '<path d="m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5"/><circle cx="12" cy="14.5" r="2.4"/>',
    banjia: '<path d="M3 8h11v9H3zM14 11h3.5L21 14.5V17h-7"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="17" cy="18.5" r="1.8"/>',
    dingmeng: '<path d="M12 20.5C5 15.5 3 11.8 3 8.6 3 5.9 5 4 7.4 4c1.8 0 3.5 1 4.6 2.6C13.1 5 14.8 4 16.6 4 19 4 21 5.9 21 8.6c0 3.2-2 6.9-9 11.9Z"/>',
    jisi: '<path d="M12 3c1 3.5-2.5 4.5-2.5 7a2.5 2.5 0 0 0 5 0c0-1-.5-1.8-1-2.5 2 1.2 3 3 3 5a4.5 4.5 0 0 1-9 0c0-4 3.5-5.5 4.5-9.5Z"/><path d="M5 21h14"/>',
  };
  const chip = (key) =>
    '<button type="button" class="zr2-chip" data-matter="' + key + '" aria-pressed="false">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[key] + "</svg>"
    + MATTERS[key][0] + "</button>";

  /* ---- live date line over the hero crop (mockup sample date covered) ---- */
  const now = new Date();
  const hour = now.getHours();
  const phase = hour < 5 ? "夜阑" : hour < 9 ? "晨光" : hour < 12 ? "晴昼"
    : hour < 17 ? "午后" : hour < 20 ? "薄暮" : "入夜";
  let yearLine = "", gzLine = "";
  try {
    const lunar = Solar.fromDate(now).getLunar();
    yearLine = lunar.getYearInGanZhiExact() + "年";
    gzLine = lunar.getMonthInGanZhiExact() + "月 " + lunar.getDayInGanZhiExact()
      + "日 · " + phase;
  } catch (e) { /* static fallback below */ }
  const dateLine = now.getFullYear() + "年" + (now.getMonth() + 1) + "月"
    + now.getDate() + "日 星期" + "日一二三四五六"[now.getDay()];

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-zeri";
  panel.setAttribute("aria-label", "民俗择日（黄历实算）");

  panel.innerHTML =
    '<header class="zr2-hero">'
    + '<img src="' + A + 'bg-top.webp" alt="" width="1088" height="602">'
    + '<h2 class="zr2-sr">择吉 · 观天时 · 知人事</h2>'
    + '<button type="button" class="zr2-back" aria-label="返回观澜">‹</button>'
    + '<div class="zr2-today"><b>' + (yearLine || "观澜阁") + ' <span aria-hidden="true">⌄</span></b>'
    + "<span>" + dateLine + "</span>"
    + (gzLine ? "<span>" + gzLine + "</span>" : "")
    + "</div></header>"

    + '<section class="zr2-ai-card"><div class="zr2-ai-text">'
    + "<h3><em>AI</em> 智能择吉</h3>"
    + "<p>结合八字 · 干支 · 黄道吉日</p><p>为您甄选专属好日子</p>"
    + '<button type="button" class="zr2-ai-btn" id="zr2-ai-go">立即测算 ›</button>'
    + "</div></section>"

    + '<div class="zr2-secthead"><h3>择事类型</h3>'
    + '<button type="button" id="zr2-all" aria-expanded="false">全部 ›</button></div>'
    + '<div class="zr2-chips" role="group" aria-label="择事类型">'
    + MAIN.map(chip).join("")
    + '<button type="button" class="zr2-chip zr2-more" id="zr2-more" aria-expanded="false">更多</button>'
    + "</div>"
    + '<div class="zr2-chips zr2-extra" id="zr2-extra" hidden>'
    + EXTRA.map(chip).join("") + "</div>"

    + '<div class="zr2-month"><span class="zr2-month-label" id="zr2-month-label">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v4m8-4v4"/></svg>'
    + "未来30天</span><i aria-hidden=\"true\"></i>"
    + '<button type="button" id="zr2-range">近30天 ›</button></div>'

    + '<div class="zr2-secthead zr2-rankhead"><div><h3>吉日排行榜</h3>'
    + "<small>AUSPICIOUS DATES</small></div>"
    + '<span class="zr2-sample">✦ 黄历实算 · 近30天</span></div>'
    + '<ol class="zr2-list" id="zr2-list"></ol>'

    + '<button type="button" class="zr2-tip" id="zr2-tip">'
    + "<strong>择吉小贴士 <span aria-hidden=\"true\">◇</span></strong>"
    + "<span>古人云：日子宜忌，事半功倍。</span>"
    + "<span>结合个人八字，效果更佳 ›</span>"
    + '<img src="' + A + 'seal-tip.webp" alt="" width="48" height="84"></button>'

    + '<button type="button" class="zr2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'
    + '<p class="zr2-note">* 黄历实算：扫描未来30天（可切60/90天）通书宜忌计分——'
    + "基础55，宜本事项+15、宜相关事项每项+4（上限+12），忌本/相关事项-25，"
    + "黄道+5/黑道-5，吉神每位+1（上限+6）、凶煞每位-1（上限-6）；"
    + "未结合个人八字冲煞，重要日子请再核对。民俗参考，不构成建议。</p>";

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  /* ---- state + rendering ---- */
  const $ = (id) => panel.querySelector("#" + id);
  let matter = "jiaqu";
  const CROWN = '<svg class="zr2-crown" viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="m3 18 1.5-9L9 13l3-7 3 7 4.5-4L21 18Z"/><path d="M4 21h16"/></svg>';
  const ring = (score) => {
    const c = 2 * Math.PI * 30;
    return '<svg class="zr2-ring" viewBox="0 0 68 68" aria-hidden="true">'
      + '<circle cx="34" cy="34" r="30" class="zr2-ring-track"/>'
      + '<circle cx="34" cy="34" r="30" class="zr2-ring-arc" stroke-dasharray="'
      + (c * 0.78 * score / 100).toFixed(1) + " " + c.toFixed(1) + '"/></svg>';
  };

  let rangeDays = 30;
  let ranked = [];
  /* 未来 N 天黄历实算：宜忌/吉神/凶煞/值神均取 lunar（同 almanac.js） */
  function scan() {
    const [label, terms] = MATTERS[matter];
    const today = new Date();
    const out = [];
    for (let i = 0; i < rangeDays; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const l = Solar.fromYmdHms(d.getFullYear(), d.getMonth() + 1, d.getDate(), 12, 0, 0).getLunar();
      const yi = l.getDayYi(), ji = l.getDayJi();
      const good = l.getDayJiShen(), bad = l.getDayXiongSha();
      const hitYi = terms.filter((x) => yi.includes(x));
      const hitJi = terms.filter((x) => ji.includes(x));
      let score = 55
        + (hitYi.includes(terms[0]) ? 15 : 0)
        + Math.min(12, hitYi.filter((x) => x !== terms[0]).length * 4)
        - (hitJi.length ? 25 : 0)
        + (l.getDayTianShenLuck() === "吉" ? 5 : -5)
        + Math.min(6, good.length)
        - Math.min(6, bad.length);
      score = Math.max(35, Math.min(98, Math.round(score)));
      out.push({
        d, l, yi, ji, good, bad, hitYi, hitJi, score,
        date: d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日",
        week: "星期" + "日一二三四五六"[d.getDay()],
        lunar: "农历" + (l.getMonth() < 0 ? "闰" : "") + l.getMonthInChinese() + "月"
          + l.getDayInChinese() + " · " + l.getMonthInGanZhiExact() + "月 "
          + l.getDayInGanZhiExact() + "日",
        shen: "值神" + l.getDayTianShen() + " · " + l.getDayTianShenType()
          + (good.length ? " · 吉神 " + good.slice(0, 2).join("·") : "")
          + " · 冲" + l.getDayChongShengXiao() + "煞" + l.getDaySha(),
      });
    }
    out.sort((a, b) => b.score - a.score || a.d - b.d);
    ranked = out.slice(0, 3);
    return { label, terms, anyYi: out.some((x) => x.hitYi.length) };
  }

  function render() {
    const { label, anyYi } = scan();
    const today = new Date();
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + rangeDays - 1);
    const fmtD = (d) => (d.getMonth() + 1) + "月" + d.getDate() + "日";
    const labelEl = $("zr2-month-label");
    const textNode = [...labelEl.childNodes].find((n) => n.nodeType === 3);
    if (textNode) textNode.textContent =
      today.getFullYear() + "年" + fmtD(today) + " – " + fmtD(end) + " · 未来" + rangeDays + "天";
    panel.querySelector(".zr2-sample").textContent =
      "✦ 黄历实算 · 近" + rangeDays + "天" + (anyYi ? "" : " · 本段无宜" + label + "之日");
    $("zr2-list").innerHTML = ranked.map((r, i) => {
      const yiShow = [...r.hitYi, ...r.yi.filter((x) => !r.hitYi.includes(x))].slice(0, 4);
      const jiShow = [...r.hitJi, ...r.ji.filter((x) => !r.hitJi.includes(x))].slice(0, 4);
      return '<li><button type="button" class="zr2-card' + (i === 0 ? " zr2-first" : "")
      + '" data-rank="' + i + '" aria-label="吉日第' + (i + 1) + "名 " + r.date
      + " " + label + "吉日指数" + r.score + '（黄历实算）">'
      + '<span class="zr2-rank">' + CROWN + "<b>0" + (i + 1) + "</b>"
      + (i === 0
        ? '<img class="zr2-zuiji" src="' + A + 'seal-zuiji.webp" alt="最吉" width="74" height="122">'
        : "")
      + "</span>"
      + '<span class="zr2-main"><span class="zr2-date">' + r.date
      + " <small>" + r.week + "</small></span>"
      + '<span class="zr2-lunar">' + r.lunar + "</span>"
      + '<span class="zr2-shen">' + r.shen + "</span>"
      + '<span class="zr2-yiji"><span class="zr2-pill"><i class="zr2-yi">宜</i>'
      + (yiShow.join(" · ") || "诸事不宜") + '</span><span class="zr2-pill"><i class="zr2-ji">忌</i>'
      + (jiShow.join(" · ") || "无")
      + "</span></span></span>"
      + '<span class="zr2-score">' + ring(r.score) + "<b>" + r.score + "</b>"
      + "<small>吉日指数</small></span>"
      + (i > 0 ? '<span class="zr2-arrow" aria-hidden="true">→</span>' : "")
      + "</button></li>";
    }).join("");
    panel.querySelectorAll(".zr2-chip[data-matter]").forEach((el) => {
      const on = el.dataset.matter === matter;
      el.classList.toggle("on", on);
      el.setAttribute("aria-pressed", String(on));
    });
  }

  function askAI(topic) {
    if (window.openDepth) window.openDepth(
      "请从传统文化角度，解读民俗择日中「" + MATTERS[matter][0] + "」的吉日宜忌与"
      + topic + "。以下是未来" + rangeDays + "天按通书宜忌实算的前三名："
      + ranked.map((r, i) => "第" + (i + 1) + "名 " + r.date + "（" + r.lunar
        + "，指数" + r.score + "，" + r.shen + "，宜" + r.yi.slice(0, 6).join("、")
        + "，忌" + r.ji.slice(0, 6).join("、") + "）").join("；")
      + "。请说明计分口径的限度，未结合个人八字冲煞时需要补充什么。");
  }

  panel.querySelectorAll(".zr2-chip[data-matter]").forEach((el) => {
    el.addEventListener("click", () => { matter = el.dataset.matter; render(); });
  });
  const toggleExtra = () => {
    const extra = $("zr2-extra");
    extra.hidden = !extra.hidden;
    $("zr2-more").setAttribute("aria-expanded", String(!extra.hidden));
    $("zr2-all").setAttribute("aria-expanded", String(!extra.hidden));
    $("zr2-all").textContent = extra.hidden ? "全部 ›" : "收起 ‹";
  };
  $("zr2-more").addEventListener("click", toggleExtra);
  $("zr2-all").addEventListener("click", toggleExtra);

  const ranges = [30, 60, 90];
  let range = 0;
  $("zr2-range").addEventListener("click", (e) => {
    range = (range + 1) % ranges.length;
    rangeDays = ranges[range];
    e.currentTarget.textContent = "近" + rangeDays + "天 ›";
    render();
  });

  $("zr2-list").addEventListener("click", (e) => {
    const card = e.target.closest(".zr2-card");
    if (card) askAI("第" + (Number(card.dataset.rank) + 1) + "名吉日");
  });
  $("zr2-ai-go").addEventListener("click", () => askAI("智能择吉"));
  $("zr2-tip").addEventListener("click", () => askAI("择吉小贴士"));
  panel.querySelector(".zr2-ai").addEventListener("click", () => askAI("吉日排行榜"));
  panel.querySelector(".zr2-back").addEventListener("click", () => switchTab("more"));

  render();

  /* ---- explore page 民俗择日 entry opens this panel ---- */
  window.openZeri2 = () => { render(); switchTab("zeri"); };
  const isZeriEntry = (target) => {
    const art = target.closest?.("#directory .previews article");
    if (!art) return false;
    const alt = art.querySelector("img")?.alt || "";
    return alt === "民俗择日" || alt === "Date choice";
  };
  document.addEventListener("click", (e) => {
    if (isZeriEntry(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("zeri");
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isZeriEntry(e.target) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      switchTab("zeri");
    }
  }, true);
})();
