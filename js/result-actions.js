(() => {
  "use strict";
  const en = () => document.documentElement.lang.startsWith("en");
  const by = (id) => document.getElementById(id);
  const hints = {
    bazi: [
      "填写出生信息后，这里将显示四柱和五行。",
      "Enter birth details to see the pillars and elements.",
    ],
    ziwei: ["填写出生时间后，这里将显示十二宫。", "Enter the birth time to see the twelve palaces."],
    hepan: ["填写双方生辰后，在这里查看合盘。", "Enter both sets of birth details to compare charts."],
    hehun: [
      "填写双方生辰后，在这里查看分项评分。",
      "Enter both sets of birth details to compare scores.",
    ],
    qimen: ["起局后，点选九宫查看详解。", "Cast a chart, then select a palace to explore it."],
    liuyao: [
      "摇满六次或录入六爻后，在这里查看卦象。",
      "Cast six times or enter six lines to see the hexagram.",
    ],
    meihua: [
      "起卦后，在这里对照本卦、互卦与变卦。",
      "Cast to compare the primary, nuclear and changed hexagrams.",
    ],
    name: [
      "输入姓名后，在这里查看笔画与五格。",
      "Enter a name to see stroke counts and the five grids.",
    ],
    zodiac: [
      "选择月日后，在这里查看星座与本周运势。",
      "Choose a month and day for your sign and weekly reading.",
    ],
    chenggu: [
      "填写生辰后，这里将列出四项骨重与歌诀。",
      "Enter birth details for the four weights and verse.",
    ],
    dream: ["点选热门梦境或输入关键词，词条将显示在这里。", "Pick a popular dream or enter a keyword to see its entry here."],
    mianxiang: [
      "选择照片并完成分析后，在这里查看结果。",
      "Select a photo and run the analysis to see results.",
    ],
    shouxiang: [
      "选择手掌照片并完成分析后，在这里查看结果。",
      "Select a palm photo and run the analysis to see results.",
    ],
  };
  const names = {
    hehun: ["八字合婚", "Marriage compatibility"],
    name: ["姓名评分", "Name analysis"],
    zodiac: ["星座运势", "Weekly horoscope"],
    dream: ["周公解梦", "Dream reading"],
    mianxiang: ["面相总论", "Face reading"],
    shouxiang: ["掌中总论", "Palm reading"],
    "hl-travel": ["出行建议", "Travel guidance"],
  };
  const sources = {
    hehun: "#hehun-total,.hehun-bar",
    name: "#name-score-circle,#name-detail",
    zodiac: "#zodiac-content",
    dream: "#dream-list article:first-child",
    mianxiang: "#mx-overview",
    shouxiang: "#palm-overview",
    "hl-travel": "#hl-travel-content",
  };
  for (const key of [...Object.keys(hints), "hl-travel"]) {
    const root = by({ qimen: "qm-result", hepan: "syn26", meihua: "mh24" }[key] || key + "-result");
    if (!root) continue;
    const hint = document.createElement("div"),
      msg = document.createElement("span");
    if (hints[key]) {
      hint.className = "empty46";
      hint.innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 28 28" fill="none" stroke="currentColor"><circle cx="14" cy="14" r="11"/><path d="M14 0v6m0 16v6M0 14h6m16 0h6M14 7l5 7-5 7-5-7z"/></svg>';
      hint.append(msg);
      (key === "qimen" ? by("qm-form") : root).after(hint);
    }
    function sync() {
      const ready = root.matches(".result-box")
        ? root.classList.contains("show")
        : key === "dream" || key === "qimen"
          ? !root.hidden
          : !!root.children.length;
      hint.hidden = ready;
      if (hints[key]) msg.textContent = hints[key][+en()];
      if (!ready || !names[key]) return;
      if (
        ["hehun", "name", "zodiac", "mianxiang", "shouxiang"].includes(key) &&
        !root.querySelector(".copy27")
      ) {
        M27.attach(root.id, names[key][+en()], [], [], "", () => {
          const copy = root.cloneNode(true);
          copy
            .querySelectorAll(".copy27,.tools46,button,textarea,input,script,style,img")
            .forEach((n) => n.remove());
          return (
            names[key][+en()] +
            "\n" +
            copy.textContent.trim().slice(0, 7000) +
            "\n" +
            (en()
              ? "Explain this cultural reading and its limitations."
              : "请基于以上结果解读，说明依据与局限，仅供民俗娱乐参考。")
          );
        });
      }
      let row = key === "dream" ? by("dream-tools") : root.querySelector(".tools46");
      if (!row) {
        row = document.createElement("div");
        row.className = "tools46";
        root.prepend(row);
      }
      if (!row.querySelector(".p30-btn"))
        MSMPoster.add(row, () => {
          const lines = Array.from(root.querySelectorAll(sources[key]), (x) => x.innerText)
            .join("\n")
            .split(/\n+/)
            .map((x) => x.trim())
            .filter(Boolean);
          const excerpt = (s, n) =>
            Array.from(s).length > n
              ? Array.from(s)
                  .slice(0, n - 1)
                  .join("") + "…"
              : s;
          return {
            title: names[key][+en()],
            date: "",
            en: en(),
            paint({ main: main, caption: caption }) {
              main(excerpt(lines.shift() || "", 90), 25);
              if (lines.length) caption(excerpt(lines.slice(0, 10).join(" · "), 210));
            },
          };
        });
      let label = row.querySelector(".p30-btn").lastChild;
      const text = en() ? "Create poster" : "生成海报";
      if (label.nodeType === 3 && label.data !== text) label.data = text;
    }
    new MutationObserver(sync).observe(root, {
      attributes: true,
      attributeFilter: ["class", "hidden"],
      childList: true,
    });
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    sync();
  }
})();
