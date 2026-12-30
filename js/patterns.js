var MG34 = (() => {
  var le = Object.defineProperty;
  var bn = Object.getOwnPropertyDescriptor;
  var En = Object.getOwnPropertyNames;
  var Nn = Object.prototype.hasOwnProperty;
  var Rn = (t, e) => {
      for (var n in e) le(t, n, { get: e[n], enumerable: !0 });
    },
    An = (t, e, n, u) => {
      if ((e && typeof e == "object") || typeof e == "function")
        for (let a of En(e))
          !Nn.call(t, a) &&
            a !== n &&
            le(t, a, { get: () => e[a], enumerable: !(u = bn(e, a)) || u.enumerable });
      return t;
    };
  var _n = (t) => An(le({}, "__esModule", { value: !0 }), t);
  var Eo = {};
  Rn(Eo, { analyze: () => bo });
  var Ht = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    Et = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
    Kt = Array.from({ length: 60 }, (t, e) => `${Ht[e % 10]}${Et[e % 12]}`),
    xn = new Map(Kt.map((t, e) => [t, e]));
  var k = {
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
  var Dt = ["木", "火", "土", "金", "水"],
    Tn = new Set(Dt);
  var me = ["比肩", "劫财", "食神", "伤官", "偏财", "正财", "七杀", "正官", "偏印", "正印"];
  var xt = k.STEM_WUXING,
    $t = k.BRANCH_WUXING,
    Vt = k.STEM_YINYANG,
    ue = k.BRANCH_YINYANG,
    he = k.NAYIN_MAP,
    $e = k.XUN_KONG_MAP,
    qt = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"],
    de = k.STEM_CHANGSHENG_START_FIRE,
    Ie = { ...de, ...k.STEM_CHANGSHENG_START_WATER },
    Qt = k.WUXING_CHANGSHENG_START,
    Nt = k.TIAN_GAN_HE,
    et = k.TIAN_GAN_CHONG,
    fe = k.LIUHE_MAP,
    ge = k.LIUHE_WUXING,
    It = k.SANHE_GROUPS,
    Xt = k.SANHE_WUXING,
    Jt = k.SANHUI_GROUPS,
    pe = k.LIUCHONG_MAP,
    Me = k.ANHE_MAP,
    we = k.LIUHAI_MAP,
    Oe = k.LIUPO_MAP,
    Gn = k.SANXING_MAP,
    Ce = k.BRANCH_SANXING,
    Hn = k.SANXING_TYPES,
    te = k.BRANCH_HIDDEN_STEMS,
    Q = k.SHENG_MAP,
    D = k.KE_MAP;
  function Be(t) {
    return Object.fromEntries(Dt.map((e) => [e, Dt.find((n) => t[n] === e)]));
  }
  var $n = Be(Q),
    In = Be(D),
    Mn = k.JIE_TERM_MONTH_INDEX;
  function Ct(t, e = "天干") {
    if (!t || !Object.hasOwn(xt, t)) throw new Error(`${e}无效：${t ?? ""}`);
    return t;
  }
  function nt(t, e = "地支") {
    if (!t || !Object.hasOwn($t, t)) throw new Error(`${e}无效：${t ?? ""}`);
    return t;
  }
  function ee(t) {
    return Et.indexOf(t);
  }
  function ze(t, e, n = "follow-fire") {
    if (!Object.hasOwn(Qt, t)) throw new Error("五行无效：" + t);
    let u = t === "土" && n === "follow-water" ? "申" : Qt[t],
      a = (ee(nt(e)) - ee(u) + 12) % 12;
    return qt[a];
  }
  function Lt(t, e, n = {}) {
    let u = Ct(t),
      a = nt(e),
      R = Et.indexOf(a),
      A = n.earthRule ?? "follow-fire";
    if (A === "independent") return ze(xt[u], a);
    let b = A === "follow-water" ? Ie : de,
      { start: m, dir: y } = b[u],
      x = Et.indexOf(m),
      T = y === 1 ? (R - x + 12) % 12 : (x - R + 12) % 12;
    return qt[T];
  }
  function ne(t, e) {
    return fe[nt(t)] === nt(e);
  }
  function ye(t, e) {
    return pe[nt(t)] === nt(e);
  }
  var Co = Object.entries(It);
  function Se(t) {
    return [...te[nt(t)]];
  }
  function We(t, e) {
    if (!(!Object.hasOwn(Q, t) || !Object.hasOwn(Q, e)))
      return t === e ? "比和" : Q[t] === e ? "生" : Q[e] === t ? "被生" : D[t] === e ? "克" : "被克";
  }
  function be(t, e) {
    let n = We(t, e);
    if (!n) throw new Error(`无法确定月令五行状态：${t}/${e}`);
    return n === "比和" ? "旺" : n === "生" ? "相" : n === "被生" ? "休" : n === "被克" ? "囚" : "死";
  }
  function ut(t, e) {
    let n = Ht.indexOf(Ct(t)),
      u = Ht.indexOf(Ct(e)),
      a = u - n;
    return (n % 2 !== 0 && u % 2 === 0 && (a += 2), me[((a % 10) + 10) % 10]);
  }
  function ke(t) {
    return xt[Ct(t)];
  }
  function oe(t) {
    return $t[nt(t)];
  }
  function Le(t) {
    if (!Object.hasOwn(Vt, t)) throw new Error("天干无效。");
    return Vt[t];
  }
  function ve(t) {
    return ue[nt(t)];
  }
  var Ee = {
    short: { year: "年", month: "月", day: "日", hour: "时" },
    full: { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" },
  };
  var U = Ee.full,
    Yn = Ee.short,
    d = Object.keys(Yn);
  var re = {
    seasonRank: { 旺: 4, 相: 3, 休: 2, 囚: 1, 死: 0 },
    storage: { 辰: "癸", 戌: "丁", 丑: "辛", 未: "乙" },
    residual: { 辰: "乙", 戌: "辛", 丑: "癸", 未: "丁" },
  };
  var se = {
    pairLabels: {
      fuyin: "同柱伏吟",
      sameStem: "天干同干",
      sameBranch: "地支同支",
      tiankediChong: "天克地冲",
      tianhe: "天干五合",
      tianchong: "天干相冲",
      liuhe: "六合",
      banhe: "半合",
      gonghe: "拱合",
      liuchong: "六冲",
      liuhai: "六害",
      xing: "相刑",
      po: "相破",
    },
    halfGroups: [
      { name: "生地半合", element: "木", members: "卯亥" },
      { name: "墓地半合", element: "木", members: "卯未" },
      { name: "生地半合", element: "火", members: "寅午" },
      { name: "墓地半合", element: "火", members: "午戌" },
      { name: "生地半合", element: "金", members: "巳酉" },
      { name: "墓地半合", element: "金", members: "丑酉" },
      { name: "生地半合", element: "水", members: "子申" },
      { name: "墓地半合", element: "水", members: "子辰" },
    ],
    familyMembers: {
      比劫: ["比肩", "劫财"],
      印绶: ["正印", "偏印"],
      食伤: ["食神", "伤官"],
      财才: ["正财", "偏财"],
      官杀: ["正官", "七杀"],
    },
  };
  var Fn = xt,
    Ue = (t) => new Set(t.flatMap(([e, n]) => [e + n, n + e])),
    Ar = se.pairLabels,
    je = [
      ...Object.entries(It).map(([t, e]) => ({ name: "三合局", element: Xt[t], members: e.join("") })),
      ...Object.entries(Jt).map(([, t]) => ({ name: "三会局", element: oe(t[1]), members: t.join("") })),
    ],
    Ne = se.halfGroups,
    _r = Ne.map((t) => ({ ...t, pairs: Ue([t.members]) })),
    xr = Object.entries(It).map(([t, [e, n, u]]) => ({ element: Xt[t], mid: n, pairs: Ue([e + u]) }));
  var Pr = se.familyMembers;
  function st(t) {
    let e = Fn[t];
    if (!e) throw new Error(`未知天干：${t}`);
    return e;
  }
  function X(t, e) {
    return be(t, e);
  }
  function ht(t, e) {
    return Object.hasOwn($t, t) && Object.hasOwn($t, e) && ye(t, e);
  }
  var Ye = Q,
    ae = D;
  function Pt(t, e) {
    if (t === e) return "助身";
    if (Ye[t] === e) return "生身";
    if (Ye[e] === t) return "泄身";
    if (ae[e] === t) return "耗身";
    if (ae[t] === e) return "克身";
    throw new Error(`无效五行关系：${t}/${e}`);
  }
  var vt = (t) => t === "助身" || t === "生身",
    Re = (t, e) => (t > e ? "扶身" : t < e ? "制身" : "相持");
  function Ae(t) {
    let { month: e, structure: n } = t.tendencies;
    return e === "扶身" && t.strongRoot && n === "扶身";
  }
  function Bt(t, e) {
    return d
      .filter((n) => n !== e && ht(t[e].zhi, t[n].zhi))
      .map((n) => ({ position: n, branch: t[n].zhi }));
  }
  var De = re.seasonRank;
  function Zn(t, e) {
    return Fe(t, e);
  }
  function Fe(t, e) {
    let n = t.month.branchElement;
    return d.flatMap((u) => {
      let a = t[u],
        R = Bt(t, u);
      return a.hiddenStems.flatMap(({ stem: A }, b) => {
        let m = st(A);
        if (e !== void 0 && m !== e) return [];
        let y = R.length === 0,
          x = b === 0 && a.branchElement === m,
          T = "辰戌".includes(a.zhi) ? "戊" : "丑未".includes(a.zhi) ? "己" : void 0,
          _ = !y && m === "土" && x && A === T && R.every((f) => t[f.position].branchElement === "土"),
          P =
            !y &&
            x &&
            ["旺", "相"].includes(X(n, m)) &&
            R.every((f) => {
              let g = t[f.position].branchElement;
              return g !== m && ["囚", "死"].includes(X(n, g));
            }),
          S = d.indexOf(u),
          c = !y && x && R.every((f) => Math.abs(d.indexOf(f.position) - S) === 3),
          h = De[X(n, m)] ?? 2,
          E = R.length ? Math.max(...R.map((f) => De[X(n, t[f.position].branchElement)] ?? 2)) : 2,
          N = c && h >= E,
          o;
        return (
          y
            ? (o = "未受冲")
            : _
              ? (o = "库土本气同类冲动")
              : P
                ? (o = "得令本气受失令异类冲")
                : N
                  ? (o = "年时遥冲减力有限（根气犹存）")
                  : (o =
                      h > E
                        ? "受冲减力（旺冲衰，余气犹存）"
                        : h < E
                          ? "受冲减力（衰逢旺冲，根气大损）"
                          : "受冲减力（势均互损）"),
          [
            {
              position: u,
              branch: a.zhi,
              stem: A,
              hiddenIndex: b,
              hiddenRole: ["本气", "中气", "余气"][b],
              source: x ? "branch-main-qi" : "hidden-qi",
              stable: y,
              actionable: y || _ || P || N,
              clashStatus: o,
              clashSources: R,
            },
          ]
        );
      });
    });
  }
  var Kn = re.storage,
    Vn = re.residual,
    Xe = new Set(["长生", "临官", "帝旺"]),
    qn = new Set(["本气", "正库", "生禄"]);
  function at(t, e) {
    return Zn(t, e).map((n) => Ze(n, t.day.earthRule));
  }
  function Ze(t, e) {
    let n = Lt(t.stem, t.branch, { earthRule: e }),
      u =
        t.hiddenIndex === 0
          ? "本气"
          : Kn[t.branch] === t.stem
            ? "正库"
            : Vn[t.branch] === t.stem
              ? "余气"
              : Xe.has(n)
                ? "生禄"
                : "弱藏";
    return { ...t, stage: n, kind: u, strongStage: Xe.has(n) };
  }
  var Qn = [
      ["year", "month"],
      ["month", "day"],
      ["day", "hour"],
    ],
    Jn = { year: 1, month: 2, day: 1, hour: 1 };
  function to(t, e, n, u) {
    let a = new Set(),
      R = new Set(),
      A = 0,
      b = 0;
    for (let [m, y] of Qn) {
      let x = t[m].zhi,
        T = t[y].zhi;
      if (!ne(x, T) || Bt(t, m).length > 0 || Bt(t, y).length > 0) continue;
      let _ = ge[x];
      if (
        d.some((o) => t[o].stemElement === _) &&
        (!(m === "month" || y === "month") || n === _) &&
        ["旺", "相"].includes(X(n, _))
      ) {
        !u.has(_) && !R.has(_) && (R.add(_), vt(Pt(_, e)) ? (A += 1) : (b += 1));
        continue;
      }
      let E = t[m].branchElement,
        N = t[y].branchElement;
      (ae[E] === N || ae[N] === E) && (m !== "month" && a.add(m), y !== "month" && a.add(y));
    }
    return { boundPositions: a, supportingBoost: A, constrainingBoost: b };
  }
  function Ke(t, e) {
    if (!e) return t;
    let n = e.partnerPosition === "month" ? "月干" : e.partnerPosition === "hour" ? "时干" : "年干";
    return e.status === "成化"
      ? {
          ...t,
          transformationFeedback: {
            mode: "成化",
            transformedElement: e.element,
            partner: e.partner,
            partnerPosition: e.partnerPosition,
            note: `日干${e.dayStem}与${n}${e.partner}真化为${e.element}，舍原日主扶抑而从化神顺势`,
          },
        }
      : e.status === "假化（合而不化偏化气）"
        ? {
            ...t,
            transformationFeedback: {
              mode: "假化",
              transformedElement: e.element,
              partner: e.partner,
              partnerPosition: e.partnerPosition,
              note: `日干${e.dayStem}与${n}${e.partner}呈假化偏化气（化神${e.element}），待岁运引化真从或返原正格`,
            },
          }
        : t;
  }
  function Ve(t, e) {
    let n = t.day.stemElement,
      u = t.month.branchElement,
      a = { 木: [], 火: [], 土: [], 金: [], 水: [] };
    for (let r of Fe(t)) a[st(r.stem)]?.push(Ze(r, t.day.earthRule));
    let R = a[n],
      A = [],
      b = [];
    for (let r of d) {
      let C = t[r],
        q = Bt(t, r).length === 0,
        tt = (lt, j, bt, mt, Sn, Ge) => {
          let He = Pt(j, n);
          (vt(He) ? A : b).push({
            position: r,
            value: lt,
            element: j,
            effect: He,
            source: bt,
            stable: mt,
            actionable: Sn,
            ...(Ge !== void 0 ? { solidRoot: Ge } : {}),
          });
        };
      if (r !== "day") {
        let lt = a[C.stemElement],
          j = lt.filter((mt) => mt.actionable && mt.kind === "余气").length,
          bt = lt.some((mt) => mt.actionable && qn.has(mt.kind)) || j >= 2;
        tt(
          C.gan,
          C.stemElement,
          "visible-stem",
          lt.some((mt) => mt.stable),
          lt.some((mt) => mt.actionable),
          bt,
        );
      }
      let Ot = Pt(C.branchElement, n);
      if (Ot !== "助身") {
        let lt = a[C.branchElement];
        tt(
          C.zhi,
          C.branchElement,
          "branch-main-qi",
          q,
          lt.some((j) => j.position === r && j.hiddenIndex === 0 && j.actionable),
        );
      }
      C.hiddenStems.forEach(({ stem: lt }, j) => {
        let bt = st(lt);
        Pt(bt, n) === "助身" ||
          (j === 0 && bt === C.branchElement && Ot !== "助身") ||
          tt(`${C.zhi}(${lt})`, bt, "hidden-qi", q, q);
      });
    }
    let m = je.flatMap((r) => {
        if (![...r.members].every((tt) => d.some((Ot) => t[Ot].zhi === tt))) return [];
        let C = X(u, r.element),
          q = d
            .filter(
              (tt) => !r.members.includes(t[tt].zhi) && [...r.members].some((Ot) => ht(Ot, t[tt].zhi)),
            )
            .map((tt) => ({ position: tt, branch: t[tt].zhi }));
        return [
          {
            ...r,
            monthState: C,
            externalClashes: q,
            established: ["旺", "相"].includes(C) && q.length === 0,
            effect: Pt(r.element, n),
          },
        ];
      }),
      y = m.filter((r) => r.established),
      x = new Set(y.map((r) => r.element)),
      T = new Set(),
      _ = Ne.flatMap((r) => {
        if (x.has(r.element) || T.has(r.element)) return [];
        let C = [...r.members],
          q = d.filter((j) => C.includes(t[j].zhi));
        if (new Set(q.map((j) => t[j].zhi)).size < 2) return [];
        let tt = X(u, r.element);
        return ["旺", "相"].includes(tt)
          ? d.some((j) => t[j].stemElement === r.element)
            ? q.some((j) => d.some((bt) => !C.includes(t[bt].zhi) && ht(t[j].zhi, t[bt].zhi)))
              ? []
              : (T.add(r.element), [{ ...r, monthState: tt, effect: Pt(r.element, n) }])
            : []
          : [];
      }),
      P =
        d.some((r) => "壬癸".includes(t[r].gan) || "亥子".includes(t[r].zhi)) ||
        x.has("水") ||
        d.some((r) => "辰丑".includes(t[r].zhi) && Bt(t, r).length === 0),
      S = d.reduce(
        (r, C) => r + ("丙丁".includes(t[C].gan) ? 1 : 0) + ("巳午".includes(t[C].zhi) ? 1 : 0),
        0,
      ),
      c = x.has("火") || (d.some((r) => t[r].zhi === "午") && d.some((r) => "戌未".includes(t[r].zhi))),
      h = n === "金" && "未戌".includes(t.month.zhi) && !P && (S >= 2 || c),
      E =
        n === "水" &&
        ((t.month.zhi === "丑" &&
          (R.length > 0 ||
            a.金.length > 0 ||
            d.some((r) => r !== "day" && "壬癸庚辛".includes(t[r].gan)))) ||
          (t.month.zhi === "辰" && Bt(t, "month").length === 0 && (P || a.金.length > 0))),
      N =
        n === "火" &&
        "丑辰".includes(t.month.zhi) &&
        P &&
        S <= 1 &&
        !c &&
        !x.has("木") &&
        !d.some((r) => "寅卯".includes(t[r].zhi) && Bt(t, r).length === 0),
      o = X(u, n),
      f = Pt(st(e), n),
      g = ["旺", "相"].includes(o) ? "扶身" : ["囚", "死"].includes(o) ? "制身" : "相持";
    h || N ? (g = "制身") : E && o === "死" && (g = "相持");
    let $ = vt(f) ? "扶身" : "制身",
      w = g === "相持" ? $ : g === $ ? g : "相持";
    (h || N) && (w = f === "助身" ? "相持" : "制身");
    let p = y.filter((r) => vt(r.effect)).length,
      G = y.length - p,
      I = R.length > 0,
      B = R.some((r) => r.source === "branch-main-qi" && r.actionable),
      H = B ? "扶身" : I ? "相持" : "制身",
      M = R.filter((r) => r.actionable),
      O = A.filter((r) => r.actionable),
      L = b.filter((r) => r.actionable),
      Y = M.filter((r) => r.source === "branch-main-qi").length,
      ot = m.filter(
        (r) =>
          !r.established &&
          r.name === "三会局" &&
          vt(r.effect) &&
          B &&
          r.externalClashes.length <= 1 &&
          R.some(
            (C) => C.source === "branch-main-qi" && C.position === "day" && r.members.includes(C.branch),
          ),
      ).length,
      J = _.filter((r) => vt(r.effect)).length,
      At = _.length - J,
      Tt = R.some((r) => r.actionable && (r.source === "branch-main-qi" || r.strongStage)),
      Yt = d.filter((r) => r !== "day" && t[r].stemElement === n).length,
      ft = !Tt && p === 0 && Yt === 0 && Pt(u, n) === "生身",
      gt = to(t, n, u, new Set([...x, ...T])),
      pt = (r) => {
        if (h && r.source === "branch-main-qi" && "未戌".includes(t[r.position].zhi)) return 0;
        let C = ft && r.effect === "生身" ? 0.75 : 1;
        if (r.source === "branch-main-qi") {
          let q = gt.boundPositions.has(r.position) ? 0.65 : 1;
          return Jn[r.position] * q * C;
        }
        return r.source === "visible-stem" && r.solidRoot !== !1 ? 1 * C : 0;
      },
      F = (r) => r.reduce((C, q) => C + pt(q), 0),
      it = (r) => r.filter((C) => pt(C) > 0).length,
      K = F(M) + F(O),
      rt = F(L),
      yt = p * 2 + J + ot + gt.supportingBoost + K,
      ct = G * 2 + At + gt.constrainingBoost + rt,
      V = (r) =>
        r.source === "branch-main-qi"
          ? r.position === "day"
            ? 1
            : 0
          : r.source === "visible-stem" &&
              r.solidRoot !== !1 &&
              (r.position === "month" || r.position === "hour")
            ? 1
            : 0,
      l = (r) => r.reduce((C, q) => C + V(q), 0),
      v = l(M) + l(O),
      s = l(L),
      z = Math.abs(v - s) >= 2 ? Re(v, s) : "相持",
      W = Re(yt, ct),
      Z = M.length + O.length - it(M) - it(O),
      St = L.length - it(L),
      dt = Re(Z, St),
      kt = { month: w, root: H, structure: W !== "相持" ? W : dt !== "相持" ? dt : z },
      Gt = Object.values(kt).filter((r) => r === "扶身").length,
      _t = Object.values(kt).filter((r) => r === "制身").length,
      wt = yt - ct,
      i = "中和";
    return (
      Ae({ tendencies: kt, strongRoot: B }) &&
      rt === 0 &&
      !b.some((r) => r.source === "visible-stem") &&
      !G
        ? (i = "极强")
        : !I && w !== "扶身" && K === 0 && !A.some((r) => r.source === "visible-stem") && !p
          ? (i = "极弱")
          : !I && w !== "扶身" && !p
            ? (i = "身弱")
            : Gt >= 2 && _t === 0 && (B || O.length >= 2 || p > 0)
              ? (i = "身强")
              : Gt > _t
                ? (i = O.length === 0 && rt > K ? "偏弱" : "偏强")
                : _t >= 2 && Gt === 0
                  ? (i = "身弱")
                  : _t > Gt || (Gt === _t && ft && Pt(t.day.branchElement, n) === "克身" && rt > K)
                    ? (i = "偏弱")
                    : Gt === _t && wt >= 2 && (p > 0 || Y >= 2 || J > 0)
                      ? (i = "偏强")
                      : Gt === _t &&
                        (ot > 0 || (Math.abs(wt) >= 3 && (G > p || p > G || Math.abs(J - At) > 0))) &&
                        (ot > 0 && wt <= 0 ? (i = "中和") : (i = wt > 0 ? "偏强" : "偏弱")),
      {
        status: i,
        dayMaster: t.day.gan,
        element: n,
        month: { branch: t.month.zhi, season: o, commanderStem: e, commanderEffect: f },
        tendencies: kt,
        hasRoot: I,
        strongRoot: B,
        roots: R,
        support: A,
        constraint: b,
        formations: m,
        limitation:
          "此为所列条件下的旺衰模型；受冲按旺衰对比判为减力或激旺，成势支局仍须结合合化、格局与用神层综合裁定。",
      }
    );
  }
  var eo = "jia-wu-geng-chou-wei",
    no = "jia-yang-wu-geng-niu";
  var qe = {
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
    oo = {
      [eo]: qe,
      [no]: {
        ...qe,
        甲: { day: "未", night: "丑" },
        乙: { day: "申", night: "子" },
        丙: { day: "酉", night: "亥" },
        壬: { day: "卯", night: "巳" },
        辛: { day: "寅", night: "午" },
      },
    };
  function Ut(t) {
    return Object.fromEntries(Ht.map((e, n) => [e, t[n]]));
  }
  var Cr = Ut("巳午申酉申酉亥子寅卯");
  var zt = Ut("寅卯巳午巳午申酉亥子"),
    ro = Ut("卯寅午巳午巳酉申子亥"),
    Wt = Object.fromEntries(["甲", "丙", "戊", "庚", "壬"].map((t) => [t, ro[t]])),
    Br = Ut("卯辰午未午未酉戌子丑"),
    zr = Ut("戌亥丑寅丑寅辰巳未申"),
    Wr = Ut("寅申巳亥巳寅申巳亥巳");
  var Qe = {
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
    kr = Object.fromEntries(
      Object.keys(Qe).flatMap((t) => It[t].map((e) => [e, { bureau: t, ...Qe[t] }])),
    );
  var so = ["month", "hour", "year"];
  function Je(t, e) {
    let n = t.day.gan,
      u = t.month.zhi,
      a = t.month.hiddenStems,
      R = (o) => ut(n, o),
      A = (o) => so.filter((f) => t[f].gan === o),
      b = a[0];
    if (!b) throw new Error("月支缺少本气藏干。");
    let m = R(e),
      y =
        b.tenGod === "比肩" && zt[n] === u
          ? "jian-lu"
          : b.tenGod === "劫财" && Wt[n] === u
            ? "month-blade"
            : R(b.stem),
      x = (o) =>
        o === "比肩" && zt[n] === u ? "建禄格" : o === "劫财" && Wt[n] === u ? "月刃格" : `${o}格`,
      T = a.map((o, f) => ({ ...o, hiddenIndex: f, positions: A(o.stem) })),
      _ = T.find((o) => o.positions.length && o.tenGod !== "比肩" && o.tenGod !== "劫财"),
      P = "辰戌丑未".includes(u),
      S =
        n === "辛" && u === "寅" && A("甲").length && A("丙").length
          ? [
              {
                pattern: "正官格",
                rule: "正官",
                stem: "丙",
                positions: A("丙"),
                isCommander: e === "丙",
              },
            ]
          : [],
      c,
      h,
      E;
    zt[n] === u
      ? ((c = "建禄格"), (h = "月支禄位"), (E = b.stem))
      : Wt[n] === u
        ? ((c = "月刃格"), (h = "月支刃位"), (E = b.stem))
        : !P && b.tenGod === "劫财"
          ? ((c = "劫财格"), (h = "月支本气"), (E = b.stem))
          : S.length
            ? ((c = "正财格"), (h = "月令甲丙并透，财主官兼"), (E = "甲"))
            : A(e).length && m !== "比肩" && m !== "劫财"
              ? ((c = x(m)), (h = "司权透干"), (E = e))
              : _
                ? ((c = `${P && _.stem !== e ? "杂气" : ""}${_.tenGod}格`),
                  (h = "月支藏干透干"),
                  (E = _.stem))
                : m !== "比肩" && m !== "劫财" && st(e) === st(b.stem)
                  ? ((c = x(m)), (h = "司权"), (E = e))
                  : ((c =
                      P && (b.tenGod === "比肩" || b.tenGod === "劫财")
                        ? "月令杂气土旺（未透他格）"
                        : x(b.tenGod)),
                    (h = "月支本气"),
                    (E = b.stem));
    let N = zt[n] === u ? "jian-lu" : Wt[n] === u ? "month-blade" : R(E);
    return {
      candidate: c,
      rule: N,
      source: h,
      selectedStem: E,
      dayMaster: n,
      monthBranch: u,
      monthPrincipal: { stem: b.stem, tenGod: b.tenGod, rule: y, pattern: x(b.tenGod) },
      commander: {
        stem: e,
        tenGod: m,
        isMonthHidden: a.some((o) => o.stem === e),
        positions: A(e),
        pattern: x(m),
      },
      ...(S.length ? { companionPatterns: S } : {}),
      monthHiddenStems: T,
      limitation: "仅为普通月令取格候选；特殊格另按所列条件模型核验，也未判断成败、调候或用神。",
    };
  }
  function _e(t) {
    return t?.competingWealth
      ? { pattern: "从财格", source: "从财优先条件模型" }
      : t?.route && t.status === "条件成立"
        ? { pattern: "从儿格", source: "从儿条件模型" }
        : null;
  }
  function tn(t, e, n, u, a, R = "standard", A = []) {
    let b =
        e?.status === "成化"
          ? { pattern: e.pattern, source: "五合化气条件模型" }
          : n?.status === "条件成立"
            ? { pattern: n.pattern, source: "曲直条件模型" }
            : (_e(u) ??
              (a?.status === "条件成立"
                ? { pattern: a.candidate, source: "专旺或通用从格条件模型" }
                : null)),
      m = R === "special-first" && A.find((_) => _.id === "jin-shen" && _.status === "条件成立"),
      y = m ? { pattern: m.name, source: "外格优先条件模型" } : null,
      x =
        R === "main-qi-first"
          ? {
              pattern: t.monthPrincipal.pattern,
              source: "普通月令取格候选",
              ordinaryRule: t.monthPrincipal.rule,
            }
          : (b ?? y ?? { pattern: t.candidate, source: "普通月令取格候选", ordinaryRule: t.rule }),
      T =
        R === "special-first"
          ? A.filter((_) => _.name !== x.pattern).map((_) => ({
              name: _.name,
              status: _.status,
              basis: _.basis,
            }))
          : [];
    return {
      ...x,
      ...(x.pattern === t.candidate && t.companionPatterns?.length
        ? { companionPatterns: t.companionPatterns }
        : {}),
      ...(T.length ? { externalCompanions: T } : {}),
      ...(R !== "standard" ? { mode: R } : {}),
      limitation:
        R === "special-first"
          ? "化气、曲直、从财、从儿、专旺及通用从格优先，其次采用火制得力的金神格，再取普通月令格；其余外格列为兼象；格局成败与最终用神见格局裁定与用神层。"
          : R === "main-qi-first"
            ? "本气优先直接取月支本气格，透干候选和特殊格条件另列参照；格局成败与最终用神见格局裁定与用神层。"
            : "按化气、曲直、从财、从儿、专旺、通用从格与普通月令路线完成一级排序；格局成败与最终用神见格局裁定与用神层。",
    };
  }
  var en = { jealousStem: { 甲: "乙", 乙: "甲", 丙: "丁", 丁: "丙", 戊: "己" } };
  var xe = en.jealousStem,
    Ft = Q,
    nn = D;
  function on(t, e) {
    let n = t.day.gan,
      { partner: u, wuxing: a } = Nt[n],
      R = xe[n] ? [n, u] : [u, n],
      A = xe[n] ?? xe[u],
      b = d.map((l, v) => (t[l].gan === u ? v : -1)).filter((l) => l >= 0);
    if (!b.length) return null;
    b.sort((l, v) => Math.abs(l - 2) - Math.abs(v - 2) || l - v);
    let m = b[0],
      y = new Set([2, m]),
      x = Math.abs(m - 2) === 1,
      T = t.month.branchElement === a,
      _ = X(t.month.branchElement, a),
      P = e.formations.filter((l) => l.established && l.element === a),
      S = new Set(P.flatMap((l) => [...l.members])),
      c = at(t, a).filter((l) => !y.has(d.indexOf(l.position))),
      h = d.flatMap((l, v) =>
        !y.has(v) && t[l].stemElement === a ? [{ position: l, stem: t[l].gan }] : [],
      ),
      E = c.filter((l) => l.kind !== "弱藏" && l.actionable),
      N = c.filter((l) => l.kind !== "弱藏" && !l.actionable),
      o = t.day.stemElement,
      f = e.roots,
      g =
        o === a
          ? []
          : f.filter((l) => (l.stem === n ? ["本气", "生禄", "余气"].includes(l.kind) : l.strongStage)),
      $ = Object.keys(Ft).find((l) => Ft[l] === o),
      w = o === a || $ === a ? [] : at(t, $),
      p = w.filter((l) => l.strongStage),
      G = Object.keys(nn).find((l) => nn[l] === a),
      I = d.flatMap((l, v) => [
        ...(!y.has(v) && t[l].stemElement === G ? [{ position: l, type: "天干", value: t[l].gan }] : []),
        ...(t[l].branchElement === G && !S.has(t[l].zhi)
          ? [{ position: l, type: "地支本气", value: t[l].zhi }]
          : []),
      ]),
      B = d.flatMap((l, v) => (y.has(v) ? [] : [{ position: l, stem: t[l].gan }])),
      H = B.filter((l) => l.stem === n || l.stem === u),
      M = B.filter((l) => l.stem === A),
      O = B.filter((l) => l.stem === et[n] || l.stem === et[u]),
      L = d.filter((l) => t[l].branchElement === a).length,
      Y = st(u),
      ot = at(t, Y),
      J = Object.keys(Ft).find((l) => Ft[l] === Y),
      At = J === a ? [] : at(t, J),
      Tt = !ot.some((l) => l.actionable) && !At.some((l) => l.hiddenRole === "本气"),
      ft =
        (Y === a || Ft[Y] === a
          ? []
          : ot.filter(
              (l) => l.actionable && (l.kind === "本气" || l.kind === "生禄") && !S.has(l.branch),
            )
        ).length > 0 &&
        !T &&
        !P.length &&
        !["旺", "相"].includes(_),
      gt = !f.some((l) => l.hiddenRole === "本气") && g.every((l) => t[l.position].branchElement === a),
      pt = O.filter((l) => st(l.stem) !== a),
      F =
        x &&
        I.length === 0 &&
        H.length === 0 &&
        M.length === 0 &&
        pt.length === 0 &&
        (L === 4 || (L >= 3 && h.length >= 2)) &&
        gt &&
        Tt,
      it = [
        ...(x ? [] : ["日干与配干隔位"]),
        ...(!F && g.some((l) => l.actionable) ? ["日干有可用本根或同气强根"] : []),
        ...(p.some((l) => l.actionable) ? ["原日主有可用印根，返性未尽"] : []),
        ...(I.length ? ["明干或地支本气克制化神"] : []),
        ...(H.length ? ["配合天干重复或争合"] : []),
        ...(M.length ? [`见${A}妒合`] : []),
        ...((F ? pt : O).length ? ["配合天干受冲破"] : []),
      ],
      K = it.length === 0 && ft ? ["配干有可用强根且化神不当令，难以从化"] : it,
      rt = [
        ...(!T && !P.length ? [`化神${a}在月令${_}，未见月令本气或成势支局支持`] : []),
        ...(!h.length && !E.length ? ["化神尚无明透或可用独立结构根"] : []),
        ...(!F && g.some((l) => !l.actionable) ? ["日干根气受冲减力，返性力度减弱"] : []),
        ...(p.some((l) => !l.actionable) ? ["原日主印根受冲减力，生身阻化有限"] : []),
        ...(N.length && !h.length && !E.length ? ["化神结构根受冲减力，需岁运扶助引化"] : []),
      ],
      yt =
        T ||
        P.length > 0 ||
        ["旺", "相"].includes(_) ||
        (E.length > 0 && (h.length > 0 || E.some((l) => l.kind === "本气" || l.kind === "生禄"))),
      ct = K.length
        ? "合绊（合而不化）"
        : rt.length === 0
          ? "成化"
          : yt
            ? "假化（合而不化偏化气）"
            : "合绊（合而不化）",
      V =
        ct === "成化"
          ? F
            ? `满局化神极旺从化：地支${L}支俱属化神${a}且透干引化，配干${u}全无本气印根，纵化神支内暗藏余气亦从满局旺势真纯成化`
            : `日干与配干紧贴无争妒冲克，化神${a}得月令或成势支局支持且透藏有根，化气真纯成格`
          : ct === "假化（合而不化偏化气）"
            ? `日干与配干紧贴无争妒冲克，具偏化气之势（${rt.join("；")}），原局按假化偏化气论；岁运见${a}旺地引化可从真，逢克化或助原身运则还原按正格论`
            : K.length
              ? `存在明确阻化因素（${K.join("；")}），合而不化按合绊论，仍从原日主正格取用`
              : `化神${a}在月令${_}且无成势支局、无明透及独立根气承接，化气无源，按合绊（合而不化）论`;
    return {
      pattern: `${R.join("")}化${a}格`,
      pair: R,
      dayStem: n,
      partner: u,
      partnerPosition: d[m],
      element: a,
      status: ct,
      verdictReason: V,
      adjacent: x,
      monthSupported: T,
      extremeTransformDominance: F,
      formations: P,
      visibleTransform: h,
      transformRoots: c,
      dayRoots: f,
      resourceElement: $,
      resourceApplicable: o !== a && $ !== a,
      resourceRoots: w,
      controlsFound: I,
      repetition: H,
      jealous: M,
      clashes: O,
      blockers: K,
      pending: rt,
      limitation:
        "按所列化气条件模型裁定成化、假化与合绊；假化与合绊结合岁运引化条件及正格用神层综合权衡。",
    };
  }
  var rn = [
    {
      pattern: "曲直格",
      dayStems: "甲乙",
      officers: "庚辛",
      outputs: "丙丁",
      wealths: "戊己",
      sanhe: { members: "亥卯未", method: "《三命通会》卷六亥卯未曲直法", seasonalMonths: "寅卯辰" },
      sanhui: { members: "寅卯辰", method: "《渊海子平·神趣八法·类象》春生寅卯辰法" },
    },
    {
      pattern: "炎上格",
      dayStems: "丙丁",
      officers: "壬癸",
      outputs: "戊己",
      wealths: "庚辛",
      sanhe: { members: "寅午戌", method: "《三命通会》卷六寅午戌炎上法", seasonalMonths: "巳午未" },
      sanhui: { members: "巳午未", method: "《渊海子平·神趣八法·类象》夏生巳午未法" },
    },
    {
      pattern: "稼穑格",
      dayStems: "戊己",
      officers: "甲乙",
      outputs: "庚辛",
      wealths: "壬癸",
      isEarth: !0,
      allowMemberHiddenOfficer: !0,
    },
    {
      pattern: "从革格",
      dayStems: "庚辛",
      officers: "丙丁",
      outputs: "壬癸",
      wealths: "甲乙",
      sanhe: { members: "巳酉丑", method: "《三命通会》卷六巳酉丑从革法", seasonalMonths: "申酉戌" },
      sanhui: { members: "申酉戌", method: "《渊海子平·神趣八法·类象》秋生申酉戌法" },
      allowMemberHiddenOfficer: !0,
    },
    {
      pattern: "润下格",
      dayStems: "壬癸",
      officers: "戊己",
      outputs: "甲乙",
      wealths: "丙丁",
      sanhe: { members: "申子辰", method: "《三命通会》卷六申子辰润下法", seasonalMonths: "亥子丑" },
      sanhui: { members: "亥子丑", method: "《渊海子平·神趣八法·类象》冬生亥子丑法" },
      allowMemberHiddenOfficer: !0,
    },
  ];
  function sn(t, e) {
    if (!e.dayStems.includes(t.day.gan)) return null;
    let n = d.map((o) => t[o].zhi),
      u = (o) => [...o].every((f) => n.includes(f)),
      a = null,
      R = "",
      A = "",
      b = "";
    if (e.isEarth) {
      let o = "辰戌丑未",
        f = n.filter((g) => o.includes(g)).length;
      u(o)
        ? ((a = "辰戌丑未四库"), (R = "《三命通会》卷六辰戌丑未稼穑法"), (A = o), (b = o))
        : o.includes(t.month.zhi) &&
          f >= 3 &&
          n.every((g) => o.includes(g) || "巳午".includes(g)) &&
          ((a = "四季土旺火生"),
          (R = "《滴天髓·形象》四季土旺稼穑法"),
          (A = [...new Set(n.filter((g) => o.includes(g)))].join("")),
          (b = o));
    } else
      e.sanhe && u(e.sanhe.members)
        ? ((a = `${e.sanhe.members}${e.pattern === "曲直格" ? "木局" : e.pattern === "炎上格" ? "火局" : e.pattern === "从革格" ? "金局" : "水局"}`),
          (R = e.sanhe.method),
          (A = e.sanhe.members),
          (b = e.sanhe.seasonalMonths))
        : e.sanhui &&
          u(e.sanhui.members) &&
          e.sanhui.members.includes(t.month.zhi) &&
          ((a = `${e.sanhui.members}${e.pattern === "曲直格" ? "东方" : e.pattern === "炎上格" ? "南方" : e.pattern === "从革格" ? "西方" : "北方"}`),
          (R = e.sanhui.method),
          (A = e.sanhui.members),
          (b = e.sanhui.members));
    if (!a) return null;
    let m = [...A].map((o) => ({
        branch: o,
        positions: d.filter((f) => t[f].zhi === o),
        hiddenStems: t[d.find((f) => t[f].zhi === o)].hiddenStems.map((f) => f.stem),
      })),
      y = d.flatMap((o) => (e.officers.includes(t[o].gan) ? [{ position: o, stem: t[o].gan }] : [])),
      x = d.flatMap((o) => {
        let f = t[o].zhi;
        return e.allowMemberHiddenOfficer && A.includes(f)
          ? []
          : t[o].hiddenStems.flatMap(({ stem: g }) =>
              e.officers.includes(g) ? [{ position: o, branch: f, stem: g }] : [],
            );
      }),
      T = d.flatMap((o) => {
        let f = t[o].zhi;
        if (A.includes(f)) return [];
        let g = [...A].filter(($) => ht(f, $));
        return g.length ? [{ position: o, branch: f, targets: g }] : [];
      }),
      _ = d.flatMap((o) =>
        o !== "day" && e.outputs.includes(t[o].gan) ? [{ position: o, stem: t[o].gan }] : [],
      ),
      P = d.flatMap((o) =>
        o !== "day" && e.wealths.includes(t[o].gan) ? [{ position: o, stem: t[o].gan }] : [],
      ),
      S = !e.isEarth && !!(e.sanhe && a.startsWith(e.sanhe.members)),
      c = e.isEarth
        ? P.length >= 2 || n.some((o) => "亥子".includes(o))
        : P.length >= 2 || (S && !b.includes(t.month.zhi) && P.length >= 1 && _.length >= 1),
      h = `${e.officers}透干`,
      E = `${e.officers}藏支`,
      N = [
        ...(y.length ? [h] : []),
        ...(x.length ? [E] : []),
        ...(T.length ? ["局外支直接冲局"] : []),
        ...(c
          ? [
              e.isEarth
                ? "强水财破稼穑土势"
                : P.length >= 2
                  ? "财星重透通根破专旺"
                  : "非当季月令且见泄耗成势破专旺",
            ]
          : []),
      ];
    return {
      pattern: e.pattern,
      route: a,
      method: R,
      status: N.length ? "存在反证" : "条件成立",
      dayStem: t.day.gan,
      monthBranch: t.month.zhi,
      members: m,
      visibleOfficer: y,
      hiddenOfficer: x,
      externalClashes: T,
      visibleOutput: _,
      visibleWealth: P,
      blockers: N,
      limitation:
        "按所列传统路线和严格官杀破格口径裁定；食伤透出记为泄秀条件，破格则归回普通正格，综合取用见用神裁定层。",
    };
  }
  function an(t) {
    for (let e of rn) {
      let n = sn(t, e);
      if (n) return n;
    }
    return null;
  }
  function cn(t) {
    let e = sn(t, rn[0]);
    if (!e) return null;
    let { visibleOfficer: n, hiddenOfficer: u, ...a } = e;
    return {
      ...a,
      visibleMetal: n,
      hiddenMetal: u,
      limitation:
        "按所列传统路线和严格金制口径裁定；火土透出分别记为泄秀与财星条件，破格则归回普通正格，综合取用见用神裁定层。",
    };
  }
  var Pe = Q,
    io = D,
    Zt = (t) => t === "正印" || t === "偏印",
    co = (t) => t === "比肩" || t === "劫财",
    ie = (t) => t === "食神" || t === "伤官",
    ce = (t) => t === "正财" || t === "偏财",
    ln = (t) => t === "正官" || t === "七杀",
    Te = (t, e) => Math.abs(d.indexOf(t) - d.indexOf(e)) === 1;
  function mn(t, e, n) {
    let u = t.day.stemElement,
      a = Pe[u],
      R = Pe[a],
      A = new Map(),
      b = (s) => (
        A.has(s) ||
          A.set(
            s,
            at(t, s).filter((z) => z.kind !== "弱藏"),
          ),
        A.get(s)
      ),
      m = (s) => b(s).filter((z) => z.actionable),
      y = d
        .filter((s) => s !== "day")
        .map((s) => ({ position: s, stem: t[s].gan, tenGod: t[s].tenGod, element: t[s].stemElement })),
      x = (s) => m(s.element).length > 0,
      T = y.filter((s) => ie(s.tenGod)),
      _ = T.filter(x),
      P = y.filter((s) => co(s.tenGod)),
      S = e.formations.filter((s) => s.established),
      c = S.find((s) => s.element === a),
      h = S.find((s) => s.element === R),
      E = S.find((s) => s.element === u || Pe[s.element] === u),
      N = Object.fromEntries(d.map((s) => [s, t[s].hiddenStems[0]])),
      o = m(u),
      f = o.filter((s) => s.kind === "本气" || s.kind === "生禄"),
      g = y.filter((s) => Zt(s.tenGod) && x(s) && X(t.month.branchElement, s.element) !== "死"),
      $ = d.every((s) => ce(N[s].tenGod)),
      w = (P.length > 0 && o.length > 0) || g.length > 0 || f.length > 0 || !!E,
      p = $ && T.length > 0 && ["囚", "死"].includes(X(t.month.branchElement, u)) && !w,
      G = {
        allPrincipalWealth: $,
        daySeason: X(t.month.branchElement, u),
        visibleOutput: T,
        visibleCompanions: P,
        activeResources: g,
        dayRoots: o,
        strongDayRoots: f,
        samePartyFormation: E ?? null,
      },
      I = c
        ? c.name === "三合局"
          ? "三合食伤成气"
          : "三会食伤成气"
        : ie(N.month.tenGod)
          ? "月建食伤当权"
          : ie(N.day.tenGod) && _.length >= 2
            ? "食伤并透坐支同气"
            : null;
    if (!I)
      return p
        ? {
            route: null,
            status: "未命中从儿结构",
            outputElement: a,
            wealthElement: R,
            competingWealth: "四支本气皆财",
            wealthConditions: G,
            blockers: [],
            limitation: "按所列顺局和从财条件模型裁定；综合调候与最终取用见用神裁定层。",
          }
        : null;
    let B = [],
      H = new Set();
    for (let s = 0; s < d.length - 1; s++) {
      let z = d[s],
        W = d[s + 1],
        Z = t[z].gan,
        St = t[W].gan;
      a !== "木" ||
        !((Z === "丁" && St === "壬") || (Z === "壬" && St === "丁")) ||
        d.some((dt) => dt !== z && dt !== W && (t[dt].gan === Z || t[dt].gan === St)) ||
        (!c && t.month.branchElement !== a) ||
        (H.add(z),
        H.add(W),
        B.push(`${U[z]}${Z}与${U[W]}${St}紧贴合木，木气得月建或成局支持，按从儿原例记为食伤同向`));
    }
    let M = y.filter((s) => ce(s.tenGod) && !H.has(s.position)),
      O = m(a),
      L = b(R),
      Y = m(R),
      ot = M.length > 0 || !!h || Y.length > 0,
      J = (s, z) => {
        if (!Y.length || io[R] !== st(z)) return !1;
        for (let W of M) {
          if (W.position !== s && !Te(s, W.position)) continue;
          if (t[s].gan === z && Nt[W.stem]?.partner === z) {
            let St = new Set([s, W.position]);
            if (
              !d.some(
                (Mt) => Mt !== "day" && !St.has(Mt) && (t[Mt].gan === et[z] || t[Mt].gan === et[W.stem]),
              )
            )
              continue;
          }
          let Z = `${U[W.position]}${W.stem}财星有根，制${U[s]}${z}印星`;
          return (B.includes(Z) || B.push(Z), !0);
        }
        return !1;
      },
      At = c ? d.filter((s) => c.members.includes(t[s].zhi)) : [],
      Tt = d.filter((s) => ie(N[s].tenGod)),
      ft = y
        .filter((s) => Zt(s.tenGod) && x(s))
        .filter((s) =>
          H.has(s.position)
            ? !1
            : (_.some((W) => Te(s.position, W.position)) ||
                I === "月建食伤当权" ||
                At.some((W) => W === s.position || Te(s.position, W))) &&
              !J(s.position, s.stem),
        ),
      gt = y.filter((s) => ln(s.tenGod) && x(s) && !H.has(s.position)),
      pt = d.flatMap((s) => {
        let z = N[s];
        if (!Zt(z.tenGod)) return [];
        let W = Tt.find((Z) => Z !== s && ht(t[s].zhi, t[Z].zhi));
        return !W || J(s, z.stem)
          ? []
          : [
              {
                position: s,
                branch: t[s].zhi,
                stem: z.stem,
                tenGod: z.tenGod,
                target: W,
                targetBranch: t[W].zhi,
              },
            ];
      }),
      F = Zt(N.month.tenGod),
      it = ln(N.month.tenGod),
      K = F && J("month", N.month.stem),
      rt = d.some((s) => s !== "day" && ht(t[s].zhi, t.day.zhi)),
      yt = Zt(N.day.tenGod) && !rt,
      ct = [
        ...(ot
          ? []
          : [
              L.length
                ? "结构藏财根气受冲减力，承接食伤力度不足"
                : "未见财星明透、财局或结构藏财承接食伤",
            ]),
        ...ft.map((s) => `${U[s.position]}${s.stem}${s.tenGod}明透有根，对食伤形成制约`),
        ...(F && !K ? [`月支本气${N.month.stem}${N.month.tenGod}当权，生身制食伤`] : []),
        ...(yt
          ? [
              `日支坐${t.day.zhi}藏${N.day.stem}${N.day.tenGod}贴身本气印根且未遭六冲，日主有倚不轻易从儿`,
            ]
          : []),
        ...pt.map(
          (s) =>
            `${U[s.position]}${s.branch}藏${s.stem}${s.tenGod}直接冲${U[s.target]}${s.targetBranch}食伤`,
        ),
        ...gt.map((s) => `${U[s.position]}${s.stem}${s.tenGod}明透有根，财气转官杀并与食伤交战`),
        ...(it ? [`月支本气${N.month.stem}${N.month.tenGod}当权，财气转向官杀`] : []),
      ],
      V =
        ct.length === 0 &&
        I === "月建食伤当权" &&
        ce(N.day.tenGod) &&
        ce(N.hour.tenGod) &&
        M.length > 0 &&
        Y.length > 0 &&
        o.length === 0 &&
        P.length === 0,
      l = p ? "四支本气皆财" : V ? "食伤当令而财归日时" : null,
      v = [...new Set([...ct, ...(V ? ["财星明透有根并归日时，按从财优先"] : [])])];
    return {
      route: I,
      status: v.length ? "存在反证" : "条件成立",
      outputElement: a,
      wealthElement: R,
      commanderStem: n,
      competingWealth: l,
      wealthConditions: G,
      visibleOutput: T,
      rootedOutput: _,
      visibleWealth: M,
      outputFormation: c ?? null,
      wealthFormation: h ?? null,
      outputRoots: O,
      wealthRoots: L,
      wealthFlow: ot,
      activeResources: ft,
      activeOfficers: gt,
      hiddenResourceClashes: pt,
      monthResource: F,
      monthResourceResolved: K,
      monthOfficer: it,
      resolutions: B,
      blockers: v,
      limitation:
        "按所列从儿、财星承接及从财优先条件裁定；局部合化与财制印按列明规则执行，未成立时归回普通正格，综合调候与用神见用神裁定层。",
    };
  }
  var un = {
    SPECIALIZED_ZHUANWANG_NAMES: {
      木: "曲直格",
      火: "炎上格",
      土: "稼穑格",
      金: "从革格",
      水: "润下格",
    },
  };
  var Rt = (t) => ["比肩", "劫财", "正印", "偏印"].includes(t),
    mo = (t) => ["比肩", "劫财"].includes(t),
    uo = (t) => ["正印", "偏印"].includes(t),
    hn = (t) => ["食神", "伤官"].includes(t),
    ho = (t) => ["正官", "七杀"].includes(t),
    dn = (t) =>
      ["正财", "偏财"].includes(t)
        ? "财"
        : ["正官", "七杀"].includes(t)
          ? "官杀"
          : ["食神", "伤官"].includes(t)
            ? "食伤"
            : null;
  function fo(t, e, n) {
    let u = t[n].gan,
      a = t[n].stemElement,
      R = d.indexOf(n),
      A = [];
    for (let y of d) {
      if (Math.abs(d.indexOf(y) - R) !== 1) continue;
      let x = t[y].gan;
      if (Nt[u]?.partner === x) {
        let _ = et[u],
          P = et[x];
        d.some((c) => c !== n && c !== y && (t[c].gan === _ || t[c].gan === P)) ||
          A.push(`遭${U[y]}${x}紧贴五合绊住`);
      }
      let T = t[y].stemElement;
      if (D[T] === a) {
        let _ = t[y].branchElement;
        (_ === T ||
          Q[_] === T ||
          ["旺", "相"].includes(X(t.month.branchElement, T)) ||
          e.constraint.some((S) => S.position === y && S.source === "visible-stem" && S.actionable)) &&
          A.push(`遭${U[y]}${x}紧贴强克`);
      }
    }
    let b = t[n].branchElement,
      m = d.some((y) => y !== n && ht(t[y].zhi, t[n].zhi));
    return (D[b] === a && !m && A.push(`坐支${t[n].zhi}本气截脚强克`), A);
  }
  function fn(t, e, n, u, a) {
    let A = ((i) => ut(t.day.gan, i))(n),
      b = !!_e(a),
      m = e.status === "极强" || Ae(e),
      y = e.status === "极弱",
      x = ["year", "month", "hour"].filter((i) => Rt(t[i].tenGod)),
      T = x.length > 0,
      _ = d.filter((i) => t[i].hiddenStems.some((r) => Rt(r.tenGod))),
      P = _.length === 1 ? _[0] : null,
      S =
        P !== null
          ? d.find(
              (i) =>
                i !== P &&
                (i === "day" || Math.abs(d.indexOf(i) - d.indexOf(P)) === 1) &&
                ht(t[P].zhi, t[i].zhi),
            )
          : void 0,
      c =
        (e.status === "身弱" || e.status === "极弱") &&
        e.support.every((i) => !i.actionable) &&
        e.roots.every((i) => !i.actionable) &&
        !Rt(A) &&
        !Rt(t.month.hiddenStems[0].tenGod) &&
        !e.formations.some((i) => i.established && (i.effect === "助身" || i.effect === "生身")) &&
        !b,
      h = c && !T && P !== null && S !== void 0,
      E = x.length === 1 ? x[0] : null,
      N = c && E !== null && (_.length === 0 || (P !== null && S !== void 0)) ? fo(t, e, E) : [],
      o = N.length > 0,
      f = an(t),
      g = f && f.pattern !== "曲直格" ? f : null;
    if (!m && !y && !h && !o && !g) return null;
    let $ = d.flatMap((i) => [
        ...(i === "day" ? [] : [{ position: i, source: "天干", stem: t[i].gan, tenGod: t[i].tenGod }]),
        {
          position: i,
          source: "本气",
          stem: t[i].hiddenStems[0].stem,
          tenGod: t[i].hiddenStems[0].tenGod,
        },
      ]),
      w = d.flatMap((i) =>
        t[i].hiddenStems.slice(1).map((r) => ({ position: i, source: "中余气", ...r })),
      ),
      p = $.filter((i) => Rt(i.tenGod)),
      G = $.filter((i) => !Rt(i.tenGod)),
      I = w.filter((i) => Rt(i.tenGod)),
      B = w.filter((i) => !Rt(i.tenGod)),
      H = e.formations.filter((i) => i.established),
      M = H.filter((i) => i.effect === "助身" || i.effect === "生身"),
      O = H.filter((i) => i.effect !== "助身" && i.effect !== "生身"),
      L = !!g || m,
      Y = L ? G.filter((i) => !hn(i.tenGod)) : p,
      ot = L ? B.filter((i) => !hn(i.tenGod)) : I,
      J = L ? M : O,
      At = [...new Set(ot.map((i) => i.position))],
      Tt = p.some((i) => i.source === "本气" && mo(i.tenGod)) || M.some((i) => i.effect === "助身"),
      Yt = L && Y.some((i) => ho(i.tenGod)),
      ft = L && O.some((i) => i.effect !== "泄身"),
      gt = new Set(
        [...e.roots, ...e.support]
          .filter((i) => i.source === "branch-main-qi" && i.actionable)
          .map((i) => i.position),
      ),
      pt =
        !L &&
        Y.some(
          (i) =>
            i.source === "天干" || (i.source === "本气" && (i.position === "day" || gt.has(i.position))),
        ),
      F = (Y.length === 0 || (J.length > 0 && Y.length <= 1)) && (At.length <= 1 || J.length > 0),
      it = g ? g.status === "条件成立" : L ? F && Tt && !Yt && !ft : F && !pt,
      K = g
        ? g.status === "条件成立" && g.visibleWealth.length === 0
        : Y.length === 0 && ot.length === 0 && (L ? Tt && !ft : !0),
      rt = g ? !0 : L ? Rt(A) : !Rt(A),
      yt = b || (L && u?.status === "条件成立"),
      ct = [
        ...$.flatMap((i) => {
          let r = dn(i.tenGod);
          return r ? [{ source: `${i.position}${i.source}${i.stem}`, category: r }] : [];
        }),
        ...O.map((i) => ({
          source: `${i.members}${i.name}`,
          category: i.effect === "耗身" ? "财" : i.effect === "克身" ? "官杀" : "食伤",
        })),
      ],
      V = [...new Set(ct.map((i) => i.category))],
      l = !L && V.length === 1 && V[0] === "食伤",
      v = o && !l && V.some((i) => i === "财" || i === "官杀"),
      s = h || v;
    if (!m && !y && !s && !g) return null;
    let z = g ? g.status === "条件成立" && !yt : (m || y) && rt && !yt && !l && (K || it),
      W = dn(A),
      Z = W === "官杀" ? "假从杀格" : W === "财" ? "假从财格" : W === "食伤" ? "假从儿格" : "假从势格",
      St = un.SPECIALIZED_ZHUANWANG_NAMES,
      dt = g ? g.pattern : m && !(s && !z) ? St[t.day.stemElement] : void 0,
      Mt =
        s && !z
          ? Z
          : L
            ? "专旺格"
            : V.length === 1 && V[0] === "财"
              ? "从财格"
              : V.length === 1 && V[0] === "官杀"
                ? "从杀格"
                : l
                  ? "从儿格"
                  : "从势格",
      kt = z
        ? "条件成立"
        : h
          ? S === "day"
            ? "假从候选（印根受日支冲破）"
            : "假从候选（独根受邻支冲破）"
          : v
            ? "假从候选（虚浮独干受合克制）"
            : "存在反证",
      _t = P !== null && t[P].hiddenStems.some((i) => uo(i.tenGod)) ? "印根" : "微弱比劫根",
      wt =
        h && !z && P && S
          ? `原局天干无印比，唯一微弱${_t}（${U[P]}${t[P].zhi}）遭${U[S]}${t[S].zhi}直接六冲受破，其余三柱全为财官杀食伤成势，具${Z}候选之象；岁运顺从旺势可论假从，见印比扶身则返正格`
          : v && !z && E
            ? `${P && S ? `原局地支独根${U[P]}${t[P].zhi}遭${U[S]}${t[S].zhi}直冲，` : "原局地支无可用印比实根，"}仅见${U[E]}${t[E].gan}${t[E].tenGod}虚浮透干且${N.join("、")}，其余干支成势，具${Z}候选之象；岁运顺从旺势可论假从，见印比通根扶身则返正格`
            : void 0;
    return {
      candidate: Mt,
      ...(dt ? { specializedName: dt } : {}),
      status: kt,
      strengthStatus: e.status,
      commanderStem: n,
      commanderGod: A,
      commanderSatisfied: rt,
      competingStructure: yt,
      ...(g
        ? { zhuanwangRoute: g.route, zhuanwangMethod: g.method, zhuanwangBlockers: g.blockers }
        : {}),
      direct: $,
      residual: w,
      sameFormations: M,
      oppositeFormations: O,
      opposingDirect: Y,
      opposingResidual: ot,
      residualPositions: At,
      forceSatisfied: it,
      pure: K,
      categoryFacts: ct,
      categories: V,
      ...(wt ? { fakeFollowHint: wt } : {}),
      limitation:
        "按旺势或极弱条件及明干、本气、中余气和成势模型裁定；专旺允许食伤泄秀。综合调候与用神见用神裁定层。",
    };
  }
  var jt = {
    groups: {
      seal: ["正印", "偏印"],
      wealth: ["正财", "偏财"],
      companion: ["比肩", "劫财"],
      output: ["食神", "伤官"],
      officer: ["正官", "七杀"],
      selfAndCompanion: ["日主", "比肩", "劫财"],
    },
    paths: {
      印制伤官: { label: "印星制伤官护官", from: "seal", to: "伤官", visible: "伤官" },
      食神制七杀: { label: "食神制七杀取清", from: "食神", to: "七杀", visible: "七杀" },
      比劫生食伤: { label: "比劫泄秀生食伤", from: "companion", to: "output" },
      食伤生财: { label: "食伤泄比生财", from: "output", to: "pattern" },
      比劫泄秀生财: { label: "比劫→食伤→财", chain: ["比劫生食伤", "食伤生财"] },
      官杀护财: { label: "官杀制比护财", from: "officer", to: "companion" },
      比劫护印: { label: "比劫制财存印", from: "companion", to: "wealth", visible: "wealth" },
      财制偏印: { label: "财星制枭护食", from: "wealth", to: "偏印", visible: "偏印" },
      食神制杀: { label: "食神制七杀", from: "食神", to: "七杀" },
      食神生财: { label: "食神泄秀生财", from: "食神", to: "wealth", visible: "wealth" },
      七杀生印: { label: "七杀生印", from: "七杀", to: "seal" },
      印生身: { label: "印星生身", from: "seal", to: "日主" },
      印化杀: { label: "七杀→印→身", chain: ["七杀生印", "印生身"] },
      印配伤官: { label: "印星配伤官制伤", from: "seal", to: "伤官", visible: "seal" },
      伤官驾杀: { label: "伤官驾七杀", from: "伤官", to: "七杀", visible: "七杀" },
      伤官生财: { label: "伤官泄秀生财", from: "伤官", to: "wealth", visible: "wealth" },
      官杀制比劫: { label: "官杀制身与比劫", from: "officer", to: "selfAndCompanion" },
      食伤泄秀: { label: "日主生食伤泄秀", from: "日主", to: "output" },
      财星承禄劫: { label: "日主克财承载", from: "日主", to: "wealth" },
    },
    patterns: [
      {
        names: ["正官"],
        paths: ["印制伤官", "食神制七杀", "七杀生印", "印生身", "印化杀"],
        requireVisible: { 食神制七杀: "七杀", 七杀生印: "七杀", 印生身: "七杀", 印化杀: "七杀" },
      },
      {
        names: ["正财", "偏财"],
        visible: "companion",
        paths: ["比劫生食伤", "食伤生财", "比劫泄秀生财", "官杀护财"],
      },
      { names: ["正印", "偏印"], paths: ["比劫护印"] },
      {
        names: ["食神"],
        paths: ["财制偏印", "食神制杀", "食神生财"],
        requireVisible: { 食神制杀: "七杀" },
      },
      { names: ["七杀"], paths: ["食神制杀", "七杀生印", "印生身", "印化杀"] },
      { names: ["伤官"], paths: ["印配伤官", "伤官驾杀", "伤官生财"] },
      {
        names: ["jian-lu", "month-blade", "劫财", "比肩"],
        paths: ["官杀制比劫", "食伤泄秀", "财星承禄劫"],
      },
    ],
    breakers: [
      {
        patterns: ["正官"],
        specs: [
          { label: "伤官见官", gods: ["伤官"], repairs: ["印制伤官"] },
          { label: "官杀混杂", gods: ["七杀"], repairs: ["食神制七杀", "印化杀"] },
        ],
      },
      {
        patterns: ["正财", "偏财"],
        specs: [{ label: "比劫夺财", gods: ["比肩", "劫财"], repairs: ["比劫泄秀生财", "官杀护财"] }],
      },
      {
        patterns: ["正印", "偏印"],
        specs: [{ label: "财星破印", gods: ["正财", "偏财"], repairs: ["比劫护印"] }],
      },
      { patterns: ["食神"], specs: [{ label: "枭神夺食", gods: ["偏印"], repairs: ["财制偏印"] }] },
      { patterns: ["伤官"], specs: [{ label: "伤官见官", gods: ["正官"], repairs: ["印配伤官"] }] },
    ],
  };
  var po = new Map(jt.patterns.flatMap((t) => t.names.map((e) => [e, t]))),
    yo = jt.groups,
    So = jt.paths;
  function gn(t, e, n, u) {
    let a = po.get(e);
    if (!a) return [];
    let R = (S) => yo[S] ?? [S === "pattern" ? e : S],
      A = () => {
        let S = at(t, t.day.stemElement),
          c = S.some((h) => h.actionable && h.kind !== "弱藏");
        return {
          position: "day",
          stem: t.day.gan,
          tenGod: "日主",
          rooted: S.length > 0,
          actionable: c,
          monthControlled: !1,
          effective: c && !u.some((h) => h.blocked && h.participants.some((E) => E.position === "day")),
        };
      },
      b = (S) => n.some((c) => S.includes(c.tenGod));
    if (a.visible && !b(R(a.visible))) return [];
    let m = (S) => {
        let c = [...n.filter((o) => S.includes(o.tenGod)), ...(S.includes("日主") ? [A()] : [])],
          h = c.length > 0 || d.some((o) => t[o].hiddenStems.some((f) => S.includes(f.tenGod))),
          E = c.filter((o) => o.actionable),
          N = c.some((o) => o.rooted && !o.actionable && o.monthControlled);
        return {
          items: c,
          exists: h,
          rooted: E,
          uncertain: N,
          failed: c.length > 0 && E.length === 0 && !N,
          available: E.filter((o) => o.effective),
        };
      },
      y = ({ position: S, stem: c, tenGod: h }) => ({ position: S, stem: c, tenGod: h }),
      x = (S, c, h, E) => {
        let N = m(h),
          o = m(E),
          f = ($, w, p = []) => ({ key: S, label: c, status: $, reason: w, pairs: p });
        if (!N.exists || !o.exists) return f("不满足", `缺少${N.exists ? "作用对象" : "来源"}`);
        if ((!N.items.length || !o.items.length) && !N.failed && !o.failed)
          return f("暗藏待透", "存在仅藏不透的作用端");
        if (!N.rooted.length || !o.rooted.length)
          return f(
            N.failed || o.failed ? "不满足" : "根浅受制",
            "作用端缺少可用根气或受月令本气克制减力",
          );
        if (!N.available.length || !o.available.length) return f("不满足", "作用端被合绊阻断");
        let g = N.available.flatMap(($) =>
          o.available
            .filter((w) => Math.abs(d.indexOf($.position) - d.indexOf(w.position)) === 1)
            .map((w) => ({ source: y($), target: y(w) })),
        );
        return g.length
          ? f("满足", "两端透干、有可用根气、紧贴且未被合绊阻断", g)
          : f("遥隔力缓", "两端可用但未见紧贴柱位");
      },
      T = (S, c, h, E) => {
        let N = h.pairs.flatMap(($) =>
            E.pairs
              .filter((w) => $.target.position === w.source.position && $.target.stem === w.source.stem)
              .map((w) => ({ source: $.source, via: $.target, target: w.target })),
          ),
          f = ["根浅受制", "暗藏待透", "遥隔力缓"].find(($) => h.status === $ || E.status === $),
          g =
            h.status === "不满足" || E.status === "不满足"
              ? "不满足"
              : (f ?? (N.length ? "满足" : "不满足"));
        return {
          key: S,
          label: c,
          status: g,
          reason: `${h.label}：${h.status}；${E.label}：${E.status}${g === "不满足" && h.status === "满足" && E.status === "满足" ? "；两段未由同一柱位的中间干承接" : ""}`,
          pairs: g === "满足" ? N : [],
        };
      },
      _ = new Map(),
      P = a.requireVisible ?? {};
    for (let S of a.paths) {
      let c = So[S],
        h = P[S] ?? ("chain" in c ? void 0 : c.visible);
      if (!(h && !b(R(h)))) {
        if ("chain" in c) {
          let [E, N] = c.chain.map((o) => _.get(o));
          _.set(S, T(S, c.label, E, N));
          continue;
        }
        _.set(S, x(S, c.label, R(c.from), R(c.to)));
      }
    }
    return [..._.values()];
  }
  function pn(t, e, n, u, a, R) {
    let A = e === "jian-lu",
      b = e === "month-blade",
      m = A || b ? void 0 : e,
      y = ut(t.day.gan, n),
      x = A
        ? t.month.zhi === zt[t.day.gan]
        : b
          ? t.month.zhi === Wt[t.day.gan]
          : t.month.hiddenStems.some((p) => p.tenGod === m) || y === m,
      T = (p) => u.filter((G) => p.includes(G.tenGod)),
      _ = (p) => {
        let G = T(p),
          I = G.filter((M) => M.effective),
          B = G.some((M) => !M.actionable);
        return {
          status: G.length
            ? I.length
              ? B
                ? "透而减力"
                : "满足"
              : B
                ? "透而减力"
                : "不满足"
            : "不满足",
          effective: I.length > 0,
          uncertain: B,
          stems: I.map(({ position: M, stem: O, tenGod: L }) => ({ position: M, stem: O, tenGod: L })),
        };
      },
      P = (p) => T([p]).length > 0 || d.some((G) => t[G].hiddenStems.some((I) => I.tenGod === p)),
      S = m ? T([m]) : [],
      c =
        A || b
          ? x
            ? "满足"
            : "不满足"
          : !m || !P(m)
            ? "不满足"
            : S.length
              ? S.some((p) => p.rooted)
                ? S.some((p) => p.effective)
                  ? "满足"
                  : _([m]).status
                : "不满足"
              : "暗藏待透";
    if (m === "比肩" || m === "劫财") {
      let p = at(t, t.day.stemElement),
        G = p.filter((M) => M.actionable && M.kind !== "弱藏"),
        I = D,
        H = d
          .flatMap((M) =>
            t[M].hiddenStems.filter((O) => O.tenGod === m).map((O) => ({ position: M, stem: O.stem })),
          )
          .some(
            (M) =>
              G.length > 0 &&
              (M.position !== "month" ||
                M.stem === t.month.hiddenStems[0].stem ||
                I[t.month.branchElement] !== t.day.stemElement ||
                G.some((O) => O.kind === "本气")),
          );
      c =
        !P(m) || !p.length
          ? "不满足"
          : (S.length ? S.some((M) => M.actionable) : H)
            ? "满足"
            : "暗藏待透";
    }
    let h = (p) => a.find((G) => G.key === p),
      N = (jt.breakers.find(({ patterns: p }) => p.includes(e))?.specs ?? []).map(
        ({ label: p, gods: G, repairs: I }) => {
          let B = _(G),
            H = I.map(h).filter((O) => O !== void 0),
            M = H.some((O) => O.status === "满足")
              ? "满足"
              : H.some((O) => O.status !== "满足" && O.status !== "不满足")
                ? "暗藏或遥隔待引"
                : "不满足";
          return { label: p, ...B, repairStatus: M, repairPaths: H.map((O) => O.key) };
        },
      ),
      o = (p) => {
        let G = p.map(h).filter((I) => I !== void 0);
        return G.some(({ status: I }) => I === "满足")
          ? "成格"
          : G.some(({ status: I }) => I !== "满足" && I !== "不满足")
            ? "偏成待运引透"
            : "破格";
      },
      f,
      g,
      $ = N;
    if (!x) ((f = "平常"), (g = "月令及司权未满足当前格局条件"));
    else if (A || b || m === "比肩" || m === "劫财")
      ((f = o(b ? ["官杀制比劫", "食伤泄秀"] : ["官杀制比劫", "食伤泄秀", "财星承禄劫"])),
        (g = b ? "按官杀驾刃或食伤泄秀路径核对" : "按官杀制身、食伤泄秀或财星承载路径核对"));
    else if (c !== "满足") ((f = c === "暗藏待透" ? "格神暗藏待透" : "破格"), (g = `格神条件${c}`));
    else if (m === "七杀") {
      let p = h("食神制杀")?.status === "满足",
        G = h("印化杀")?.status === "满足",
        I = _(["偏印"]),
        B = _(["正财", "偏财"]);
      !G && p && I.effective && !B.effective
        ? ((f = "破格"), (g = "食神制杀遇偏印明透有效夺食且无财星救应，按破格论"))
        : ((f = o(["食神制杀", "印化杀"])), (g = "按食神制杀或七杀生印、印星生身的连续路径核对"));
    } else {
      let p = (m === "正印" || m === "偏印") && ["极强", "身强", "偏强"].includes(R ?? ""),
        G = m === "伤官" && t.day.stemElement === "金" && t.month.branchElement === "水",
        I = N.filter((H) => !((p && H.label === "财星破印") || (G && H.label === "伤官见官")));
      $ = I;
      let B = I.filter((H) => H.effective);
      B.some((H) => H.repairStatus === "不满足")
        ? ((f = "破格"), (g = "存在有效破格项且未见有效救应"))
        : I.some((H) => H.uncertain && H.repairStatus !== "满足")
          ? ((f = "轻度破格偏破"),
            (g =
              "破格项透出但根气受冲或受月令克制减力且未见完整救应，按轻度破格偏破论（岁运扶助易转实破）"))
          : B.length
            ? B.some((H) => H.repairStatus === "暗藏或遥隔待引")
              ? ((f = "破格有救意"),
                (g =
                  "有效破格项存在潜在救应但仅藏不透或隔位未紧贴，按破格有救意（岁运引出救应可复成）论"))
              : ((f = "破而复成"), (g = "各有效破格项均有列出的有效救应路径"))
            : ((f = "成格"),
              (g =
                p && N.some((H) => H.label === "财星破印" && H.effective)
                  ? "身强印旺见财星抑太过，不以破印论"
                  : G && N.some((H) => H.label === "伤官见官" && H.effective)
                    ? "金水伤官见官暖局调候，不按普通伤官见官破格"
                    : "格神可用且未见有效明透破格项"));
    }
    let w =
      m === "正财" || m === "偏财"
        ? ["极强", "身强", "偏强", "中和"].includes(R ?? "")
          ? "满足"
          : "不满足"
        : null;
    return (
      w &&
        w !== "满足" &&
        (f === "成格" || f === "破而复成") &&
        ((g = `有限格神结构为${f}，须岁运比印扶身承财；${g}`), (f = "格成待扶承财")),
      {
        status: f,
        reason: g,
        monthGate: x ? "满足" : "不满足",
        target: m ?? (A ? "建禄" : "月刃"),
        targetCondition: c,
        breakers: $,
        wealthBearing: w,
        limitation: "仅为当前列出条件下的普通格局模型，不代表其他流派或最终用神。",
      }
    );
  }
  function yn(t, e, n, u) {
    let a = d.flatMap((c, h) =>
        d.slice(h + 1).flatMap((E) => {
          let N = t[c].gan,
            o = t[E].gan;
          if (Nt[N]?.partner !== o) return [];
          let f = d[h + 1] === E,
            g = et[N],
            $ = et[o],
            w = d
              .filter((p) => p !== c && p !== E && (t[p].gan === g || t[p].gan === $))
              .map((p) => ({ position: p, stem: t[p].gan }));
          return [
            {
              participants: [
                { position: c, stem: N },
                { position: E, stem: o },
              ],
              adjacent: f,
              clashSources: w,
              blocked: f && w.length === 0,
            },
          ];
        }),
      ),
      R = new Map(),
      A = (c) => (R.has(c) || R.set(c, at(t, c)), R.get(c)),
      b = d
        .filter((c) => c !== "day")
        .map((c) => {
          let h = t[c],
            E = A(h.stemElement),
            N = E.filter((p) => p.actionable && p.kind !== "弱藏"),
            o = t.month.hiddenStems[0].stem,
            f = t.month.branchElement,
            g = c === "month" && o !== h.gan && D[f] === h.stemElement,
            $ = N.length > 0 && (!g || N.some((p) => p.kind === "本气")),
            w = a.filter((p) => p.participants.some((G) => G.position === c) && p.blocked);
          return {
            position: c,
            stem: h.gan,
            tenGod: h.tenGod,
            element: h.stemElement,
            rooted: E.length > 0,
            rootType: E.some((p) => p.stem === h.gan) ? "本根" : E.length ? "同类根" : "无根",
            roots: E.map((p) => ({ ...p, clashSources: p.clashSources.map((G) => ({ ...G })) })),
            monthControlled: g,
            ...(g ? { controller: o } : {}),
            actionable: $,
            harmony: w,
            effective: $ && w.length === 0,
          };
        }),
      m = "ordinaryRule" in e ? e.ordinaryRule : void 0,
      y = m && ["正官", "七杀", "正财", "偏财", "正印", "偏印", "食神", "伤官"].includes(m) ? m : void 0,
      x = t.month.hiddenStems.filter((c) => c.tenGod === y),
      T = ut(t.day.gan, n),
      _ = y
        ? {
            target: y,
            status: x.length || T === y ? "满足" : "不满足",
            monthHiddenStems: x.map((c) => c.stem),
            commanderStem: n,
            commanderGod: T,
            commanderMatches: T === y,
          }
        : null,
      P = m ? gn(t, m, b, a) : [],
      S = m ? pn(t, m, n, b, P, u) : null;
    return {
      visible: b,
      harmonies: a,
      monthGate: _,
      paths: P,
      decision: S,
      limitation: "以上按月令取格、透干根气与制化路径直接裁定，终局喜忌并见用神层。",
    };
  }
  function bo(t) {
    let e = t[2].gan,
      n = Object.fromEntries(
        t.map(({ gan: c, zhi: h }, E) => [
          ["year", "month", "day", "hour"][E],
          {
            gan: c,
            zhi: h,
            ganZhi: c + h,
            stemElement: ke(c),
            branchElement: oe(h),
            stemYinYang: Le(c),
            branchYinYang: ve(h),
            lifeStage: Lt(e, h),
            selfLifeStage: Lt(c, h),
            tenGod: E === 2 ? "日主" : ut(e, c),
            hiddenStems: Se(h).map((N) => ({ stem: N, tenGod: ut(e, N) })),
          },
        ]),
      ),
      u = n.month.hiddenStems[0].stem,
      a = Je(t.length === 3 ? { ...n, hour: { gan: "" } } : n, u);
    if (t.length === 3) return { ordinary: a };
    let R = Ve(n, u),
      A = on(n, R),
      b = Ke(R, A),
      m = cn(n),
      y = mn(n, b, u),
      x = fn(n, b, u, m, y),
      T = tn(a, A, m, y, x),
      { decision: _, paths: P, visible: S } = yn(n, T, u, b.status);
    return {
      ordinary: a,
      overview: T,
      transformation: A,
      quzhi: m,
      conger: y,
      extreme: x,
      decision: _,
      paths: P,
      visible: S,
    };
  }
  return _n(Eo);
})();
function detectGeju(dayPillar, monthPillar, xy) {
  const {
    ordinary: o,
    overview: v,
    decision: d,
    paths: paths,
    transformation: t,
    conger: c,
    extreme: e,
    quzhi: q,
  } = MG34.analyze(xy.pillars.slice(0, 4));
  const m = o.monthBranch,
    day = o.dayMaster,
    h = o.monthHiddenStems,
    a = h[0],
    selected = h.find((i) => i.stem === o.selectedStem);
  const pos = { year: "年", month: "月", hour: "时" };
  const exposed = (i) =>
    ["year", "month", "hour"]
      .filter((k) => i.positions.includes(k))
      .map((k) => pos[k])
      .join("、");
  const main = a.stem + TG_WX[a.stem] + "（" + a.tenGod + "）";
  const month = day + TG_WX[day] + "生" + m + "月，" + m + "中" + main + "当令。";
  const onlyMain = a.positions.length
    ? "本气" + a.stem + "透" + exposed(a) + "干"
    : "本气" + a.stem + "未透";
  const elseShown = h
    .slice(1)
    .filter((i) => i.positions.length)
    .map((i) => i.stem + TG_WX[i.stem] + "（" + i.tenGod + "）透" + exposed(i) + "干");
  const shown = [onlyMain, ...elseShown].join("，");
  const display = (s) => (s === "月刃格" ? "阳刃格" : s);
  const regular = display(o.candidate);
  let name = display(v?.pattern || o.candidate),
    reason = "",
    status = "成格",
    points = "",
    type = "月令取格";
  if (o.rule === "jian-lu" || o.rule === "month-blade")
    reason = day + "日逢" + m + "月，月支为日主" + (o.rule === "jian-lu" ? "禄位" : "阳刃位");
  else if (o.companionPatterns) reason = "甲、丙并透，正财为主，正官为兼";
  else if (selected.positions.length)
    reason = selected === a ? "本气透干优先" : "取月令所藏的" + selected.stem + TG_WX[selected.stem];
  else reason = "无可优先取用的透干，按本气取格";
  const normal = shown + "。" + reason + "。";
  let basis = normal;
  if (!v) {
    status = "三柱暂取";
    points = "时柱不详，透干可能变化。补齐四柱后再看成破与特殊格。";
  } else if (!d) {
    basis = shown + "。月令初取" + regular + "，特殊格优先。";
    if (t?.status === "成化") {
      type = "化气格";
      points = t.verdictReason + "。若有争合或克破化神，须重新核验。";
    } else if (v.pattern === "曲直格" || v.pattern === "专旺格") {
      type = "专旺格";
      const route = v.pattern === "曲直格" ? q.route : e.zhuanwangRoute;
      if (v.pattern === "专旺格" && route) name = e.specializedName || name;
      points =
        (route ? "地支见" + route : "印比成势，日主有强根") +
        "，顺" +
        TG_WX[day] +
        "势取格。须防官杀逆克、财星耗泄或冲散支局。";
    } else {
      type = "从格";
      if (name === "从儿格") points = c.route + "，有财星承接食伤。印星制食或官杀交战可破格。";
      else if (c?.competingWealth)
        points = c.competingWealth + "，财势可从。印比有力、日主扎根时须复核。";
      else
        points =
          "日主极弱，" + e.categories.join("、") + "成势，未见足以扶身的强根。若印比得力，则难从势。";
    }
  } else {
    status = d.status;
    const broken = d.breakers.filter((x) => x.effective || x.uncertain);
    const actual = paths.filter((p) => p.status === "满足").map((p) => p.key);
    const routes =
      o.rule === "七杀"
        ? ["食神制杀", "印化杀"]
        : o.rule === "month-blade"
          ? ["官杀制比劫", "食伤泄秀"]
          : ["官杀制比劫", "食伤泄秀", "财星承禄劫"];
    if (
      ["七杀", "jian-lu", "month-blade", "比肩", "劫财"].includes(o.rule) &&
      (o.rule !== "七杀" || d.targetCondition === "满足")
    ) {
      const details = paths
        .filter((p) => routes.includes(p.key))
        .map((p) => p.key + "（" + p.status + "）");
      points = d.reason.includes("偏印") ? d.reason + "。" : details.join("、") + "。";
    } else if (d.targetCondition !== "满足") {
      points =
        d.targetCondition === "暗藏待透"
          ? d.target + "藏于月支，尚未透干，成格条件待核。"
          : d.target + "虽透，仍须核验根气受冲、月令克制或被合绊的影响。";
    } else if (broken.length) {
      points =
        broken
          .map(
            (b) =>
              b.label +
              (b.effective ? "" : "有象但力弱") +
              "，" +
              (b.repairStatus === "满足"
                ? "有" + b.repairPaths.filter((k) => actual.includes(k)).join("、") + "救应"
                : b.repairStatus === "不满足"
                  ? "未见有效救应"
                  : "救应暗藏或隔位"),
          )
          .join("。") + "。";
    } else if (d.reason.includes("不以破印") || d.reason.includes("金水伤官")) points = d.reason + "。";
    else {
      const hazards = d.breakers.map((x) => x.label).join("、");
      points = d.target + "透干有根，" + (hazards ? "未见有力的" + hazards : "未见明显破格项") + "。";
    }
    if (status === "格成待扶承财") points += "承财仍需印比扶身。";
    if (t && t.status !== "成化") points += t.pair.join("") + "合而未化。";
  }
  return {
    name: name,
    month: month,
    monthRole: a.tenGod,
    selectedStem: o.selectedStem,
    ordinary: regular,
    type: type,
    basis: basis,
    desc: month + basis,
    chengBai: status,
    chengBaiDesc: points,
  };
}
function renderGeju34(g) {
  const card = document.getElementById("geju34");
  const fill = (id, s) => (card.querySelector("#" + id).textContent = s);
  fill("bazi-geju", g.name);
  fill("gj34-state", g.chengBai);
  fill("gj34-month", g.month);
  fill("gj34-basis", g.basis);
  fill("bazi-geju-desc", g.chengBaiDesc);
  fill("gj34-kind", g.type);
}
