var ZIWEI_PALACE_NAMES = [
  "命宫",
  "兄弟",
  "夫妻",
  "子女",
  "财帛",
  "疾厄",
  "迁移",
  "交友",
  "官禄",
  "田宅",
  "福德",
  "父母",
];
var ZIWEI_NAYIN_SEQ = [
  "金",
  "金",
  "火",
  "火",
  "木",
  "木",
  "土",
  "土",
  "金",
  "金",
  "火",
  "火",
  "水",
  "水",
  "土",
  "土",
  "金",
  "金",
  "木",
  "木",
  "水",
  "水",
  "土",
  "土",
  "火",
  "火",
  "木",
  "木",
  "水",
  "水",
  "金",
  "金",
  "火",
  "火",
  "木",
  "木",
  "土",
  "土",
  "金",
  "金",
  "火",
  "火",
  "水",
  "水",
  "土",
  "土",
  "金",
  "金",
  "木",
  "木",
  "水",
  "水",
  "土",
  "土",
  "火",
  "火",
  "木",
  "木",
  "水",
  "水",
];
var ZIWEI_FOUR_TRANSFORM = {
  甲: { 禄: "廉贞", 权: "破军", 科: "武曲", 忌: "太阳" },
  乙: { 禄: "天机", 权: "天梁", 科: "紫微", 忌: "太阴" },
  丙: { 禄: "天同", 权: "天机", 科: "文昌", 忌: "廉贞" },
  丁: { 禄: "太阴", 权: "天同", 科: "天机", 忌: "巨门" },
  戊: { 禄: "贪狼", 权: "太阴", 科: "右弼", 忌: "天机" },
  己: { 禄: "武曲", 权: "贪狼", 科: "天梁", 忌: "文曲" },
  庚: { 禄: "太阳", 权: "武曲", 科: "太阴", 忌: "天同" },
  辛: { 禄: "巨门", 权: "太阳", 科: "文曲", 忌: "文昌" },
  壬: { 禄: "天梁", 权: "紫微", 科: "左辅", 忌: "武曲" },
  癸: { 禄: "破军", 权: "巨门", 科: "太阴", 忌: "贪狼" },
};
var ZIWEI_STAR_TEXT = {
  紫微: "尊贵、统筹与领导；重格局，也重掌控感",
  天机: "思考、策划与变化；宜用专业换取主动权",
  太阳: "外显、担当与照耀；适合公开表达和承担责任",
  武曲: "执行、理财与决断；重效率、结果与纪律",
  天同: "福气、协调与享受；宜在稳定关系中发挥长处",
  廉贞: "原则、欲望与边界；成败常在取舍和自律",
  天府: "资源、守成与管理；擅长整合资源、稳步积累",
  太阴: "细腻、财库与内在安全；重视长期储蓄和情感",
  贪狼: "人缘、才艺与欲望；机会多但要避免过度分散",
  巨门: "口才、辨析与是非；说话留余地才能化阻力",
  天相: "协调、公信与服务；在制度和团队中更易显能",
  天梁: "庇护、原则与长者缘；宜承担专业判断和责任",
  七杀: "魄力、竞争与突破；先立纪律再谈速度",
  破军: "改革、拆旧与重启；适合在变化中重建秩序",
  文昌: "文书、学习与表达",
  文曲: "审美、才艺与沟通",
  左辅: "助力、协作与贵人",
  右弼: "协调、支持与人脉",
};
function ziweiSexagenaryIndex(gan, zhi) {
  for (var i = 0; i < 60; i++) if (TIAN_GAN[i % 10] === gan && DI_ZHI[i % 12] === zhi) return i;
  return 0;
}
function ziweiAddStar(stars, idx, name) {
  if (!stars[idx]) stars[idx] = [];
  if (stars[idx].indexOf(name) < 0) stars[idx].push(name);
}
function ziweiStarListText(list) {
  return (
    (list || [])
      .map(function (s) {
        return s;
      })
      .join("、") || "—"
  );
}
var ZIWEI_AUX_STAR_TEXT = {
  左辅: { kind: "吉", desc: "主助力、协作与贵人，适合借团队放大专业能力。" },
  右弼: { kind: "吉", desc: "主协调、包容与暗中扶持，人际关系中常有回旋余地。" },
  天魁: { kind: "吉", desc: "主明贵人与提携，关键阶段容易遇到愿意点拨的人。" },
  天钺: { kind: "吉", desc: "主暗贵人与解围，困局中常能获得资源或消息。" },
  禄存: { kind: "吉", desc: "主稳定收入、积累与守成，宜以长期复利替代短线冒进。" },
  天马: { kind: "动", desc: "主迁动、差旅与跨域机会，动中求财但要管理节奏。" },
  龙池: { kind: "吉", desc: "主才艺、名声与审美表达，适合内容、文化或展示型工作。" },
  凤阁: { kind: "吉", desc: "主文采、证书与作品呈现，越能沉淀作品越容易被看见。" },
  红鸾: { kind: "喜", desc: "主情感缘分与人气上升，关系宜真诚推进、勿只看氛围。" },
  天喜: { kind: "喜", desc: "主喜庆、合作与社交回暖，适合在轻松场合建立信任。" },
  天德: { kind: "吉", desc: "主宽解、贵人和缓冲，遇到冲突时留有善意更容易转圜。" },
  月德: { kind: "吉", desc: "主柔性助力与人情修复，适合以沟通和耐心化解小阻力。" },
};
function ziweiBuildAuxStars(yearGan, yearZhi, month) {
  var out = {};
  for (var ai = 0; ai < 12; ai++) out[ai] = [];
  function put(idx, name) {
    idx = ((idx % 12) + 12) % 12;
    if (out[idx].indexOf(name) < 0) out[idx].push(name);
  }
  put((4 + month - 1) % 12, "左辅");
  put((10 - month + 1 + 120) % 12, "右弼");
  var g = TIAN_GAN.indexOf(yearGan);
  var kuiMap = { 0: 1, 4: 1, 6: 1, 1: 0, 5: 0, 2: 11, 3: 11, 8: 3, 9: 3, 7: 5 };
  var yueMap = { 0: 7, 4: 7, 6: 7, 1: 8, 5: 8, 2: 9, 3: 9, 8: 5, 9: 5, 7: 2 };
  put(kuiMap[g] == null ? 1 : kuiMap[g], "天魁");
  put(yueMap[g] == null ? 7 : yueMap[g], "天钺");
  var luMap = { 0: 2, 1: 3, 2: 5, 3: 6, 4: 5, 5: 6, 6: 8, 7: 9, 8: 11, 9: 0 };
  put(luMap[g] == null ? 0 : luMap[g], "禄存");
  var yz = DI_ZHI.indexOf(yearZhi);
  var horse =
    yz === 0 || yz === 4 || yz === 8
      ? 2
      : yz === 2 || yz === 6 || yz === 10
        ? 8
        : yz === 3 || yz === 7 || yz === 11
          ? 5
          : 11;
  put(horse, "天马");
  put((4 + Math.max(0, month - 1)) % 12, "龙池");
  put((10 - Math.max(0, month - 1) + 120) % 12, "凤阁");
  var hongMap = { 0: 3, 1: 2, 2: 1, 3: 0, 4: 11, 5: 10, 6: 9, 7: 8, 8: 7, 9: 6, 10: 5, 11: 4 };
  put(hongMap[yz] == null ? 3 : hongMap[yz], "红鸾");
  put((hongMap[yz] + 6) % 12, "天喜");
  put((month + 2) % 12, "天德");
  put((month + 8) % 12, "月德");
  return out;
}
var ziweiKongOffsets = [0, 1, 3, 4, 5, 8];
var kOffsets = ziweiKongOffsets;
function ziweiAllStars(chart, idx) {
  var a = chart.stars && chart.stars[idx] ? chart.stars[idx].slice() : [];
  var b = chart.auxStars && chart.auxStars[idx] ? chart.auxStars[idx] : [];
  b.forEach(function (s) {
    if (a.indexOf(s) < 0) a.push(s);
  });
  return a;
}
function ziweiClamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}
function ziweiStarWeight(name) {
  var good = {
    紫微: 8,
    天府: 8,
    天相: 6,
    天梁: 6,
    天同: 5,
    太阳: 5,
    太阴: 5,
    武曲: 6,
    文昌: 4,
    文曲: 4,
    左辅: 4,
    右弼: 4,
    天魁: 5,
    天钺: 5,
    禄存: 5,
    天德: 4,
    月德: 4,
    红鸾: 4,
    天喜: 4,
    龙池: 3,
    凤阁: 3,
    天马: 2,
  };
  var caution = { 七杀: -3, 破军: -3, 巨门: -2, 廉贞: -2, 贪狼: -1 };
  return good[name] || caution[name] || 0;
}
function ziweiAnnualSeries(chart, count) {
  var rows = [],
    n = count || 10,
    now = chart.currentYear;
  for (var i = 0; i < n; i++) {
    var year = now + i,
      yp = getYearPillar(year),
      annualBranch = DI_ZHI.indexOf(yp.zhi);
    var palaceIdx = (chart.mingIdx - annualBranch + 12) % 12,
      stars = ziweiAllStars(chart, annualBranch),
      four = ZIWEI_FOUR_TRANSFORM[yp.gan] || {};
    var score = 55;
    stars.forEach(function (s) {
      score += ziweiStarWeight(s);
    });
    Object.keys(four).forEach(function (k) {
      if (stars.indexOf(four[k]) >= 0) score += k === "禄" ? 12 : k === "权" ? 7 : k === "科" ? 6 : -11;
    });
    var age = chart.age + i,
      dxIndex = ziweiClamp(Math.floor((age - chart.daXian[0].startAge) / 10), 0, 11),
      dx = chart.daXian[dxIndex];
    if (dx) dx.index === annualBranch ? (score += 5) : null;
    var tone = score >= 76 ? "顺势" : score <= 46 ? "需守" : "平稳";
    rows.push({
      year: year,
      age: age,
      pillar: yp.gan + yp.zhi,
      branch: yp.zhi,
      branchIdx: annualBranch,
      palaceIdx: palaceIdx,
      palace: ZIWEI_PALACE_NAMES[(chart.mingIdx - annualBranch + 12) % 12],
      stars: stars,
      four: four,
      score: ziweiClamp(Math.round(score), 35, 92),
      tone: tone,
    });
  }
  return rows;
}
function ziweiMonthSeries(chart, year) {
  var yp = getYearPillar(year),
    rows = [];
  for (var m = 1; m <= 12; m++) {
    var mp = getMonthPillar(yp.gan, m),
      branch = DI_ZHI.indexOf(mp.zhi),
      idx = (chart.mingIdx - branch + 12) % 12,
      stars = ziweiAllStars(chart, branch),
      score = 52;
    stars.forEach(function (s) {
      score += ziweiStarWeight(s) * 0.55;
    });
    rows.push({
      month: m,
      pillar: mp.gan + mp.zhi,
      palace: ZIWEI_PALACE_NAMES[idx],
      score: ziweiClamp(Math.round(score), 35, 90),
    });
  }
  return rows;
}
function ziweiMoonPhase(date) {
  var synodic = 29.530588853,
    known = Date.UTC(2e3, 0, 6, 18, 14);
  var age = ((date.getTime() - known) / 864e5) % synodic;
  if (age < 0) age += synodic;
  var phase = age / synodic,
    illum = (1 - Math.cos(Math.PI * 2 * phase)) / 2;
  var names =
    phase < 0.03 || phase >= 0.97
      ? "朔（新月）"
      : phase < 0.22
        ? "娥眉月"
        : phase < 0.28
          ? "上弦"
          : phase < 0.47
            ? "盈凸月"
            : phase < 0.53
              ? "望（满月）"
              : phase < 0.72
                ? "亏凸月"
                : phase < 0.78
                  ? "下弦"
                  : "残月";
  return {
    age: age,
    phase: phase,
    name: names,
    illumination: Math.round(illum * 100),
    angle: Math.round(phase * 3600) / 10,
  };
}
function ziweiStarDegreeMap(chart) {
  var arr = [],
    seen = {};
  for (var idx = 0; idx < 12; idx++) {
    var list = ziweiAllStars(chart, idx);
    list.forEach(function (star, si) {
      if (seen[star]) return;
      seen[star] = true;
      arr.push({
        star: star,
        palace: ZIWEI_PALACE_NAMES[(chart.mingIdx - idx + 12) % 12],
        degree: (idx * 30 + si * 5 + chart.lunar.lunarDay * 1.7) % 360,
        kind: ZIWEI_AUX_STAR_TEXT[star] ? "辅星" : "主星",
      });
    });
  }
  return arr.slice(0, 26);
}
function ziweiCycleSvg(rows) {
  var w = 720,
    h = 190,
    padL = 34,
    padR = 18,
    padT = 18,
    padB = 32,
    innerW = w - padL - padR,
    innerH = h - padT - padB;
  var pts = rows.map(function (r, i) {
    var x = padL + (rows.length === 1 ? innerW / 2 : (innerW * i) / (rows.length - 1)),
      y = padT + innerH * (1 - (r.score - 35) / (92 - 35));
    return { x: x, y: y, r: r };
  });
  var line = pts
      .map(function (p) {
        return p.x.toFixed(1) + "," + p.y.toFixed(1);
      })
      .join(" "),
    area = padL + "," + (padT + innerH) + " " + line + " " + (padL + innerW) + "," + (padT + innerH);
  return (
    '<div class="ziwei-cycle-wrap" tabindex="0" role="region" aria-label="流年周期"><svg class="ziwei-cycle-svg" viewBox="0 0 ' +
    w +
    " " +
    h +
    '" role="img" aria-label="流年周期趋势图"><line class="axis" x1="' +
    padL +
    '" y1="' +
    (padT + innerH) +
    '" x2="' +
    (padL + innerW) +
    '" y2="' +
    (padT + innerH) +
    '"/><polygon class="area" points="' +
    area +
    '"/><polyline class="line" points="' +
    line +
    '"/>' +
    pts
      .map(function (p) {
        return (
          '<circle class="dot" cx="' +
          p.x +
          '" cy="' +
          p.y +
          '" r="4"/><text x="' +
          p.x +
          '" y="' +
          (p.y - 9) +
          '" text-anchor="middle">' +
          p.r.score +
          '</text><text x="' +
          p.x +
          '" y="' +
          (h - 11) +
          '" text-anchor="middle">' +
          p.r.year +
          "</text>"
        );
      })
      .join("") +
    "</svg></div>"
  );
}
function ziweiStarWheel(chart) {
  var list = ziweiStarDegreeMap(chart),
    html = '<div class="ziwei-wheel"><div class="ziwei-wheel-center">周天星度<br>命盘示意</div>';
  list.slice(0, 16).forEach(function (x) {
    var deg = Math.round(x.degree);
    html +=
      '<div class="ziwei-wheel-node" style="--deg:' +
      deg +
      'deg"><b>' +
      htmlEscape(x.star) +
      "</b></div>";
  });
  return (
    html +
    '</div><div class="ziwei-kicker">星度按命盘十二地支宫位映射为 0–360° 的结构示意，用于观察星曜聚散；它不是现代天文学的实际观测星位。</div>'
  );
}
function ziweiFourDetails(chart) {
  var themes = {
    禄: "资源、收入与可持续获得",
    权: "行动、责任与决策权",
    科: "名声、考试与专业认可",
    忌: "卡点、误会与需要修正的惯性",
  };
  var advice = {
    禄: "把优势变成可复用的流程，避免只靠运气。",
    权: "先厘清边界与责任，再扩大影响范围。",
    科: "以作品、证据和长期学习换取信任。",
    忌: "降低情绪化反应，重要事项保留书面记录。",
  };
  return Object.keys(chart.four).map(function (k) {
    var star = chart.four[k],
      idx = -1;
    for (var i = 0; i < 12; i++) {
      if ((chart.stars[i] || []).indexOf(star) >= 0) {
        idx = i;
        break;
      }
    }
    return {
      key: k,
      star: star,
      palace: idx < 0 ? "未落主宫" : ZIWEI_PALACE_NAMES[(chart.mingIdx - idx + 12) % 12],
      theme: themes[k],
      text: star + "在本命盘承担“" + k + "”的主题：" + themes[k] + "。" + advice[k],
    };
  });
}
function ziweiSection(title, body, open) {
  return (
    '<details class="ziwei-rich-section"' +
    (open ? " open" : "") +
    "><summary>" +
    title +
    '</summary><div class="ziwei-rich-body">' +
    body +
    "</div></details>"
  );
}
function ziweiInterpretation(chart, series, timeCtx) {
  var ming = ziweiAllStars(chart, chart.mingIdx),
    mingNames = ming.length ? ming.join("、") : "辅星组合";
  function palaceText(name, offset, positive, caution) {
    var idx = (chart.mingIdx + offset + 12) % 12,
      ss = ziweiAllStars(chart, idx),
      names = ss.length ? ss.join("、") : "当前主星较简";
    return (
      "<p><strong>" +
      name +
      "（" +
      DI_ZHI[idx] +
      "宫）</strong> 以 " +
      names +
      " 为主要象意。" +
      positive +
      " " +
      caution +
      "</p>"
    );
  }
  var summary =
    "<p>本盘命宫在<strong>" +
    DI_ZHI[chart.mingIdx] +
    "宫</strong>，身宫在<strong>" +
    DI_ZHI[chart.shenIdx] +
    "宫</strong>，属<strong>" +
    chart.wuxingJu +
    "</strong>。命宫星曜为 " +
    mingNames +
    "，整体呈现“先建立方法、再扩大影响”的人生节奏：早期适合学习与试错，中段依靠专业、信用和稳定关系累积成果。</p><p>当前虚岁 " +
    chart.age +
    "，大限落在<strong>" +
    chart.daXian[chart.dxIndex].palace +
    "</strong>，本年流年宫为<strong>" +
    series[0].palace +
    "</strong>。以下内容依据安星诀、三方四正与年干四化作结构化象义解读，重点是帮助你做规划，不把任何一项当作绝对结论。</p>";
  var personality =
    "<p>命宫的 " +
    mingNames +
    " 组合，通常让你在观察、决策和表达之间形成自己的节奏。你不太适合被单一标签限制，更适合把兴趣整理为方法，把经验沉淀为可被别人信任的能力。</p><p>优势在于能够在关键节点承担责任、处理复杂信息，并通过稳定的交付赢得长期合作；需要留意的是，当外部变化太快时容易同时开启多个目标，建议每个阶段只保留一到两个主线，并用时间表收束执行。</p>";
  var love = palaceText(
    "夫妻宫",
    2,
    "关系中重视价值观、沟通质量与共同成长，成熟后更容易形成稳定互相支持的伴侣模式。",
    "建议把期待说清楚，遇到分歧先谈事实与边界，不用冷处理测试对方。",
  );
  var wealth = palaceText(
    "财帛宫",
    4,
    "财运更适合走专业收入、长期项目与稳健积累，先建立现金流，再考虑弹性配置。",
    "不宜因短期情绪追涨杀跌，涉及投资、借贷或担保时应以现实合同和风险承受力为准。",
  );
  var career = palaceText(
    "官禄宫",
    8,
    "事业适合在制度、专业、管理、研究、内容或需要协调资源的岗位中逐步上升。",
    "遇到权责不清时先确认目标、权限与交付标准，能显著减少无效消耗。",
  );
  var health = palaceText(
    "疾厄宫",
    5,
    "身心状态与作息、压力管理和长期习惯高度相关，规律运动、睡眠和体检比临时补救更有效。",
    "本段仅作生活管理提示，出现持续不适应及时咨询合格医疗人员。",
  );
  var social = palaceText(
    "交友宫",
    7,
    "人际中容易吸引有能力、信息灵通或愿意共同做事的人，合作关系宜以透明分工保持长久。",
    "对新关系先观察兑现承诺的能力，少用口头热情代替实际边界。",
  );
  var timeline =
    '<div class="ziwei-timeline">' +
    chart.daXian
      .slice(0, 8)
      .map(function (d, i) {
        var ss = ziweiAllStars(chart, d.index);
        return (
          '<div class="ziwei-timeline-row ' +
          (i === chart.dxIndex ? "current" : "") +
          '"><span>' +
          d.startAge +
          "–" +
          d.endAge +
          "岁</span><span>" +
          d.palace +
          "</span><span>" +
          ziweiStarListText(ss) +
          ' <em class="ziwei-score">' +
          (i === chart.dxIndex ? "当前大限" : "阶段主题") +
          "</em></span></div>"
        );
      })
      .join("") +
    '</div><p class="ziwei-note">大限是十年主题，不等于每一年都同样强弱；判断具体事件仍需结合流年、流月和现实选择。</p>';
  var rec =
    '<div class="ziwei-card-grid"><div class="ziwei-mini-card"><h5>把优势变成作品</h5><p>围绕命宫主星选择长期主题，用作品、证书或可复用流程累积专业信用。</p></div><div class="ziwei-mini-card"><h5>先稳现金流</h5><p>把收入、储蓄、保障分层管理，避免用单次机会替代长期计划。</p></div><div class="ziwei-mini-card"><h5>关系要有边界</h5><p>重要合作提前确认分工、时间与退出机制，善意与规则同时存在。</p></div><div class="ziwei-mini-card"><h5>用节律养状态</h5><p>固定睡眠、运动和复盘时间，长期稳定比短期冲刺更能放大好运。</p></div></div>';
  var four = ziweiFourDetails(chart)
    .map(function (x) {
      return (
        '<div class="ziwei-mini-card"><h5>化' +
        x.key +
        " · " +
        x.star +
        "</h5><p>落 " +
        x.palace +
        "。" +
        x.text +
        "</p></div>"
      );
    })
    .join("");
  var aux = Object.keys(ZIWEI_AUX_STAR_TEXT)
    .map(function (name) {
      var places = [];
      for (var i = 0; i < 12; i++) {
        if ((chart.auxStars[i] || []).indexOf(name) >= 0)
          places.push(ZIWEI_PALACE_NAMES[(chart.mingIdx - i + 12) % 12]);
      }
      var t = ZIWEI_AUX_STAR_TEXT[name];
      return (
        '<div class="ziwei-mini-card"><h5>' +
        name +
        " · " +
        t.kind +
        " · " +
        (places.join("、") || "未落盘") +
        "</h5><p>" +
        t.desc +
        "</p></div>"
      );
    })
    .join("");
  var annualTable =
    '<div class="ziwei-table-wrap"><table class="ziwei-table"><thead><tr><th>年份</th><th>虚岁</th><th>干支</th><th>流年宫</th><th>趋势</th><th>分值</th></tr></thead><tbody>' +
    series
      .map(function (r, i) {
        return (
          "<tr" +
          (i === 0 ? ' style="background:rgba(183,68,55,.08)"' : "") +
          "><td>" +
          r.year +
          "</td><td>" +
          r.age +
          "</td><td>" +
          r.pillar +
          "</td><td>" +
          r.palace +
          "</td><td>" +
          r.tone +
          "</td><td>" +
          r.score +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody></table></div>";
  var monthRows = ziweiMonthSeries(chart, chart.currentYear);
  var monthTable =
    '<h5 style="margin:14px 0 6px;color:var(--accent-red);">' +
    chart.currentYear +
    ' 流月（节气月）</h5><div class="ziwei-table-wrap"><table class="ziwei-table"><thead><tr><th>月序</th><th>月柱</th><th>流月宫</th><th>提示分</th></tr></thead><tbody>' +
    monthRows
      .map(function (r) {
        return (
          "<tr><td>" +
          r.month +
          "月</td><td>" +
          r.pillar +
          "</td><td>" +
          r.palace +
          "</td><td>" +
          r.score +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody></table></div>";
  var first = series[0];
  var moonDate = timeCtx && timeCtx.birthDt ? timeCtx.birthDt : new Date();
  var moon = ziweiMoonPhase(moonDate),
    moonBody =
      '<div class="ziwei-moon"><div class="ziwei-moon-icon" style="opacity:' +
      (0.55 + moon.illumination / 220) +
      '"></div><div class="ziwei-moon-meta"><div>月相：<strong>' +
      moon.name +
      "</strong></div><div>月龄：" +
      moon.age.toFixed(1) +
      " 天 · 照明率：" +
      moon.illumination +
      "%</div><div>月日黄经示意：" +
      moon.angle.toFixed(1) +
      "°</div></div></div><p>月相是出生时刻的天文节律提示，不直接决定吉凶；可把它当作观察情绪、作息和阶段感受的辅助维度。</p>";
  return (
    '<div class="ziwei-rich-report">' +
    ziweiSection(
      "流年周期图",
      ziweiCycleSvg(series) +
        '<p class="ziwei-note">趋势分值综合流年宫位、主辅星和当年四化命中情况，属于传统象义模型的结构化提示，不代表确定概率。</p>',
      true,
    ) +
    ziweiSection("月相", moonBody, true) +
    ziweiSection("周天星度图", ziweiStarWheel(chart), true) +
    ziweiSection("十二福星（十二辅星）", '<div class="ziwei-card-grid">' + aux + "</div>", true) +
    ziweiSection(
      "四化解析",
      '<div class="ziwei-card-grid">' +
        four +
        '</div><p class="ziwei-note">禄、权、科、忌是同一颗星在不同功能上的偏向；“忌”更像需要持续修正的课题，并非简单等同于坏事。</p>',
      true,
    ) +
    ziweiSection("命格综述", summary, true) +
    ziweiSection("星象性格", personality, true) +
    ziweiSection("星象良缘", love, true) +
    ziweiSection("星分财运", wealth, true) +
    ziweiSection("官禄事业", career, true) +
    ziweiSection("健康概况", health, true) +
    ziweiSection("人际关系", social, true) +
    ziweiSection("人生轨迹", timeline, true) +
    ziweiSection("大限 · 流年 · 流月", annualTable + monthTable, true) +
    ziweiSection(
      "命格总结",
      rec +
        '<p class="ziwei-note">综合建议：以本命优势做长期主线，以大限观察阶段重点，以流年作为年度复盘坐标。涉及医疗、投资、婚姻和职业重大决策，请同时使用现实信息与专业意见。</p>',
      true,
    ) +
    "</div>"
  );
}
function calculateZiwei() {
  if (!M27.ready("ziwei")) return;
  var year = parseInt(document.getElementById("ziwei-year").value);
  var month = parseInt(document.getElementById("ziwei-month").value);
  var day = parseInt(document.getElementById("ziwei-day").value);
  if (!isValidYMD(year, month, day)) {
    showToast("⚠ 日期无效：" + year + "年" + month + "月没有" + day + "日");
    return;
  }
  var clockEl = document.getElementById("ziwei-clock"),
    minuteEl = document.getElementById("ziwei-minute");
  var clock = clockEl ? parseInt(clockEl.value) : 12,
    minute = minuteEl ? parseInt(minuteEl.value) : 0;
  if (isNaN(clock)) clock = 12;
  if (isNaN(minute)) minute = 0;
  var lngEl = document.getElementById("ziwei-lng"),
    lngText = lngEl ? String(lngEl.value || "").trim() : "";
  var useTrueSolar = !!(
    document.getElementById("ziwei-use-true-solar") &&
    document.getElementById("ziwei-use-true-solar").checked
  );
  var lng = lngText === "" ? null : parseFloat(lngText);
  if (!lngText) useTrueSolar = false;
  if (useTrueSolar && (isNaN(lng) || lng < -180 || lng > 180)) {
    showToast("⚠ 使用真太阳时请填写 -180 至 180 的出生地经度");
    return;
  }
  var timeCtx = normalizeBaziTime(year, month, day, clock, minute, useTrueSolar, lng);
  var hourIdx = timeCtx.hourIdx,
    calcDate = new Date(year, month - 1, day);
  if (timeCtx.dayShift) calcDate.setDate(calcDate.getDate() + timeCtx.dayShift);
  if (timeCtx.realClock === 23) calcDate.setDate(calcDate.getDate() + 1);
  var gender = document.getElementById("ziwei-gender").value;
  var lunar = solarToLunar(calcDate.getFullYear(), calcDate.getMonth() + 1, calcDate.getDate());
  var chart = ziweiBuildChart(
    lunar,
    hourIdx,
    gender,
    calcDate.getFullYear() + "-" + (calcDate.getMonth() + 1) + "-" + calcDate.getDate(),
  );
  var stars = chart.stars,
    mingIdx = chart.mingIdx;
  var chartCoords = {
    5: [1, 1],
    6: [1, 2],
    7: [1, 3],
    8: [1, 4],
    4: [2, 1],
    9: [2, 4],
    3: [3, 1],
    10: [3, 4],
    2: [4, 1],
    1: [4, 2],
    0: [4, 3],
    11: [4, 4],
  };
  var chartHtml =
    '<div class="ziwei-chart" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(4,minmax(78px,auto));gap:5px;margin-top:10px;">';
  for (var bi = 0; bi < 12; bi++) {
    var coord = chartCoords[bi],
      palaceIdx = (mingIdx - bi + 12) % 12,
      pname = ZIWEI_PALACE_NAMES[palaceIdx];
    var isMing = bi === mingIdx,
      isShen = bi === chart.shenIdx,
      ss = stars[bi] || [],
      aux = (chart.auxStars[bi] || []).filter(function (s) {
        return ss.indexOf(s) < 0;
      });
    var trans = [];
    Object.keys(chart.four).forEach(function (k) {
      if (ss.concat(aux).indexOf(chart.four[k]) >= 0) trans.push(k + chart.four[k]);
    });
    chartHtml +=
      '<div style="grid-column:' +
      coord[1] +
      ";grid-row:" +
      coord[0] +
      ";padding:6px;border:1px solid " +
      (isMing ? "var(--accent-red)" : "var(--border-color)") +
      ';border-radius:8px;background:var(--bg-card);font-size:11px;line-height:1.5;">' +
      '<div style="color:' +
      (isMing ? "var(--accent-red)" : "var(--accent-navy)") +
      ';font-weight:700;">' +
      pname +
      (isMing ? " · 命" : "") +
      (isShen ? " · 身" : "") +
      "</div>" +
      '<div style="color:var(--text-muted);">' +
      ((chart.palaceStems && chart.palaceStems[bi]) || "") +
      DI_ZHI[bi] +
      "</div>" +
      '<div style="color:var(--text-primary);">' +
      ziweiStarListText(ss) +
      "</div>" +
      (aux.length
        ? '<div style="color:var(--accent-gold);font-size:10px;">辅：' +
          ziweiStarListText(aux) +
          "</div>"
        : "") +
      (trans.length ? '<div style="color:var(--accent-red);">' + trans.join(" ") + "</div>" : "") +
      "</div>";
  }
  var currentPalace = ZIWEI_PALACE_NAMES[(mingIdx - chart.annualIdx + 12) % 12];
  var currentStars = chart.palaceStars(chart.annualIdx);
  chartHtml +=
    '<div style="grid-column:2 / 4;grid-row:2 / 4;border:1px dashed var(--border-color);border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px;color:var(--text-secondary);"><strong style="color:var(--accent-gold);">紫微斗数命盘</strong><span style="margin-top:6px;">命宫：' +
    DI_ZHI[mingIdx] +
    " · 身宫：" +
    DI_ZHI[chart.shenIdx] +
    "</span><span>本年流年落 " +
    currentPalace +
    "（" +
    DI_ZHI[chart.annualIdx] +
    "）</span></div></div>";
  var mingStars = chart.palaceStars(mingIdx),
    mingText = mingStars
      .filter(function (s) {
        return ZIWEI_STAR_TEXT[s];
      })
      .map(function (s) {
        return s + "：" + ZIWEI_STAR_TEXT[s];
      })
      .join("；");
  if (!mingText) mingText = "命宫主星组合较简，建议结合三方四正和流年四化综合判断。";
  var dx = chart.daXian[chart.dxIndex],
    annualFour = ZIWEI_FOUR_TRANSFORM[chart.currentYearPillar.gan] || {};
  var dxPalaceStars = chart.palaceStars(dx.index);
  var daXianHtml = chart.daXian
    .map(function (d, i) {
      return (
        '<span class="tag ' +
        (i === chart.dxIndex ? "tag-red" : "tag-gold") +
        '" style="margin:2px;display:inline-block;">' +
        d.palace +
        " " +
        d.startAge +
        "-" +
        d.endAge +
        "岁" +
        (i === chart.dxIndex ? " ◀" : "") +
        "</span>"
      );
    })
    .join("");
  var fourHtml = Object.keys(chart.four)
    .map(function (k) {
      return '<span class="tag tag-gold" style="margin:2px;">' + k + "：" + chart.four[k] + "</span>";
    })
    .join("");
  var annualFourHtml = Object.keys(annualFour)
    .map(function (k) {
      return '<span class="tag tag-red" style="margin:2px;">' + k + "：" + annualFour[k] + "</span>";
    })
    .join("");
  var annualSeries = ziweiAnnualSeries(chart, 10);
  var richReport = report24(chart) + ziweiInterpretation(chart, annualSeries, timeCtx);
  document.getElementById("ziwei-content").innerHTML =
    (!lngText
      ? '<p role="status" style="font-weight:700;color:var(--accent-red);border:1px solid currentColor;padding:10px;margin-bottom:12px">⚠ ' +
        (document.documentElement.lang === "en"
          ? "No longitude entered. Clock time used without true solar correction."
          : "未填出生地经度，按钟表时间排盘，未做真太阳时校正。") +
        "</p>"
      : "") +
    '<div class="result-grid"><div class="result-item"><div class="label">农历</div><div class="value">' +
    (lunar.isLeap ? "闰" : "") +
    lunar.lunarYear +
    "年 " +
    lunar.lunarMonth +
    "月" +
    lunar.lunarDay +
    "日</div></div>" +
    '<div class="result-item"><div class="label">五行局</div><div class="value">' +
    chart.wuxingJu +
    "</div></div>" +
    '<div class="result-item"><div class="label">命宫 / 身宫</div><div class="value">' +
    chart.mingGan +
    DI_ZHI[chart.mingIdx] +
    " / " +
    DI_ZHI[chart.shenIdx] +
    "</div></div>" +
    '<div class="result-item"><div class="label">当前大限</div><div class="value">' +
    dx.palace +
    " · " +
    dx.startAge +
    "-" +
    dx.endAge +
    "岁</div></div>" +
    '<div class="result-item"><div class="label">真太阳时</div><div class="value">' +
    (useTrueSolar
      ? baziPad2(timeCtx.realClock) +
        ":" +
        baziPad2(timeCtx.realMin) +
        " · " +
        SHICHEN_NAMES[hourIdx] +
        "时"
      : "未启用 · " + baziPad2(clock) + ":" + baziPad2(minute)) +
    "</div></div></div>" +
    '<p class="ziwei-note" style="margin-top:10px;">' +
    htmlEscape(timeCtx.note) +
    "</p>" +
    chartHtml +
    '<div class="ink-stroke"></div><h4 style="letter-spacing:2px;color:var(--accent-red);">命宫主星</h4><p style="line-height:2;text-indent:2em;">' +
    mingText +
    "</p>" +
    '<p style="line-height:2;color:var(--text-secondary);">当前大限落 <strong>' +
    dx.palace +
    "</strong>，主星：" +
    ziweiStarListText(dxPalaceStars) +
    "；本年流年落 <strong>" +
    currentPalace +
    "</strong>，主星：" +
    ziweiStarListText(currentStars) +
    "。</p>" +
    '<h4 style="letter-spacing:2px;color:var(--accent-navy);margin-top:12px;">本命四化（' +
    chart.yearPillar.gan +
    '年）</h4><div style="line-height:2;">' +
    fourHtml +
    "</div>" +
    '<h4 style="letter-spacing:2px;color:var(--accent-navy);margin-top:12px;">' +
    chart.currentYear +
    "年流年四化（" +
    chart.currentYearPillar.gan +
    '年）</h4><div style="line-height:2;">' +
    annualFourHtml +
    "</div>" +
    '<h4 style="letter-spacing:2px;color:var(--accent-red);margin-top:12px;">十年大限轴</h4><div style="line-height:2.2;">' +
    daXianHtml +
    "</div>" +
    '<p style="margin-top:10px;line-height:2;color:var(--text-secondary);text-indent:2em;">当前虚岁' +
    chart.age +
    "，大限顺逆为" +
    (chart.forward ? "阳男阴女顺行" : "阴男阳女逆行") +
    "。流年提示仅表示宫位与四化的传统象义，需结合现实选择，不作确定性承诺。</p>" +
    '<p style="text-align:center;color:var(--text-muted);font-size:12px;margin-top:8px;">※ 紫微斗数流派在闰月、起限与四化表上存在差异，本模块展示安星诀基础盘口径。</p>' +
    richReport;
  M27.zi(chart, mingText, timeCtx.note, year, month, day);
  saveHistory("ziwei", {
    year: year,
    month: month,
    day: day,
    clock: clock,
    minute: minute,
    lng: lng,
    useTrueSolar: useTrueSolar,
    hourIdx: hourIdx,
    gender: gender,
    summary: chart.wuxingJu + " · 命宫" + DI_ZHI[chart.mingIdx] + " · 当前" + dx.palace + "大限",
  });
  showResult("ziwei-result");
  showToast("紫微斗数命盘推算完成！");
}
function scoreName() {
  var name = document.getElementById("name-input").value.trim();
  if (!name) {
    showToast("请输入姓名！");
    return;
  }
  if (name.length < 2) {
    showToast("请输入完整姓名（至少2个汉字）！");
    return;
  }
  var year = parseInt(document.getElementById("name-year").value) || 0;
  var chineseChars = checkNameText(name).chars || [];
  if (chineseChars.length === 0) {
    showToast("请输入中文姓名！");
    return;
  }
  var nameGrid = calcNameFiveGrid(chineseChars);
  function getCharWuxing(char) {
    return getNameCharInfo(char).wx;
  }
  var wxNameCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  chineseChars.forEach(function (ch) {
    wxNameCount[getCharWuxing(ch)] += 1;
  });
  var tianGe = nameGrid.tian;
  var renGe = nameGrid.ren;
  var diGe = nameGrid.di;
  var waiGe = nameGrid.wai;
  var zongGe = nameGrid.zong;
  var baziBonus = 0,
    xiShen = "",
    yongShen = "",
    suggestion = "";
  if (year >= 1900 && year <= 2100) {
    var yearPillar2 = getYearPillar(year);
    var dayWx2 = TG_WX[yearPillar2.gan];
    xiShen = wxShengWo(dayWx2);
    yongShen = wxKe(dayWx2) || wxSheng(xiShen);
    baziBonus = (wxNameCount[xiShen] || 0) * 5 + (wxNameCount[yongShen] || 0) * 3;
    suggestion = "八字日主" + dayWx2 + "，喜" + xiShen + "用" + yongShen + "。";
  }
  var nameLengthScore =
    chineseChars.length === 2
      ? 13
      : chineseChars.length === 3
        ? 15
        : chineseChars.length === 4
          ? 10
          : chineseChars.length === 1
            ? 6
            : 8;
  var wxKeys = Object.keys(wxNameCount).filter(function (k) {
    return wxNameCount[k] > 0;
  });
  var wxBalance = wxKeys.length === 1 ? 3 : wxKeys.length === 2 ? 8 : wxKeys.length === 3 ? 13 : 10;
  var wxShengBonus = 0;
  for (var ci = 0; ci < chineseChars.length - 1; ci++) {
    if (wxSheng(getCharWuxing(chineseChars[ci])) === getCharWuxing(chineseChars[ci + 1]))
      wxShengBonus += 5;
  }
  wxShengBonus = Math.min(10, wxShengBonus);
  var wxKePenalty = 0;
  for (var cj = 0; cj < chineseChars.length - 1; cj++) {
    if (wxKe(getCharWuxing(chineseChars[cj])) === getCharWuxing(chineseChars[cj + 1])) wxKePenalty += 5;
  }
  wxKePenalty = Math.min(10, wxKePenalty);
  var sancaiScore = 0;
  if (wxSheng(WU_XING[tianGe % 5]) === WU_XING[renGe % 5]) sancaiScore += 5;
  if (wxSheng(WU_XING[renGe % 5]) === WU_XING[diGe % 5]) sancaiScore += 4;
  if (wxSheng(WU_XING[tianGe % 5]) === WU_XING[diGe % 5]) sancaiScore += 3;
  var baziBonusFinal = year >= 1900 ? Math.min(18, baziBonus) : 0;
  var biliScore = 0;
  var luckyNums = [
    1, 3, 5, 6, 7, 8, 11, 13, 15, 16, 17, 18, 21, 23, 24, 25, 29, 31, 32, 33, 35, 37, 39, 41, 45, 47, 48,
    52, 63, 65, 67, 73, 81,
  ];
  [tianGe, renGe, diGe, zongGe].forEach(function (num) {
    if (luckyNums.indexOf(num % 81) >= 0) biliScore += 2;
  });
  var totalScore =
    30 +
    nameLengthScore +
    wxBalance +
    wxShengBonus -
    wxKePenalty +
    sancaiScore +
    baziBonusFinal +
    biliScore;
  totalScore = Math.min(95, Math.max(20, totalScore));
  var grade, gradeColor, gradeDesc;
  if (totalScore >= 88) {
    grade = "大吉";
    gradeColor = "#c9a44b";
    gradeDesc = "姓名五行搭配极佳，与命理高度契合。";
  } else if (totalScore >= 75) {
    grade = "吉";
    gradeColor = "#4a8a5a";
    gradeDesc = "姓名五行搭配良好，对运势有正面助益。";
  } else if (totalScore >= 62) {
    grade = "中吉";
    gradeColor = "#6a9ac8";
    gradeDesc = "姓名搭配尚可，可进一步优化。";
  } else if (totalScore >= 48) {
    grade = "小吉";
    gradeColor = "#a08050";
    gradeDesc = "姓名基本协调，建议微调。";
  } else if (totalScore >= 35) {
    grade = "平";
    gradeColor = "#b44a3a";
    gradeDesc = "姓名协调度一般，建议结合八字优化。";
  } else {
    grade = "欠佳";
    gradeColor = "#c03030";
    gradeDesc = "姓名搭配不佳，建议改名或取字补救。";
  }
  document.getElementById("name-score-circle").innerHTML = totalScore;
  document.getElementById("name-score-circle").style.color = gradeColor;
  var nameCharLib = {
    金: ["钰", "锦", "铭", "钦", "鑫", "铉", "锐", "钧", "银", "锡", "钊", "镇", "铎", "钟", "铮"],
    木: ["林", "森", "桐", "柏", "栋", "梓", "楠", "枫", "榆", "棠", "梧", "榛", "栩", "楷", "槿"],
    水: ["涵", "沐", "泽", "洋", "澜", "清", "潇", "渊", "沛", "淳", "溢", "滢", "澈", "濡", "瀚"],
    火: ["炎", "烨", "焱", "煜", "烁", "炜", "灿", "炅", "焓", "烜", "炽", "煊", "燚", "晗", "晟"],
    土: ["垚", "坤", "培", "峰", "岩", "坚", "圳", "埭", "墨", "磊", "嵩", "岚", "峻", "屹", "野"],
  };
  var recommendChars = "";
  if (xiShen) recommendChars = (nameCharLib[xiShen] || []).slice(0, 8).join("、");
  var detailHtml =
    '<div style="text-align:center;margin:8px 0;">' +
    '<span class="tag tag-red" style="font-size:16px;padding:4px 16px;">' +
    grade +
    "</span>" +
    '<p style="margin-top:8px;color:' +
    gradeColor +
    ';">' +
    gradeDesc +
    "</p>" +
    "</div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:2px;color:var(--accent-navy);">三才五格</h4>' +
    '<div class="result-grid">' +
    '<div class="result-item"><div class="label">天格</div><div class="value">' +
    tianGe +
    "画</div></div>" +
    '<div class="result-item"><div class="label">人格</div><div class="value">' +
    renGe +
    "画</div></div>" +
    '<div class="result-item"><div class="label">地格</div><div class="value">' +
    diGe +
    "画</div></div>" +
    '<div class="result-item"><div class="label">外格</div><div class="value">' +
    waiGe +
    "画</div></div>" +
    '<div class="result-item"><div class="label">总格</div><div class="value">' +
    zongGe +
    "画</div></div>" +
    '<div class="result-item"><div class="label">五行分布</div><div class="value" style="font-size:12px;">' +
    WU_XING.map(function (wx) {
      return wx + ":" + wxNameCount[wx];
    }).join(" ") +
    "</div></div>" +
    "</div>";
  if (year >= 1900) {
    detailHtml +=
      '<p style="margin-top:12px;text-align:center;color:var(--text-secondary);font-size:13px;">' +
      suggestion +
      "姓名含 " +
      (wxNameCount[xiShen] || 0) +
      " 个喜神字、" +
      (wxNameCount[yongShen] || 0) +
      " 个用神字。</p>";
  }
  if (recommendChars) {
    detailHtml +=
      '<div class="ink-stroke"></div>' +
      '<h4 style="text-align:center;letter-spacing:2px;color:var(--accent-gold);"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-star"/></svg> 起名/改名建议</h4>' +
      '<p style="line-height:2;text-align:center;">建议在名字中加入<strong>' +
      xiShen +
      "</strong>属性的字，可参考：</p>" +
      '<p style="text-align:center;font-size:18px;font-family:KaiTi,serif;letter-spacing:4px;color:var(--accent-red);margin:8px 0;">' +
      recommendChars +
      "</p>";
  }
  document.getElementById("name-detail").innerHTML = detailHtml;
  saveHistory("name", { name: name, year: year, summary: name + " · " + totalScore + "分 · " + grade });
  showResult("name-result");
  showToast("姓名评分：" + totalScore + "分 (" + grade + ")");
}
