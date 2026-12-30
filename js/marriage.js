var SAN_HE = {
  申: "水",
  子: "水",
  辰: "水",
  寅: "火",
  午: "火",
  戌: "火",
  巳: "金",
  酉: "金",
  丑: "金",
  亥: "木",
  卯: "木",
  未: "木",
};
function isXing(z1, z2) {
  if ((z1 === "子" && z2 === "卯") || (z1 === "卯" && z2 === "子")) return true;
  var sanXing = ["寅", "巳", "申"];
  if (sanXing.indexOf(z1) >= 0 && sanXing.indexOf(z2) >= 0 && z1 !== z2) return true;
  var shiXing = ["丑", "戌", "未"];
  if (shiXing.indexOf(z1) >= 0 && shiXing.indexOf(z2) >= 0 && z1 !== z2) return true;
  var ziXing = ["辰", "午", "酉", "亥"];
  if (z1 === z2 && ziXing.indexOf(z1) >= 0) return true;
  return false;
}
var LIU_HAI = {
  子: "未",
  未: "子",
  丑: "午",
  午: "丑",
  寅: "巳",
  巳: "寅",
  卯: "辰",
  辰: "卯",
  申: "亥",
  亥: "申",
  酉: "戌",
  戌: "酉",
};
function zodiacRelation(z1, z2) {
  if (LIU_HE[z1] === z2)
    return { type: "六合", score: 92, desc: "年支六合，模型显示基础吸引与协作倾向较高。" };
  if (z1 !== z2 && SAN_HE[z1] === SAN_HE[z2])
    return { type: "三合", score: 88, desc: "年支三合同局，模型显示共同目标与相互支持倾向较明显。" };
  if (LIU_CHONG[z1] === z2)
    return {
      type: "六冲",
      score: 42,
      desc: "年支相冲，模型显示生活节奏或价值偏好差异较大，需要清晰沟通规则。",
    };
  if (LIU_HAI[z1] === z2)
    return {
      type: "六害",
      score: 52,
      desc: "年支相害，模型显示小事累积成不满的概率较高，需要及时澄清。",
    };
  if (isXing(z1, z2))
    return {
      type: "相刑",
      score: 50,
      desc: "年支相刑，模型显示磨合成本偏高，适合建立稳定的冲突处理流程。",
    };
  var w1 = DZ_WX[z1],
    w2 = DZ_WX[z2];
  if (w1 === w2)
    return {
      type: "比和",
      score: 76,
      desc: "生肖五行同气，模型显示理解成本低，但也可能因相似而缺少缓冲。",
    };
  if (wxSheng(w1) === w2 || wxSheng(w2) === w1)
    return { type: "相生", score: 80, desc: "生肖五行相生，模型显示一方支持另一方的倾向较明显。" };
  return { type: "平和", score: 66, desc: "生肖五行无明显冲合，模型显示关系稳定性更多依赖现实经营。" };
}
function hehunPad2(n) {
  return String(n).padStart(2, "0");
}
function hehunLegacyHourToClock(v) {
  v = parseInt(v);
  if (isNaN(v) || v < 0) return -1;
  return (v * 2 + 23) % 24;
}
function normalizeHehunTime(year, month, day, clock, minute, minuteKnown, useTrueSolar, longitude) {
  var useHour = clock != null && clock >= 0;
  var realClock = useHour ? clock : 12;
  var realMin = minuteKnown ? minute : 0;
  var dayShift = 0,
    lngOffset = 0,
    eotOffset = 0,
    offsetMin = 0;
  if (useHour && useTrueSolar) {
    lngOffset = (longitude - 120) * 4;
    eotOffset = equationOfTime(year, month, day, clock, minute);
    offsetMin = lngOffset + eotOffset;
    var totalMin = Math.round(clock * 60 + minute + offsetMin);
    while (totalMin < 0) {
      totalMin += 1440;
      dayShift -= 1;
    }
    while (totalMin >= 1440) {
      totalMin -= 1440;
      dayShift += 1;
    }
    realClock = Math.floor(totalMin / 60);
    realMin = totalMin % 60;
  }
  var birthDt = new Date(year, month - 1, day, realClock, realMin);
  if (dayShift) birthDt.setDate(birthDt.getDate() + dayShift);
  var hourIdx = useHour ? clockToShichenIdx(realClock) : -1;
  var note = "";
  if (useHour && useTrueSolar) {
    function sgn(v) {
      return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1);
    }
    note =
      "钟表 " +
      hehunPad2(clock) +
      ":" +
      hehunPad2(minute) +
      " ＋ 经度时差 " +
      sgn(lngOffset) +
      " 分 ＋ 均时差 " +
      sgn(eotOffset) +
      " 分 ＝ 真太阳时 " +
      hehunPad2(realClock) +
      ":" +
      hehunPad2(realMin) +
      "（" +
      SHICHEN_NAMES[hourIdx] +
      "时" +
      (clockToShichenIdx(clock) !== hourIdx ? "，时辰已变" : "") +
      "）";
  } else if (useHour && minuteKnown) {
    note = "按钟表时间 " + hehunPad2(clock) + ":" + hehunPad2(minute) + " 计算";
  } else if (useHour) {
    note = "按出生小时 " + hehunPad2(clock) + ":00 所属时辰估算，分钟未参与";
  } else {
    note = "时柱未纳入，评分自动降低时柱相关权重";
  }
  return {
    useHour: useHour,
    clock: clock,
    minute: minute,
    minuteKnown: minuteKnown,
    useTrueSolar: !!useTrueSolar,
    longitude: longitude || null,
    realClock: realClock,
    realMin: realMin,
    dayShift: dayShift,
    birthDt: birthDt,
    hourIdx: hourIdx,
    note: note,
    offsetMin: offsetMin,
    lngOffset: lngOffset,
    eotOffset: eotOffset,
  };
}
function computePersonChart(input) {
  if (arguments.length > 1) {
    input = {
      year: arguments[0],
      month: arguments[1],
      day: arguments[2],
      clock: arguments[3] >= 0 ? hehunLegacyHourToClock(arguments[3]) : -1,
      minute: 0,
      minuteKnown: false,
      useTrueSolar: false,
      longitude: null,
      gender: arguments[4],
    };
  }
  var year = input.year,
    month = input.month,
    day = input.day,
    gender = input.gender;
  var t = normalizeHehunTime(
    year,
    month,
    day,
    input.clock,
    input.minute,
    input.minuteKnown,
    input.useTrueSolar,
    input.longitude,
  );
  var stdDt = new Date(
    year,
    month - 1,
    day,
    t.useHour ? input.clock : 12,
    t.minuteKnown ? input.minute : 0,
  );
  var yearPillar = stdDt < jieqiBeijing(year, 2) ? getYearPillar(year - 1) : getYearPillar(year);
  var monthPillar = getMonthPillar(yearPillar.gan, getSolarMonthNum(stdDt));
  var dayDate = new Date(year, month - 1, day);
  if (t.dayShift) dayDate.setDate(dayDate.getDate() + t.dayShift);
  if (t.useHour && t.realClock === 23) dayDate.setDate(dayDate.getDate() + 1);
  var dayPillar = getDayPillar(dayDate.getFullYear(), dayDate.getMonth() + 1, dayDate.getDate());
  var useHour = t.useHour;
  var hourPillar = useHour ? getHourPillar(dayPillar.gan, t.hourIdx) : null;
  var wxCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  var pillarList = [yearPillar, monthPillar, dayPillar];
  if (hourPillar) pillarList.push(hourPillar);
  pillarList.forEach(function (p) {
    wxCount[TG_WX[p.gan]] += 1;
    wxCount[DZ_WX[p.zhi]] += 1;
    (DZ_CG[p.zhi] || []).forEach(function (g) {
      wxCount[TG_WX[g]] += 0.5;
    });
  });
  var energy = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  pillarList.forEach(function (p) {
    energy[TG_WX[p.gan]] += 100;
    var cg = DZ_CG[p.zhi] || [];
    var wts = cg.length === 1 ? [100] : cg.length === 2 ? [70, 30] : [60, 30, 10];
    cg.forEach(function (g, i) {
      energy[TG_WX[g]] += wts[i] || 0;
    });
  });
  var xiyong = computeXiYong2(energy, dayPillar, monthPillar.zhi, pillarList);
  var baziStr =
    yearPillar.gan +
    yearPillar.zhi +
    " " +
    monthPillar.gan +
    monthPillar.zhi +
    " " +
    dayPillar.gan +
    dayPillar.zhi +
    (hourPillar ? " " + hourPillar.gan + hourPillar.zhi : " (时柱不计)");
  return {
    year: year,
    month: month,
    day: day,
    gender: gender,
    timeInfo: t,
    yearPillar: yearPillar,
    monthPillar: monthPillar,
    dayPillar: dayPillar,
    hourPillar: hourPillar,
    wxCount: wxCount,
    xiyong: xiyong,
    baziStr: baziStr,
    shengxiao: SHENG_XIAO[DI_ZHI.indexOf(yearPillar.zhi)],
    dayWx: TG_WX[dayPillar.gan],
  };
}
function calculateHehun() {
  setBtnLoading("btn-hehun", true);
  setTimeout(function () {
    _doHehun();
    setBtnLoading("btn-hehun", false);
  }, 350);
}
var _hehunRadar = null;
function drawHehunRadar(dims) {
  var cv = document.getElementById("hehun-radar-chart");
  if (!cv || typeof Chart === "undefined") return;
  if (_hehunRadar) {
    _hehunRadar.destroy();
    _hehunRadar = null;
  }
  var cs = getComputedStyle(document.body);
  var red = (cs.getPropertyValue("--accent-red") || "#8b2a2a").trim();
  var gold = (cs.getPropertyValue("--accent-gold") || "#c9a44b").trim();
  var txt = (cs.getPropertyValue("--text-secondary") || "#555").trim();
  _hehunRadar = new Chart(cv.getContext("2d"), {
    type: "radar",
    data: {
      labels: dims.map(function (d) {
        return d.label;
      }),
      datasets: [
        {
          label: "匹配度",
          data: dims.map(function (d) {
            return d.score;
          }),
          borderColor: red,
          backgroundColor: "rgba(201,164,75,0.25)",
          pointBackgroundColor: gold,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { display: false, stepSize: 20 },
          pointLabels: { color: txt, font: { size: 12 } },
          grid: { color: "rgba(150,150,150,0.2)" },
          angleLines: { color: "rgba(150,150,150,0.2)" },
        },
      },
    },
  });
}
var WX_COLOR = {
  金: "白色、银色、金色",
  木: "青色、绿色",
  水: "黑色、深蓝",
  火: "红色、紫色",
  土: "黄色、棕色",
};
var WX_DIR = { 金: "正西", 木: "正东", 水: "正北", 火: "正南", 土: "中宫及西南、东北" };
var WX_NUM = { 金: "4、9", 木: "3、8", 水: "1、6", 火: "2、7", 土: "5、0" };
function _doHehunLegacy() {
  function rd(id, def) {
    var v = parseInt(document.getElementById(id).value);
    return isNaN(v) ? def : v;
  }
  if (!isValidYMD(rd("hh-a-year"), rd("hh-a-month"), rd("hh-a-day"))) {
    showToast("⚠ 男方/A 方出生日期无效，请检查");
    return;
  }
  if (!isValidYMD(rd("hh-b-year"), rd("hh-b-month"), rd("hh-b-day"))) {
    showToast("⚠ 女方/B 方出生日期无效，请检查");
    return;
  }
  var a = computePersonChart(
    rd("hh-a-year"),
    rd("hh-a-month"),
    rd("hh-a-day"),
    rd("hh-a-hour", -1),
    document.getElementById("hh-a-gender").value,
  );
  var b = computePersonChart(
    rd("hh-b-year"),
    rd("hh-b-month"),
    rd("hh-b-day"),
    rd("hh-b-hour", -1),
    document.getElementById("hh-b-gender").value,
  );
  var roleA = a.gender === "male" ? "男方" : "女方";
  var roleB = b.gender === "male" ? "男方" : "女方";
  var nA = roleA,
    nB = roleB;
  var clsA = a.gender === "male" ? "male" : "female";
  var clsB = b.gender === "male" ? "male" : "female";
  var labelA = roleA;
  var labelB = roleB;
  document.getElementById("hehun-couple").innerHTML =
    '<div class="hehun-couple">' +
    '<div class="hehun-person ' +
    clsA +
    '">' +
    '<div class="role ' +
    clsA +
    '">' +
    labelA +
    "（属" +
    a.shengxiao +
    "）</div>" +
    '<div class="bazi-line">' +
    a.baziStr +
    "</div>" +
    '<div class="meta-line">日主 ' +
    a.dayPillar.gan +
    "（" +
    a.dayWx +
    "）· " +
    a.xiyong.strengthName +
    "</div>" +
    '<div class="meta-line">喜用：' +
    a.xiyong.xiShen +
    "、" +
    a.xiyong.yongShen +
    "</div>" +
    "</div>" +
    '<div class="hehun-center-heart">❤</div>' +
    '<div class="hehun-person ' +
    clsB +
    '">' +
    '<div class="role ' +
    clsB +
    '">' +
    labelB +
    "（属" +
    b.shengxiao +
    "）</div>" +
    '<div class="bazi-line">' +
    b.baziStr +
    "</div>" +
    '<div class="meta-line">日主 ' +
    b.dayPillar.gan +
    "（" +
    b.dayWx +
    "）· " +
    b.xiyong.strengthName +
    "</div>" +
    '<div class="meta-line">喜用：' +
    b.xiyong.xiShen +
    "、" +
    b.xiyong.yongShen +
    "</div>" +
    "</div>" +
    "</div>";
  var zr = zodiacRelation(a.yearPillar.zhi, b.yearPillar.zhi);
  var score1 = zr.score;
  var dwa = a.dayWx,
    dwb = b.dayWx,
    score2,
    dayDesc;
  if (dwa === dwb) {
    score2 = 76;
    dayDesc = "双方日主同为" + dwa + "，性情相投、容易理解，惟需防过于相似而互不相让。";
  } else if (wxSheng(dwa) === dwb) {
    score2 = 88;
    dayDesc =
      a.dayWx + "生" + b.dayWx + "——" + nA + "主动付出滋养 " + nB + "，照顾型组合，" + nB + "多受益。";
  } else if (wxSheng(dwb) === dwa) {
    score2 = 88;
    dayDesc =
      b.dayWx + "生" + a.dayWx + "——" + nB + "主动付出滋养 " + nA + "，照顾型组合，" + nA + "多受益。";
  } else if (wxKe(dwa) === dwb) {
    score2 = a.gender === "male" ? 70 : 58;
    dayDesc =
      a.dayWx +
      "克" +
      b.dayWx +
      "——" +
      nA +
      "在关系中较为主导" +
      (a.gender === "male"
        ? "（男主导，传统上视妻为夫之财，尚属常态）"
        : "（女方较强势，宜给对方空间）") +
      "，宜以柔克刚。";
  } else if (wxKe(dwb) === dwa) {
    score2 = b.gender === "male" ? 70 : 58;
    dayDesc =
      b.dayWx +
      "克" +
      a.dayWx +
      "——" +
      nB +
      "在关系中较为主导" +
      (b.gender === "male"
        ? "（男主导，传统上视妻为夫之财，尚属常态）"
        : "（女方较强势，宜给对方空间）") +
      "，宜多体谅。";
  } else {
    score2 = 68;
    dayDesc = "日主五行关系平和，靠彼此用心经营。";
  }
  function suppliesXi(target, source) {
    var good = [target.xiyong.xiShen, target.xiyong.yongShen];
    var amt = 0;
    good.forEach(function (w) {
      amt += source.wxCount[w] || 0;
    });
    return amt;
  }
  var aGetsFromB = suppliesXi(a, b);
  var bGetsFromA = suppliesXi(b, a);
  var score3 = Math.round(Math.min(100, 50 + (aGetsFromB + bGetsFromA) * 7));
  var xiDesc =
    nA +
    "所喜（" +
    a.xiyong.xiShen +
    "/" +
    a.xiyong.yongShen +
    "）在 " +
    nB +
    " 命中含 " +
    aGetsFromB.toFixed(1) +
    " 分量；" +
    nB +
    "所喜（" +
    b.xiyong.xiShen +
    "/" +
    b.xiyong.yongShen +
    "）在 " +
    nA +
    " 命中含 " +
    bGetsFromA.toFixed(1) +
    " 分量。" +
    (score3 >= 78
      ? "彼此恰能补对方之需，互补性强，是旺夫旺妻型组合。"
      : score3 >= 64
        ? "互补尚可，能在一定程度上弥补对方命局。"
        : "互补偏弱，需在生活方式、环境上人为调候补益。");
  var merged = {};
  ["金", "木", "水", "火", "土"].forEach(function (w) {
    merged[w] = (a.wxCount[w] || 0) + (b.wxCount[w] || 0);
  });
  var vals = ["金", "木", "水", "火", "土"].map(function (w) {
    return merged[w];
  });
  var mean =
    vals.reduce(function (s, v) {
      return s + v;
    }, 0) / 5;
  var variance =
    vals.reduce(function (s, v) {
      return s + (v - mean) * (v - mean);
    }, 0) / 5;
  var missingMerged = ["金", "木", "水", "火", "土"].filter(function (w) {
    return merged[w] === 0;
  });
  var score4 = Math.round(Math.max(40, Math.min(100, 100 - variance * 9 - missingMerged.length * 8)));
  var balanceDesc =
    "合盘五行 — 金" +
    merged["金"].toFixed(1) +
    " 木" +
    merged["木"].toFixed(1) +
    " 水" +
    merged["水"].toFixed(1) +
    " 火" +
    merged["火"].toFixed(1) +
    " 土" +
    merged["土"].toFixed(1) +
    "。" +
    (missingMerged.length
      ? "合盘仍缺：" + missingMerged.join("、") + "，可借居家方位、颜色、子女命格补足。"
      : "二人相合后五行齐备，缺失得以填补，是难得的圆满之象。");
  var za = a.dayPillar.zhi,
    zb = b.dayPillar.zhi,
    score5,
    gongDesc;
  if (LIU_HE[za] === zb) {
    score5 = 95;
    gongDesc = "双方日支（夫妻宫）六合，夫妻情深、家宅和顺，是合婚中极佳之兆。";
  } else if (za !== zb && SAN_HE[za] === SAN_HE[zb]) {
    score5 = 88;
    gongDesc = "双方日支三合，夫妻同心、彼此扶持，婚姻稳固。";
  } else if (LIU_CHONG[za] === zb) {
    score5 = 46;
    gongDesc = "双方日支相冲（夫妻宫相冲），易有聚少离多、口角拌嘴之象，宜分房择吉、多沟通化解。";
  } else if (LIU_HAI[za] === zb) {
    score5 = 56;
    gongDesc = "双方日支相害，相处需防因小事积怨。";
  } else if (isXing(za, zb)) {
    score5 = 54;
    gongDesc = "双方日支相刑，婚后磨合期长，重在彼此体谅。";
  } else if (za === zb) {
    score5 = 74;
    gongDesc = "双方日支相同（同支），夫妻宫一致，价值观接近，相处自然。";
  } else {
    score5 = 70;
    gongDesc = "双方日支无明显刑冲合害，夫妻宫平稳。";
  }
  var dims = [
    { label: "生肖年命", score: score1 },
    { label: "日主性情", score: score2 },
    { label: "用神互补", score: score3 },
    { label: "五行调候", score: score4 },
    { label: "夫妻宫位", score: score5 },
  ];
  var total = Math.round(score1 * 0.2 + score2 * 0.18 + score3 * 0.24 + score4 * 0.16 + score5 * 0.22);
  var barsHtml = "";
  dims.forEach(function (d) {
    var col = d.score >= 80 ? "#4a8a5a" : d.score >= 60 ? "var(--accent-gold)" : "var(--accent-red)";
    barsHtml +=
      '<div class="hehun-bar">' +
      '<span class="label">' +
      d.label +
      "</span>" +
      '<div class="progress"><div class="fill" style="width:' +
      d.score +
      "%;background:linear-gradient(90deg," +
      col +
      "," +
      col +
      ');"></div></div>' +
      '<span class="score">' +
      d.score +
      "</span></div>";
  });
  document.getElementById("hehun-bars").innerHTML =
    '<div style="height:240px;margin-bottom:8px;"><canvas id="hehun-radar-chart"></canvas></div>' +
    barsHtml;
  drawHehunRadar(dims);
  var verdict, vcolor;
  if (total >= 85) {
    verdict = "天作之合 · 上上之姻";
    vcolor = "#4a8a5a";
  } else if (total >= 72) {
    verdict = "佳偶良缘 · 大吉";
    vcolor = "#4a8a5a";
  } else if (total >= 60) {
    verdict = "中等之合 · 可成";
    vcolor = "var(--accent-gold)";
  } else if (total >= 50) {
    verdict = "需磨合 · 重经营";
    vcolor = "var(--accent-red)";
  } else {
    verdict = "差异较大 · 慎重";
    vcolor = "var(--accent-red)";
  }
  document.getElementById("hehun-total").innerHTML =
    '<div class="big" style="color:' +
    vcolor +
    ';">' +
    total +
    '<span style="font-size:22px;">分</span></div>' +
    '<div class="verdict" style="color:' +
    vcolor +
    ';">' +
    verdict +
    "</div>" +
    '<div class="heart-link">❀ ❤ ❀</div>';
  document.getElementById("hehun-shengxiao").innerHTML =
    '<p style="text-indent:2em;"><strong>' +
    a.shengxiao +
    " × " +
    b.shengxiao +
    "</strong>：年支「" +
    a.yearPillar.zhi +
    " / " +
    b.yearPillar.zhi +
    '」属<strong style="color:' +
    (score1 >= 70 ? "#4a8a5a" : "#b44a3a") +
    ';">' +
    zr.type +
    "</strong>。" +
    zr.desc +
    "</p>";
  document.getElementById("hehun-wuxing").innerHTML =
    '<p style="text-indent:2em;margin-bottom:8px;"><strong>【日主关系】</strong>' +
    dayDesc +
    "</p>" +
    '<p style="text-indent:2em;margin-bottom:8px;"><strong>【用神互补】</strong>' +
    xiDesc +
    "</p>" +
    '<p style="text-indent:2em;"><strong>【五行调候】</strong>' +
    balanceDesc +
    "</p>";
  document.getElementById("hehun-gong").innerHTML = '<p style="text-indent:2em;">' + gongDesc + "</p>";
  var palaceName = { 0: "年·根基", 1: "月·事业", 2: "日·夫妻宫", 3: "时·子女宫" };
  function pillarsOf(p) {
    var arr = [p.yearPillar, p.monthPillar, p.dayPillar];
    if (p.hourPillar) arr.push(p.hourPillar);
    else arr.push(null);
    return arr;
  }
  var aPil = pillarsOf(a),
    bPil = pillarsOf(b);
  var heItems = [],
    chongItems = [],
    xingHaiItems = [];
  for (var pi = 0; pi < 4; pi++) {
    if (!aPil[pi]) continue;
    for (var pj = 0; pj < 4; pj++) {
      if (!bPil[pj]) continue;
      var z1 = aPil[pi].zhi,
        z2 = bPil[pj].zhi;
      var tag = nA + "[" + palaceName[pi] + "]" + z1 + " × " + nB + "[" + palaceName[pj] + "]" + z2;
      if (LIU_HE[z1] === z2) heItems.push(tag + " 六合");
      else if (z1 !== z2 && SAN_HE[z1] === SAN_HE[z2])
        heItems.push(tag + " 三合（" + SAN_HE[z1] + "局）");
      else if (LIU_CHONG[z1] === z2) chongItems.push(tag + " 相冲");
      else if (LIU_HAI[z1] === z2) xingHaiItems.push(tag + " 相害");
      else if (isXing(z1, z2)) xingHaiItems.push(tag + " 相刑");
    }
  }
  var sizhuHtml = "";
  function chipList(title, arr, cls, meaning) {
    if (!arr.length) return "";
    return (
      '<p style="margin-bottom:6px;"><strong style="color:' +
      cls +
      ';">' +
      title +
      "（" +
      arr.length +
      "）</strong>：" +
      meaning +
      "</p>" +
      '<div style="margin-bottom:10px;">' +
      arr
        .map(function (t) {
          return '<span class="tag tag-gold" style="font-size:12px;">' + t + "</span>";
        })
        .join(" ") +
      "</div>"
    );
  }
  sizhuHtml += chipList(
    "🟢 相合",
    heItems,
    "#4a8a5a",
    "彼此牵引、投缘亲近，是命盘层面的「磁吸」之力，越多越亲密。",
  );
  sizhuHtml += chipList(
    "🔴 相冲",
    chongItems,
    "#b44a3a",
    "主动荡、聚少离多或观念碰撞，宜各退一步、忌冷战。",
  );
  sizhuHtml += chipList("🟠 刑害", xingHaiItems, "#c08040", "主磨合、因小事积怨，需多体谅、把话说开。");
  var heN = heItems.length,
    badN = chongItems.length + xingHaiItems.length;
  var sizhuVerdict;
  if (heN === 0 && badN === 0)
    sizhuVerdict = "双方四柱地支无明显刑冲合害，相处平顺、少有大的拉扯，重在主动制造交集与共同话题。";
  else if (heN >= badN + 2) sizhuVerdict = "合多于冲，命盘相互吸引之力强，是天然亲近、容易长久的一对。";
  else if (badN >= heN + 2)
    sizhuVerdict = "冲刑偏多，二人个性与节奏差异较明显——并非不可，但更考验沟通与耐心，宜慢热经营。";
  else sizhuVerdict = "合与冲并存，关系有张力也有吸引，相处中既有甜蜜也需磨合，用心即能愈走愈稳。";
  sizhuHtml +=
    '<p style="text-indent:2em;"><strong style="color:var(--accent-red);">【小结】</strong>' +
    sizhuVerdict +
    "</p>";
  document.getElementById("hehun-sizhu").innerHTML = sizhuHtml;
  function childStars(p) {
    return p.gender === "male" ? ["正官", "七杀"] : ["食神", "伤官"];
  }
  function countChildStar(p) {
    var stars = childStars(p),
      cnt = 0,
      dg = p.dayPillar.gan;
    var ps = [p.yearPillar, p.monthPillar, p.hourPillar];
    ps.forEach(function (x) {
      if (x && stars.indexOf(getShiShen(dg, x.gan)) >= 0) cnt++;
    });
    if (p.hourPillar)
      (DZ_CG[p.hourPillar.zhi] || []).forEach(function (g) {
        if (stars.indexOf(getShiShen(dg, g)) >= 0) cnt += 0.5;
      });
    return cnt;
  }
  var noHour = !a.hourPillar || !b.hourPillar;
  var childWater = merged["水"] + merged["木"];
  var csA = countChildStar(a),
    csB = countChildStar(b);
  var zinvHtml =
    '<p style="text-indent:2em;margin-bottom:8px;"><strong>【子女宫】</strong>时柱为子女宫。' +
    (a.hourPillar
      ? nA + "时柱 <strong>" + a.hourPillar.gan + a.hourPillar.zhi + "</strong>"
      : nA + "时柱不详") +
    "；" +
    (b.hourPillar
      ? nB + "时柱 <strong>" + b.hourPillar.gan + b.hourPillar.zhi + "</strong>"
      : nB + "时柱不详") +
    "。" +
    (noHour ? "（有一方未填时辰，子女宫断验从略，仅供参考。）" : "") +
    "</p>";
  if (a.hourPillar && b.hourPillar) {
    var hz1 = a.hourPillar.zhi,
      hz2 = b.hourPillar.zhi;
    if (LIU_HE[hz1] === hz2 || (hz1 !== hz2 && SAN_HE[hz1] === SAN_HE[hz2]))
      zinvHtml +=
        '<p style="text-indent:2em;margin-bottom:8px;">双方子女宫相合，主在子女观念上同心、家中其乐融融。</p>';
    else if (LIU_CHONG[hz1] === hz2)
      zinvHtml +=
        '<p style="text-indent:2em;margin-bottom:8px;">双方子女宫相冲，育儿理念或聚少离多需留意，宜提前沟通教养分工。</p>';
  }
  var childTotal = csA + csB;
  var childWord;
  if (childTotal >= 3 || childWater >= 5)
    childWord =
      '合盘子女星与水木生发之气较旺，<strong style="color:#4a8a5a;">子女缘较厚</strong>，多子女缘、亦主晚辈得力，顺其自然即可。';
  else if (childTotal >= 1.5 || childWater >= 3)
    childWord = "合盘子女缘<strong>平和适中</strong>，缘分自然，宜在身心舒畅、生活安定之时顺势而为。";
  else
    childWord =
      "合盘子女星稍隐、水木之气偏薄，<strong>子女缘宜多用心</strong>——可调养身心、放松心态，居家多添绿意近水之景以养生发之气，不必焦虑。";
  zinvHtml +=
    '<p style="text-indent:2em;margin-bottom:8px;"><strong>【缘分厚薄】</strong>' + childWord + "</p>";
  zinvHtml +=
    '<p style="text-indent:2em;color:var(--text-muted);font-size:12px;">※ 子女缘分受双方身体、心态、时代与现实诸多因素影响，命理仅作参考，切勿据此焦虑或强求。</p>';
  document.getElementById("hehun-zinv").innerHTML = zinvHtml;
  var nowYear = new Date().getFullYear();
  var marryYears = [],
    childYears = [];
  for (var yy = nowYear; yy <= nowYear + 10; yy++) {
    var liunianZhi = getYearPillar(yy).zhi;
    var sx = SHENG_XIAO[DI_ZHI.indexOf(liunianZhi)];
    var marryHit = "";
    [
      { p: a, n: nA },
      { p: b, n: nB },
    ].forEach(function (o) {
      var dz = o.p.dayPillar.zhi;
      if (LIU_HE[dz] === liunianZhi) marryHit += (marryHit ? "；" : "") + "合" + o.n + "夫妻宫";
      else if (dz !== liunianZhi && SAN_HE[dz] === SAN_HE[liunianZhi])
        marryHit += (marryHit ? "；" : "") + "三合" + o.n + "夫妻宫";
    });
    if (marryHit && marryYears.length < 4) marryYears.push({ y: yy, sx: sx, why: marryHit });
    if (a.hourPillar || b.hourPillar) {
      var childHit = false;
      [a, b].forEach(function (p) {
        if (!p.hourPillar) return;
        var tz = p.hourPillar.zhi;
        if (LIU_HE[tz] === liunianZhi || (tz !== liunianZhi && SAN_HE[tz] === SAN_HE[liunianZhi]))
          childHit = true;
      });
      if (childHit && childYears.length < 4) childYears.push({ y: yy, sx: sx });
    }
  }
  var timingHtml = "";
  if (marryYears.length) {
    timingHtml +=
      '<p style="text-indent:2em;margin-bottom:8px;"><strong style="color:#4a8a5a;">【宜婚之年】</strong>未来十年中，以下年份流年地支与夫妻宫相合，是较利成婚、定情之年：</p>' +
      '<div style="margin-bottom:10px;">' +
      marryYears
        .map(function (o) {
          return (
            '<span class="tag tag-green" style="font-size:13px;">' +
            o.y +
            "（" +
            o.sx +
            "年）· " +
            o.why +
            "</span>"
          );
        })
        .join(" ") +
      "</div>";
  } else {
    timingHtml +=
      '<p style="text-indent:2em;margin-bottom:8px;"><strong>【宜婚之年】</strong>未来十年无特别突出的「合夫妻宫」之年，不必拘泥年份——择双方都顺遂、家人皆欢喜之时完婚即为吉。</p>';
  }
  if (a.hourPillar || b.hourPillar) {
    if (childYears.length) {
      timingHtml +=
        '<p style="text-indent:2em;margin-bottom:8px;"><strong style="color:var(--accent-gold);">【宜添丁之年】</strong>以下年份与子女宫相合，添丁之缘较显：</p>' +
        '<div style="margin-bottom:6px;">' +
        childYears
          .map(function (o) {
            return (
              '<span class="tag tag-gold" style="font-size:13px;">' + o.y + "（" + o.sx + "年）</span>"
            );
          })
          .join(" ") +
        "</div>";
    } else {
      timingHtml +=
        '<p style="text-indent:2em;margin-bottom:8px;"><strong>【宜添丁之年】</strong>未来十年未见明显与子女宫相合之年，顺其自然、身心舒畅之时即是好时机。</p>';
    }
  } else {
    timingHtml +=
      '<p style="text-indent:2em;margin-bottom:8px;color:var(--text-muted);">（双方时辰不全，添丁之年从略。）</p>';
  }
  timingHtml +=
    '<p style="text-indent:2em;color:var(--text-muted);font-size:12px;">※ 择年仅为传统民俗参考，真正的良辰是二人皆准备好、心意笃定之时。</p>';
  document.getElementById("hehun-timing").innerHTML = timingHtml;
  var strongA = a.xiyong.strengthName.indexOf("强") >= 0,
    strongB = b.xiyong.strengthName.indexOf("强") >= 0;
  var weakA = a.xiyong.strengthName.indexOf("弱") >= 0,
    weakB = b.xiyong.strengthName.indexOf("弱") >= 0;
  var strengthDesc;
  if ((strongA && weakB) || (weakA && strongB))
    strengthDesc =
      '一方日主偏旺、一方偏弱，<strong style="color:#4a8a5a;">刚柔相济</strong>，恰是一个主动、一个包容的互补格局，最易长久——强者宜多体贴入微，弱者宜多给予支持与肯定。';
  else if (strongA && strongB)
    strengthDesc =
      "双方日主<strong>皆偏旺</strong>，个性都强、主见十足，是势均力敌的组合。相处宜明确分工、各管一摊，互留空间，避免事事争主导而硬碰硬。";
  else if (weakA && weakB)
    strengthDesc =
      "双方日主<strong>皆偏弱</strong>，性情温和、不喜争执，感情细腻体贴；惟遇大事决断稍缓，宜共同商量、彼此打气，必要时多借父母长辈、贵人之力。";
  else
    strengthDesc =
      "双方日主强弱适中，性情平和，相处张弛有度，是稳健踏实的一对，重在用心经营、细水长流。";
  var favEls = [];
  [a.xiyong.xiShen, a.xiyong.yongShen, b.xiyong.xiShen, b.xiyong.yongShen].forEach(function (w) {
    if (w && favEls.indexOf(w) < 0) favEls.push(w);
  });
  var colorStr = favEls
    .map(function (w) {
      return WX_COLOR[w];
    })
    .join("；");
  var dirStr = favEls
    .map(function (w) {
      return w + "→" + WX_DIR[w];
    })
    .join("，");
  var numStr = favEls
    .map(function (w) {
      return WX_NUM[w];
    })
    .join("、");
  function zhiToZodiac(z) {
    return SHENG_XIAO[DI_ZHI.indexOf(z)];
  }
  var favZhiSet = {};
  [a.yearPillar.zhi, b.yearPillar.zhi].forEach(function (z) {
    if (LIU_HE[z]) favZhiSet[LIU_HE[z]] = true;
    var el = SAN_HE[z];
    for (var k in SAN_HE) {
      if (SAN_HE[k] === el && k !== z) favZhiSet[k] = true;
    }
  });
  var favZodiacs = Object.keys(favZhiSet).map(zhiToZodiac).slice(0, 5);
  var manage = [];
  if (score5 >= 80) manage.push("夫妻宫相合，二人天然亲近、家宅安宁，平日只需保持坦诚，便能长保和顺");
  else if (score5 < 60)
    manage.push("夫妻宫稍欠和，宜婚期、婚房择吉，减少长期两地分居，遇分歧当晚化解、不留隔夜气");
  if (score1 >= 80) manage.push("生肖年命相合，志趣相投，可多培养共同爱好、结伴出游，感情愈久弥坚");
  else if (score1 < 60)
    manage.push("生肖年命略有冲刑，争执时各退一步，可在卧室摆放对方年支「六合」属相的吉祥物以化解");
  if (score3 >= 78)
    manage.push("用神互补极佳，是彼此命中的贵人，重大决策不妨多听对方意见，往往能旺运助力");
  else if (score3 < 64)
    manage.push(
      "用神互补偏弱，宜借居家方位、衣着颜色，刻意补足彼此喜用（" +
        a.xiyong.xiShen +
        "、" +
        b.xiyong.xiShen +
        "）",
    );
  if (score2 < 60)
    manage.push("日主一方较主导，强势的一方宜放低姿态、以柔化刚，给对方多一些被需要的空间");
  manage.push("钱财上宜共同规划、账目透明；家务与责任分工清晰，是减少摩擦的根本");
  manage.push("每逢节庆、纪念日用心经营仪式感，言语多赞美、少指责，感情账户常存常满");
  var jiaWord;
  if (merged["水"] + merged["木"] >= 4)
    jiaWord = "合盘水木之气充盈，主子女缘佳、家中生气勃勃，宜顺其自然、善加养育";
  else if (missingMerged.indexOf("水") >= 0 || missingMerged.indexOf("木") >= 0)
    jiaWord = "合盘水木之气稍薄，子女缘宜多用心培育，居家可添绿植、近水之景以养生发之气";
  else jiaWord = "合盘生育之气平和，家庭氛围宜温暖包容，子女自会健康成长";
  var advice = "";
  advice +=
    '<p style="text-indent:2em;margin-bottom:10px;"><strong style="color:var(--accent-red);">【综合论断】</strong>经合八字、较生肖、衡五行喜忌，<strong>' +
    nA +
    "</strong> 与 <strong>" +
    nB +
    '</strong> 二人合婚共得 <strong style="color:' +
    vcolor +
    ';">' +
    total +
    ' 分</strong>，断为「<strong style="color:' +
    vcolor +
    ';">' +
    verdict +
    "</strong>」。";
  if (total >= 72)
    advice += "整体匹配度高，性情与命理多处相合，是值得珍惜的良缘，宜顺势而为、共筑家庭，白头之兆已具。";
  else if (total >= 60)
    advice +=
      "基础尚可，有相合也有需调和之处。婚姻本无满分，只要彼此用心经营、多加包容，足可成就一段美满姻缘。";
  else
    advice +=
      "命理差异相对明显——这并非「不能在一起」，而是提醒二人需投入更多理解、耐心与主动经营。若感情真挚、三观契合，后天努力同样能化解先天之不足。";
  advice += "</p>";
  advice +=
    '<p style="text-indent:2em;margin-bottom:10px;"><strong style="color:var(--accent-red);">【性情匹配】</strong>' +
    strengthDesc +
    "</p>";
  advice +=
    '<p style="text-indent:2em;margin-bottom:10px;"><strong style="color:var(--accent-red);">【婚姻经营之道】</strong></p>' +
    '<ul style="margin:0 0 10px 1.4em;padding-left:1em;line-height:1.9;">' +
    manage
      .map(function (m) {
        return "<li>" + m + "</li>";
      })
      .join("") +
    "</ul>";
  advice +=
    '<p style="text-indent:2em;margin-bottom:10px;"><strong style="color:var(--accent-red);">【家庭与子女】</strong>' +
    jiaWord +
    "。</p>";
  advice +=
    '<p style="text-indent:2em;margin-bottom:10px;"><strong style="color:var(--accent-red);">【旺运开运】</strong>' +
    "二人共同喜用五行为 <strong>" +
    (favEls.join("、") || "——") +
    "</strong>。日常可多用 <strong>" +
    (colorStr || "柔和中性色") +
    "</strong> 之装饰与衣着；" +
    "旺运方位：" +
    (dirStr || "宜清爽通风之居") +
    "；幸运数字 " +
    (numStr || "逢双") +
    "。" +
    (favZodiacs.length
      ? "宜择属 <strong>" + favZodiacs.join("、") + "</strong> 之年完婚或添丁，多得天时之助。"
      : "") +
    "</p>";
  advice +=
    '<p style="text-indent:2em;"><strong style="color:var(--accent-gold);">【大师寄语】</strong>姻缘三分天定、七分人为。' +
    "愿 <strong>" +
    nA +
    "</strong> 与 <strong>" +
    nB +
    "</strong> " +
    (total >= 72
      ? "珍惜这份难得的契合，敬之爱之，福禄绵长。"
      : total >= 60
        ? "以诚相待、以心换心，把日子过成想要的模样。"
        : "");
  advice +=
    (total < 60 ? "莫因一纸分数而生疑——真正的良缘，是两个人共同修来的。彼此守护，亦能岁岁安宁。" : "") +
    "</p>";
  document.getElementById("hehun-overall").innerHTML = advice;
  saveHistory("hehun", {
    summary: a.shengxiao + "♂♀" + b.shengxiao + " · 合婚 " + total + "分（" + verdict + "）",
    a: {
      year: rd("hh-a-year"),
      month: rd("hh-a-month"),
      day: rd("hh-a-day"),
      hour: rd("hh-a-hour", -1),
      gender: document.getElementById("hh-a-gender").value,
    },
    b: {
      year: rd("hh-b-year"),
      month: rd("hh-b-month"),
      day: rd("hh-b-day"),
      hour: rd("hh-b-hour", -1),
      gender: document.getElementById("hh-b-gender").value,
    },
  });
  showResult("hehun-result");
  showToast("合婚测算完成！");
}
function hehunClamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}
function hehunScoreLabel(score) {
  if (score >= 82) return "高匹配倾向";
  if (score >= 68) return "良好匹配倾向";
  if (score >= 55) return "可经营型匹配";
  return "高磨合需求";
}
function hehunReadPerson(prefix, label) {
  if (!M27.ready(prefix)) return { error: label + "请核对出生日期。" };
  function rd(id, def) {
    var el = document.getElementById(id),
      v = el ? parseInt(el.value) : NaN;
    return isNaN(v) ? def : v;
  }
  var year = rd(prefix + "-year");
  var month = rd(prefix + "-month");
  var day = rd(prefix + "-day");
  if (!isValidYMD(year, month, day)) return { error: label + "出生日期无效，请检查年月日。" };
  var clockRaw = document.getElementById(prefix + "-hour").value;
  var clock = parseInt(clockRaw);
  if (isNaN(clock) || clock < 0) clock = -1;
  var minEl = document.getElementById(prefix + "-minute");
  var minuteKnown = !!(minEl && minEl.value !== "");
  var minute = minuteKnown ? parseInt(minEl.value) : 0;
  if (isNaN(minute)) minute = 0;
  if (minuteKnown && clock < 0) return { error: label + "已填写分钟，请同时选择出生小时。" };
  var useTrueSolar = !!(
    document.getElementById(prefix + "-true-solar") &&
    document.getElementById(prefix + "-true-solar").checked
  );
  if (M27.unknown(prefix)) {
    clock = -1;
    minute = 0;
    minuteKnown = false;
    useTrueSolar = false;
  }
  var lngRaw = (document.getElementById(prefix + "-lng").value || "").trim();
  var longitude = lngRaw === "" ? null : parseFloat(lngRaw);
  if (useTrueSolar) {
    if (!minuteKnown) return { error: label + "启用真太阳时前需要先填写出生分钟。" };
    if (clock < 0) return { error: label + "启用真太阳时前需要先选择出生小时。" };
    if (longitude == null || isNaN(longitude) || longitude < -180 || longitude > 180)
      return { error: label + "启用真太阳时需要填写有效出生地经度。" };
  }
  return {
    year: year,
    month: month,
    day: day,
    clock: clock,
    minute: minute,
    minuteKnown: minuteKnown,
    useTrueSolar: useTrueSolar,
    longitude: longitude,
    gender: document.getElementById(prefix + "-gender").value,
  };
}
function hehunWxLine(counts) {
  return ["金", "木", "水", "火", "土"]
    .map(function (w) {
      return w + (counts[w] || 0).toFixed(1);
    })
    .join(" / ");
}
function hehunDominant(counts) {
  var arr = ["金", "木", "水", "火", "土"].map(function (w) {
    return { wx: w, v: counts[w] || 0 };
  });
  arr.sort(function (a, b) {
    return b.v - a.v;
  });
  return {
    max: arr[0],
    min: arr[arr.length - 1],
    missing: arr
      .filter(function (x) {
        return x.v === 0;
      })
      .map(function (x) {
        return x.wx;
      }),
  };
}
function hehunTenGodProfile(p) {
  var counts = {};
  var stems = [p.yearPillar.gan, p.monthPillar.gan, p.dayPillar.gan];
  if (p.hourPillar) stems.push(p.hourPillar.gan);
  [p.yearPillar, p.monthPillar, p.dayPillar, p.hourPillar].forEach(function (pp) {
    if (!pp) return;
    (DZ_CG[pp.zhi] || []).forEach(function (g) {
      stems.push(g);
    });
  });
  stems.forEach(function (g) {
    var star = g === p.dayPillar.gan ? "比肩" : getShiShen(p.dayPillar.gan, g);
    counts[star] = (counts[star] || 0) + 1;
  });
  return counts;
}
function hehunTopStars(counts) {
  return (
    Object.keys(counts)
      .sort(function (a, b) {
        return counts[b] - counts[a];
      })
      .slice(0, 3)
      .map(function (k) {
        return k + counts[k].toFixed(0);
      })
      .join("、") || "无明显集中"
  );
}
function hehunStarTone(star) {
  if (["正印", "偏印", "比肩", "食神"].indexOf(star) >= 0) return 7;
  if (["正财", "正官"].indexOf(star) >= 0) return 6;
  if (["偏财", "七杀"].indexOf(star) >= 0) return 2;
  if (["伤官", "劫财"].indexOf(star) >= 0) return -4;
  return 0;
}
function hehunSpouseStars(gender) {
  if (gender === "male") return ["正财", "偏财"];
  if (gender === "female") return ["正官", "七杀"];
  return [];
}
function hehunStructureProfile(p) {
  var dom = hehunDominant(p.wxCount);
  var monthWx = DZ_WX[p.monthPillar.zhi];
  var deLing = monthWx === p.dayWx || monthWx === wxShengWo(p.dayWx);
  var values = ["金", "木", "水", "火", "土"].map(function (w) {
    return p.wxCount[w] || 0;
  });
  var mean =
    values.reduce(function (s, v) {
      return s + v;
    }, 0) / 5;
  var excessive = dom.max.v >= mean * 1.75;
  var level =
    deLing && !excessive && dom.missing.length <= 1 ? 3 : !excessive && dom.missing.length <= 2 ? 2 : 1;
  var label = level === 3 ? "结构较完整" : level === 2 ? "结构可用但有偏重" : "结构偏斜需外部调节";
  return {
    level: level,
    label: label,
    deLing: deLing,
    dominant: dom.max.wx,
    weak: dom.min.wx,
    missing: dom.missing,
    excessive: excessive,
  };
}
function hehunBranchRelation(z1, z2) {
  var LIU_PO = {
    子: "酉",
    酉: "子",
    丑: "辰",
    辰: "丑",
    寅: "亥",
    亥: "寅",
    卯: "午",
    午: "卯",
    巳: "申",
    申: "巳",
    未: "戌",
    戌: "未",
  };
  if (LIU_HE[z1] === z2) return { type: "六合", kind: "good" };
  if (z1 !== z2 && SAN_HE[z1] === SAN_HE[z2]) return { type: "三合", kind: "good" };
  if (LIU_CHONG[z1] === z2) return { type: "冲", kind: "risk" };
  if (LIU_HAI[z1] === z2) return { type: "害", kind: "risk" };
  if (isXing(z1, z2)) return { type: "刑", kind: "risk" };
  if (LIU_PO[z1] === z2) return { type: "破", kind: "risk" };
  if (z1 === z2) return { type: "同支", kind: "same" };
  return { type: "平", kind: "neutral" };
}
function hehunBuildInteractions(a, b, nA, nB) {
  var palaceName = { 0: "年·根基", 1: "月·现实节奏", 2: "日·亲密关系", 3: "时·未来规划" };
  function pillarsOf(p) {
    var arr = [p.yearPillar, p.monthPillar, p.dayPillar];
    arr.push(p.hourPillar || null);
    return arr;
  }
  var aPil = pillarsOf(a),
    bPil = pillarsOf(b);
  var good = [],
    risk = [],
    same = [];
  for (var pi = 0; pi < 4; pi++) {
    if (!aPil[pi]) continue;
    for (var pj = 0; pj < 4; pj++) {
      if (!bPil[pj]) continue;
      var rel = hehunBranchRelation(aPil[pi].zhi, bPil[pj].zhi);
      if (rel.type === "平") continue;
      var tag =
        nA +
        "[" +
        palaceName[pi] +
        "]" +
        aPil[pi].zhi +
        " × " +
        nB +
        "[" +
        palaceName[pj] +
        "]" +
        bPil[pj].zhi +
        "：" +
        rel.type;
      if (rel.kind === "good") good.push(tag);
      else if (rel.kind === "risk") risk.push(tag);
      else same.push(tag);
    }
  }
  return { good: good, risk: risk, same: same };
}
function hehunTemporal(a, b) {
  var nowYear = new Date().getFullYear();
  var stable = [],
    risk = [];
  for (var yy = nowYear; yy <= nowYear + 10; yy++) {
    var z = getYearPillar(yy).zhi;
    var sx = SHENG_XIAO[DI_ZHI.indexOf(z)];
    var hitGood = [],
      hitRisk = [];
    [a.dayPillar.zhi, b.dayPillar.zhi].forEach(function (dz, idx) {
      var who = idx === 0 ? "A方日支" : "B方日支";
      var rel = hehunBranchRelation(dz, z);
      if (rel.kind === "good") hitGood.push(who + rel.type);
      if (rel.kind === "risk") hitRisk.push(who + rel.type);
    });
    if (hitGood.length) stable.push({ y: yy, sx: sx, why: hitGood.join("、") });
    if (hitRisk.length) risk.push({ y: yy, sx: sx, why: hitRisk.join("、") });
  }
  var score = hehunClamp(72 + stable.length * 3 - risk.length * 4, 45, 92);
  return { stable: stable, risk: risk, score: score };
}
function _doHehun() {
  var aIn = hehunReadPerson("hh-a", "A方");
  if (aIn.error) {
    showToast("⚠ " + aIn.error);
    return;
  }
  var bIn = hehunReadPerson("hh-b", "B方");
  if (bIn.error) {
    showToast("⚠ " + bIn.error);
    return;
  }
  var a = computePersonChart(aIn);
  var b = computePersonChart(bIn);
  var roleA = a.gender === "male" ? "男方" : "女方";
  var roleB = b.gender === "male" ? "男方" : "女方";
  var nA = "A方（" + roleA + "）",
    nB = "B方（" + roleB + "）";
  var clsA = a.gender === "male" ? "male" : "female";
  var clsB = b.gender === "male" ? "male" : "female";
  document.getElementById("hehun-couple").innerHTML =
    '<div class="hehun-couple">' +
    '<div class="hehun-person ' +
    clsA +
    '">' +
    '<div class="role ' +
    clsA +
    '">' +
    nA +
    "（属" +
    a.shengxiao +
    "）</div>" +
    '<div class="bazi-line">' +
    a.baziStr +
    "</div>" +
    '<div class="meta-line">日主 ' +
    a.dayPillar.gan +
    "（" +
    a.dayWx +
    "）· " +
    a.xiyong.strengthName +
    "</div>" +
    '<div class="meta-line">喜用倾向：' +
    a.xiyong.xiShen +
    "、" +
    a.xiyong.yongShen +
    "</div>" +
    '<div class="meta-line">' +
    a.timeInfo.note +
    "</div>" +
    "</div>" +
    '<div class="hehun-center-heart">❤</div>' +
    '<div class="hehun-person ' +
    clsB +
    '">' +
    '<div class="role ' +
    clsB +
    '">' +
    nB +
    "（属" +
    b.shengxiao +
    "）</div>" +
    '<div class="bazi-line">' +
    b.baziStr +
    "</div>" +
    '<div class="meta-line">日主 ' +
    b.dayPillar.gan +
    "（" +
    b.dayWx +
    "）· " +
    b.xiyong.strengthName +
    "</div>" +
    '<div class="meta-line">喜用倾向：' +
    b.xiyong.xiShen +
    "、" +
    b.xiyong.yongShen +
    "</div>" +
    '<div class="meta-line">' +
    b.timeInfo.note +
    "</div>" +
    "</div>" +
    "</div>";
  var zr = zodiacRelation(a.yearPillar.zhi, b.yearPillar.zhi);
  var dwa = a.dayWx,
    dwb = b.dayWx;
  var dayRelScore = 68,
    dayRelDesc = "";
  if (dwa === dwb) {
    dayRelScore = 74;
    dayRelDesc = "双方日主同属" + dwa + "，理解成本较低，但冲突时容易同频固执。";
  } else if (wxSheng(dwa) === dwb) {
    dayRelScore = 84;
    dayRelDesc = nA + "日主五行生" + nB + "，模型显示 A 对 B 的支持倾向较强。";
  } else if (wxSheng(dwb) === dwa) {
    dayRelScore = 84;
    dayRelDesc = nB + "日主五行生" + nA + "，模型显示 B 对 A 的支持倾向较强。";
  } else if (wxKe(dwa) === dwb) {
    dayRelScore = 60;
    dayRelDesc = nA + "日主五行克" + nB + "，模型显示 A 更容易进入主导或要求位置。";
  } else if (wxKe(dwb) === dwa) {
    dayRelScore = 60;
    dayRelDesc = nB + "日主五行克" + nA + "，模型显示 B 更容易进入主导或要求位置。";
  } else dayRelDesc = "双方日主五行无明显生克，关系动力更多来自其他柱位和现实互动。";
  function suppliesXi(target, source) {
    var good = [target.xiyong.xiShen, target.xiyong.yongShen];
    var amt = 0;
    good.forEach(function (w) {
      amt += source.wxCount[w] || 0;
    });
    return amt;
  }
  var aGetsFromB = suppliesXi(a, b),
    bGetsFromA = suppliesXi(b, a);
  var merged = {};
  ["金", "木", "水", "火", "土"].forEach(function (w) {
    merged[w] = (a.wxCount[w] || 0) + (b.wxCount[w] || 0);
  });
  var mergedDom = hehunDominant(merged);
  var vals = ["金", "木", "水", "火", "土"].map(function (w) {
    return merged[w];
  });
  var mean =
    vals.reduce(function (s, v) {
      return s + v;
    }, 0) / 5;
  var variance =
    vals.reduce(function (s, v) {
      return s + (v - mean) * (v - mean);
    }, 0) / 5;
  var balanceScore = hehunClamp(Math.round(96 - variance * 8 - mergedDom.missing.length * 9), 42, 96);
  var complementScore = hehunClamp(Math.round(52 + (aGetsFromB + bGetsFromA) * 6), 40, 96);
  var energyScore = Math.round(balanceScore * 0.48 + complementScore * 0.52);
  var baselineComplementScore = hehunClamp(Math.round(50 + (aGetsFromB + bGetsFromA) * 7), 40, 100);
  var baselineBalanceScore = hehunClamp(
    Math.round(100 - variance * 9 - mergedDom.missing.length * 8),
    40,
    100,
  );
  var aToB = getShiShen(a.dayPillar.gan, b.dayPillar.gan);
  var bToA = getShiShen(b.dayPillar.gan, a.dayPillar.gan);
  var aStars = hehunTenGodProfile(a),
    bStars = hehunTenGodProfile(b);
  var relationScore = hehunClamp(64 + hehunStarTone(aToB) + hehunStarTone(bToA), 38, 92);
  if (hehunSpouseStars(a.gender).indexOf(aToB) >= 0) relationScore += 6;
  if (hehunSpouseStars(b.gender).indexOf(bToA) >= 0) relationScore += 6;
  relationScore = Math.round(relationScore * 0.65 + dayRelScore * 0.35);
  relationScore = hehunClamp(relationScore, 38, 96);
  var relationType =
    relationScore >= 78
      ? "支持型 / 互补型"
      : ["正官", "七杀", "正财", "偏财"].indexOf(aToB) >= 0 ||
          ["正官", "七杀", "正财", "偏财"].indexOf(bToA) >= 0
        ? "控制型倾向"
        : relationScore < 58
          ? "消耗型倾向"
          : "成长型";
  var za = a.dayPillar.zhi,
    zb = b.dayPillar.zhi;
  var dayBranchRel = hehunBranchRelation(za, zb);
  var dayBranchScore =
    dayBranchRel.kind === "good"
      ? 90
      : dayBranchRel.kind === "risk"
        ? 48
        : dayBranchRel.kind === "same"
          ? 74
          : 68;
  var interactions = hehunBuildInteractions(a, b, nA, nB);
  var goodPressure =
    Math.min(interactions.good.length, 4) * 3.2 + Math.max(0, interactions.good.length - 4) * 1.2;
  var riskPressure =
    Math.min(interactions.risk.length, 4) * 3.4 + Math.max(0, interactions.risk.length - 4) * 1.4;
  var interactionScore = hehunClamp(
    Math.round(dayBranchScore * 0.48 + zr.score * 0.18 + 70 * 0.34 + goodPressure - riskPressure),
    35,
    96,
  );
  var sa = hehunStructureProfile(a),
    sb = hehunStructureProfile(b);
  var levelGap = Math.abs(sa.level - sb.level);
  var strongA = a.xiyong.strengthName.indexOf("强") >= 0,
    strongB = b.xiyong.strengthName.indexOf("强") >= 0;
  var weakA = a.xiyong.strengthName.indexOf("弱") >= 0,
    weakB = b.xiyong.strengthName.indexOf("弱") >= 0;
  var hierarchyScore =
    76 -
    levelGap * 8 -
    ((strongA && strongB) || (weakA && weakB) ? 8 : 0) +
    ((strongA && weakB) || (weakA && strongB) ? 8 : 0);
  if (sa.missing.length + sb.missing.length > 3) hierarchyScore -= 5;
  hierarchyScore = hehunClamp(Math.round(hierarchyScore), 42, 92);
  var temporal = hehunTemporal(a, b);
  var modelTotal = Math.round(
    energyScore * 0.26 +
      relationScore * 0.22 +
      interactionScore * 0.24 +
      hierarchyScore * 0.18 +
      temporal.score * 0.1,
  );
  var baselineTotal = Math.round(
    zr.score * 0.2 +
      dayRelScore * 0.18 +
      baselineComplementScore * 0.24 +
      baselineBalanceScore * 0.16 +
      dayBranchScore * 0.22,
  );
  var total = Math.round(modelTotal * 0.72 + baselineTotal * 0.28);
  var verdict = hehunScoreLabel(total);
  var vcolor = total >= 68 ? "#4a8a5a" : total >= 55 ? "var(--accent-gold)" : "var(--accent-red)";
  var dims = [
    { label: "五行旺衰", score: energyScore },
    { label: "十神关系", score: relationScore },
    { label: "地支稳定", score: interactionScore },
    { label: "格局同频", score: hierarchyScore },
    { label: "时间动态", score: temporal.score },
  ];
  var barsHtml = "";
  dims.forEach(function (d) {
    var col = d.score >= 80 ? "#4a8a5a" : d.score >= 60 ? "var(--accent-gold)" : "var(--accent-red)";
    barsHtml +=
      '<div class="hehun-bar">' +
      '<span class="label">' +
      d.label +
      "</span>" +
      '<div class="progress"><div class="fill" style="width:' +
      d.score +
      "%;background:linear-gradient(90deg," +
      col +
      "," +
      col +
      ');"></div></div>' +
      '<span class="score">' +
      d.score +
      "</span></div>";
  });
  document.getElementById("hehun-bars").innerHTML =
    '<div style="height:240px;margin-bottom:8px;"><canvas id="hehun-radar-chart"></canvas></div>' +
    barsHtml;
  drawHehunRadar(dims);
  document.getElementById("hehun-total").innerHTML =
    '<div class="big" style="color:' +
    vcolor +
    ';">' +
    total +
    '<span style="font-size:22px;">分</span></div>' +
    '<div class="verdict" style="color:' +
    vcolor +
    ';">' +
    verdict +
    "</div>" +
    '<p style="color:var(--text-muted);font-size:12px;margin-top:8px;">基础五维 ' +
    baselineTotal +
    " 分，多模型校正 " +
    modelTotal +
    " 分；最终分为校准后的结构评分，只表示关系倾向，不代表命运结论。</p>";
  var systemType, systemWhy;
  if (interactionScore < 56 || riskPressure >= goodPressure + 8) {
    systemType = "冲突型系统（Conflict System）";
    systemWhy = "地支冲刑害破触发点偏多，亲密关系中的节奏差异和情绪误读概率较高。";
  } else if (energyScore < 58 && relationScore < 65) {
    systemType = "消耗型系统（Draining System）";
    systemWhy = "五行互补不足且十神支持关系不强，容易出现一方持续输出、另一方接收不足的结构。";
  } else if (energyScore >= 72 && interactionScore >= 62 && relationScore >= 66) {
    systemType = "互补型系统（Complementary System）";
    systemWhy = "五行补益、十神关系与地支稳定性均处在较可用区间，关系有较好的协作基础。";
  } else {
    systemType = "成长型系统（Co-evolution System）";
    systemWhy = "模型同时显示吸引与差异，关系质量更依赖沟通训练、边界管理和共同目标。";
  }
  document.getElementById("hehun-shengxiao").innerHTML =
    '<div class="model-card">' +
    "<h4>" +
    systemType +
    "</h4>" +
    "<p><strong>分类依据：</strong>" +
    systemWhy +
    "</p>" +
    '<div class="model-kv">年支关系：' +
    a.shengxiao +
    " × " +
    b.shengxiao +
    "，" +
    zr.type +
    "。" +
    zr.desc +
    "</div>" +
    "</div>";
  var modelHtml =
    '<div class="model-grid">' +
    '<div class="model-card"><h4>五行旺衰模型</h4>' +
    "<p><strong>结构描述：</strong>A方" +
    a.xiyong.strengthName +
    "，B方" +
    b.xiyong.strengthName +
    "；合盘五行为 " +
    hehunWxLine(merged) +
    "。</p>" +
    "<p><strong>关键变量：</strong>A从B获得喜用分量 " +
    aGetsFromB.toFixed(1) +
    "，B从A获得喜用分量 " +
    bGetsFromA.toFixed(1) +
    "；合盘偏旺为" +
    mergedDom.max.wx +
    "，偏弱为" +
    mergedDom.min.wx +
    "。</p>" +
    "<p><strong>推理逻辑：</strong>" +
    dayRelDesc +
    "互补分量越高、合盘缺失越少，模型越倾向稳定；偏旺偏枯会提高现实磨合成本。</p></div>" +
    '<div class="model-card"><h4>十神关系模型</h4>' +
    "<p><strong>结构描述：</strong>A看B为「" +
    aToB +
    "」，B看A为「" +
    bToA +
    "」，关系类型判为" +
    relationType +
    "。</p>" +
    "<p><strong>关键变量：</strong>A盘十神集中：" +
    hehunTopStars(aStars) +
    "；B盘十神集中：" +
    hehunTopStars(bStars) +
    "。</p>" +
    "<p><strong>推理逻辑：</strong>印比食神偏支持，财官杀偏责任或控制，伤官劫财偏表达冲撞；双方互看十神决定依赖与主导方向。</p></div>" +
    '<div class="model-card"><h4>地支互动模型</h4>' +
    "<p><strong>结构描述：</strong>日支关系为" +
    za +
    " × " +
    zb +
    "：" +
    dayBranchRel.type +
    "；全盘相合 " +
    interactions.good.length +
    " 项，风险互动 " +
    interactions.risk.length +
    " 项。</p>" +
    "<p><strong>关键变量：</strong>年支" +
    zr.type +
    "，日支" +
    dayBranchRel.type +
    "，时柱" +
    (!a.hourPillar || !b.hourPillar ? "有缺失" : "已纳入") +
    "。</p>" +
    "<p><strong>推理逻辑：</strong>日支权重最高，其次看四柱交叉的合冲刑害破；合多增强吸引，冲刑害破多提高触发频率。</p></div>" +
    '<div class="model-card"><h4>结构格局模型</h4>' +
    "<p><strong>结构描述：</strong>A方" +
    sa.label +
    "，B方" +
    sb.label +
    "；结构层级差为 " +
    levelGap +
    "。</p>" +
    "<p><strong>关键变量：</strong>A偏重" +
    sa.dominant +
    "、弱项" +
    sa.weak +
    "；B偏重" +
    sb.dominant +
    "、弱项" +
    sb.weak +
    "。</p>" +
    "<p><strong>推理逻辑：</strong>双方强弱、得令与五行偏枯程度越接近，系统同频度越高；一强一弱可互补，但需要避免权力不对等。</p></div>" +
    "</div>";
  document.getElementById("hehun-wuxing").innerHTML = modelHtml;
  var riskList = [];
  if (interactions.risk.length)
    riskList.push(
      "结构性冲突来源：" +
        interactions.risk.slice(0, 5).join("；") +
        (interactions.risk.length > 5 ? "；等" : ""),
    );
  else riskList.push("结构性冲突来源：全盘未见高频冲刑害破，但仍需关注现实压力触发。");
  if (strongA && strongB)
    riskList.push("情绪触发机制：双方日主偏强，争执中都倾向坚持自己的判断，容易进入“谁说了算”的拉扯。");
  else if (weakA && weakB)
    riskList.push("情绪触发机制：双方日主偏弱，冲突中可能回避表达，问题容易延后累积。");
  else riskList.push("情绪触发机制：一方较主导、一方较调和时，若责任分配不清，容易形成压力不对称。");
  if (!a.hourPillar || !b.hourPillar)
    riskList.push("长期不稳定因素：时柱资料不完整，未来规划、子女观与晚期节奏相关变量未完全进入模型。");
  if (temporal.risk.length)
    riskList.push(
      "长期不稳定因素：未来十年存在 " +
        temporal.risk.length +
        " 个流年触发窗口，适合提前做沟通和财务计划。",
    );
  document.getElementById("hehun-gong").innerHTML =
    '<ul class="hehun-list">' +
    riskList
      .map(function (x) {
        return "<li>" + x + "</li>";
      })
      .join("") +
    "</ul>";
  function tagBlock(title, arr, cls, emptyText) {
    if (!arr.length) return "<p><strong>" + title + "</strong>：" + emptyText + "</p>";
    return (
      '<p style="margin-bottom:6px;"><strong>' +
      title +
      "（" +
      arr.length +
      '）</strong></p><div style="margin-bottom:10px;">' +
      arr
        .map(function (t) {
          return '<span class="tag ' + cls + '" style="font-size:12px;">' + t + "</span>";
        })
        .join(" ") +
      "</div>"
    );
  }
  document.getElementById("hehun-sizhu").innerHTML =
    tagBlock(
      "相合结构",
      interactions.good,
      "tag-green",
      "未见明显六合或三合，关系需要更多现实共同目标来增强连接。",
    ) +
    tagBlock(
      "同支结构",
      interactions.same,
      "tag-gold",
      "未见明显同支，双方节奏差异更多由其他变量决定。",
    ) +
    tagBlock("冲刑害破结构", interactions.risk, "tag-red", "未见明显冲刑害破，结构冲突频率较低。") +
    '<p style="text-indent:2em;color:var(--text-muted);font-size:12px;">冲突强度按日支、四柱交叉频率与风险类型综合估算；它描述触发概率，不代表事件必然发生。</p>';
  var adv = [];
  if (aGetsFromB > 0 || bGetsFromA > 0)
    adv.push(
      "能量互补点：双方命盘能向对方喜用方向提供 " +
        (aGetsFromB + bGetsFromA).toFixed(1) +
        " 的五行分量，适合把优势转化为现实支持。",
    );
  if ((strongA && weakB) || (weakA && strongB))
    adv.push(
      "性格互补点：一方偏主动、一方偏调和，适合采用“主导者负责推进，调和者负责校准节奏”的协作方式。",
    );
  else adv.push("性格互补点：双方强弱结构接近，理解成本较低，适合通过明确分工降低重复争执。");
  if (interactions.good.length >= interactions.risk.length)
    adv.push("长期协同可能性：相合结构不少于风险结构，共同项目、家庭计划和长期目标能增强关系黏性。");
  else adv.push("长期协同可能性：虽然风险结构较多，但只要把冲突流程制度化，关系仍可向成长型系统演化。");
  document.getElementById("hehun-zinv").innerHTML =
    '<ul class="hehun-list">' +
    adv
      .map(function (x) {
        return "<li>" + x + "</li>";
      })
      .join("") +
    "</ul>";
  var timingHtml = "";
  if (temporal.stable.length) {
    timingHtml +=
      "<p><strong>稳定期倾向：</strong>" +
      temporal.stable
        .slice(0, 5)
        .map(function (o) {
          return o.y + "年（" + o.sx + "年，" + o.why + "）";
        })
        .join("；") +
      "。</p>";
  } else {
    timingHtml +=
      "<p><strong>稳定期倾向：</strong>未来十年未见特别集中的合日支窗口，关系稳定更依赖现实经营节奏。</p>";
  }
  if (temporal.risk.length) {
    timingHtml +=
      "<p><strong>风险窗口期：</strong>" +
      temporal.risk
        .slice(0, 5)
        .map(function (o) {
          return o.y + "年（" + o.sx + "年，" + o.why + "）";
        })
        .join("；") +
      "。</p>";
  } else {
    timingHtml += "<p><strong>风险窗口期：</strong>未来十年未见明显日支冲刑害破集中触发。</p>";
  }
  timingHtml +=
    '<p style="color:var(--text-muted);font-size:12px;">时间动态只表示流年地支与双方日支的结构触发，不用于决定婚期或人生选择。</p>';
  document.getElementById("hehun-timing").innerHTML = timingHtml;
  var advice = [
    "行为调整建议：把重大决策拆成“信息收集、各自表态、共同决定”三步，避免由强势一方直接定案。",
    "沟通结构优化：争执时先复述对方观点，再表达自己的需求；每次只处理一个议题，避免翻旧账。",
    "冲突规避策略：在风险窗口或压力较大阶段，提前约定财务边界、家务分工和双方家庭介入边界。",
    "关系维护策略：每月做一次关系复盘，讨论支持感、压力点和下月分工，把命理提示转化为可执行的协作机制。",
  ];
  document.getElementById("hehun-overall").innerHTML =
    '<p style="text-indent:2em;margin-bottom:10px;"><strong style="color:var(--accent-red);">模型结论：</strong>' +
    nA +
    " 与 " +
    nB +
    ' 的关系匹配度为 <strong style="color:' +
    vcolor +
    ';">' +
    total +
    " 分</strong>，属于「" +
    verdict +
    "」。" +
    "该结论来自五行旺衰、十神关系、地支互动、结构格局与时间动态的交叉评分。</p>" +
    '<ul class="hehun-list">' +
    advice
      .map(function (x) {
        return "<li>" + x + "</li>";
      })
      .join("") +
    "</ul>";
  saveHistory("hehun", {
    summary: a.shengxiao + " × " + b.shengxiao + " · 合婚模型 " + total + "分（" + verdict + "）",
    a: {
      year: aIn.year,
      month: aIn.month,
      day: aIn.day,
      clock: aIn.clock,
      minute: aIn.minute,
      minuteKnown: aIn.minuteKnown,
      useTrueSolar: aIn.useTrueSolar,
      longitude: aIn.longitude,
      gender: aIn.gender,
    },
    b: {
      year: bIn.year,
      month: bIn.month,
      day: bIn.day,
      clock: bIn.clock,
      minute: bIn.minute,
      minuteKnown: bIn.minuteKnown,
      useTrueSolar: bIn.useTrueSolar,
      longitude: bIn.longitude,
      gender: bIn.gender,
    },
  });
  showResult("hehun-result");
  showToast("合婚模型分析完成！");
}
