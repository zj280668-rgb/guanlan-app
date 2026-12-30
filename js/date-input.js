(function () {
  "use strict";
  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function en() {
    return document.documentElement.lang === "en";
  }
  function pad(n) {
    return String(n).padStart(2, "0");
  }
  var items = [];
  function daysIn(y, m) {
    return new Date(y || 2e3, m, 0).getDate();
  }
  function enhance(input) {
    if (!input || input.dataset.ymd452) return;
    input.dataset.ymd452 = "1";
    var wrap = document.createElement("span");
    wrap.className = "ymd452";
    var y = document.createElement("input");
    y.type = "number";
    y.inputMode = "numeric";
    y.className = "ymd452-y";
    y.min = "1900";
    y.max = "2100";
    y.step = "1";
    var mo = document.createElement("select");
    mo.className = "ymd452-m";
    var d = document.createElement("select");
    d.className = "ymd452-d";
    wrap.append(y, mo, d);
    var item = { input: input, wrap: wrap, y: y, mo: mo, d: d, last: null, lang: null };
    items.push(item);
    function buildMonths() {
      var cur = mo.value;
      mo.replaceChildren();
      var o0 = document.createElement("option");
      o0.value = "";
      o0.textContent = en() ? "Month" : "月";
      mo.append(o0);
      for (var i = 1; i <= 12; i++) {
        var o = document.createElement("option");
        o.value = i;
        o.textContent = en() ? MONTHS_EN[i - 1] : i + "月";
        mo.append(o);
      }
      mo.value = cur;
    }
    function buildDays() {
      var cur = d.value,
        max = daysIn(+y.value, +mo.value || 1);
      d.replaceChildren();
      var o0 = document.createElement("option");
      o0.value = "";
      o0.textContent = en() ? "Day" : "日";
      d.append(o0);
      for (var i = 1; i <= max; i++) {
        var o = document.createElement("option");
        o.value = i;
        o.textContent = en() ? String(i) : i + "日";
        d.append(o);
      }
      d.value = cur && +cur <= max ? cur : cur ? String(max) : "";
    }
    function labels() {
      y.placeholder = en() ? "Year" : "年份";
      y.setAttribute("aria-label", en() ? "Birth year" : "出生年份");
      mo.setAttribute("aria-label", en() ? "Birth month" : "出生月份");
      d.setAttribute("aria-label", en() ? "Birth day" : "出生日期");
      buildMonths();
      buildDays();
      item.lang = en() ? "en" : "zh";
    }
    function fromInput() {
      var v = input.value || "";
      if (v === item.last) return;
      item.last = v;
      var p = v.split("-");
      y.value = p[0] || "";
      mo.value = p[1] ? String(+p[1]) : "";
      buildDays();
      d.value = p[2] ? String(+p[2]) : "";
    }
    function toInput() {
      buildDays();
      var yy = y.value.trim(),
        mm = mo.value,
        dd = d.value,
        v = "";
      if (/^\d{4}$/.test(yy) && mm && dd && +dd <= daysIn(+yy, +mm))
        v = yy + "-" + pad(+mm) + "-" + pad(+dd);
      item.last = v;
      if (input.value !== v) {
        input.value = v;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    y.addEventListener("input", toInput);
    mo.addEventListener("change", toInput);
    d.addEventListener("change", toInput);
    item.sync = function () {
      if (!wrap.isConnected && input.isConnected) input.before(wrap);
      if (item.lang !== (en() ? "en" : "zh")) labels();
      fromInput();
    };
    input.style.display = "none";
    input.removeAttribute("required");
    input.setAttribute("aria-hidden", "true");
    input.tabIndex = -1;
    if (input.isConnected) input.before(wrap);
    labels();
    fromInput();
  }
  function scan() {
    ["profile-date", "chenggu-date", "fortune-birth-date"].forEach(function (id) {
      enhance(document.getElementById(id));
    });
    document.querySelectorAll('input[name="adate"],input[name="bdate"]').forEach(enhance);
    items.forEach(function (it) {
      it.sync();
    });
  }
  scan();
  document.addEventListener("DOMContentLoaded", scan);
  setInterval(scan, 400);
})();
