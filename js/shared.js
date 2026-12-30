var TIAN_GAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
var DI_ZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
var WU_XING = ["金", "木", "水", "火", "土"];
var TG_WX = {
  甲: "木",
  乙: "木",
  丙: "火",
  丁: "火",
  戊: "土",
  己: "土",
  庚: "金",
  辛: "金",
  壬: "水",
  癸: "水",
};
var DZ_WX = {
  子: "水",
  丑: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巳: "火",
  午: "火",
  未: "土",
  申: "金",
  酉: "金",
  戌: "土",
  亥: "水",
};
var TG_YY = {
  甲: "阳",
  乙: "阴",
  丙: "阳",
  丁: "阴",
  戊: "阳",
  己: "阴",
  庚: "阳",
  辛: "阴",
  壬: "阳",
  癸: "阴",
};
var DZ_CG = {
  子: ["癸"],
  丑: ["己", "癸", "辛"],
  寅: ["甲", "丙", "戊"],
  卯: ["乙"],
  辰: ["戊", "乙", "癸"],
  巳: ["丙", "庚", "戊"],
  午: ["丁", "己"],
  未: ["己", "丁", "乙"],
  申: ["庚", "壬", "戊"],
  酉: ["辛"],
  戌: ["戊", "辛", "丁"],
  亥: ["壬", "甲"],
};
var SHENG_XIAO = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
var LIU_HE = {
  子: "丑",
  丑: "子",
  寅: "亥",
  亥: "寅",
  卯: "戌",
  戌: "卯",
  辰: "酉",
  酉: "辰",
  巳: "申",
  申: "巳",
  午: "未",
  未: "午",
};
var LIU_CHONG = {
  子: "午",
  午: "子",
  丑: "未",
  未: "丑",
  寅: "申",
  申: "寅",
  卯: "酉",
  酉: "卯",
  辰: "戌",
  戌: "辰",
  巳: "亥",
  亥: "巳",
};
var TAO_HUA = {
  申: "酉",
  子: "酉",
  辰: "酉",
  寅: "卯",
  午: "卯",
  戌: "卯",
  巳: "午",
  酉: "午",
  丑: "午",
  亥: "子",
  卯: "子",
  未: "子",
};
var YI_MA = {
  申: "寅",
  子: "寅",
  辰: "寅",
  寅: "申",
  午: "申",
  戌: "申",
  巳: "亥",
  酉: "亥",
  丑: "亥",
  亥: "巳",
  卯: "巳",
  未: "巳",
};
var HUA_GAI = {
  申: "辰",
  子: "辰",
  辰: "辰",
  寅: "戌",
  午: "戌",
  戌: "戌",
  巳: "丑",
  酉: "丑",
  丑: "丑",
  亥: "未",
  卯: "未",
  未: "未",
};
var TIAN_YI = {
  甲: ["丑", "未"],
  戊: ["丑", "未"],
  庚: ["丑", "未"],
  乙: ["子", "申"],
  己: ["子", "申"],
  丙: ["亥", "酉"],
  丁: ["亥", "酉"],
  壬: ["卯", "巳"],
  癸: ["卯", "巳"],
  辛: ["午", "寅"],
};
var WEN_CHANG = {
  甲: "巳",
  乙: "午",
  丙: "申",
  丁: "酉",
  戊: "申",
  己: "酉",
  庚: "亥",
  辛: "子",
  壬: "寅",
  癸: "卯",
};
var XUN_KONG = {
  甲子: ["戌", "亥"],
  甲戌: ["申", "酉"],
  甲申: ["午", "未"],
  甲午: ["辰", "巳"],
  甲辰: ["寅", "卯"],
  甲寅: ["子", "丑"],
};
function wxSheng(wx) {
  var m = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
  return m[wx] || "";
}
function wxKe(wx) {
  var m = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
  return m[wx] || "";
}
function wxShengWo(wx) {
  var m = { 木: "水", 火: "木", 土: "火", 金: "土", 水: "金" };
  return m[wx] || "";
}
function showToast(msg) {
  var container = document.getElementById("toast-container");
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(function () {
    toast.remove();
  }, 2500);
}
function showResult(id) {
  var el = document.getElementById(id);
  if (el) {
    el.classList.add("show");
    el.scrollIntoView({ behavior: "instant", block: "nearest" });
  }
}
var _baziNavObserver = null;
function buildBaziAnchorNav() {
  var box = document.getElementById("bazi-result");
  if (!box) return;
  var nav = document.getElementById("bazi-anchor-nav");
  if (!nav) {
    nav = document.createElement("div");
    nav.className = "anchor-nav";
    nav.id = "bazi-anchor-nav";
    box.insertBefore(nav, box.firstChild);
  }
  var heads = box.querySelectorAll("h3");
  var html = "";
  heads.forEach(function (h, i) {
    h.id = "bz-sec-" + i;
    var label = (window.msmZh36 ? msmZh36(h) : h.textContent)
      .replace(/[^\u4e00-\u9fa5]/g, "")
      .slice(0, 4);
    html +=
      '<button class="anchor-chip' +
      (i === 0 ? " active" : "") +
      '" data-target="bz-sec-' +
      i +
      '">' +
      label +
      "</button>";
  });
  nav.innerHTML = html;
  nav.querySelectorAll(".anchor-chip").forEach(function (chip) {
    chip.onclick = function () {
      var t = document.getElementById(chip.getAttribute("data-target"));
      if (t) {
        var y = t.getBoundingClientRect().top + window.pageYOffset - 56;
        window.scrollTo({ top: y, behavior: "instant" });
      }
    };
  });
  if (_baziNavObserver) {
    _baziNavObserver.disconnect();
    _baziNavObserver = null;
  }
  if ("IntersectionObserver" in window) {
    _baziNavObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = en.target.id;
          nav.querySelectorAll(".anchor-chip").forEach(function (c) {
            var on = c.getAttribute("data-target") === id;
            c.classList.toggle("active", on);
            if (on && c.scrollIntoView)
              c.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
          });
        });
      },
      { rootMargin: "-15% 0px -75% 0px" },
    );
    heads.forEach(function (h) {
      _baziNavObserver.observe(h);
    });
  }
}
function setBtnLoading(btnId, on, originalText) {
  var b = document.getElementById(btnId);
  if (!b) return;
  if (on) {
    b.classList.add("loading");
    b.disabled = true;
    if (originalText) b.dataset.orig = b.innerHTML;
  } else {
    b.classList.remove("loading");
    b.disabled = false;
    if (b.dataset.orig) b.innerHTML = b.dataset.orig;
  }
}
function switchTab(tabName) {
  document.querySelectorAll(".tab-panel").forEach(function (p) {
    p.classList.remove("active");
  });
  var tabPanel = document.getElementById("panel-" + tabName);
  if (tabPanel) tabPanel.classList.add("active");
  if (tabName === "home") {
    window.today24?.();
    renderProfileCard();
    renderHomePlayState();
  }
  if (tabName === "huangli") {
    Day44.open();
  }
  if (tabName === "mine") {
    renderProfileCard();
    renderHistory();
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}
function switchResTab(mod, key) {
  var box = document.getElementById(mod + "-result");
  if (!box) return;
  box.querySelectorAll(".res-tab").forEach(function (t) {
    t.classList.toggle("active", t.getAttribute("data-rt") === key);
  });
  box.querySelectorAll(".res-pane").forEach(function (p) {
    p.classList.remove("active");
  });
  var pane = document.getElementById(mod + "-pane-" + key);
  if (pane) pane.classList.add("active");
}
function toggleAcc(head) {
  var acc = head.parentElement;
  acc.classList.toggle("open");
}
var MODULES = [
  {
    tab: "bazi",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-taiji"/></svg>',
    name: "八字命理",
    desc: "四柱排盘·喜用神",
  },
  {
    tab: "bazi",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-chart"/></svg>',
    name: "大运流年",
    desc: "运程走势十年",
  },
  {
    tab: "liuyao",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-bagua"/></svg>',
    name: "六爻占卜",
    desc: "摇钱起卦断事",
  },
  {
    tab: "meihua",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-flower24"/></svg>',
    name: "梅花易数",
    desc: "时间或报数起卦",
  },
  {
    tab: "ziwei",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-star"/></svg>',
    name: "紫微斗数",
    desc: "命宫主星简析",
  },
  {
    tab: "name",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-scroll"/></svg>',
    name: "姓名评分",
    desc: "五行五格打分",
  },
  {
    tab: "zodiac",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-moon"/></svg>',
    name: "星座运势",
    desc: "本周运势速览",
  },
  {
    tab: "huangli",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-calendar"/></svg>',
    name: "每日黄历",
    desc: "宜忌·吉时·穿衣",
  },
  {
    tab: "hehun",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-heart"/></svg>',
    name: "八字合婚",
    desc: "关系模型评分",
  },
  {
    tab: "mianxiang",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-person"/></svg>',
    name: "看面相",
    desc: "气色·三停·流年",
  },
  {
    tab: "shouxiang",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-hand"/></svg>',
    name: "手相解读",
    desc: "双掌掌纹合参",
  },
  {
    tab: "hepan",
    name: "合盘",
    desc: "八字与紫微互参",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="6"/><circle cx="16" cy="12" r="6"/></svg>',
  },
  {
    tab: "qimen",
    name: "奇门遁甲",
    desc: "时家拆补转盘",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></svg>',
  },
  {
    tab: "dream",
    name: "周公解梦",
    desc: "查原文·读白话",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M18 14A8 8 0 0 1 9 3a9 9 0 0 0-5 14M15 6h5m-2.5-2.5v5M12 9v.3M7 21a2.5 2.5 0 1 1 1-4.8 4 4 0 0 1 7.6.6A2.7 2.7 0 1 1 18 21Z"/></svg>',
  },
  {
    tab: "chenggu",
    name: "称骨算命",
    desc: "四项骨重与歌诀",
    ic: '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3v17m-5 1h10M3 7l18-2M6 7l-4 8h8L6 7m12-1-4 8h8l-4-8M2 15q4 6 8 0m4-1q4 6 8 0"/></svg>',
  },
];
