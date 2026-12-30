(function () {
  "use strict";
  function en() {
    return (
      (document.documentElement.lang || "").indexOf("en") === 0 ||
      localStorage.getItem("xuanxu.language") === "en"
    );
  }
  function L(zh, e) {
    return en() ? e : zh;
  }
  function pad(n) {
    return String(n).padStart(2, "0");
  }
  var btn = document.getElementById("fortune-fill-btn");
  var heading = document.getElementById("fortune-heading");
  if (!btn || !heading) return;
  var box = document.createElement("div");
  box.id = "fortune-birth-form";
  box.hidden = true;
  box.style.cssText =
    "display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:10px 0;padding:12px;border:1px solid var(--border,#d8c9a3);border-radius:10px;background:var(--card-bg,transparent)";
  heading.parentElement.insertAdjacentElement("afterend", box);
  function field(label, input) {
    var w = document.createElement("label");
    w.style.cssText =
      "display:flex;flex-direction:column;gap:4px;font-size:13px;flex:1 1 130px;min-width:0";
    var t = document.createElement("span");
    t.textContent = label;
    w.append(t, input);
    return w;
  }
  var dateIn = document.createElement("input");
  dateIn.type = "date";
  dateIn.id = "fortune-birth-date";
  dateIn.min = "1900-01-01";
  dateIn.max = "2100-12-31";
  dateIn.required = true;
  var timeIn = document.createElement("input");
  timeIn.type = "time";
  timeIn.id = "fortune-birth-time";
  var sexIn = document.createElement("select");
  sexIn.id = "fortune-birth-gender";
  var save = document.createElement("button");
  save.type = "button";
  save.className = "btn btn-sm";
  save.id = "fortune-birth-save";
  var cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "btn btn-sm btn-secondary";
  cancel.id = "fortune-birth-cancel";
  function render() {
    box.replaceChildren();
    sexIn.replaceChildren();
    [
      ["male", L("男", "Male")],
      ["female", L("女", "Female")],
    ].forEach(function (o) {
      var op = document.createElement("option");
      op.value = o[0];
      op.textContent = o[1];
      sexIn.append(op);
    });
    save.textContent = L("保存并查看运势", "Save and view");
    cancel.textContent = L("取消", "Cancel");
    box.append(
      field(L("出生日期（公历）", "Birth date"), dateIn),
      field(L("出生时间（选填）", "Birth time (optional)"), timeIn),
      field(L("性别", "Sex"), sexIn),
      save,
      cancel,
    );
  }
  function prefill() {
    var p = window.M27 && M27.current ? M27.current() : null;
    dateIn.value = p ? [p.year, pad(p.month), pad(p.day)].join("-") : "";
    timeIn.value = p && !p.unknown && p.clock != null ? pad(p.clock) + ":" + pad(p.minute || 0) : "";
    sexIn.value = p && p.gender === "female" ? "female" : "male";
  }
  btn.onclick = function () {
    render();
    prefill();
    box.hidden = !box.hidden;
    if (!box.hidden) dateIn.focus();
  };
  cancel.onclick = function () {
    box.hidden = true;
  };
  save.onclick = function () {
    var v = dateIn.value;
    if (!v) {
      if (window.showToast) showToast(L("请先填写出生日期", "Please enter your birth date"));
      dateIn.focus();
      return;
    }
    var parts = v.split("-").map(Number),
      year = parts[0],
      month = parts[1],
      day = parts[2];
    if (!(year >= 1900 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31)) {
      if (window.showToast) showToast(L("出生日期不完整", "Birth date is incomplete"));
      return;
    }
    if (futureBirth47(year, month, day)) return;
    var unknown = !timeIn.value,
      clock = null,
      minute = null;
    if (!unknown) {
      var tp = timeIn.value.split(":").map(Number);
      clock = tp[0];
      minute = tp[1] || 0;
    }
    var db;
    try {
      db = JSON.parse(localStorage.getItem("xuanxu_profiles_v27") || "null");
    } catch (e) {
      db = null;
    }
    if (!db || !Array.isArray(db.items)) db = { items: [], index: -1 };
    var idx = db.index >= 0 && db.items[db.index] ? db.index : 0;
    var old = db.items[idx] || {};
    var record = Object.assign({}, old, {
      name: old.name || "",
      gender: sexIn.value,
      year: year,
      month: month,
      day: day,
      clock: clock,
      minute: minute,
      city: old.city || "",
      lng: old.lng != null ? old.lng : null,
      unknown: unknown,
      lunarInput: false,
      useTrueSolar: !unknown && old.useTrueSolar !== false && old.lng != null,
    });
    ["ziweiHour", "ziweiMinute", "ziweiClock", "ziweiUseTrueSolar", "ziweiLng"].forEach(function (k) {
      delete record[k];
    });
    db.items[idx] = record;
    db.index = idx;
    try {
      localStorage.setItem("xuanxu_profiles_v27", JSON.stringify(db));
    } catch (e) {}
    box.hidden = true;
    if (window.applyProfileToForms) applyProfileToForms();
    if (window.renderProfileCard) renderProfileCard();
    if (window.today24) today24();
    if (window.Day44) Day44.load();
    if (window.showToast) showToast(L("已按你的生日生成今日运势", "Your personal outlook is ready"));
  };
})();
