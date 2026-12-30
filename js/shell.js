(() => {
  const $ = (id) => document.getElementById(id);
  $("lang36").before($("exportFab"));
  const paths = {
    archive: "M6 3h13q2 0 2 3v12H7M17 18V6q0-3 2-3M6 3Q4 3 4 6v12M2 18h13q0 3 3 3H5q-3 0-3-3ZM8 8h5m-5 4h4",
    oracle: "M12 1Q13 11 22 12 13 13 12 23 11 13 2 12 11 11 12 1ZM18 2v5m-2.5-2.5h5M5 16v5m-2.5-2.5h5",
    home: "M12 1v2M2 6q4 1 10-3 6 4 10 3l-2 3H4zM6 9v9m4-9v9m4-9v9m4-9v9M4 18h16M2 21h20M3 10v3m18-3v3",
    huangli: "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M9 14h1m4 0h1m-6 3h1",
    more: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 7l-2 7-6 3 2-7z",
    mine: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
    self: "M12 1v22M1 12h22M4 4l16 16M4 20 20 4M12 3l6 3 3 6-3 6-6 3-6-3-3-6 3-6zM12 7l5 5-5 5-5-5z",
    love: "M13 8a6 6 0 1 1-9 8 6 6 0 0 1 9-8M11 8a6 6 0 1 0 9 8 6 6 0 0 0-9-8M12 16v6M10 3l2 2 2-2",
    ask: "M4 9h16l-2 12H6zM9 12h6v6H9zM6 9 4 3l3-1 2 7m2 0V1h3v8m2 0 2-6 3 1-2 5",
    curve: "M2 18Q6 5 10 12T22 5M2 21h20",
    card: "M2 5h20v14H2zM5 9h5v6H5zM14 10h5m-5 4h3",
    log: "M5 3h14v18H5zM8 3v18m3-13h5m-5 4h4",
    name: "M4 20l3-6L18 3l3 3-11 11zM15 6l3 3M3 21h17",
    dream: "M19 15A9 9 0 0 1 9 3a9 9 0 1 0 10 12M17 2v8m-4-4h8",
    chenggu: "M12 3v18M6 21h12M3 6h18M6 6l-4 9q4 4 8 0zM18 6l-4 9q4 4 8 0z",
    zodiac: "M4 6l6 5 9-7-3 14-6-7-6 9M3 5h2v2H3zM18 3h2v2h-2zM15 17h2v2h-2z",
    mianxiang: "M4 10Q4 2 12 2t8 8q-1 10-8 12-7-2-8-12M7 10h2m6 0h2m-5 1-1 3h2m-3 3h4",
    shouxiang:
      "M7 13V5q1-2 3 0v6-8q2-3 3 0v8-7q2-2 3 0v8-5q2-2 3 0v8a6 6 0 0 1-11 4l-5-7q0-3 4 1m1 0q5 1 5 5",
    arr: "M5 12h14m-6-6 6 6-6 6",
  };
  function icon(k) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[k] + '"/></svg>';
  }
  const groups = [
    ["self", "了解自己", "Self", ["bazi", "八字", "BaZi"], ["ziwei", "紫微", "Zi Wei"]],
    ["love", "感情缘分", "Love", ["hepan", "合盘", "Synastry"], ["hehun", "合婚", "Marriage"]],
    [
      "ask",
      "遇事不决",
      "Guidance",
      ["liuyao", "六爻", "Liu Yao"],
      ["qimen", "奇门", "Qi Men"],
      ["meihua", "梅花", "Plum"],
    ],
  ];
  const extras = [
    ["name", "姓名", "Names"],
    ["dream", "解梦", "Dreams"],
    ["chenggu", "称骨", "Bone weight"],
    ["zodiac", "星座", "Zodiac"],
    ["mianxiang", "面相", "Face"],
    ["shouxiang", "手相", "Palm"],
    ["huangli", "黄历", "Almanac"],
  ];
  const actions = { curve: openYearFortune, card: openMingpanNamecard, log: openFortuneCheckin };
  let archiveOpen = false;
  function route(e) {
    const k = e.target.closest("button")?.dataset.key;
    if (k === "oracle") return window.openDepth();
    archiveOpen = k === "archive";
    if (archiveOpen) {
      switchTab("mine");
      $("profiles27").scrollIntoView({block:"start",behavior:"instant"});
      return;
    }
    if (k) actions[k] ? actions[k]() : switchTab(k);
  }
  for (const id of ["choices", "directory", "dock"]) $(id).onclick = route;
  $("account").innerHTML = icon("mine");
  let last;
  function draw() {
    const en = document.documentElement.lang === "en",
      p = !!loadProfile(),
      L = (a, b) => (en ? b : a);
    const state = [en, p].join();
    if (state === last) return;
    last = state;
    const button = ([k, a, b], glyph = true, sub = "") =>
      '<button data-key="' +
      k +
      '">' +
      (glyph ? icon(k) : "") +
      "<span>" +
      L(a, b) +
      sub +
      "</span></button>";
    $("good").textContent = L("宜", "Do");
    $("avoid").textContent = L("忌", "Avoid");
    $("draw").innerHTML = '<img src="assets/lot.svg" alt="">' + L("抽灵签", "Daily lot") + icon("arr");
    $("disclosure").textContent = L(
      "民俗文化体验，仅供娱乐参考。人生由自己书写。",
      "For cultural exploration and entertainment only. You write your own story.",
    );
    const personal =
      "<h2>" +
      L("我的专属", "For you") +
      '</h2><div class="personal">' +
      button(
        ["curve", "人生曲线", "Life curve"],
        true,
        "<small>" +
          (p
            ? L("查看你的年度运势曲线", "View your annual outlook")
            : L("填写生日，生成你的年度运势曲线", "Add your birthday to see your annual outlook")) +
          "</small>",
      ) +
      button(["card", "命盘名片", "Chart card"], true, L("<small>查看个人命盘名片</small>", "<small>View chart card</small>")) +
      button(["log", "运势日记", "Journal"], true, L("<small>回顾每日运势记录</small>", "<small>Review entries</small>")) +
      "</div>";
    const lot = $("draw");
    $("choices").innerHTML =
      '<div class="gateMap"><div class="section-line"><h2>' +
      L("命理之门<small>FORTUNE PATH</small>", "Explore") +
      '</h2><button data-key="more">' +
      L("全部 〉", "All") +
      icon("arr") +
      "</button></div>" +
      '<div class="entries">' +
      [
        ["bazi","了解自己","Discover","八字排盘 · 命格解析","BaZi · Character"],
        ["hepan","感情缘分","Connection","合婚测算 · 正缘探寻","Pair reading"],
        ["liuyao","遇事不决","Guidance","六爻起卦 · 奇门占卜","Liu Yao · Qi Men"],
        ["more","更多工具","More tools","紫微·星座·风水·择吉","Stars · Dates"],
      ]
        .map(
          ([k, a, b, c, d],i) =>
            '<button data-key="' +
            k +
            '"><img alt="" src="assets/' +
            'gate'+i+'.webp"><span>' +
            L(a, b) +
            "<small>" +
            L(c, d) +
            "</small></span></button>",
        )
        .join("") +
      "</div></div>" +
      "<h2>"+L("更多工具","More tools")+'</h2><div class="extras">'+ [groups[0][4],groups[1][4], ...groups[2].slice(4), ...extras]
        .map(([k, a, b]) =>
          button([k, a, b], false).replace(
            "<span>",
            icon({ ziwei:"self",hehun: "love", qimen: "self", meihua: "ask" }[k] || k) + "<span>",
          ),
        )
        .join("") +
      "</div>" +
      personal;
    $("choices").querySelector(".gateMap").insertAdjacentHTML("afterend",en?"<p>Quiet the heart and see farther.</p>":'<img class="verse" src="assets/verse.webp" alt="心有静气，方见万里。 每日一句">');
    $("directory").innerHTML = renderGallery([...groups.flatMap(g=>g.slice(3)),...extras],L);
    $("dock").innerHTML = [
      ["home", "首页", "Home"],
      ["more", "观澜", "Explore"],
      ["oracle", "AI问事", "Ask AI"],
      ["archive", "档案", "Profiles"],
      ["mine", "我的", "Me"],
    ]
      .map((t) => button(t))
      .join("");
    $("dock").querySelector('[data-key="oracle"]').id = "deepButton";
    $("dock").setAttribute("aria-label",L("主导航","Navigation"));
    $("daily24").hidden = !p;
    const home=$("choices"),self=home.querySelector(".personal");
    home.querySelector(".extras").append(lot);
    home.querySelector(".verse")?.after(self.previousElementSibling,self);
  }
  function sync() {
    draw();
    const tab = _getActiveTabName();
    if (tab !== "mine") archiveOpen = false;
    const key = archiveOpen ? "archive" : ["home","mine"].includes(tab) ? tab : "more";
    for (const el of $("dock").children)
      el.setAttribute("aria-current", el.dataset.key === key ? "page" : "false");
    $("exportFab").hidden = !hasResult(EXPORT_MAP[tab]);
  }
  const observe = new MutationObserver(sync);
  for (const el of document.querySelectorAll(".tab-panel"))
    observe.observe(el, { attributes: true, attributeFilter: ["class"] });
  for (const { id } of Object.values(EXPORT_MAP)) {
    const root = $(id);
    if (root)
      observe.observe(root, { attributes: true, attributeFilter: ["class", "hidden"], childList: true });
  }
  observe.observe($("daily24"), { childList: true });
  observe.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("DOMContentLoaded", sync);
  sync();
})();
