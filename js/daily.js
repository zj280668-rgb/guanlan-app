var DAILY_SLIP_KEY = "xuanxu_daily_slip_v1";
var CHECKIN_KEY = "xuanxu_fortune_checkin_v1";
var DAILY_SLIPS = [
  {
    level: "上上签",
    title: "云开见月",
    poem: "云散清辉照案前，心中所愿渐成圆。",
    explain: "今日适合主动推进、表达心意、敲定小计划。好运在“先动一步”里，不必等所有条件都完美。",
    action: "宜：联络贵人、提交作品、整理账目。忌：迟疑太久。",
  },
  {
    level: "上签",
    title: "竹报平安",
    poem: "风过修篁声自远，家门安稳事从容。",
    explain: "今日主平顺，适合处理日常事务、修补关系、把之前悬着的小事落地。",
    action: "宜：复盘、约见、归档。忌：情绪化回应。",
  },
  {
    level: "中上签",
    title: "春水生波",
    poem: "一池春水起微澜，动处方知路渐宽。",
    explain: "今日会有小变化，但变化里藏机会。先观察，再顺势调整，容易得到比预期更灵活的结果。",
    action: "宜：临机应变、换个角度沟通。忌：固执己见。",
  },
  {
    level: "中签",
    title: "守灯待明",
    poem: "夜深灯火仍堪守，待到天明路自开。",
    explain: "今日不宜急攻，适合把基础打稳。慢一点反而能避开误判，稳住就是进展。",
    action: "宜：检查细节、保存证据、休养心神。忌：冲动承诺。",
  },
  {
    level: "小吉",
    title: "柳暗花明",
    poem: "暂遇回廊莫怅然，转身花影在阶前。",
    explain: "看似绕路，实则在帮你避开阻力。今日适合转向、求助、接受替代方案。",
    action: "宜：请教、改稿、换路线。忌：硬碰硬。",
  },
  {
    level: "平签",
    title: "水静无痕",
    poem: "水面无风天影定，守中持正自然安。",
    explain: "今日重在平衡。大事先缓，小事做完，把心神收回来，会比追求惊喜更有收获。",
    action: "宜：早睡、清理、少言。忌：多线分心。",
  },
  {
    level: "末吉",
    title: "雨歇初晴",
    poem: "雨脚初收泥未干，行人缓步过桥栏。",
    explain: "今日阻力仍在，但已经开始松动。不要急着证明自己，先把消耗降下来。",
    action: "宜：低调推进、保存体力。忌：争辩输赢。",
  },
  {
    level: "下签",
    title: "石上行舟",
    poem: "石上行舟费力多，回头寻水便成河。",
    explain: "今日方向比努力更重要。若一件事越做越费劲，先停下来判断是不是走错路径。",
    action: "宜：暂停、避险、重新排期。忌：赌气加码。",
  },
];
var CHECKIN_STATES = [
  { key: "shun", icon: "☀", label: "顺", score: 86, text: "诸事顺手，宜推进。" },
  { key: "ping", icon: "☯", label: "平", score: 66, text: "平稳有序，宜守中。" },
  { key: "zu", icon: "☁", label: "阻", score: 42, text: "多有阻滞，宜缓行。" },
  { key: "xi", icon: "✦", label: "喜", score: 94, text: "心有喜事，宜分享。" },
];
function _todayKey(d) {
  d = d || new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}
function _monthKey(d) {
  d = d || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}
function _readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch (e) {
    return fallback;
  }
}
function _writeJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}
function _hashText(s) {
  var h = 2166136261;
  s = String(s || "");
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return h >>> 0;
}
function renderHomePlayState() {
  var slipMeta = document.getElementById("slip-meta");
  var nameMeta = document.getElementById("namecard-meta");
  var checkMeta = document.getElementById("checkin-meta");
  if (slipMeta) {
    var slip = _readJson(DAILY_SLIP_KEY, null);
    slipMeta.textContent =
      slip && slip.date === _todayKey() ? "今日已抽：" + DAILY_SLIPS[slip.index].level : "今日未抽";
  }
  if (nameMeta) nameMeta.textContent = loadProfile() ? "可生成专属名片" : "填写生日后生成";
  if (checkMeta) {
    var stats = getCheckinStats();
    checkMeta.textContent = "本月 " + stats.monthCount + " 天 · 连续 " + stats.streak + " 天";
  }
}
function openDailyFortuneSlip() {
  var today = _todayKey();
  var stored = _readJson(DAILY_SLIP_KEY, null);
  var firstDraw = !(stored && stored.date === today);
  if (firstDraw) {
    var p = loadProfile();
    var seed =
      today +
      (p ? "|" + p.year + "-" + p.month + "-" + p.day + "-" + p.clock + "-" + p.gender : "|guest");
    stored = { date: today, index: _hashText(seed) % DAILY_SLIPS.length, time: Date.now() };
    _writeJson(DAILY_SLIP_KEY, stored);
    saveHistory("slip", {
      summary: "今日灵签 · " + DAILY_SLIPS[stored.index].level + " · " + DAILY_SLIPS[stored.index].title,
    });
  }
  var s = DAILY_SLIPS[stored.index];
  var html =
    '<div class="fortune-slip">' +
    '<div class="fs-level">' +
    s.level +
    "</div>" +
    '<div class="fs-title">' +
    s.title +
    "</div>" +
    '<div class="fs-line">' +
    s.poem +
    "</div>" +
    '<div class="fs-tip"><strong style="color:var(--accent-red);">解签：</strong>' +
    s.explain +
    "</div>" +
    '<div class="fs-tip"><strong style="color:var(--accent-navy);">今日锦囊：</strong>' +
    s.action +
    "</div>" +
    "</div>" +
    '<p style="text-align:center;color:var(--text-muted);font-size:12px;margin-top:10px;">每日一签，今日重复打开会保持同一签。</p>';
  openInfoModal("🎋 今日灵签", html);
  renderHomePlayState();
}
function openMingpanNamecard() {
  var chart = computeUserChart();
  if (!chart) {
    if (!msmConfirm36("生成命盘名片需要先填写生日。现在填写？")) return;
    editProfile();
    chart = computeUserChart();
    if (!chart) return;
  }
  var html =
    buildMingpanNamecardHtml(chart) +
    '<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">' +
    '<button class="btn btn-gold" style="flex:1;min-width:130px;" onclick="downloadMingpanNamecard()">保存图片</button>' +
    '<button class="btn btn-secondary" style="flex:1;min-width:130px;" onclick="switchTab(\'bazi\');closeInfoModal();setTimeout(calculateBazi,300);">查看完整命盘</button>' +
    "</div>";
  openInfoModal("🪪 命盘名片", html);
  saveHistory("namecard", {
    summary: "命盘名片 · " + chart.dayP.gan + TG_WX[chart.dayP.gan] + "日主 · 用神" + chart.xy.yongShen,
  });
  renderHomePlayState();
}
function buildMingpanNamecardHtml(chart) {
  var p = chart.p;
  var clock = p.clock != null ? p.clock : 12;
  var minute = p.minute != null ? p.minute : 0;
  var lunar = solarToLunar(p.year, p.month, p.day);
  var lunarStr = getLunarDateStr(lunar);
  var pillars = [
    ["年柱", chart.yearP],
    ["月柱", chart.monthP],
    ["日柱", chart.dayP],
    ["时柱", chart.hourP],
  ];
  var ps = pillars
    .map(function (it) {
      if (!it[1]) return '<div class="mp-pillar"><div class="mp-l">时柱</div>不详</div>';
      return (
        '<div class="mp-pillar"><div class="mp-l">' +
        it[0] +
        '</div><div class="mp-g">' +
        it[1].gan +
        '</div><div class="mp-z">' +
        it[1].zhi +
        "</div></div>"
      );
    })
    .join("");
  var dayWx = TG_WX[chart.dayP.gan];
  var words = [
    "日主" + chart.dayP.gan + dayWx,
    chart.xy.strengthName,
    "喜" + chart.xy.xiShen,
    "用" + chart.xy.yongShen,
    WX_LUCKY_COLOR[chart.xy.yongShen].split("、")[0],
  ];
  return (
    '<div class="mp-card-preview" id="mp-card-preview">' +
    '<div class="mp-brand">观澜阁</div>' +
    '<div class="mp-sub">☯ 命 盘 名 片 ☯</div>' +
    '<div style="color:var(--text-secondary);font-size:13px;margin-bottom:10px;">' +
    p.year +
    "年" +
    p.month +
    "月" +
    p.day +
    "日 " +
    M27.time(p) +
    " · " +
    (p.gender === "female" ? "女命" : "男命") +
    "</div>" +
    '<div style="color:var(--text-muted);font-size:12px;margin-bottom:12px;">农历 ' +
    lunarStr +
    "</div>" +
    '<div class="mp-pillars">' +
    ps +
    "</div>" +
    '<div class="mp-keywords">' +
    words
      .map(function (w) {
        return "<span>" + w + "</span>";
      })
      .join("") +
    "</div>" +
    '<p style="margin-top:14px;color:var(--text-secondary);line-height:1.8;font-size:13px;">今日开运色：<strong style="color:var(--accent-red);">' +
    WX_LUCKY_COLOR[chart.xy.yongShen] +
    "</strong> · 贵在顺势，运在人为。</p>" +
    "</div>"
  );
}
function downloadMingpanNamecard() {
  var card = document.getElementById("mp-card-preview");
  if (!card || typeof html2canvas === "undefined") {
    showToast("暂无法生成图片");
    return;
  }
  showToast("正在生成名片图…");
  html2canvas(card, { backgroundColor: null, scale: 2 })
    .then(function (canvas) {
      var a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "观澜阁_命盘名片_" + _todayKey() + ".png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("命盘名片已保存");
    })
    .catch(function () {
      showToast("生成失败，请重试");
    });
}
function getCheckinStore() {
  return _readJson(CHECKIN_KEY, {});
}
function setCheckinStore(data) {
  _writeJson(CHECKIN_KEY, data);
}
function getCheckinState(key) {
  for (var i = 0; i < CHECKIN_STATES.length; i++)
    if (CHECKIN_STATES[i].key === key) return CHECKIN_STATES[i];
  return CHECKIN_STATES[1];
}
function getCheckinStats() {
  var data = getCheckinStore();
  var mk = _monthKey();
  var monthCount = Object.keys(data).filter(function (k) {
    return k.indexOf(mk) === 0;
  }).length;
  var streak = 0,
    d = new Date();
  while (true) {
    var k = _todayKey(d);
    if (!data[k]) break;
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return { monthCount: monthCount, streak: streak };
}
function openFortuneCheckin() {
  var data = getCheckinStore();
  var today = _todayKey();
  var current = data[today] ? data[today].state : "";
  var btns = CHECKIN_STATES.map(function (s) {
    return (
      '<button class="checkin-btn' +
      (current === s.key ? " active" : "") +
      '" onclick="saveFortuneCheckin(\'' +
      s.key +
      '\')"><span class="ci-ic">' +
      s.icon +
      "</span>" +
      s.label +
      "</button>"
    );
  }).join("");
  var todayText = current
    ? "今日已记：" + getCheckinState(current).label + " · " + getCheckinState(current).text
    : "选择一个今日状态，记下这一日的气。";
  var html =
    '<p style="color:var(--text-secondary);line-height:1.8;">' +
    todayText +
    "</p>" +
    '<div class="checkin-options">' +
    btns +
    "</div>" +
    '<div style="height:190px;margin-top:10px;"><canvas id="checkin-chart"></canvas></div>' +
    '<div id="checkin-summary" style="color:var(--text-muted);font-size:12px;line-height:1.8;margin-top:8px;"></div>';
  openInfoModal("📿 运势日历打卡", html);
  setTimeout(drawCheckinChart, 60);
}
function saveFortuneCheckin(stateKey) {
  var data = getCheckinStore();
  var st = getCheckinState(stateKey);
  data[_todayKey()] = { state: stateKey, score: st.score, time: Date.now() };
  setCheckinStore(data);
  saveHistory("checkin", { summary: "运势打卡 · " + st.label + " · " + st.text });
  showToast("今日已打卡：" + st.label);
  renderHomePlayState();
  openFortuneCheckin();
}
function drawCheckinChart() {
  var cv = document.getElementById("checkin-chart");
  var sum = document.getElementById("checkin-summary");
  if (!cv) return;
  var data = getCheckinStore();
  var now = new Date();
  var y = now.getFullYear(),
    m = now.getMonth() + 1;
  var days = new Date(y, m, 0).getDate();
  var labels = [],
    values = [],
    realCount = 0;
  for (var d = 1; d <= days; d++) {
    var key = y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    labels.push(String(d));
    if (data[key]) {
      values.push(data[key].score);
      realCount++;
    } else values.push(null);
  }
  var stats = getCheckinStats();
  if (sum)
    sum.textContent =
      "本月已打卡 " +
      stats.monthCount +
      " 天，连续 " +
      stats.streak +
      " 天。坚持记录，会慢慢看见自己的节奏。";
  if (typeof Chart === "undefined") return;
  if (window._checkinChart) window._checkinChart.destroy();
  var cs = getComputedStyle(document.body);
  var red = (cs.getPropertyValue("--accent-red") || "#8b2a2a").trim();
  var gold = (cs.getPropertyValue("--accent-gold") || "#c9a44b").trim();
  var txt = (cs.getPropertyValue("--text-muted") || "#999").trim();
  window._checkinChart = new Chart(cv.getContext("2d"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          data: values,
          spanGaps: true,
          borderColor: red,
          backgroundColor: "rgba(201,164,75,0.16)",
          fill: true,
          tension: 0.35,
          pointBackgroundColor: gold,
          pointRadius: realCount ? 3 : 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 100, ticks: { color: txt }, grid: { color: "rgba(150,150,150,0.12)" } },
        x: { ticks: { color: txt, maxTicksLimit: 10 }, grid: { display: false } },
      },
    },
  });
}
