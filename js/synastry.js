/*! Adapted from https://github.com/Renhuai123/ziwei-doushu @51899f909a01cca0e37584d97ba8f02891dc7c3d
lib/ziwei/heming-knowledge.ts · HEMING_METHODOLOGY, STAR_IN_FUQI_GU and SIHUA_IN_FUQI_GU.
Neutral wording adapted for this application. BaZi uses https://github.com/Brhiza/mingyu (MIT, notice retained). MIT License

Copyright (c) 2026 紫微研究

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE. */
window.HP43 = (() => {
  const topics = [
    ["日常相处", "Daily life"],
    ["分工合作", "Collaboration"],
    ["兴趣交流", "Shared interests"],
    ["学习引导", "Learning"],
  ];
  const stems = "甲乙丙丁戊己庚辛壬癸",
    branches = "子丑寅卯辰巳午未申酉戌亥";
  const palaceOrder = "命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 仆役 官禄 田宅 福德 父母".split(" ");
  const good = "左辅 右弼 天魁 天钺 文昌 文曲 禄存".split(" "),
    hard = "擎羊 陀罗 火星 铃星 地空 地劫".split(" ");
  const cap = (x) => Math.max(0, Math.min(100, Math.round(x)));
  const mean = (a) => Math.round(a.reduce((s, v) => s + v, 0) / a.length);
  function natal(core, ymd, gender, year) {
    const { solarClock: h, solarMinute: m, dayShift: dayShift } = core;
    const [y, mo, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, mo - 1, d + dayShift + (h === 23 ? 1 : 0)));
    const date = [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()].join("-");
    const time = [h, m].map((x) => String(x).padStart(2, "0")).join(":");
    const z = iztro.astro.bySolar(
      date,
      clockToShichenIdx(h),
      gender === "female" ? "女" : "男",
      true,
      "zh-CN",
    );
    const age = year - z.rawDates.lunarDate.lunarYear + 1;
    const stem = z.rawDates.chineseDate.yearly[0];
    const palaces = palaceOrder.map((name) => {
      const p = z.palaces.find((p) => p.name === name);
      const stars = [...p.majorStars, ...p.minorStars];
      return {
        name: name,
        branch: p.earthlyBranch,
        main: p.majorStars.map((s) => s.name),
        body: p.earthlyBranch === z.earthlyBranchOfBodyPalace,
        bright: Object.fromEntries(p.majorStars.map((s) => [s.name, s.brightness])),
        plus: stars.filter((s) => good.includes(s.name)).map((s) => s.name),
        minus: stars.filter((s) => hard.includes(s.name)).map((s) => s.name),
        hua: stars.filter((s) => s.mutagen).map((s) => [s.name, s.mutagen]),
        range: gender ? p.decadal.range : null,
      };
    });
    const current = gender ? palaces.findIndex((p) => age >= p.range[0] && age <= p.range[1]) : -1;
    return {
      date: date,
      time: time,
      shift: dayShift,
      late: h === 23,
      stem: stem,
      palaces: palaces,
      current: current,
      gender: gender,
      age: age,
      body: palaces.findIndex((p) => p.body),
    };
  }
  function effective(z, i) {
    const p = z.palaces[i];
    return p.main.length ? p.main : z.palaces[(i + 6) % 12].main;
  }
  function palaceTone(p) {
    return cap(
      60 +
        10 * p.plus.length -
        10 * p.minus.length +
        p.hua.reduce((s, [, k]) => s + ({ 禄: 16, 权: 0, 科: 10, 忌: -18 }[k] || 0), 0),
    );
  }
  function affinity(a, b) {
    const pair = (s, t) => (a === s && b === t) || (a === t && b === s);
    if (pair("紫微", "天府")) return 96;
    if (pair("廉贞", "七杀") || pair("廉贞", "破军")) return 28;
    if (pair("七杀", "七杀") || pair("破军", "破军")) return 38;
    if (pair("天梁", "天同") || pair("太阳", "太阴")) return 86;
    if ([a, b].includes("天相")) return 78;
    if (pair("武曲", "天同")) return 68;
    if (a === b) return 72;
    return 60;
  }
  function direction(a, b) {
    const target = b.palaces;
    const mirror = effective(a, 2).map((star) => {
      const at = target.findIndex((p) => p.main.includes(star));
      return { star: star, at: at, v: at === 0 ? 100 : at === 4 || at === 8 ? 76 : at === 6 ? 62 : 44 };
    });
    const flight = iztro.util.getMutagensByHeavenlyStem(a.stem).map((star, i) => {
      const at = target.findIndex((p) => [...p.main, ...p.plus, ...p.minus].includes(star));
      if (at < 0) throw new RangeError("四化星未定位");
      const main = [0, 2, 4, 8, 10].includes(at);
      return {
        star: star,
        at: at,
        k: "禄权科忌"[i],
        delta: (main ? [18, 0, 12, -20] : [8, 0, 6, -9])[i],
      };
    });
    return {
      mirror: mirror,
      flight: flight,
      echo: Math.max(...mirror.map((m) => m.v)),
      flow: cap(60 + flight.reduce((s, x) => s + x.delta, 0)),
    };
  }
  function analyze(bz) {
    const year = new Date().getFullYear();
    const charts = bz.people.map((p) => natal(p.core, p.date, p.gender, year));
    const [a, b] = charts;
    const dirs = [direction(a, b), direction(b, a)];
    const links = effective(a, 0).flatMap((x) =>
      effective(b, 0).map((y) => ({ x: x, y: y, v: affinity(x, y) })),
    );
    const tones = charts.map((z) => [2, 10].map((i) => palaceTone(z.palaces[i])));
    const scores = [
      mean(links.map((r) => r.v)),
      mean(dirs.map((d) => d.echo)),
      mean(tones.flat()),
      mean(dirs.map((d) => d.flow)),
    ];
    const weights = [20, 30, 25, 25];
    const score = Math.round(scores.reduce((s, v, i) => s + v * weights[i], 0) / 100);
    return {
      charts: charts,
      dirs: dirs,
      links: links,
      tones: tones,
      scores: scores,
      weights: weights,
      score: score,
      year: year,
      topic: Math.max(
        0,
        topics.findIndex((t) => t[0] === bz.kind),
      ),
    };
  }
  const tone = {
    紫微: ["尊重彼此的主见，先说清谁来做决定。", "Respect independent views and agree on who decides."],
    天机: ["计划有变时，提前约好重新确认的时间。", "Set a check-in time for changes of plan."],
    太阳: [
      "主动帮忙前，先问对方想自己完成哪一步。",
      "Ask which steps the other person wants to handle independently.",
    ],
    武曲: ["把口头承诺落在具体的时间和预算上。", "Turn a verbal commitment into a timeline and budget."],
    天同: [
      "气氛轻松时，也别略过难开口的需求。",
      "Make room for difficult requests even when things feel easy.",
    ],
    廉贞: ["分歧出现前，先把各自的边界讲明白。", "Agree on boundaries before a disagreement arises."],
    天府: [
      "保留熟悉的节奏，也留一个试新的机会。",
      "Keep a familiar routine and leave room to try something new.",
    ],
    太阴: [
      "遇到沉默时先问感受，给对方一点回应时间。",
      "Ask how the other person feels and allow time to respond.",
    ],
    贪狼: [
      "新点子多时，先选一件双方都愿意试的事。",
      "Choose one new idea that both people want to try.",
    ],
    巨门: [
      "意见不同时，先复述对方的重点，再提异议。",
      "Restate the other point of view before disagreeing.",
    ],
    天相: [
      "协调分工时，让双方各说一次自己的偏好。",
      "Ask both people to state their preferences before dividing tasks.",
    ],
    天梁: [
      "提出建议前，先问对方想听意见还是想被倾听。",
      "Ask whether advice or simply listening would help.",
    ],
    七杀: [
      "行动前约好同步进度的节点，给彼此独立空间。",
      "Set milestones, then allow space to work independently.",
    ],
    破军: [
      "想换做法时，先小范围试行，再一起复盘。",
      "Test a change on a small scale and review it together.",
    ],
  };
  const palaceNames = [
    ["命宫", "Self"],
    ["手足宫", "Peers"],
    ["互动宫", "Interaction"],
    ["培育宫", "Creation"],
    ["财帛宫", "Resources"],
    ["疾厄宫", "Vitality"],
    ["迁移宫", "Travel"],
    ["交友宫", "Networks"],
    ["官禄宫", "Work"],
    ["田宅宫", "Home"],
    ["福德宫", "Inner life"],
    ["长辈宫", "Elders"],
  ];
  const palaceFocus = [
    ["个人选择", "personal choices"],
    ["平辈分工", "division of tasks"],
    ["相处方式", "daily interactions"],
    ["创作与培养", "creative projects"],
    ["资源分配", "shared resources"],
    ["作息安排", "daily routines"],
    ["出行与变化", "changes of scene"],
    ["社交安排", "social plans"],
    ["工作目标", "work goals"],
    ["空间安排", "shared space"],
    ["休息与独处", "downtime"],
    ["代际沟通", "generational differences"],
  ];
  const huaLabels = [
    ["化禄", "Lu"],
    ["化权", "Quan"],
    ["化科", "Ke"],
    ["化忌", "Ji"],
  ];
  const huaText = [
    ["可交换的支持", "Support"],
    ["决定权的分配", "Decisions"],
    ["可借鉴的经验", "Shared learning"],
    ["需澄清的期待", "Expectations"],
  ];
  const gradeEN = {
    双向喜用覆盖: "Mutual support",
    单向喜用覆盖: "One-way support",
    未见喜用覆盖: "No rooted match",
    资料不足: "Insufficient data",
  };
  const relEN = {
    po: "Break",
    tianhe: "Stem union",
    liuhai: "Harm",
    tianchong: "Stem clash",
    gonghe: "Arched union",
    liuhe: "Six harmony",
    banhe: "Half union",
    tiankediChong: "Stem control and branch clash",
    liuchong: "Branch clash",
    xing: "Penalty",
    sameBranch: "Same branch",
    sameStem: "Same stem",
    fuyin: "Repeated pillar",
  };
  const elemEN = {
    相生: "generation",
    相克: "control",
    比和: "same element",
    同类: "same element",
    相同: "same element",
  };
  const actionEN = {
    生对方: "generates",
    受对方生: "receives support from",
    受对方克: "is controlled by",
    克对方: "controls",
    同类: "shares an element with",
  };
  const roleFilters = [
    [],
    ["正财", "偏财", "食神", "伤官"],
    ["比肩", "劫财", "食神", "伤官"],
    ["正印", "偏印", "食神", "伤官"],
  ];
  const hints = [
    [
      "不妨各说一个希望固定下来的习惯，再找出一个可以灵活调整的地方。",
      "Choose one routine to keep and one to adjust together.",
    ],
    [
      "先各自写下能提供的资源和预期成果，再约定谁负责交付、谁负责检查。",
      "List resources and expected outcomes. Agree on who delivers and who checks the work.",
    ],
    [
      "各选一项想分享的兴趣，轮流安排一次短体验，再交换感受。",
      "Take turns introducing a shared activity, then compare what each person enjoyed.",
    ],
    [
      "先确认要学会的具体动作，一人演示，另一人复述，再交换角色。",
      "Choose a specific skill. Have one person demonstrate and the other explain it back, then switch.",
    ],
  ];
  const english = () => document.documentElement.lang === "en";
  const detail = (title, body) => `<details><summary>${title}</summary>${body}</details>`;
  const line = (s) => `<div class="hp-line">${s}</div>`;
  const cells = (xs) => `<div class="hp-columns">${xs.map((s) => `<div>${s}</div>`).join("")}</div>`;
  const header = (n, s) => `<h3><span>${n}</span>${s}</h3>`;
  const pillars = (p) => Object.values(p.pillars).map((x) => x.ganZhi);
  const dayEN = {
    ...elemEN,
    六合: "six harmony",
    同支: "same branch",
    五合: "stem union",
    无明显刑冲合害: "no direct tie",
    六冲: "clash",
    相害: "harm",
    天干冲: "stem clash",
    相破: "break",
    相刑: "penalty",
    同干: "same stem",
  };
  function render(b, z, en) {
    const t = (zh, e) => (en ? e : zh),
      pick = (x) => x[+en],
      who = (i) => t(["第一人", "第二人"][i], "Person " + (i + 1));
    const word = (s) => (en ? topicTerms.word(s) : s),
      star = (s) => (en && s === "七杀" ? "Qi Sha" : word(s));
    const gz = (x) => (en ? topicTerms.gz(x) : x),
      join = (xs) => xs.join(t("、", ", "));
    const pal = (i) => pick(palaceNames[i]),
      focus = (i) => pick(palaceFocus[i]);
    const hua = (k) => pick(huaLabels["禄权科忌".indexOf(k)]);
    const hs = (xs) => join(xs.map(([s, k]) => star(s) + " " + hua(k)));
    const { charts: charts, dirs: dirs, topic: topic, year: year } = z,
      { scores: scores, day: day, use: use, deep: deep, compat: compat } = b;
    const theme = pick(topics[topic]),
      grade = t(use.level, gradeEN[use.level]);
    const sum = Math.round((scores[0] + scores[1]) * 10) / 10;
    const points = (x) => x + t(" 分", " pts"),
      scale = Math.max(5, Math.ceil(Math.max(...scores.map(Math.abs)) / 5) * 5);
    const arrow = (i) => who(i) + " → " + who(1 - i);
    const colNames = t(["年", "月", "日", "时"], ["Yr", "Mo", "Day", "Hr"]);
    const pName = (k) =>
      ({
        year: t("年柱", "Year"),
        month: t("月柱", "Month"),
        day: t("日柱", "Day"),
        hour: t("时柱", "Hour"),
      })[k];
    const rawLines = b.people.map((p) => pillars(p).map(gz).join(" "));
    const cards = b.people
      .map((p, i) => {
        const c = charts[i];
        const note = [
          c.shift
            ? t(
                c.shift < 0 ? "校正至前日" : "校正至次日",
                c.shift < 0 ? "Previous solar day" : "Next solar day",
              )
            : "",
          c.late ? t("23 时按次日子时", "23h → next Zi") : "",
        ].filter(Boolean);
        return `<div class="box26"><b>${who(i)}</b><small>${p.solar ? t("真太阳时", "Solar time") : t("钟表时间", "Clock time")} ${c.time}</small>\n  <div class="four26">${pillars(
          p,
        )
          .map(
            (g, j) =>
              `<div><small>${colNames[j]}</small><div class="gz26"><span data-element="${TG_WX[g[0]]}">${word(g[0])}</span><br><span data-element="${DZ_WX[g[1]]}">${word(g[1])}</span></div></div>`,
          )
          .join("")}</div>${note.length ? "<small>" + note.join(" · ") + "</small>" : ""}</div>`;
      })
      .join("");
    const bars = scores
      .map((v, i) => {
        const w = (50 * Math.abs(v)) / scale;
        return `<div class="hp-track"><span>${arrow(1 - i)}</span><b>${points(v)}</b>\n   <div class="hp-axis" aria-hidden="true"><i style="left:${v < 0 ? 50 - w : 50}%;width:${w}%" class="${v < 0 ? "hp-minus" : ""}"></i></div></div>`;
      })
      .join("");
    const balance =
      scores[0] === scores[1]
        ? t("两向分数相同。", "Both scores are equal.")
        : t(
            arrow(scores[0] > scores[1] ? 1 : 0) +
              " 的分数高出 " +
              Math.round(Math.abs(scores[0] - scores[1]) * 10) / 10 +
              " 分。",
            arrow(scores[0] > scores[1] ? 1 : 0) +
              " scores " +
              Math.round(Math.abs(scores[0] - scores[1]) * 10) / 10 +
              " points higher.",
          );
    const graph = `<div class="box26 hp-graph">\n <small>${t("八字 · 五行互补评级", "BaZi · Element balance")}</small>\n <div class="hp-grade"><strong>${grade}</strong><span>${t("双向合计", "Total")} <em>${points(sum)}</em></span></div>\n <div class="pair26">${bars}</div><div class="hp-ticks" aria-hidden="true"><span>${t("扣分侧", "Deductions")}</span><span>0</span><span>${t("加分侧", "Support")}</span></div>\n <small>${balance} ${t("箭头指向接收方。喜用有根加分，忌神扣分。", "Arrows point to the recipient. Rooted support adds points and adverse elements subtract them.")}</small></div>`;
    const gods = compat.tenGodMappings;
    const readings = gods
      .map((g) =>
        line(
          (g.observer === "person1"
            ? t("第一人看第二人", "1 reads 2 · ")
            : t("第二人看第一人", "2 reads 1 · ")) +
            pName(g.pillar) +
            " · " +
            word(g.stemTenGod) +
            " / " +
            word(g.branchMainTenGod),
        ),
      )
      .join("");
    const describe = b.people
      .map((p, i) => {
        const k = i ? "person2" : "person1";
        const role = day[i ? "person1AsPerson2TenGod" : "person2AsPerson1TenGod"],
          a = day[i ? "person2ToPerson1" : "person1ToPerson2"];
        return line(
          who(i) +
            " · " +
            word(day[k + "Stem"]) +
            t("", " ") +
            word(day[k + "Element"]) +
            " · " +
            t(a + "，视对方为" + role, actionEN[a] + " " + who(1 - i) + " (" + word(role) + ")"),
        );
      })
      .join("");
    const comparisons = compat.comparisons.filter((x) => x.relations.length);
    const relation = (x) =>
      "1 · " +
      pName(x.person1Pillar) +
      " " +
      gz(x.person1GanZhi) +
      " × 2 · " +
      pName(x.person2Pillar) +
      " " +
      gz(x.person2GanZhi) +
      " — " +
      join(
        x.relations.map((r) =>
          t(r.name, (relEN[r.kind] || "Link") + (r.element ? " / " + word(r.element) : "")),
        ),
      );
    const pairs =
      compat.combinations
        .map((x) =>
          line(
            x.members.map((m) => word(m.branch)).join(t("", "-")) +
              t(x.name, x.name === "三会局" ? " seasonal trio" : " harmony trio") +
              " · " +
              word(x.element),
          ),
        )
        .join("") +
      (comparisons.map((x) => line(relation(x))).join("") ||
        t("未见直接组合。", "No direct combinations."));
    const useful = en
      ? b.people
          .map((p, i) => {
            const k = i ? "person2" : "person1",
              o = i ? "Person1" : "Person2";
            return line(
              who(i) +
                " · Favorable elements " +
                join(p.useful.favorableWuxing.map(word)) +
                ". Matches in the other chart " +
                use[k + "RawCoveredBy" + o + "Count"] +
                ", counted after checking roots " +
                use[k + "CoveredBy" + o + "Count"] +
                ". Adverse elements " +
                join(p.useful.unfavorableWuxing.map(word)) +
                " (" +
                use[k + "AvoidCountIn" + o] +
                " matches).",
            );
          })
          .join("")
      : use.judgment;
    const daily = t(
      deep.judgment,
      "Day pillars · stem interaction — " +
        dayEN[deep.stemRelation] +
        ", branch interaction — " +
        dayEN[deep.branchRelation] +
        ". Check both charts and lived experience.",
    );
    const topicEvidence = () => {
      if (!en) return b.focus;
      if (!topic)
        return (
          comparisons
            .filter(
              (x) => x.person1Pillar === x.person2Pillar && ["day", "month"].includes(x.person1Pillar),
            )
            .map(relation)
            .join(". ") || "No additional direct link between the two day or month pillars."
        );
      const filter = roleFilters[topic];
      return b.people
        .map((p, i) => {
          const rows = gods
            .filter((x) => x.observer === (i ? "person2" : "person1"))
            .flatMap((x) => {
              const roles = [
                ...new Set([x.stemTenGod, x.branchMainTenGod].filter((y) => filter.includes(y))),
              ];
              return roles.length ? [pName(x.pillar) + " (" + roles.map(word).join(" / ") + ")"] : [];
            });
          return (
            who(i) + " reads " + who(1 - i) + " · " + (rows.join(", ") || "no matching roles") + "."
          );
        })
        .join(" ");
    };
    const bzText = `${header("01", theme + t(" · 断语", " · Reading"))}<p>${daily}</p><p>${topicEvidence()}</p><div class="hp-advice">${pick(hints[topic])}</div>\n ${detail(t("五行互补 · 根气与忌神", "Element balance · Root checks"), useful)}\n ${detail(t("日主生克与十神 · 天干 / 地支主气", "Day Masters & Ten Gods · Stem / branch"), describe + readings)}\n ${detail(t("跨盘刑冲合会害", "Cross-chart links") + " · " + comparisons.length + " / 16", pairs)}`;
    const mainAt = (c, j) => {
      const p = c.palaces[j];
      return join(effective(c, j).map(star)) + (p.main.length ? "" : t("（借对宫）", " (opposite)"));
    };
    const echo = dirs.map((d) => d.mirror.some((x) => x.at === 0));
    const intro = [
      [
        "双方互动宫主星均未直入对方命宫，可继续看三合与福德宫。",
        "Neither interaction star lands in the other Self palace. Check the trine and Inner Life for context.",
      ],
      [
        "一个方向有主星直入对方命宫，另一向可结合落宫看差异。",
        "One direction reaches the other Self palace. Compare where the reverse direction lands.",
      ],
      [
        "双方互动宫主星都能在对方命宫找到，形成双向呼应。",
        "Each interaction palace has a star in the other Self palace.",
      ],
    ][echo.filter(Boolean).length];
    const mapText = dirs.map((d, i) =>
      d.mirror
        .map(
          (x) =>
            star(x.star) +
            " → " +
            pal(x.at) +
            ([0, 4, 8, 6].includes(x.at)
              ? " · " +
                (x.at === 0
                  ? t("直入", "Direct")
                  : x.at === 6
                    ? t("对宫", "Opposite")
                    : t("三合", "Trine"))
              : ""),
        )
        .join(" / "),
    );
    const palacePanel = charts.map((c, i) => {
      const list = [0, 2, 10]
        .map((j) => {
          const p = c.palaces[j];
          const extras = [
            p.hua.length ? hs(p.hua) : "",
            p.plus.length ? t("辅 · ", "Aid · ") + join(p.plus.map(star)) : "",
            p.minus.length ? t("煞 · ", "Friction · ") + join(p.minus.map(star)) : "",
          ].filter(Boolean);
          return line(
            `<small>${pal(j)} · ${word(p.branch)}</small><div>${mainAt(c, j)}</div>${extras.length ? "<small>" + extras.join(" / ") + "</small>" : ""}`,
          );
        })
        .join("");
      return `<b>${who(i)}</b>${list}<small>${t("身宫落", "Body · ")}${pal(c.body)}</small>`;
    });
    const mirrors = dirs
      .map((d, i) => {
        const c = charts[i],
          f = c.palaces[10],
          k = c.palaces[2];
        const note = k.hua.concat(f.hua).some(([, s]) => s === "忌")
          ? t(
              "互动或福德见化忌，遇到含糊的回应，宜先确认原意。",
              "Ji in Interaction or Inner Life suggests clarifying ambiguous responses.",
            )
          : f.minus.length
            ? t(
                "福德见煞，讨论分歧时可先约好暂停的时机。",
                "Friction in Inner Life suggests agreeing when to pause a discussion.",
              )
            : f.plus.length
              ? t(
                  "福德见辅星，可以从一次轻松的共同活动开始。",
                  "Support in Inner Life suggests starting with a low-pressure shared activity.",
                )
              : t(
                  "可把各自需要的独处时间也列入安排。",
                  "Make room for each person’s need for time alone.",
                );
        return `<div class="hp-mirror"><b>${arrow(i)} · ${mapText[i]}</b>${d.mirror.map((x) => star(x.star) + " · " + pick(tone[x.star])).join(" ")} ${note}</div>`;
      })
      .join("");
    const light = {
      庙: "exalted",
      旺: "strong",
      得: "supported",
      利: "favorable",
      平: "even",
      不: "weak",
      陷: "fallen",
    };
    const axes = [
      ["命宫星性", "Life stars"],
      ["双向映照", "Mirroring"],
      ["双宫联参", "Two palaces"],
      ["四化互飞", "Four shifts"],
    ];
    const { score: score, weights: weights } = z,
      ds = axes.map(pick),
      title = t("紫微合盘", "Zi Wei");
    const rules = [
      t(
        "本馆按四项权重加总取整。分数只描述盘面结构，不代表成功率。身宫、日月和大限仅供参照。",
        "Weighted and rounded locally. Scores describe chart patterns only. Body, Sun, Moon and cycles are context.",
      ),
      t(
        "命宫取全部主星组合均值，空宫借对宫。紫微与天府 96，天梁与天同、太阳与太阴 86，含天相 78，一般同星 72，武曲与天同 68，双七杀或双破军 38，廉贞与七杀或破军 28，其余 60。",
        "Average all Life star pairs, borrowing opposite stars for empty palaces. Zi Wei with Tian Fu 96, Liang with Tong or Sun with Moon 86, Tian Xiang 78, other twins 72, Wu with Tong 68, twin Qi Sha or Po Jun 38, Lian with Sha or Po 28, others 60.",
      ),
      t(
        "映照取互动宫主星在另一盘的最高落点，再取双向均值。命宫 100，财帛、官禄 76，迁移 62，其余 44。",
        "For each direction take the best placement of an Interaction star, then average both directions. Life 100, Wealth or Career 76, Travel 62, others 44.",
      ),
      t(
        "双宫取四个宫分均值。各宫从 60 起，所列助星每颗 +10，煞星 −10，禄权科忌依次 +16、0、+10、−18。",
        "Average the four palace scores. Start at 60, add 10 per listed support and subtract 10 per challenge. Lu, Quan, Ke and Ji add 16, 0, 10 and −18.",
      ),
      t(
        "四化取双向均值，各从 60 起。飞入命、互动、财帛、官禄、福德时依次 +18、0、+12、−20，其他宫 +8、0、+6、−9。宫分和方向分限 0–100。",
        "Average both directions from 60 each. For Life, Interaction, Wealth, Career and Wellbeing add 18, 0, 12 and −20. Elsewhere add 8, 0, 6 and −9. Palace and shift scores stay within 0–100.",
      ),
    ];
    const proof = [
      z.links.map((l) => star(l.x) + " × " + star(l.y) + " · " + l.v).join(" / "),
      ...dirs.map((d, i) => arrow(i) + " · " + ds[1] + " " + d.echo + " · " + ds[3] + " " + d.flow),
      ...z.tones.map((v, i) => who(i) + " · " + pal(2) + " " + v[0] + " / " + pal(10) + " " + v[1]),
    ];
    const dial = ` <div class="hp-top"><div class="hp-gauge"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="57" stroke-dasharray="1 6.46" stroke-width="4"/><circle cx="60" cy="60" r="49" stroke-width="6"/><circle cx="60" cy="60" r="49" pathLength="100" stroke-dasharray="${score} 100" stroke-width="6" stroke-linecap="round" transform="rotate(-90 60 60)"/></svg><div>${title}<strong>${score}</strong>/ 100</div></div>\n <div class="hp-bars">${z.scores.map((v, i) => `<div>${ds[i]} <small>${weights[i]}%</small><b>${v}</b></div><div class="hp-meter"><i style="width:${v}%"></i></div>`).join("")}</div></div>\n <small>${rules[0]}</small>\n ${detail(t("评分依据与权重", "Scoring and weights"), proof.concat(rules.slice(1)).map(line).join(""))}\n`;
    const focal = [
      [2, 10],
      [8, 7],
      [7, 10],
      [3, 11],
    ][topic];
    const cues = focal
      .map((i) =>
        line(
          pal(i) +
            " · " +
            charts.map((c) => mainAt(c, i)).join(" / ") +
            " · " +
            t("关注", "Discuss ") +
            focus(i),
        ),
      )
      .join("");
    const more = palaceOrder
      .map((_, j) => j)
      .filter((j) => ![0, 2, 10].includes(j))
      .map(
        (j) =>
          '<tr><th scope="row">' +
          pal(j) +
          "</th>" +
          charts
            .map((c) => {
              const p = c.palaces[j];
              return (
                "<td>" +
                word(p.branch) +
                " · " +
                mainAt(c, j) +
                (p.body ? t(" · 身宫", " · Body") : "") +
                (p.hua.length ? " · " + hs(p.hua) : "") +
                (p.plus.length ? " / +" + join(p.plus.map(star)) : "") +
                (p.minus.length ? " / −" + join(p.minus.map(star)) : "") +
                "</td>"
              );
            })
            .join("") +
          "</tr>",
      )
      .join("");
    const luminaries = charts
      .map(
        (c, i) =>
          line(
            who(i) +
              " · " +
              join(
                ["太阳", "太阴"].map((s) => {
                  const j = c.palaces.findIndex((p) => p.main.includes(s)),
                    p = c.palaces[j],
                    v = p.bright[s],
                    h = p.hua.find((x) => x[0] === s);
                  return (
                    star(s) +
                    " · " +
                    pal(j) +
                    (v ? " (" + t(v, light[v] || "neutral") + ")" : "") +
                    (h ? " " + hua(h[1]) : "")
                  );
                }),
              ),
          ) +
          line(who(i) + " · " + t("身宫", "Body") + " · " + mainAt(c, c.body) + " · " + focus(c.body)),
      )
      .join("");
    const rest =
      detail(
        t("其余九宫与身宫位置", "Other nine palaces and Body"),
        "<table><thead><tr><th>" +
          t("宫位", "Palace") +
          "</th><th>" +
          who(0) +
          "</th><th>" +
          who(1) +
          "</th></tr></thead><tbody>" +
          more +
          "</tbody></table>",
      ) + detail(t("身宫与日月亮度", "Body, Sun and Moon"), luminaries);
    const zwText = `${header("02", t("紫微 · 互动宫互参", "Zi Wei · Interaction"))}${dial}<p>${pick(intro)}</p>${cues}\n ${cells(palacePanel)}<p><small>${t("互动宫即从命宫逆数的第三宫。空宫借对宫主星，辅煞与生年四化仍看本宫。", "Interaction is the third palace from Self. Empty palaces borrow opposite main stars only.")}</small></p>${rest}${mirrors}`;
    const flyText = `${header("03", t("四化 · 生年干互飞", "Four transformations"))}<p>${t("以一人的生年天干起四化，查四颗星在另一张盘中的实际落宫。", "Each birth-year stem selects four stars. Read their locations in the other chart.")}</p>\n ${cells(charts.map((c, i) => `<b>${arrow(i)} · ${word(c.stem)}</b>` + dirs[i].flight.map((x, j) => `<div class="hp-flight" data-hua="${j}" data-palace="${x.at}"><small>${hua(x.k)} · ${pick(huaText[j])}</small><div>${star(x.star)} → ${pal(x.at)}</div></div>`).join("")))}\n ${dirs.map(({ flight: f }, i) => line(arrow(i) + " · " + t("化禄落在" + focus(f[0].at) + "，可先问能提供什么帮助。化忌提示谈清" + focus(f[3].at) + "上的期待。", "Lu suggests offering help with " + focus(f[0].at) + ". Ji points to expectations about " + focus(f[3].at) + "."))).join("")}`;
    const cycles = charts
      .map((c, i) => {
        if (!c.gender)
          return line(who(i) + t(" · 性别留空，跳过大限。", " · Cycle skipped. No gender selected."));
        const j = c.current;
        if (j < 0)
          return line(who(i) + t(" · 当前不在大限范围内。", " · Outside the available cycles."));
        const p = c.palaces[j];
        return `<div class="hp-cycle"><b>${who(i)} · ${pal(j)} · ${p.range.join("–")}${t(" 虚岁", " nominal years")}</b>${mainAt(c, j)}${p.hua.length ? t(" · 本命四化 ", " · Natal ") + hs(p.hua) : ""} · ${focus(j)}</div>`;
      })
      .join("");
    const sync = () => {
      if (charts.some((c) => c.current < 0)) return "";
      const ranges = charts.map((c) => c.palaces[c.current].range.map((a) => a + year - c.age));
      const overlap = [Math.max(...ranges.map((r) => r[0])), Math.min(...ranges.map((r) => r[1]))].join(
        "–",
      );
      const [u, v] = charts.map((c) => c.current);
      const diff = charts.map((c) => palaceTone(c.palaces[c.current]));
      const pace =
        Math.abs(diff[0] - diff[1]) >= 20
          ? t(
              "两宫分差较大，可先约定各自能承担的任务。",
              "Agree on manageable commitments while the cycles differ.",
            )
          : Math.max(...diff) < 60
            ? t("两宫都见阻力，可先减少并行事项。", "Both cycles suggest reducing simultaneous tasks.")
            : t(
                "两宫节奏较接近，可一起试行短期目标。",
                "The cycles look similar. Try a shared short-term goal.",
              );
      return (
        line(t("大限宫分", "Cycle scores") + " · " + diff.join(" / ") + " · " + pace) +
        line(
          t("大限重叠", "Overlap") +
            " · " +
            overlap +
            " · " +
            (u === v
              ? t(
                  "两盘同看" + focus(u) + "，可先定一个共同目标。",
                  "Shared focus on " + focus(u) + ". Set one common goal.",
                )
              : t(
                  "一方侧重" + focus(u) + "，另一方侧重" + focus(v) + "，可分开安排优先事项。",
                  "Compare " + focus(u) + " with " + focus(v) + " and plan priorities separately.",
                )),
        )
      );
    };
    const cycleText =
      header("04", t("紫微大限", "Zi Wei cycles") + " · " + year) +
      cycles +
      sync() +
      (charts.some((c) => c.current >= 0)
        ? "<small>" +
          t(
            "按当前公历年与农历生年推算虚岁。大限另看，不计入八字分数。",
            "Nominal age uses the current year and lunar birth year. Cycles do not affect BaZi scores.",
          ) +
          "</small>"
        : "");
    const body = bzText + zwText + flyText + cycleText;
    const view = document.createElement("div");
    view.className = "hp-view";
    view.innerHTML = `<div class="pair26 center26 hp-charts">${cards}</div>${window.chartArtwork(b.people,score,en)}${graph}<div class="hp-report">${body}</div>\n <small>${t("仅供民俗文化交流与娱乐参考，分数不代表实际相处结果。", "For cultural interest only. Scores do not predict outcomes.")}</small>`;
    b.people.forEach((p, i) => {
      if (p.name) view.querySelectorAll(".hp-charts b")[i].append(" · " + p.name);
    });
    if (!en) window.decoratePair(view,b,z);
    view.querySelectorAll(".hp-charts .box26").forEach((card,i)=>{
      const gender = b.people[i].gender;
      const portrait = document.createElement("img");
      portrait.className = "portrait";
      portrait.alt = "";
      portrait.src = "assets/avatar-" + (gender === "female" || (gender !== "male" && i) ? "female" : "male") + ".webp";
      card.querySelector("b").after(portrait);
    });
    const pdf = document.createElement("button");
    pdf.type = "button";
    pdf.className = "pair-export";
    pdf.textContent = t("导出 PDF","Export PDF");
    pdf.onclick = () => exportActiveResult();
    view.querySelector(".hp-report").after(pdf);
    const copy = view.querySelector(".hp-report").cloneNode(true);
    copy.querySelector(".hp-top").textContent =
      title +
      " · " +
      score +
      "/100 · " +
      ds.map((d, i) => d + " " + z.scores[i] + " (" + weights[i] + "%)").join(" / ");
    copy.querySelectorAll("div,h3,p,summary,b,small,th,td,strong").forEach((x) => x.append("\n"));
    const prompt = [
      t("观澜阁 · 合盘", "BaZi & Zi Wei · Pair reading"),
      t("【盘面数据】", "[Charts]"),
      ...rawLines.map((r, i) => who(i) + " · " + r),
      t("【关键结论】", "[Findings]"),
      t("五行互补评级 ", "Element balance · ") + grade,
      ...scores.map((v, i) => arrow(1 - i) + " " + points(v)),
      t("双向合计 ", "Total ") + points(sum),
      copy.textContent.replace(/\n+/g, "\n"),
      t("【解读请求】", "[Request]"),
      t(
        "仅称第一人、第二人，不推断关系。分清八字与紫微依据，说明两向差异、局限与一项可操作的建议。仅供民俗娱乐参考。",
        "Use only Person 1 and Person 2. Do not infer a relationship. Explain both directions with BaZi and Zi Wei evidence, limitations and one practical suggestion. For cultural interest only.",
      ),
    ].join("\n");
    const poster = () => ({
      title: t("双人合盘", "Pair Charts"),
      date: theme + " · " + t("八字与紫微", "BaZi & Zi Wei"),
      en: en,
      paint: ({ caption: caption, main: main, cols: cols, list: list }) => {
        rawLines.forEach((s, i) => {
          caption(who(i) + " · " + t("年 月 日 时", "Year · Month · Day · Hour"));
          main(s, en ? 20 : 34);
        });
        caption(grade + " · " + points(sum));
        cols(scores.map((v, i) => [arrow(1 - i), points(v)]));
        main(title + " · " + score + "/100", 26);
        cols(z.scores.map((v, i) => [en ? ["Life", "Mirror", "Dual", "Shifts"][i] : ds[i], v]));
        caption(t("互动宫主星落点", "Interaction stars"));
        list(
          dirs.map((d, i) => [
            i + 1 + " → " + (2 - i),
            d.mirror.map((x) => star(x.star) + " → " + pal(x.at)).join(" / "),
          ]),
        );
        caption(t("化禄 / 化忌", "Lu / Ji"));
        cols(
          dirs.map(({ flight: f }, i) => [i + 1 + " → " + (2 - i), pal(f[0].at) + " / " + pal(f[3].at)]),
        );
      },
    });
    return { view: view, prompt: prompt, poster: poster };
  }
  let current;
  function clear(host) {
    for (const row of current?.rows.values() || []) row.cancelReading?.();
    current = null;
    host.replaceChildren();
  }
  function refresh() {
    if (!current) return;
    const { host: host, b: b, z: z, rows: rows, msg: msg } = current,
      en = english();
    if (msg) {
      host.textContent = en
        ? msg.includes("城市")
          ? (msg.startsWith("第一") ? "Person 1" : "Person 2") + " · Select a city from the list."
          : "Unable to read these charts. Check both dates and times."
        : msg;
      return;
    }
    const opened = Array.from(host.querySelectorAll("details"), (d) => d.open);
    const { view: view, prompt: prompt, poster: poster } = render(b, z, en);
    view.querySelectorAll("details").forEach((d, i) => (d.open = !!opened[i]));
    host.replaceChildren(view);
    if (!rows.has(en)) {
      const row = M27.attach("syn26", "合盘", [], [], "", () => prompt);
      MSMPoster.add(row, poster);
      rows.set(en, row);
    } else host.prepend(rows.get(en));
  }
  function show(host, b) {
    clear(host);
    current = { host: host, b: b, z: analyze(b), rows: new Map() };
    refresh();
  }
  function error(host, msg) {
    clear(host);
    current = { host: host, msg: msg, rows: new Map() };
    refresh();
  }
  return { clear: clear, show: show, error: error, refresh: refresh };
})();
