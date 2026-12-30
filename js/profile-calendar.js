var PROFILE_KEY = "xuanxu_profile_v1";
function loadProfile() {
  return M27.current();
}
function saveProfileObj(p) {
  return M27.saveFromBazi(p);
}
function clockToShichenIdx(h) {
  return h === 23 ? 0 : Math.floor((h + 1) / 2);
}
var SHICHEN_NAMES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
function shichenNameOf(h) {
  return SHICHEN_NAMES[clockToShichenIdx(h)] + "时";
}
function syncHehunSolarToggle(prefix) {
  var minEl = document.getElementById(prefix + "-minute");
  var ck = document.getElementById(prefix + "-true-solar");
  var note = document.getElementById(prefix + "-solar-note");
  if (!minEl || !ck) return;
  var ready = minEl.value !== "";
  if (ready && ck.disabled) ck.checked = true;
  ck.disabled = !ready;
  if (!ready) ck.checked = false;
  if (note) note.textContent = ready ? "可启用真太阳时；启用后经度必填。" : "需先填写出生分钟。";
}
function initHehunTimeControls() {
  ["hh-a", "hh-b"].forEach(function (prefix) {
    var hourSel = document.getElementById(prefix + "-hour");
    if (hourSel) {
      var hhHtml = '<option value="-1">不详 / 不计时柱</option>';
      for (var hh = 0; hh < 24; hh++)
        hhHtml +=
          '<option value="' +
          hh +
          '">' +
          String(hh).padStart(2, "0") +
          "点（" +
          shichenNameOf(hh) +
          "）</option>";
      hourSel.innerHTML = hhHtml;
      hourSel.value = "-1";
    }
    var minSel = document.getElementById(prefix + "-minute");
    if (minSel) {
      var mmHtml = '<option value="">不详 / 不校分</option>';
      for (var mm = 0; mm < 60; mm++)
        mmHtml += '<option value="' + mm + '">' + String(mm).padStart(2, "0") + "分</option>";
      minSel.innerHTML = mmHtml;
      minSel.value = "";
      minSel.addEventListener("change", function () {
        syncHehunSolarToggle(prefix);
      });
    }
    var ck = document.getElementById(prefix + "-true-solar");
    if (ck)
      ck.addEventListener("change", function () {
        syncHehunSolarToggle(prefix);
      });
    syncHehunSolarToggle(prefix);
  });
}
function setVal(id, v) {
  var el = document.getElementById(id);
  if (el != null && v != null) el.value = v;
}
function applyProfileToForms() {
  var p = loadProfile();
  if (!p) return;
  setVal("bazi-year", p.year);
  setVal("bazi-month", p.month);
  setVal("bazi-day", p.day);
  setVal("bazi-name", p.name || "");
  setVal("bazi-lng", p.lng != null ? p.lng : "");
  setVal("bazi-clock", p.clock);
  setVal("bazi-minute", p.minute != null ? p.minute : 0);
  setVal("bazi-gender", p.gender);
  var baziSolar = document.getElementById("bazi-use-true-solar");
  if (baziSolar) baziSolar.checked = p.useTrueSolar !== false;
  updateShichenLabel();
  setVal("ziwei-year", p.year);
  setVal("ziwei-month", p.month);
  setVal("ziwei-day", p.day);
  setVal("ziwei-clock", p.ziweiClock != null ? p.ziweiClock : p.clock != null ? p.clock : 12);
  setVal("ziwei-minute", p.ziweiMinute != null ? p.ziweiMinute : p.minute != null ? p.minute : 0);
  setVal("ziwei-lng", p.ziweiLng != null ? p.ziweiLng : p.lng != null ? p.lng : "");
  setVal(
    "ziwei-hour",
    p.ziweiHour != null ? p.ziweiHour : p.clock != null ? clockToShichenIdx(p.clock) : 6,
  );
  setVal("ziwei-gender", p.gender);
  var ziweiSolar = document.getElementById("ziwei-use-true-solar");
  if (ziweiSolar) ziweiSolar.checked = p.ziweiUseTrueSolar !== false && p.useTrueSolar !== false;
  updateZiweiTimeLabel();
  setVal("name-year", p.year);
  setVal("name-gender", p.gender);
  setVal("zodiac-month", p.month);
  setVal("zodiac-day", p.day);
  setVal("hl-birth-year", p.year);
  setVal("hl-birth-month", p.month);
  setVal("hl-birth-day", p.day);
  setVal("hh-a-year", p.year);
  setVal("hh-a-month", p.month);
  setVal("hh-a-day", p.day);
  setVal("hh-a-gender", p.gender);
  setVal("hh-a-hour", p.clock != null ? p.clock : -1);
  setVal("hh-a-minute", p.minute != null ? p.minute : "");
  syncHehunSolarToggle("hh-a");
  window.M27?.apply(p);
}
function updateShichenLabel() {
  if (document.getElementById("bazi-unknown")?.checked) {
    document.getElementById("bazi-shichen-name").textContent = "时辰不详";
    return;
  }
  var sel = document.getElementById("bazi-clock");
  var lab = document.getElementById("bazi-shichen-name");
  if (!sel || !lab) return;
  var clock = parseInt(sel.value);
  if (isNaN(clock)) {
    lab.textContent = "请选择出生小时";
    return;
  }
  if (isNaN(clock)) clock = 0;
  var txt = "钟表：" + shichenNameOf(clock);
  var ck = document.getElementById("bazi-use-true-solar");
  var lngEl = document.getElementById("bazi-lng");
  var lngText = lngEl ? lngEl.value.trim() : "";
  var lng = lngText === "" ? null : parseFloat(lngText);
  if (ck && ck.checked && lngText !== "" && !isNaN(lng)) {
    var y = parseInt(document.getElementById("bazi-year").value);
    var m = parseInt(document.getElementById("bazi-month").value);
    var d = parseInt(document.getElementById("bazi-day").value);
    var minute = parseInt(document.getElementById("bazi-minute").value);
    if (isNaN(minute)) minute = 0;
    if (isValidYMD(y, m, d)) {
      var t = normalizeBaziTime(y, m, d, clock, minute, true, lng);
      txt +=
        " / 真太阳：" +
        SHICHEN_NAMES[t.hourIdx] +
        "时 " +
        baziPad2(t.realClock) +
        ":" +
        baziPad2(t.realMin);
      if (clockToShichenIdx(clock) !== t.hourIdx) txt += "（已变）";
    }
  }
  lab.textContent = txt;
}
function updateZiweiTimeLabel() {
  if (document.getElementById("ziwei-unknown")?.checked) {
    document.getElementById("ziwei-shichen-name").textContent = "时辰不详";
    return;
  }
  var lab = document.getElementById("ziwei-shichen-name");
  var clockEl = document.getElementById("ziwei-clock");
  if (!lab || !clockEl) return;
  if (clockEl.value === "") {
    lab.textContent = "请选择出生小时";
    return;
  }
  var clock = parseInt(clockEl.value);
  if (isNaN(clock)) clock = 12;
  var minEl = document.getElementById("ziwei-minute");
  var minute = minEl ? parseInt(minEl.value) : 0;
  if (isNaN(minute)) minute = 0;
  var idx = clockToShichenIdx(clock);
  var txt = shichenNameOf(clock) + "时";
  var ck = document.getElementById("ziwei-use-true-solar");
  var lngEl = document.getElementById("ziwei-lng");
  var lngText = lngEl ? String(lngEl.value || "").trim() : "";
  var lng = lngText === "" ? null : parseFloat(lngText);
  var y = parseInt(document.getElementById("ziwei-year").value);
  var m = parseInt(document.getElementById("ziwei-month").value);
  var d = parseInt(document.getElementById("ziwei-day").value);
  if (ck && ck.checked && lngText !== "" && !isNaN(lng) && isValidYMD(y, m, d)) {
    var t = normalizeBaziTime(y, m, d, clock, minute, true, lng);
    txt +=
      " · 真太阳时 " +
      baziPad2(t.realClock) +
      ":" +
      baziPad2(t.realMin) +
      "（" +
      SHICHEN_NAMES[t.hourIdx] +
      "）";
    idx = t.hourIdx;
  } else txt += " · " + baziPad2(clock) + ":" + baziPad2(minute);
  var hidden = document.getElementById("ziwei-hour");
  if (hidden) hidden.value = idx;
  lab.textContent = txt;
}
function renderProfileCard() {
  var p = loadProfile();
  var txt, avatar;
  if (!p) {
    txt = "点击填写生日，开启专属运势";
    avatar = "👤";
  } else {
    avatar = p.gender === "female" ? "👩" : "👨";
    txt = M27.summary(p);
  }
  document.querySelectorAll(".profile-guide").forEach(function (e) {
    e.hidden = !!p;
  });
  ["pc-info", "pc-info-m"].forEach(function (id) {
    var e = document.getElementById(id);
    if (e) e.textContent = txt;
  });
  M27.list();
  ["pc-ava", "pc-ava-m"].forEach(function (id) {
    var e = document.getElementById(id);
    if (e)
      e.innerHTML =
        '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-person"/></svg>';
  });
}
function editProfile() {
  M27.edit();
}
function syncProfileFromBazi() {
  if (!M27.ready("bazi")) return;
  var name = document.getElementById("bazi-name")
    ? document.getElementById("bazi-name").value.trim()
    : "";
  var year = parseInt(document.getElementById("bazi-year").value);
  var month = parseInt(document.getElementById("bazi-month").value);
  var day = parseInt(document.getElementById("bazi-day").value);
  var clock = parseInt(document.getElementById("bazi-clock").value) || 0;
  var minute = parseInt(document.getElementById("bazi-minute").value) || 0;
  var gender = document.getElementById("bazi-gender").value;
  var lngEl = document.getElementById("bazi-lng");
  var lngText = lngEl ? lngEl.value.trim() : "";
  var lng = lngText === "" ? null : parseFloat(lngText);
  var useTrueSolar = !!(
    document.getElementById("bazi-use-true-solar") &&
    document.getElementById("bazi-use-true-solar").checked &&
    lng != null &&
    !isNaN(lng)
  );
  saveProfileObj({
    name: name,
    year: year,
    month: month,
    day: day,
    clock: clock,
    minute: minute,
    gender: gender,
    lng: lng,
    useTrueSolar: useTrueSolar,
  });
}
function goPersonalToday() {
  var had = !!loadProfile();
  if (!had) {
    editProfile();
    if (!loadProfile()) return;
  }
  applyProfileToForms();
  switchTab("huangli");
  setTimeout(function () {
    loadHuangli();
    document.getElementById("fortune-heading").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 200);
}
function renderTodayBanner() {
  try {
    var now = new Date();
    var y = now.getFullYear(),
      m = now.getMonth() + 1,
      d = now.getDate();
    var lunar = solarToLunar(y, m, d);
    var dayPillar = getDayPillar(y, m, d);
    var lunarStr = getLunarDateStr(lunar);
    document.getElementById("tb-date").textContent = "农历 " + lunarStr;
    document.getElementById("tb-gz").textContent =
      dayPillar.gan + dayPillar.zhi + "日 · " + SHENG_XIAO[DI_ZHI.indexOf(dayPillar.zhi)] + "日";
    var civil = Solar.fromYmd(y, m, d).getLunar(),
      yiji = { yi: civil.getDayYi(), ji: civil.getDayJi() };
    document.getElementById("tb-yi").textContent = Day44.act(yiji.yi.slice(0, 4)) || "诸事不宜";
    document.getElementById("tb-ji").textContent = Day44.act(yiji.ji.slice(0, 4)) || "无";
  } catch (e) {
    document.getElementById("tb-date").textContent = "今日";
  }
}
function getHuangliYiJi(dayGan, dayZhi, lunar, smn) {
  try {
    var jianxing = getJianXing(smn || lunar.lunarMonth, dayZhi);
    var jxYiji = (typeof JIANXING_YIJI !== "undefined" && JIANXING_YIJI[jianxing.name]) || {
      yi: ["祭祀", "祈福"],
      ji: ["嫁娶", "安葬"],
    };
    var yiList = jxYiji.yi.slice(),
      jiList = jxYiji.ji.slice();
    if (typeof PENGZU_TG !== "undefined") {
      var pgTg = PENGZU_TG[dayGan],
        pgDz = PENGZU_DZ[dayZhi];
      [pgTg, pgDz].forEach(function (p) {
        if (!p) return;
        yiList = yiList.filter(function (y) {
          return y !== p.key && y.indexOf(p.key) < 0;
        });
        if (jiList.indexOf(p.key) < 0) jiList.push(p.key);
      });
    }
    return { yi: yiList, ji: jiList };
  } catch (e) {
    return { yi: ["祈福", "纳财"], ji: ["动土"] };
  }
}
var CAL_VIEW = { y: new Date().getFullYear(), m: new Date().getMonth() + 1 };
var CAL_SEL = null;
var SOLAR_FEST = {
  "1-1": "元旦",
  "2-14": "情人节",
  "3-8": "妇女节",
  "3-12": "植树节",
  "4-1": "愚人节",
  "5-1": "劳动节",
  "5-4": "青年节",
  "6-1": "儿童节",
  "7-1": "建党节",
  "8-1": "建军节",
  "9-10": "教师节",
  "10-1": "国庆节",
  "12-24": "平安夜",
  "12-25": "圣诞节",
};
var LUNAR_FEST = {
  "1-1": "春节",
  "1-15": "元宵",
  "2-2": "龙抬头",
  "5-5": "端午",
  "7-7": "七夕",
  "7-15": "中元",
  "8-15": "中秋",
  "9-9": "重阳",
  "12-8": "腊八",
};
function jieqiOnDate(y, m, d) {
  return jieqiOnDateExact(y, m, d);
}
function calShift(delta) {
  CAL_VIEW.m += delta;
  if (CAL_VIEW.m < 1) {
    CAL_VIEW.m = 12;
    CAL_VIEW.y -= 1;
  }
  if (CAL_VIEW.m > 12) {
    CAL_VIEW.m = 1;
    CAL_VIEW.y += 1;
  }
  if (CAL_VIEW.y < 1900 || CAL_VIEW.y > 2100) {
    CAL_VIEW = { y: CAL_SEL.y, m: CAL_SEL.m };
    return;
  }
  renderCalendar();
}
function renderCalendar() {
  var y = CAL_VIEW.y,
    m = CAL_VIEW.m;
  document.getElementById("cal-title").textContent = y + "年" + String(m).padStart(2, "0") + "月";
  var first = new Date(y, m - 1, 1);
  var startW = first.getDay();
  var daysInMonth = new Date(y, m, 0).getDate();
  var prevDays = new Date(y, m - 1, 0).getDate();
  var today = new Date();
  var tY = today.getFullYear(),
    tM = today.getMonth() + 1,
    tD = today.getDate();
  if (!CAL_SEL) CAL_SEL = { y: tY, m: tM, d: tD };
  var cells = [];
  for (var i = 0; i < startW; i++)
    cells.push({
      d: prevDays - startW + 1 + i,
      other: true,
      ym: [m === 1 ? y - 1 : y, m === 1 ? 12 : m - 1],
    });
  for (var d = 1; d <= daysInMonth; d++) cells.push({ d: d, other: false, ym: [y, m] });
  while (cells.length % 7 !== 0 || cells.length < 42) {
    cells.push({
      d: cells.length - (startW + daysInMonth) + 1,
      other: true,
      ym: [m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1],
    });
    if (cells.length >= 42) break;
  }
  var html = "";
  cells.forEach(function (c) {
    var cy = c.ym[0],
      cm = c.ym[1],
      cd = c.d;
    var sub = "",
      subCls = "";
    var jq = jieqiOnDate(cy, cm, cd);
    var sf = SOLAR_FEST[cm + "-" + cd];
    var lf = null,
      lunarDay = "";
    try {
      var lu = solarToLunar(cy, cm, cd);
      lf = !lu.isLeap && LUNAR_FEST[lu.lunarMonth + "-" + lu.lunarDay];
      lunarDay = lunarDayStr(lu);
    } catch (e) {}
    if (lf) {
      sub = lf;
      subCls = "fest";
    } else if (sf) {
      sub = sf;
      subCls = "fest";
    } else if (jq) {
      sub = jq;
      subCls = "jq";
    } else {
      sub = lunarDay;
    }
    if (document.documentElement.lang === "en" && (lf || sf))
      sub = {
        元旦: "New Year",
        情人节: "Valentine",
        妇女节: "Women",
        植树节: "Trees",
        愚人节: "Fools",
        劳动节: "Labor",
        青年节: "Youth",
        儿童节: "Kids",
        建党节: "Party",
        建军节: "Army",
        教师节: "Teachers",
        国庆节: "National",
        平安夜: "Eve",
        圣诞节: "Xmas",
        春节: "LNY",
        元宵: "Lantern",
        龙抬头: "Dragon",
        端午: "Duanwu",
        七夕: "Qixi",
        中元: "Ghost",
        中秋: "Mid-Aut",
        重阳: "Double 9",
        腊八: "Laba",
      }[lf || sf];
    var isToday = cy === tY && cm === tM && cd === tD;
    var isSel = cy === CAL_SEL.y && cm === CAL_SEL.m && cd === CAL_SEL.d;
    html +=
      '<div class="cal-cell' +
      (c.other ? " other" : "") +
      (isToday ? " today" : "") +
      (isSel ? " sel" : "") +
      '" onclick="selectCalDay(' +
      cy +
      "," +
      cm +
      "," +
      cd +
      ')">' +
      '<div class="c-sol">' +
      cd +
      "</div>" +
      '<div class="c-sub ' +
      subCls +
      '">' +
      sub +
      "</div></div>";
  });
  document.getElementById("cal-grid").innerHTML = html;
  renderDayDetail(CAL_SEL.y, CAL_SEL.m, CAL_SEL.d);
}
function lunarDayStr(lu) {
  if (lu.lunarDay === 1) {
    var mn = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "腊"];
    return (lu.isLeap ? "闰" : "") + (mn[lu.lunarMonth - 1] || lu.lunarMonth) + "月";
  }
  var s = getLunarDateStr(lu);
  var parts = s.split("月");
  return parts.length > 1 ? parts[1] : s;
}
function selectCalDay(y, m, d) {
  loadHuangli(new Date(y, m - 1, d, 12));
}
function renderDayDetail(y, m, d) {
  Day44.brief(y, m, d);
}
var WX_LUCKY_NUM = { 金: "4、9", 木: "3、8", 水: "1、6", 火: "2、7", 土: "5、0" };
var WX_DIRECTION = { 金: "正西", 木: "正东", 水: "正北", 火: "正南", 土: "西南" };
var WX_LUCKY_COLOR = {
  金: "白色、金色",
  木: "青绿、嫩绿",
  水: "黑色、深蓝",
  火: "红色、紫色",
  土: "黄色、棕色",
};
var WX_SHICHEN = {
  木: ["寅卯", "寅时(3~5点)、卯时(5~7点)"],
  火: ["巳午", "巳时(9~11点)、午时(11~13点)"],
  金: ["申酉", "申时(15~17点)、酉时(17~19点)"],
  水: ["亥子", "亥时(21~23点)、子时(23~1点)"],
  土: ["辰戌丑未", "辰时(7~9点)、未时(13~15点)"],
};
var TIANYI_DIR = {
  甲: "西南、东北",
  乙: "正南、正北",
  丙: "正西、正北",
  丁: "正西、正北",
  戊: "西南、东北",
  己: "正南、正北",
  庚: "东北、正南",
  辛: "正东、正南",
  壬: "东南、正东",
  癸: "东南、正东",
};
function renderFortune() {
  Day44.render();
}
function openYearFortune() {
  var chart = computeUserChart();
  if (!chart) {
    if (!msmConfirm36("填写生日，生成你的年度运势曲线")) return;
    editProfile();
    chart = computeUserChart();
    if (!chart) return;
  }
  switchTab("huangli");
  setTimeout(function () {
    showYearCurveModal(chart);
  }, 200);
}
function showYearCurveModal(chart) {
  var nowYear = new Date().getFullYear();
  var ms = calendarMonthScores(chart.xy, nowYear);
  var sorted = ms.slice().sort(function (a, b) {
    return b.score - a.score;
  });
  var best = sorted.slice(0, 3).map(function (x) {
    return x.month + "月";
  });
  var worst = sorted
    .slice(-3)
    .map(function (x) {
      return x.month + "月";
    })
    .reverse();
  var ov = document.getElementById("year-curve-modal");
  document.getElementById("yc-best").textContent = best.join("、");
  document.getElementById("yc-worst").textContent = worst.join("、");
  ov.style.display = "flex";
  setTimeout(function () {
    var cv = document.getElementById("year-curve-chart");
    if (cv && typeof Chart !== "undefined") {
      if (window._ycChart) window._ycChart.destroy();
      var cs = getComputedStyle(document.body);
      var red = (cs.getPropertyValue("--accent-red") || "#8b2a2a").trim();
      var gold = (cs.getPropertyValue("--accent-gold") || "#c9a44b").trim();
      var txt = (cs.getPropertyValue("--text-muted") || "#999").trim();
      window._ycChart = new Chart(cv.getContext("2d"), {
        type: "line",
        data: {
          labels: ms.map(function (x) {
            return x.month + "月";
          }),
          datasets: [
            {
              data: ms.map(function (x) {
                return x.score;
              }),
              borderColor: red,
              backgroundColor: "rgba(201,164,75,0.18)",
              fill: true,
              tension: 0.4,
              pointBackgroundColor: gold,
              pointRadius: 3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { min: 0, max: 100, ticks: { color: txt }, grid: { color: "rgba(150,150,150,0.12)" } },
            x: { ticks: { color: txt, font: { size: 10 } }, grid: { display: false } },
          },
        },
      });
    }
  }, 60);
}
function closeYearCurve() {
  document.getElementById("year-curve-modal").style.display = "none";
}
function showJieqiList() {
  var y = CAL_VIEW.y;
  var lines = JIEQI_NAMES.map(function (nm, i) {
    var jq = jieqiBeijing(y, i);
    return (
      '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border-color);"><span>' +
      nm +
      '</span><span style="color:var(--text-muted);">' +
      (jq.getMonth() + 1) +
      "月" +
      jq.getDate() +
      "日 " +
      String(jq.getHours()).padStart(2, "0") +
      ":" +
      String(jq.getMinutes()).padStart(2, "0") +
      "</span></div>"
    );
  }).join("");
  openInfoModal("🎏 " + y + "年 二十四节气（精确时刻）", lines);
}
function showImportantDays() {
  var items = [];
  for (var k in SOLAR_FEST) {
    var parts = k.split("-");
    items.push({ m: +parts[0], d: +parts[1], n: SOLAR_FEST[k] });
  }
  items.sort(function (a, b) {
    return a.m - b.m || a.d - b.d;
  });
  var lines = items
    .map(function (it) {
      return (
        '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--border-color);"><span>' +
        it.n +
        '</span><span style="color:var(--text-muted);">' +
        it.m +
        "月" +
        it.d +
        "日</span></div>"
      );
    })
    .join("");
  lines +=
    '<p style="color:var(--text-muted);font-size:12px;margin-top:8px;">农历节日（春节·端午·中秋等）请在日历中查看对应日期。</p>';
  openInfoModal("🗓 重要节日", lines);
}
function openInfoModal(title, bodyHtml) {
  document.getElementById("info-modal-title").innerHTML = title;
  document.getElementById("info-modal-body").innerHTML = bodyHtml;
  document.getElementById("info-modal").style.display = "flex";
}
function closeInfoModal() {
  document.getElementById("info-modal").style.display = "none";
}
