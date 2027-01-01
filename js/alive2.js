/* 活气2：开屏仪式 / 福运树 / 每日海报。不做师傅聊天，不改算法。 */
(() => {
  "use strict";
  const dayKey = (d) => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); };
  const today = dayKey();
  const store = {
    get(k, fb) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch(e){ return fb; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  function dayData() {
    let a = null;
    try { if (window.Day44) a = Day44.readDay(new Date(), typeof computeUserChart === "function" ? computeUserChart() : null); } catch(e){}
    const l = a && a.l;
    let gz = "", lunar = "";
    try { if (l) { gz = l.getYearInGanZhi() + "年 " + l.getMonthInGanZhi() + "月 " + l.getDayInGanZhi() + "日"; lunar = "农历" + l.getMonthInChinese() + "月" + l.getDayInChinese(); } } catch(e){}
    const luckEl = document.querySelector("#luck em");
    let score = luckEl ? parseInt(luckEl.textContent, 10) : NaN;
    if (isNaN(score)) score = a && typeof a.score === "number" ? a.score : 70;
    return {
      score, gz, lunar,
      yi: (a && a.yi && a.yi.length ? a.yi : ["静心","整理","早睡"]).slice(0,5),
      ji: (a && a.ji && a.ji.length ? a.ji : ["冲动","熬夜","争辩"]).slice(0,5),
      dateStr: new Date().getFullYear() + "年" + (new Date().getMonth()+1) + "月" + new Date().getDate() + "日 星期" + "日一二三四五六"[new Date().getDay()]
    };
  }

  /* 1 开屏仪式：每日首次 */
  const OPEN_KEY = "guanlan_opening_date_v1";
  let openingShown = false;
  function showOpening(force) {
    if (openingShown && !force) return;
    if (!force && store.get(OPEN_KEY, "") === today) return;
    openingShown = true;
    store.set(OPEN_KEY, today);
    const d = dayData();
    const el = document.createElement("div");
    el.id = "alive2-open";
    el.innerHTML =
      '<img class="ao-bg" src="assets/alive2/opening-bg.webp" alt="">' +
      '<div class="ao-smoke"></div>' +
      '<img class="ao-incense" src="assets/alive2/incense.webp" alt="">' +
      '<button type="button" class="ao-skip">跳过 ›</button>' +
      '<div class="ao-card">' +
      '<div class="ao-date">' + d.dateStr + (d.gz ? " · " + d.gz : "") + '</div>' +
      '<div class="ao-score">' + d.score + '<small> 分 · 今日运势</small></div>' +
      '<div class="ao-yiji"><b>宜</b> ' + d.yi.join(" · ") + '<br><b>忌</b> ' + d.ji.join(" · ") + '</div></div>';
    document.body.appendChild(el);
    requestAnimationFrame(() => setTimeout(() => el.classList.add("reveal"), 500));
    let closed = false;
    const close = () => { if (closed) return; closed = true; el.classList.add("gone"); setTimeout(() => el.remove(), 650); };
    el.querySelector(".ao-skip").addEventListener("click", (e) => { e.stopPropagation(); close(); });
    el.addEventListener("click", close);
    setTimeout(close, 3600);
    return el;
  }
  /* 等首页分数算完再揭晓 */
  setTimeout(() => showOpening(false), 350);

  /* 2 福运树 */
  const TREE_KEY = "guanlan_tree_v1";
  const STAGES = [
    { min: 0, name: "Lv.1 一颗种子", scale: .94, sat: .75 },
    { min: 1, name: "Lv.2 破土发芽", scale: .97, sat: .9 },
    { min: 3, name: "Lv.3 小苗初长", scale: 1, sat: 1 },
    { min: 7, name: "Lv.4 枝繁叶茂", scale: 1, sat: 1.1 },
    { min: 15, name: "Lv.5 福运满枝", scale: 1.06, sat: 1.2 },
    { min: 30, name: "Lv.6 参天福树", scale: 1.12, sat: 1.3 }
  ];
  const treeState = () => { const s = store.get(TREE_KEY, {}); s.days = Array.isArray(s.days) ? s.days : []; s.leaves = s.leaves || 0; return s; };
  const stageOf = (n) => { let cur = STAGES[0], next = null; for (const s of STAGES) { if (n >= s.min) cur = s; else { next = s; break; } } return { cur, next }; };

  const sec = document.createElement("section");
  sec.id = "alive2-tree";
  const anchor = document.getElementById("alive-memory") || document.getElementById("todayGlass");
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  else document.body.prepend(sec);

  function renderTree() {
    const s = treeState();
    const n = s.days.length;
    const { cur, next } = stageOf(n);
    const watered = s.days.includes(today);
    const pct = next ? Math.min(100, Math.round((n - cur.min) / (next.min - cur.min) * 100)) : 100;
    const now = new Date(); const dow = (now.getDay() + 6) % 7;
    const monday = new Date(now); monday.setDate(now.getDate() - dow);
    let week = "";
    for (let i = 0; i < 7; i++) {
      const dd = new Date(monday); dd.setDate(monday.getDate() + i);
      const k = dayKey(dd);
      week += '<span class="' + (s.days.includes(k) ? "done" : "") + (k === today ? " today" : "") + '">' + "一二三四五六日"[i] + (s.days.includes(k) ? " ✓" : "") + "</span>";
    }
    sec.innerHTML =
      '<div class="at-head"><h3>福运树</h3><span class="at-leaves">🍃 福叶 ' + s.leaves + " · 已浇灌 " + n + ' 天</span></div>' +
      '<div class="at-stage">' + cur.name + (next ? " · 再浇灌 " + (next.min - n) + " 天升级" : " · 已满级") + "</div>" +
      '<div class="at-imgwrap"><img src="assets/alive2/tree.webp" alt="福运树" style="transform:scale(' + cur.scale + ");filter:saturate(" + cur.sat + ')"></div>' +
      '<div class="at-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="at-week">' + week + "</div>" +
      '<div class="at-btns"><button type="button" class="at-water" ' + (watered ? "disabled" : "") + ">" +
      (watered ? "今日已浇灌 ✓" : "💧 浇水打卡 +5 福叶") + '</button>' +
      '<button type="button" class="at-poster">生成每日海报</button></div>';
    const btn = sec.querySelector(".at-water");
    if (btn && !watered) btn.addEventListener("click", () => {
      const st = treeState();
      if (!st.days.includes(today)) { st.days.push(today); st.leaves += 5; store.set(TREE_KEY, st); }
      const wrap = sec.querySelector(".at-imgwrap");
      for (let i = 0; i < 7; i++) {
        const drop = document.createElement("span");
        drop.className = "at-drop"; drop.textContent = "💧";
        drop.style.left = (18 + i * 11) + "%"; drop.style.animationDelay = (i * 0.09) + "s";
        wrap.appendChild(drop);
      }
      try { if (navigator.vibrate) navigator.vibrate([15,40,15]); } catch(e){}
      setTimeout(renderTree, 1150);
    });
    sec.querySelector(".at-poster").addEventListener("click", makePoster);
  }
  renderTree();

  /* 4 每日海报 Canvas */
  function makePoster() {
    const d = dayData();
    const W = 1080, H = 1920;
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const x = cv.getContext("2d");
    const finish = (img) => {
      x.fillStyle = "#f6efdd"; x.fillRect(0,0,W,H);
      if (img) x.drawImage(img, 0, 0, W, 632);
      x.strokeStyle = "#c9a45c"; x.lineWidth = 3; x.strokeRect(36,36,W-72,H-72);
      x.textAlign = "center"; x.fillStyle = "#3a2c1c";
      x.font = "600 54px 'Songti SC','STSong',serif";
      x.fillText(d.dateStr, W/2, 730);
      x.font = "38px 'Songti SC','STSong',serif"; x.fillStyle = "#8a6d3b";
      x.fillText([d.gz, d.lunar].filter(Boolean).join(" · "), W/2, 792);
      /* 分数圆环 */
      const cx = W/2, cy = 1030, r = 150;
      x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.strokeStyle = "#e3cf9f"; x.lineWidth = 16; x.stroke();
      x.beginPath(); x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2 + Math.PI*2*d.score/100); x.strokeStyle = "#b98f3e"; x.stroke();
      x.fillStyle = "#9a7422"; x.font = "700 130px Georgia,serif"; x.fillText(String(d.score), cx, cy+28);
      x.font = "36px 'Songti SC',serif"; x.fillText("今日运势", cx, cy+92);
      x.textAlign = "left"; x.fillStyle = "#3a2c1c"; x.font = "42px 'Songti SC',serif";
      x.fillText("宜  " + d.yi.join(" · "), 120, 1330);
      x.fillText("忌  " + d.ji.join(" · "), 120, 1420);
      x.textAlign = "center"; x.font = "48px 'Songti SC',serif";
      x.fillText("心有静气，方见万里。", W/2, 1600);
      x.font = "32px 'Songti SC',serif"; x.fillStyle = "#8a6d3b";
      x.fillText("观澜阁 · 每日运势", W/2, 1720);
      x.font = "26px 'Songti SC',serif";
      x.fillText("民俗文化体验，仅供娱乐参考", W/2, 1780);
      const url = cv.toDataURL("image/png");
      let modal = document.getElementById("alive2-poster-modal");
      if (!modal) {
        modal = document.createElement("div"); modal.id = "alive2-poster-modal";
        modal.innerHTML = '<div class="ap-box"><img alt="每日海报"><div class="ap-btns">' +
          '<a download="guanlan-daily-' + today + '.png">下载海报</a><button type="button">关闭</button></div></div>';
        document.body.appendChild(modal);
        modal.querySelector("button").addEventListener("click", () => modal.classList.remove("on"));
        modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("on"); });
      }
      modal.querySelector("img").src = url;
      modal.querySelector("a").href = url;
      modal.classList.add("on");
      window.__alive2Poster = { w: W, h: H, bytes: url.length };
    };
    const img = new Image();
    img.onload = () => finish(img);
    img.onerror = () => finish(null);
    img.src = "assets/alive2/poster-top.webp";
  }

  window.__alive2 = { showOpening, makePoster, treeState, stageOf };
})();
