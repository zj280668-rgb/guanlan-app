/*! mingyu 2.2.0 · Brhiza/mingyu 286ce222436d3f1986bb8705532a1efa275e97ff
MIT License

Copyright (c) 2026 Brhiza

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
SOFTWARE.

*/
var MSMQimen = (() => {
  var me = Object.defineProperty;
  var $n = Object.getOwnPropertyDescriptor;
  var Ln = Object.getOwnPropertyNames;
  var vn = Object.prototype.hasOwnProperty;
  var Un = (n, e, t) =>
    e in n ? me(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : (n[e] = t);
  var Wn = (n, e) => {
      for (var t in e) me(n, t, { get: e[t], enumerable: !0 });
    },
    Yn = (n, e, t, r) => {
      if ((e && typeof e == "object") || typeof e == "function")
        for (let a of Ln(e))
          !vn.call(n, a) &&
            a !== t &&
            me(n, a, { get: () => e[a], enumerable: !(r = $n(e, a)) || r.enumerable });
      return n;
    };
  var Qn = (n) => Yn(me({}, "__esModule", { value: !0 }), n);
  var Z = (n, e, t) => Un(n, typeof e != "symbol" ? e + "" : e, t);
  var Xt = {};
  Wn(Xt, { cast: () => kt, getDunJiaStem: () => w });
  var J = {
    yangRules: {
      冬至: [1, 7, 4],
      小寒: [2, 8, 5],
      大寒: [3, 9, 6],
      立春: [8, 5, 2],
      雨水: [9, 6, 3],
      惊蛰: [1, 7, 4],
      春分: [3, 9, 6],
      清明: [4, 1, 7],
      谷雨: [5, 2, 8],
      立夏: [4, 1, 7],
      小满: [5, 2, 8],
      芒种: [6, 3, 9],
    },
    yinRules: {
      夏至: [9, 3, 6],
      小暑: [8, 2, 5],
      大暑: [7, 1, 4],
      立秋: [2, 5, 8],
      处暑: [1, 4, 7],
      白露: [9, 3, 6],
      秋分: [7, 1, 4],
      寒露: [6, 9, 3],
      霜降: [5, 8, 2],
      立冬: [6, 9, 3],
      小雪: [5, 8, 2],
      大雪: [4, 7, 1],
    },
    upperFuTou: ["甲子", "己卯", "甲午", "己酉"],
    yuanNames: ["上元", "中元", "下元"],
  };
  var kn = {
      INPUT_VALIDATION_ERROR: 400,
      INVALID_JSON: 400,
      UNSUPPORTED_METHOD: 400,
      REPROMPT_METHOD_MISMATCH: 400,
      REPROMPT_TOKEN_INVALID: 400,
      REPROMPT_SNAPSHOT_TAMPERED: 400,
      UNAUTHORIZED: 401,
      FORBIDDEN: 403,
      NOT_FOUND: 404,
      METHOD_NOT_ALLOWED: 405,
      PAYLOAD_TOO_LARGE: 413,
      REMOTE_BUDGET_EXCEEDED: 422,
      RATE_LIMITED: 429,
      INTERNAL_ERROR: 500,
      NOT_IMPLEMENTED: 501,
      UPSTREAM_ERROR: 502,
      SERVICE_UNAVAILABLE: 503,
      UPSTREAM_TIMEOUT: 504,
    },
    Re = class extends Error {
      constructor(t, r, a = {}) {
        super(r, a);
        Z(this, "code", t);
        Z(this, "status");
        Z(this, "path");
        Z(this, "issues");
        ((this.name = "DomainError"),
          (this.status = a.status ?? kn[t]),
          (this.path = a.path),
          (this.issues =
            a.issues ?? (a.path !== void 0 ? [{ path: a.path, message: r, code: t }] : void 0)));
      }
    };
  function Pe(n, e = "input") {
    return new Re("INPUT_VALIDATION_ERROR", n, { path: e });
  }
  var W = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    O = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
    Y = Array.from({ length: 60 }, (n, e) => `${W[e % 10]}${O[e % 12]}`),
    V = new Map(Y.map((n, e) => [n, e]));
  var x = {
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
  var K = ["木", "火", "土", "金", "水"],
    Fn = new Set(K);
  var Ae = ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"],
    P = x.STEM_WUXING,
    Ge = x.BRANCH_WUXING,
    Xe = x.STEM_YINYANG,
    Fe = x.BRANCH_YINYANG,
    Te = x.NAYIN_MAP,
    Ie = x.XUN_KONG_MAP;
  var Ze = x.STEM_CHANGSHENG_START_FIRE,
    Zn = { ...Ze, ...x.STEM_CHANGSHENG_START_WATER },
    Je = x.WUXING_CHANGSHENG_START,
    Ve = x.TIAN_GAN_HE,
    Ke = x.TIAN_GAN_CHONG,
    qe = x.LIUHE_MAP,
    Jn = x.LIUHE_WUXING,
    q = x.SANHE_GROUPS,
    ze = x.SANHE_WUXING,
    en = x.SANHUI_GROUPS,
    nn = x.LIUCHONG_MAP,
    tn = x.ANHE_MAP,
    rn = x.LIUHAI_MAP,
    an = x.LIUPO_MAP,
    Vn = x.SANXING_MAP,
    on = x.BRANCH_SANXING,
    Kn = x.SANXING_TYPES,
    He = x.BRANCH_HIDDEN_STEMS,
    z = x.SHENG_MAP,
    ee = x.KE_MAP;
  function sn(n) {
    return Object.fromEntries(K.map((e) => [e, K.find((t) => n[t] === e)]));
  }
  var qn = sn(z),
    zn = sn(ee),
    et = x.JIE_TERM_MONTH_INDEX;
  function ce(n, e = "干支") {
    let t = V.get(n) ?? -1;
    if (t < 0) throw new Error(`${e}无效：${n}`);
    return t;
  }
  var ur = Object.entries(q);
  function ne(n, e) {
    return Object.hasOwn(z, n) && z[n] === e;
  }
  function $(n, e) {
    return Object.hasOwn(ee, n) && ee[n] === e;
  }
  function mn(n) {
    return ce(n);
  }
  function Me(n) {
    let e = ce(n);
    return Ae[Math.floor(e / 10)];
  }
  function cn(n) {
    let e = Me(n),
      t = Ie[e];
    return [t[0], t[1]];
  }
  var it = "jia-wu-geng-chou-wei",
    st = "jia-yang-wu-geng-niu";
  var gn = {
      甲: { day: "丑", night: "未" },
      戊: { day: "丑", night: "未" },
      庚: { day: "丑", night: "未" },
      乙: { day: "子", night: "申" },
      己: { day: "子", night: "申" },
      丙: { day: "亥", night: "酉" },
      丁: { day: "亥", night: "酉" },
      壬: { day: "巳", night: "卯" },
      癸: { day: "巳", night: "卯" },
      辛: { day: "午", night: "寅" },
    },
    ut = {
      [it]: gn,
      [st]: {
        ...gn,
        甲: { day: "未", night: "丑" },
        乙: { day: "申", night: "子" },
        丙: { day: "酉", night: "亥" },
        壬: { day: "卯", night: "巳" },
        辛: { day: "寅", night: "午" },
      },
    };
  function Q(n) {
    return Object.fromEntries(W.map((e, t) => [e, n[t]]));
  }
  var na = Q("巳午申酉申酉亥子寅卯");
  var ta = Q("寅卯巳午巳午申酉亥子"),
    mt = Q("卯寅午巳午巳酉申子亥"),
    ra = Object.fromEntries(["甲", "丙", "戊", "庚", "壬"].map((n) => [n, mt[n]])),
    aa = Q("卯辰午未午未酉戌子丑"),
    oa = Q("戌亥丑寅丑寅辰巳未申"),
    ia = Q("寅申巳亥巳寅申巳亥巳");
  var ln = {
      水局: {
        yima: "寅",
        taohua: "酉",
        huagai: "辰",
        jiangxing: "子",
        jiesha: "巳",
        zaisha: "午",
        mouxing: "戌",
        wangshen: "亥",
        yuede: "壬",
      },
      木局: {
        yima: "巳",
        taohua: "子",
        huagai: "未",
        jiangxing: "卯",
        jiesha: "申",
        zaisha: "酉",
        mouxing: "丑",
        wangshen: "寅",
        yuede: "甲",
      },
      火局: {
        yima: "申",
        taohua: "卯",
        huagai: "戌",
        jiangxing: "午",
        jiesha: "亥",
        zaisha: "子",
        mouxing: "辰",
        wangshen: "巳",
        yuede: "丙",
      },
      金局: {
        yima: "亥",
        taohua: "午",
        huagai: "丑",
        jiangxing: "酉",
        jiesha: "寅",
        zaisha: "卯",
        mouxing: "未",
        wangshen: "申",
        yuede: "庚",
      },
    },
    dn = Object.fromEntries(
      Object.keys(ln).flatMap((n) => q[n].map((e) => [e, { bureau: n, ...ln[n] }])),
    );
  var ct = /\{(\d+)\}/gu,
    pn = new Map();
  function N(n, e) {
    if (!n.includes("{")) return n;
    let t = pn.get(n);
    if (!t) {
      let r = n.split(ct),
        a = r.filter((u, g) => g % 2).map(Number),
        i = r.filter((u, g) => g % 2 === 0);
      ((t = (u) => {
        let g = i[0];
        for (let m = 0; m < a.length; m++) g += String(u[a[m]]) + i[m + 1];
        return g;
      }),
        pn.set(n, t));
    }
    return t(e);
  }
  var Oe = {
    gods: ["值符", "九天", "九地", "玄武", "白虎", "六合", "太阴", "螣蛇"],
    feipanGods: ["值符", "螣蛇", "太阴", "六合", "白虎", "太常", "玄武", "九地", "九天"],
    hourConditions: {
      jia: "六甲时辰（甲时），甲遁于六仪之下；",
      gui: "六癸时辰，癸为阴干之末；",
      tomb: "{0}（{1}，{2}入{3}宫/{4}支），事情停滞，不宜举事；",
      wuBuYu: "五不遇时（日干{0}遇时干{1}克日干），事多不顺，不宜举事；",
    },
  };
  function T(n, e) {
    return ((n % e) + e) % e;
  }
  var le = {
    palaceStars: ["天蓬", "天芮", "天冲", "天辅", "天禽", "天心", "天柱", "天任", "天英"],
    doorPalaces: { 休门: 1, 生门: 8, 伤门: 3, 杜门: 4, 景门: 9, 死门: 2, 惊门: 7, 开门: 6 },
    tombBranches: {
      乙: "未",
      丙: "戌",
      丁: "丑",
      戊: "戌",
      己: "丑",
      庚: "丑",
      辛: "丑",
      壬: "辰",
      癸: "未",
    },
  };
  var fn = {
      1: { name: "乾", symbol: "☰", nature: "天", element: "金", lines: [1, 1, 1] },
      2: { name: "兑", symbol: "☱", nature: "泽", element: "金", lines: [1, 1, 0] },
      3: { name: "离", symbol: "☲", nature: "火", element: "火", lines: [1, 0, 1] },
      4: { name: "震", symbol: "☳", nature: "雷", element: "木", lines: [1, 0, 0] },
      5: { name: "巽", symbol: "☴", nature: "风", element: "木", lines: [0, 1, 1] },
      6: { name: "坎", symbol: "☵", nature: "水", element: "水", lines: [0, 1, 0] },
      7: { name: "艮", symbol: "☶", nature: "山", element: "土", lines: [0, 0, 1] },
      8: { name: "坤", symbol: "☷", nature: "地", element: "土", lines: [0, 0, 0] },
    },
    pa = new Map(
      Object.entries(fn).map(([n, e]) => [e.lines.join(""), { index: Number(n), trigram: e }]),
    );
  var hn = Object.fromEntries(Object.values(fn).map((n) => [n.name, n.element])),
    de = { 坎: 1, 坤: 2, 震: 3, 巽: 4, 乾: 6, 兑: 7, 艮: 8, 离: 9 };
  var dt = [..."子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬"],
    te = [..."坎艮震巽离坤兑乾"],
    I = te.map((n) => de[n]),
    De = Object.fromEntries(te.map((n, e) => [I[e], n])),
    re = Object.fromEntries(
      te.map((n, e) => [n, ["正北", "东北", "正东", "东南", "正南", "西南", "正西", "西北"][e]]),
    ),
    Na = Object.fromEntries(te.map((n) => [n, re[n].replace(/^正/u, "")]));
  function yn(n) {
    let e = dt.indexOf(n);
    if (e < 0) throw Pe("坐山须为二十四山之一。");
    return te[Math.floor(((e + 1) % 24) / 3)];
  }
  var xn = O.map((n) => [n, yn(n)]),
    En = Object.fromEntries(xn.map(([n, e]) => [n, de[e]])),
    Sn = Object.fromEntries(xn.map(([n, e]) => [n, re[e]])),
    Aa = Object.fromEntries(
      O.map((n, e) => {
        let t = Sn[n],
          r = O[(Math.round(e / 3) * 3) % 12];
        return [n, n === r ? t : `${t}偏${Sn[r].slice(-1)}`];
      }),
    );
  var j = { ...Object.fromEntries(I.map((n) => [n, hn[De[n]]])), 5: "土" },
    fe = En,
    pt = { 戊: "卯", 己: "未", 庚: "寅", 辛: "午", 壬: "辰", 癸: "巳" },
    he = Object.fromEntries(Object.entries(pt).map(([n, e]) => [n, fe[e]])),
    H = le.palaceStars,
    we = H.map((n, e) => {
      let t = De[e + 1] ?? "中";
      return [`${t}${"一二三四五六七八九"[e]}宫`, re[t] ?? "中央"];
    }),
    Da = Object.fromEntries(H.map((n, e) => [n, j[e + 1]])),
    ae = le.doorPalaces,
    ft = Object.fromEntries(Object.entries(ae).map(([n, e]) => [n, j[e]])),
    pe = { ...ft, 中门: j[5] },
    Ce = Object.fromEntries(Object.entries(ae).map(([n, e]) => [e, n])),
    oe = Object.fromEntries(
      Object.entries(le.tombBranches).map(([n, e]) => [n, { branch: e, palace: fe[e] }]),
    ),
    wa = new Set(I.slice(0, 4));
  function Be(n, e) {
    return n.tianPan.stem === e || n.tianPan.companionStem === e;
  }
  function ye(n, e) {
    return n.tianPan.star === e
      ? n.tianPan.stem
      : n.tianPan.companionStar === e
        ? n.tianPan.companionStem
        : void 0;
  }
  function ie(n) {
    let { stem: e, companionStem: t } = n.tianPan;
    return t ? (e ? [e, t] : [t]) : e ? [e] : [];
  }
  function Se(n) {
    return n === 5 || n < 1 || n > 9 ? null : 10 - n;
  }
  function Nn(n) {
    if (!pe[n]) throw new Error(`八门 "${n}" 无法识别。`);
    return pe[n];
  }
  function Le(n, e = "kun2") {
    if (e !== "kun2" && e !== "yang-gen8-yin-kun2")
      throw new Error(`未知的中五宫寄宫口径: ${String(e)}`);
    return e === "yang-gen8-yin-kun2" && n ? 8 : 2;
  }
  var Ee = [..."戊己庚辛壬癸丁丙乙"],
    bn = I.map((n) => H[n - 1]),
    ve = I.map((n) => Ce[n]),
    Ne = we.map((n, e) => (e === 4 ? "中门" : Ce[e + 1])),
    ht = Oe.feipanGods,
    yt = Oe.gods,
    $e = new Map(H.map((n, e) => [n, e])),
    St = new Map(Ee.map((n, e) => [n, e])),
    _n = new Map(ve.map((n, e) => [n, e])),
    xe = Int8Array.from({ length: 10 }, (n, e) => I.indexOf(e)),
    xt;
  function Rn(n, e) {
    if (typeof n != "boolean") throw new Error(`阴阳遁标记必须是布尔值，收到 ${String(n)}。`);
    if (e !== "zhuanpan" && e !== "feipan") throw new Error(`未知的奇门排盘方法: ${String(e)}`);
  }
  function Ue(n) {
    let e = V.get(n) ?? -1;
    if (e < 0) throw new Error(`无法识别干支 "${n}"。`);
    return e;
  }
  function w(n) {
    let e = Ue(n);
    return e % 10 === 0 ? Ee[Math.floor(e / 10)] : n[0];
  }
  function Pn(n) {
    if (!n || !V.has(n)) return;
    let e = Me(n);
    return e + w(e);
  }
  function An(n, e, t = "kun2", r = xt ?? "star-only") {
    let a = Math.floor(Ue(n) / 10);
    if (typeof e.isYangDun != "boolean" || !Number.isInteger(e.juShu) || e.juShu < 1 || e.juShu > 9)
      throw new Error("奇门局数或阴阳遁无效。");
    let i = T(e.juShu - 1 + (e.isYangDun ? a : -a), 9) + 1,
      u = H[i - 1],
      g = Le(e.isYangDun, t),
      m = r === "all-fly" ? Ne[i - 1] : ve[xe[i === 5 ? g : i]];
    return { zhiFu: u, zhiShi: m, xunShouPalace: i };
  }
  function Et(n, e, t, r, a = "zhuanpan", i = "kun2", u = !1) {
    Rn(n, a);
    let g = Le(n, i),
      m = u ? Ne.indexOf(e) + 1 : I[_n.get(e) ?? -1];
    if (!m) throw new Error(`找不到值使门 "${e}"。`);
    let s = r ?? m;
    if (!Number.isInteger(s) || s < 1 || s > 9) throw new Error(`无效九宫编号 "${s}"。`);
    let c = Ue(t) % 10,
      d = T(s - 1 + (n ? c : -c), 9) + 1;
    return d === 5 && !u ? g : d;
  }
  function Gn(n, e, t, r, a, i = "zhuanpan", u = "kun2", g = "star-only") {
    Rn(n, i);
    let m = Le(n, u);
    if (!Number.isInteger(e) || e < 1 || e > 9)
      throw new Error(`奇门局数必须是 1-9 的整数，收到 ${String(e)}。`);
    if (!a || typeof a.hour != "string") throw new Error("奇门排盘必须提供时辰干支。");
    let s = w(a.hour),
      c = ($e.get(t) ?? -1) + 1;
    if (!c) throw new Error(`找不到值符星 "${t}"。`);
    let d = n ? 1 : -1,
      S = we.map(([h, _], D) => ({
        gong: D + 1,
        name: h,
        direction: _,
        element: j[D + 1],
        tianPan: { star: "", stem: "" },
        diPan: { stem: "" },
        renPan: { door: "" },
        shenPan: { god: "" },
        anGan: { stem: "", method: "zhishi-fly" },
      }));
    for (let h = 0; h < 9; h++) S[T(e - 1 + d * h, 9)].diPan.stem = Ee[h];
    let f = St.get(s);
    if (f === void 0) throw new Error(`找不到遁干 "${s}" 的落宫。`);
    let l = T(e - 1 + d * f, 9) + 1,
      o = i === "feipan" && g === "all-fly";
    i === "zhuanpan" && l === 5 && (l = m);
    let p = Et(n, r, a.hour, c, i, u, o);
    for (let h = 0; h < 9; h++) {
      let _ = S[T(p - 1 + d * h, 9)];
      _.anGan.stem = Ee[(f + h) % 9];
    }
    if (i === "zhuanpan") {
      let h = H[m - 1],
        _ = bn.indexOf(t === "天禽" ? h : t),
        D = xe[l];
      for (let v = 0; v < 8; v++) {
        let C = S[I[(D + v) % 8] - 1],
          U = bn[(_ + v) % 8];
        ((C.tianPan.star = U),
          (C.tianPan.stem = S[$e.get(U)].diPan.stem),
          U === h && ((C.tianPan.companionStar = "天禽"), (C.tianPan.companionStem = S[4].diPan.stem)));
      }
    } else
      for (let h = 0; h < 9; h++) {
        let _ = H[T(c - 1 + d * h, 9)],
          D = S[T(l - 1 + d * h, 9)];
        ((D.tianPan.star = _), (D.tianPan.stem = S[$e.get(_)].diPan.stem));
      }
    if (o) {
      let h = Ne.indexOf(r);
      for (let _ = 0; _ < 9; _++)
        ((S[T(p - 1 + d * _, 9)].renPan.door = Ne[T(h + d * _, 9)]),
          (S[T(l - 1 + d * _, 9)].shenPan.god = ht[_]));
      return S;
    }
    let y = _n.get(r) ?? -1,
      R = xe[p],
      b = xe[l === 5 ? m : l];
    for (let h = 0; h < 8; h++)
      ((S[I[(R + h) % 8] - 1].renPan.door = ve[(y + h) % 8]),
        (S[I[T(b + (n ? -h : h), 8)] - 1].shenPan.god = yt[h]));
    return S;
  }
  function be(n, e, t, r) {
    t !== void 0 && (n[t] ? (e[t] ?? (e[t] = [])).push(r) : (n[t] = r));
  }
  function k(n) {
    var c, d, S;
    let e = Object.create(null),
      t = Object.create(null),
      r = Object.create(null),
      a = Object.create(null),
      i = Object.create(null),
      u = Object.create(null),
      g = Object.create(null),
      m = Object.create(null),
      s = Object.create(null);
    for (let f of n) {
      let { gong: l, tianPan: o, diPan: p, renPan: y, shenPan: R } = f;
      (e[l] ?? (e[l] = f),
        t[(c = o.star)] ?? (t[c] = f),
        o.companionStar !== void 0 && (t[(d = o.companionStar)] ?? (t[d] = f)),
        a[(S = R.god)] ?? (a[S] = f),
        be(r, s, y.door, f),
        be(u, m, p.stem, f),
        be(i, g, o.stem, f),
        o.companionStem !== o.stem && be(i, g, o.companionStem, f));
    }
    return {
      byGong: e,
      byDoor: r,
      byGod: a,
      byStar: t,
      byHeavenStem: i,
      byEarthStem: u,
      repeatedEarthStems: m,
      repeatedHeavenStems: g,
      repeatedDoors: s,
    };
  }
  function Tn(n, e) {
    return n.byGong[fe[e]];
  }
  function se(n, e, t) {
    let r = n.byEarthStem[t];
    return r && Be(r, e) ? r : n.repeatedEarthStems[t]?.find((a) => Be(a, e));
  }
  var A = {
    qiNames: { 乙: "乙奇（日奇）", 丙: "丙奇（月奇）", 丁: "丁奇（星奇）" },
    qiStemHeads: { 戊: "甲子", 庚: "甲申", 己: "甲戌", 辛: "甲午", 壬: "甲辰", 癸: "甲寅" },
    qiInstruments: {
      乙: { stems: "己辛", heads: "甲戌/甲午" },
      丙: { stems: "戊庚", heads: "甲子/甲申" },
      丁: { stems: "壬癸", heads: "甲辰/甲寅" },
    },
    qiRoaming: {
      乙: { 己: ["甲戌", "甲午", "辛"], 辛: ["甲午", "甲戌", "己"] },
      丙: { 戊: ["甲子", "甲申", "庚"], 庚: ["甲申", "甲子", "戊"] },
      丁: { 壬: ["甲辰", "甲寅", "癸"], 癸: ["甲寅", "甲辰", "壬"] },
    },
    goodDoors: ["开门", "休门", "生门"],
    badDoors: ["伤门", "死门", "惊门"],
    goodGods: ["值符", "六合", "九天", "太阴"],
    badGods: ["白虎", "玄武", "螣蛇"],
    QIMEN_HARM_DOORS: ["死门", "惊门", "伤门", "杜门"],
    QIMEN_TOP_GOOD_PATTERNS: ["青龙返首", "飞鸟跌穴"],
    QIMEN_PASSIVE_GOOD_NAMES: ["宫生门", "门生宫"],
    QIMEN_SAN_QI: ["乙", "丙", "丁"],
    insightTemplates: [
      { key: "tags", level: "风险", text: "该宫带有{0}，行事阻滞和牵制较明显。" },
      { key: "difficult", level: "风险", text: "{0}同宫，宜防阻力、口舌或反复。" },
      { key: "zhiFu", level: "关注", text: "值符落{0}，是当前局的核心观察位。" },
      { key: "zhiShi", level: "关注", text: "值使（{0}）在{1}，是本局主事门，需结合宫内条件判断。" },
      { key: "supportive", level: "有利", text: "{0}同宫，可作为推进、求助或争取资源的优先方位。" },
    ],
    globalConstraints: [
      { flag: "isWuBuYuShi", text: "五不遇时：时干克日干，全盘吉格均受全局压制，谋事易阻滞反复" },
      { tags: ["星伏吟", "门伏吟"], text: "{0}：全盘吉格发动迟缓、停滞难进，利守不利急攻" },
      { tags: ["星反吟", "门反吟"], text: "{0}：全盘吉格易成败反复、多变难稳" },
      { flag: "isShiGanRuMu", text: "时干入墓：时局整体气机收敛受困，全盘吉格力量打折" },
      { flag: "isRiGanRuMu", text: "日干入墓：日局整体气机受困，全盘吉格力量打折" },
    ],
    auspiciousTags: ["三奇得吉门", "三奇得", "三奇得使", "宝鉴三奇得使", "三奇游六仪"],
    counterQi: ["青龙逃走", "荧入太白", "朱雀投江", "日奇入雾", "白虎猖狂", "太白入荧", "螣蛇夭矫"],
    relationFallbacks: [
      "当前各宫吉格未检出同宫击刑、门迫、入墓、空亡或凶门冲突。",
      "当前九宫未检出同宫凶格或门迫。",
      "未命中五不遇时、伏吟、反吟或干支入墓全局制约。",
    ],
  };
  var We = {
    exact: {
      星伏吟: "九星回原位，事情多原地盘旋、推进偏慢。",
      星反吟: "九星临对冲宫，局势波动较大，易反复。",
      门伏吟: "人盘各门回原位，事项推进迟滞，宜耐心等待。",
      门反吟: "人盘各门落反吟位，节奏多突变，计划易临时调整。",
    },
    details: [
      { prefixes: ["门迫"], summary: "门克宫，该宫事项易受压制，行动阻力偏大。" },
      { prefixes: ["击刑"], summary: "{0}落击刑位，主压力、掣肘或规章束缚，宜谨慎行事。" },
      {
        prefixes: ["入墓"],
        summary: "{0}入墓宫，主能量被困、事情停滞或难以施展，宜等待时机或寻求突破。",
      },
      {
        prefixes: ["三奇得吉门（", "三奇得（"],
        summary: "三奇与开休生吉门同宫，主该宫方位得奇门会合之助，可借助该方位推进事项。",
      },
      {
        prefixes: ["符使同宫"],
        summary: "值符与值使同宫，力量高度集中，专注之事易出成果，但也需注意过于偏执。",
      },
      { prefixes: ["宝鉴三奇得使"], summary: "值使吉门加临三奇，关键入口与关键资源重合，谋事更有利。" },
      {
        prefixes: ["三奇得使"],
        summary: "三奇加特定六甲旬首所遁六仪，得使相助，所谋之事有贵人暗助，宜主动把握。",
      },
      {
        prefixes: ["三奇游六仪"],
        summary: "当旬值符所带六仪加到地盘三奇，主资源转换成助力，适合请托、协商和争取机会。",
      },
      {
        prefixes: ["马星"],
        summary: "驿马所在宫提示移动、变动或远行线索，是否加速需结合值符、值使和用事宫位。",
      },
    ],
  };
  var In = {
    乙乙: {
      name: "日奇伏刑",
      type: "bad",
      summary: "乙为日奇，乙乙重逢为日奇伏刑格，主才名受困、求名不利。",
    },
    乙丙: {
      name: "奇仪得顺",
      type: "neutral",
      summary: "乙加地盘丙为奇仪得顺格，逢吉星有迁官之兆，但问夫妻事主离别之忧。",
    },
    乙丁: {
      name: "奇仪相佐",
      type: "good",
      summary: "乙奇加地盘丁奇为奇仪相佐格，木火相生，最利文书、考试与谋划，百事可为。",
    },
    乙戊: {
      name: "阴中返阳",
      type: "bad",
      summary: "乙加地盘甲为阴中返阳；排盘时以甲子戊代甲，故乙加地盘戊按此格论。",
    },
    乙己: {
      name: "日奇入雾",
      type: "bad",
      summary: "乙为日奇（太阳），己为地户土雾，日入雾中，主被遮蔽、才能难伸。",
    },
    乙庚: {
      name: "日奇受刑",
      type: "bad",
      summary: "乙加地盘庚为日奇受刑，主争财成讼，财事、合约和权益争夺易起纠纷。",
    },
    乙辛: {
      name: "青龙逃走",
      type: "bad",
      summary: "乙为青龙日奇，辛为白虎，金克木，青龙受制而逃，主破败损失。",
    },
    乙壬: {
      name: "万事皆屯",
      type: "bad",
      summary: "乙加地盘壬为万事皆屯，主事务停滞不前，阳人失财，阴人有病。",
    },
    乙癸: { name: "日入天网", type: "bad", summary: "乙加地盘癸为日入天网，主官事破财，万事破伤。" },
    丙乙: {
      name: "月奇浮云",
      type: "good",
      summary: "丙加地盘乙为月奇浮云，主印信可陈，公私利亨，百事称心。",
    },
    丙丙: {
      name: "月奇勃格",
      type: "bad",
      summary: "丙加地盘丙为月奇勃格，主两重文书皆遭障格，门逆财亡，门顺虚迫。",
    },
    丙丁: {
      name: "奇入朱雀",
      type: "neutral",
      summary: "丙加地盘丁为奇入朱雀，主文书亨通，贵占权握，常人衣禄退剥。",
    },
    丙戊: {
      name: "飞鸟跌穴",
      type: "good",
      summary: "丙为朱雀飞鸟，戊为土穴金窟，飞鸟归巢，百事顺遂。",
    },
    丙己: { name: "火孛入刑", type: "bad", summary: "丙加地盘己为火孛入刑，主文书不来，刑名官非受阻。" },
    丙庚: {
      name: "荧入太白",
      type: "bad",
      summary: "丙为荧惑（火星），庚为太白（金星），火克金，荧入太白，主贼盗破财。",
    },
    丙辛: {
      name: "月精合佑",
      type: "good",
      summary: "丙加地盘辛为月精合佑，主久病得救，文状入官亦能成就。",
    },
    丙壬: {
      name: "孛乱来临",
      type: "bad",
      summary: "丙加地盘壬为孛乱来临，主文讼公庭，庶人流离，贵人失名。",
    },
    丙癸: {
      name: "华盖孛师",
      type: "bad",
      summary: "丙加地盘癸为华盖孛师，主词讼灾祸相随，后势仍有转圜。",
    },
    丁乙: { name: "为人遁", type: "good", summary: "丁加地盘乙为人遁，主喜庆非常，荐论改禄受权。" },
    丁丙: {
      name: "加中复奇",
      type: "neutral",
      summary: "丁加地盘丙为加中复奇，主口舌跷蹊，贵招官禄，常人防刑。",
    },
    丁丁: {
      name: "奇入太阴",
      type: "good",
      summary: "丁加地盘丁为奇入太阴，主文书可至，两重文意，凡百遂心。",
    },
    丁戊: {
      name: "青龙得光",
      type: "good",
      summary: "丁加地盘戊为青龙得光，主贵人迁职，常人得良，喜美非常。",
    },
    丁己: {
      name: "火入勾神",
      type: "bad",
      summary: "丁加地盘己为火入勾神，主文状词凶，私中有私，往则刑名。",
    },
    丁庚: {
      name: "织女寻牛",
      type: "bad",
      summary: "丁加地盘庚为织女寻牛，主私情冤仇，阴人无理，刑禁官囚。",
    },
    丁辛: {
      name: "朱雀入狱",
      type: "bad",
      summary: "丁加地盘辛为朱雀入狱，主官人刑囚剥落，常人枷锁受制。",
    },
    丁壬: {
      name: "丁壬化木",
      type: "good",
      summary: "丁加地盘壬为丁壬化木，主财利得多，贵人赐禄，文状平和。",
    },
    丁癸: {
      name: "朱雀投江",
      type: "bad",
      summary: "丁为朱雀星奇，癸为江河之水，水克火，朱雀入水而灭，主文书消息断绝。",
    },
    戊乙: {
      name: "青龙入云",
      type: "good",
      summary: "六甲加乙为青龙入云，三奇门交则名誉、文书、后继之喜可成。",
    },
    戊丙: {
      name: "青龙返首",
      type: "good",
      summary: "戊为青龙天乙，丙为月奇朱雀，丙火生戊土，龙回之首，百事吉昌。",
    },
    戊丁: {
      name: "青龙耀明",
      type: "good",
      summary: "六甲加丁为青龙耀明，三门合吉，宜谒贵人、改官迁职，主名声显达。",
    },
    戊戊: {
      name: "青龙出地",
      type: "good",
      summary: "六甲加甲为青龙出地；排盘时以甲子戊代甲，故戊加地盘戊按此格论，主喜信财至。",
    },
    戊己: {
      name: "贵人入狱",
      type: "bad",
      summary:
        "甲子戊加地盘己为贵人入狱（别称青龙合灵），主公私皆不利、易受掣肘套牢，须得吉门吉星或三奇方有缓机。",
    },
    戊庚: {
      name: "青龙符格",
      type: "bad",
      summary: "六甲加庚为青龙符格，起咎成凶，即使星吉门顺亦宜静默。",
    },
    戊辛: {
      name: "青龙失惊",
      type: "neutral",
      summary: "六甲加辛为青龙失惊，门中一合可顺心，凶星上立则财利亡倾。",
    },
    戊壬: {
      name: "青龙网罗",
      type: "bad",
      summary: "六甲加壬为青龙网罗，阴私事多灾祸，阳动求事也主诡谲不和。",
    },
    戊癸: {
      name: "青龙华盖",
      type: "neutral",
      summary: "六甲加癸为青龙华盖，门合吉星则无灾，逢伤死门则阴私牵连。",
    },
    己乙: {
      name: "墓入不明",
      type: "bad",
      summary: "己加地盘乙为墓入不明，星门合吉尚可平稳，不合则事难成。",
    },
    己丙: {
      name: "孛师",
      type: "neutral",
      summary: "己加地盘丙为孛师，阳人可得宣赐爵禄，阴人则忌奸乱乘违。",
    },
    己丁: { name: "奇入墓", type: "bad", summary: "己加地盘丁为奇入墓，主文书诉讼先有理、后受惩。" },
    己戊: {
      name: "伏格青龙",
      type: "neutral",
      summary: "己加地盘甲（甲遁戊）为伏格青龙，门合吉星则财利隆，门逆凶星则所干成空。",
    },
    己己: {
      name: "地户逢鬼",
      type: "bad",
      summary: "己加地盘己为地户逢鬼，主阴信难明，远近消息真假难委。",
    },
    己庚: {
      name: "刑格返名",
      type: "bad",
      summary: "己加地盘庚为刑格返名，主阴私发用、阳人宜静，刑禁官囚之象。",
    },
    己辛: {
      name: "魂神入墓",
      type: "bad",
      summary: "己加地盘辛为魂神入墓，主家中阴事、惊忧入户，小口灾遇。",
    },
    己壬: {
      name: "刑网高张",
      type: "bad",
      summary: "己加地盘壬为刑网高张，主阴人奸恶、阳人遭伤，门迫星凶则两伤。",
    },
    己癸: {
      name: "地刑玄武",
      type: "bad",
      summary: "己加地盘癸为地刑玄武，主灾病沉吟，星门虽扶亦多疾苦。",
    },
    庚乙: {
      name: "日合六格",
      type: "neutral",
      summary: "庚加地盘乙为日合六格，主百事安然，但须缄默谨慎，门星乘凶则官事刑迫。",
    },
    庚丙: {
      name: "太白入荧",
      type: "bad",
      summary: "庚为太白（金星），丙为荧惑（火星），火克金，太白受制于荧惑，主客来欺主。",
    },
    庚丁: {
      name: "亭亭",
      type: "bad",
      summary: "庚加地盘丁名为亭亭，主文状争论、私匿之情，门符逆背则词讼难成。",
    },
    庚戊: {
      name: "刑青龙格",
      type: "neutral",
      summary: "庚加地盘甲为刑青龙格；排盘时以甲子戊代甲，故庚加地盘戊按此格论。",
    },
    庚己: {
      name: "刑格",
      type: "bad",
      summary: "庚为太白刑杀之神，己为地户阴私，金土相遇，主刑罚官非、身体伤害。",
    },
    庚庚: {
      name: "太白",
      type: "bad",
      summary: "庚加地盘庚为太白，主官事并发、狱禁牵连，凶期百日而后或有舒情。",
    },
    庚辛: {
      name: "干格白虎",
      type: "bad",
      summary: "庚加地盘辛为干格白虎，主道路伤亡、失伴难休，客主之势多有争执。",
    },
    庚壬: {
      name: "小格",
      type: "bad",
      summary: "庚为太白阻隔之神，壬为玄武水势，庚临壬为小格，主阻隔迁延。",
    },
    庚癸: {
      name: "大格",
      type: "bad",
      summary: "庚为太白阻隔之神，癸为螣蛇天网，金入水乡，主大凶、出行阻隔。",
    },
    辛乙: {
      name: "白虎猖狂",
      type: "bad",
      summary: "辛为白虎，乙为青龙，金克木，白虎势盛而猖狂，主争斗破坏。",
    },
    辛丙: {
      name: "干合荧惑",
      type: "bad",
      summary: "辛加地盘丙为干合荧惑，主文状虚词、竞争财物，门星不合则暗昧屈厄。",
    },
    辛丁: {
      name: "狱神入奇",
      type: "neutral",
      summary: "辛加地盘丁为狱神入奇，主远行经商利倍得迟，门星不吉则夫妇分离。",
    },
    辛戊: {
      name: "龙困遭伤",
      type: "bad",
      summary: "辛加地盘甲为龙困遭伤；排盘时以甲子戊代甲，故辛加地盘戊按此格论。",
    },
    辛己: {
      name: "刑狱之格",
      type: "bad",
      summary: "辛加地盘己为刑狱之格，主奴婢欺主、先自刑克，门吉星强方可虚成。",
    },
    辛庚: {
      name: "白虎伤格",
      type: "bad",
      summary: "辛加地盘庚为白虎伤格，主争夺、酒色是非，星合门凶则丑声难塞。",
    },
    辛辛: {
      name: "狱入自刑",
      type: "bad",
      summary: "辛加地盘辛为狱入自刑，主自我牵制，阴人求财可喜，阳主动用多有灾害。",
    },
    辛壬: {
      name: "蛇入狱刑",
      type: "bad",
      summary: "辛加地盘壬为蛇入狱刑，主两男争女、讼逼难停，门符合吉亦有刑责余波。",
    },
    辛癸: {
      name: "直格华盖",
      type: "good",
      summary: "辛加地盘癸为直格华盖，阴人用之无灾无害，吉门吉星则阳人得财有喜。",
    },
    壬乙: {
      name: "小蛇",
      type: "neutral",
      summary: "壬加地盘乙格名小蛇，阴人伏灾，阳人伤嗟，孕生贵子，禄马光华。",
    },
    壬丙: {
      name: "蛇入冶炉",
      type: "bad",
      summary: "壬加地盘丙为蛇入冶炉，主词讼争端、空事无图，遇刑禁则出而招徒。",
    },
    壬丁: {
      name: "干合蛇刑",
      type: "neutral",
      summary: "壬加地盘丁为干合蛇刑，主文书财喜，宜阴人，贵人官禄，常人平平。",
    },
    壬戊: {
      name: "蛇化为龙",
      type: "good",
      summary: "壬加地盘甲为蛇化为龙；排盘时以甲子戊代甲，故壬加地盘戊按此格论。",
    },
    壬己: {
      name: "蛇凶入狱",
      type: "bad",
      summary: "壬加地盘己为蛇凶入狱，主大祸将成、夫妻不睦，若有刑象则罪责牵连。",
    },
    壬庚: {
      name: "太白骑蛇",
      type: "bad",
      summary: "壬加地盘庚为太白骑蛇，刑狱公明，好分正邪，如逢伤死则刑戮无差。",
    },
    壬辛: {
      name: "螣蛇格干",
      type: "bad",
      summary: "壬加地盘辛为螣蛇格干，符门虽吉亦不可安，谋事内生欺瞒。",
    },
    壬壬: {
      name: "地网四张",
      type: "bad",
      summary: "壬为地网，双壬重逢如地网四张，主沉沦停滞、陷入僵局。",
    },
    壬癸: {
      name: "螣蛇飞空",
      type: "bad",
      summary: "壬加地盘癸为螣蛇飞空，主家不和睦、私情牵连，星门俱吉则信息可通。",
    },
    癸乙: {
      name: "华盖逢星",
      type: "neutral",
      summary: "癸加地盘乙为华盖逢星，贵人主宠禄权位，常人主怪异口舌。",
    },
    癸丙: {
      name: "盖遇孛师",
      type: "neutral",
      summary: "癸加地盘丙为盖遇孛师，贵人受官，小人得依，占文状可得门眉。",
    },
    癸丁: {
      name: "螣蛇夭矫",
      type: "bad",
      summary: "癸为螣蛇阴水，丁为星奇之火，水克火，蛇遇火而夭矫不安，主虚惊怪异。",
    },
    癸戊: {
      name: "罗网青龙",
      type: "neutral",
      summary: "癸加地盘甲为罗网青龙；排盘时以甲子戊代甲，故癸加地盘戊按此格论。",
    },
    癸己: {
      name: "华盖地户",
      type: "neutral",
      summary: "癸加地盘己为华盖地户，主阴人问夫、求至居住，门顺入室，门逆夫殆。",
    },
    癸庚: {
      name: "大格飞名",
      type: "neutral",
      summary: "癸加地盘庚为大格飞名，只宜上官握柄，公事得迟，钱财则有争。",
    },
    癸辛: {
      name: "狱入天牢",
      type: "bad",
      summary: "癸加地盘辛为狱入天牢，主军吏遭系、罪恐难逃，门吉星吉则虚禁无劳。",
    },
    癸壬: {
      name: "复见螣蛇",
      type: "bad",
      summary: "癸加地盘壬为复见螣蛇，主家不和、离散与私情牵连，星门俱吉则信息可通。",
    },
    癸癸: { name: "天网四张", type: "bad", summary: "癸为天网，双癸重逢如天网四张，主困厄至极、大凶。" },
  };
  var Rt = In;
  function X(n, e) {
    return Rt[n + e];
  }
  var L = A.qiNames,
    Pt = A.qiStemHeads,
    At = A.qiInstruments,
    Gt = A.qiRoaming,
    Hn = new Set(A.goodDoors),
    co = new Set(A.badDoors),
    go = new Set(A.goodGods),
    lo = new Set(A.badGods);
  function Mn(
    {
      zhiFu: n,
      zhiShi: e,
      zhiShiLandingPalace: t,
      jiuGongGe: r,
      activeGanForFind: a,
      activeGanLabel: i,
      horsePalace: u,
      horsePalaceName: g,
    },
    m = k(r),
  ) {
    let s = [];
    if (!H.includes(n)) throw new Error(`值符星 "${n}" 无法识别。`);
    let c = H.map((o, p) => {
      let y = m.byStar[o],
        R = o === "天禽" && y?.tianPan.companionStar === o ? H.indexOf(y.tianPan.star) + 1 : 0;
      return { home: R > 0 ? R : p + 1, landing: y?.gong };
    });
    c.every((o) => o.landing === o.home)
      ? s.push("星伏吟")
      : c.every((o) => o.landing === (Se(o.home) ?? o.home)) && s.push("星反吟");
    let d = e === "中门" ? 5 : ae[e];
    if (!d) throw new Error(`值使门 "${e}" 无法识别。`);
    if (r.some((o) => o.renPan.door === "中门")) {
      let o = r.map(({ gong: p, renPan: y }) => ({
        home: y.door === "中门" ? 5 : ae[y.door],
        landing: p,
      }));
      o.every(({ home: p, landing: y }) => y === p)
        ? s.push("门伏吟")
        : o.every(({ home: p, landing: y }) => y === (Se(p) ?? p)) && s.push("门反吟");
    } else t === d ? s.push("门伏吟") : t === Se(d) && s.push("门反吟");
    for (let o of r)
      o.renPan.door && $(Nn(o.renPan.door), o.element) && s.push(`门迫（${o.name}${o.renPan.door}）`);
    let S = m.byHeavenStem[a];
    for (let o of S ? [S, ...(m.repeatedHeavenStems[a] ?? [])] : [])
      (he[a] === o.gong && s.push(`击刑（${i}${a}落${o.name}）`),
        oe[a]?.palace === o.gong && s.push(`入墓（${i}${a}落${o.name}）`));
    for (let o of r)
      if (Hn.has(o.renPan.door))
        for (let p of ie(o)) L[p] && s.push(`三奇得吉门（${L[p]}合${o.renPan.door}于${o.name}）`);
    if (Hn.has(e)) {
      let o = m.byDoor[e],
        p = o && L[o.diPan.stem] ? o : m.repeatedDoors[e]?.find((y) => L[y.diPan.stem]);
      p && s.push(`宝鉴三奇得使（值使${e}加地盘${L[p.diPan.stem]}于${p.name}）`);
    }
    let f = m.byStar[n],
      l = m.byDoor[e];
    f && l && f.gong === l.gong && s.push(`符使同宫（值符${n}与值使${e}同落${f.name}）`);
    for (let o of r)
      for (let p of ie(o)) {
        let y = At[p],
          R = o.diPan.stem,
          b = R ? X(p, R) : void 0;
        if (y && y.stems.includes(R) && b?.type !== "bad") {
          let h = Pt[R] ?? y.heads;
          s.push(`三奇得使（${L[p]}加${h}所遁${R}于${o.name}）`);
        }
      }
    if (f) {
      let o = f.diPan.stem,
        p = ye(f, n) || "",
        y = Gt[o]?.[p],
        b = !!((p && o ? X(p, o) : void 0)?.type === "bad" && p in P && o in P && $(P[p], P[o]));
      y &&
        !b &&
        s.push(`三奇游六仪（${y[0]}${p}值符加${L[o] || `${o}奇`}于${f.name}，游于${y[0]}${p}）`);
    }
    if (u !== void 0) {
      let o = m.byGong[u];
      o && s.push(`马星（驿马落${g || o.name}）`);
    }
    return s;
  }
  var Tt = We.exact;
  function On(n) {
    return n.map((e) => {
      let t =
          Tt[e] ??
          We.details.find(({ prefixes: a }) => a.some((i) => e.startsWith(i)))?.summary ??
          "需结合全局继续参看。",
        r = e.match(/^[击刑入墓]+（(年干|月干|日干|时干)/u)?.[1] ?? "主动干";
      return { tag: e, summary: N(t, [r]) };
    });
  }
  var po = A.insightTemplates.map(({ key: n, level: e, text: t }) => ({
    when: ({ values: r }) => r[n] !== void 0,
    produce: ({ palace: { gong: r, name: a }, values: i }) => ({
      gong: r,
      name: a,
      level: e,
      summary: N(t, i[n]),
    }),
  }));
  var fo = new Set(A.QIMEN_HARM_DOORS),
    ho = new Set(A.QIMEN_TOP_GOOD_PATTERNS),
    yo = new Set(A.QIMEN_PASSIVE_GOOD_NAMES),
    So = new Set(A.QIMEN_SAN_QI);
  var F = {
    auspiciousDoors: ["开门", "休门", "生门"],
    xunHeads: ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"],
    jiaGods: ["九地", "太阴", "六合"],
    controlStems: ["丁", "己", "癸"],
    thingStems: ["乙", "丁", "己"],
  };
  var E = {
    threeQiRules: {
      乙: {
        name: "日奇",
        display: "日奇·柔顺协商",
        risePalaces: [3, 4],
        aidKey: "riQiDeShi",
        aids: [
          ["己", "甲戌"],
          ["辛", "甲午"],
        ],
        tomb: { key: "yiRuMu", branch: "未", gong: 2, result: "主协商不力" },
        pressure: { key: "yiShouZhi", palaces: [6, 7], reason: "木入金乡", result: "主协商文书受制" },
      },
      丙: {
        name: "月奇",
        display: "月奇·光明显达",
        risePalaces: [9],
        aidKey: "yueQiDeShi",
        aids: [
          ["戊", "甲子"],
          ["庚", "甲申"],
        ],
        tomb: { key: "bingRuMu", branch: "戌", gong: 6, result: "主展示不显" },
        pressure: { key: "bingShouZhi", palaces: [1], reason: "火入水乡", result: "主展示表达受制" },
      },
      丁: {
        name: "星奇",
        display: "星奇·精细暗助",
        risePalaces: [7],
        aidKey: "xingQiDeShi",
        aids: [
          ["壬", "甲辰"],
          ["癸", "甲寅"],
        ],
        tomb: { key: "dingRuMu", branch: "丑", gong: 8, result: "主智不展" },
        pressure: { key: "dingShouZhi", palaces: [1], reason: "火入水乡", result: "主暗助文书受制" },
      },
    },
    sanZhaGodConfig: {
      太阴: {
        key: "zhenZha",
        name: "真诈",
        summary: "三奇、吉门、太阴同宫，乃真诈之格，主隐蔽得助、柔性成事。",
      },
      九地: {
        key: "zhongZha",
        name: "重诈",
        summary: "三奇、吉门、九地同宫，乃重诈之格，主伏藏蓄势、稳中取利。",
      },
      六合: {
        key: "xiuZha",
        name: "休诈",
        summary: "三奇、吉门、六合同宫，乃休诈之格，主和合调停、协作成事。",
      },
    },
    temporalRules: [
      {
        field: "yearGanZhi",
        label: "岁干",
        heaven: "庚",
        key: "suiGe",
        name: "岁格",
        detail: "合“六庚加岁干为岁格”，主事有阻格。",
      },
      {
        field: "monthGanZhi",
        label: "月干",
        heaven: "庚",
        key: "yueGe",
        name: "月格",
        detail: "合“六庚加月干为月格”，主事有阻格。",
      },
      {
        field: "hourGanZhi",
        label: "时干",
        heaven: "庚",
        key: "shiGe",
        name: "时格",
        detail: "合“六庚加时干为时格”，主事有阻格。",
      },
      {
        field: "yearGanZhi",
        label: "岁干",
        heaven: "丙",
        key: "suiGanBoGe",
        name: "岁干勃格",
        detail: "合“丙奇临岁干名为勃格”，主纲纪紊乱、行动逆乱。",
      },
      {
        field: "monthGanZhi",
        label: "月干",
        heaven: "丙",
        key: "yueGanBoGe",
        name: "月干勃格",
        detail: "合“丙奇临月干名为勃格”，主纲纪紊乱、行动逆乱。",
      },
      {
        field: "dayGanZhi",
        label: "日干",
        heaven: "丙",
        key: "riGanBoGe",
        name: "日干勃格",
        detail: "合“丙奇临日干名为勃格”，主纲纪紊乱、行动逆乱。",
      },
      {
        field: "hourGanZhi",
        label: "时干",
        heaven: "丙",
        key: "shiGanBoGe",
        name: "时干勃格",
        detail: "合“丙奇临时干名为勃格”，主纲纪紊乱、行动逆乱。",
      },
      {
        field: "hourGanZhi",
        label: "时干",
        heaven: "壬",
        key: "diLuoZheBi",
        name: "地罗遮蔽",
        detail: "合“六壬临时干”为地罗遮蔽，亦称地网，主前路遮障、行动受困。",
      },
    ],
    wuHeHourStemByDayStem: {
      甲: "己",
      己: "甲",
      乙: "庚",
      庚: "乙",
      丙: "辛",
      辛: "丙",
      丁: "壬",
      壬: "丁",
      戊: "癸",
      癸: "戊",
    },
    tianFuShiMap: {
      甲: "己巳",
      己: "己巳",
      乙: "甲申",
      庚: "甲申",
      丙: "甲午",
      辛: "甲午",
      丁: "甲辰",
      壬: "甲辰",
      戊: "甲寅",
      癸: "甲寅",
    },
    dun: {
      生门: [
        {
          key: "tianDun",
          name: "天遁",
          heaven: "丙",
          earth: ["丁", "戊"],
          summary: "生门、丙奇、地盘{2}同宫，乃天遁之格，主上升机会与天助。",
        },
        {
          key: "shenDun",
          name: "神遁",
          heaven: "丙",
          god: "九天",
          summary: "生门、丙奇、九天同宫，乃神遁之格，主神助、机缘自显、谋为成功。",
        },
        {
          key: "huDun",
          name: "虎遁",
          heaven: "辛",
          gong: 8,
          summary: "辛见{1}落艮八宫，乃虎遁之格，主威严稳固、资源回归。",
        },
        {
          key: "huDun",
          name: "虎遁",
          earth: "辛",
          gong: 8,
          summary: "辛见{1}落艮八宫，乃虎遁之格，主威严稳固、资源回归。",
        },
        {
          key: "huDun",
          name: "虎遁",
          heaven: "乙",
          gong: 8,
          summary: "生门、乙奇落艮八宫，乃虎遁之格，主威严稳固、资源回归。",
        },
      ],
      开门: [
        {
          key: "diDun",
          name: "地遁",
          heaven: "乙",
          earth: "己",
          summary: "开门、乙奇、地盘己同宫，乃地遁之格，主稳健长远、地利相助。",
        },
        {
          key: "guiDun",
          name: "鬼遁",
          heaven: "乙",
          god: "九地",
          summary: "乙奇、九地与{1}同宫，乃鬼遁之格，主暗中操作、私下成事。",
        },
        {
          key: "longDun",
          name: "龙遁",
          heaven: "乙",
          earth: "癸",
          summary: "乙癸同宫见{1}于{0}，乃龙遁之格，主深藏蓄势、暗助得力。",
        },
        {
          key: "fengDun",
          name: "风遁",
          heaven: "乙",
          gong: 4,
          summary: "开门、乙奇落巽四宫，乃风遁之格，主消息流通、文书传递。",
        },
        {
          key: "yunDun",
          name: "云遁",
          heaven: "乙",
          earth: "辛",
          summary: "开门、天盘乙奇加地盘辛，乃云遁之格，主升迁、求职、上行通达。",
        },
        {
          key: "yunDun",
          name: "云遁",
          heaven: "乙",
          gong: 1,
          summary: "开门、乙奇落坎一宫，乃云遁之格，主升迁、求职、上行通达。",
        },
      ],
      休门: [
        {
          key: "renDun",
          name: "人遁",
          heaven: "丁",
          god: "太阴",
          summary: "休门、太阴、丁奇同宫，乃人遁之格，主低调得人和、暗中得助。",
        },
        {
          key: "guiDun",
          name: "鬼遁",
          heaven: "丁",
          god: "九地",
          summary: "丁奇、九地与休门同宫，乃鬼遁之格，主暗中操作、私下成事。",
        },
        {
          key: "longDun",
          name: "龙遁",
          heaven: "乙",
          earth: "癸",
          summary: "乙癸同宫见{1}于{0}，乃龙遁之格，主深藏蓄势、暗助得力。",
        },
        {
          key: "longDun",
          name: "龙遁",
          heaven: "乙",
          gong: 1,
          summary: "休门、乙奇落坎一宫，乃龙遁之格，主深藏蓄势、暗助得力。",
        },
        {
          key: "huDun",
          name: "虎遁",
          heaven: "辛",
          gong: 8,
          summary: "辛见{1}落艮八宫，乃虎遁之格，主威严稳固、资源回归。",
        },
        {
          key: "huDun",
          name: "虎遁",
          earth: "辛",
          gong: 8,
          summary: "辛见{1}落艮八宫，乃虎遁之格，主威严稳固、资源回归。",
        },
      ],
      杜门: [
        {
          key: "guiDun",
          name: "鬼遁",
          heaven: "乙",
          god: "九地",
          summary: "乙奇、九地与{1}同宫，乃鬼遁之格，主暗中操作、私下成事。",
        },
        {
          key: "fengDun",
          name: "风遁",
          heaven: "乙",
          gong: 4,
          summary: "乙奇、杜门落巽四宫，乃风遁之格，主消息流通、文书传递。",
        },
      ],
    },
    patterns: {
      baoJianSanQiDeShi: {
        name: "宝鉴三奇得使",
        tone: "good",
        summary:
          "值使{0}为三吉门，加临地盘{1}奇于{2}，合《奇门宝鉴御定》“得三吉门、直使加奇”为三奇得使，谋为尤利。",
      },
      sanQiYouLiuYi: {
        name: "三奇游六仪",
        tone: "good",
        summary: "{0}{1}值符加地盘{2}奇于{3}，{4}游于{0}{1}，合“三奇游六仪”之格；古法主百事可为。{7}",
      },
      tianJia: {
        name: "天假",
        tone: "good",
        summary: "景门、{0}奇、{1}同宫于{2}，合天假（一作天诈）之格，主进谒干贵、消息通达。",
      },
      diJia: {
        name: "地假",
        tone: "good",
        summary: "杜门、{0}、{1}同宫于{2}，合地假之格，主伏藏逃避、潜伏蓄势。",
      },
      renJia: { name: "人假", tone: "good", summary: "壬、惊门{0}于{1}，合人假之格，主掩捕追寻。" },
      wuJia: { name: "物假", tone: "good", summary: "{0}，合物假之格，主阴私谋密、暗中筹划。" },
      guiJia: {
        name: "鬼假",
        tone: "good",
        summary: "死门、{0}、九地同宫于{1}，合鬼假之格，主安葬荐度、处理沉滞旧事。",
      },
      shenJia: {
        name: "神假",
        tone: "good",
        summary: "六庚、伤门到巽四宫于{0}，合神假之格，主私行得便、间谋可用。",
      },
      shengDian: { name: "{0}奇升殿", tone: "good", summary: "{0}入{1}，{2}升殿得位。" },
      fuShiTongGong: {
        name: "符使同宫",
        tone: "good",
        summary: "值符{0}与值使{1}同落{2}，乃符使同宫之格，事情有极强的集中力量。",
      },
      xiangZuo: {
        name: "相佐",
        tone: "good",
        summary: "值符{0}加地盘{1}于{2}，合“符加丙丁为相佐”，主助力相辅。",
      },
      tianYiFeiGongGe: {
        name: "天乙飞宫格",
        tone: "bad",
        summary: "值符{0}所携{1}加地盘庚于{2}，名天乙飞宫格，亦名天乙行符与太白格，主值符力量被冲。",
      },
      tianYiFuGongGe: {
        name: "天乙伏宫格",
        tone: "bad",
        summary: "天盘庚加地盘值符{0}所携{1}于{2}，名天乙伏宫格，亦名天乙留符格，主贵人受困。",
      },
      gengZhiFuBoGe: {
        name: "勃格",
        tone: "bad",
        summary: "天盘丙加地盘直符庚于{0}，值符{1}携六庚，名勃格，主纲纪紊乱、勃逆难成。",
      },
      gengZhiFuGeBo: {
        name: "格勃",
        tone: "bad",
        summary: "值符{0}携六庚加地盘丙于{1}，名飞勃，亦为格勃；古法忌把六庚值符临丙误作吉格。",
      },
      dayFuGan: {
        name: "伏干格",
        tone: "bad",
        summary: "天盘庚加日干{0}{1}于{2}，合“六庚加日干为伏干格”，主日事受太白阻隔。",
      },
      dayFeiGan: {
        name: "飞干格",
        tone: "bad",
        summary: "日干{0}{1}加地盘庚于{2}，合“日干加六庚为飞干格”，主日事反临太白，主客两伤。",
      },
      yunvShoumen: {
        name: "玉女守门",
        tone: "good",
        summary:
          "值使{0}加地盘丁奇于{1}，合《奇门宝鉴御定》“地盘六丁守直使之门”为玉女守门，亦称守户；{2}",
      },
    },
    text: {
      zha: "{0}奇、{1}、{2}同宫于{3}，{4}",
      menPo: "{0}克{1}，乃门迫之格，主此宫事务受阻。",
      gongShengMen: "{0}生{1}，此地利助事之象。",
      menShengGong: "{0}生{1}，此事有利该宫方位。",
      deShi: "{0}奇加地盘{1}（{2}所遁）于{3}，乃{4}之格。",
      deShiPlusGoodDoor: "{0}又临吉门{1}，得门得使，双重吉利。",
      qiTomb: "{0}奇入{1}（三奇墓在{2}），{3}，{4}。",
      qiControl: "{0}奇临{1}，{2}，为三奇受制，{3}。",
      punishment: "{0}在{1}击刑（{0}在此宫落于相刑之位），主规则、口舌、文书方面要小心。",
      stemTomb: "{0}在{1}入墓（墓在{2}），主能量收敛、事情停滞或难以施展。",
      stemPair: "天盘{0}加地盘{1}于{2}，{3}",
      temporal: "天盘{0}加{1}于{2}，{3}",
      tianFuShi: "{0}时，合《奇门宝鉴御定》六甲天辅时，主解厄助成、诸事可谋。",
      tianFuShiVariant: "{0}日{1}时，合《遁甲演义》别传天辅时，主解厄助成，但与《宝鉴》六甲天辅时分列。",
      wuHeShi:
        "{0}日{1}时，日干与时干五合，合《奇门宝鉴御定》五合时；其吉与天辅时同，但宜谋和合、隐秘诸事，不宜专作雪冤解释。",
      yunvGoodDoor: "又得{0}三吉门，谋秘密、阴私、宴会和合之事更利。",
      yunvOtherDoor: "{0}非三吉门，偏利秘密、阴私、和合之事，仍需合看门星吉凶。",
    },
  };
  var _e = new Set(F.auspiciousDoors),
    Mt = new Set(F.xunHeads),
    Ot = new Set(F.jiaGods),
    Dt = new Set(F.controlStems),
    wt = new Set(F.thingStems),
    Ct = { ...he },
    ue = new Map(Object.entries(E.threeQiRules)),
    Bt = new Map(Object.entries(E.sanZhaGodConfig)),
    Dn = new Map(
      [...ue].flatMap(([n, e]) =>
        e.aids.map(([t, r], a) => {
          let [i, u] = e.aids[1 - a];
          return [
            n + t,
            {
              rule: e,
              xunShou: r,
              otherStem: i,
              otherXunShou: u,
              xunHeads: e.aids.map(([, g]) => g).join("/"),
            },
          ];
        }),
      ),
    ),
    $t = new Map(Object.entries(E.dun)),
    Lt = E.wuHeHourStemByDayStem,
    vt = E.tianFuShiMap,
    Ut = E.temporalRules;
  function M(n, e, t, r, a) {
    return { key: `pattern:${n}:${a}`, name: e, tone: t, summary: r, palace: a };
  }
  function G(n, e, t, r = n, a) {
    let i = E.patterns[n],
      u = i.tone === "good" ? "good" : "bad";
    return M(r, a ?? i.name, u, N(i.summary, t), e);
  }
  function Wt(n, e, t) {
    let {
        gong: r,
        name: a,
        diPan: { stem: i },
        renPan: { door: u },
        shenPan: { god: g },
      } = n,
      m;
    for (let s of $t.get(u) ?? [])
      s.key === m ||
        (s.gong !== void 0 && s.gong !== r) ||
        (s.heaven && !e.includes(s.heaven)) ||
        (s.god && s.god !== g) ||
        (s.earth && (typeof s.earth == "string" ? i !== s.earth : !s.earth.includes(i))) ||
        (t.push(M(s.key, s.name, "good", N(s.summary, [a, u, i]), r)), (m = s.key));
  }
  function Yt(n, e, t, r) {
    let {
      gong: a,
      name: i,
      diPan: { stem: u },
      renPan: { door: g },
      shenPan: { god: m },
    } = n;
    if (!e.length || !g || !m) return;
    let s = (f, l) => r.push(G(f, a, l)),
      c = g === "杜门" && e.includes("丁") && u === "己" && m === "太阴",
      d = e.find((f) => Dt.has(f)),
      S = e.find((f) => wt.has(f));
    (g === "景门" && t && (m === "九天" || m === "九地") && s("tianJia", [t, m, i]),
      g === "杜门" && d && Ot.has(m) && !c && s("diJia", [d, m, i]),
      g === "惊门" &&
        e.includes("壬") &&
        (a === 2 || m === "九天") &&
        s("renJia", [a === 2 ? "临坤二宫" : `合${m}`, i]),
      (c || (g === "伤门" && m === "六合" && S)) &&
        s("wuJia", [c ? `丁奇、太阴、杜门下临地盘己于${i}` : `${S}、伤门、六合同宫于${i}`]),
      g === "死门" && d && m === "九地" && s("guiJia", [d, i]),
      g === "伤门" && e.includes("庚") && a === 4 && s("shenJia", [i]));
  }
  function Qt(n) {
    let e = {
      dun: [],
      deShi: [],
      zha: [],
      jia: [],
      qiTombs: [],
      qiControl: [],
      doorPressure: [],
      doorGenerating: [],
      punishments: [],
      stemTombs: [],
      stemPairs: [],
    };
    for (let t of n) {
      let {
          gong: r,
          name: a,
          element: i,
          diPan: { stem: u },
          renPan: { door: g },
          shenPan: { god: m },
        } = t,
        s = pe[g],
        c = ie(t),
        d = c.find((l) => ue.has(l)),
        S = _e.has(g),
        f = Bt.get(m);
      if (
        (Wt(t, c, e.dun),
        d && S && f && e.zha.push(M(f.key, f.name, "good", N(E.text.zha, [d, g, m, a, f.summary]), r)),
        Yt(t, c, d, e.jia),
        g && s && i)
      ) {
        let l = `${g}（${s}）`,
          o = `${a}（${i}）`;
        ($(s, i) && e.doorPressure.push(M("menPo", "门迫", "bad", N(E.text.menPo, [l, o]), r)),
          ne(i, s) &&
            e.doorGenerating.push(
              M("gongShengMen", "宫生门", "good", N(E.text.gongShengMen, [o, l]), r),
            ),
          ne(s, i) &&
            e.doorGenerating.push(
              M("menShengGong", "门生宫", "good", N(E.text.menShengGong, [l, o]), r),
            ));
      }
      for (let l of c) {
        let o = ue.get(l),
          p = Dn.get(l + u),
          y = u ? X(l, u) : void 0;
        if (o && p && y?.type !== "bad") {
          let b = `${o.name}得使`;
          (e.deShi.push(M(o.aidKey, b, "good", N(E.text.deShi, [l, u, p.xunShou, a, b]), r)),
            S &&
              e.deShi.push({
                key: `pattern:deShiPlusGoodDoor:${r}:${l}`,
                name: `${b}临吉门`,
                tone: "good",
                summary: N(E.text.deShiPlusGoodDoor, [b, g]),
                palace: r,
              }));
        }
        if (o?.tomb.gong === r) {
          let b = `${o.name}入墓`;
          e.qiTombs.push(
            M(o.tomb.key, b, "bad", N(E.text.qiTomb, [l, a, o.tomb.branch, b, o.tomb.result]), r),
          );
        }
        if (o?.pressure.palaces.includes(r)) {
          let { key: b, reason: h, result: _ } = o.pressure;
          e.qiControl.push(M(b, `${o.name}受制`, "bad", N(E.text.qiControl, [l, a, h, _]), r));
        }
        Ct[l] === r &&
          e.punishments.push(M(`jiXing:${l}`, `${l}击刑`, "bad", N(E.text.punishment, [l, a]), r));
        let R = oe[l];
        (!o &&
          R?.palace === r &&
          e.stemTombs.push({
            key: `pattern:ruMu:${l}:${r}:tian`,
            name: `${l}入墓`,
            tone: "bad",
            summary: N(E.text.stemTomb, [l, a, R.branch]),
            palace: r,
          }),
          y &&
            e.stemPairs.push(
              M(`stemPair:${l}_${u}`, y.name, y.type, N(E.text.stemPair, [l, u, a, y.summary]), r),
            ));
      }
    }
    return e;
  }
  function jt(n, e, t) {
    let { dayStem: r, dayGanZhi: a, hourGanZhi: i } = n,
      u = a ? w(a) : r !== "甲" ? r : void 0;
    if (u) {
      let m = se(e, "庚", u),
        s = se(e, u, "庚"),
        c = r || u,
        d = a?.startsWith("甲") ? `（${a}遁${u}）` : "";
      (m && t.push(G("dayFuGan", m.gong, [c, d, m.name])),
        s && s.gong !== m?.gong && t.push(G("dayFeiGan", s.gong, [c, d, s.name])));
    }
    let g = new Map();
    for (let m of Ut) {
      let s = n[m.field];
      if (!s) continue;
      let c = g.get(s);
      c || ((c = w(s)), g.set(s, c));
      let d = se(e, m.heaven, c);
      if (!d) continue;
      let S = m.label + s.charAt(0) + (s.startsWith("甲") ? `（${s}遁${c}）` : "");
      t.push(M(m.key, m.name, "bad", N(E.text.temporal, [m.heaven, S, d.name, m.detail]), d.gong));
    }
    !r ||
      !i ||
      (Mt.has(i)
        ? t.push({
            key: "pattern:tianFuShi",
            name: "天辅时",
            tone: "good",
            summary: N(E.text.tianFuShi, [i]),
          })
        : vt[r] === i &&
          t.push({
            key: "pattern:tianFuShiVariant",
            name: "天辅时（别传）",
            tone: "good",
            summary: N(E.text.tianFuShiVariant, [r, i]),
          }),
      Lt[r] === i.charAt(0) &&
        t.push({
          key: `pattern:wuHeShi:${r}:${i}`,
          name: "五合时",
          tone: "good",
          summary: N(E.text.wuHeShi, [r, i]),
        }));
  }
  function wn(n, e = k(n.jiuGongGe)) {
    let { zhiFu: t, zhiShi: r } = n,
      a = Qt(n.jiuGongGe),
      i = [...a.dun, ...a.deShi],
      u = t ? e.byStar[t] : void 0,
      g = r ? e.byDoor[r] : void 0,
      m = u && ye(u, t),
      s = _e.has(r);
    if (
      (g &&
        s &&
        ue.has(g.diPan.stem) &&
        i.push(G("baoJianSanQiDeShi", g.gong, [r, g.diPan.stem, g.name])),
      u)
    ) {
      let c = u.diPan.stem,
        d = Dn.get(c + (m || "")),
        f = !!((m && c ? X(m, c) : void 0)?.type === "bad" && m && m in P && c in P && $(P[m], P[c]));
      if (d && !f) {
        let l = _e.has(u.renPan.door) ? `同宫又得${u.renPan.door}，更利。` : "";
        i.push(
          G(
            "sanQiYouLiuYi",
            u.gong,
            [d.xunShou, m || "", c, u.name, d.rule.name, d.xunShou, m || "", l],
            `sanQiYouLiuYi:${c}`,
          ),
        );
      }
    }
    i.push(...a.zha, ...a.jia);
    for (let [c, { risePalaces: d, display: S }] of ue) {
      let f = e.byHeavenStem[c],
        l = f && d.includes(f.gong) ? f : e.repeatedHeavenStems[c]?.find((o) => d.includes(o.gong));
      l &&
        i.push(
          G(
            "shengDian",
            l.gong,
            [S, l.name, c === "丁" ? "火临兑金，" : "得本气之地，"],
            `${c}ShengDian`,
            `${c}奇升殿`,
          ),
        );
    }
    if (
      (i.push(...a.qiTombs, ...a.qiControl),
      u && g && u.gong === g.gong && i.push(G("fuShiTongGong", u.gong, [t, r, u.name])),
      u &&
        (u.diPan.stem === "丙" || u.diPan.stem === "丁") &&
        i.push(G("xiangZuo", u.gong, [t, u.diPan.stem, u.name])),
      u && m === "庚")
    ) {
      let c = se(e, "丙", "庚");
      (c && i.push(G("gengZhiFuBoGe", c.gong, [c.name, t])),
        u.diPan.stem === "丙" && i.push(G("gengZhiFuGeBo", u.gong, [t, u.name])));
    } else if (u && m) {
      u.diPan.stem === "庚" && i.push(G("tianYiFeiGongGe", u.gong, [t, m, u.name]));
      let c = e.byHeavenStem.庚;
      c?.diPan.stem === m && i.push(G("tianYiFuGongGe", c.gong, [t, m, c.name]));
    }
    if ((jt(n, e, i), g?.diPan.stem === "丁")) {
      let c = g.renPan.door,
        d = _e.has(c) ? N(E.text.yunvGoodDoor, [c]) : N(E.text.yunvOtherDoor, [c]);
      i.push(G("yunvShoumen", g.gong, [r, g.name, d]));
    }
    return (
      i.push(...a.doorPressure, ...a.doorGenerating, ...a.punishments, ...a.stemTombs, ...a.stemPairs),
      i
    );
  }
  function Cn(n, e, t, r, a, i = 0) {
    let u = Solar.fromYmdHms(n, e, t, r, a, i).getLunar(),
      g = u.getYearInGanZhiExact(),
      m = u.getMonthInGanZhiExact(),
      s = u.getDayInGanZhiExact(),
      c = u.getTimeInGanZhi(),
      d = u.getPrevJieQi(!1).getName(),
      S = mn(s),
      f = Math.floor(S / 5) % 3,
      l = Object.prototype.hasOwnProperty.call(J.yangRules, d),
      o = (l ? J.yangRules : J.yinRules)[d]?.[f];
    if (!o || S < 0) throw Error("无法定局");
    let { zhiFu: p, zhiShi: y, xunShouPalace: R } = An(c, { isYangDun: l, juShu: o }, "kun2"),
      b = Gn(l, o, p, y, { hour: c }, "zhuanpan", "kun2"),
      h = k(b),
      _ = (B) => {
        let ke = Tn(h, B);
        return { branch: B, palace: ke.gong, name: ke.name };
      },
      D = cn(c),
      v = D.map(_),
      C = { ..._(dn[c[1]].yima), sourceBranch: c[1] },
      U = h.byStar[p].gong,
      Ye = h.byDoor[y].gong,
      Qe = w(c),
      je = Mn(
        {
          zhiFu: p,
          zhiShi: y,
          jiuGongGe: b,
          zhiFuLandingPalace: U,
          zhiShiLandingPalace: Ye,
          activeGanForFind: Qe,
          activeGanLabel: "时干",
          horsePalace: C.palace,
          horsePalaceName: C.name,
        },
        h,
      ),
      Bn = wn(
        {
          jiuGongGe: b,
          zhiFu: p,
          zhiShi: y,
          yearGanZhi: g,
          monthGanZhi: m,
          dayGanZhi: s,
          dayStem: s[0],
          dayBranch: s[1],
          hourGanZhi: c,
          hourStem: c[0],
          hourBranch: c[1],
        },
        h,
      ).map((B) => ({
        name: B.name,
        type: B.tone,
        summary: B.summary,
        palaces: B.palace ? [B.palace] : [],
      }));
    return {
      ganzhi: { year: g, month: m, day: s, hour: c },
      isYangDun: l,
      juShu: o,
      timeInfo: { solarTerm: d, epoch: J.yuanNames[f], fuTou: Y[S - (S % 5)] },
      xunShou: Pn(c),
      xunShouPalace: R,
      zhiFu: p,
      zhiShi: y,
      zhiFuLandingPalace: U,
      zhiShiLandingPalace: Ye,
      jiuGongGe: b,
      voidBranches: D,
      voidPalaces: v,
      horseStar: C,
      patternTags: je,
      patternDetails: On(je),
      classicPatterns: Bn,
      focus: { day: h.byHeavenStem[w(s)].gong, hour: h.byHeavenStem[Qe].gong },
    };
  }
  function kt(n, e, t, r, a, i = 0) {
    let u = new Date(0);
    if (
      (u.setUTCFullYear(n, e - 1, t),
      ![n, e, t, r, a, i].every(Number.isInteger) ||
        n < 1 ||
        n > 9999 ||
        u.getUTCFullYear() !== n ||
        u.getUTCMonth() + 1 !== e ||
        u.getUTCDate() !== t ||
        r < 0 ||
        r > 23 ||
        a < 0 ||
        a > 59 ||
        i < 0 ||
        i > 59)
    )
      throw Error("请检查公历日期和北京时间。");
    return Cn(n, e, t, r, a, i);
  }
  return Qn(Xt);
})();
