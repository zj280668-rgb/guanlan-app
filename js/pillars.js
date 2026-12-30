var JIANG_XING = {
  寅: "午",
  午: "午",
  戌: "午",
  申: "子",
  子: "子",
  辰: "子",
  巳: "酉",
  酉: "酉",
  丑: "酉",
  亥: "卯",
  卯: "卯",
  未: "卯",
};
var YANG_REN = {
  甲: "卯",
  乙: "寅",
  丙: "午",
  丁: "巳",
  戊: "午",
  己: "巳",
  庚: "酉",
  辛: "申",
  壬: "子",
  癸: "亥",
};
function getShenSha2(dayGan, dayZhi, yearZhi, allZhis, monthZhi, allGans) {
  var result = getShenSha(dayGan, dayZhi, yearZhi, allZhis, monthZhi, allGans);
  function add(name, zhi, desc, kind) {
    if (zhi && allZhis.indexOf(zhi) >= 0)
      result.push({ name: name, zhi: zhi, desc: desc, kind: kind || "neutral" });
  }
  var jx = JIANG_XING[yearZhi] || JIANG_XING[dayZhi];
  add("将星", jx, "掌权领众，有领导威仪", "good");
  var yr = YANG_REN[dayGan];
  add("羊刃", yr, "刚猛果决，性烈宜制，利武贵", "bad");
  var groupOf = function (z) {
    if ("申子辰".indexOf(z) >= 0) return "水";
    if ("寅午戌".indexOf(z) >= 0) return "火";
    if ("亥卯未".indexOf(z) >= 0) return "木";
    if ("巳酉丑".indexOf(z) >= 0) return "金";
    return "";
  };
  var g = groupOf(yearZhi) || groupOf(dayZhi);
  var jieSha = { 水: "巳", 火: "亥", 木: "申", 金: "寅" };
  var wangShen = { 水: "亥", 火: "巳", 木: "寅", 金: "申" };
  add("劫煞", jieSha[g], "主突发、竞争与破耗，宜守规则", "bad");
  add("亡神", wangShen[g], "主心神与谋略，过旺则多疑反复", "bad");
  var guMap = {
    亥子丑: { gu: "寅", gua: "戌" },
    寅卯辰: { gu: "巳", gua: "丑" },
    巳午未: { gu: "申", gua: "辰" },
    申酉戌: { gu: "亥", gua: "未" },
  };
  Object.keys(guMap).some(function (k) {
    if (k.indexOf(yearZhi) >= 0) {
      add("孤辰", guMap[k].gu, "主独立，宜经营内在定力", "bad");
      add("寡宿", guMap[k].gua, "主晚熟与孤高，宜经营关系", "bad");
      return true;
    }
    return false;
  });
  var dayGZ = dayGan + dayZhi;
  if (["庚辰", "庚戌", "壬辰", "戊戌"].indexOf(dayGZ) >= 0)
    add("魁罡", dayZhi, "魁罡临日，刚烈果决，宜以纪律化锋芒", "neutral");
  if (
    ["甲辰", "乙巳", "丙申", "丁亥", "戊戌", "己丑", "庚辰", "辛巳", "壬申", "癸亥"].indexOf(dayGZ) >= 0
  )
    add("十恶大败", dayZhi, "传统日柱煞名，理财与承诺宜更谨慎", "bad");
  var jy = {
    甲: "辰",
    乙: "巳",
    丙: "未",
    丁: "申",
    戊: "未",
    己: "申",
    庚: "戌",
    辛: "亥",
    壬: "丑",
    癸: "寅",
  };
  add("金舆", jy[dayGan], "主车舆、器用与生活享受", "good");
  return result;
}
function getPillarShenSha(pillars) {
  var out = [[], [], [], []];
  var seen = [{}, {}, {}, {}];
  if (!pillars || pillars.length < 3) return out;
  var yearP = pillars[0],
    monthP = pillars[1],
    dayP = pillars[2];
  var dayGan = dayP.gan,
    dayZhi = dayP.zhi,
    yearZhi = yearP.zhi,
    monthZhi = monthP.zhi;
  var allGans = pillars.map(function (p) {
    return p.gan;
  });
  function addAt(idx, name, desc, kind, basis) {
    if (idx < 0 || idx > 3 || seen[idx][name]) return;
    seen[idx][name] = true;
    out[idx].push({
      name: name,
      desc: desc,
      kind: kind || "neutral",
      basis: basis || "",
      pillarIndex: idx,
      zhi: pillars[idx].zhi,
      gan: pillars[idx].gan,
    });
  }
  function values(v) {
    return Array.isArray(v) ? v : v ? [v] : [];
  }
  function unique(arr) {
    var s = {},
      r = [];
    (arr || []).forEach(function (v) {
      if (v && !s[v]) {
        s[v] = true;
        r.push(v);
      }
    });
    return r;
  }
  function addByZhi(name, targets, desc, kind, basis) {
    var set = {};
    unique(values(targets)).forEach(function (z) {
      set[z] = true;
    });
    pillars.forEach(function (p, i) {
      if (set[p.zhi]) addAt(i, name, desc, kind, basis);
    });
  }
  function addByGan(name, targets, desc, kind, basis) {
    var set = {};
    unique(values(targets)).forEach(function (g) {
      set[g] = true;
    });
    pillars.forEach(function (p, i) {
      if (set[p.gan]) addAt(i, name, desc, kind, basis);
    });
  }
  function addByToken(name, token, desc, kind, basis) {
    if (!token) return;
    if (TIAN_GAN.indexOf(token) >= 0) addByGan(name, token, desc, kind, basis);
    else addByZhi(name, token, desc, kind, basis);
  }
  function targetsFromRefs(map) {
    return unique([map[yearZhi], map[dayZhi]]);
  }
  addByZhi("天乙贵人", TIAN_YI[dayGan], "贵人扶助，遇事多得转圜", "good", "日干");
  addByZhi("文昌贵人", WEN_CHANG[dayGan], "聪敏好学，利文字与表达", "good", "日干");
  var taiJi = {
    甲: ["子", "午"],
    乙: ["子", "午"],
    丙: ["卯", "酉"],
    丁: ["卯", "酉"],
    戊: ["辰", "戌", "丑", "未"],
    己: ["辰", "戌", "丑", "未"],
    庚: ["寅", "亥"],
    辛: ["寅", "亥"],
    壬: ["巳", "申"],
    癸: ["巳", "申"],
  };
  addByZhi("太极贵人", taiJi[dayGan], "悟性敏锐，喜钻研玄理", "good", "日干");
  var lu = {
    甲: "寅",
    乙: "卯",
    丙: "巳",
    丁: "午",
    戊: "巳",
    己: "午",
    庚: "申",
    辛: "酉",
    壬: "亥",
    癸: "子",
  };
  addByZhi("禄神", lu[dayGan], "临官得禄，重实践与自立", "good", "日干");
  addByZhi("羊刃", YANG_REN[dayGan], "帝旺之刃，刚决有力亦宜节制", "bad", "日干");
  var jinYu = {
    甲: "辰",
    乙: "巳",
    丙: "未",
    丁: "申",
    戊: "未",
    己: "申",
    庚: "戌",
    辛: "亥",
    壬: "丑",
    癸: "寅",
  };
  addByZhi("金舆", jinYu[dayGan], "器用与生活福分之象", "good", "日干");
  var guoYin = {
    甲: "戌",
    乙: "亥",
    丙: "丑",
    丁: "寅",
    戊: "丑",
    己: "寅",
    庚: "辰",
    辛: "巳",
    壬: "未",
    癸: "申",
  };
  addByZhi("国印贵人", guoYin[dayGan], "守信重责，利章印与管理", "good", "日干");
  var tianChu = {
    甲: "巳",
    乙: "午",
    丙: "巳",
    丁: "午",
    戊: "申",
    己: "酉",
    庚: "亥",
    辛: "子",
    壬: "寅",
    癸: "卯",
  };
  addByZhi("天厨贵人", tianChu[dayGan], "食禄与生活品位之象", "good", "日干");
  var xueTang = {
    甲: "亥",
    乙: "午",
    丙: "寅",
    丁: "酉",
    戊: "寅",
    己: "酉",
    庚: "巳",
    辛: "子",
    壬: "申",
    癸: "卯",
  };
  addByZhi("学堂", xueTang[dayGan], "学习领悟与专门技艺之象", "good", "日干");
  var ciGuan = {
    甲: "庚寅",
    乙: "辛卯",
    丙: "乙巳",
    丁: "戊午",
    戊: "丁巳",
    己: "庚午",
    庚: "壬申",
    辛: "癸酉",
    壬: "癸亥",
    癸: "壬戌",
  };
  pillars.forEach(function (p, i) {
    if (p.gan + p.zhi === ciGuan[dayGan]) addAt(i, "词馆", "文章学识与名誉之象", "good", "日干");
  });
  addByZhi(
    "桃花（咸池）",
    targetsFromRefs(TAO_HUA),
    "人缘魅力之象，宜守关系边界",
    "neutral",
    "年支/日支",
  );
  addByZhi("驿马", targetsFromRefs(YI_MA), "迁动奔波，利外出与变化", "neutral", "年支/日支");
  addByZhi("华盖", targetsFromRefs(HUA_GAI), "才艺思辨之象，也主独处", "neutral", "年支/日支");
  addByZhi("将星", targetsFromRefs(JIANG_XING), "组织担当与统领之象", "good", "年支/日支");
  var groupOf = function (z) {
    if ("申子辰".indexOf(z) >= 0) return "水";
    if ("寅午戌".indexOf(z) >= 0) return "火";
    if ("亥卯未".indexOf(z) >= 0) return "木";
    if ("巳酉丑".indexOf(z) >= 0) return "金";
    return "";
  };
  var groups = unique([groupOf(yearZhi), groupOf(dayZhi)]);
  var jieSha = { 水: "巳", 火: "亥", 木: "申", 金: "寅" };
  var wangShen = { 水: "亥", 火: "巳", 木: "寅", 金: "申" };
  var zaiSha = { 水: "午", 火: "子", 木: "酉", 金: "卯" };
  addByZhi(
    "劫煞",
    groups.map(function (g) {
      return jieSha[g];
    }),
    "竞争与突发之象，宜守规则",
    "bad",
    "年支/日支",
  );
  addByZhi(
    "亡神",
    groups.map(function (g) {
      return wangShen[g];
    }),
    "谋虑敏锐，过度则易多思",
    "bad",
    "年支/日支",
  );
  addByZhi(
    "灾煞",
    groups.map(function (g) {
      return zaiSha[g];
    }),
    "冲动风险之象，宜稳健行事",
    "bad",
    "年支/日支",
  );
  var guMap = {
    亥子丑: { gu: "寅", gua: "戌" },
    寅卯辰: { gu: "巳", gua: "丑" },
    巳午未: { gu: "申", gua: "辰" },
    申酉戌: { gu: "亥", gua: "未" },
  };
  Object.keys(guMap).some(function (k) {
    if (k.indexOf(yearZhi) < 0) return false;
    addByZhi("孤辰", guMap[k].gu, "独立内敛之象，宜主动沟通", "bad", "年支");
    addByZhi("寡宿", guMap[k].gua, "清静晚熟之象，宜经营关系", "bad", "年支");
    return true;
  });
  var yzIndex = DI_ZHI.indexOf(yearZhi);
  if (yzIndex >= 0) {
    addByZhi(
      "勾绞",
      [DI_ZHI[(yzIndex + 3) % 12], DI_ZHI[(yzIndex + 9) % 12]],
      "牵绊口舌之象，契约宜明",
      "bad",
      "年支",
    );
  }
  var hongLuan = {
    子: "卯",
    丑: "寅",
    寅: "丑",
    卯: "子",
    辰: "亥",
    巳: "戌",
    午: "酉",
    未: "申",
    申: "未",
    酉: "午",
    戌: "巳",
    亥: "辰",
  };
  var tianXi = {
    子: "酉",
    丑: "申",
    寅: "未",
    卯: "午",
    辰: "巳",
    巳: "辰",
    午: "卯",
    未: "寅",
    申: "丑",
    酉: "子",
    戌: "亥",
    亥: "戌",
  };
  addByZhi("红鸾", hongLuan[yearZhi], "喜庆姻缘与人际和合之象", "good", "年支");
  addByZhi("天喜", tianXi[yearZhi], "喜悦庆合之象", "good", "年支");
  var tianDe = {
    寅: "丁",
    卯: "申",
    辰: "壬",
    巳: "辛",
    午: "亥",
    未: "甲",
    申: "癸",
    酉: "寅",
    戌: "丙",
    亥: "乙",
    子: "巳",
    丑: "庚",
  };
  var yueDe = {
    寅: "丙",
    卯: "甲",
    辰: "壬",
    巳: "庚",
    午: "丙",
    未: "甲",
    申: "壬",
    酉: "庚",
    戌: "丙",
    亥: "甲",
    子: "壬",
    丑: "庚",
  };
  addByToken("天德贵人", tianDe[monthZhi], "月令德星，主化解与宽厚", "good", "月令");
  addByGan("月德贵人", yueDe[monthZhi], "月令德星，主仁厚与助力", "good", "月令");
  var monthIdx = DI_ZHI.indexOf(monthZhi);
  if (monthIdx >= 0)
    addByZhi("天医", DI_ZHI[(monthIdx + 11) % 12], "医药、照护与恢复之象", "good", "月令");
  var deXiu = {
    火: { months: "寅午戌", de: "丙丁", xiu: "戊癸" },
    水: { months: "申子辰", de: "壬癸戊己", xiu: "丙辛甲己" },
    金: { months: "巳酉丑", de: "庚辛", xiu: "乙庚" },
    木: { months: "亥卯未", de: "甲乙", xiu: "丁壬" },
  };
  Object.keys(deXiu).some(function (k) {
    var cfg = deXiu[k];
    if (cfg.months.indexOf(monthZhi) < 0) return false;
    var hasDe = allGans.some(function (g) {
      return cfg.de.indexOf(g) >= 0;
    });
    var hasXiu = allGans.some(function (g) {
      return cfg.xiu.indexOf(g) >= 0;
    });
    if (hasDe && hasXiu)
      addByGan(
        "德秀贵人",
        unique((cfg.de + cfg.xiu).split("")),
        "德才相济，须德秀同见方取",
        "good",
        "月令",
      );
    return true;
  });
  var dayGanIdx = TIAN_GAN.indexOf(dayGan),
    dayZhiIdx = DI_ZHI.indexOf(dayZhi);
  var xunFirstZhi = DI_ZHI[(dayZhiIdx - dayGanIdx + 12) % 12];
  addByZhi("空亡", XUN_KONG["甲" + xunFirstZhi] || [], "旬中空位，所临事项宜重落实", "bad", "日柱旬空");
  var dayGZ = dayGan + dayZhi;
  if (["庚辰", "庚戌", "壬辰", "戊戌"].indexOf(dayGZ) >= 0)
    addAt(2, "魁罡", "刚决有担当，宜以纪律化锋芒", "neutral", "日柱");
  if (
    ["甲辰", "乙巳", "丙申", "丁亥", "戊戌", "己丑", "庚辰", "辛巳", "壬申", "癸亥"].indexOf(dayGZ) >= 0
  )
    addAt(2, "十恶大败", "传统日柱标记，财务承诺宜谨慎", "bad", "日柱");
  if (
    [
      "丙子",
      "丁丑",
      "戊寅",
      "辛卯",
      "壬辰",
      "癸巳",
      "丙午",
      "丁未",
      "戊申",
      "辛酉",
      "壬戌",
      "癸亥",
    ].indexOf(dayGZ) >= 0
  )
    addAt(2, "阴差阳错", "传统日柱标记，关系沟通宜清楚", "bad", "日柱");
  ["乙丑", "己巳", "癸酉"].forEach(function (gz) {
    [2, 3].forEach(function (i) {
      if (pillars[i] && pillars[i].gan + pillars[i].zhi === gz)
        addAt(i, "金神", "特殊干支标记，是否成格另论", "neutral", i === 2 ? "日柱" : "时柱");
    });
  });
  var csStart = {
    甲: "亥",
    乙: "午",
    丙: "寅",
    丁: "酉",
    戊: "寅",
    己: "酉",
    庚: "巳",
    辛: "子",
    壬: "申",
    癸: "卯",
  };
  var isYangGan = "甲丙戊庚壬".indexOf(dayGan) >= 0;
  var startIdx = DI_ZHI.indexOf(csStart[dayGan]);
  pillars.forEach(function (p, i) {
    var zIdx = DI_ZHI.indexOf(p.zhi);
    var stageIdx = isYangGan ? (zIdx - startIdx + 12) % 12 : (startIdx - zIdx + 12) % 12;
    if (CHANGSHENG_STAGES[stageIdx] === "沐浴")
      addAt(i, "沐浴", "十二长生之一，重感受与人际呈现", "neutral", "日干长生");
  });
  return out;
}
function renderPillarShenSha(pillarItems, shenshaByPillar) {
  var box = document.getElementById("bazi-pillar-shensha");
  if (!box) return;
  var html =
    '<div class="pillar-shensha-board"><div class="pillar-shensha-heading">' +
    (pillarItems.length === 3 ? "三" : "四") +
    '柱神煞</div><div class="pillar-shensha-grid">';
  pillarItems.forEach(function (item, i) {
    var list = shenshaByPillar[i] || [];
    html +=
      '<div class="pillar-shensha-col"><div class="pillar-shensha-label">' +
      item.label +
      " · " +
      item.p.gan +
      item.p.zhi +
      '</div><div class="pillar-shensha-list">';
    if (!list.length) html += '<span class="pillar-shensha-empty">无显著神煞</span>';
    else
      list.forEach(function (s) {
        html +=
          '<span class="pillar-shensha-tag ' +
          s.kind +
          '" title="' +
          s.desc +
          "；查法：" +
          s.basis +
          '">' +
          s.name +
          "</span>";
      });
    html += "</div></div>";
  });
  html += "</div></div>";
  box.innerHTML = html;
}
var _dayunChart = null;
function drawDayunChart(liunian) {
  var cv = document.getElementById("bazi-dayun-chart");
  if (!cv || typeof Chart === "undefined") return;
  if (_dayunChart) {
    _dayunChart.destroy();
    _dayunChart = null;
  }
  var cs = getComputedStyle(document.body);
  var gold = (cs.getPropertyValue("--accent-gold") || "#c9a44b").trim();
  var red = (cs.getPropertyValue("--accent-red") || "#8b2a2a").trim();
  var txt = (cs.getPropertyValue("--text-muted") || "#999").trim();
  _dayunChart = new Chart(cv.getContext("2d"), {
    type: "line",
    data: {
      labels: liunian.map(function (l) {
        return l.year + "\n" + l.gz;
      }),
      datasets: [
        {
          label: "运势评分",
          data: liunian.map(function (l) {
            return l.score;
          }),
          borderColor: red,
          backgroundColor: "rgba(201,164,75,0.18)",
          fill: true,
          tension: 0.35,
          pointBackgroundColor: gold,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 100, ticks: { color: txt }, grid: { color: "rgba(150,150,150,0.12)" } },
        x: { ticks: { color: txt, maxRotation: 0, font: { size: 10 } }, grid: { display: false } },
      },
    },
  });
}
function expandDayunLiunian(idx, el) {
  if (!BAZI_STATE) return;
  document.querySelectorAll("#bazi-dayun .dayun-step").forEach(function (s) {
    s.classList.remove("sel");
  });
  el.classList.add("sel");
  var dy = BAZI_STATE.dayunInfo.dayuns[idx];
  var xy = BAZI_STATE.xy;
  var dyDyn =
    dy.dynamic ||
    analyzeBaziDynamic(
      BAZI_STATE.basePillars,
      BAZI_STATE.dayPillar,
      BAZI_STATE.monthPillar.zhi,
      dy,
      null,
      xy,
    );
  var html =
    '<div style="margin-top:6px;font-size:13px;color:var(--accent-navy);">' +
    dy.gan +
    dy.zhi +
    " 大运（" +
    dy.startAge +
    "-" +
    dy.endAge +
    "岁 · " +
    dy.startYear +
    "-" +
    (dy.startYear + 9) +
    "年）" +
    " · 动态评分 <strong>" +
    dyDyn.score +
    "</strong> · 用神在此运为<strong>" +
    dyDyn.yongStage.stage +
    "</strong>" +
    (dyDyn.yongShift ? " · 实时用神由" + dyDyn.yongShift.from + "偏向" + dyDyn.yongShift.to : "") +
    '</div><div class="liunian-list">';
  for (var i = 0; i < 10; i++) {
    var y = dy.startYear + i;
    var lp = getYearPillar(y);
    var dyn = analyzeBaziDynamic(
      BAZI_STATE.basePillars,
      BAZI_STATE.dayPillar,
      BAZI_STATE.monthPillar.zhi,
      dy,
      lp,
      xy,
    );
    var rel =
      dyn.score >= 68
        ? "顺势·吉"
        : dyn.score <= 38
          ? "冲动·慎"
          : dyn.score >= 55
            ? "渐进·顺"
            : "守成·平";
    var col = dyn.score >= 55 ? "#4a8a5a" : dyn.score <= 42 ? "#b44a3a" : "var(--text-secondary)";
    var keyEvents = dyn.interactions.events.filter(function (t) {
      return (
        t.indexOf("天克地冲") === 0 ||
        t.indexOf("岁运并临") === 0 ||
        t.indexOf("三合") === 0 ||
        t.indexOf("三会") === 0
      );
    });
    html +=
      '<div class="liunian-item"><span class="ln-y">' +
      y +
      "</span> " +
      lp.gan +
      lp.zhi +
      ' <span style="color:' +
      col +
      ';">' +
      rel +
      " " +
      dyn.score +
      "分</span>" +
      (keyEvents.length
        ? '<small style="display:block;color:var(--accent-red);margin-top:3px;">' +
          keyEvents.slice(0, 2).join("；") +
          "</small>"
        : "") +
      (dyn.yongShift
        ? '<small style="display:block;color:var(--text-muted);">用神偏移：' +
          dyn.yongShift.from +
          "→" +
          dyn.yongShift.to +
          "</small>"
        : "") +
      "</div>";
  }
  html += "</div>";
  document.getElementById("bazi-liunian-detail").innerHTML = html;
}
var MONTH_ZHI = {
  1: "丑",
  2: "寅",
  3: "卯",
  4: "辰",
  5: "巳",
  6: "午",
  7: "未",
  8: "申",
  9: "酉",
  10: "戌",
  11: "亥",
  12: "子",
};
function calendarMonthScores(xy, nowYear) {
  var arr = [];
  for (var m = 1; m <= 12; m++) {
    var mp = getMonthPillarExact(nowYear, m, 15);
    var zhi = mp.zhi;
    var gw = TG_WX[mp.gan],
      zw = DZ_WX[zhi];
    var sc = 50;
    [gw, zw].forEach(function (w) {
      if (w === xy.yongShen) sc += 18;
      else if (w === xy.xiShen) sc += 10;
      else if (w === xy.jiShen) sc -= 14;
      else if (w === xy.chouShen) sc -= 18;
    });
    sc = Math.max(10, Math.min(100, sc));
    arr.push({ month: m, gz: mp.gan + zhi, score: sc, gw: gw, zw: zw });
  }
  return arr;
}
function generateMingpanImage() {
  document.querySelector("#bazi-share-area .p30-btn")?.click();
}
var liuyaoLines = [];
var shakeCount = 0;
var isShaking = false;
var shakeQueue = 0;
var audioCtx = null;
function playCoinSound() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var now = audioCtx.currentTime;
    for (var i = 0; i < 3; i++) {
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = 1200 + Math.random() * 400;
      gain.gain.setValueAtTime(0, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.15, now + i * 0.08 + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.3);
    }
  } catch (e) {}
}
function resetLiuyao() {
  LY40.clear();
  liuyaoLines = [];
  shakeCount = 0;
  isShaking = false;
  shakeQueue = 0;
  document.getElementById("shake-remain").textContent = "6";
  document.getElementById("coin-display").innerHTML = "";
  ["coin-a", "coin-b", "coin-c"].forEach(function (id) {
    var c = document.getElementById(id);
    if (c) {
      c.textContent = { "coin-a": "乾", "coin-b": "坤", "coin-c": "泰" }[id];
      c.classList.remove("spin");
    }
  });
  document.getElementById("coin-status").textContent = "准备摇卦...";
  document.getElementById("btn-shake").style.display = "";
  document.getElementById("btn-reset-yao").style.display = "none";
  document.getElementById("liuyao-result").classList.remove("show");
}
function shakeCoin() {
  if (shakeCount + shakeQueue + (isShaking ? 1 : 0) >= 6) return;
  if (isShaking) {
    shakeQueue++;
    var _qs = document.getElementById("coin-status");
    if (_qs)
      _qs.textContent =
        document.documentElement.lang === "en"
          ? "Queued: " + shakeQueue + " toss(es) will follow automatically."
          : "已排队 " + shakeQueue + " 次摇卦，将自动接续，不会丢失。";
    return;
  }
  isShaking = true;
  if (navigator.vibrate) navigator.vibrate([60, 30, 60, 30, 60]);
  playCoinSound();
  var coinDisplay = document.getElementById("coin-display");
  var coinStatus = document.getElementById("coin-status");
  var coins = [
    document.getElementById("coin-a"),
    document.getElementById("coin-b"),
    document.getElementById("coin-c"),
  ];
  coins.forEach(function (c) {
    if (c) {
      c.classList.remove("spin");
      void c.offsetWidth;
      c.classList.add("spin");
    }
  });
  coinDisplay.innerHTML = "";
  coinStatus.textContent = "三枚铜钱旋转中…";
  setTimeout(function () {
    var cast25 = M25.toss(),
      faces = cast25.coins.map((x) => x === 3),
      line = M25.line(cast25.total),
      lineName = line.name;
    coins.forEach(function (c, i) {
      if (c) {
        c.classList.remove("spin");
        c.textContent = faces[i] ? "字" : "背";
      }
    });
    line.coins = cast25.coins.slice();
    liuyaoLines.push(line);
    shakeCount++;
    document.getElementById("shake-remain").textContent = 6 - shakeCount;
    coinDisplay.innerHTML =
      '<span style="color:var(--accent-red);font-size:16px;">第' +
      shakeCount +
      "爻 · " +
      faces.filter(function (f) {
        return f;
      }).length +
      "字</span>";
    coinStatus.textContent = "第" + shakeCount + "爻：" + lineName;
    isShaking = false;
    if (shakeCount >= 6) {
      shakeQueue = 0;
      document.getElementById("btn-shake").style.display = "none";
      document.getElementById("btn-reset-yao").style.display = "";
      interpretHexagram();
      showToast("摇卦完成！");
    } else if (shakeQueue > 0) {
      shakeQueue--;
      shakeCoin();
    }
  }, 750);
}
function interpretHexagram() {
  LY40.cast(liuyaoLines);
}
