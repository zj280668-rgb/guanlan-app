(() => {
  const $ = (id) => document.getElementById(id),
    icon = window.galleryEmblem;
  const panel = $("panel-mine").querySelector(".card"),
    profiles = $("profiles27"),
    tools = panel.querySelector(".mineTools");
  const [card, log, report, lang] = tools.children;
  const history = panel.querySelector(".mine-section-title"),
    hint = history.nextElementSibling,
    list = $("history-list-content"),
    clear = list.nextElementSibling;

  const create = (tag, cls, html) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.innerHTML = html;
    return el;
  };
  profiles.classList.add("lacquer");
  profiles.append(profiles.nextElementSibling);
  const records = create(
    "details",
    "records lacquer",
    "<summary>" +
      icon("clock") +
      '<span data-en38="History">历史记录</span></summary>',
  );
  records.append(hint, list, clear);
  history.remove();
  const art = (name, alt, width, height) =>
    `<img src="assets/mine2/${name}.webp" alt="${alt}" width="${width}" height="${height}">`;
  const top = create("header", "mineTop", art("bg-top", "我的", 1008, 156));
  lang.title = "English / 中文";
  top.append(lang);
  profiles.before(top);
  profiles.querySelector("strong").insertAdjacentHTML("beforebegin", icon("book"));
  card.classList.add("mineArt");
  card.innerHTML = art("namecard", "命盘名片 · 查看个人名片", 947, 336);
  log.innerHTML =
    icon("book") + '<span data-en38="Daily journal">运势日记打卡</span>';
  tools.replaceChildren(card, records, log);
  report.id = "reportBanner";
  report.classList.add("mineArt");
  report.removeAttribute("data-en38");
  report.innerHTML = art("vip", "付费深度报告 · 暂未开放", 947, 224);
  const backup = create(
    "div", "backup lacquer",
    icon("art") +
      '<span data-en38="Profile backup">档案备份</span><small data-en38="Coming soon">即将开启</small>',
  );
  const themes = create("section", "themes", art("themes", "主题切换", 947, 179));
  themes.append($("palette"));
  const banner = create("button", "mineArt", art("aibanner", "AI 深度解读", 947, 134));
  banner.type = "button";
  banner.onclick = () => openDepth();
  $("ai481").querySelector("summary").insertAdjacentHTML("afterbegin", icon("tower"));
  profiles.after(tools, themes, $("ai481"), report, backup, banner);
  const clothing = $("huangli-clothing"),
    note = clothing.previousElementSibling,
    title = note.previousElementSibling;
  if (title.previousElementSibling?.classList.contains("ink-stroke"))
    title.previousElementSibling.remove();
  title.classList.add("wearTitle");
  $("cal-day-detail").after(title, clothing);
  clothing.after(note, document.querySelector(".calAI"));
  note.classList.add("wearNote");
  const overview = create("section", "chartDigest", "");
  $("bazi-pillars").after(overview);
  // Paper edition. Keep the original pillar nodes for translation and export.
  const birth = create("div", "bzBirth", "");
  const digest = create("section", "bzSummary", "");
  const curve = create("section", "bzCurve", "");
  const result = $("bazi-result");
  result.before(birth);
  overview.before(digest, curve);
  const menu = create(
    "details",
    "bzMenu",
    '<summary aria-label="更多操作">•••</summary><button type="button">导出 PDF</button>',
  );
  $("mast").querySelector(".controls").prepend(menu);
  menu.querySelector("button").onclick = () => {
    menu.open = false;
    $("exportFab").click();
  };
  menu.addEventListener("focusout", (e) => {
    if (!menu.contains(e.relatedTarget)) menu.open = false;
  });
  const tint = { 金: "#a37529", 木: "#18724e", 水: "#213a5d", 火: "#c43719", 土: "#895417" };
  function decorate(c) {
    const time = c.unknown ? "时辰不详" : baziPad2(c.clock) + ":" + baziPad2(c.minute);
    birth.innerHTML =
      "<span></span> " +
      c.year +
      "年" +
      c.month +
      "月" +
      c.day +
      "日 " +
      time +
      ' <small class="bzLunar">' + c.lunarStr + "</small><small>" +
      (c.unknown ? "" : c.useTrueSolar ? "真太阳时已校正" : "当地时间 · 未校正") +
      "</small>";
    birth.firstChild.textContent = c.name || (c.gender === "male" ? "乾造" : "坤造");
    $("bazi-pillars")
      .querySelectorAll(".pillar-box")
      .forEach((box, i) => {
        const p = c.basePillars[i];
        if (!p || box.querySelector(".bzFoot")) return;
        const a = TG_WX[p.gan],
          b = DZ_WX[p.zhi];
        box.style.setProperty("--stem", tint[a]);
        box.style.setProperty("--branch", tint[b]);
        box.dataset.sky = ["⛰", "☾", "☼", "◷"][i];
        box.append(
          create(
            "div",
            "bzFoot",
            "<div><i>" +
              a +
              "</i><i>" +
              b +
              "</i></div><p>" +
              (i === 2 ? "日元<br>日主" : "十神<br>" + getShiShen(c.dayPillar.gan, p.gan)) +
              "</p>藏干<br>" +
              DZ_CG[p.zhi].join(" ") +
              "<div>● " +
              b +
              "</div>",
          ),
        );
      });
  }

  function renderPaper(c, wx) {
    const { xiShen: xi, yongShen: yong, strengthName } = c.xy;
    const tones = { 水: "#2876b8", 木: "#399361", 火: "#d85137", 金: "#bb8a34", 土: "#a36e42" };
    const pair = [
      [xi, "喜"],
      [yong, "用"],
    ];
    if (xi === "木" && yong === "水") pair.reverse();
    const marks = pair
      .map(([k, role]) => `<span style="--tone:${tones[k]}"><i>${k}</i><strong>${k}</strong>为${role}</span>`)
      .join("+");
    const bars = [...wx]
      .sort((a, b) => b[1] - a[1])
      .map(
        ([k, v]) => `<span style="--tone:${tones[k]}"><em>${k}</em><i style="--value:${v}%"></i>${v}%</span>`,
      )
      .join("");
    const plain = $("plainText");
    const trait = plain.querySelector("h3")?.textContent.split(" · ")[1] || "";
    const strengths = plain.querySelector("p")?.lastChild.textContent || "";
    const directions = plain.querySelector("p:nth-child(5)")?.lastChild.textContent.split("、") || [];
    const tags = [...trait.split("，"), strengths, ...directions].filter(Boolean);
    const g = c.geju;
    const confidence = Number.isFinite(g.confidence) ? Math.round(g.confidence * 100) + "%" : "未提供";
    digest.innerHTML = `<button data-detail="bazi-xiyong-panel"><b>喜用神</b><div class="bzSeals">${marks}<div class="bzBars"><small>${strengthName}，喜${xi}用${yong}</small>${bars}</div></div></button>
      <button class="bzPattern" data-detail="geju34"><b>格局</b><strong>${g.name}</strong>
        <small>${g.month.split("，")[0]}，<br>${g.monthRole}当令，${g.chengBai}。</small><em>置信度 ${confidence} ✦</em></button>
      <button class="bzTraits" data-detail="plainText"><b>性格关键词 <small>查看全部 〉</small></b>
        ${tags.map((t) => "<span>" + t + "</span>").join("")}</button>`;
    renderLifeCurve(c);
  }

  function renderLifeCurve(c) {
    const cycles = c.dayunInfo.dayuns;
    const now = c.liunian[0].year;
    const current = cycles.findIndex((d) => now >= d.startYear && now <= d.endYear);
    const start = Math.max(0, Math.min(current - 1, cycles.length - 4));
    const stages = cycles.slice(start, start + 4);
    // Reuse the existing annual scoring function outside the ten-year preview.
    const years = stages.flatMap((d) =>
      Array.from({ length: 10 }, (_, i) => {
        const year = d.startYear + i;
        const score =
          c.liunian.find((y) => y.year === year)?.score ??
          analyzeBaziDynamic(
            c.basePillars,
            c.dayPillar,
            c.monthPillar.zhi,
            c.dayunInfo.forYear(year),
            getYearPillar(year),
            c.xy,
          ).score;
        return { year, score, age: d.startAge + i };
      }),
    );
    const mean = years.map((_, i) => {
      const group = years.slice(Math.max(0, i - 2), i + 3);
      return Math.round(group.reduce((sum, y) => sum + y.score, 0) / group.length);
    });
    const x = (i) => (i * 100) / (years.length - 1);
    const peak = Math.max(20, ...years.map((v) => v.score));
    const y = (score) => 96 - (score * 90) / peak;
    function series(values, id, color) {
      const path = values
        .map((value, i) => {
          if (!i) return "M0," + y(value);
          const mid = (x(i - 1) + x(i)) / 2;
          return `C${mid},${y(values[i - 1])} ${mid},${y(value)} ${x(i)},${y(value)}`;
        })
        .join(" ");
      return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".4"/><stop offset="1" stop-color="${color}" stop-opacity=".03"/></linearGradient></defs>
        <path d="${path} L100 100H0Z" fill="url(#${id})"/>
        <path d="${path}" vector-effect="non-scaling-stroke" stroke="${color}" stroke-width="1.1" fill="none"/>`;
    }
    curve.innerHTML = `<section class="bzPlot"><b>人生曲线</b>
      <label>综合运势 <span>大运流年</span> <select aria-label="选择流年">${years.map(({ year, age }) => `<option>${age}岁 · ${year}年</option>`).join("")}</select></label>
      <div><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="综合运势为五年移动平均，大运流年为逐年评分">
        ${series(mean, "bzGold", "#cc8c27")}${series(
          years.map((v) => v.score),
          "bzCoral",
          "#e89876",
        )}</svg>
        <i></i><output></output>
        ${years.map(({ age }, i) => (i % 5 ? "" : `<span style="left:${x(i)}%">${age}</span>`)).join("")}</div>
      <footer>${stages.map((d) => `<button type="button">${d.startAge}–${d.endAge}　${d.gan}${d.zhi}</button>`).join("")}</footer></section>
      <button type="button" class="bzRead">AI 解读<span>结合命盘为你深度解析人生课题</span></button>`;
    const plot = curve.querySelector("div");
    const select = curve.querySelector("select");
    const buttons = curve.querySelectorAll("footer button");
    function show(i) {
      select.selectedIndex = i;
      const { year, score, age } = years[i];
      plot.style.setProperty("--x", x(i) + "%");
      plot.style.setProperty("--y", y(mean[i]) + "%");
      plot.querySelector("output").textContent = `${age}岁 · ${year}年\n综合 ${mean[i]} · 流年 ${score}`;
      buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(j === Math.floor(i / 10))));
    }
    buttons.forEach((b, j) => (b.onclick = () => show(j * 10 + 5)));
    select.onchange = () => show(select.selectedIndex);
    plot.onclick = (e) => {
      const r = plot.getBoundingClientRect();
      show(
        Math.max(
          0,
          Math.min(years.length - 1, Math.round(((e.clientX - r.left) / r.width) * (years.length - 1))),
        ),
      );
    };
    show(Math.max(0, Math.min(years.length - 1, now - years[0].year)));
    curve.querySelector(".bzRead").onclick = () => window.openDepth();
  }
  function placeSections() {
    const anchors = $("bazi-anchor-nav");
    if (!anchors) return;
    const guide = $("six-guide");
    if (document.body.dataset.theme === "parchment" && document.documentElement.lang !== "en") {
      if (anchors.parentNode === result) $("pillarData").before(anchors);
      if (guide.parentNode !== result) result.append(guide);
    } else {
      if (anchors.parentNode !== result) result.prepend(anchors);
      if (guide.parentNode === result) $("hours27").before(guide);
    }
  }
  new MutationObserver(placeSections).observe(document.body, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  function update() {
    placeSections();
    const c = BAZI_STATE;
    if (!c?.basePillars || document.documentElement.lang === "en") {
      overview.replaceChildren();
      digest.replaceChildren();
      curve.replaceChildren();
      return;
    }

    decorate(c);
    const colors = {
      木: "#51886c",
      火: "#bb5041",
      土: "#b38342",
      金: "#b59959",
      水: "#477894",
    };
    const wx = Array.from($("bazi-wuxing").querySelectorAll(".wx-row"), (row) => [
      row.querySelector(".wx-ic").textContent,
      parseFloat(row.querySelector(".wx-pct").textContent),
    ]);
    const total = wx.reduce((n, [, v]) => n + v, 0);
    if (!total) return;
    renderPaper(c, wx);
    let start = 0;
    const stops = wx.map(([k, v]) => {
      const from = start;
      start += (360 * v) / total;
      return colors[k] + " " + from + "deg " + start + "deg";
    });
    const day = c.dayPillar.gan,
      stars = [...new Set(c.shenshaByPillar.flat().map((s) => s.name))];
    const step = [...$("bazi-dayun").querySelectorAll(".dayun-step")];
    const group = (label, id, body) =>
      '<button type="button" data-detail="' +
      id +
      '" class="lacquer"><b>' +
      label +
      "<i>›</i></b>" +
      body +
      "</button>";
    overview.innerHTML =
      group(
        "五行能量",
        "bazi-wuxing",
        '<div class="elementPlot"><div class="energyRing" style="background:conic-gradient(' +
          stops.join(",") +
          ')"><span>日主<strong>' +
          day +
          TG_WX[day] +
          "</strong></span></div><div>" +
          wx
            .map(
              ([k, v]) =>
                '<div class="meter" style="--tone:' +
                colors[k] +
                '"><em>' +
                k +
                '</em><span><i style="width:' +
                v +
                '%"></i></span>' +
                v +
                "%</div>",
            )
            .join("") +
          "</div></div>",
      ) +
      group(
        "格局",
        "geju34",
        "<strong>" +
          c.geju.name +
          "</strong><small>" +
          c.monthPillar.gan +
          c.monthPillar.zhi +
          "月 · " +
          c.xy.strengthName +
          "</small>",
      ) +
      group(
        "喜用神",
        "bazi-xiyong-panel",
        '<div class="gods">' +
          ["喜", "用", "忌"]
            .map((x, i) => {
              const v = [c.xy.xiShen, c.xy.yongShen, c.xy.jiShen][i];
              return "<span>" + x + '<em style="--tone:' + colors[v] + '">' + v + "</em></span>";
            })
            .join("") +
          "</div>",
      ) +
      group(
        "十神概览",
        "bazi-shishen",
        '<div class="spiritRow">' +
          c.basePillars
            .map(
              (p, i) =>
                "<span>" +
                ["年", "月", "日", "时"][i] +
                "柱 <em>" +
                (i === 2 ? "日主" : getShiShen(day, p.gan)) +
                "</em></span>",
            )
            .join("") +
          "</div>",
      ) +
      group(
        "神煞",
        "bazi-shensha",
        '<div class="starTags">' +
          (stars
            .slice(0, 5)
            .map((v) => "<span>" + v + "</span>")
            .join("") || "暂无") +
          (stars.length > 5 ? " +" + (stars.length - 5) : "") +
          "</div>",
      ) +
      '<section class="cycles lacquer"><b>大运时间轴</b><div>' +
      step
        .map(
          (x, i) =>
            '<button type="button" data-cycle="' +
            i +
            '" class="' +
            (x.classList.contains("current") ? "now" : "") +
            '">' +
            x.querySelector(".dy-yr").textContent.replace("起", "") +
            "<strong>" +
            x.querySelector(".dy-gz").textContent +
            "</strong>" +
            x.querySelector(".dy-age").textContent +
            "</button>",
        )
        .join("") +
      "</div></section>";
    centerCycle();
  }
  function centerCycle() {
    const current = overview.querySelector(".now");
    if (current && current.offsetWidth)
      current.parentElement.scrollLeft =
        current.offsetLeft - current.parentElement.clientWidth / 2 + current.clientWidth / 2;
  }
  $("depth").addEventListener("click", () => requestAnimationFrame(centerCycle));
  digest.onclick = overview.onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const { detail, cycle } = button.dataset;
    if (detail === "plainText") $("depth").firstElementChild.click();
    if (detail === "geju34") $("depth").lastElementChild.click();
    if (cycle != null) $("bazi-dayun").querySelectorAll(".dayun-step")[cycle].click();
    requestAnimationFrame(() => $(detail || "bazi-dayun").scrollIntoView({ block: "center" }));
  };
  new MutationObserver(update).observe($("bazi-pillars"), { childList: true });
  new MutationObserver(update).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
})();
