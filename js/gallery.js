// Decorative line drawings for the directory and personal tools.
(() => {
  const paths = {
    mask: "M19 17Q32 9 45 17L43 36Q32 56 21 36ZM21 24Q28 23 29 30L27 35H33M35 29Q39 24 44 25M23 28L27 29M37 29L41 28M28 39Q32 41 36 39M16 21L10 14Q10 34 20 39M48 21L54 14Q54 34 44 39",
    book: "M32 22Q22 15 12 17V44Q22 42 32 49Q42 42 52 44V17Q42 15 32 22V49M8 21V48Q22 46 32 51Q42 46 56 48V21M18 22V37M23 24V34M27 25V40M38 25V37M43 23V40M47 22V33",
    pair: "M35 32A12 12 0 1 1 11 32A12 12 0 1 1 35 32M53 32A12 12 0 1 1 29 32A12 12 0 1 1 53 32M23 23A9 9 0 1 0 23 41M41 23A9 9 0 1 1 41 41M32 19Q19 10 32 13Q45 10 32 19M32 45V53M29 50L32 45L35 50",
    clock:
      "M19 15H45M19 49H45M21 18H43C43 32 21 32 21 46H43C43 32 21 32 21 18ZM25 24H39M24 44L32 39L40 44M32 33V36M15 23Q10 32 15 41M49 23Q54 32 49 41",
    name: "M14 44Q22 38 24 33L44 11Q53 9 50 17L30 38Q26 45 14 44ZM24 33L30 38M27 30L33 35M19 42L26 38M11 49Q19 45 31 48T52 45M40 32H50V42H40ZM45 34V40",
    date: "M14 19H50V48H14ZM14 26H50M22 14V22M42 14V22M18 30H22M18 35H22M18 40H22M42 30H46M42 35H46M42 40H46M28 33H36M32 30V35M27 36H37M28 39H36V44H28Z",
    tower:
      "M32 8V13Q24 21 15 19L19 23H45L49 19Q40 21 32 13M22 23V27L12 30L17 33H47L52 30L42 27V23M20 33V38L10 41L16 43H48L54 41L44 38V33M18 43V49H46V43M29 49V44H35V49M14 52H50M22 27H42M20 38H44M27 23V27M37 23V27M26 33V38M38 33V38",
    lotus:
      "M32 46Q16 34 32 13Q48 34 32 46ZM32 46Q15 43 15 22L24 27M32 46Q49 43 49 22L40 27M32 46Q16 51 9 32L17 34M32 46Q48 51 55 32L47 34M32 23V42M15 50H49",
    art: "M19 12H45V50H19ZM16 12H48M16 50H48M32 8L21 12M32 8L43 12M19 43L29 29L36 38L40 34L45 41M19 46L27 39L33 44L45 38M40 23A5 5 0 1 1 30 23A5 5 0 1 1 40 23M32 50V56",
    scale:
      "M32 12V47M20 50H44M24 47H40M12 22Q26 23 32 16Q38 23 52 22M17 22L10 37H24ZM47 22L40 37H54ZM10 37Q17 47 24 37M40 37Q47 47 54 37",
    star: "M13 33L22 18L32 32L46 21L50 37L34 45L32 32L13 33M22 18L46 21M34 45L19 42L13 33",
    moon: "M39 13A19 19 0 1 0 51 37A16 16 0 0 1 39 13ZM43 19V31M37 25H49M14 44Q21 40 25 45H38M22 49H45",
    hand: "M21 46L11 32Q11 26 17 31L22 35V17Q25 10 28 17V29V12Q31 6 34 12V29V15Q37 10 40 15V30V21Q46 15 46 23V38Q43 55 29 51ZM23 34Q32 34 33 45M26 30Q39 39 43 29M34 36L40 41",
    heart:
      "M32 49C-12 21 24 5 32 24C40 5 76 21 32 49ZM32 44C1 23 24 12 32 30C40 12 63 23 32 44Z",
    lot: "M18 26Q32 33 46 26L43 48Q32 53 21 48ZM19 31Q32 37 45 31M20 44Q32 49 44 44M23 27L17 15L22 13L28 28M30 29V10H35V29M37 28L42 14L47 16L42 27M29 38H35M32 36V43",
    card: "M10 18H54V46H10ZM27 29A5 5 0 1 1 17 29A5 5 0 1 1 27 29M14 40Q22 28 30 40M34 25H48M34 31H45M34 37H48",
  };
  function emblem(k) {
    const repeat = (n, draw) =>
      Array.from(
        { length: n },
        (_, i) =>
          '<g transform="rotate(' +
          (360 * i) / n +
          ' 32 32)">' +
          draw(i) +
          "</g>",
      ).join("");
    const dial =
      repeat(8, (i) =>
        [0, 1, 2]
          .map(
            (j) =>
              '<path d="M26 ' +
              (12 + j * 3) +
              ((i >> j) & 1 ? "h4m4 0h4" : "h12") +
              '"/>',
          )
          .join(""),
      ) +
      '<circle cx="32" cy="32" r="9"/><path d="M32 23a4.5 4.5 0 0 1 0 9a4.5 4.5 0 0 0 0 9"/>';
    const art =
      k === "flower"
        ? repeat(5, () => '<ellipse cx="32" cy="23" rx="8" ry="11"/>')
        : paths[k]
          ? '<path d="' + paths[k] + '"/>'
          : dial;
    return (
      '<svg class="emblem" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke="var(--gold-line)" stroke-width=".7"><circle cx="32" cy="32" r="29" stroke-dasharray="38 7"/><circle cx="32" cy="32" r="26" stroke-dasharray="1 3"/>' +
      repeat(
        4,
        () => '<path d="M32 0l2 4-2 4-2-4Z" fill="var(--gold-line)"/>',
      ) +
      '</g><g stroke-width="1.55">' +
      art +
      "</g>" +
      (k === "star"
        ? [
            [13, 33],
            [22, 18],
            [32, 32],
            [46, 21],
            [50, 37],
            [34, 45],
            [19, 42],
          ]
            .map(
              ([x, y]) =>
                '<circle cx="' +
                x +
                '" cy="' +
                y +
                '" r="2.5" fill="var(--gold-line)"/>',
            )
            .join("")
        : "") +
      "</svg>"
    );
  }
  // Dedicated directory drawings. Keep shared personal emblems unchanged.
  function drawing(k) {
    const radial = (n, shape) =>
      Array.from(
        { length: n },
        (_, i) => `<g transform="rotate(${(360 * i) / n} 32 32)">${shape}</g>`,
      ).join("");
    const gold = "var(--gold-line)";
    const ring = `<circle cx="32" cy="32" r="30" stroke="${gold}" stroke-width=".85"/><circle cx="32" cy="32" r="27" stroke="${gold}" stroke-dasharray="1 3"/>`;
    const designs = {
      wheel:
        ring +
        radial(
          8,
          `<path d="M32 5V20L40 24" opacity=".55"/><circle cx="32" cy="12" r="1.8" fill="${gold}"/>`,
        ) +
        `<circle cx="32" cy="32" r="20"/><path fill="${gold}" d="M32 16Q34 30 48 32Q34 34 32 48Q30 34 16 32Q30 30 32 16Z"/>`,
      lines:
        ring +
        '<path stroke-width="3.4" d="M15 17H49M15 23H29M35 23H49M15 29H49M15 35H29M35 35H49M15 41H49M15 47H29M35 47H49"/>',
      grid:
        ring +
        `<path d="M14 14H50V50H14ZM26 14V50M38 14V50M14 26H50M14 38H50"/>` +
        radial(4, `<path d="M17 18h6m-6 4h6m6-4h2m2 0h2m-6 4h6"/>`) +
        '<circle cx="32" cy="32" r="3" fill="var(--accent-red)"/>',
      plum:
        radial(
          5,
          `<path d="M32 34C5 15 26 0 32 8C39 0 58 15 32 34Z" fill="currentColor" stroke="${gold}"/>`,
        ) +
        radial(
          15,
          `<path stroke="${gold}" d="M32 32L30 18"/><circle cx="30" cy="18" r="1" fill="${gold}"/>`,
        ),
      ink:
        ring +
        '<text x="32" y="48" text-anchor="middle" fill="currentColor" stroke="none" style="font:46px var(--brush)">名</text><rect x="48" y="38" width="5" height="9" fill="var(--accent-red)" stroke="none"/>',
      face: '<path d="M12 56Q22 46 15 35C-4 4 48-6 47 22L53 32L47 34L46 39L43 41Q48 53 33 48L30 57M33 22L42 21M36 25L41 26M22 32Q16 20 26 25L28 32"/><path stroke="var(--gold-line)" stroke-dasharray="3 3" d="M6 15H56M6 32H56M6 48H56"/>',
    };
    if (k === "dial" || k === "star") return emblem(k);
    const shape =
      designs[k] ||
      `<g transform="translate(-6.4 -6.4) scale(1.2)"><path d="${paths[k]}"/></g><path stroke="${gold}" d="M3 44h9m-6 4h10M45 12h14m-9-4h6M9 16v6m-3-3h6"/>`;
    return `<svg class="emblem" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">${shape}</svg>`;
  }
  const root = document.getElementById("directory");
  const find = (s) => root.querySelector(s);
  const normalize = (s) => s.toLowerCase().replace(/\s/g, "");
  function filter() {
    const term = normalize(find("input").value);
    let count = 0;
    for (const item of root.querySelectorAll("[data-search]")) {
      item.hidden = !normalize(item.dataset.search).includes(term);
      if (!item.hidden) count++;
    }
    find("output").value = count;
    find(".exEmpty").hidden = !!count;
  }
  root.addEventListener("input", (e) => {
    if (e.target.matches("input")) filter();
  });
  root.addEventListener("submit", (e) => {
    if (e.target.matches("[role=search]")) {
      e.preventDefault();
      filter();
      find("input").blur();
    }
  });
  root.addEventListener("keydown", (e) => {
    if (
      e.target.matches("[data-preview],[data-service]") &&
      ["Enter", " "].includes(e.key)
    ) {
      e.preventDefault();
      e.target.click();
    }
  });
  let returnY;
  root.addEventListener(
    "click",
    (e) => {
      const el = e.target.closest("button,[data-preview],[data-service]");
      if (!el) return;
      const dialog = find("dialog"),
        en = document.documentElement.lang === "en";
      if (el.hasAttribute("data-reading"))
        window.openDepth(
          en
            ? "Explore Ba Zi, ten-year cycles, annual trends and planetary influences as cultural traditions. Ask for missing chart information before interpreting it."
            : "请从传统文化角度，结合八字、大运、流年与行星能量解读人生阶段。缺少命盘或星盘资料时，请先说明需要补充的内容。"
        );
      if (el.hasAttribute("data-slip")) openDailyFortuneSlip();
      if (el.dataset.service)
        find('[data-key="' + el.dataset.service + '"]').click();
      if (el.hasAttribute("data-focus")) {
        const panel = find(".exTools");
        panel.hidden = !panel.hidden;
        find(".exRest").hidden = !panel.hidden;
        el.setAttribute("aria-expanded", String(!panel.hidden));
        if (panel.hidden) return;
      }
      if (el.matches("[data-search]")) {
        returnY = scrollY;
        history.pushState({ exploreTool: el.dataset.key }, "");
      }
      if (el.matches("[data-clear],[data-focus]")) {
        if (el.hasAttribute("data-clear")) {
          find("input").value = "";
          filter();
        }
        find("input").focus();
      }
      if (el.matches("[data-preview],[data-settings]")) {
        const info = el.dataset.preview;
        dialog.querySelector("strong").textContent = info
          ? el.querySelector("img").alt
          : en
            ? "Preferences"
            : "偏好设置";
        dialog.querySelector("p").textContent = info
          ? (en ? "Coming soon · " : "未开放 · ") + info
          : en
            ? "Theme and language"
            : "主题与语言";
        dialog.querySelector("div").hidden = !!info;
        dialog.querySelector("[data-alt]").hidden = !el.dataset.alt;
        dialog.querySelector("[data-alt]").textContent = el.dataset.alt || "";
        dialog.querySelector("[data-alt]").onclick = () => {
          dialog.close();
          if (el.matches(".kline")) openYearFortune();
          else find("[data-key=name]").click();
        };
        dialog.showModal();
      }
      if (el.dataset.pref) {
        dialog.close();
        document
          .querySelector(
            el.dataset.pref === "lang"
              ? "#lang36"
              : `#palette [data-set="${el.dataset.pref}"]`,
          )
          .click();
      }
    },
    true,
  );
  function restore() {
    if (returnY == null) return;
    scrollTo({ top: returnY, behavior: "instant" });
    returnY = null;
  }
  window.addEventListener("popstate", (e) => {
    if (returnY != null) {
      switchTab("more");
      restore();
    } else if (
      e.state?.exploreTool &&
      find("[data-search]") &&
      root.closest(".active")
    ) {
      returnY = scrollY;
      switchTab(e.state.exploreTool);
    }
  });
  const watchDirectory = new MutationObserver(() => {
    if (root.closest(".active")) {
      restore();
    } else if (document.querySelector("#panel-home.active,#panel-mine.active"))
      returnY = null;
  });
  watchDirectory.observe(root, { childList: true });
  watchDirectory.observe(root.parentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  window.renderGallery = (tools, L) => {
    const featured = L(
      [
        "东方人格测试",
        "八字人生说明书",
        "双人关系报告",
        "出生时辰对比",
        "姓名起名",
        "民俗择日",
        "命理知识闯关",
        "前世今生",
        "国风壁纸",
      ],
      [
        "Personality",
        "Life guide",
        "Relationships",
        "Birth time",
        "Naming",
        "Date choice",
        "Quiz",
        "Past lives",
        "Wallpapers",
      ],
    );
    const icons = [
      "personality", "book", "couple",
      "clock", "brush", "calendar",
      "quiz", "lotus", "mountain",
    ];
    const purposes = L(
      [
        "了解性格倾向",
        "梳理人生阶段",
        "解析双人合盘",
        "辨析时辰差异",
        "甄选吉祥佳名",
        "查阅黄历宜忌",
        "趣学命理知识",
        "寻觅前世因缘",
        "收藏东方山水",
        "查看不同阶段的起伏",
      ],
      [
        "Explore traits",
        "Review life stages",
        "Summarise a relationship",
        "Compare birth hours",
        "Browse name ideas",
        "Find traditional dates",
        "Test your knowledge",
        "Explore stories",
        "Browse artwork",
        "Explore life stages",
      ],
    );
    const meta = {
      bazi: ["dial", "BA ZI", "四柱排盘", "八字命盘"],
      ziwei: ["wheel", "ZI WEI", "十二宫与四化", "紫微斗数"],
      hepan: ["pair", "HE PAN", "两人关系分析"],
      hehun: ["heart", "HE HUN", "生辰配对", "八字合婚"],
      liuyao: ["lines", "LIU YAO", "纳甲起卦"],
      qimen: ["grid", "QI MEN", "九宫方位", "奇门遁甲"],
      meihua: ["plum", "MEI HUA", "体用生克", "梅花易数"],
      name: ["ink", "XING MING", "五格三才"],
      dream: ["moon", "JIE MENG", "检索梦境", "周公解梦"],
      chenggu: ["scale", "CHENG GU", "骨重歌诀"],
      zodiac: ["star", "XING ZUO", "每日星运"],
      mianxiang: ["face", "MIAN XIANG", "本地看面相"],
      shouxiang: ["hand", "SHOU XIANG", "本地看掌纹"],
      huangli: ["date", "HUANG LI", "节气与宜忌", "万年历"],
    };
    const lens =
      '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>';
    const preview = (i) =>
      `role="button" tabindex="0" aria-haspopup="dialog" data-preview="${purposes[i]}"`;

    const routes = { 1: "bazi", 2: "hepan", 5: "huangli" };
    return `<div class="exBar">
        <img src="assets/explore/bg-top.webp" width="600" height="164" alt="${L("探索", "Explore")}">
        <button data-key="home" aria-label="${L("返回首页", "Home")}"></button>
        <button data-focus aria-expanded="false" aria-label="${L("查找工具", "Find tools")}"></button>
        <button data-key="log" aria-label="${L("每日提醒", "Daily check-in")}"></button>
      </div>
      <div class="exTools" hidden>
      <form role="search">${lens}<input type="search" aria-label="${L("搜索工具", "Search tools")}" placeholder="${L("搜索工具，如紫微斗数、起卦", "Search tools")}"><button>${L("搜索", "Find")}</button></form>
      <h2><span>${L("全部工具<em>ALL TOOLS</em>", "All tools")}</span><small aria-live="polite">${L("共 ", "")}<output>${tools.length}</output>${L(" 项", " tools")}</small></h2>
      <div class="catalog">${tools
        .map(([key, zh, en]) => {
          const [icon, latin, desc, alias = ""] = meta[key];
          return `<button data-key="${key}" data-search="${[zh, en, desc, alias, latin, key].join(" ")}">${drawing(icon)}<span>${L(zh, en)}${L(`<em>${latin}</em><small>${desc}</small>`, "")}</span></button>`;
        })
        .join("")}</div>
      <p hidden class="exEmpty">${L("没有匹配的工具", "No matches")} <button data-clear>${L("清空搜索", "Clear")}</button></p>
      <div class="exPreferences"><button data-settings>${L("偏好设置", "Preferences")} ›</button></div>
      </div><div class="exRest">
      <section class="kline" ${preview(9)} data-alt="${L("查看年度曲线", "Open annual chart")}">
        <img src="assets/explore2/kcard.webp" width="947" height="468" alt="${L("人生K线图", "Life chart")}"></section>
      <h2 class="exTitle">${L("精选服务", "Curated services")}<em>CURATED SERVICES</em></h2>
      <div class="catalog previews">${featured
        .map(
          (
            name,
            i,
          ) => `<article ${routes[i] ? `role="button" tabindex="0" data-service="${routes[i]}"` : preview(i)} ${i === 4 ? `data-alt="${L("查看姓名分析", "Name analysis")}"` : ""}>
        <img src="assets/explore2/${icons[i]}.webp" alt="${name}">
        </article>`,
        )
        .join("")}</div>
      <button class="exAI" data-reading><img src="assets/explore2/aibanner.webp" width="947" height="180" alt="${L("AI 深度解读", "AI reading")}"></button>
      <button class="exIdea lacquer" data-slip><img src="assets/lot.webp" width="30" height="65" style="object-fit:contain" alt=""><span>${L("每日一签", "Daily lot")}<small>${L("宜　静心自省", "Take a moment to reflect")}</small></span>›</button>
      </div>
      <dialog class="exDialog"><form method="dialog"><button aria-label="${L("关闭", "Close")}">×</button></form><strong></strong><p></p><button data-alt hidden></button>
      <div>${["parchment", "light", "ink"].map((v, i) => `<button data-pref="${v}">${L(["宣纸", "青黛", "玄黑"], ["Paper", "Jade", "Ink"])[i]}</button>`).join("")}<button data-pref="lang">${L("EN", "中文")}</button></div></dialog>`;
  };
  window.galleryEmblem = emblem;
})();
