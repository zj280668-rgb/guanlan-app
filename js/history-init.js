var HISTORY_KEY = "xuanxu_history_v1";
var HISTORY_TYPE_MAP = {
  chenggu: "称骨算命",
  bazi: "八字",
  liuyao: "六爻",
  ziwei: "紫微",
  name: "姓名",
  zodiac: "星座",
  huangli: "黄历",
  hehun: "合婚",
  mianxiang: "面相",
  shouxiang: "手相",
  slip: "灵签",
  namecard: "名片",
  checkin: "打卡",
};
var HISTORY_GROUPS = [
  { title: "称骨算命", types: ["chenggu"] },
  { title: "☯ 八字命理", types: ["bazi"] },
  { title: "💞 合婚配对", types: ["hehun"] },
  { title: "🔮 占卜起卦", types: ["liuyao", "ziwei"] },
  { title: "🎋 每日小玩", types: ["slip", "namecard", "checkin"] },
  { title: "📋 其他记录", types: ["name", "zodiac", "huangli", "mianxiang", "shouxiang"] },
];
function saveHistory(type, data) {
  try {
    var arr = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    arr.unshift({
      id: "h" + Date.now() + Math.floor(Math.random() * 1e3),
      type: type,
      data: data,
      time: Date.now(),
    });
    arr = arr.slice(0, 50);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(arr));
  } catch (e) {}
}
function getHistoryArr() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch (e) {
    return [];
  }
}
function renderHistory() {
  var arr = getHistoryArr();
  var box = document.getElementById("history-list-content");
  if (!arr.length) {
    box.innerHTML =
      '<p style="text-align:center;color:var(--text-muted);padding:30px;">暂无历史记录</p>';
    return;
  }
  var html = "";
  HISTORY_GROUPS.forEach(function (g) {
    var items = arr.filter(function (h) {
      return g.types.indexOf(h.type) >= 0;
    });
    if (!items.length) return;
    html +=
      '<h4 style="color:var(--accent-navy);letter-spacing:2px;margin:14px 0 8px;">' +
      g.title +
      ' <span style="color:var(--text-muted);font-size:12px;">(' +
      items.length +
      ")</span></h4>";
    html +=
      '<div class="history-list">' +
      items
        .map(function (h) {
          var d = new Date(h.time);
          var ts =
            d.getFullYear() +
            "/" +
            (d.getMonth() + 1) +
            "/" +
            d.getDate() +
            " " +
            String(d.getHours()).padStart(2, "0") +
            ":" +
            String(d.getMinutes()).padStart(2, "0");
          var canRerun = h.type === "chenggu" || h.type === "bazi" || h.type === "hehun";
          return (
            '<div class="history-item"><div class="info" style="flex:1;">' +
            '<span class="type">' +
            (HISTORY_TYPE_MAP[h.type] || h.type) +
            "</span>" +
            htmlEscape(h.data.summary || "") +
            '<div class="meta">' +
            ts +
            "</div></div>" +
            (canRerun
              ? '<button class="btn btn-sm btn-secondary" style="flex-shrink:0;align-self:center;" onclick="rerunHistory(\'' +
                h.id +
                "')\">↻ 重新测算</button>"
              : "") +
            "</div>"
          );
        })
        .join("") +
      "</div>";
  });
  box.innerHTML = html;
}
function rerunHistory(id) {
  var arr = getHistoryArr();
  var h = null;
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].id === id) {
      h = arr[i];
      break;
    }
  }
  if (!h) {
    showToast("记录已不存在");
    return;
  }
  var d = h.data;
  if (h.type === "chenggu") return ChengguPanel.rerun(d);
  if (h.type === "bazi") {
    setVal("bazi-name", d.name || "");
    setVal("bazi-year", d.year);
    setVal("bazi-month", d.month);
    setVal("bazi-day", d.day);
    setVal("bazi-clock", d.clock != null ? d.clock : 12);
    setVal("bazi-minute", d.minute != null ? d.minute : 0);
    setVal("bazi-gender", d.gender || "male");
    setVal("bazi-lng", d.lng != null ? d.lng : "");
    var baziSolar = document.getElementById("bazi-use-true-solar");
    if (baziSolar) baziSolar.checked = d.useTrueSolar !== false;
    M27.reset("bazi", d);
    updateShichenLabel();
    switchTab("bazi");
    setTimeout(calculateBazi, 350);
  } else if (h.type === "hehun") {
    function applyHehunHistory(prefix, x) {
      if (!x) return;
      setVal(prefix + "-year", x.year);
      setVal(prefix + "-month", x.month);
      setVal(prefix + "-day", x.day);
      var clock = x.clock != null ? x.clock : x.hour != null ? hehunLegacyHourToClock(x.hour) : -1;
      setVal(prefix + "-hour", clock);
      setVal(prefix + "-minute", x.minuteKnown ? x.minute : "");
      setVal(prefix + "-lng", x.longitude != null ? x.longitude : "");
      setVal(prefix + "-gender", x.gender);
      syncHehunSolarToggle(prefix);
      var ck = document.getElementById(prefix + "-true-solar");
      if (ck) ck.checked = !!x.useTrueSolar && !ck.disabled;
      M27.reset(prefix, { unknown: clock < 0 });
    }
    applyHehunHistory("hh-a", d.a);
    applyHehunHistory("hh-b", d.b);
    switchTab("hehun");
    if (d.a && d.b) setTimeout(calculateHehun, 350);
    else showToast("已跳转，请补全信息后测算");
  }
}
function clearHistory() {
  if (!msmConfirm36("确认清空全部历史记录？")) return;
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
  showToast("历史已清空");
}
document.addEventListener("DOMContentLoaded", function () {
  var monthSelects = [
    "bazi-month",
    "ziwei-month",
    "zodiac-month",
    "hl-birth-month",
    "hh-a-month",
    "hh-b-month",
  ];
  monthSelects.forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var html = '<option value="">请选择</option>';
    for (var m = 1; m <= 12; m++) html += '<option value="' + m + '">' + m + "月</option>";
    el.innerHTML = html;
    el.value = "";
  });
  var ziweiHour = document.getElementById("ziwei-hour");
  if (ziweiHour) {
    var zh = "";
    SHICHEN_NAMES.forEach(function (n, i) {
      zh +=
        '<option value="' +
        i +
        '">' +
        n +
        "时（" +
        (i === 0
          ? "23-01"
          : String((i * 2 - 1 + 24) % 24).padStart(2, "0") +
            "-" +
            String((i * 2 + 1) % 24).padStart(2, "0")) +
        "）</option>";
    });
    ziweiHour.innerHTML = zh;
    ziweiHour.value = "";
  }
  var ziweiClock = document.getElementById("ziwei-clock");
  if (ziweiClock) {
    var zc = '<option value="">请选择</option>';
    for (var zhh = 0; zhh < 24; zhh++)
      zc +=
        '<option value="' +
        zhh +
        '">' +
        String(zhh).padStart(2, "0") +
        "点（" +
        shichenNameOf(zhh) +
        "）</option>";
    ziweiClock.innerHTML = zc;
    ziweiClock.value = "";
  }
  var ziweiMinute = document.getElementById("ziwei-minute");
  if (ziweiMinute) {
    var zm = '<option value="">请选择</option>';
    for (var zmm = 0; zmm < 60; zmm++)
      zm += '<option value="' + zmm + '">' + String(zmm).padStart(2, "0") + "分</option>";
    ziweiMinute.innerHTML = zm;
    ziweiMinute.value = "";
  }
  [
    "ziwei-year",
    "ziwei-month",
    "ziwei-day",
    "ziwei-clock",
    "ziwei-minute",
    "ziwei-lng",
    "ziwei-use-true-solar",
  ].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("change", updateZiweiTimeLabel);
    if (el.tagName === "INPUT" && el.type !== "checkbox")
      el.addEventListener("input", updateZiweiTimeLabel);
  });
  updateZiweiTimeLabel();
  var clockSel = document.getElementById("bazi-clock");
  if (clockSel) {
    var ch = '<option value="">请选择</option>';
    for (var hh = 0; hh < 24; hh++)
      ch +=
        '<option value="' +
        hh +
        '">' +
        String(hh).padStart(2, "0") +
        "点（" +
        shichenNameOf(hh) +
        "）</option>";
    clockSel.innerHTML = ch;
    clockSel.value = "";
    clockSel.addEventListener("change", updateShichenLabel);
    updateShichenLabel();
  }
  var minSel = document.getElementById("bazi-minute");
  if (minSel) {
    var mh = '<option value="">请选择</option>';
    for (var mm = 0; mm < 60; mm++)
      mh += '<option value="' + mm + '">' + String(mm).padStart(2, "0") + "分</option>";
    minSel.innerHTML = mh;
    minSel.value = "";
  }
  ["bazi-year", "bazi-month", "bazi-day", "bazi-minute", "bazi-lng", "bazi-use-true-solar"].forEach(
    function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("change", updateShichenLabel);
      if (el.tagName === "INPUT") el.addEventListener("input", updateShichenLabel);
    },
  );
  initHehunTimeControls();
  var now = new Date();
  var thisMonth = now.getMonth() + 1,
    thisDay = now.getDate();
  /* Birth month/day stay empty until the user (or a saved profile) fills
     them; pre-filling today's month/day invented a fake birthday. */
  var dateInput = document.getElementById("hl-date");
  if (dateInput) {
    dateInput.value =
      now.getFullYear() +
      "-" +
      String(thisMonth).padStart(2, "0") +
      "-" +
      String(thisDay).padStart(2, "0");
  }
  document.querySelectorAll(".tab-panel").forEach(function (panel) {
    var id = panel.id.replace("panel-", "");
    if (id === "home" || id === "bazi" || id === "more" || id === "mine" || id === "huangli") return;
    var card = panel.querySelector(".card");
    if (!card) return;
    var back = document.createElement("button");
    back.className = "btn btn-secondary btn-sm";
    back.style.marginBottom = "12px";
    back.textContent = "‹ 返回首页";
    back.onclick = function () {
      switchTab("home");
    };
    panel.insertBefore(back, card);
  });
  applyProfileToForms();
  renderTodayBanner();
  switchTab("home");
});
