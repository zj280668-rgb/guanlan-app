var MH41 = (() => {
  var de = Object.defineProperty;
  var Bt = Object.getOwnPropertyDescriptor;
  var Ot = Object.getOwnPropertyNames;
  var Ut = Object.prototype.hasOwnProperty;
  var kt = (e, t) => {
      for (var n in t) de(e, n, { get: t[n], enumerable: !0 });
    },
    Wt = (e, t, n, o) => {
      if ((t && typeof t == "object") || typeof t == "function")
        for (let a of Ot(t))
          !Ut.call(e, a) &&
            a !== n &&
            de(e, a, { get: () => t[a], enumerable: !(o = Bt(t, a)) || o.enumerable });
      return e;
    };
  var Lt = (e) => Wt(de({}, "__esModule", { value: !0 }), e);
  var _n = {};
  kt(_n, { analyze: () => Ne, cast: () => se, describe: () => Z });
  var Pe = {
    DIRECTION_TRIGRAM_INDEX: {
      northwest: 1,
      west: 2,
      south: 3,
      east: 4,
      southeast: 5,
      north: 6,
      northeast: 7,
      southwest: 8,
    },
    OBJECT_TRIGRAM_INDEX: {
      heaven: 1,
      lake: 2,
      fire: 3,
      thunder: 4,
      wind: 5,
      water: 6,
      mountain: 7,
      earth: 8,
    },
    characterRules: {
      splitStrokes: "单字按左右分笔取上下卦",
      strokes: "2-3字按各字笔画数分半取上下卦",
      tones:
        "4-10字按传统平、上、去、入声类分别取1、2、3、4数，再分半取上下卦（不等同于普通话一至四声）",
      count: "11-100字按字数分半取上下卦",
    },
    countedMethods: {
      number: {
        input: "number",
        label: "数字起卦法",
        validation: "数字起卦",
        timing: "数字起卦",
        sumForLower: !1,
      },
      sound: {
        input: "soundCount",
        label: "声音起卦法",
        validation: "声音数",
        timing: "声音起卦",
        sumForLower: !0,
      },
    },
  };
  var te = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    A = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
    ne = Array.from({ length: 60 }, (e, t) => `${te[t % 10]}${A[t % 12]}`),
    $t = new Map(ne.map((e, t) => [e, t]));
  var g = {
    SANXING_TYPES: {
      子: "无礼之刑",
      丑: "恃势之刑",
      寅: "无恩之刑",
      卯: "无礼之刑",
      辰: "自刑",
      巳: "无恩之刑",
      午: "自刑",
      未: "恃势之刑",
      申: "无恩之刑",
      酉: "自刑",
      戌: "恃势之刑",
      亥: "自刑",
    },
    NAYIN_MAP: {
      甲子: "海中金",
      乙丑: "海中金",
      丙寅: "炉中火",
      丁卯: "炉中火",
      戊辰: "大林木",
      己巳: "大林木",
      庚午: "路旁土",
      辛未: "路旁土",
      壬申: "剑锋金",
      癸酉: "剑锋金",
      甲戌: "山头火",
      乙亥: "山头火",
      丙子: "涧下水",
      丁丑: "涧下水",
      戊寅: "城头土",
      己卯: "城头土",
      庚辰: "白蜡金",
      辛巳: "白蜡金",
      壬午: "杨柳木",
      癸未: "杨柳木",
      甲申: "泉中水",
      乙酉: "泉中水",
      丙戌: "屋上土",
      丁亥: "屋上土",
      戊子: "霹雳火",
      己丑: "霹雳火",
      庚寅: "松柏木",
      辛卯: "松柏木",
      壬辰: "长流水",
      癸巳: "长流水",
      甲午: "沙中金",
      乙未: "沙中金",
      丙申: "山下火",
      丁酉: "山下火",
      戊戌: "平地木",
      己亥: "平地木",
      庚子: "壁上土",
      辛丑: "壁上土",
      壬寅: "金箔金",
      癸卯: "金箔金",
      甲辰: "覆灯火",
      乙巳: "覆灯火",
      丙午: "天河水",
      丁未: "天河水",
      戊申: "大驿土",
      己酉: "大驿土",
      庚戌: "钗钏金",
      辛亥: "钗钏金",
      壬子: "桑柘木",
      癸丑: "桑柘木",
      甲寅: "大溪水",
      乙卯: "大溪水",
      丙辰: "沙中土",
      丁巳: "沙中土",
      戊午: "天上火",
      己未: "天上火",
      庚申: "石榴木",
      辛酉: "石榴木",
      壬戌: "大海水",
      癸亥: "大海水",
    },
    JIE_TERM_MONTH_INDEX: {
      立春: 0,
      惊蛰: 1,
      清明: 2,
      立夏: 3,
      芒种: 4,
      小暑: 5,
      立秋: 6,
      白露: 7,
      寒露: 8,
      立冬: 9,
      大雪: 10,
      小寒: 11,
    },
    STEM_WUXING: {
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
    },
    BRANCH_WUXING: {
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
    },
    STEM_YINYANG: {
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
    },
    BRANCH_YINYANG: {
      子: "阳",
      丑: "阴",
      寅: "阳",
      卯: "阴",
      辰: "阳",
      巳: "阴",
      午: "阳",
      未: "阴",
      申: "阳",
      酉: "阴",
      戌: "阳",
      亥: "阴",
    },
    XUN_KONG_MAP: {
      甲子: ["戌", "亥"],
      甲戌: ["申", "酉"],
      甲申: ["午", "未"],
      甲午: ["辰", "巳"],
      甲辰: ["寅", "卯"],
      甲寅: ["子", "丑"],
    },
    STEM_CHANGSHENG_START_FIRE: {
      甲: { start: "亥", dir: 1 },
      乙: { start: "午", dir: -1 },
      丙: { start: "寅", dir: 1 },
      丁: { start: "酉", dir: -1 },
      戊: { start: "寅", dir: 1 },
      己: { start: "酉", dir: -1 },
      庚: { start: "巳", dir: 1 },
      辛: { start: "子", dir: -1 },
      壬: { start: "申", dir: 1 },
      癸: { start: "卯", dir: -1 },
    },
    WUXING_CHANGSHENG_START: { 木: "亥", 火: "寅", 土: "寅", 金: "巳", 水: "申" },
    TIAN_GAN_HE: {
      甲: { partner: "己", wuxing: "土" },
      己: { partner: "甲", wuxing: "土" },
      乙: { partner: "庚", wuxing: "金" },
      庚: { partner: "乙", wuxing: "金" },
      丙: { partner: "辛", wuxing: "水" },
      辛: { partner: "丙", wuxing: "水" },
      丁: { partner: "壬", wuxing: "木" },
      壬: { partner: "丁", wuxing: "木" },
      戊: { partner: "癸", wuxing: "火" },
      癸: { partner: "戊", wuxing: "火" },
    },
    TIAN_GAN_CHONG: { 甲: "庚", 庚: "甲", 乙: "辛", 辛: "乙", 丙: "壬", 壬: "丙", 丁: "癸", 癸: "丁" },
    LIUHE_MAP: {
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
    },
    LIUHE_WUXING: {
      子: "土",
      丑: "土",
      寅: "木",
      亥: "木",
      卯: "火",
      戌: "火",
      辰: "金",
      酉: "金",
      巳: "水",
      申: "水",
      午: "土",
      未: "土",
    },
    SANHE_GROUPS: {
      水局: ["申", "子", "辰"],
      木局: ["亥", "卯", "未"],
      火局: ["寅", "午", "戌"],
      金局: ["巳", "酉", "丑"],
    },
    SANHE_WUXING: { 水局: "水", 木局: "木", 火局: "火", 金局: "金" },
    SANHUI_GROUPS: {
      东方木: ["寅", "卯", "辰"],
      南方火: ["巳", "午", "未"],
      西方金: ["申", "酉", "戌"],
      北方水: ["亥", "子", "丑"],
    },
    LIUCHONG_MAP: {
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
    },
    ANHE_MAP: { 寅: "丑", 丑: "寅", 午: "亥", 亥: "午", 卯: "申", 申: "卯" },
    LIUHAI_MAP: {
      子: "未",
      未: "子",
      丑: "午",
      午: "丑",
      寅: "巳",
      巳: "寅",
      卯: "辰",
      辰: "卯",
      申: "亥",
      亥: "申",
      酉: "戌",
      戌: "酉",
    },
    LIUPO_MAP: {
      子: "酉",
      酉: "子",
      丑: "辰",
      辰: "丑",
      寅: "亥",
      亥: "寅",
      卯: "午",
      午: "卯",
      巳: "申",
      申: "巳",
      未: "戌",
      戌: "未",
    },
    SANXING_MAP: {
      子: "卯",
      卯: "子",
      寅: "巳",
      巳: "申",
      申: "寅",
      丑: "戌",
      戌: "未",
      未: "丑",
      辰: "辰",
      午: "午",
      酉: "酉",
      亥: "亥",
    },
    BRANCH_SANXING: {
      子: ["卯"],
      卯: ["子"],
      寅: ["巳", "申"],
      巳: ["申", "寅"],
      申: ["寅", "巳"],
      丑: ["戌", "未"],
      戌: ["未", "丑"],
      未: ["丑", "戌"],
      辰: ["辰"],
      午: ["午"],
      酉: ["酉"],
      亥: ["亥"],
    },
    BRANCH_HIDDEN_STEMS: {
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
    },
    SHENG_MAP: { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" },
    KE_MAP: { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" },
    STEM_CHANGSHENG_START_WATER: { 戊: { start: "申", dir: 1 }, 己: { start: "卯", dir: -1 } },
  };
  var X = ["木", "火", "土", "金", "水"],
    P = new Set(X);
  var j = g.STEM_WUXING,
    v = g.BRANCH_WUXING,
    Ye = g.STEM_YINYANG,
    $e = g.BRANCH_YINYANG,
    ge = g.NAYIN_MAP,
    De = g.XUN_KONG_MAP;
  var Xe = g.STEM_CHANGSHENG_START_FIRE,
    Xt = { ...Xe, ...g.STEM_CHANGSHENG_START_WATER },
    je = g.WUXING_CHANGSHENG_START,
    Fe = g.TIAN_GAN_HE,
    Ve = g.TIAN_GAN_CHONG,
    Ze = g.LIUHE_MAP,
    jt = g.LIUHE_WUXING,
    he = g.SANHE_GROUPS,
    Ke = g.SANHE_WUXING,
    qe = g.SANHUI_GROUPS,
    Je = g.LIUCHONG_MAP,
    ze = g.ANHE_MAP,
    Qe = g.LIUHAI_MAP,
    et = g.LIUPO_MAP,
    Ft = g.SANXING_MAP,
    tt = g.BRANCH_SANXING,
    Vt = g.SANXING_TYPES,
    ye = g.BRANCH_HIDDEN_STEMS,
    B = g.SHENG_MAP,
    re = g.KE_MAP;
  function nt(e) {
    return Object.fromEntries(X.map((t) => [t, X.find((n) => e[n] === t)]));
  }
  var Zt = nt(B),
    Kt = nt(re),
    qt = g.JIE_TERM_MONTH_INDEX;
  function Y(e, t = "地支") {
    if (!e || !Object.hasOwn(v, e)) throw new Error(`${t}无效：${e ?? ""}`);
    return e;
  }
  var Pn = Object.entries(he);
  function O(e, t) {
    if (!(!Object.hasOwn(B, e) || !Object.hasOwn(B, t)))
      return e === t ? "比和" : B[e] === t ? "生" : B[t] === e ? "被生" : re[e] === t ? "克" : "被克";
  }
  function ot(e, t) {
    let n = O(e, t);
    if (!n) throw new Error(`无法确定月令五行状态：${e}/${t}`);
    return n === "比和" ? "旺" : n === "生" ? "相" : n === "被生" ? "休" : n === "被克" ? "囚" : "死";
  }
  function F(e, t) {
    return ot(v[Y(t)], e);
  }
  function it(e) {
    return v[Y(e)];
  }
  function at(e, t) {
    let n = new Map();
    for (let o of e) n.set(t(o), o);
    return n;
  }
  function st(e, t) {
    let n = e;
    for (let o of t.split(".")) {
      if (n == null || typeof n != "object") return;
      n = n[o];
    }
    return n;
  }
  function lt(e, t) {
    return ((e % t) + t) % t;
  }
  function on(e, t) {
    return lt(typeof e == "bigint" ? Number(e % BigInt(t)) : e, t);
  }
  function U(e, t) {
    let n = on(e, t);
    return n === 0 ? t : n;
  }
  var ut = (e) => new RangeError(e),
    an = ({ year: e, month: t, day: n, leap: o }) => [e, t, n, o],
    fe = new Map(A.map((e, t) => [e, t + 1]));
  function pt(e, t, n, o) {
    let a = { upperTrigramIndex: e, lowerTrigramIndex: t, movingYaoIndex: n };
    return { ...a, calculation: { ...o, ...a } };
  }
  function ct(e, t, n, o) {
    if (!Number.isInteger(e) || e < n || e > o) throw ut(`${t}必须是 ${n}-${o} 之间的整数。`, "meihua");
  }
  function sn(e, t) {
    if (!Number.isSafeInteger(e) || (e ?? 0) <= 0) throw ut(`${t}必须提供安全范围内的正整数`, "meihua");
    return e;
  }
  function mt(e, t) {
    let [n, o, a, p] = an(t);
    (ct(o, "农历月份", 1, 12), ct(a, "农历日期", 1, 30));
    let h = e.hour.substring(1, 2),
      s = fe.get(h);
    if (!s) throw new Error(`梅花易数无法识别时支 "${e.hour}"。`);
    let i = fe.get(n);
    if (!i) throw new Error(`梅花易数无法识别农历年支 "${n}"。`);
    let l = i + o + a,
      f = l + s;
    return pt(U(l, 8), U(f, 8), U(f, 6), {
      method: "年月日时起卦法",
      methodKey: "time",
      yearZhi: n,
      yearZhiIndex: i,
      month: o,
      day: a,
      isLeapMonth: p,
      timeZhi: h,
      timeZhiIndex: s,
    });
  }
  var ln = Pe.countedMethods;
  function cn(e, t, n) {
    let o = ln[e];
    sn(t, o.validation);
    let a = fe.get(n);
    if (!a) throw new Error(`${o.timing}无法识别起卦时辰`);
    let p = t <= Number.MAX_SAFE_INTEGER - a ? t + a : BigInt(t) + BigInt(a);
    return pt(U(t, 8), U(o.sumForLower ? p : a, 8), U(p, 6), {
      method: o.label,
      methodKey: e,
      [o.input]: t,
      timeZhi: n,
      timeZhiIndex: a,
      ...(typeof p == "bigint" ? { totalWithTimeExact: p.toString() } : { totalWithTime: p }),
    });
  }
  function dt(e, t) {
    return cn("number", e, t);
  }
  var be = {
    seasonalTerms: [
      ["春", "立春 雨水 惊蛰 春分 清明 谷雨"],
      ["夏", "立夏 小满 芒种 夏至 小暑 大暑"],
      ["秋", "立秋 处暑 白露 秋分 寒露 霜降"],
      ["冬", "立冬 小雪 大雪 冬至 小寒 大寒"],
    ],
    MOVING_YAO_NAMES: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"],
    MEIHUA_INPUT_FIELDS: [
      "number",
      "soundCount",
      "characterText",
      "characterCount",
      "characterTones",
      "characterStrokeCounts",
      "characterLeftStrokes",
      "characterRightStrokes",
      "direction",
      "objectType",
    ],
    tiYongLabels: {
      equal: "比和",
      generates: "用生体",
      "generated-by": "体生用",
      controls: "用克体",
      "controlled-by": "体克用",
      mixed: "杂",
    },
    methodInputs: {
      time: [],
      number: ["number"],
      sound: ["soundCount"],
      direction: ["direction", "objectType"],
      random: [],
      character: [
        "characterText",
        "characterCount",
        "characterTones",
        "characterStrokeCounts",
        "characterLeftStrokes",
        "characterRightStrokes",
      ],
    },
    seasonContext: "体卦月令{tiSeason}、用卦月令{yongSeason}",
    mutualControl: {
      template: "主卦用克体，{seasonContext}；{comparison}",
      notes: [
        "体用皆休囚死，克制与抗衡均偏弱",
        "用旺体衰，克体阻力较重",
        "体旺用衰，体卦足以抗克，克体阻力较轻",
        "体用皆旺，克抗相持",
      ],
    },
    seasonNotes: {
      体克用: {
        template: "主卦体克用，{seasonContext}；体卦{note}",
        focus: "ti",
        strong: "旺相，制用条件较强",
        weak: "休囚死，制用条件较弱",
      },
      用生体: {
        template: "主卦用生体，{seasonContext}；用卦{note}",
        focus: "yong",
        strong: "旺相，生体条件较强",
        weak: "休囚死，生体条件较弱",
      },
      体生用: {
        template: "主卦体生用，{seasonContext}；体卦{note}",
        focus: "ti",
        strong: "旺相，虽有泄气尚可承泄",
        weak: "休囚死，再逢泄气消耗偏重",
      },
      比和: {
        template: "体用同五行，比和相应；{seasonContext}{note}",
        focus: "ti",
        strong: "，气势充实",
        weak: "，气势偏弱",
      },
      default: { template: "主卦体用关系未定，{seasonContext}", focus: "ti", strong: "", weak: "" },
    },
  };
  function pn(e, t) {
    return e.replace(/\{([\w.]+)\}/g, (n, o) => String(t(o)));
  }
  var oe = (e, t) => pn(e, (n) => st(t, n));
  function V(e, t) {
    return e.tone === "support" || (e.tone === "control" && t);
  }
  var mn = {
    比和: "equal",
    生: "generates",
    被生: "generated-by",
    克: "controls",
    被克: "controlled-by",
  };
  function yt(e, t) {
    let n = O(e, t);
    return n ? mn[n] : "mixed";
  }
  var ie = be.tiYongLabels;
  function gt(e, t) {
    if (!P.has(e) || !P.has(t))
      throw new Error(`梅花易数体用五行无效：用${e || "空"}、体${t || "空"}。`);
    let n = yt(e, t);
    if (n === "mixed") throw new Error("无法判定梅花体用关系。");
    return n;
  }
  function dn(e, t, n) {
    if (e === "杂") throw new Error(`无法判断用卦${t}与体卦${n}的五行关系。`);
    return e === "比和" ? "体用比和" : e;
  }
  function ht(e, t, n) {
    if (!P.has(t) || !P.has(n))
      throw new Error(`梅花易数${e}五行无效：${e}${t || "空"}、原体${n || "空"}。`);
    let o = yt(t, n);
    if (o === "mixed") throw new Error(`梅花易数无法判断${e}${t}与原体${n}的关系。`);
    let a = {
      equal: `${e}与原体比和`,
      generates: `${e}生原体`,
      "generated-by": `原体生${e}`,
      controls: `${e}克原体`,
      "controlled-by": `原体克${e}`,
    };
    return { direction: o, label: a[o] };
  }
  function ft(e, t, n) {
    let o = t === "旺" || t === "相",
      a = n === "旺" || n === "相",
      { seasonContext: p, mutualControl: h, seasonNotes: s } = be,
      i = oe(p, { tiSeason: t, yongSeason: n });
    if (e === "用克体")
      return oe(h.template, { seasonContext: i, comparison: h.notes[Number(o) * 2 + Number(a)] });
    let l = Object.hasOwn(s, e) ? s[e] : s.default,
      f = l.focus === "yong" ? a : o;
    return oe(l.template, { seasonContext: i, note: f ? l.strong : l.weak });
  }
  var ae = {
    equal: { label: "比和", tone: "support" },
    generates: { label: "生体", tone: "support" },
    "controlled-by": { label: "体克", tone: "control" },
    controls: { label: "克体", tone: "drain" },
    "generated-by": { label: "体生泄气", tone: "drain" },
  };
  function bt(e, t, n) {
    let {
        tiElement: o,
        originalYongElement: a,
        interTiElement: p,
        interYongElement: h,
        changedYongElement: s,
        changedTiElement: i,
      } = e,
      l = gt(a, o),
      f = ht("体互", p, o),
      r = ht("用互", h, o),
      c = gt(s, i),
      m = ae[l],
      d = ae[c],
      y = ae[f.direction],
      b = ae[r.direction],
      E = [m, y, b, d],
      S = E.filter((W) => W.tone === "support").length,
      T = E.filter((W) => W.tone === "drain").length,
      q = E.length - S - T,
      C = t === "旺" || t === "相",
      ue = F(s, n),
      w = V(m, C),
      J = y.tone === "drain" || b.tone === "drain",
      D = !V(y, C) || !V(b, C),
      R = V(d, C && S >= T),
      z = {
        trend:
          w && !D && R
            ? "全程顺势"
            : d.tone === "control" && !R
              ? w
                ? "先顺后耗"
                : "先阻后耗"
              : w && !R
                ? "先顺后阻"
                : !w && R
                  ? "先阻后通"
                  : !w && D
                    ? "全程受制"
                    : "波动拉锯",
        summary: `主卦用/体：${ie[l]}；互卦：${f.label}、${r.label}；变卦用/体：${ie[c]}`,
        balance: {
          startRel: m,
          interTiRel: y,
          interYongRel: b,
          endRel: d,
          supportCount: S,
          drainCount: T,
          controlCount: q,
          tiStrong: C,
          changedYongSeason: ue,
          startOk: w,
          midHasDrain: J,
          midStrained: D,
          endEffectiveOk: R,
        },
      };
    return {
      tiYongRaw: ie[l],
      inter1Relation: f.label,
      inter2Relation: r.label,
      changedRelation: dn(ie[c], s, i),
      timelineTrend: z,
    };
  }
  var St = [
    {
      id: 1,
      name: "乾为天",
      symbol: "☰☰",
      binarySymbol: "111111",
      upper: "乾",
      lower: "乾",
      description: "元亨。利贞",
      yaoCi: [
        "潜龙勿用",
        "见龙在田，利见大人",
        "君子终日乾乾，夕惕若；厉，无咎",
        "或跃在渊，无咎",
        "飞龙在天，利见大人",
        "亢龙，有悔",
      ],
    },
    {
      id: 44,
      name: "天风姤",
      symbol: "☰☴",
      binarySymbol: "111011",
      upper: "乾",
      lower: "巽",
      description: "女壮，勿用取女",
      yaoCi: [
        "系于金柅，贞吉，有攸往，见凶，羸豕孚踟躅",
        "包有鱼，无咎，不利宾",
        "臀无肤，其行次且，厉，无大咎",
        "包无鱼，起凶",
        "以杞包瓜，含章，有陨自天",
        "姤其角，吝，无咎",
      ],
    },
    {
      id: 33,
      name: "天山遁",
      symbol: "☰☶",
      binarySymbol: "111001",
      upper: "乾",
      lower: "艮",
      description: "亨。小利贞",
      yaoCi: [
        "遁尾，厉，勿用有攸往",
        "执之用黄牛之革，莫之胜说",
        "系遁，有疾厉，畜臣妾吉",
        "好遁君子吉，小人否",
        "嘉遁，贞吉",
        "肥遁，无不利",
      ],
    },
    {
      id: 12,
      name: "天地否",
      symbol: "☰☷",
      binarySymbol: "111000",
      upper: "乾",
      lower: "坤",
      description: "否之匪人，不利君子贞，大往小来",
      yaoCi: [
        "拔茅茹以其汇，贞吉。亨",
        "包承，小人吉，大人否。亨",
        "包羞",
        "有命，无咎，畴离祉",
        "休否，大人吉。其亡其亡，系于苞桑",
        "倾否，先否后喜",
      ],
    },
    {
      id: 20,
      name: "风地观",
      symbol: "☴☷",
      binarySymbol: "011000",
      upper: "巽",
      lower: "坤",
      description: "盥而不荐，有孚颙若",
      yaoCi: [
        "童观，小人无咎，君子吝",
        "窥观，利女贞",
        "观我生，进退",
        "观国之光，利用宾于王",
        "观我生，君子无咎",
        "观其生，君子无咎",
      ],
    },
    {
      id: 23,
      name: "山地剥",
      symbol: "☶☷",
      binarySymbol: "001000",
      upper: "艮",
      lower: "坤",
      description: "不利。有攸往",
      yaoCi: [
        "剥床以足，蔑贞凶",
        "剥床以辨，蔑贞凶",
        "剥之，无咎",
        "剥床以肤，凶",
        "贯鱼，以宫人宠，无不利",
        "硕果不食，君子得舆，小人剥庐",
      ],
    },
    {
      id: 35,
      name: "火地晋",
      symbol: "☲☷",
      binarySymbol: "101000",
      upper: "离",
      lower: "坤",
      description: "康侯用锡马蕃庶，昼日三接",
      yaoCi: [
        "晋如，摧如，贞吉。罔孚，裕无咎",
        "晋如，愁如，贞吉。受兹介福，于其王母",
        "众允，悔亡",
        "晋如鼫鼠，贞厉",
        "悔亡，失得勿恤，往吉无不利",
        "晋其角，维用伐邑，厉吉无咎，贞吝",
      ],
    },
    {
      id: 14,
      name: "火天大有",
      symbol: "☲☰",
      binarySymbol: "101111",
      upper: "离",
      lower: "乾",
      description: "元亨",
      yaoCi: [
        "无交害，匪咎，艰则无咎",
        "大车以载，有攸往，无咎",
        "公用亨于天子，小人弗克",
        "匪其彭，无咎",
        "厥孚交如，威如；吉",
        "自天佑之，吉无不利",
      ],
    },
    {
      id: 29,
      name: "坎为水",
      symbol: "☵☵",
      binarySymbol: "010010",
      upper: "坎",
      lower: "坎",
      description: "习坎：有孚，维心亨。行有尚",
      yaoCi: [
        "习坎，入于坎窞，凶",
        "坎有险，求小得",
        "来之坎坎，险且枕，入于坎窞，勿用",
        "樽酒簋贰，用缶，纳约自牖，终无咎",
        "坎不盈，祗既平，无咎",
        "系用徽𬙊，寘于丛棘，三岁不得，凶",
      ],
    },
    {
      id: 60,
      name: "水泽节",
      symbol: "☵☱",
      binarySymbol: "010110",
      upper: "坎",
      lower: "兑",
      description: "亨。苦节不可贞",
      yaoCi: [
        "不出户庭，无咎",
        "不出门庭，凶",
        "不节若，则嗟若，无咎",
        "安节，亨",
        "甘节，吉；往有尚",
        "苦节，贞凶，悔亡",
      ],
    },
    {
      id: 3,
      name: "水雷屯",
      symbol: "☵☳",
      binarySymbol: "010100",
      upper: "坎",
      lower: "震",
      description: "元亨，利贞。勿用有攸往，利建侯",
      yaoCi: [
        "磐桓，利居贞，利建侯",
        "屯如邅如，乘马班如，匪寇婚媾，女子贞不字，十年乃字",
        "即鹿无虞，惟入于林中，君子几不如舍，往吝",
        "乘马班如，求婚媾，往，吉无不利",
        "屯其膏；小贞吉，大贞凶",
        "乘马班如，泣血涟如",
      ],
    },
    {
      id: 63,
      name: "水火既济",
      symbol: "☵☲",
      binarySymbol: "010101",
      upper: "坎",
      lower: "离",
      description: "亨小。利贞。初吉终乱",
      yaoCi: [
        "曳其轮，濡其尾，无咎",
        "妇丧其茀，勿逐，七日得",
        "高宗伐鬼方，三年克之，小人勿用",
        "𦈡有衣袽，终日戒",
        "东邻杀牛，不如西邻之禴祭，实受其福",
        "濡其首，厉",
      ],
    },
    {
      id: 49,
      name: "泽火革",
      symbol: "☱☲",
      binarySymbol: "110101",
      upper: "兑",
      lower: "离",
      description: "巳日乃孚，元亨。利贞。悔亡",
      yaoCi: [
        "巩用黄牛之革",
        "巳日乃革之，征吉，无咎",
        "征凶，贞厉，革言三就，有孚",
        "悔亡，有孚改命，吉",
        "大人虎变，未占有孚",
        "君子豹变，小人革面，征凶，居贞吉",
      ],
    },
    {
      id: 55,
      name: "雷火丰",
      symbol: "☳☲",
      binarySymbol: "100101",
      upper: "震",
      lower: "离",
      description: "亨。王假之，勿忧，宜日中",
      yaoCi: [
        "遇其配主，虽旬无咎，往有尚",
        "丰其蔀，日中见斗，往得疑疾，有孚发若，吉",
        "丰其沛，日中见沫，折其右肱，无咎",
        "丰其蔀，日中见斗，遇其夷主，吉",
        "来章，有庆誉，吉",
        "丰其屋，蔀其家，窥其户，阒其无人，三岁不觌，凶",
      ],
    },
    {
      id: 36,
      name: "地火明夷",
      symbol: "☷☲",
      binarySymbol: "000101",
      upper: "坤",
      lower: "离",
      description: "利艰贞",
      yaoCi: [
        "明夷于飞，垂其翼。君子于行，三日不食，有攸往，主人有言",
        "明夷，夷于左股，用拯马壮，吉",
        "明夷于南狩，得其大首，不可疾贞",
        "入于左腹，获明夷之心，于出门庭",
        "箕子之明夷，利贞",
        "不明晦，初登于天，后入于地",
      ],
    },
    {
      id: 7,
      name: "地水师",
      symbol: "☷☵",
      binarySymbol: "000010",
      upper: "坤",
      lower: "坎",
      description: "贞丈人吉，无咎",
      yaoCi: [
        "师出以律，否臧，凶",
        "在师中吉，无咎；王三锡命",
        "师或舆尸，凶",
        "师左次，无咎",
        "田有禽，利执言，无咎。长子帅师，弟子舆尸，贞凶",
        "大君有命，开国承家，小人勿用",
      ],
    },
    {
      id: 52,
      name: "艮为山",
      symbol: "☶☶",
      binarySymbol: "001001",
      upper: "艮",
      lower: "艮",
      description: "艮其背，不获其身，行其庭，不见其人，无咎",
      yaoCi: [
        "艮其趾，无咎，利永贞",
        "艮其腓，不拯其随，其心不快",
        "艮其限，列其夤，厉熏心",
        "艮其身，无咎",
        "艮其辅，言有序，悔亡",
        "敦艮，吉",
      ],
    },
    {
      id: 22,
      name: "山火贲",
      symbol: "☶☲",
      binarySymbol: "001101",
      upper: "艮",
      lower: "离",
      description: "亨。小利有攸往",
      yaoCi: [
        "贲其趾，舍车而徒",
        "贲其须",
        "贲如濡如，永贞吉",
        "贲如皤如，白马翰如，匪寇婚媾",
        "贲于丘园，束帛戋戋，吝，终吉",
        "白贲，无咎",
      ],
    },
    {
      id: 26,
      name: "山天大畜",
      symbol: "☶☰",
      binarySymbol: "001111",
      upper: "艮",
      lower: "乾",
      description: "利贞，不家食吉，利涉大川",
      yaoCi: [
        "有厉利已",
        "舆说輹",
        "良马逐，利艰贞。曰闲舆卫，利有攸往",
        "童牛之牿，元吉",
        "豮豕之牙，吉",
        "何天之衢，亨",
      ],
    },
    {
      id: 41,
      name: "山泽损",
      symbol: "☶☱",
      binarySymbol: "001110",
      upper: "艮",
      lower: "兑",
      description: "有孚，元吉。无咎，可贞，利有攸往。曷之用？二簋可用享",
      yaoCi: [
        "已事遄往，无咎，酌损之",
        "利贞，征凶，弗损益之",
        "三人行，则损一人；一人行，则得其友",
        "损其疾，使遄有喜，无咎",
        "或益之，十朋之龟弗克违，元吉",
        "弗损益之，无咎，贞吉，利有攸往，得臣无家",
      ],
    },
    {
      id: 38,
      name: "火泽睽",
      symbol: "☲☱",
      binarySymbol: "101110",
      upper: "离",
      lower: "兑",
      description: "小事吉",
      yaoCi: [
        "悔亡，丧马勿逐，自复；见恶人无咎",
        "遇主于巷，无咎",
        "见舆曳，其牛掣，其人天且劓，无初有终",
        "睽孤，遇元夫，交孚，厉无咎",
        "悔亡，厥宗噬肤，往何咎",
        "睽孤，见豕负涂，载鬼一车，先张之弧，后说之弧，匪寇婚媾，往遇雨则吉",
      ],
    },
    {
      id: 10,
      name: "天泽履",
      symbol: "☰☱",
      binarySymbol: "111110",
      upper: "乾",
      lower: "兑",
      description: "履虎尾，不咥人，亨",
      yaoCi: [
        "素履，往无咎",
        "履道坦坦，幽人贞吉",
        "眇能视，跛能履，履虎尾，咥人，凶。武人为于大君",
        "履虎尾，愬愬终吉",
        "夬履，贞厉",
        "视履考祥，其旋元吉",
      ],
    },
    {
      id: 61,
      name: "风泽中孚",
      symbol: "☴☱",
      binarySymbol: "011110",
      upper: "巽",
      lower: "兑",
      description: "豚鱼吉，利涉大川，利贞",
      yaoCi: [
        "虞吉，有他不燕",
        "鸣鹤在阴，其子和之，我有好爵，吾与尔靡之",
        "得敌，或鼓或罢，或泣或歌",
        "月几望，马匹亡，无咎",
        "有孚挛如，无咎",
        "翰音登于天，贞凶",
      ],
    },
    {
      id: 53,
      name: "风山渐",
      symbol: "☴☶",
      binarySymbol: "011001",
      upper: "巽",
      lower: "艮",
      description: "女归吉，利贞",
      yaoCi: [
        "鸿渐于干，小子厉，有言，无咎",
        "鸿渐于磐，饮食衎衎，吉",
        "鸿渐于陆，夫征不复，妇孕不育，凶；利御寇",
        "鸿渐于木，或得其桷，无咎",
        "鸿渐于陵，妇三岁不孕，终莫之胜，吉",
        "鸿渐于陆，其羽可用为仪，吉",
      ],
    },
    {
      id: 51,
      name: "震为雷",
      symbol: "☳☳",
      binarySymbol: "100100",
      upper: "震",
      lower: "震",
      description: "亨。震来虩虩，笑言哑哑。震惊百里，不丧匕鬯",
      yaoCi: [
        "震来虩虩，后笑言哑哑，吉",
        "震来厉，亿丧贝，跻于九陵，勿逐，七日得",
        "震苏苏，震行无眚",
        "震遂泥",
        "震往来厉，亿无丧，有事",
        "震索索，视矍矍，征凶。震不于其躬，于其邻，无咎。婚媾有言",
      ],
    },
    {
      id: 16,
      name: "雷地豫",
      symbol: "☳☷",
      binarySymbol: "100000",
      upper: "震",
      lower: "坤",
      description: "利建侯行师",
      yaoCi: [
        "鸣豫，凶",
        "介于石，不终日，贞吉",
        "盱豫，悔。迟有悔",
        "由豫，大有得。勿疑。朋盍簪",
        "贞疾，恒不死",
        "冥豫，成有渝，无咎",
      ],
    },
    {
      id: 40,
      name: "雷水解",
      symbol: "☳☵",
      binarySymbol: "100010",
      upper: "震",
      lower: "坎",
      description: "利西南，无所往，其来复吉。有攸往，夙吉",
      yaoCi: [
        "无咎",
        "田获三狐，得黄矢，贞吉",
        "负且乘，致寇至，贞吝",
        "解而拇，朋至斯孚",
        "君子维有解，吉；有孚于小人",
        "公用射隼，于高墉之上，获之，无不利",
      ],
    },
    {
      id: 32,
      name: "雷风恒",
      symbol: "☳☴",
      binarySymbol: "100011",
      upper: "震",
      lower: "巽",
      description: "亨，无咎。利贞，利有攸往",
      yaoCi: [
        "浚恒，贞凶，无攸利",
        "悔亡",
        "不恒其德，或承之羞，贞吝",
        "田无禽",
        "恒其德，贞，妇人吉，夫子凶",
        "振恒，凶",
      ],
    },
    {
      id: 46,
      name: "地风升",
      symbol: "☷☴",
      binarySymbol: "000011",
      upper: "坤",
      lower: "巽",
      description: "元亨，用见大人，勿恤，南征吉",
      yaoCi: [
        "允升，大吉",
        "孚乃利用禴，无咎",
        "升虚邑",
        "王用亨于岐山，吉无咎",
        "贞吉，升阶",
        "冥升，利于不息之贞",
      ],
    },
    {
      id: 48,
      name: "水风井",
      symbol: "☵☴",
      binarySymbol: "010011",
      upper: "坎",
      lower: "巽",
      description: "改邑不改井，无丧无得，往来井井。汔至亦未繘井。羸其瓶，凶",
      yaoCi: [
        "井泥不食，旧井无禽",
        "井谷射鲋，瓮敝漏",
        "井渫不食，为我心恻，可用汲，王明，并受其福",
        "井甃，无咎",
        "井冽，寒泉食",
        "井收勿幕，有孚元吉",
      ],
    },
    {
      id: 28,
      name: "泽风大过",
      symbol: "☱☴",
      binarySymbol: "110011",
      upper: "兑",
      lower: "巽",
      description: "栋桡，利有攸往，亨",
      yaoCi: [
        "藉用白茅，无咎",
        "枯杨生稊，老夫得其女妻，无不利",
        "栋桡，凶",
        "栋隆，吉。有它吝",
        "枯杨生华，老妇得其士夫，无咎无誉",
        "过涉灭顶，凶，无咎",
      ],
    },
    {
      id: 17,
      name: "泽雷随",
      symbol: "☱☳",
      binarySymbol: "110100",
      upper: "兑",
      lower: "震",
      description: "元亨。利贞。无咎",
      yaoCi: [
        "官有渝，贞吉。出门交有功",
        "系小子，失丈夫",
        "系丈夫，失小子。随，有求得利，居贞",
        "随有获，贞凶。有孚在道，以明，何咎",
        "孚于嘉，吉",
        "拘系之，乃从维之。王用亨于西山",
      ],
    },
    {
      id: 57,
      name: "巽为风",
      symbol: "☴☴",
      binarySymbol: "011011",
      upper: "巽",
      lower: "巽",
      description: "小亨。利有攸往。利见大人",
      yaoCi: [
        "进退，利武人之贞",
        "巽在床下，用史巫纷若，吉无咎",
        "频巽，吝",
        "悔亡，田获三品",
        "贞吉悔亡，无不利。无初有终，先庚三日，后庚三日，吉",
        "巽在床下，丧其资斧，贞凶",
      ],
    },
    {
      id: 9,
      name: "风天小畜",
      symbol: "☴☰",
      binarySymbol: "011111",
      upper: "巽",
      lower: "乾",
      description: "亨。密云不雨，自我西郊",
      yaoCi: [
        "复自道，何其咎，吉",
        "牵复，吉",
        "舆说辐，夫妻反目",
        "有孚，血去惕出，无咎",
        "有孚挛如，富以其邻",
        "既雨既处，尚德载，妇贞厉，月几望，君子征凶",
      ],
    },
    {
      id: 37,
      name: "风火家人",
      symbol: "☴☲",
      binarySymbol: "011101",
      upper: "巽",
      lower: "离",
      description: "利女贞",
      yaoCi: [
        "闲有家，悔亡",
        "无攸遂，在中馈，贞吉",
        "家人嗃嗃，悔厉吉；妇子嘻嘻，终吝",
        "富家，大吉",
        "王假有家，勿恤。吉",
        "有孚威如，终吉",
      ],
    },
    {
      id: 42,
      name: "风雷益",
      symbol: "☴☳",
      binarySymbol: "011100",
      upper: "巽",
      lower: "震",
      description: "利有攸往。利涉大川",
      yaoCi: [
        "利用为大作，元吉，无咎",
        "或益之，十朋之龟弗克违，永贞吉。王用享于帝，吉",
        "益之用凶事，无咎。有孚中行，告公用圭",
        "中行，告公从。利用为依迁国",
        "有孚惠心，勿问元吉。有孚惠我德",
        "莫益之，或击之，立心勿恒，凶",
      ],
    },
    {
      id: 25,
      name: "天雷无妄",
      symbol: "☰☳",
      binarySymbol: "111100",
      upper: "乾",
      lower: "震",
      description: "元亨。利贞。其匪正有眚，不利有攸往",
      yaoCi: [
        "无妄，往吉",
        "不耕获，不菑畬，则利有攸往",
        "无妄之灾，或系之牛，行人之得，邑人之灾",
        "可贞，无咎",
        "无妄之疾，勿药有喜",
        "无妄，行有眚，无攸利",
      ],
    },
    {
      id: 21,
      name: "火雷噬嗑",
      symbol: "☲☳",
      binarySymbol: "101100",
      upper: "离",
      lower: "震",
      description: "亨。利用狱",
      yaoCi: [
        "屦校灭趾，无咎",
        "噬肤灭鼻，无咎",
        "噬腊肉，遇毒；小吝，无咎",
        "噬干胏，得金矢，利艰贞，吉",
        "噬干肉，得黄金，贞厉，无咎",
        "何校灭耳，凶",
      ],
    },
    {
      id: 27,
      name: "山雷颐",
      symbol: "☶☳",
      binarySymbol: "001100",
      upper: "艮",
      lower: "震",
      description: "贞吉。观颐，自求口实",
      yaoCi: [
        "舍尔灵龟，观我朵颐，凶",
        "颠颐，拂经，于丘颐，征凶",
        "拂颐，贞凶，十年勿用，无攸利",
        "颠颐吉，虎视眈眈，其欲逐逐，无咎",
        "拂经，居贞吉，不可涉大川",
        "由颐，厉吉，利涉大川",
      ],
    },
    {
      id: 18,
      name: "山风蛊",
      symbol: "☶☴",
      binarySymbol: "001011",
      upper: "艮",
      lower: "巽",
      description: "元亨。利涉大川。先甲三日，后甲三日",
      yaoCi: [
        "干父之蛊，有子考，无咎，厉终吉",
        "干母之蛊，不可贞",
        "干父之蛊，小有悔，无大咎",
        "裕父之蛊，往见吝",
        "干父之蛊，用誉",
        "不事王侯，高尚其事",
      ],
    },
    {
      id: 30,
      name: "离为火",
      symbol: "☲☲",
      binarySymbol: "101101",
      upper: "离",
      lower: "离",
      description: "利贞。亨。畜牝牛，吉",
      yaoCi: [
        "履错然，敬之无咎",
        "黄离，元吉",
        "日昃之离，不鼓缶而歌，则大耋之嗟，凶",
        "突如其来如，焚如，死如，弃如",
        "出涕沱若，戚嗟若，吉",
        "王用出征，有嘉折首，获匪其丑，无咎",
      ],
    },
    {
      id: 56,
      name: "火山旅",
      symbol: "☲☶",
      binarySymbol: "101001",
      upper: "离",
      lower: "艮",
      description: "小亨，旅贞吉",
      yaoCi: [
        "旅琐琐，斯其所取灾",
        "旅即次，怀其资，得童仆贞",
        "旅焚其次，丧其童仆，贞厉",
        "旅于处，得其资斧，我心不快",
        "射雉一矢亡，终以誉命",
        "鸟焚其巢，旅人先笑后号咷。丧牛于易，凶",
      ],
    },
    {
      id: 50,
      name: "火风鼎",
      symbol: "☲☴",
      binarySymbol: "101011",
      upper: "离",
      lower: "巽",
      description: "元吉，亨",
      yaoCi: [
        "鼎颠趾，利出否，得妾以其子，无咎",
        "鼎有实，我仇有疾，不我能即，吉",
        "鼎耳革，其行塞，雉膏不食，方雨亏悔，终吉",
        "鼎折足，覆公𫗧，其形渥，凶",
        "鼎黄耳金铉，利贞",
        "鼎玉铉，大吉，无不利",
      ],
    },
    {
      id: 64,
      name: "火水未济",
      symbol: "☲☵",
      binarySymbol: "101010",
      upper: "离",
      lower: "坎",
      description: "亨。小狐汔济，濡其尾，无攸利",
      yaoCi: [
        "濡其尾，吝",
        "曳其轮，贞吉",
        "未济，征凶，利涉大川",
        "贞吉，悔亡，震用伐鬼方，三年有赏于大国",
        "贞吉，无悔，君子之光，有孚，吉",
        "有孚于饮酒，无咎，濡其首，有孚失是",
      ],
    },
    {
      id: 4,
      name: "山水蒙",
      symbol: "☶☵",
      binarySymbol: "001010",
      upper: "艮",
      lower: "坎",
      description: "亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞",
      yaoCi: [
        "发蒙，利用刑人，用说桎梏，以往吝",
        "包蒙吉，纳妇吉，子克家",
        "勿用取女，见金夫，不有躬，无攸利",
        "困蒙，吝",
        "童蒙，吉",
        "击蒙，不利为寇，利御寇",
      ],
    },
    {
      id: 59,
      name: "风水涣",
      symbol: "☴☵",
      binarySymbol: "011010",
      upper: "巽",
      lower: "坎",
      description: "亨。王假有庙，利涉大川，利贞",
      yaoCi: [
        "用拯马壮，吉",
        "涣奔其机，悔亡",
        "涣其躬，无悔",
        "涣其群，元吉。涣有丘，匪夷所思",
        "涣汗其大号，涣王居，无咎",
        "涣其血，去逖出，无咎",
      ],
    },
    {
      id: 6,
      name: "天水讼",
      symbol: "☰☵",
      binarySymbol: "111010",
      upper: "乾",
      lower: "坎",
      description: "有孚，窒，惕，中吉，终凶。利见大人，不利涉大川",
      yaoCi: [
        "不永所事，小有言，终吉",
        "不克讼，归而逋，其邑人三百户无眚",
        "食旧德，贞厉，终吉。或从王事，无成",
        "不克讼，复即命渝，安贞吉",
        "讼，元吉",
        "或锡之鞶带，终朝三褫之",
      ],
    },
    {
      id: 13,
      name: "天火同人",
      symbol: "☰☲",
      binarySymbol: "111101",
      upper: "乾",
      lower: "离",
      description: "同人于野，亨。利涉大川，利君子贞",
      yaoCi: [
        "同人于门，无咎",
        "同人于宗，吝",
        "伏戎于莽，升其高陵，三岁不兴",
        "乘其墉，弗克，攻吉",
        "同人，先号啕而后笑。大师克相遇",
        "同人于郊，无悔",
      ],
    },
    {
      id: 2,
      name: "坤为地",
      symbol: "☷☷",
      binarySymbol: "000000",
      upper: "坤",
      lower: "坤",
      description: "元亨。利牝马之贞。君子有攸往，先迷后得主。利西南得朋，东北丧朋。安贞，吉",
      yaoCi: [
        "履霜，坚冰至",
        "直方大，不习无不利",
        "含章，可贞。或从王事，无成有终",
        "括囊，无咎无誉",
        "黄裳，元吉",
        "龙战于野，其血玄黄",
      ],
    },
    {
      id: 24,
      name: "地雷复",
      symbol: "☷☳",
      binarySymbol: "000100",
      upper: "坤",
      lower: "震",
      description: "亨。出入无疾，朋来无咎。反复其道，七日来复，利有攸往",
      yaoCi: [
        "不远复，无祇悔，元吉",
        "休复，吉",
        "频复，厉无咎",
        "中行独复",
        "敦复，无悔",
        "迷复，凶，有灾眚。用行师，终有大败，以其国君，凶；至于十年，不克征",
      ],
    },
    {
      id: 19,
      name: "地泽临",
      symbol: "☷☱",
      binarySymbol: "000110",
      upper: "坤",
      lower: "兑",
      description: "元亨。利贞。至于八月有凶",
      yaoCi: [
        "咸临，贞吉",
        "咸临，吉无不利",
        "甘临，无攸利。既忧之，无咎",
        "至临，无咎",
        "知临，大君之宜，吉",
        "敦临，吉无咎",
      ],
    },
    {
      id: 11,
      name: "地天泰",
      symbol: "☷☰",
      binarySymbol: "000111",
      upper: "坤",
      lower: "乾",
      description: "小往大来，吉亨",
      yaoCi: [
        "拔茅茹以其汇，征吉",
        "包荒。用冯河，不遐遗；朋亡。得尚于中行",
        "无平不陂，无往不复，艰贞无咎。勿恤其孚，于食有福",
        "翩翩，不富以其邻；不戒以孚",
        "帝乙归妹，以祉，元吉",
        "城复于隍，勿用师，自邑告命，贞吝",
      ],
    },
    {
      id: 34,
      name: "雷天大壮",
      symbol: "☳☰",
      binarySymbol: "100111",
      upper: "震",
      lower: "乾",
      description: "利贞",
      yaoCi: [
        "壮于趾，征凶，有孚",
        "贞吉",
        "小人用壮，君子用罔，贞厉。羝羊触藩，羸其角",
        "贞吉悔亡，藩决不羸，壮于大舆之輹",
        "丧羊于易，无悔",
        "羝羊触藩，不能退，不能遂，无攸利，艰则吉",
      ],
    },
    {
      id: 43,
      name: "泽天夬",
      symbol: "☱☰",
      binarySymbol: "110111",
      upper: "兑",
      lower: "乾",
      description: "扬于王庭，孚号，有厉，告自邑，不利即戎，利有攸往",
      yaoCi: [
        "壮于前趾，往不胜为咎",
        "惕号，莫夜有戎，勿恤",
        "壮于頄，有凶。君子夬夬，独行遇雨，若濡有愠，无咎",
        "臀无肤，其行次且。牵羊悔亡，闻言不信",
        "苋陆夬夬，中行无咎",
        "无号，终有凶",
      ],
    },
    {
      id: 5,
      name: "水天需",
      symbol: "☵☰",
      binarySymbol: "010111",
      upper: "坎",
      lower: "乾",
      description: "有孚，光亨。贞吉，利涉大川",
      yaoCi: [
        "需于郊，利用恒，无咎",
        "需于沙，小有言，终吉",
        "需于泥，致寇至",
        "需于血，出自穴",
        "需于酒食，贞吉",
        "入于穴，有不速之客三人来，敬之终吉",
      ],
    },
    {
      id: 8,
      name: "水地比",
      symbol: "☵☷",
      binarySymbol: "010000",
      upper: "坎",
      lower: "坤",
      description: "吉。原筮元永贞，无咎。不宁方来，后夫凶",
      yaoCi: [
        "有孚，比之，无咎。有孚盈缶，终来有它，吉",
        "比之自内，贞吉",
        "比之匪人",
        "外比之，贞吉",
        "显比。王用三驱，失前禽，邑人不诫，吉",
        "比之无首，凶",
      ],
    },
    {
      id: 58,
      name: "兑为泽",
      symbol: "☱☱",
      binarySymbol: "110110",
      upper: "兑",
      lower: "兑",
      description: "亨。利贞",
      yaoCi: ["和兑，吉", "孚兑，吉，悔亡", "来兑，凶", "商兑，未宁，介疾有喜", "孚于剥，有厉", "引兑"],
    },
    {
      id: 47,
      name: "泽水困",
      symbol: "☱☵",
      binarySymbol: "110010",
      upper: "兑",
      lower: "坎",
      description: "亨，贞大人吉，无咎，有言不信",
      yaoCi: [
        "臀困于株木，入于幽谷，三岁不觌",
        "困于酒食，朱绂方来，利用亨祀，征凶，无咎",
        "困于石，据于蒺藜，入于其宫，不见其妻，凶",
        "来徐徐，困于金车，吝，有终",
        "劓刖，困于赤绂，乃徐有说，利用祭祀",
        "困于葛藟，于臲卼，曰动悔。有悔，征吉",
      ],
    },
    {
      id: 45,
      name: "泽地萃",
      symbol: "☱☷",
      binarySymbol: "110000",
      upper: "兑",
      lower: "坤",
      description: "亨。王假有庙，利见大人，亨。利贞。用大牲吉，利有攸往",
      yaoCi: [
        "有孚不终，乃乱乃萃，若号一握为笑，勿恤，往无咎",
        "引吉，无咎，孚乃利用禴",
        "萃如，嗟如，无攸利，往无咎，小吝",
        "大吉，无咎",
        "萃有位，无咎。匪孚，元永贞，悔亡",
        "赍咨涕洟，无咎",
      ],
    },
    {
      id: 31,
      name: "泽山咸",
      symbol: "☱☶",
      binarySymbol: "110001",
      upper: "兑",
      lower: "艮",
      description: "亨。利贞。取女吉",
      yaoCi: [
        "咸其拇",
        "咸其腓，凶，居吉",
        "咸其股，执其随，往吝",
        "贞吉悔亡，憧憧往来，朋从尔思",
        "咸其脢，无悔",
        "咸其辅，颊，舌",
      ],
    },
    {
      id: 39,
      name: "水山蹇",
      symbol: "☵☶",
      binarySymbol: "010001",
      upper: "坎",
      lower: "艮",
      description: "利西南，不利东北；利见大人，贞吉",
      yaoCi: [
        "往蹇，来誉",
        "王臣蹇蹇，匪躬之故",
        "往蹇来反",
        "往蹇来连",
        "大蹇朋来",
        "往蹇来硕，吉；利见大人",
      ],
    },
    {
      id: 15,
      name: "地山谦",
      symbol: "☷☶",
      binarySymbol: "000001",
      upper: "坤",
      lower: "艮",
      description: "亨，君子有终",
      yaoCi: [
        "谦谦君子，用涉大川，吉",
        "鸣谦，贞吉",
        "劳谦君子，有终吉",
        "无不利，㧑谦",
        "不富，以其邻，利用侵伐，无不利",
        "鸣谦，利用行师，征邑国",
      ],
    },
    {
      id: 62,
      name: "雷山小过",
      symbol: "☳☶",
      binarySymbol: "100001",
      upper: "震",
      lower: "艮",
      description: "亨。利贞。可小事，不可大事。飞鸟遗之音，不宜上宜下，大吉",
      yaoCi: [
        "飞鸟以凶",
        "过其祖，遇其妣；不及其君，遇其臣；无咎",
        "弗过防之，从或戕之，凶",
        "无咎，弗过遇之。往厉必戒，勿用永贞",
        "密云不雨，自我西郊，公弋取彼在穴",
        "弗遇过之，飞鸟离之，凶，是谓灾眚",
      ],
    },
    {
      id: 54,
      name: "雷泽归妹",
      symbol: "☳☱",
      binarySymbol: "100110",
      upper: "震",
      lower: "兑",
      description: "征凶，无攸利",
      yaoCi: [
        "归妹以娣，跛能履，征吉",
        "眇能视，利幽人之贞",
        "归妹以须，反归以娣",
        "归妹愆期，迟归有时",
        "帝乙归妹，其君之袂，不如其娣之袂良，月几望，吉",
        "女承筐无实，士刲羊无血，无攸利",
      ],
    },
  ];
  var _ = {
      1: { name: "乾", symbol: "☰", nature: "天", element: "金", lines: [1, 1, 1] },
      2: { name: "兑", symbol: "☱", nature: "泽", element: "金", lines: [1, 1, 0] },
      3: { name: "离", symbol: "☲", nature: "火", element: "火", lines: [1, 0, 1] },
      4: { name: "震", symbol: "☳", nature: "雷", element: "木", lines: [1, 0, 0] },
      5: { name: "巽", symbol: "☴", nature: "风", element: "木", lines: [0, 1, 1] },
      6: { name: "坎", symbol: "☵", nature: "水", element: "水", lines: [0, 1, 0] },
      7: { name: "艮", symbol: "☶", nature: "山", element: "土", lines: [0, 0, 1] },
      8: { name: "坤", symbol: "☷", nature: "地", element: "土", lines: [0, 0, 0] },
    },
    hn = new Map(
      Object.entries(_).map(([e, t]) => [t.lines.join(""), { index: Number(e), trigram: t }]),
    );
  function Se(e) {
    return hn.get(e.join(""));
  }
  var zr = Object.fromEntries(Object.values(_).map((e) => [e.name, e.element]));
  var Et = St.map((e) => ({
    number: e.id,
    name: e.name,
    symbol: e.symbol,
    description: e.description,
    yaoCi: e.yaoCi,
    yongCi: e.id === 1 ? "见群龙无首，吉" : e.id === 2 ? "利永贞" : void 0,
  }));
  var yn = at(Et, (e) => e.symbol);
  function xt(e, t, n) {
    if (!Number.isInteger(n) || n < 1 || n > 6)
      throw new Error(`动爻位置必须在 1-6 之间，当前为 ${n}。`);
    return n > 3 ? { tiGua: t, yongGua: e } : { tiGua: e, yongGua: t };
  }
  function Nt(e, t) {
    if (!Number.isInteger(e) || e < 1 || e > 8)
      throw new Error(`上卦索引必须在 1-8 之间，当前为 ${e}。`);
    if (!Number.isInteger(t) || t < 1 || t > 8)
      throw new Error(`下卦索引必须在 1-8 之间，当前为 ${t}。`);
    let n = e,
      o = t,
      a = _[n],
      p = _[o];
    if (!a || !p) throw new Error(`无法根据上下卦索引 (${e}, ${t}) 找到对应八卦。`);
    let h = yn.get(`${a.symbol}${p.symbol}`);
    if (!h) throw new Error(`未能匹配到符号为 "${a.symbol}${p.symbol}" 的六十四卦。`);
    return { ...h, yaoCi: h.yaoCi ? [...h.yaoCi] : void 0 };
  }
  function At(e) {
    return [...e.slice(1, 4), ...e.slice(2, 5)];
  }
  function wt(e, t) {
    let n = [...e];
    return ((n[t - 1] = 1 - n[t - 1]), n);
  }
  var _t = [
      null,
      ...`Creative|天行不息，主动定下方向，也给后续留力。|Set a direction and keep enough energy to sustain it.
Receptive|厚土承载，先接住所需，再看能担多少。|Make room for what is needed and test your capacity.
First Steps|萌芽破土，开头杂乱，先理清第一步。|A shoot breaks soil. Choose one first step amid the disorder.
Learning|山下出泉，先问清不懂之处，再求指点。|Name the gap in your understanding before seeking guidance.
Waiting|云聚未雨，准备可以先做，时机仍待确认。|Clouds gather. Prepare while waiting for a clear signal.
Conflict|天水背行，先核对双方据以判断的事实。|Check the facts each side is relying on.
The Army|地中蓄水，人多事杂时先统一分工。|Give a group clear roles and a shared plan.
Union|水依地势，结伴前先看彼此能否长期相助。|Look for steady reciprocity before joining forces.
Small Gains|密云未雨，以小积累换取下一步余地。|Small reserves leave room for the next step.
Conduct|履虎尾，越接近边界，越要讲究分寸。|Near a boundary, pay close attention to how you proceed.
Peace|天地交泰，趁沟通顺畅把约定落到实处。|Turn easy communication into a concrete agreement.
Standstill|天地不交，先查消息在哪一环断了。|Trace the point where communication stopped.
Fellowship|同人于野，把共同目标摆到明处。|Bring the shared purpose into the open.
Abundance|火在天上，资源已显，关键在如何分配。|Visible resources call for a clear way to share them.
Modesty|山藏地中，让实际贡献说话，少争名次。|Let the work speak for itself.
Enthusiasm|雷出地奋，趁兴致高时落实准备。|Use early enthusiasm to prepare for the work.
Following|泽中有雷，随势而动之前先辨方向。|Check the direction before joining a movement.
Repair|山下有风，旧弊宜追到源头再修。|Trace a recurring fault back to its source.
Approach|泽上有地，走近现场才能看明需求。|Move closer to the situation and listen for needs.
Observation|风行地上，先从几处观察再作判断。|Compare several viewpoints before judging.
Biting Through|口中有碍，找出阻碍推进的具体一条。|Isolate the one obstruction that needs attention.
Grace|山下有火，修饰宜衬托实质。|Use presentation to make the substance clearer.
Stripping Away|山附于地，表层剥落时先保根基。|Protect the foundation as outer layers fall away.
Return|一阳来复，从曾经有效的小事重新开始。|Restart with one small thing that worked before.
Innocence|天下雷行，顺着已知事实行事，少猜动机。|Act on the facts and avoid guessing at motives.
Great Restraint|山中蓄天，先练本领，待有把握再用。|Build skill in reserve before putting it to work.
Nourishment|观其所养，留意每天吸收什么、说出什么。|Notice what you take in and what you say each day.
Overload|栋梁弯曲，先卸重，再补支撑。|Lighten the bending beam and add support.
Deep Water|重坎相叠，遇到重复难点，逐段试路。|Test a path through repeated difficulty one stretch at a time.
Clarity|明火相继，看清哪些条件能让它持续。|Identify what keeps the flame alight.
Influence|山泽相感，留意对方如何回应细小变化。|Watch how a small gesture is received.
Duration|雷风相随，能反复做到的安排才易长久。|Choose a rhythm you can repeat.
Retreat|天下有山，适时退一步，保留选择。|A timely step back preserves your options.
Great Power|雷在天上，有力可用，仍须知止。|Set limits on the use of strength.
Progress|日出地上，让阶段成果被看见。|Make progress visible as it happens.
Light Veiled|明入地中，时机未明时先守住要点。|Protect what matters while visibility is low.
Family|风自火出，内部约定清楚，外面才好配合。|Agree on roles at home before acting as a group.
Opposition|火上泽下，立场相异时，先办能共识的小事。|Start with a small point of agreement.
Obstruction|山前有水，直行受阻时另找路径或帮手。|When the direct path is blocked, seek a guide or a detour.
Release|雷雨作解，趁阻力松动处理遗留。|Resolve unfinished matters as tension eases.
Decrease|山下有泽，减去枝节，留力给要紧处。|Trim secondary work to protect essentials.
Increase|风雷相益，增援应落在最能受益的一环。|Direct extra help where it can do the most good.
Decision|泽上于天，把要解决的分歧公开讲清。|State the unresolved difference openly.
Encounter|风行天下，偶然相遇，先看清来意。|Clarify intentions after an unexpected encounter.
Gathering|泽聚于地，人聚之前先有共同议题。|Give a gathering a shared purpose.
Ascent|地中生木，一层站稳，再上一步。|Establish a foothold before climbing higher.
Constraint|泽中无水，余量有限时先守已有承诺。|With reserves low, protect existing commitments.
The Well|井位不移，检查取水的工具与通道。|Check how people reach a resource they share.
Renewal|泽中有火，改变旧例前先求信任。|Build trust before replacing an old practice.
The Vessel|木上有火，材料齐备还要掌握火候。|Once ingredients are ready, attend to timing.
Thunder|洊雷相继，先定神，再核查变化。|Regain composure and verify what changed.
Stillness|两山相重，先划出可以停下的位置。|Choose a clear stopping point.
Gradual Growth|山上有木，依次推进，给扎根留时间。|Allow time to take root at each stage.
New Roles|泽上有雷，角色未定，先确认彼此期待。|Clarify expectations before accepting a role.
Fullness|雷电交作，盛时就要安排后续。|Plan for what follows while activity peaks.
The Traveler|山上有火，身在客位，先熟悉当地规矩。|Learn local customs when working as a guest.
Gentle Wind|随风入隙，反复说明比一次催促更易深入。|Let gentle repetition carry the message.
Joy|两泽相连，交谈中也给对方留出倾听的空隙。|Make room for listening in a lively exchange.
Dispersion|风行水上，疏通隔阂后再凝聚人心。|Clear barriers before drawing people together.
Limits|泽上有水，先定尺度，过严也难长久。|Choose limits that can be sustained.
Inner Trust|泽上有风，以能兑现的小事积累信任。|Build trust with small promises you can keep.
Small Steps|山上有雷，细节宜多核一遍，步子宜小。|Double-check details and keep steps small.
Completion|水在火上，事已成形，收尾仍要查漏。|Check for loose ends after reaching a milestone.
Unfinished|火在水上，临近交接，最后一步仍待核实。|Verify the last handoff before treating the work as complete.`
        .split(
          `
`,
        )
        .map((e) => e.split("|")),
    ],
    $ = {
      general: [
        "综合",
        "General",
        "哪些条件已经具备？",
        "Which conditions are already in place?",
        "哪项前提还没得到确认？",
        "Which assumption still needs checking?",
      ],
      work: [
        "事业",
        "Work",
        "谁能确认下一步的分工和期限？",
        "Who can confirm responsibilities and deadlines?",
        "哪项依赖最可能拖慢进度？",
        "Which dependency could slow the work?",
      ],
      love: [
        "感情",
        "Relationships",
        "双方愿意一起做哪件小事？",
        "What small step would both people welcome?",
        "哪些期待还没有说出口？",
        "Which expectations are still unspoken?",
      ],
      study: [
        "学业",
        "Study",
        "哪种练习已能稳定复现？",
        "Which exercise can you repeat reliably?",
        "哪类错题反复出现？",
        "Which mistake keeps coming back?",
      ],
      team: [
        "合作",
        "Partnership",
        "双方能各自兑现什么承诺？",
        "What can each partner commit to?",
        "责任交界处由谁确认交接？",
        "Who confirms the handoff between roles?",
      ],
      travel: [
        "出行",
        "Travel",
        "哪些行程安排已有确认？",
        "Which arrangements have been confirmed?",
        "遇到延误还有哪条备选路线？",
        "What route remains if there is a delay?",
      ],
    },
    Tt = {
      乾: "Qian",
      兑: "Dui",
      离: "Li",
      震: "Zhen",
      巽: "Xun",
      坎: "Kan",
      艮: "Gen",
      坤: "Kun",
      金: "Metal",
      木: "Wood",
      水: "Water",
      火: "Fire",
      土: "Earth",
      子: "Zi",
      丑: "Chou",
      寅: "Yin",
      卯: "Mao",
      辰: "Chen",
      巳: "Si",
      午: "Wu",
      未: "Wei",
      申: "Shen",
      酉: "You",
      戌: "Xu",
      亥: "Hai",
      旺: "in season",
      相: "supported",
      休: "resting",
      囚: "confined",
      死: "depleted",
      全程顺势: "Steady support",
      先顺后耗: "Support gives way to strain",
      先阻后耗: "Obstacles followed by strain",
      先顺后阻: "Early support, later obstacles",
      先阻后通: "Obstacles ease",
      全程受制: "Persistent constraints",
      波动拉锯: "Mixed signals",
    };
  var fn = ["比和", "用生体", "体生用", "体克用", "用克体"],
    bn = [
      [
        "初爻在事之始，先试一小步，观察回应。",
        "At the outset, test one small step and watch the response.",
      ],
      ["二爻居下卦之中，先稳住手边能做的事。", "At the lower center, secure the work already in hand."],
      [
        "三爻将出下卦，向外推进前先检查准备。",
        "At the lower boundary, check readiness before reaching out.",
      ],
      [
        "四爻初入上卦，留意交接时条件有无改变。",
        "On entering the upper trigram, check what changes at handoff.",
      ],
      [
        "五爻居上卦之中，关键在谁能定夺和协调。",
        "At the upper center, identify who can decide and coordinate.",
      ],
      [
        "上爻已至尽头，宜核对收尾，避免用力过度。",
        "At the limit, check the final details and avoid overextension.",
      ],
    ],
    Sn = [
      ["体用比和", "Same element", "方向相近，可借共同目标协调。", "Shared ground helps coordination."],
      [
        "用生体",
        "Use feeds Body",
        "助力从外而来，先确认能否接得住。",
        "Outside help is indicated. Check how it can be put to use.",
      ],
      [
        "体生用",
        "Body feeds Use",
        "体向外供给，持续投入会占用余力。",
        "Your side supplies the effort. Continued input draws on reserves.",
      ],
      [
        "体克用",
        "Body checks Use",
        "主动权在体，能否驾驭事情还看自身余力。",
        "Your side can steer events if it has capacity.",
      ],
      [
        "用克体",
        "Use checks Body",
        "外部条件限制行动，先辨认不能绕过的要求。",
        "External limits matter. Identify the non-negotiable conditions.",
      ],
    ],
    En = [
      [
        "双方同得月令之助。",
        "The month reinforces both sides.",
        "双方同气，月令助力却有限。",
        "The month gives little extra momentum to either side.",
      ],
      [
        "用得令，助力较有根基。",
        "Use has seasonal strength to offer help.",
        "用失令，助力未必持续。",
        "Weak Use may struggle to sustain help.",
      ],
      [
        "体旺相，尚可承受付出。",
        "A strong Body can sustain some outflow.",
        "体失令，追加投入更易吃力。",
        "A weak Body feels the cost of giving more.",
      ],
      [
        "体旺相，有力制用。",
        "Body has seasonal strength to act.",
        "体失令，主导也会费力。",
        "Without seasonal strength, steering events takes effort.",
      ],
    ],
    xn = [
      ["双方皆弱，制约与抗力都有限。", "Both constraint and resistance are weak."],
      ["用旺体弱，外部压力较重。", "Use is stronger, increasing outside pressure."],
      ["体旺用弱，较能承受制约。", "Body is stronger and can resist the pressure."],
      ["双方皆强，容易相持。", "Both are strong, suggesting a standoff."],
    ],
    Ee = (e) => e.state === "旺" || e.state === "相";
  function Z(e, t = !1, n = "general") {
    if (!Object.hasOwn($, n)) throw new RangeError("Unknown topic");
    let {
        phases: o,
        moving: a,
        month: p,
        element: h,
        calculation: s,
        timelineTrend: { balance: i, trend: l },
        special: f,
      } = e,
      r = (u, x) => (t ? x : u),
      c = (u) => (t ? Tt[u] : u),
      m = Number(t),
      d = (...u) => u.filter(Boolean).join(" · "),
      y = (u) => c(u.name) + r("", " ") + c(u.element),
      b = o[0],
      E = b.ti,
      S = r(["本卦", "互卦", "变卦"], ["Primary", "Nuclear", "Changed"]),
      T = o.map((u, x) => {
        let { ti: N, yong: I } = u,
          H = fn.indexOf(u.relation),
          M = Sn[H],
          Q = _t[u.id],
          me = H === 4 ? xn[2 * Ee(N) + Number(Ee(I))][m] : En[H][(Ee(H === 1 ? I : N) ? 0 : 2) + m],
          G = c(N.element),
          ee = c(I.element),
          We = [
            G + r("同气", " on both sides"),
            ee + r("生", " feeds ") + G,
            G + r("生", " feeds ") + ee,
            G + r("克", " checks ") + ee,
            ee + r("克", " checks ") + G,
          ][H],
          Mt = d(r("体 ", "Body ") + y(N), r("用 ", "Use ") + y(I)),
          Le = d(y(N) + " " + c(N.state), y(I) + " " + c(I.state)),
          Gt = d(We, M[m], Le),
          vt = d(r("上", "Above ") + c(u.upper), r("下", "Below ") + c(u.lower));
        return {
          title: S[x],
          name: r(u.name, Q[0]),
          pair: Mt,
          order: vt,
          states: Le,
          cause: We,
          relation: M[m],
          line: Gt,
          evidence: M[m + 2] + r("", " ") + me,
          idea: Q[1 + m],
          verse: r(u.verse, ""),
          lines: u.lines,
          id: u.id,
        };
      }),
      q = r("月建 " + p + h, "Month " + c(p) + " " + c(h)),
      C = r("第" + a + "爻动", "Line " + a + " moves"),
      ue = b.lines[a - 1] ? r("阳转阴", "yang to yin") : r("阴转阳", "yin to yang"),
      w =
        a <= 3
          ? r("动在下卦，下为用、上为体。", "The lower trigram moves and is Use. The upper is Body.")
          : r("动在上卦，上为用、下为体。", "The upper trigram moves and is Use. The lower is Body."),
      J = s
        ? (s.methodKey === "number" ? r("报数 ", "Number ") + s.number : r("时间起卦", "Time cast")) +
          r(" · " + s.timeZhi + "时", " · " + c(s.timeZhi) + " hour")
        : r("指定卦位", "By trigram"),
      D = r(
        "体代表自身或所问主体，用代表外在事物。互、变沿用本卦的体用位置。",
        "Body represents the subject and Use the situation. Both keep their positions throughout.",
      ),
      R = (u, x, N, I, H) => {
        let M = y(u),
          Q = y(E),
          me = {
            比和: " matches ",
            生体: " feeds ",
            体克: " is checked by ",
            克体: " checks ",
            体生泄气: " draws from ",
          },
          G = {
            比和: ["与原体同气，可相互配合。", "Common ground aids coordination."],
            生体: ["补益原体，有接应。", "Help reaches the original Body."],
            体克: i.tiStrong
              ? ["原体得令，尚可掌握。", "The original Body has strength to manage it."]
              : ["原体失令，掌握它也要费力。", "A weak Body pays a cost to manage it."],
            克体: ["牵制原体，须先处理阻碍。", "A constraint calls for attention."],
            体生泄气: ["消耗原体，留意持续付出。", "Sustained effort drains reserves."],
          }[x.label][m];
        return d(r(I + " " + M, H + " " + M), r(N, M + me[x.label] + Q)) + r("，", " — ") + G;
      },
      pe = [
        R(o[1].ti, i.interTiRel, e.inter1Relation, "体互", "Inner Body"),
        R(o[1].yong, i.interYongRel, e.inter2Relation, "用互", "Inner Use"),
      ],
      z = i.midStrained
        ? r(
            "中段有牵制，先处理耗力处，再看转机。",
            "The middle has friction. Locate the cost before moving on.",
          )
        : r(
            "中段两互均可借力或驾驭，适合衔接下一步。",
            "Both inner influences are supportive or manageable. Prepare the next step.",
          ),
      W =
        o[2].relation === "体克用"
          ? i.endEffectiveOk
            ? r(
                "变卦体克用，原体旺相且助力不少于克泄，收尾仍可把握。",
                "Body checks Use with seasonal strength and enough support to follow through.",
              )
            : r(
                "变卦虽体克用，" + (i.tiStrong ? "助力少于克泄" : "原体失令") + "，收尾仍费力。",
                "Body checks Use, but " +
                  (i.tiStrong ? "strain outweighs support" : "Body lacks seasonal strength") +
                  ". Allow extra effort to finish.",
              )
          : i.endEffectiveOk
            ? r(
                "变用有助于体，收尾可借力，宜核实条件再推进。",
                "The final Use supports Body. Confirm that help is available before proceeding.",
              )
            : r(
                "变用有克泄，收尾宜留余量，先定可接受的投入。",
                "The final Use exerts pressure or takes effort. Leave a margin for the finish.",
              ),
      Te = r(
        "体守" + y(E) + "，用由" + y(b.yong) + "变为" + y(o[2].yong) + "。",
        "Body stays " + y(E) + ". Use shifts from " + y(b.yong) + " to " + y(o[2].yong) + ".",
      ),
      Re = d(
        r("助体 ", "Support ") + i.supportCount,
        r("克泄 ", "Strain ") + i.drainCount,
        r("体克 ", "Control ") + i.controlCount,
      ),
      Ie = r(
        "按本用、体互、用互、变用四处对原体计数。比和与生体为助，克体与体生为克泄。体克另计，收尾还须原体旺相且助力不少于克泄。",
        "Count primary Use, both inner trigrams and changed Use against the original Body. Matching and feeding help. Pressure and outflow strain. Control at the end requires a strong Body and at least as much support as strain.",
      ),
      Ce =
        (f
          ? r("乾坤无互，改从变卦", "Pure Heaven or Earth uses the changed lines. ")
          : r("从本卦", "Use the primary lines. ")) +
        r(
          "取二三四爻为下互，三四五爻为上互。",
          "Lines 2–4 form the lower and 3–5 the upper nuclear trigram.",
        ),
      L = [];
    if (s) {
      let u = s.methodKey === "time",
        x = u ? s.yearZhiIndex + s.month + s.day : s.number,
        N = u ? x + s.timeZhiIndex : (s.totalWithTimeExact ?? s.totalWithTime);
      (u &&
        L.push(
          r(
            "农历年支 " +
              s.yearZhi +
              s.yearZhiIndex +
              " ＋ " +
              (s.isLeapMonth ? "闰" : "") +
              s.month +
              "月 ＋ " +
              s.day +
              "日",
            "Lunar year branch " +
              c(s.yearZhi) +
              " " +
              s.yearZhiIndex +
              " + " +
              (s.isLeapMonth ? "leap " : "") +
              "month " +
              s.month +
              " + day " +
              s.day,
          ) +
            " = " +
            x,
        ),
        L.push(
          r("时支序数 ", "Hour index ") +
            s.timeZhiIndex +
            " · " +
            x +
            " + " +
            s.timeZhiIndex +
            " = " +
            N,
        ),
        L.push(
          r("上卦 ", "Upper ") +
            x +
            " mod 8 → " +
            e.upper +
            " · " +
            r("下卦 ", "Lower ") +
            (u ? N : s.timeZhiIndex) +
            " mod 8 → " +
            e.lower +
            " · " +
            r("动爻 ", "Line ") +
            N +
            " mod 6 → " +
            a,
        ),
        L.push(
          r(
            "余数为零取八或六。子时从 23 时起，农历日随之换日，月建按交节取。",
            "A zero remainder counts as 8 or 6. The lunar day changes at 23:00. The month branch follows solar terms.",
          ),
        ));
    }
    let He = d(C, ue),
      Me = bn[a - 1][m],
      Ge = r(b.line, ""),
      ve = $[n],
      Be = d(ve[m], ve[(i.endEffectiveOk ? 2 : 4) + m]),
      Oe = {
        general: [
          "分清眼下能做的事与需要等待的条件。",
          "Separate what you can do now from what must wait.",
          "把已有条件用在一次小范围尝试上。",
          "Use what is available for a small trial.",
        ],
        work: [
          "先核对时间、人手和审批，找出卡住进度的环节。",
          "Check time, staffing and approvals for bottlenecks.",
          "先交一份小样，约好反馈时间。",
          "Share a draft and agree on a time for feedback.",
        ],
        love: [
          "若双方步调不同，先各自说出可以接受的节奏。",
          "If your pace differs, discuss what feels comfortable for each person.",
          "约一次双方都愿意的活动，留意真实回应。",
          "Plan a shared activity and listen to the response.",
        ],
        study: [
          "把难点拆成小题，区分概念不清和步骤疏漏。",
          "Break down the problem to separate missing concepts from skipped steps.",
          "换一道题独立作答，验证是否能迁移方法。",
          "Try a fresh problem to see whether the method carries over.",
        ],
        team: [
          "列出需要双方交接的事项，逐一确定负责人。",
          "List shared handoffs and assign an owner to each.",
          "先完成一件小任务，检验双方的协作方式。",
          "Try one small joint task to see how the partnership works.",
        ],
        travel: [
          "检查转乘间隔，给延误留出余地。",
          "Check transfer times and allow for delays.",
          "把已确认的班次与会合时间对一遍。",
          "Match confirmed departures against meeting times.",
        ],
      }[n][(i.midStrained ? 0 : 2) + m],
      Ue = c(l),
      ke = d(J, q, He),
      Ht = [
        r("观澜阁 · 梅花易数", "Mei Hua · Plum Blossom Reading"),
        r("【盘面数据】", "[Chart]"),
        ke,
        w,
        ...T.flatMap((u, x) => [d(u.title, u.name, u.order, u.pair), d(u.line, u.verse), u.idea]),
        d(r("动爻", "Moving line"), Ge, Me),
        Ce,
        ...L,
        r("【关键结论】", "[Reading]"),
        d(Ue, Re),
        T[0].evidence,
        ...pe,
        z,
        Te,
        T[2].evidence,
        W,
        Ie,
        Be,
        Oe,
        r("【解读请求】", "[Request]"),
        r(
          "请结合月令、体用生克与动爻，分本、互、变说明依据。区分互卦内部关系与两互对原体的作用，回应主题，避免断言结果。",
          "Explain the three phases, month, Body and Use, and moving line. Distinguish the nuclear pair from their effects on the original Body. Address the topic without predicting a certain outcome.",
        ),
      ].join(`
`);
    return {
      cards: T,
      headline: Ue,
      method: J,
      monthText: q,
      lineText: He,
      where: w,
      meaning: D,
      lineNote: Me,
      quote: Ge,
      mutRule: Ce,
      mutual: pe,
      middle: z,
      change: Te,
      ending: W,
      score: Re,
      rule: Ie,
      math: L,
      focus: Be,
      practical: Oe,
      intro: ke,
      prompt: Ht,
    };
  }
  var xe = (e) => {
    if (!A.includes(e)) throw new RangeError("Expected an earthly branch");
    return e;
  };
  function Nn(e, t, n) {
    let { index: o, trigram: a } = Se(e.slice(3)),
      { index: p, trigram: h } = Se(e.slice(0, 3)),
      s = Nt(o, p),
      { tiGua: i, yongGua: l } = xt(a, h, t),
      f = { 比和: "比和", 生: "用生体", 被生: "体生用", 克: "用克体", 被克: "体克用" }[
        O(l.element, i.element)
      ],
      r = (c) => ({ name: c.name, element: c.element, nature: c.nature, state: F(c.element, n) });
    return {
      name: s.name,
      id: s.number,
      verse: s.description,
      line: s.yaoCi[t - 1],
      lines: [...e],
      upper: a.name,
      lower: h.name,
      ti: r(i),
      yong: r(l),
      relation: f,
    };
  }
  function Ne(e, t, n, o) {
    xe(o);
    for (let [m, d] of [
      [e, 8],
      [t, 8],
      [n, 6],
    ])
      if (!Number.isInteger(m) || m < 1 || m > d) throw new RangeError("Invalid trigram or line");
    let a = [..._[t].lines, ..._[e].lines],
      p = wt(a, n),
      h = e === t && (e === 1 || e === 8),
      s = [a, At(h ? p : a), p].map((m) => Nn(m, n, o)),
      [i, l, f] = s,
      r = bt(
        {
          tiElement: i.ti.element,
          originalYongElement: i.yong.element,
          interTiElement: l.ti.element,
          interYongElement: l.yong.element,
          changedTiElement: f.ti.element,
          changedYongElement: f.yong.element,
        },
        i.ti.state,
        o,
      ),
      c = ft(i.relation, i.ti.state, i.yong.state);
    return {
      upper: e,
      lower: t,
      moving: n,
      special: h,
      month: o,
      element: it(o),
      phases: s,
      season: c,
      ...r,
    };
  }
  function se({ hour: e, month: t, lunar: n, number: o = null }) {
    if ((xe(e), o === null && (xe(n?.year), n.leap !== void 0 && typeof n.leap != "boolean")))
      throw new TypeError("Invalid leap flag");
    let { calculation: a } = o === null ? mt({ hour: " " + e }, { ...n, leap: n.leap ?? !1 }) : dt(o, e);
    return { ...Ne(a.upperTrigramIndex, a.lowerTrigramIndex, a.movingYaoIndex, t), calculation: a };
  }
  var k = (e) => document.querySelector(e),
    le = k("#mh24"),
    An = () => document.documentElement.lang === "en",
    K = new Map(),
    ce = null,
    Ae = "general",
    we = "";
  function Rt() {
    for (let e of K.values()) e.cancelReading?.();
    K.clear();
  }
  function It(e) {
    let t = new Date(),
      n = Solar.fromDate(t).getLunar(),
      o = t.getHours() === 23 ? n.next(1) : n;
    ((ce = se({
      month: n.getMonthZhiExact(),
      hour: n.getTimeZhi(),
      number: e,
      lunar: {
        year: o.getYearZhi(),
        month: Math.abs(o.getMonth()),
        day: o.getDay(),
        leap: o.getMonth() < 0,
      },
    })),
      (we = Solar.fromDate(t).toYmdHms().slice(0, 16)),
      Rt(),
      le.replaceChildren(),
      _e());
  }
  k("#time24").onclick = () => It(null);
  k("#num24").onsubmit = (e) => {
    e.preventDefault();
    let t = k("#count24"),
      v = t.value.trim();
    if (!/^\d+$/.test(v) || !Number.isSafeInteger(+v) || +v < 1) {
      let m =
        document.documentElement.lang === "en"
          ? "Please enter a positive whole number."
          : "报数请输入正整数（不能为 0、负数或非数字）。";
      if (window.showToast) showToast("⚠ " + m);
      t.setAttribute("aria-invalid", "true");
      t.focus();
      return;
    }
    t.removeAttribute("aria-invalid");
    It(+v);
  };
  function Ct(e, t, n) {
    return e.lines
      .map((o, a) => n(o, t !== 1 && a + 1 === ce.moving, a + 1))
      .reverse()
      .join("");
  }
  function _e() {
    if (!ce) return;
    let e = An(),
      t = (i, l) => (e ? l : i),
      n = Z(ce, e, Ae),
      o = k("#mh-board"),
      a = o?.querySelector("details")?.open,
      p = document.createElement("div");
    p.id = "mh-board";
    let h = n.cards
        .map((i, l) => {
          let f = [i.name, i.order, ...i.lines.map((m) => (m ? t("阳", "yang") : t("阴", "yin")))].join(
              " · ",
            ),
            r = Ct(
              i,
              l,
              (m, d, y) =>
                `<i class="mh-bar ${m ? "" : "yin"} ${d ? "hot" : ""}" data-line="${y}" data-bit="${m}"></i>`,
            ),
            c = (m) => m.replace(" · ", "<span> · </span>");
          return `<article><div>${i.title} · ${i.id}</div><b>${i.name}</b>
  <div class="mh-bars" role="img" aria-label="${f}">${r}</div>
  <div class="mh-order">${c(i.order)}</div><div class="mh-pair">${c(i.pair)}</div><strong>${i.relation}</strong></article>`;
        })
        .join(""),
      s = n.cards
        .map((i, l) => {
          let f =
            l === 0
              ? [n.where + " " + n.meaning, i.evidence]
              : l === 1
                ? [...n.mutual, n.middle]
                : [n.change, i.evidence, n.ending];
          return `<section><h4><span>0${l + 1}</span>${t(["本卦 · 体用生克", "互卦 · 中途转折", "变卦 · 收束之势"], ["Primary · Body and Use", "Nuclear · The process", "Changed · The outcome"])[l]}</h4>
   <strong>${i.name}　${i.cause} · ${i.relation}</strong>
   <small>${n.monthText}　${i.states}</small>
   <p class="mh-idea">${i.idea}</p>
   ${f.map((r) => "<p>" + r + "</p>").join("")}
   ${l === 0 ? "<p>" + n.lineText + " · " + n.lineNote + "</p>" : ""}
   ${i.verse ? "<blockquote>卦辞　" + i.verse + (l === 0 ? "<br>动爻　" + n.quote : "") + "</blockquote>" : ""}</section>`;
        })
        .join("");
    if (
      ((p.innerHTML = `<div class="mh-meta">${we} · ${n.method}<br>${n.monthText} · ${n.lineText}</div>
 <div class="mh-trio">${h}</div>
 <small>${t("自下而上读爻。朱点标出本卦动爻和变卦对应爻。", "Read upward. Dots mark the moving line and its changed form.")}</small>
 <div class="mh-verdict"><h3>${n.headline}</h3><div>${n.score}</div>
 <p>${n.middle} ${n.ending}</p>
 <label>${t("问事主题", "Topic")}<select id="mh-topic">${Object.entries($)
   .map(
     ([i, l]) => '<option value="' + i + '" ' + (Ae === i ? "selected" : "") + ">" + l[+e] + "</option>",
   )
   .join("")}</select></label>
 <span>${n.focus.split(" · ")[1]} ${n.practical}</span></div>
 <div class="mh-sections">${s}</div>
 <details ${a ? "open" : ""}><summary>${t("起卦算式与判读依据", "Calculation and reading rules")}</summary>
 ${[...n.math, n.mutRule, n.rule, t("月令与卦同气为旺，月生卦为相，卦生月为休，卦克月为囚，月克卦为死。旺相视作有力。", "Same element as the month means in season. Fed by it is supported, feeding it is resting, checking it is confined and checked by it is depleted. The first two count as strong.")].map((i) => "<p>" + i + "</p>").join("")}</details>
 <small>${t("依 mingyu 梅花易数规则推演，仅供民俗文化交流与娱乐参考。", "Based on mingyu. For cultural interest only.")}</small>`),
      o ? o.replaceWith(p) : le.append(p),
      (k("#mh-topic").onchange = (i) => {
        ((Ae = i.target.value), Rt(), _e(), k("#mh-topic").focus({ preventScroll: !0 }));
      }),
      le.querySelector(".copy27")?.remove(),
      K.has(e))
    )
      le.prepend(K.get(e));
    else {
      let i = M27.attach("mh24", "梅花易数", [], [], "", () => n.prompt);
      (K.set(e, i), MSMPoster.add(i, () => wn(n, e, t)));
    }
  }
  new MutationObserver(_e).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["lang"],
  });
  function wn(e, t, n) {
    return {
      title: n("梅花易数", "Plum Blossom"),
      date: we + " · " + e.method,
      en: t,
      paint({ caption: o, main: a, grid: p, script: h, label: s, red: i, ink: l, list: f }) {
        (o(e.monthText + " · " + e.lineText),
          p(e.cards, 3, (r, c, m) => {
            s(r, c.title + " · " + c.id);
            let d = (y, b, E) => {
              let S = document.createElement("div");
              return ((S.textContent = b), (S.style.cssText = E), y.append(S), S);
            };
            (d(r, c.name, h(t ? 19 : 24, i) + "min-height:48px;display:grid;align-items:center"),
              Ct(c, m, (y, b) => {
                let E = d(
                  r,
                  "",
                  "display:flex;width:94px;height:8px;margin:7px auto;gap:" + (y ? 0 : 14) + "px",
                );
                for (let S = 0; S < 2; S++) d(E, "", "flex:1;background:" + (b ? i : l));
                r.insertBefore(E, r.children[2]);
              }));
            for (let y of c.pair.split(" · ")) d(r, y, "font-size:16px");
            d(r, c.relation, h(17, i));
          }),
          a(e.headline, t ? 25 : 33),
          o(e.score),
          f([
            [e.cards[0].title, e.cards[0].idea],
            [e.cards[1].title, e.middle],
            [e.cards[2].title, e.ending],
            [n("所问", "Topic"), e.focus],
          ]));
      },
    };
  }
  return Lt(_n);
})();
