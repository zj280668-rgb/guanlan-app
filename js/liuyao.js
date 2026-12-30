var LY40 = (() => {
  var _n = Object.defineProperty;
  var Vt = Object.getOwnPropertyDescriptor;
  var zt = Object.getOwnPropertyNames;
  var Kt = Object.prototype.hasOwnProperty;
  var Xt = (e, n) => {
      for (var i in n) _n(e, i, { get: n[i], enumerable: !0 });
    },
    Jt = (e, n, i, o) => {
      if ((n && typeof n == "object") || typeof n == "function")
        for (let t of zt(n))
          !Kt.call(e, t) &&
            t !== i &&
            _n(e, t, { get: () => n[t], enumerable: !(o = Vt(n, t)) || o.enumerable });
      return e;
    };
  var qt = (e) => Jt(_n({}, "__esModule", { value: !0 }), e);
  var Qo = {};
  Xt(Qo, { cast: () => qo, clear: () => jt, describe: () => gn, read: () => Tn });
  function qe(e) {
    return e.slice(3, 6).join("") + e.slice(0, 3).join("");
  }
  function In(e) {
    return [...e.slice(1, 4), ...e.slice(2, 5)];
  }
  var hi = (e) => e === 7 || e === 9,
    bn = (e) => e === 6 || e === 9;
  var xn = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    $e = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
    Ln = Array.from({ length: 60 }, (e, n) => `${xn[n % 10]}${$e[n % 12]}`),
    mi = new Map(Ln.map((e, n) => [e, n]));
  var U = {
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
  var Te = ["木", "火", "土", "金", "水"],
    Gn = new Set(Te);
  var Bn = ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"],
    Ze = U.STEM_WUXING,
    _e = U.BRANCH_WUXING,
    fi = U.STEM_YINYANG,
    yi = U.BRANCH_YINYANG,
    kn = U.NAYIN_MAP,
    Fn = U.XUN_KONG_MAP,
    Rn = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"],
    Si = U.STEM_CHANGSHENG_START_FIRE,
    eo = { ...Si, ...U.STEM_CHANGSHENG_START_WATER },
    vn = U.WUXING_CHANGSHENG_START,
    bi = U.TIAN_GAN_HE,
    xi = U.TIAN_GAN_CHONG,
    jn = U.LIUHE_MAP,
    no = U.LIUHE_WUXING,
    Ye = U.SANHE_GROUPS,
    Li = U.SANHE_WUXING,
    Ri = U.SANHUI_GROUPS,
    me = U.LIUCHONG_MAP,
    vi = U.ANHE_MAP,
    Pn = U.LIUHAI_MAP,
    Ei = U.LIUPO_MAP,
    io = U.SANXING_MAP,
    On = U.BRANCH_SANXING,
    Ci = U.SANXING_TYPES,
    Yn = U.BRANCH_HIDDEN_STEMS,
    Re = U.SHENG_MAP,
    Ue = U.KE_MAP;
  function wi(e) {
    return Object.fromEntries(Te.map((n) => [n, Te.find((i) => e[i] === n)]));
  }
  var Qe = wi(Re),
    en = wi(Ue),
    to = U.JIE_TERM_MONTH_INDEX;
  function se(e, n = "地支") {
    if (!e || !Object.hasOwn(_e, e)) throw new Error(`${n}无效：${e ?? ""}`);
    return e;
  }
  function Un(e, n = "干支") {
    let i = mi.get(e) ?? -1;
    if (i < 0) throw new Error(`${n}无效：${e}`);
    return i;
  }
  function Ie(e) {
    return $e.indexOf(e);
  }
  function Wn(e, n, i = "follow-fire") {
    if (!Object.hasOwn(vn, e)) throw new Error("五行无效：" + e);
    let o = e === "土" && i === "follow-water" ? "申" : vn[e],
      t = (Ie(se(n)) - Ie(o) + 12) % 12;
    return Rn[t];
  }
  function W(e, n) {
    return jn[se(e)] === se(n);
  }
  function _(e, n) {
    return me[se(e)] === se(n);
  }
  function fe(e, n) {
    return Pn[se(e)] === se(n);
  }
  function Ge(e) {
    return Ci[se(e)];
  }
  function ge(e, n) {
    let i = se(e),
      o = se(n);
    return On[i].includes(o);
  }
  var hs = Object.entries(Ye);
  var oo = { 比和: "兄弟", 生: "子孙", 被生: "父母", 克: "妻财", 被克: "官鬼" };
  function nn(e, n) {
    if (!(!Object.hasOwn(Re, e) || !Object.hasOwn(Re, n)))
      return e === n ? "比和" : Re[e] === n ? "生" : Re[n] === e ? "被生" : Ue[e] === n ? "克" : "被克";
  }
  function ye(e, n) {
    let i = nn(e, n);
    if (!i) throw new Error(`五行生克参数无效：${e || "空"} -> ${n || "空"}`);
    return i;
  }
  function Be(e, n) {
    if (!e || !n) return "";
    let i = nn(e, n);
    return i ? oo[i] : "";
  }
  function B(e, n) {
    return Object.hasOwn(Re, e) && Re[e] === n;
  }
  function G(e, n) {
    return Object.hasOwn(Ue, e) && Ue[e] === n;
  }
  function $i(e, n) {
    let i = nn(e, n);
    if (!i) throw new Error(`无法确定月令五行状态：${e}/${n}`);
    return i === "比和" ? "旺" : i === "生" ? "相" : i === "被生" ? "休" : i === "被克" ? "囚" : "死";
  }
  function Q(e, n) {
    return $i(_e[se(n)], e);
  }
  function F(e) {
    return _e[se(e)];
  }
  function uo(e) {
    let n = Un(e);
    return Bn[Math.floor(n / 10)];
  }
  function Ti(e) {
    let n = uo(e),
      i = Fn[n];
    return [i[0], i[1]];
  }
  var Vn = {
    order: ["青龙", "朱雀", "勾陈", "螣蛇", "白虎", "玄武"],
    starts: { 甲: 0, 乙: 0, 丙: 1, 丁: 1, 戊: 2, 己: 3, 庚: 4, 辛: 4, 壬: 5, 癸: 5 },
  };
  function Ni(e) {
    let n = Vn.order,
      i = Vn.starts;
    if (i[e] === void 0) throw new Error(`日干无效：${e}`);
    return n.map((o, t) => n[(i[e] + t) % 6]);
  }
  function ve(e, n) {
    return Wn(e, n, "follow-water");
  }
  function pe(e, n, i) {
    return e === "土" && n === "巳" && i !== "旺" && i !== "相";
  }
  var Hi = {
    trigrams: [
      { label: "内卦", first: 1, last: 3 },
      { label: "外卦", first: 4, last: 6 },
    ],
  };
  function tn(e, n) {
    let i = new Map();
    for (let o of e) i.set(n(o), o);
    return i;
  }
  function ke(e, n) {
    let i = [];
    for (let o of n) o.when(e) && i.push(typeof o.produce == "function" ? o.produce(e) : o.produce);
    return i;
  }
  function Mi(e, n) {
    let i = e;
    for (let o of n.split(".")) {
      if (i == null || typeof i != "object") return;
      i = i[o];
    }
    return i;
  }
  var Kn = Object.entries(Ye).map(([e, n]) => ({ group: e, members: n })),
    po = new Map(
      Kn.flatMap((e) => e.members.map((n) => [n, { ...e, required: e.members.filter((i) => i !== n) }])),
    ),
    ho = {
      寅: { tomb: "未", clash: "丑" },
      卯: { tomb: "未", clash: "丑" },
      巳: { tomb: "戌", clash: "辰" },
      午: { tomb: "戌", clash: "辰" },
      申: { tomb: "丑", clash: "未" },
      酉: { tomb: "丑", clash: "未" },
      亥: { tomb: "辰", clash: "戌" },
      子: { tomb: "辰", clash: "戌" },
    };
  function zn(e, n, { group: i, members: o }, t, a, r = o) {
    let m = r
      .reduce(
        (u, g) => {
          let h = t.filter((f) => f.branch === g);
          return u.flatMap((f) => h.map((l) => [...f, l]));
        },
        [[]],
      )
      .filter((u) => new Set(u.map(({ position: g }) => g)).size >= a)
      .map((u) => {
        let g = new Set(u.map(({ position: h }) => h));
        return [
          ...new Set(
            u.flatMap((h) => {
              let f =
                h.dongMuPositions !== void 0
                  ? !!h.isExternalTomb || h.dongMuPositions.some((l) => !g.has(l))
                  : !!h.isTomb;
              return [
                ...(h.isVoid || h.isBroken ? [`待${h.branch}填实`] : []),
                ...(h.changedIsVoid ? ["变爻化空待填"] : []),
                ...(h.changedIsBroken ? ["变爻化破待合"] : []),
                ...(f
                  ? [
                      (() => {
                        let l = ho[h.branch];
                        return l ? `待${h.branch}冲墓(${l.clash}冲${l.tomb}墓)` : `待${h.branch}冲墓`;
                      })(),
                    ]
                  : []),
              ];
            }),
          ),
        ];
      });
    if (!m.length || m.some((u) => u.length === 0)) return { description: `${e}${n}` };
    let y = m.filter(
        (u, g) => !m.some((h, f) => f !== g && h.length < u.length && h.every((l) => u.includes(l))),
      ),
      c = [...new Set(y.map((u) => u.join("、")))];
    return {
      description: `${e}，${o.join("")}齐，${c.join("或")}后成三合${i}`,
      pendingConditions: [...new Map(y.map((u) => [u.join("、"), u])).values()],
    };
  }
  function Xn(e, n, i) {
    let o = po.get(n);
    if (!o) return null;
    let { group: t, members: a, required: r } = o,
      d = e.filter(({ branch: c }) => r.includes(c)),
      m = [...new Set(d.map((c) => c.position))].sort((c, u) => c - u);
    if (m.length < 2 || !r.every((c) => d.some((u) => u.branch === c))) return null;
    let y = m.map((c) => `第${c}爻`).join("、");
    return { group: t, members: [...a], ...zn(`${i}${n}与${y}`, `同见三合${t}三支`, o, d, 2, r) };
  }
  var Di = Hi.trigrams;
  function _i(e) {
    let n = [],
      i = tn(e.filter((o) => o.isChanging).reverse(), (o) => o.position);
    for (let o of Kn) {
      let { group: t, members: a } = o,
        r = e.filter((c) => a.includes(c.branch)),
        d = (c) =>
          new Set(c.map((u) => u.position)).size >= 3 && a.every((u) => c.some((g) => g.branch === u)),
        m = (c, u) => {
          n.push({
            group: t,
            members: [...a],
            trigram: u,
            positions: [...new Set(c.map((g) => g.position))].sort((g, h) => g - h),
            ...zn(
              `卦内三动爻（${c.map((g) => `第${g.position}爻${g.branch}`).join("、")}）`,
              `自成三合${t}`,
              o,
              c,
              3,
            ),
          });
        },
        y = Di.map(({ first: c, last: u, label: g }) => ({
          label: g,
          yaos: r.filter(({ position: h }) => h >= c && h <= u),
        })).filter(({ yaos: c }) => d(c));
      for (let { yaos: c, label: u } of y) m(c, u);
      !y.length && d(r) && m(r, "跨内外卦");
      for (let { first: c, last: u, label: g } of Di) {
        if (y.some((s) => s.label === g)) continue;
        let h = i.get(c),
          f = i.get(u);
        if (!h || !f) continue;
        let l = [h, f].flatMap((s) => (s.changedEntry ? [s, s.changedEntry] : [s]));
        a.every((s) => l.some(({ branch: p }) => p === s)) &&
          n.push({
            group: t,
            members: [...a],
            trigram: g,
            positions: [c, u],
            ...zn(`第${c}、${u}两爻动合变爻`, `成三合${t}`, o, l, 2),
          });
      }
    }
    return n;
  }
  function Ii(e, n) {
    let i = new Map();
    for (let t of e) i.has(t.najiaDizhi) || i.set(t.najiaDizhi, t.position);
    let o = [];
    for (let { group: t, members: a } of Kn) {
      if (n.some((g) => g?.group === t)) continue;
      let r = a.filter((g) => i.has(g));
      if (r.length !== 2) continue;
      let d = a.find((g) => !i.has(g));
      if (!d) continue;
      let m = i.get(r[0]),
        y = i.get(r[1]);
      if (m === y) continue;
      let c = m < y ? [m, y] : [y, m],
        u = m < y ? [r[0], r[1]] : [r[1], r[0]];
      o.push({
        group: t,
        members: [...a],
        presentBranches: u,
        missingBranch: d,
        positions: c,
        description: `第${c[0]}、${c[1]}爻(${u.join("")})缺${d}成三合${t}（虚一待用）`,
      });
    }
    return o;
  }
  var Gi = {
    LIUYAO_ADVANCING_CHANGE: { 亥: "子", 寅: "卯", 巳: "午", 申: "酉", 丑: "辰", 辰: "未", 未: "戌" },
  };
  var fo = { 生: "回头生", 克: "回头克", 比和: "比和", 被生: "化泄", 被克: "化耗" };
  function ki(e, n, i, o, t) {
    if (Ie(i) < 0 || Ie(o) < 0) throw new Error(`六爻动变地支无效：${i || "空"}→${o || "空"}`);
    if (typeof t != "boolean") throw new Error("六爻变爻旬空标记必须是布尔值");
    let a = fo[ye(n, e)],
      r = _(i, o) ? ["回头冲", a] : [a];
    return (W(i, o) && r.push("回头合"), t && r.push("化空"), r);
  }
  var Bi = Gi.LIUYAO_ADVANCING_CHANGE;
  function Fi(e, n) {
    return Bi[e] === n ? "化进神" : Bi[n] === e ? "化退神" : null;
  }
  var le = {
    GUA_SHEN_BRANCHES: { yang: "子丑寅卯辰巳", yin: "午未申酉戌亥" },
    LIUYAO_FANYIN_TRIGRAM_PAIRS: {
      乾: ["巽", "坤"],
      巽: ["乾"],
      坎: ["离"],
      离: ["坎"],
      震: ["兑"],
      兑: ["震"],
      坤: ["艮", "乾"],
      艮: ["坤"],
    },
    fanfuRules: {
      卦反吟: { label: "反吟", description: "按乾巽、坎离、震兑、坤艮、乾坤相变" },
      爻反吟: { label: "爻反吟", description: "对应纳甲地支逐位相冲" },
      伏吟: { label: "伏吟", description: "动变后纳甲地支不变" },
    },
    specialPatterns: {
      0: {
        specialPattern: "静卦",
        isChaotic: !1,
        specialAdvice: "六爻安静，以本卦卦意和世应用神为主，不取变爻之象。",
      },
      5: {
        specialPattern: "独静卦",
        isChaotic: !1,
        specialAdvice: "五爻俱动，一爻独静。常见取法以独静爻为关键，同时兼看变卦所示趋势。",
      },
      6: {
        specialPattern: "全动卦",
        isChaotic: !0,
        specialAdvice: "六爻全动，宜总观本卦与变卦气势，不宜按常规逐爻细碎分断。",
        chaoticReason: "六爻全动，属于乱动卦。传统上此类卦不宜按常规多爻细断，宜另取用神旺衰总观。",
      },
    },
    mutualGroups: [
      ["寅", "巳", "申"],
      ["丑", "戌", "未"],
      ["子", "卯"],
    ],
    palaceStages: ["首卦", "一世", "二世", "三世", "四世", "五世", "游魂", "归魂"],
    worldByStage: { 首卦: 6, 一世: 1, 二世: 2, 三世: 3, 四世: 4, 五世: 5, 游魂: 4, 归魂: 3 },
    allMovingPurePatterns: [
      [
        "乾为天",
        {
          specialPattern: "乾卦用九",
          isChaotic: !1,
          specialAdvice: "乾卦六爻皆动，宜以用九“见群龙无首，吉”为主，兼参之卦总势，不按常规逐爻细断。",
        },
      ],
      [
        "坤为地",
        {
          specialPattern: "坤卦用六",
          isChaotic: !1,
          specialAdvice: "坤卦六爻皆动，宜以用六“利永贞”为主，兼参之卦总势，不按常规逐爻细断。",
        },
      ],
    ],
    hiddenSpiritInteraction: {
      hiddenVoid: "伏神旬空，出伏需核日月、动爻、旺衰及出空条件",
      flyingVoid: "飞神旬空，覆盖力减弱",
      flyingMonthBroken: "飞神月破，覆盖力减弱",
      flyingGenerates: "飞神生伏，存在飞神生扶条件",
      hiddenControls: "伏神克飞，存在伏神克制飞神条件",
      flyingControls: "飞神克伏，存在飞神压制条件",
      hiddenGenerates: "伏神生飞，存在伏神泄气条件",
      equal: "飞伏比和，二者五行同气",
      noRelation: "飞伏无直接五行生克",
      review: "出伏仍需结合日月、动爻及旺衰综合核验",
    },
    strengthText: {
      trueVoidDefault: "休囚无生扶且静空",
      trueVoid: "真空无气，须待出空且得旺相值令或有力生扶之期",
      falseVoid: "假空不空，待出空、值日或冲空填实之际起用",
      rescued: "月破有救（{reasons}），待出月填实或逢值/合之期起用",
      unrescued: "月破且无直接日动生合救应，须待出月补破",
    },
  };
  function So(e, n) {
    return e.replace(/\{([\w.]+)\}/g, (i, o) => String(n(o)));
  }
  var ee = (e, n) => So(e, (i) => Mi(n, i));
  function Se(e) {
    return !e.isHuaJue && !e.isHuaMu && !!e.changeRelations?.includes("回头生");
  }
  function En(e) {
    let n = e.changeDirection ? [e.changeDirection] : [];
    for (let i of e.changeRelations ?? []) (i !== "回头生" || Se(e)) && n.push(i);
    return (e.isHuaMu && n.push("化墓"), e.isHuaJue && n.push("化绝"), n);
  }
  function ji(e, n, i) {
    if (!e || !n || !i) return;
    let { position: o, branch: t, sixRelative: a, wuxing: r, isVoid: d } = e,
      m = [
        { name: "月建", branch: n },
        { name: "日辰", branch: i },
      ],
      y = m.filter((p) => F(p.branch) === r),
      c = Q(r, n),
      u = _(t, n),
      g = _(t, i),
      h = m.flatMap((p) => {
        let E = F(p.branch);
        if (pe(r, p.branch, c)) return [p.name + p.branch + "伏神临绝"];
        let S = E === r ? "同气" : B(E, r) ? "生伏" : G(E, r) ? "克伏" : "";
        return S ? [p.name + p.branch + S] : [];
      }),
      f = [`第${o}爻伏${a}${t}${r}`, `月令${c}`, ...h, d && "伏神旬空", u && "伏神月破", g && "日冲伏神"]
        .filter(Boolean)
        .join("·"),
      l = y.map((p) => p.name + p.branch + r).join("、"),
      s = l ? `先取${l}为用，本宫伏神另参` : "日月无同类，取本宫首卦伏神";
    return {
      ref: e,
      season: c,
      broken: u,
      dayClash: g,
      hidden: f,
      timeUse: l,
      source: s,
      label: `用神${a}未现，${s}`,
    };
  }
  function Pi(e) {
    if (!e?.references.some((n) => n.source === "本卦"))
      return e?.references.find((n) => n.source === "伏神");
  }
  function Ee(e, n) {
    let i = e.changeRelations ?? [],
      o = i.includes("化空") || e.changedYao?.isVoid,
      t = !!(n && e.changedYao?.dizhi && _(e.changedYao.dizhi, n)),
      a = e.isHuaJue,
      r =
        e.changeDirection === "化退神" ||
        e.isHuaMu ||
        a ||
        t ||
        o ||
        i.includes("回头克") ||
        i.includes("回头冲"),
      d = !r && (e.changeDirection === "化进神" || Se(e)),
      m = [...new Set([...En(e), t && "化破", o && "化空"].filter(Boolean))].join("、");
    return { broken: t, end: a, impaired: r, supported: d, tags: m };
  }
  function Fe(e) {
    if (!Object.hasOwn(Qe, e)) return { source: "", taboo: "", enemy: "" };
    let n = en[e];
    return { source: Qe[e], taboo: n, enemy: Qe[n] };
  }
  var Jn = Te[0],
    Aa = new Map(
      Te.map((e) => {
        let { source: n, taboo: i } = Fe(e);
        return [Be(Jn, e), { source: Be(Jn, n), taboo: Be(Jn, i) }];
      }),
    );
  var on = le.strengthText;
  function Oi(e, n, i, o, t, a = !1) {
    if (o || !_(e, i) || _(e, n)) return !1;
    let r = F(e),
      d = Q(r, n);
    return d === "旺" || d === "相" || a ? !0 : t && Yi(r, i, n);
  }
  function Yi(e, n, i) {
    return !G(F(n), e) && !G(F(i), e);
  }
  function he(e) {
    return e.isChanging
      ? e.seasonState === "旺" || e.seasonState === "相" || !e.changeRelations?.includes("回头克")
      : !!e.isHiddenMove;
  }
  function sn(e, n) {
    let { broken: i, end: o } = Ee(e, n),
      t = e.changeRelations ?? [];
    return [
      t.includes("回头克") ? "化回头克" : "",
      t.includes("回头冲") ? "化回头冲" : "",
      e.changeDirection === "化退神" ? "化退神" : "",
      t.includes("化空") || e.changedYao?.isVoid ? "化空" : "",
      i ? "化破" : "",
      o ? "化绝" : "",
      e.isHuaMu ? "化墓" : "",
      e.isRiMu ? "入日墓" : "",
      e.isDongMu ? "入动墓" : "",
      e.isRiJue ? "日绝" : "",
      e.isMonthBreak ? "月破" : "",
      e.isDayBreak ? "日破" : "",
      e.isVoid ? "旬空" : "",
    ].filter(Boolean);
  }
  function qn(e, n) {
    return he(e) && !sn(e, n).length;
  }
  function Ne(e, n, i) {
    return n.dongMuPositions?.includes(e.position)
      ? "主用入此动墓"
      : n.wuxing !== "土" || e.najiaDizhi !== "巳"
        ? ""
        : (
              n.receivesSiFire === void 0 && i
                ? pe(n.wuxing, e.najiaDizhi, Q(n.wuxing, i))
                : n.receivesSiFire === !1
            )
          ? "土弱逢巳论绝"
          : "";
  }
  function an(e, n, i) {
    let { source: o, taboo: t } = Fe(n.wuxing),
      a = e.filter((g) => g.isChanging || g.isHiddenMove),
      r = a.filter((g) => g.wuxing === o),
      d = a.filter((g) => g.wuxing === t),
      m = (g) => qn(g, i),
      y = r.filter((g) => m(g) && !Ne(g, n, i)),
      c = d.filter(m),
      u = y.length > 0 && c.length > 0;
    return { sources: r, taboos: d, readySources: y, readyTaboos: c, connected: u };
  }
  function Ui(e, n, i, o) {
    return (
      B(n, e.wuxing) &&
      (e.seasonState === "旺" ||
        e.seasonState === "相" ||
        e.najiaDizhi === i ||
        e.najiaDizhi === o ||
        W(e.najiaDizhi, i) ||
        W(e.najiaDizhi, o) ||
        B(F(i), e.wuxing) ||
        B(F(o), e.wuxing))
    );
  }
  function bo(e, n, i, o) {
    return !n.isChanging ||
      (e.wuxing === "土" && n.wuxing === "土") ||
      n.isVoid ||
      n.isMonthBreak ||
      n.isDayBreak ||
      n.changeRelations?.includes("回头克") ||
      n.changeDirection === "化退神"
      ? !1
      : !Ui(e, n.wuxing, i, o);
  }
  function xo(e, n, i, o) {
    if (e.wuxing !== "土") return !1;
    let t = F(i);
    return (
      e.seasonState === "旺" ||
      e.seasonState === "相" ||
      F(n) === "火" ||
      t === "土" ||
      (i !== "巳" && B(t, e.wuxing)) ||
      o.some((a) => a.position !== e.position && a.najiaDizhi !== "巳" && he(a) && B(a.wuxing, e.wuxing))
    );
  }
  function Wi(e, n, i) {
    let o = new Map(e.map((t) => [t.position, t]));
    for (let t of e) {
      let a = t.changedYao;
      ((t.isHuaMu =
        t.changedLifeStage === "墓" &&
        t.wuxing !== "土" &&
        !!a &&
        !_(a.dizhi, i) &&
        !Ui(t, a.wuxing, n, i)),
        (t.dongMuPositions = (t.movingLifeStages ?? []).flatMap(({ position: r, stage: d }) => {
          if (d !== "墓" || t.wuxing === "土") return [];
          let m = o.get(r);
          return m && bo(t, m, n, i) ? [r] : [];
        })),
        (t.isDongMu = t.dongMuPositions.length > 0),
        (t.isRuMu = !!(t.isRiMu || t.isDongMu || t.isHuaMu)));
    }
    for (let t of e) {
      if (t.isChanging || !t.isDayClash) continue;
      let a = e.flatMap((d) =>
        d.isChanging && he(d) && B(d.wuxing, t.wuxing) && !Ne(d, t) ? [d.position] : [],
      );
      if (
        ((t.isHiddenMove = Oi(t.najiaDizhi, n, i, !1, t.isVoid, a.length > 0)),
        (t.isDayBreak = !t.isHiddenMove),
        !t.isHiddenMove)
      )
        continue;
      let { seasonState: r } = t;
      ((t.hiddenMoveBasis = []),
        (r === "旺" || r === "相") && t.hiddenMoveBasis.push({ kind: "月令旺相", seasonState: r }),
        t.isVoid && Yi(t.wuxing, i, n) && t.hiddenMoveBasis.push({ kind: "旬空冲起" }),
        a.length && t.hiddenMoveBasis.push({ kind: "明动生扶", positions: a }));
    }
    for (let t of e) {
      let a = xo(t, n, i, e);
      (t.wuxing === "土" && (t.receivesSiFire = a),
        (t.isRiJue = t.dayLifeStage === "绝" && !(i === "巳" && a)),
        (t.isHuaJue = t.changedLifeStage === "绝" && !(t.changedYao?.dizhi === "巳" && a)));
    }
  }
  function Ce(e) {
    let { yao: n, monthBranch: i, dayBranch: o, activeYaos: t = [] } = e,
      a = F(i),
      r = F(o),
      d = n.seasonState ?? Q(n.wuxing, i),
      m = n.changeRelations ?? [],
      y = m.includes("化空") || !!n.changedYao?.isVoid,
      c = m.includes("回头克") || n.isHuaJue || n.changeDirection === "化退神" || y,
      u = !1,
      g = !1;
    for (let H of t)
      if (
        !(H.position === n.position || (!H.isChanging && !H.isHiddenMove)) &&
        ((u ||= he(H) && B(H.wuxing, n.wuxing) && !Ne(H, n)),
        (g ||= he(H) && G(H.wuxing, n.wuxing)),
        u && g)
      )
        break;
    let h = d === "旺" || d === "相",
      f = !n.isRiJue && B(r, n.wuxing),
      l = [
        h && `月令${d}`,
        n.najiaDizhi === i && "值月建",
        n.najiaDizhi === o && "值日辰",
        B(a, n.wuxing) && "月建生扶",
        f && "日辰生扶",
        n.isHiddenMove && "日冲冲空为实",
        n.isChanging && !c && "明动不为空",
        u && "卦中动爻生扶",
      ].filter((H) => typeof H == "string"),
      s = m.includes("回头克")
        ? "动而化回头克"
        : n.isHuaJue
          ? "动而化绝"
          : y
            ? "动而化空"
            : "动而化退神",
      p = [
        n.isMonthBreak && "月破兼空",
        !h && `月令${d}`,
        n.isChanging && c && s,
        g && "受动爻克制",
        G(r, n.wuxing) && "受日辰克制",
      ].filter((H) => typeof H == "string"),
      E = d === "死" || d === "囚" || c || G(r, n.wuxing) || g || !!n.isDayBreak;
    if ((n.isMonthBreak && n.najiaDizhi !== o && !f && !u) || (l.length === 0 && E))
      return { status: "真空", reasons: p.length ? p : [on.trueVoidDefault], condition: on.trueVoid };
    let T = l.length ? l : [`月令${d}，未满足真空条件`],
      A = me[n.najiaDizhi],
      N = !!(A && G(F(A), F(n.najiaDizhi))),
      I = !["旺", "相"].includes(d);
    return {
      status: "假空",
      reasons: T,
      condition: I && N ? `假空不空，须待出空/值日填实；${A}冲空兼克（凶冲，非吉用）` : on.falseVoid,
    };
  }
  function we(e) {
    let { yao: n, dayBranch: i, activeYaos: o = [] } = e,
      t = F(i),
      a = n.changeRelations ?? [],
      r = n.changeDirection === "化进神",
      d = n.changeDirection === "化退神",
      m = Se(n),
      y = o.some((u) => u.position !== n.position && he(u) && B(u.wuxing, n.wuxing) && !Ne(u, n)),
      c = ke(n, [
        { when: (u) => u.najiaDizhi === i, produce: "值日辰（破而逢日不破）" },
        { when: (u) => W(u.najiaDizhi, i), produce: "得日辰六合解破" },
        { when: (u) => !u.isRiJue && B(t, u.wuxing), produce: "得日辰生扶" },
        {
          when: (u) =>
            u.isChanging && (r || m || (!a.includes("回头克") && !d && !u.isHuaJue && !u.isHuaMu)),
          produce: r ? "发动化进神" : m ? "发动化回头生" : "明动有基（出月不破）",
        },
        { when: () => y, produce: "得卦中动爻生扶" },
      ]);
    return {
      hasRescue: c.length > 0,
      reasons: c,
      condition: c.length ? ee(on.rescued, { reasons: c.join("、") }) : on.unrescued,
    };
  }
  var Zn = [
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
  var rn = tn(Zn, (e) => e.name),
    cn = tn(Zn, (e) => e.binarySymbol);
  var Qn = {
    palaceHexagrams: {
      乾: ["乾为天", "天风姤", "天山遁", "天地否", "风地观", "山地剥", "火地晋", "火天大有"],
      坎: ["坎为水", "水泽节", "水雷屯", "水火既济", "泽火革", "雷火丰", "地火明夷", "地水师"],
      艮: ["艮为山", "山火贲", "山天大畜", "山泽损", "火泽睽", "天泽履", "风泽中孚", "风山渐"],
      震: ["震为雷", "雷地豫", "雷水解", "雷风恒", "地风升", "水风井", "泽风大过", "泽雷随"],
      巽: ["巽为风", "风天小畜", "风火家人", "风雷益", "天雷无妄", "火雷噬嗑", "山雷颐", "山风蛊"],
      离: ["离为火", "火山旅", "火风鼎", "火水未济", "山水蒙", "风水涣", "天水讼", "天火同人"],
      坤: ["坤为地", "地雷复", "地泽临", "地天泰", "雷天大壮", "泽天夬", "水天需", "水地比"],
      兑: ["兑为泽", "泽水困", "泽地萃", "泽山咸", "水山蹇", "地山谦", "雷山小过", "雷泽归妹"],
    },
    trigramBranches: {
      乾: "子寅辰午申戌",
      震: "子寅辰午申戌",
      坎: "寅辰午申戌子",
      艮: "辰午申戌子寅",
      坤: "未巳卯丑亥酉",
      巽: "丑亥酉未巳卯",
      离: "卯丑亥酉未巳",
      兑: "巳卯丑亥酉未",
    },
  };
  var Vi = {
      1: { name: "乾", symbol: "☰", nature: "天", element: "金", lines: [1, 1, 1] },
      2: { name: "兑", symbol: "☱", nature: "泽", element: "金", lines: [1, 1, 0] },
      3: { name: "离", symbol: "☲", nature: "火", element: "火", lines: [1, 0, 1] },
      4: { name: "震", symbol: "☳", nature: "雷", element: "木", lines: [1, 0, 0] },
      5: { name: "巽", symbol: "☴", nature: "风", element: "木", lines: [0, 1, 1] },
      6: { name: "坎", symbol: "☵", nature: "水", element: "水", lines: [0, 1, 0] },
      7: { name: "艮", symbol: "☶", nature: "山", element: "土", lines: [0, 0, 1] },
      8: { name: "坤", symbol: "☷", nature: "地", element: "土", lines: [0, 0, 0] },
    },
    Va = new Map(
      Object.entries(Vi).map(([e, n]) => [n.lines.join(""), { index: Number(e), trigram: n }]),
    );
  var zi = Object.fromEntries(Object.values(Vi).map((e) => [e.name, e.element]));
  var Ki = {
    乾: ["甲", "壬"],
    坤: ["乙", "癸"],
    艮: ["丙"],
    兑: ["丁"],
    坎: ["戊"],
    离: ["己"],
    震: ["庚"],
    巽: ["辛"],
  };
  var Xi = Object.fromEntries(Object.entries(Ki).map(([e, [n, i = n]]) => [e, [n, i]]));
  function vo(e, n) {
    return { inner: Xi[e || "乾"]?.[0] ?? "", outer: Xi[n || "乾"]?.[1] ?? "" };
  }
  var Ji = Qn.trigramBranches,
    wn = Qn.palaceHexagrams,
    qi = Object.fromEntries(Object.entries(wn).flatMap(([e, n]) => n.map((i) => [i, e]))),
    Eo = le.LIUYAO_FANYIN_TRIGRAM_PAIRS;
  function ei(e) {
    let n = un(e);
    return (
      [
        ["六合卦", W],
        ["六冲卦", _],
      ].find(([, o]) => [0, 1, 2].every((t) => o(n[t], n[t + 3])))?.[0] ?? null
    );
  }
  function ni(e, n, i) {
    let o = ei(e),
      t = i && n ? ei(n) : null,
      a = o && t ? `${o.slice(0, -1)}变${t.slice(0, -1)}` : null;
    return { original: o, changed: t, transition: a };
  }
  function ii(e) {
    let n = Array.from(new Set(e)),
      i = [],
      o = le.mutualGroups;
    for (let t of o) {
      let a = t.filter((r) => n.includes(r));
      if (a.length === t.length && a.some((r, d) => a.slice(d + 1).some((m) => ge(r, m)))) {
        let r = Ge(a[0]);
        r && i.push({ branches: a, type: r });
      }
    }
    for (let t of ["辰", "午", "酉", "亥"])
      if (e.filter((a) => a === t).length >= 2 && ge(t, t)) {
        let a = Ge(t);
        a && i.push({ branches: [t, t], type: a });
      }
    return i;
  }
  function Cn(e) {
    let n = rn.get(e);
    if (!n) throw new Error(`找不到卦象 "${e}"。`);
    return n;
  }
  function We(e) {
    let { lower: n, upper: i } = Cn(e),
      { inner: o, outer: t } = vo(n, i);
    return un(e).map((a, r) => (r < 3 ? o : t) + a);
  }
  function un(e) {
    let { lower: n, upper: i } = Cn(e),
      o = Ji[n],
      t = Ji[i];
    if (o?.length !== 6 || t?.length !== 6) throw new Error(`找不到卦象 "${e}" 的完整纳甲信息。`);
    return [...o.slice(0, 3), ...t.slice(3)];
  }
  function Co(e, n) {
    return Eo[e]?.includes(n) ?? !1;
  }
  var wo = le.fanfuRules,
    Ao = [
      ["lower", "内卦", 0],
      ["upper", "外卦", 3],
    ];
  function ti(e, n, i) {
    let o = { fanyin: [], fuyin: [], labels: [] },
      t = Cn(e),
      a = un(e);
    if (!i || !n) return o;
    let r = Cn(n),
      d = un(n),
      m = Ao.map(([f, l, s]) => {
        let p = a.slice(s, s + 3),
          E = d.slice(s, s + 3),
          S = p.every((N, I) => _(N, E[I])),
          T = Co(t[f], r[f]),
          A = t[f] !== r[f] && p.every((N, I) => N === E[I]);
        return {
          scope: l,
          kind: S ? "爻反吟" : T ? "卦反吟" : null,
          fuyin: A,
          text: `${l}${t[f]}变${r[f]}`,
        };
      }),
      y = (f, l) => {
        if (!l.length) return [];
        let s = l.length === 2 ? "内外" : l[0].scope,
          p = wo[f];
        return [
          {
            kind: f,
            scope: s,
            label: s + p.label,
            description: `${l.map(({ text: E }) => E).join("，")}，${p.description}`,
          },
        ];
      },
      [c, u] = m,
      g = c.kind && c.kind === u.kind ? y(c.kind, m) : m.flatMap((f) => (f.kind ? y(f.kind, [f]) : [])),
      h = y(
        "伏吟",
        m.filter((f) => f.fuyin),
      );
    return { fanyin: g, fuyin: h, labels: [...g, ...h].map((f) => f.label) };
  }
  function $o(e) {
    let n = qi[e],
      i = zi[n];
    if (!i) throw new Error(`找不到卦象 "${e}" 的所属宫位。`);
    return { name: n, wuxing: i };
  }
  function ln(e, { wuxing: n }) {
    let i = un(e);
    if (!Gn.has(n)) throw new Error(`找不到宫位五行 "${n}" 的六亲关系。`);
    return i.map((o) => {
      let t = F(o),
        a = Be(n, t);
      if (!a) throw new Error(`找不到 "${n}" 与 "${t}" 的六亲关系。`);
      return { dizhi: o, wuxing: t, liuqin: a };
    });
  }
  var To = le.palaceStages,
    No = new Map(Object.entries(wn).map(([e, n]) => [e, new Map(n.map((i, o) => [i, To[o]]))])),
    Ho = le.worldByStage;
  function Zi(e) {
    let n = $o(e),
      i = Qi(e, n.name),
      o = Ho[i];
    return { palace: n, palaceStage: i, shiYing: { shi: o, ying: o > 3 ? o - 3 : o + 3 } };
  }
  function Qi(e, n) {
    let i = n || qi[e],
      o = No.get(i);
    if (!o) throw new Error(`找不到宫位 "${i}" 的卦象列表。`);
    let t = o.get(e);
    if (!t) throw new Error(`卦象 "${e}" 不在宫位 "${i}" 的列表中。`);
    return t;
  }
  var Mo = le.specialPatterns,
    Do = new Map(le.allMovingPurePatterns);
  function oi(e, n) {
    return { ...((e === 6 ? Do.get(n) : void 0) ?? Mo[e] ?? { isChaotic: !1 }) };
  }
  var et = le.GUA_SHEN_BRANCHES;
  function si(e, n) {
    if (!Number.isInteger(e) || e < 1 || e > 6) throw new Error(`六爻世爻位置无效：${e}`);
    if (typeof n != "boolean") throw new Error("六爻世爻阴阳标记必须是布尔值");
    let i = (n ? et.yang : et.yin)[e - 1];
    if (!i) throw new Error(`六爻月卦身资料缺失：世爻${e}，${n ? "阳" : "阴"}`);
    return i;
  }
  function ai(e, n) {
    return e
      .filter((i) => i.najiaDizhi === n)
      .map(({ position: i, sixRelative: o }) => ({ branch: n, position: i, sixRelative: o }));
  }
  function nt(e) {
    let {
        hiddenWuxing: n,
        hiddenVoid: i,
        flyingWuxing: o,
        flyingDizhi: t,
        flyingVoid: a,
        monthBranch: r,
      } = e,
      d = le.hiddenSpiritInteraction,
      m = ke(e, [
        { when: () => i, produce: d.hiddenVoid },
        { when: () => a, produce: d.flyingVoid },
        { when: () => !!(r && _(t, r)), produce: d.flyingMonthBroken },
      ]),
      y =
        [
          [r && pe(n, t, Q(n, r)), "伏土休囚逢飞巳，论绝不论生"],
          [B(o, n), d.flyingGenerates],
          [G(n, o), d.hiddenControls],
          [G(o, n), d.flyingControls],
          [B(n, o), d.hiddenGenerates],
          [n === o, d.equal],
        ].find(([c]) => c)?.[1] ?? d.noRelation;
    return [...m, y, d.review].join("；");
  }
  function it(e, n, i, o, t) {
    let a = wn[n.name]?.[0];
    if (!a || a === e) return [];
    let r = new Set(i.map(({ sixRelative: d }) => d));
    return ln(a, n).flatMap(({ liuqin: d, dizhi: m, wuxing: y }, c) => {
      if (r.has(d)) return [];
      let { position: u, sixRelative: g, najiaDizhi: h, wuxing: f } = i[c],
        l = { position: u, sixRelative: g, najiaDizhi: h, wuxing: f },
        s = o.includes(m);
      return [
        {
          sixRelative: d,
          position: c + 1,
          najiaDizhi: m,
          wuxing: y,
          isVoid: s,
          underYao: l,
          interactionEffect: nt({
            hiddenWuxing: y,
            hiddenVoid: s,
            flyingWuxing: f,
            flyingDizhi: h,
            flyingVoid: o.includes(h),
            monthBranch: t,
          }),
        },
      ];
    });
  }
  function _o(e) {
    let n = ["", "", "", "", "", ""];
    return ((n[e.shi - 1] = "世"), (n[e.ying - 1] = "应"), n);
  }
  function tt(e, n) {
    let i = e.yaos;
    if (i.length !== 6) throw new Error(`六爻卦象必须恰好包含 6 爻，实际 ${i.length} 爻。`);
    let o = i.map((L) => Number(hi(L))),
      t = o.map((L, O) => (bn(i[O]) ? 1 - L : L)),
      a = qe(o),
      r = qe(t),
      d = qe(In(o)),
      m = cn.get(a),
      y = cn.get(r),
      c = cn.get(d);
    if (!m || !y || !c) throw new Error(`卦象查找失败: 主=${a}, 变=${r}, 互=${d}`);
    let u = n.day.substring(0, 1),
      g = n.day.substring(1),
      h = n.month.substring(1),
      f = Ni(u),
      { palace: l, palaceStage: s, shiYing: p } = Zi(m.name),
      E = ln(m.name, l),
      S = Ti(n.day),
      T = ln(y.name, l),
      A = (L) => (L === 6 ? "老阴" : L === 9 ? "老阳" : "静爻"),
      N = i.flatMap((L, O) => (bn(L) ? [{ position: O + 1, isChanging: !0, type: A(L) }] : [])),
      { specialPattern: I, specialAdvice: H, isChaotic: j, chaoticReason: P } = oi(N.length, m.name),
      z = [m.name, y.name, N.length > 0],
      R = ni(...z),
      C = ti(...z),
      w = N.map(({ position: L }) => ({ position: L, branch: E[L - 1].dizhi })),
      b = E.map((L, O) => {
        let Xe = bn(i[O]),
          ue = Xe ? T[O] : null,
          Je = Q(L.wuxing, h),
          Oe = ue ? ki(L.wuxing, ue.wuxing, L.dizhi, ue.dizhi, S.includes(ue.dizhi)) : [],
          hn = _(L.dizhi, g),
          mn = _(L.dizhi, h),
          Hn = ue ? Fi(L.dizhi, ue.dizhi) : null,
          fn = S.includes(L.dizhi),
          yn = ve(L.wuxing, g),
          x = w
            .filter(({ position: de }) => de !== O + 1)
            .map(({ position: de, branch: Sn }) => ({
              position: de,
              branch: Sn,
              stage: ve(L.wuxing, Sn),
            })),
          M = ue ? ve(L.wuxing, ue.dizhi) : void 0,
          oe = yn === "墓" && L.wuxing !== "土",
          xe = [g, h].find((de) => W(L.dizhi, de)),
          Le = [g, h].some((de) => L.dizhi !== de && ge(L.dizhi, de));
        return {
          position: O + 1,
          rawValue: i[O],
          yaoType: o[O] ? "阳" : "阴",
          isChanging: Xe,
          changeType: A(i[O]),
          sixGod: f[O],
          sixRelative: L.liuqin,
          najiaDizhi: L.dizhi,
          wuxing: L.wuxing,
          isWorld: p.shi === O + 1,
          isResponse: p.ying === O + 1,
          isVoid: fn,
          isDayClash: hn,
          isDayBreak: !1,
          isMonthBreak: mn,
          isHiddenMove: !1,
          seasonState: Je,
          changeDirection: Hn,
          changeRelations: Oe,
          ...(Oe.includes("回头合") && Oe.includes("回头克") ? { changeCombination: "合中带克" } : {}),
          isSanxing: Le,
          sanxingType: (Le && Ge(L.dizhi)) || void 0,
          isLiuhe: xe !== void 0,
          liuhePartner: xe,
          isLiuhai: fe(L.dizhi, g) || fe(L.dizhi, h),
          dayLifeStage: yn,
          movingLifeStages: x,
          changedLifeStage: M,
          isHuaMu: !1,
          shiErGong: ve(L.wuxing, L.dizhi),
          isRiMu: oe,
          changedYao: ue ? { ...ue, isVoid: S.includes(ue.dizhi) } : null,
        };
      });
    Wi(b, h, g);
    let v = it(m.name, l, b, S, h),
      k = E.map((L) => L.dizhi),
      $ = b.filter(he),
      J = $.map((L) => ({
        position: L.position,
        branch: L.najiaDizhi,
        isChanging: L.isChanging,
        isVoid: L.isVoid,
        isBroken: L.isMonthBreak || L.isDayBreak,
        isTomb: L.isRuMu,
        isExternalTomb: L.isRiMu || L.isHuaMu,
        dongMuPositions: L.dongMuPositions,
        changedEntry: L.changedYao
          ? {
              position: L.position,
              branch: L.changedYao.dizhi,
              changedIsVoid: L.changedYao.isVoid,
              changedIsBroken: _(L.changedYao.dizhi, h) || _(L.changedYao.dizhi, g),
              isTomb:
                L.changedYao.wuxing !== "土" &&
                !_(L.najiaDizhi, L.changedYao.dizhi) &&
                ve(L.changedYao.wuxing, g) === "墓",
            }
          : void 0,
      })),
      K = J.flatMap((L) => (L.changedEntry ? [L, L.changedEntry] : [L])),
      q = Xn(K, g, "日辰"),
      D = Xn(K, h, "月建"),
      te = _i(J),
      V = Ii($, [q, D, ...te]),
      ae = ii(k),
      re = o[p.shi - 1];
    if (re === void 0) throw new Error(`六爻世爻资料缺失：第${p.shi}爻`);
    let Z = si(p.shi, re === 1),
      X = ai(b, Z);
    return {
      originalName: m.name,
      changedName: y.name,
      interName: c.name,
      yaoArray: i,
      changingYaos: N,
      sixGods: f,
      sixRelatives: E.map((L) => L.liuqin),
      najiaDizhi: E.map((L) => L.dizhi),
      wuxing: E.map((L) => L.wuxing),
      worldAndResponse: _o(p),
      voidBranches: S,
      palace: l,
      palaceStage: s,
      ganzhi: n,
      specialPattern: I,
      specialAdvice: H,
      isChaotic: j,
      chaoticReason: P,
      yaosDetail: b,
      hiddenSpirits: v,
      hexagramRelations: R,
      fanfuRelations: C,
      sanheWithDay: q,
      sanheWithMonth: D,
      sanheInHexagramAll: te,
      pendingSanhe: V,
      sanxingInYaos: ae,
      guaShenBranch: Z,
      guaShenAll: X,
      generation: e.generation,
    };
  }
  var Y = {
    TRADITIONAL_RELATIVE_IMAGES: {
      父母: "传统常取文书、消息、单位、房屋、长辈、辛劳等类象",
      兄弟: "传统常取同辈、竞争、合作分配、朋友、资源消耗等类象",
      官鬼: "传统常取职责、职位、压力、忧虑、疾病、官非等类象",
      妻财: "传统常取财物、交易、资源、伴侣或关系对象等类象",
      子孙: "传统常取产出、子女、放松、解忧、医药、财源等类象",
    },
    relativeCandidates: {
      shiye: [
        { label: "事业用神", relative: "官鬼", reason: "事业工作以官鬼为用神。" },
        { label: "文书辅证", relative: "父母", reason: "父母爻作为文书、单位与消息辅证。" },
      ],
      caifu: [
        { label: "财运用神", relative: "妻财", reason: "财运交易以妻财为用神。" },
        { label: "财源辅证", relative: "子孙", reason: "子孙爻作为财源与经营能力辅证。" },
      ],
      guaishen: [
        {
          label: "身心困扰候选",
          relative: "官鬼",
          reason: "仅按传统取官鬼为候选，不能据此诊断疾病或证明超自然原因。",
        },
      ],
      litigation: [
        { label: "官非用神", relative: "官鬼", reason: "官非讼诉以官鬼为官司对手/公门压力主参。" },
        { label: "文书证据", relative: "父母", reason: "父母爻作为合同、诉状与裁决文书辅证。" },
      ],
      academic: [
        { label: "学业用神", relative: "父母", reason: "学业考评与证书以父母为用神。" },
        { label: "官禄辅证", relative: "官鬼", reason: "官鬼爻作为录取、考核门槛与名次辅证。" },
      ],
      house: [
        { label: "家宅用神", relative: "父母", reason: "家宅屋宇与签约置业以父母为用神。" },
        { label: "资财辅证", relative: "妻财", reason: "妻财爻作为置业资金、装修支出与收益辅证。" },
      ],
      lost: [
        { label: "失物用神", relative: "妻财", reason: "失物财物以妻财为用神。" },
        { label: "线索辅证", relative: "子孙", reason: "子孙/父母爻作为寻获线索与文书线索。" },
      ],
      travel: [
        { label: "车船文书", relative: "父母", reason: "父母爻为车船、证件与行程文书辅证。" },
        { label: "旅途平安", relative: "子孙", reason: "子孙爻为出行平安与解忧辅证。" },
      ],
      family: [
        { label: "长辈父母", relative: "父母", reason: "父母爻为家中长辈与庇护主参。" },
        { label: "子女晚辈", relative: "子孙", reason: "子孙爻为子女晚辈与家门和乐主参。" },
        { label: "手足同辈", relative: "兄弟", reason: "兄弟爻为兄弟姐妹与平辈亲属辅证。" },
      ],
      social: [
        { label: "同辈人际", relative: "兄弟", reason: "兄弟爻为人际同辈、合作与竞争主参。" },
        { label: "贵人压力", relative: "官鬼", reason: "官鬼爻为上级、官方助力或是非压力辅证。" },
        { label: "人际资源", relative: "妻财", reason: "妻财爻为合作资源与利益往来辅证。" },
      ],
    },
    roleCandidates: {
      guaishen: [["isWorld", "求测者主轴", "仍须先检查世爻状态与现实因素。"]],
      ganqing: [
        ["isWorld", "关系我方", "感情关系以世爻为我方。"],
        ["isResponse", "关系对方", "感情关系以应爻为对方。"],
      ],
      travel: [
        ["isWorld", "世爻主轴", "出行以世爻为求测者自身主轴。"],
        ["isResponse", "应爻辅轴", "应爻为目的地与旅途外境条件。"],
      ],
      decision: [
        ["isWorld", "我方方案", "抉择以世爻为我方现有或主选方案。"],
        ["isResponse", "彼方方案", "抉择以应爻为外部或备选方案。"],
      ],
      general: [
        ["isWorld", "世爻", "未另指定用神时，以世爻为求测者主轴。"],
        ["isResponse", "应爻辅轴", "应爻用于观察对方与外部条件。"],
      ],
    },
    limitations: [
      "逐爻与伏神事实只记录纳甲、六亲、六神、世应、月日、空破墓及动变条件；资料缺失时不得补造爻位或伏神，资料完整也不单独证明现实吉凶",
      "主题默认用神只是候选；实际问题语义、求测者身份与所问对象可能改变取用。原神、忌神和仇神只按候选五行建立盘内关系，不证明现实助力、阻碍或结果",
      "整卦六合六冲、反吟伏吟、三合、特殊卦象与六亲类象只提供盘内结构和传统事项候选；不得直接写成现实和合冲散、疾病官非、财运关系或固定应期",
      "空亡、月破、日破、休囚死、入墓、回头克冲、化空化退等反证须与支持证据并列；应期只保留触发条件，未给期限时不得换算唯一日期或事件概率",
      "不得按候选、支持、反证或动爻数量生成吉凶总分与成功率；不得仅凭官鬼、白虎、螣蛇等单项证明疾病、灾祸或超自然原因，也不得替代医疗、法律、财务与安全核验",
    ],
    methodology: [
      "先由明确指定或问题主题提出用神候选，再在本卦与伏神中检索，不把候选当成已证实结论。",
      "逐爻保留世应、发动、暗动、月令、月日同支合冲、空破墓、回头生克和进退神证据。",
      "原神取生用神者，忌神取克用神者，仇神取生忌神并克原神者。",
      "六亲类象保留传统原始范围，提示词只把它作为随问题变化的候选，不把单一持世六亲写成现实事件。",
      "只输出支持、反证、限制和触发条件，不生成吉凶总分或成功率。",
    ],
    factText: {
      usefulGodCandidate: {
        limitation:
          "用神候选只记录由明确指定、问题主题或世应动爻提出的取用范围及其盘面匹配；候选不等于已证明现实事项，也不得按候选顺序、数量或匹配数量换算吉凶分与成功率",
        sources: ["当前问题取用范围", "本卦与伏神六亲、爻位及五行逐项匹配"],
      },
      godChainItem: {
        limitation:
          "原神、忌神与仇神只按已选候选五行的生克链定义，并记录盘中是否有对应爻；盘中有无对应不直接证明现实助力、阻碍、吉凶或结果",
        sources: ["当前选定候选五行", "五行生克公共关系", "本卦与伏神逐爻五行"],
      },
      traditionalSymbol: {
        limitation: "六亲只提供随问题变化的事项候选，不证明现实身份、疾病、官非、财运或关系结果",
        sources: ["传统六亲类象表", "当前本卦与伏神六亲排布"],
      },
      line: {
        limitation:
          "逐爻字段是纳甲、世应、月日旺衰与动变规则的计算事实，只限定六爻取证条件，不单独证明现实吉凶、事件、身份、疾病、官非、关系或财务结果",
        sources: ["京房八宫纳甲与六亲排布", "日干起六神与八宫安世应", "起卦月建、日辰、旬空与动变计算"],
      },
      hiddenSpirit: {
        limitation:
          "伏神结构只证明本卦六亲排布中存在伏藏关系；透出、受制或得助仍须结合飞神、月日、动变与现实进展复核",
        sources: ["本宫首卦六亲全集与当前本卦六亲差集", "当前爻位飞伏配对与旬空计算"],
      },
      generation: {
        limitation:
          "起卦来源只说明卦象如何生成以及六个爻值如何录入或生成，不提高卦象证据等级，也不证明预测有效性或现实结果",
      },
      lineCoverage: {
        limitation:
          "六爻覆盖状态只说明当前结果能否完整核验初爻至上爻；缺少、重复或越界爻位时不得反推纳甲、六亲、六神、世应、空破墓或动变内容",
        sources: ["当前逐爻详情的位置、数量与唯一性核验"],
      },
      hiddenSpiritCoverage: {
        limitation:
          "伏神覆盖状态只说明当前结果是否明确保存伏神数组以及是否检出伏神；字段缺失时不得把无记录解释为无伏神，也不得反推伏神位置与六亲",
        sources: ["当前伏神字段存在性与伏神事实数量核验"],
      },
      usefulGodSelection: {
        limitation:
          "用神选择状态只说明当前候选是否在本卦或伏神中找到匹配；缺少匹配时不得硬取用神，已有匹配也仍须结合具体问题语义、求测者身份与现实资料复核",
        sources: ["候选顺序、匹配状态与逐爻引用核验"],
      },
      counterEvidence: {
        limitation:
          "反证事实只表示候选用神命中空亡、月破、日破、休囚死、入墓、回头克冲、化空、化退或未匹配等限制；不得把单项反证直接写成现实失败、灾祸或必然结果",
        sources: ["当前用神候选匹配结果", "对应本卦或伏神支持与限制字段"],
        variants: {
          tabooActive: ["明动/暗动爻五行与用神五行相克核验", "原神同动贪生忘克与忌神动变自损核验"],
          sixClash: ["主卦与变卦六冲结构核验"],
          fanfu: ["主卦与变卦内外卦反吟伏吟核验"],
        },
      },
      counterSummary: {
        limitation:
          "反证汇总只说明当前候选核验是否发现明确限制；未见明确反证不代表现实风险为零，也不得按反证数量换算吉凶分或成功率",
        sources: ["候选 constraints 字段逐项汇总"],
      },
      timing: {
        limitation:
          "六爻应期事实只提供动爻、出空冲实、伏神透出与静卦复核等触发条件；未给期限时不得把爻位、支序或卦数换算唯一日期，也不证明事件必然发生",
      },
      hexagramStructure: {
        limitation:
          "整卦六合六冲、反吟伏吟、特殊卦象与日月三合只描述已计算的卦内结构；不得直接写成现实和合、冲散、反复、成功、失败或固定应期",
      },
      timingSummary: {
        limitation:
          "应期汇总只说明当前盘面保存了哪些触发与边界条件；不得按条件数量、爻位或地支序换算固定天数、绝对日期或事件概率",
        sources: ["逐项应期事实汇总"],
      },
      calculationStep: {
        limitation:
          "计算步骤只证明起卦来源、逐爻、伏神、用神候选、五行作用链、反证与应期事实如何形成当前证据；不证明现实吉凶、预测有效性、事件概率或固定应期",
      },
    },
    steps: {
      lines: { stage: "六爻逐爻计算", dependsOn: ["generation"] },
      "hidden-spirits": { stage: "伏神资料核验", dependsOn: ["lines"] },
      candidates: { stage: "用神候选筛选", dependsOn: ["lines", "hidden-spirits"] },
      "god-chain": {
        stage: "原忌仇神作用链",
        dependsOn: ["candidates"],
        sources: ["所选候选五行与五行生克关系", "本卦与伏神逐项五行匹配"],
      },
      "counter-timing": {
        stage: "反证与应期核验",
        dependsOn: ["lines", "candidates", "god-chain"],
        sources: ["候选空破墓退等限制", "动爻、旬空、伏神与反吟伏吟触发条件"],
      },
    },
    schools: {
      zengshanbuyi: {
        label: "增删卜易口径",
        guaShenRule: "不拘月卦身（专以用神、世应、月日与动变生克定成败）",
        dayClashRule:
          "静爻月破逢日冲仍作日破；暗动依月令旺相、旬空冲起或有效明动生扶，并严辨真空假空与化进退神",
      },
      bushizhengzong: {
        label: "卜筮正宗口径",
        guaShenRule: "专重月卦身（上卦与否、空破及与世应关系纳入核心核验）",
        dayClashRule: "兼参日冲暗动、飞伏生克与世应生克比和",
      },
      huozhulin: {
        label: "火珠林口径",
        guaShenRule: "兼参月卦身与卦宫归属（游魂/归魂定体象）",
        dayClashRule: "古法重日辰冲静爻之引动，需在旺衰边界细辨冲起与冲散",
      },
    },
    LIUYAO_EFFECTIVE_LIFE_STAGES: ["长生", "帝旺", "墓", "绝"],
    lineCoverageText: {
      完整: "六爻资料完整覆盖初爻至上爻，可逐爻核验",
      缺少爻位: "六爻资料缺少第{missing}爻，不得补造缺失爻内容",
      爻位异常: "六爻位置异常：重复{duplicate}；越界{invalid}",
    },
    hiddenCoverageText: {
      有伏神: "当前记录{count}条伏神与飞神配对事实",
      无伏神: "当前结果明确记录伏神数组为空，不补造伏神",
      字段缺失: "旧结果未提供伏神字段，不能据此断定无伏神，也不得反推伏神位置",
    },
    structure: {
      hexagram: {
        key: "hexagram-relation",
        kind: "整卦六合六冲",
        sources: ["主卦与变卦六支六合、六冲完整性核验"],
      },
      fanfu: { kind: "反吟伏吟", sources: ["主卦与变卦内外卦纳甲地支反吟伏吟核验"] },
      special: { kind: "特殊卦象", sources: ["六爻动静数量、乾坤用爻与特殊卦象核验"] },
      chaotic: { key: "chaotic", kind: "特殊卦象", sources: ["动爻数量与乱动条件核验"] },
      day: { key: "sanhe-day", kind: "日辰三合", sources: ["当前动爻、变爻与日支三合成员完整性核验"] },
      month: {
        key: "sanhe-month",
        kind: "月建三合",
        sources: ["当前动爻、变爻与月支三合成员完整性核验"],
      },
      hexagramSanhe: {
        key: "sanhe-hexagram",
        kind: "卦内三合",
        sources: ["当前卦内动爻、暗动爻及变爻三合成员完整性核验"],
      },
      chaoticDefault: "当前卦象标记为乱动结构",
    },
    textReplacements: [
      ["事势增强", "传统上视为合局条件较集中"],
      ["事体不虚", "传统上可作为事项线索"],
      ["(?<!为)主(?!(?:卦|轴|证|判|要|动|客))", "传统类象提示"],
      ["必然", "可能"],
      ["必定", "较可能"],
    ],
    generation: {
      time: {
        label: "时间起卦",
        source: "项目时间戳确定性模拟规则",
        detail: "按起卦时间戳确定性模拟三钱得到六爻值{yaos}；未实摇铜钱，也不是按年月日时取数的传统起法",
      },
      manual: {
        label: "手工录入六爻值",
        source: "调用方手工录入的六个爻值",
        detail: "手工爻值为{yaos}",
      },
      coins: {
        label: "三钱起卦",
        recordedSource: "调用方提供的逐爻三钱结果",
        simulatedSource: "程序随机模拟的逐爻三钱结果",
        recordedDetail: "三钱结果由调用方提供，服务无法证明线下投掷来源",
        simulatedDetail: "三钱结果由程序随机模拟，并非线下实摇",
        line: "第{position}爻{coins}={total}（{name}）",
        names: { 6: "老阴", 7: "少阳", 8: "少阴", 9: "老阳" },
      },
      yarrow: {
        mixed: "手工与程序模拟混合蓍草分堆",
        recorded: "调用方提供的蓍草分堆",
        simulated: "程序随机模拟蓍草分堆",
        source: "《周易衍义》揲蓍十八变与分堆记录",
        header: "分堆方式：{model}",
        line: "第{position}爻：{changes}，爻值{value}",
        change:
          "第{turn}变{initial}策，左{left}右{right}，右挂一，左余{leftRemainder}右余{rightRemainder}，去{removed}余{remaining}",
      },
      source: "六爻起卦方式与原始爻值结果",
    },
    lineText: {
      supportFlags: { isWorld: "临世", isResponse: "临应", isChanging: "发动", isHiddenMove: "暗动" },
      constraintFlags: { isRiMu: "入日墓", isDongMu: "入动墓", isHuaMu: "动而化墓" },
      voidText: "本爻空亡（{status}：{reasons}）",
      rescuedBreak: "月破（有救：{reasons}，出月或逢合可解）",
      broken: "月破（无日辰动爻生合救应）",
      breakSupport: "月破有救（{reasons}）",
      hiddenLine:
        "第{position}爻伏神{sixRelative}{branch}{wuxing}，飞神{flying}覆盖{voidNote}{interaction}",
      flyingEmerged: "{tags}（利伏神引拔）",
      hiddenCover: "受飞神{flying}覆盖",
      flyingSupport: "飞神{flying}生伏",
    },
  };
  function Ve(e) {
    let n = new Map(),
      i,
      o;
    for (let t of e)
      (n.has(t.position) || n.set(t.position, t), t.isWorld && (i ??= t), t.isResponse && (o ??= t));
    return { byPosition: n, isWorld: i, isResponse: o };
  }
  function ot(e) {
    let n = Array.from({ length: 6 }, (t, a) => a + 1),
      i = new Map();
    for (let { position: t } of e) i.set(t, (i.get(t) ?? 0) + 1);
    let o = [...i.keys()].sort((t, a) => t - a);
    return {
      expectedPositions: n,
      actualPositions: o,
      missingPositions: n.filter((t) => !i.has(t)),
      duplicatePositions: o.filter((t) => !Number.isNaN(t) && i.get(t) > 1),
      invalidPositions: o.filter((t) => !Number.isInteger(t) || t < 1 || t > 6),
    };
  }
  function An(e, n, i, o) {
    let t = _(e, i),
      a = G(n, o);
    return t && a ? "冲克" : t ? "冲" : "克";
  }
  function st(e) {
    let n = e.hiddenSpirits;
    if (!n?.length) return [];
    let i = e.ganzhi.month[1],
      o = e.ganzhi.day[1],
      t = [
        { name: "月建", branch: i, element: F(i) },
        { name: "日辰", branch: o, element: F(o) },
      ],
      a = e.yaosDetail.filter((d) => qn(d, i)),
      { byPosition: r } = Ve(e.yaosDetail);
    return n.map((d) => {
      let { position: m, najiaDizhi: y, wuxing: c, underYao: u } = d,
        g = r.get(m),
        h = Q(c, i),
        f = [],
        l = [],
        s = [],
        p = [],
        E = h === "旺" || h === "相";
      E ? l.push(`伏神月令${h}`) : s.push(`伏神月令${h}`);
      let S = t
        .filter((b) => _(b.branch, u.najiaDizhi) || G(b.element, u.wuxing))
        .map((b) => `${b.name}${b.branch}${An(b.branch, b.element, u.najiaDizhi, u.wuxing)}飞神`);
      for (let b of t) {
        let v = `${b.name}${b.branch}`;
        ((b.element === c || (B(b.element, c) && !pe(c, b.branch, h))) && l.push(`${v}生扶伏神`),
          b.name === "日辰" && d.isVoid && E && _(b.branch, y) && !G(b.element, c)
            ? l.push(`${v}冲空起伏`)
            : (_(b.branch, y) || G(b.element, c)) && f.push(`${v}${An(b.branch, b.element, y, c)}伏神`),
          fe(b.branch, y) && s.push(`${v}与伏神相害`));
        let $ = ve(c, b.branch);
        ($ === "墓" && c !== "土" && f.push(`伏神于${v}临${$}`),
          $ === "绝" && (c !== "土" || pe(c, b.branch, h)) && f.push(`伏神于${v}临${$}`),
          $ === "长生" && l.push(`伏神于${v}得长生`));
      }
      let T = ve(c, u.najiaDizhi);
      T === "墓" && c !== "土" && f.push(`伏神于飞神${u.najiaDizhi}临${T}`);
      let A = pe(c, u.najiaDizhi, h);
      (T === "绝" && (c !== "土" || A) && f.push(`伏神于飞神${u.najiaDizhi}临${T}`),
        T === "长生" && l.push("伏神于飞神得长生"));
      for (let b of a)
        b.position !== m &&
          (B(b.wuxing, c) && !pe(c, b.najiaDizhi, h) && l.push(`第${b.position}爻发动生伏`),
          (G(b.wuxing, c) || _(b.najiaDizhi, y)) &&
            s.push(`第${b.position}爻发动${An(b.najiaDizhi, b.wuxing, y, c)}伏神`),
          (G(b.wuxing, u.wuxing) || _(b.najiaDizhi, u.najiaDizhi)) &&
            S.push(`第${b.position}爻发动${An(b.najiaDizhi, b.wuxing, u.najiaDizhi, u.wuxing)}飞神`));
      (g?.isVoid && S.push("飞神旬空"),
        g?.isMonthBreak && S.push("飞神月破"),
        g?.isDayBreak && S.push("飞神日破"),
        g?.seasonState &&
          ["休", "囚", "死"].includes(g.seasonState) &&
          S.push(`飞神月令${g.seasonState}`),
        g?.isRuMu && S.push("飞神入墓"),
        (g?.isRiJue || g?.isHuaJue) && S.push("飞神临绝"));
      let N = B(u.wuxing, c),
        I = N
          ? A
            ? "飞神生伏受限（土伏休囚，巳火论绝）"
            : S.length
              ? `飞神生伏受限（${S.join("、")}）`
              : ""
          : "",
        H = N && !I;
      (H && l.push("飞神生伏"), I && s.push(I), l.push(...S));
      let j = !1,
        P = "";
      (G(u.wuxing, c) || fe(u.najiaDizhi, y)
        ? (S.length
            ? s.push("飞神克害伏神")
            : g?.seasonState === "旺" || g?.seasonState === "相"
              ? f.push("旺相飞神克害伏神")
              : s.push("飞神克害伏神"),
          S.length || p.push("待飞神受冲克或失势"))
        : G(c, u.wuxing)
          ? ((j = E || l.some((v) => !S.includes(v))),
            j
              ? l.push("伏克飞神（出暴）")
              : ((P = "伏克飞神（休囚难出暴）"), s.push(P), p.push("待伏神旺相或得生扶方能出暴")))
          : B(c, u.wuxing) && s.push("伏神生飞而泄气"),
        d.isVoid && (s.push("伏神旬空"), p.push("待伏神出空、填实或冲实")),
        _(i, y) && (s.push("伏神月破"), p.push("待伏神出月或逢合填实")),
        s.push(...f));
      let C = l.some((b) => !S.includes(b)) || (S.length > 0 && f.length === 0);
      (C || p.push("待伏神得日月或有效动爻生扶"),
        f.length && p.push("待解除伏神所受冲克、墓绝或飞神压制"));
      let w = C ? (p.length ? "待时出用" : "有用") : "难出或无用";
      return {
        position: m,
        sixRelative: d.sixRelative,
        branch: y,
        verdict: w,
        conditions: l,
        counters: s,
        pending: p,
        flyingSupports: H,
        supportLimit: I,
        outburst: j,
        outburstLimit: P,
      };
    });
  }
  function ne(e, n) {
    let i = Y.factText[e];
    return { sources: [...(n ? i.variants[n] : i.sources)], limitation: i.limitation };
  }
  var at = new Set(Y.LIUYAO_EFFECTIVE_LIFE_STAGES),
    be = Y.lineText,
    rt = (e) => e === "长生" || e === "帝旺",
    Go = (e) => e === "旺" || e === "相",
    ct = (e) => Object.entries(e).map(([n, i]) => ({ when: (o) => !!o[n], produce: i })),
    Bo = ct(be.supportFlags),
    ko = ct(be.constraintFlags);
  function Fo(e, n, i, o) {
    let t = [...(e.changeRelations ?? [])],
      a = e.isVoid ? Ce({ yao: e, monthBranch: n, dayBranch: i, activeYaos: o }) : null,
      r = e.isMonthBreak ? we({ yao: e, dayBranch: i, activeYaos: o }) : null,
      d = e.movingLifeStages ?? [],
      m = r?.reasons.join("、"),
      y = e.receivesSiFire && i === "巳",
      c = e.wuxing === "土" && i === "子" && e.dayLifeStage === "帝旺",
      u = [
        ...ke(e.isChanging && !he(e) ? { ...e, isChanging: !1 } : e, Bo),
        Go(e.seasonState) ? `月令${e.seasonState}` : "",
        e.najiaDizhi === n ? "值月建" : "",
        e.najiaDizhi === i ? "值日辰" : "",
        W(e.najiaDizhi, n) ? "合月建" : "",
        W(e.najiaDizhi, i) ? "合日辰" : "",
        Se(e) ? "回头生" : "",
        e.changeDirection === "化进神" ? "化进神" : "",
        !c && rt(e.dayLifeStage) && `日辰${e.dayLifeStage}`,
        y && "日辰巳火生扶",
        ...d
          .filter(
            ({ position: s, branch: p, stage: E }) =>
              e.receivesSiFire && p === "巳" && E === "绝" && o.some((S) => S.position === s && he(S)),
          )
          .map(({ position: s }) => `第${s}爻巳火生扶`),
        rt(e.changedLifeStage) && `化${e.changedLifeStage}`,
        r?.hasRescue && ee(be.breakSupport, { reasons: m }),
      ].filter((s) => !!s),
      g = [
        a && ee(be.voidText, { status: a.status, reasons: a.reasons.join("、") }),
        r && (r.hasRescue ? ee(be.rescuedBreak, { reasons: m }) : be.broken),
        e.isDayBreak && "日破",
        ["休", "囚", "死"].includes(e.seasonState ?? "") && `月令${e.seasonState}`,
        ...ke(e, ko),
        e.isRiJue && "日辰逢绝",
        e.isHuaJue && "动而化绝",
        t.includes("回头克") && "回头克",
        t.includes("回头冲") && "回头冲",
        (t.includes("化空") || e.changedYao?.isVoid) && "变爻空亡",
        e.changeDirection === "化退神" && "化退神",
      ].filter((s) => !!s),
      h = e.changedYao,
      f = h
        ? {
            sixRelative: h.liuqin,
            branch: h.dizhi,
            wuxing: h.wuxing,
            isVoid: h.isVoid,
            relations: t,
            direction: e.changeDirection,
          }
        : void 0;
    return {
      reference: {
        key: `liuyao:reference:line:${e.position}`,
        factKey: `本卦:第${e.position}爻`,
        source: "本卦",
        status: "已匹配",
        position: e.position,
        sixRelative: e.sixRelative,
        branch: e.najiaDizhi,
        wuxing: e.wuxing,
        isWorld: e.isWorld,
        isResponse: e.isResponse,
        isChanging: e.isChanging,
        isVoid: e.isVoid,
        support: u,
        constraints: g,
        ...(f ? { changedYao: f } : {}),
      },
      voidAssessment: a,
      monthBreakAssessment: r,
    };
  }
  function jo(e, n, i) {
    let { underYao: o } = e,
      t = o.sixRelative + o.najiaDizhi,
      a = G(o.wuxing, e.wuxing),
      r = B(e.wuxing, o.wuxing),
      d = [
        n?.isVoid ? "飞神旬空" : "",
        n?.isMonthBreak ? "飞神月破" : "",
        n?.isDayBreak ? "飞神日破" : n?.isDayClash ? "飞神受日冲" : "",
      ].filter(Boolean);
    return {
      key: `liuyao:reference:hidden:${e.position}:${e.sixRelative}`,
      factKey: `伏神:第${e.position}爻:${e.sixRelative}`,
      source: "伏神",
      status: "已匹配",
      position: e.position,
      sixRelative: e.sixRelative,
      branch: e.najiaDizhi,
      wuxing: e.wuxing,
      isVoid: e.isVoid,
      support: [
        i.flyingSupports ? ee(be.flyingSupport, { flying: t }) : "",
        i.outburst ? "伏克飞神（出暴利透出）" : "",
        d.length ? ee(be.flyingEmerged, { tags: d.join("、") }) : "",
      ].filter(Boolean),
      constraints: [
        "伏藏待透",
        ee(be.hiddenCover, { flying: t + o.wuxing }),
        i.supportLimit,
        i.outburstLimit,
        a ? "飞神克伏（压制较重）" : "",
        r ? "伏生飞神（泄气）" : "",
        e.isVoid ? "伏神空亡" : "",
      ].filter(Boolean),
    };
  }
  function ut(e, n, i, o, t) {
    let a = e.yaosDetail.filter((y) => y.isChanging || y.isHiddenMove),
      r = e.yaosDetail.map((y) => Fo(y, n, i, a)),
      d = r.map((y) => y.reference),
      m = (e.hiddenSpirits ?? []).map((y, c) => jo(y, o.get(y.position), t[c]));
    return { visible: d, hidden: m, activeYaos: a, lineFacts: Po(e, n, i, r) };
  }
  function Po(e, n, i, o) {
    return e.yaosDetail.map((t, a) => {
      let { reference: r, voidAssessment: d, monthBreakAssessment: m } = o[a],
        y = [...(t.isWorld ? ["世爻"] : []), ...(t.isResponse ? ["应爻"] : [])],
        c = [
          t.najiaDizhi === n ? "值月建" : "",
          W(t.najiaDizhi, n) ? "合月建" : "",
          t.isMonthBreak ? "月破" : "",
          t.najiaDizhi !== n && ge(t.najiaDizhi, n) ? "与月建成刑" : "",
        ].filter(Boolean),
        u = F(i),
        g = W(t.najiaDizhi, i) || t.najiaDizhi === i || r.support.includes("日辰巳火生扶"),
        h = t.isHiddenMove || t.isDayBreak || (t.isChanging && t.isDayClash),
        f = [
          t.najiaDizhi === i ? "值日辰" : "",
          W(t.najiaDizhi, i) ? "合日辰" : "",
          t.isHiddenMove
            ? "日冲暗动"
            : t.isDayBreak
              ? "日冲成破"
              : t.isChanging && t.isDayClash
                ? "日辰冲动"
                : "",
          t.isRiMu ? "入日墓" : "",
          t.najiaDizhi !== i && ge(t.najiaDizhi, i) ? "与日辰成刑" : "",
          r.support.includes("日辰巳火生扶") ? "日辰巳火生扶" : "",
          !g && !t.isRiJue && B(u, t.wuxing) ? "日生(五行)" : "",
          !h && G(u, t.wuxing) ? "日克" : "",
        ].filter(Boolean),
        l = [
          t.dongMuPositions?.length ? `入动墓（第${t.dongMuPositions.join("、")}爻）` : "",
          t.isHuaMu ? "动而化墓" : "",
        ].filter(Boolean),
        s = t.isChanging ? "明动" : t.isHiddenMove ? "暗动" : "静爻",
        p =
          (t.dayLifeStage === "绝" && !t.isRiJue) || (t.dayLifeStage === "墓" && !t.isRiMu)
            ? void 0
            : t.dayLifeStage,
        E =
          t.changedLifeStage === "墓" || (t.changedLifeStage === "绝" && !t.isHuaJue)
            ? void 0
            : t.changedLifeStage,
        S = r.changedYao && { ...r.changedYao, relations: [...r.changedYao.relations] },
        T = [
          `第${t.position}爻${t.sixRelative}${t.najiaDizhi}${t.wuxing}`,
          `六神${t.sixGod}`,
          y.length ? y.join("、") : "",
          s,
          t.seasonState ? `月令${t.seasonState}` : "",
          c.join("、"),
          f.join("、"),
          l.join("、"),
          t.isVoid ? "本爻空亡" : "",
          p &&
          (at.has(p) || (p === "死" && (t.isWorld || t.isResponse))) &&
          !(p === "墓" && f.includes("入日墓")) &&
          !(t.wuxing === "土" && i === "子" && p === "帝旺")
            ? p === "死"
              ? "长生日死"
              : `长生日${p}`
            : "",
          S
            ? (() => {
                let A = Q(S.wuxing, n),
                  N = _(S.branch, n),
                  H = _(S.branch, i) && ["休", "囚", "死"].includes(A),
                  j = G(u, S.wuxing) ? "变爻受日克" : B(u, S.wuxing) ? "变爻得日生(五行)" : "",
                  P = [N ? "化月破" : H ? "变日破" : A === "囚" || A === "死" ? `月${A}` : "", j]
                    .filter(Boolean)
                    .join("、"),
                  z =
                    ge(t.najiaDizhi, S.branch) &&
                    !(
                      ["寅", "巳", "申"].includes(t.najiaDizhi) &&
                      ["寅", "巳", "申"].includes(S.branch) &&
                      !["寅", "巳", "申"].every((w) =>
                        e.yaosDetail.some(
                          (b) => b.najiaDizhi === w || (b.isChanging && b.changedYao?.dizhi === w),
                        ),
                      )
                    ) &&
                    !(
                      ["丑", "戌", "未"].includes(t.najiaDizhi) &&
                      ["丑", "戌", "未"].includes(S.branch) &&
                      !["丑", "戌", "未"].every((w) =>
                        e.yaosDetail.some(
                          (b) => b.najiaDizhi === w || (b.isChanging && b.changedYao?.dizhi === w),
                        ),
                      )
                    ),
                  R = fe(t.najiaDizhi, S.branch),
                  C = [
                    ...S.relations.map((w) =>
                      w !== "回头生" || Se(t)
                        ? w
                        : t.isHuaMu
                          ? "五行相生，化墓不计生扶"
                          : "五行相生，土弱仍论绝",
                    ),
                    ...(z ? ["动变相刑"] : []),
                    ...(R ? ["动变相害"] : []),
                  ];
                return `化${S.sixRelative}${S.branch}${S.wuxing}${E && at.has(E) ? `、化${E}` : ""}${P ? `、${P}` : ""}${S.direction ? `、${S.direction}` : ""}${C.length ? `、${C.join("、")}` : S.isVoid ? "、变爻空亡" : ""}`;
              })()
            : "",
        ]
          .filter(Boolean)
          .join("；");
      return {
        key: r.factKey,
        status: "已计算",
        position: t.position,
        rawValue: t.rawValue,
        yaoType: t.yaoType,
        changeType: t.changeType,
        sixGod: t.sixGod,
        sixRelative: t.sixRelative,
        najia: { branch: t.najiaDizhi, wuxing: t.wuxing },
        roles: y,
        activity: s,
        ...(t.hiddenMoveBasis ? { hiddenMoveBasis: t.hiddenMoveBasis } : {}),
        monthState: { branch: n, seasonState: t.seasonState, relations: c },
        dayState: { branch: i, relations: f },
        traditionalRelations: {
          twelveStage: t.shiErGong,
          dayLifeStage: t.dayLifeStage,
          movingLifeStages: t.movingLifeStages,
          changedLifeStage: t.changedLifeStage,
          isRiMu: !!t.isRiMu,
          dongMuPositions: [...(t.dongMuPositions ?? [])],
          isHuaMu: !!t.isHuaMu,
          isRiJue: !!t.isRiJue,
          isHuaJue: !!t.isHuaJue,
          sanxingType: t.isSanxing ? t.sanxingType : void 0,
          liuhePartner: t.isLiuhe ? t.liuhePartner : void 0,
          isLiuhai: !!t.isLiuhai,
          isRuMu: !!t.isRuMu,
        },
        isVoid: t.isVoid,
        ...(d ? { voidAssessment: d } : {}),
        ...(m ? { monthBreakAssessment: m } : {}),
        support: [...r.support],
        constraints: [...r.constraints],
        ...(S ? { changedYao: S } : {}),
        promptText: T,
        ...ne("line"),
      };
    });
  }
  function lt(e, n) {
    return (e.hiddenSpirits ?? []).map((i, o) => {
      let t = n[o],
        { sixRelative: a, najiaDizhi: r, wuxing: d } = i.underYao;
      return {
        key: t.factKey,
        status: "已计算",
        position: i.position,
        sixRelative: i.sixRelative,
        najia: { branch: i.najiaDizhi, wuxing: i.wuxing },
        isVoid: i.isVoid,
        coveringLine: i.underYao,
        support: [...t.support],
        constraints: [...t.constraints],
        promptText: ee(be.hiddenLine, {
          position: i.position,
          sixRelative: i.sixRelative,
          branch: i.najiaDizhi,
          wuxing: i.wuxing,
          flying: a + r + d,
          voidNote: i.isVoid ? "，伏神空亡" : "",
          interaction: i.interactionEffect ? `，${i.interactionEffect}` : "",
        }),
        ...ne("hiddenSpirit"),
      };
    });
  }
  function dt(e) {
    let n = ot(e),
      { missingPositions: i, duplicatePositions: o, invalidPositions: t } = n,
      a = o.length || t.length ? "爻位异常" : i.length ? "缺少爻位" : "完整";
    return {
      key: "liuyao:line-coverage",
      status: a,
      ...n,
      lineFactKeys: e.map(({ key: r }) => r),
      promptText: ee(Y.lineCoverageText[a], {
        missing: i.join("、"),
        duplicate: o.join("、") || "无",
        invalid: t.join("、") || "无",
      }),
      ...ne("lineCoverage"),
    };
  }
  function gt(e, n) {
    let i = Array.isArray(e.hiddenSpirits) ? (n.length ? "有伏神" : "无伏神") : "字段缺失";
    return {
      key: "liuyao:hidden-spirit-coverage",
      status: i,
      hiddenSpiritFactKeys: n.map(({ key: o }) => o),
      promptText: ee(Y.hiddenCoverageText[i], { count: n.length }),
      ...ne("hiddenSpiritCoverage"),
    };
  }
  var pt = [
    ["明动优先", (e) => !!e.isChanging],
    ["暗动优先", (e) => !!(!e.isChanging && e.isHiddenMove)],
    ["不空不破优先", (e) => !(e.isVoid || e.isMonthBreak || e.isDayBreak)],
    ["持世优先", (e) => !!e.isWorld],
    ["临应优先", (e) => !!e.isResponse],
    ["旺相优先", (e) => e.seasonState === "旺"],
    ["旺相优先", (e) => e.seasonState === "相"],
  ];
  function $n(e) {
    return pt.reduce((n, [, i]) => n * 2 + Number(i(e)), 0);
  }
  function ht(e, n) {
    let i = n.reduce((o, t) => ($n(o) >= $n(t) ? o : t));
    return pt.find(([, o]) => o(e) !== o(i))?.[0] ?? "同级按爻序";
  }
  function He(e, n, i) {
    let o = n && new Set(n.references.filter((a) => a.source === "本卦").map((a) => a.position)),
      t;
    for (let a of e)
      (o ? !o.has(a.position) : a.sixRelative !== i) || ((!t || $n(a) > $n(t)) && (t = a));
    return t;
  }
  function mt(e, n, i, o, t, a, r, d) {
    let m = [...new Set(d ?? [])];
    if (!m.length) return [];
    let y = new Map(),
      c,
      u;
    for (let p of n)
      (y.has(p.position) || y.set(p.position, p),
        p.roles.includes("世爻") && (c ??= p),
        p.roles.includes("应爻") && (u ??= p));
    let g = ji(Pi(t), a, r),
      h = He(e.yaosDetail, t),
      f = h && y.get(h.position),
      l = t?.relative ? `主用神${t.label}` : (t?.label ?? "事项用神"),
      s = (p, E) => {
        if (!p) return `${E}未定位`;
        let S =
            [p.monthState.seasonState, ...p.monthState.relations].filter(Boolean).join("、") || "平势",
          T = p.dayState.relations.join("、") || "无特殊生克冲合";
        return `${E}（第${p.position}爻${p.sixRelative}${p.najia.branch}${p.najia.wuxing}）：月建${a}[${S}]，日辰${r}[${T}]${p.isVoid ? "，逢旬空" : ""}`;
      };
    return m.map((p) => {
      if (p === "zengshanbuyi") {
        let A = [];
        (g ? A.push(`${g.label}（${g.hidden}）`) : f ? A.push(s(f, l)) : A.push(s(c, "世爻参照")),
          u && u.position !== f?.position && A.push(s(u, "应爻")));
        let N = [],
          I = [],
          H = [];
        for (let $ of e.yaosDetail) {
          if (!$.isChanging) continue;
          let { tags: J, impaired: K, supported: q } = Ee($, a),
            D = `第${$.position}爻${$.sixRelative}${$.najiaDizhi}动变（${J || "动变平势"}）`;
          (K ? I : q ? N : H).push(D);
        }
        (N.length && A.push(`动变进生（须分用、原、忌）：${N.join("；")}`),
          I.length && A.push(`动变退克/受制：${I.join("；")}`),
          H.length && A.push(`其他动变：${H.join("；")}`));
        let j = [],
          P = [],
          z;
        for (let $ of e.yaosDetail) {
          if (!$.isChanging && $.isMonthBreak && $.isDayClash)
            j.push(
              `第${$.position}爻${$.sixRelative}${$.najiaDizhi}月破又逢日冲，依《增删卜易》定作日破不起用，不作暗动`,
            );
          else if ($.isHiddenMove) {
            let J = n[$.position - 1]?.hiddenMoveBasis?.map((K) =>
              K.kind === "明动生扶"
                ? K.positions.map((q) => `第${q}爻`).join("、") + "明动生扶"
                : K.kind === "月令旺相"
                  ? `月令${K.seasonState}`
                  : K.kind,
            );
            (j.push(
              `第${$.position}爻${$.sixRelative}${$.najiaDizhi}月令${$.seasonState}，逢日冲暗动${J?.length ? `（依据：${J.join("、")}）` : ""}`,
            ),
              $.position === f?.position && P.push(`主用${$.najiaDizhi}暗动，核当日或逢合日`));
          } else
            !$.isChanging &&
              $.isDayBreak &&
              j.push(`第${$.position}爻${$.sixRelative}${$.najiaDizhi}休囚逢日冲作日破，目下失力`);
          if ($.isVoid) {
            let J = Ce({ yao: $, monthBranch: a, dayBranch: r, activeYaos: e.yaosDetail });
            ($.position === f?.position && (z = J),
              j.push(
                `第${$.position}爻${$.sixRelative}${$.najiaDizhi}属${J.status}（${J.reasons.join("、")}）`,
              ));
          }
        }
        if ((j.length && A.push(`暗动/日破/旬空辨析：${j.join("；")}`), !g && (!f || !h)))
          return (
            A.push("事项用神未定，世应仅作参照，不据世爻代定事项吉凶或应期"),
            { school: p, ...Y.schools.zengshanbuyi, findings: A }
          );
        if (g)
          return (
            A.push(
              g.timeUse
                ? `应期条件：先核${g.timeUse}的当令与冲合，伏神出伏条件分读，勿代用世爻旺衰`
                : `应期条件：核${g.ref.branch}伏于第${g.ref.position}爻的飞伏生克${g.ref.isVoid ? "、出空" : ""}${g.broken ? "、出月解破" : ""}及日月引拔`,
            ),
            { school: p, ...Y.schools.zengshanbuyi, findings: A }
          );
        let R = F(r),
          C = !!(
            f &&
            (f.monthState.seasonState === "旺" ||
              f.monthState.seasonState === "相" ||
              (!h?.isRiJue && B(R, f.najia.wuxing)) ||
              f.dayState.relations.some(
                ($) => $ === "值日辰" || $.includes("生") || $.includes("扶") || $.includes("合"),
              ))
          ),
          w = !!(
            f &&
            (f.monthState.relations.includes("月破") ||
              f.constraints.includes("日破") ||
              f.constraints.some(($) => $.includes("回头克") || $.includes("化退")))
          ),
          b = h?.isChanging && Ee(h, a).impaired,
          v = f && (G(R, f.najia.wuxing) || G(F(a), f.najia.wuxing)),
          k =
            w || b
              ? `吉凶倾向：${l}逢破或动变受制，阻力偏重、难速成，宜守避防损或待合破旺时再图`
              : h?.isRiMu || h?.isDongMu || h?.isRiJue
                ? `吉凶倾向：${l}见${[h.isRiMu && "日墓", h.isDongMu && "动墓", h.isRiJue && "日绝"].filter(Boolean).join("、")}，核解墓或得生扶条件`
                : v
                  ? `吉凶倾向：${l}有日月克制，须结合旺衰与救应分辨`
                  : C && !f?.isVoid
                    ? `吉凶倾向：${l}有旺相或日辰助力，仍须兼核动爻对主用的生克`
                    : C && z?.status === "假空"
                      ? `吉凶倾向：${l}有助而逢假空，先核出空填实条件`
                      : `吉凶倾向：${l}月令${f?.monthState.seasonState ?? "待核"}，须分动爻生克方向，不按进退总数定吉凶`;
        return (
          h?.isMonthBreak && P.push(we({ yao: h, dayBranch: r, activeYaos: e.yaosDetail }).condition),
          z && P.push(z.condition),
          P.length || P.push(`核${l}（${f?.najia.branch ?? ""}）值日、逢生扶及制约解除之期`),
          A.push(`${k}；应期条件：${[...new Set(P)].join("；")}`),
          { school: p, ...Y.schools.zengshanbuyi, findings: A }
        );
      }
      if (p === "bushizhengzong") {
        let A = [];
        e.guaShenAll.length ||
          A.push(`月卦身${e.guaShenBranch}伏藏未上主卦，依《卜筮正宗》主事体尚缺依托或关键条件未显`);
        for (let N of e.guaShenAll) {
          let I = i.byPosition.get(N.position),
            H = e.voidBranches.includes(N.branch) ? "逢旬空" : "",
            j = [
              I?.isWorld ? "临世" : I?.isResponse ? "临应" : "",
              H,
              I?.isMonthBreak ? "月破" : "",
              I?.isDayBreak ? "日破" : "",
            ].filter(Boolean);
          A.push(
            `月卦身${N.branch}（${N.sixRelative}）落第${N.position}爻${j.length ? `［${j.join("、")}］` : "（未见空破）"}`,
          );
        }
        A.push(s(c, "世爻"));
        for (let N of o) A.push(N.promptText);
        return { school: p, ...Y.schools.bushizhengzong, findings: A };
      }
      let E = e.yaosDetail.filter((A) => A.isChanging),
        S = E.length && e.changedName ? We(e.changedName) : [],
        T = [
          `卦属${e.palace.name}（${e.palaceStage}）`,
          `本卦纳甲（初至上）：${We(e.originalName).join("、")}`,
          ...(S.length
            ? [
                `动位所化（本宫定六亲）：${E.map((A) => `${A.position}爻${A.changedYao?.liuqin ?? ""}${S[A.position - 1]}`).join("、")}`,
              ]
            : []),
          s(c, "世爻"),
          s(u, "应爻"),
          ...(f && f !== c && f !== u ? [s(f, l)] : []),
        ];
      for (let A of e.yaosDetail)
        !A.isChanging &&
          A.isDayBreak &&
          T.push(
            `第${A.position}爻${A.sixRelative}${A.najiaDizhi}休囚逢日冲（增删法作日破，古法结合神煞与旺衰细辨冲散或微动）`,
          );
      for (let A of e.guaShenAll) T.push(`月卦身${A.branch}（落第${A.position}爻）`);
      return { school: p, ...Y.schools.huozhulin, findings: T };
    });
  }
  var Oo = Y.textReplacements.map(([e, n]) => [new RegExp(e, "g"), n]);
  function ft(e) {
    return Oo.reduce((n, [i, o]) => n.replace(i, o), e);
  }
  function Yo(e) {
    let { header: n, line: i, change: o } = Y.generation.yarrow;
    return [
      ee(n, { model: e.samplingModel }),
      ...e.lines.map(({ changes: t, value: a }, r) =>
        ee(i, {
          position: r + 1,
          value: a,
          changes: t.map((d, m) => ee(o, { ...d, turn: m + 1 })).join("；"),
        }),
      ),
    ].join("；");
  }
  function dn({ source: e, position: n, sixRelative: i, branch: o, wuxing: t, changedYao: a }) {
    let r = a
      ? `→${a.sixRelative}${a.branch}${a.wuxing}${a.relations.length ? `（${a.relations.join("、")}）` : a.isVoid ? "（变爻空亡）" : ""}${a.direction ? `（${a.direction}）` : ""}`
      : "";
    return `${e}${n}爻${i}${o}${t}${r}`;
  }
  function ri(e) {
    return [e?.original ? `主卦${e.original}` : "", e?.changed ? `变卦${e.changed}` : "", e?.transition]
      .filter(Boolean)
      .join("；");
  }
  function yt(e) {
    let {
        hexagram: n,
        fanfu: i,
        special: o,
        chaotic: t,
        day: a,
        month: r,
        hexagramSanhe: d,
        chaoticDefault: m,
      } = Y.structure,
      y = e.sanheInHexagramAll;
    return [
      { ...n, text: ri(e.hexagramRelations) },
      ...[...(e.fanfuRelations?.fanyin ?? []), ...(e.fanfuRelations?.fuyin ?? [])].map((u, g) => ({
        ...i,
        key: `fanfu:${g + 1}:${u.kind}:${u.scope}`,
        text: `${u.label}：${u.description}`,
      })),
      {
        ...o,
        key: `special:${e.specialPattern}`,
        text: e.specialPattern && [e.specialPattern, e.specialAdvice].filter(Boolean).join("："),
      },
      { ...t, text: !e.specialPattern && (e.isChaotic || e.chaoticReason) && (e.chaoticReason || m) },
      { ...a, text: e.sanheWithDay?.description },
      { ...r, text: e.sanheWithMonth?.description },
      ...y.map((u, g) => ({
        ...d,
        key: y.length > 1 ? `sanhe-hexagram:${g + 1}:${u.group}` : d.key,
        text: u.description,
      })),
    ].flatMap(({ key: u, kind: g, sources: h, text: f }) =>
      f && f.trim()
        ? [
            {
              key: `liuyao:structure:${u}`,
              kind: g,
              status: "已计算",
              originalText: f,
              promptText: ft(f),
              sources: [...h],
              limitation: Y.factText.hexagramStructure.limitation,
            },
          ]
        : [],
    );
  }
  function St(e) {
    let { method: n, yarrow: i, coinSource: o, coinThrows: t } = e.generation,
      a = (t ?? []).map(({ coins: u, total: g }) => ({ coins: [...u], total: g })),
      r = Y.generation,
      d,
      m,
      y,
      c = e.yaoArray.length;
    if (n === "yarrow") {
      let u = r.yarrow;
      ((d =
        i?.splitSource === "mixed"
          ? u.mixed
          : i?.splitSource === "user-record"
            ? u.recorded
            : u.simulated),
        (m = Yo(i)),
        (c = i.lines.length),
        (y = u.source));
    } else if (n === "coins") {
      let u = r.coins,
        g = o === "user-record";
      ((d = u.label), (y = g ? u.recordedSource : u.simulatedSource), (c = a.length));
      let h = a.map(({ coins: f, total: l }, s) =>
        ee(u.line, { position: s + 1, coins: f.join("+"), total: l, name: u.names[l] }),
      );
      m = `${g ? u.recordedDetail : u.simulatedDetail}；${h.join("；")}`;
    } else {
      let u = r[n === "manual" ? "manual" : "time"];
      (({ label: d, source: y } = u), (m = ee(u.detail, { yaos: e.yaoArray.join("、") })));
    }
    return {
      key: `generation:liuyao:${n}`,
      status: "可核验",
      method: n,
      methodLabel: d,
      yaoValues: [...e.yaoArray],
      coinThrows: a,
      ...(n === "yarrow" ? { yarrow: i } : {}),
      expectedLineCount: 6,
      recordedLineCount: c,
      promptText: `起卦方式为${d}；${m}`,
      sources: [y, r.source],
      limitation: Y.factText.generation.limitation,
    };
  }
  function bt(e) {
    let {
        lineCoverageFact: n,
        lineFacts: i,
        hiddenSpiritCoverageFact: o,
        hiddenSpiritFacts: t,
        candidates: a,
        selectionFact: r,
        godChain: d,
        counterEvidenceFacts: m,
        timingFacts: y,
      } = e,
      c = (u, g, h, f, l, s) => {
        let p = Y.steps[u];
        return {
          key: "liuyao:calculation:" + u,
          stage: p.stage,
          status: g ? "已计算" : "资料不足",
          inputs: h,
          result: f,
          promptText: l,
          sources: s ?? ("sources" in p ? [...p.sources] : []),
          dependsOnStepKeys: p.dependsOn.map((E) => "liuyao:calculation:" + E),
          limitation: Y.factText.calculationStep.limitation,
        };
      };
    return [
      c(
        "lines",
        n.status === "完整",
        { expectedPositions: n.expectedPositions.map(String), recordedLineCount: i.length },
        {
          coverageStatus: n.status,
          actualPositions: n.actualPositions.map(String),
          missingPositions: n.missingPositions.map(String),
        },
        `${n.promptText}；已形成${i.length}项逐爻纳甲、世应、月日与动变事实`,
        ["起卦六个爻值", ...n.sources, "逐爻纳甲与动变计算"],
      ),
      c(
        "hidden-spirits",
        o.status !== "字段缺失",
        { lineFactCount: i.length },
        { coverageStatus: o.status, hiddenSpiritFactCount: t.length },
        o.promptText,
        o.sources,
      ),
      c(
        "candidates",
        r.status === "已选定候选",
        { candidateCount: a.length, candidateKeys: a.map((u) => u.key) },
        {
          selectionStatus: r.status,
          matchedCandidateCount: a.filter((u) => u.status === "已匹配").length,
          selectedCandidateKey: r.selectedCandidateKey ?? "无",
        },
        r.promptText,
        r.sources,
      ),
      c(
        "god-chain",
        d.length > 0,
        { selectionStatus: r.status },
        { godChainFactCount: d.length, roles: d.map((u) => u.role) },
        d.length
          ? `按所选候选五行建立${d.map((u) => u.role).join("、")}作用链`
          : "当前没有可用候选，未强定原神、忌神与仇神",
      ),
      c(
        "counter-timing",
        !0,
        { candidateCount: a.length, lineFactCount: i.length },
        { counterEvidenceCount: m.length, timingFactCount: y.length },
        `逐项核验候选限制${m.length}项，并记录应期触发与边界${y.length}项`,
      ),
    ];
  }
  var xt = "liuyao:counter:taboo-active";
  function Lt(e) {
    let { data: n, lineFacts: i, hiddenSpiritFacts: o, structureFacts: t } = e,
      a = [],
      r = (h, f, l, s, p) =>
        a.push({
          key: `liuyao:timing:${h}`,
          type: f,
          sourceStatus: "由盘面生成",
          ownerFactKeys: l.map((E) => E.key),
          promptText: s,
          sources: p,
          limitation: Y.factText.timing.limitation,
        }),
      d = i.filter((h) => h.activity === "明动");
    if (d.length) {
      let h = d.map(
        ({ position: f, sixRelative: l, najia: s, changedYao: p }) =>
          `第${f}爻${l}${s.branch}发动${p ? `化${p.sixRelative}${p.branch}` : ""}`,
      );
      r(
        `changing-line:${d.map((f) => f.position).join("-")}`,
        "动爻触发",
        d,
        `动爻触发：${h.join("、")}`,
        ["当前逐爻明动与变爻事实"],
      );
    }
    let m = i.filter((h) => h.isVoid || h.changedYao?.isVoid),
      y = o.filter((h) => h.isVoid),
      c = [...m, ...y];
    if (c.length) {
      let h = [
          ...m.flatMap(({ isVoid: S, position: T, najia: A, changedYao: N }) => [
            ...(S ? [{ label: `第${T}爻`, source: A }] : []),
            ...(N?.isVoid ? [{ label: `第${T}爻变爻`, source: N }] : []),
          ]),
          ...y.map(({ position: S, najia: T }) => ({ label: `第${S}爻伏神`, source: T })),
        ],
        f = h.map(({ label: S, source: T }) => S + T.branch),
        l = h.map(({ source: { branch: S, wuxing: T } }) => {
          let A = me[S] ?? "",
            N = A ? F(A) : "",
            I = !!(T && N && G(N, T));
          return { br: S, clashControl: I };
        }),
        s = [...new Set(l.filter((S) => S.clashControl).map((S) => S.br))],
        E =
          l.length > 0 && l.every((S) => S.clashControl)
            ? "待出空填实，忌冲空兼克"
            : s.length
              ? `${s.join("、")}忌冲空兼克、待出空填实；余空待出空或冲实`
              : "待出空或冲实";
      r("void", "空亡填实", c, `旬空${n.voidBranches.join("、")}命中${f.join("、")}（${E}）`, [
        "日柱旬空地支",
        "本卦、变爻与伏神空亡标记",
      ]);
    }
    o.length &&
      r("hidden-spirit", "伏神透出", o, "伏神待透出、飞神受冲或得月日生扶触发", [
        "伏神与飞神配对事实",
        "伏神透出及得助触发口径",
      ]);
    let u = t.filter((h) => h.kind === "反吟伏吟");
    (u.length && r("fanfu", "反吟伏吟节奏", u, "反吟伏吟取反复、停滞节奏", ["当前反吟伏吟结构事实"]),
      d.length ||
        r("static", "静卦边界", i, "静卦以世应用神与月日旺衰为主要依据", ["当前六爻动静状态"]));
    let g = {
      key: "liuyao:timing-summary",
      status: a.some((h) => !["静卦边界", "期限边界"].includes(h.type)) ? "已提供触发条件" : "仅有边界",
      factKeys: a.map((h) => h.key),
      promptText: `应期状态：已记录${a.length}项触发与边界条件，未给期限时不换算唯一日期`,
      ...ne("timingSummary"),
    };
    return { timingFacts: a, timingSummaryFact: g };
  }
  function Rt(e) {
    let { data: n, candidates: i, selectedCandidate: o, activeYaos: t } = e,
      a = i
        .filter((c) => c.constraints.length > 0)
        .flatMap((c, u) => {
          if (c.references.length > 1) {
            let h = c.references
              .filter((f) => f.constraints.length > 0)
              .map((f, l) => {
                let s = f.constraints.join("、"),
                  p = `${c.label}(第${f.position}爻${f.branch})`;
                return {
                  key: `liuyao:counter:${u + 1}:${f.position}:${l + 1}`,
                  ownerCandidateKey: c.key,
                  candidateLabel: p,
                  status: "已触发",
                  detail: s,
                  referenceKeys: [f.key],
                  promptText: `${p}限制：${s}`,
                  ...ne("counterEvidence"),
                };
              });
            if (h.length > 0) return h;
          }
          let g = c.constraints.join("、");
          return [
            {
              key: `liuyao:counter:${u + 1}`,
              ownerCandidateKey: c.key,
              candidateLabel: c.label,
              status: "已触发",
              detail: g,
              referenceKeys: c.referenceKeys,
              promptText: `${c.label}限制：${g}`,
              ...ne("counterEvidence"),
            },
          ];
        }),
      r = o?.references[0]?.wuxing ?? "";
    if (o && r) {
      let c = n.ganzhi.month[1],
        u = He(n.yaosDetail, o) ?? { wuxing: r },
        { taboos: g, sources: h, readySources: f, readyTaboos: l, connected: s } = an(t, u, c);
      if (g.length) {
        let p = g.map((H) => sn(H, c)),
          E = (H) =>
            `第${H.position}爻${H.sixRelative}${H.najiaDizhi}${H.wuxing}${H.isChanging ? "明动" : "暗动"}`,
          S = g
            .map((H, j) => {
              let P = p[j];
              return E(H) + (P.length ? `（自身见${P.join("、")}，克力受限）` : "");
            })
            .join("、"),
          T = [];
        (s && T.push(`原神${f.map(E).join("、")}同动形成贪生忘克通关，克制可转为连续相生`),
          p.every((H) => H.length > 0) && T.push("发动忌神皆带空破退克等自损，直接克伤之力打折"));
        let A = l.length ? "克制" : "受制，暂不能有效克制",
          N = !s && h.length ? "，原忌虽同动但受制，未成通关" : "",
          I =
            `忌神${S}${A}${o.label}${N}` +
            (T.length ? `；但见救应：${T.join("；")}` : "，且盘面未见原神有效同动通关或忌神自损救应");
        a.push({
          key: xt,
          ownerCandidateKey: o.key,
          candidateLabel: `${o.label}忌神动克`,
          status: "已触发",
          detail: I,
          referenceKeys: [...g, ...h].map((H) => `liuyao:reference:line:${H.position}`),
          promptText: `${o.label}忌神动克反证：${I}`,
          ...ne("counterEvidence", "tabooActive"),
        });
      }
    }
    if (
      n.hexagramRelations?.original === "六冲卦" ||
      n.hexagramRelations?.changed === "六冲卦" ||
      !!n.hexagramRelations?.transition?.includes("变六冲")
    ) {
      let c = ri(n.hexagramRelations);
      a.push({
        key: "liuyao:counter:structure:six-clash",
        ownerCandidateKey: o?.key ?? "liuyao:structure",
        candidateLabel: "整卦六冲约束",
        status: "已触发",
        detail: `${c}（传统口径下谋求久稳、合作婚姻等忌六冲主散；唯近病、脱困、解纷等例外）`,
        referenceKeys: o?.referenceKeys ?? [],
        promptText: `整卦六冲反证：${c}（久谋图稳忌冲散，近病解纷等例外）`,
        ...ne("counterEvidence", "sixClash"),
      });
    }
    let m = n.fanfuRelations?.labels ?? [];
    m.length &&
      a.push({
        key: "liuyao:counter:structure:fanfu",
        ownerCandidateKey: o?.key ?? "liuyao:structure",
        candidateLabel: "反吟伏吟约束",
        status: "已触发",
        detail: `${m.join("、")}（传统口径主事态反复或呻吟停滞，须并用神旺衰辨轻重）`,
        referenceKeys: o?.referenceKeys ?? [],
        promptText: `反吟伏吟反证：${m.join("、")}（主反复或停滞，须并用神旺衰核验）`,
        ...ne("counterEvidence", "fanfu"),
      });
    let y = {
      key: "liuyao:counter-summary",
      status: a.length ? "有明确反证" : "未见明确反证",
      factKeys: a.map((c) => c.key),
      promptText: a.length
        ? `当前${a.length}项候选限制已逐项记录，须与支持证据同时核验`
        : "当前候选未见明确空破墓退限制，但仍须核实现实风险",
      ...ne("counterSummary"),
    };
    return { counterEvidenceFacts: a, counterSummaryFact: y };
  }
  var Uo = Y.TRADITIONAL_RELATIVE_IMAGES,
    vt = Y.relativeCandidates,
    ci = Y.roleCandidates;
  function Wo(e, n, i) {
    if (n.usefulGodRelative)
      return [
        {
          label: "指定用神",
          relative: n.usefulGodRelative,
          reason: "按明确指定的六亲取用，并以盘面检索结果裁定。",
        },
      ];
    let o = n.topic ?? "general",
      t = Object.hasOwn(vt, o) ? vt[o] : void 0,
      r = (o === "shiye" || o === "caifu" ? [] : Object.hasOwn(ci, o) ? ci[o] : ci.general).flatMap(
        ([m, y, c]) => {
          let u = i[m];
          return u ? [{ label: y, position: u.position, reason: c }] : [];
        },
      );
    if (n.questionFocus === null) return r;
    if (n.questionFocus?.skipDefaultCandidates) {
      let { relative: m, label: y, reason: c } = n.questionFocus;
      return [{ relative: m, label: y, reason: c }, ...r];
    }
    let d = o === "travel" ? [...r, ...(t ?? [])] : [...(t ?? []), ...r];
    if (
      (!t &&
        o !== "ganqing" &&
        d.push(
          ...e.yaosDetail
            .filter((m) => m.isChanging && !m.isWorld && !m.isResponse)
            .map(({ position: m }) => ({
              label: `动爻触发第${m}爻`,
              position: m,
              reason: "动爻作为事件变化触发点，并回扣世应主线。",
            })),
        ),
      n.questionFocus)
    ) {
      let m = n.questionFocus,
        y = d.find((c) => c.relative === m.relative);
      return [{ ...m, label: y?.label ?? m.label }, ...d.filter((c) => c !== y && c.label !== m.label)];
    }
    return d;
  }
  function Et(e, n = {}) {
    let i = n.topic ?? "general",
      o = e.ganzhi.month.charAt(1),
      t = e.ganzhi.day.charAt(1),
      a = Ve(e.yaosDetail),
      r = st(e),
      { visible: d, hidden: m, activeYaos: y, lineFacts: c } = ut(e, o, t, a.byPosition, r),
      u = [...d, ...m],
      g = lt(e, m),
      h = dt(c),
      f = gt(e, g),
      l = n.usefulGodRelative ? "用户指定" : i === "general" ? "盘面补齐" : "主题默认",
      s = Wo(e, n, a).map((D, te) => {
        let V = u.filter((X) =>
            D.position ? X.position === D.position && X.source === "本卦" : X.sixRelative === D.relative,
          ),
          ae = V.length
            ? Array.from(new Set(V.flatMap((X) => X.constraints)))
            : [`${D.relative ?? "指定爻位"}未在本卦或伏神中找到，不能硬取为主证`],
          re = Array.from(new Set(V.flatMap((X) => X.support))),
          Z = D.reason.replace(/。$/u, "");
        return {
          key: `liuyao:candidate:${te + 1}:${D.label}`,
          status: V.length ? "已匹配" : "未匹配",
          sourceStatus: l,
          ...D,
          references: V,
          referenceKeys: V.map((X) => X.key),
          support: re,
          constraints: ae,
          promptText: V.length
            ? [
                `${D.label}（${Z}）：匹配${V.map(dn).join("、")}`,
                re.length ? `支持：${re.join("、")}` : "",
              ]
                .filter(Boolean)
                .join("；")
            : `${D.label}（${Z}）：${ae.join("、")}`,
          ...ne("usefulGodCandidate"),
        };
      }),
      p =
        !!(n.usefulGodRelative || n.questionFocus) ||
        (n.questionFocus !== null && i !== "general" && i !== "guaishen"),
      E = p && s[0]?.references.length ? s[0] : null,
      S = {
        key: "liuyao:useful-god-selection",
        status: E ? "已选定候选" : p ? "缺少可用候选" : "待按问题取用",
        topic: i,
        requestedRelative: n.usefulGodRelative ?? null,
        selectedCandidateKey: E?.key ?? null,
        candidateKeys: s.map((D) => D.key),
        promptText: E
          ? `本次用神取${E.label}（盘面匹配${E.references.map(dn).join("、")}）`
          : p
            ? `本次${s[0]?.label ?? "主用神"}未匹配；${
                s.slice(1).some((D) => D.references.length)
                  ? `已有辅证：${s
                      .slice(1)
                      .filter((D) => D.references.length)
                      .map((D) => `${D.label}见${D.references.map(dn).join("、")}`)
                      .join("；")}；主用神未显，改以世应及现有辅证爻并参裁定`
                  : "本卦与伏神均未见本次候选对应爻，改以世应、动变与月日旺衰综合裁定"
              }；世应与动变作为现有盘面线索保留`
            : "事项用神待按具体问题取用（以下先列世应与动爻盘面线索）",
        ...ne("usefulGodSelection"),
      },
      T = E?.references[0]?.wuxing ?? "",
      { source: A, taboo: N, enemy: I } = Fe(T),
      j = (
        T
          ? [
              ["用神", T, "本次用神五行"],
              ["原神", A, `${A}生${T}`],
              ["忌神", N, `${N}克${T}`],
              ["仇神", I, `${I}生${N}并克${A}`],
            ]
          : []
      ).map(([D, te, V]) => {
        let ae = u.filter((re) => re.wuxing === te);
        return {
          key: `liuyao:god-chain:${D}`,
          role: D,
          status: ae.length ? "盘中有对应" : "盘中未见",
          wuxing: te,
          relation: V,
          references: ae,
          referenceKeys: ae.map((re) => re.key),
          promptText: `${D}${te}：${V}；${ae.length ? `盘中对应${ae.map(dn).join("、")}` : "盘中未见对应爻"}`,
          ...ne("godChainItem"),
        };
      }),
      P = Array.from(new Set(u.map((D) => D.sixRelative))).map((D) => {
        let te = Uo[D] ?? "传统类象未单列";
        return {
          key: `liuyao:traditional-symbol:${D}`,
          status: "已映射",
          relative: D,
          positions: u.filter((V) => V.sixRelative === D).map((V) => V.position),
          originalText: te,
          promptText: `${te}，须先结合问题主题。`,
          source: "传统六亲类象表与当前六亲排布",
          ...ne("traditionalSymbol"),
        };
      }),
      z = yt(e),
      R = St(e),
      { timingFacts: C, timingSummaryFact: w } = Lt({
        data: e,
        lineFacts: c,
        hiddenSpiritFacts: g,
        structureFacts: z,
      }),
      { counterEvidenceFacts: b, counterSummaryFact: v } = Rt({
        data: e,
        candidates: s,
        selectedCandidate: E,
        activeYaos: y,
      }),
      k = bt({
        lineCoverageFact: h,
        lineFacts: c,
        hiddenSpiritCoverageFact: f,
        hiddenSpiritFacts: g,
        candidates: s,
        selectionFact: S,
        godChain: j,
        counterEvidenceFacts: b,
        timingFacts: C,
      }),
      $ = {
        key: "liuyao:calculation:generation",
        stage: "起卦来源核验",
        status: "已记录",
        result: { method: e.generation.method, yaos: [...e.yaoArray] },
        promptText: `起卦方式：${e.generation.method}；六爻值：${e.yaoArray.join("、")}。`,
        limitation: "起卦方式及爻值只记录盘面来源，不单独证明现实结果。",
      },
      J = {
        key: "liuyao:calculation:summary",
        stage: "证据汇总",
        status: "已整理",
        result: {
          lineFactCount: c.length,
          candidateCount: s.length,
          counterEvidenceCount: b.length,
          timingFactCount: C.length,
        },
        promptText: `逐爻 ${c.length} 项；用神候选 ${s.length} 项；反证 ${b.length} 项；应期条件 ${C.length} 项。`,
        limitation: "事实数量不能转换为吉凶总分、成功率或固定日期。",
      },
      K = [$, ...k, J],
      q = mt(e, c, a, g, E, o, t, n.schools);
    return {
      key: "liuyao:evidence",
      status: "已计算",
      topic: i,
      monthBranch: o,
      dayBranch: t,
      candidates: s,
      selectedCandidate: E,
      godChain: j,
      traditionalSymbols: P,
      structureFacts: z,
      lineCoverageFact: h,
      lineFacts: c,
      hiddenSpiritCoverageFact: f,
      hiddenSpiritFacts: g,
      hiddenSpiritVerdicts: r,
      selectionFact: S,
      generationFact: R,
      timingFacts: C,
      timingSummaryFact: w,
      counterEvidenceFacts: b,
      counterSummaryFact: v,
      ...(q.length ? { schoolAlgorithms: q } : {}),
      calculationSteps: K,
      limitations: [$.limitation, ...Y.limitations],
      methodology: [...Y.methodology],
    };
  }
  var Vo = {
    青龙: { 父母: "文书喜契", 官鬼: "正职升迁", 妻财: "正财喜利", 子孙: "喜庆福禄", 兄弟: "礼义助力" },
    朱雀: { 父母: "文书讼词", 官鬼: "官非口舌", 妻财: "口舌求财", 子孙: "言谈声誉", 兄弟: "口角争执" },
    勾陈: { 父母: "田土旧契", 官鬼: "羁绊缠讼", 妻财: "田宅稳财", 子孙: "迟缓守成", 兄弟: "拖累牵绊" },
    螣蛇: { 父母: "虚惊伪契", 官鬼: "惊恐怪疾", 妻财: "巧取疑财", 子孙: "虚惊自解", 兄弟: "虚诈相猜" },
    白虎: { 父母: "严厉劳伤", 官鬼: "刑伤暴疾", 妻财: "横财险利", 子孙: "刚断解厄", 兄弟: "争斗破耗" },
    玄武: { 父母: "隐秘文契", 官鬼: "盗贼阴私", 妻财: "暗财私利", 子孙: "暗中解忧", 兄弟: "阴谋漏失" },
  };
  function zo(e) {
    let n = Vo[e.sixGod]?.[e.sixRelative];
    return n ? `${e.position}${e.sixGod}${e.sixRelative}(${n})` : "";
  }
  function Ko(e) {
    return e.includes("用神") || e.includes("主") ? e : `用神${e}`;
  }
  function Ct(e, n, i) {
    let o = e.ganzhi.month[1] ?? "",
      t = e.ganzhi.day[1] ?? "",
      { isWorld: a, isResponse: r, byPosition: d } = Ve(e.yaosDetail),
      m = n.selectionFact.selectedCandidateKey
        ? n.candidates.find((R) => R.key === n.selectionFact.selectedCandidateKey)
        : void 0,
      y = new Map(),
      c = (R, C) => {
        let w = y.get(R);
        w ? w.includes(C) || w.push(C) : y.set(R, [C]);
      },
      u,
      g,
      h,
      f,
      l = [];
    if (m) {
      u = Ko(m.label);
      let R = m.references.filter((C) => C.source === "本卦");
      if (R.length >= 2) {
        let C = He(e.yaosDetail, m);
        ((h = C?.position),
          (g = C?.wuxing),
          C && (f = `用神两现(${R.map((w) => w.position).join("·")}爻取${C.position}为主)`));
      }
      for (let C of R) {
        let w = h && C.position !== h ? `${u}(次)` : u;
        (c(C.position, w), (g ??= d.get(C.position)?.wuxing), (h ??= C.position));
      }
      g ||
        ((l = (e.hiddenSpirits ?? []).filter((C) => C.sixRelative === m.relative)), (g = l[0]?.wuxing));
    }
    a && c(a.position, "世爻");
    let s =
        n.topic === "caifu" &&
        /回款|讨债|应收|借款|对方|尾款|欠款|催收|要回来|报销款|货款|账款|合同|验收/u.test(i ?? ""),
      p = n.topic === "caifu" && !!(r && (s || r.sixRelative === "兄弟")),
      E = s ? "应爻(对方/票据)" : "应爻";
    if (
      (r &&
        (n.topic === "travel" ||
          n.topic === "ganqing" ||
          n.topic === "litigation" ||
          p ||
          r.isChanging ||
          r.isHiddenMove) &&
        c(r.position, E),
      s)
    ) {
      let R = e.yaosDetail.filter((C) => C.sixRelative === "父母");
      for (let C of R) c(C.position, "父母(合同/验收)");
    }
    if (g) {
      let R = (C, w) => {
        for (let b of e.yaosDetail.filter((v) => w(v.wuxing))) c(b.position, C);
      };
      (R("原神", (C) => B(C, g)), R("忌神", (C) => G(C, g)), R("仇神", (C) => G(g, C)));
    }
    for (let R of e.yaosDetail)
      (R.isChanging || R.isHiddenMove) &&
        !y.has(R.position) &&
        c(R.position, R.isChanging ? "动爻" : "暗动");
    let S =
        e.changingYaos.every((R) => !R.isChanging) &&
        e.yaosDetail.every((R) => !R.isHiddenMove) &&
        l.length > 0,
      T = h ? d.get(h) : l[0],
      A = [...y.entries()].map(([R, C]) => {
        let w = d.get(R),
          b = [],
          v = !1,
          k = [];
        if (w.isMonthBreak) {
          let Z = we({ yao: w, dayBranch: t, activeYaos: e.yaosDetail });
          (b.push(Z.hasRescue ? "月破有救" : "月破无救"),
            Z.hasRescue ? k.push("出月/合实破") : (v = !0));
        }
        if (
          (w.isDayBreak ? (b.push("日破失力"), (v = !0)) : w.isHiddenMove && b.push("暗动"), w.isVoid)
        ) {
          let Z = Ce({ yao: w, monthBranch: o, dayBranch: t, activeYaos: e.yaosDetail });
          if ((b.push(Z.status), Z.status === "真空")) v = !0;
          else {
            let X = me[w.najiaDizhi],
              L = X && G(F(X), w.wuxing) && ["休", "囚", "死"].includes(w.seasonState ?? "");
            k.push(L ? "出空填实（冲空兼克）" : "填实/冲空");
          }
        }
        if (
          (w.isRiMu && (b.push("入日墓"), k.push("冲日墓")),
          w.isDongMu && (b.push("入动墓"), k.push("冲动墓")),
          w.isRiJue && (b.push("日绝"), k.push("得生扶")),
          w.isChanging)
        ) {
          let Z = w.changeRelations ?? [];
          if ((w.changeDirection && b.push(w.changeDirection), Se(w))) {
            let X = w.changedYao?.dizhi,
              L = [];
            if (X)
              for (let O of e.yaosDetail)
                O.position === w.position ||
                  (!O.isChanging && !O.isHiddenMove) ||
                  (_(X, O.najiaDizhi)
                    ? L.push(`${O.position}${O.najiaDizhi}冲`)
                    : W(X, O.najiaDizhi) && L.push(`${O.position}${O.najiaDizhi}合`));
            b.push(L.length ? `回头生(受${L.join("/")}制)` : "回头生");
          }
          (Z.includes("回头克") && (b.push("回头克"), (v = !0)),
            Z.includes("回头冲") && (b.push("回头冲"), k.push("解冲")),
            w.isHuaMu && (b.push("化墓"), k.push("冲化墓")),
            w.isHuaJue && (b.push("化绝"), (v = !0)),
            Ee(w, o).broken && (b.push("化破"), k.push("变爻解破")),
            (Z.includes("化空") || w.changedYao?.isVoid) && (b.push("化空"), k.push("变爻填实")),
            w.changeDirection === "化退神" && (v = !0));
        }
        let $ = S && !w.isChanging && !w.isHiddenMove && C.includes("原神");
        $ && (b.push("静不越飞"), W(w.najiaDizhi, t) && b.push("日合受绊"));
        let J = w.seasonState === "旺" || w.seasonState === "相",
          K = k.length ? "待" + k.join("、") + "再核" : "",
          q = !!(w.isChanging || w.isHiddenMove),
          D = q && T && C.includes("原神") ? Ne(w, T, o) : "";
        D && b.push(D);
        let te = C.some((Z) => Z.includes("用神")) || C.includes("世爻") || C.includes("原神"),
          V = C.includes("忌神") && !te,
          ae = !V && C.includes("仇神") && !te,
          re = V
            ? v
              ? q
                ? "忌动受制"
                : "忌静受制"
              : K
                ? "忌" + K
                : q
                  ? "忌动施压/克制有力"
                  : J
                    ? "忌静旺待引"
                    : "忌静潜伏"
            : ae
              ? v
                ? q
                  ? "仇动受制"
                  : "仇静受制"
                : K
                  ? "仇" + K
                  : q
                    ? "仇动生忌"
                    : J
                      ? "仇静旺"
                      : "仇静潜伏"
              : v
                ? "失用受阻"
                : D
                  ? "原神不计生用"
                  : K || ($ ? "静守待动" : J ? "有力可用" : q ? "动而休囚" : "平势静守");
        return `${C.join("/")}(${R}${w.sixRelative}${w.najiaDizhi}${w.wuxing}·${w.seasonState})→${re}${b.length ? `[${b.join("·")}]` : ""}`;
      });
    for (let R of l) {
      let C = d.get(R.position),
        w = n.hiddenSpiritVerdicts.find(
          (v) => v.position === R.position && v.sixRelative === R.sixRelative,
        ),
        b = [
          R.isVoid ? "伏空" : "",
          w?.supportLimit ||
            (w?.flyingSupports
              ? "飞生伏"
              : G(R.underYao.wuxing, R.wuxing)
                ? "飞克伏"
                : G(R.wuxing, R.underYao.wuxing)
                  ? "伏克飞"
                  : ""),
          C?.isDayBreak ? "飞神日破" : C?.isDayClash ? "飞神受日冲" : "",
        ].filter(Boolean);
      A.unshift(
        `${u ?? "用神"}(伏神${R.position}爻${R.sixRelative}${R.najiaDizhi}${R.wuxing})→${w?.verdict ?? "伏藏待出"}${b.length ? `[${b.join("·")}]` : ""}`,
      );
    }
    let N = g,
      I = [
        ...(e.sanheWithDay ? [{ origin: "日合", formation: e.sanheWithDay }] : []),
        ...(e.sanheWithMonth ? [{ origin: "月合", formation: e.sanheWithMonth }] : []),
        ...e.sanheInHexagramAll.map((R) => ({ origin: "卦内", formation: R })),
      ],
      H = (R) => {
        if (!N || !R) return "";
        let C = en[N];
        return R === N
          ? "助主轴"
          : B(R, N)
            ? "生主轴"
            : G(R, N)
              ? "克主轴"
              : B(N, R)
                ? "泄主轴"
                : C && B(R, C)
                  ? `仇神生忌${C}`
                  : "耗主轴";
      },
      j = I.map(({ origin: R, formation: { group: C, pendingConditions: w } }) => {
        let b = w?.length ? `三支齐，${w.map((k) => k.join("、")).join("或")}后成局` : "已成局",
          v = H(C[0] ?? "");
        return `${R}${C}(${b}${v ? `·${v}` : ""})`;
      });
    for (let R of e.pendingSanhe) {
      let C = H(R.group[0] ?? "").replace(/轴$/, "");
      j.push(`待${R.missingBranch}合${R.group}(${R.positions.join("·")}虚一待用${C ? `·${C}` : ""})`);
    }
    let P = [];
    if ((h && P.push(h), a && !P.includes(a.position) && P.push(a.position), !P.length)) {
      let R = e.yaosDetail.find((C) => C.isChanging || C.isHiddenMove);
      R && P.push(R.position);
    }
    let z = P.slice(0, 2)
      .map((R) => d.get(R))
      .filter((R) => !!R)
      .map(zo)
      .filter(Boolean);
    return (
      f && A.unshift(f),
      [
        A.length ? `爻力裁定：${A.join("；")}` : "",
        j.length ? `三合：${j.join("；")}` : "",
        z.length ? `六神：${z.join("；")}` : "",
      ].filter(Boolean).join(`
`)
    );
  }
  var Me = {
    auto: ["自动识别", "Auto-detect"],
    general: ["综合 · 世应", "General · Self and Other"],
    shiye: [
      "事业 · 官鬼",
      "Career · Officer",
      /工作|事业|升职|岗位|招聘|求职|面试|跳槽|职业|career|job|promotion|interview/i,
    ],
    caifu: [
      "财运 · 妻财",
      "Money · Wealth",
      /收入|生意|财运|求财|钱|工资|回款|交易|货款|money|income|salary|payment|wealth/i,
    ],
    ganqing: [
      "感情 · 世应",
      "Relationships · Self and Other",
      /感情|对象|恋|姻缘|婚|复合|伴侣|桃花|love|relationship|marriage|dating/i,
    ],
    academic: [
      "学业 · 父母",
      "Studies · Parents",
      /考试|学业|学习|录取|升学|考研|成绩|证书|study|exam|school|degree/i,
    ],
    house: ["家宅 · 父母", "Home · Parents", /住宅|房|家宅|搬家|house|home|rent/i],
    lost: ["失物 · 妻财", "Lost item · Wealth", /丢|失物|遗失|找回|lost|missing/i],
    travel: ["出行 · 世应", "Travel · Self and Other", /出行|出差|行程|旅行|旅途|旅游|travel|trip/i],
    social: [
      "合作 · 兄弟",
      "Cooperation · Peers",
      /合作|合伙|朋友|同事|人际|partner|cooperat|friend|colleague/i,
    ],
    litigation: ["争讼 · 官鬼", "Dispute · Officer", /官司|诉讼|纠纷|lawsuit|dispute/i],
    父母: ["指定父母", "Select Parents", /文书|合同|消息|父母|长辈|contract|document|parent/i],
    兄弟: ["指定兄弟", "Select Peers", /兄弟|姐妹|sibling/i],
    子孙: ["指定子孙", "Select Children", /子女|子孙|孩子|产出|child|offspring/i],
    妻财: ["指定妻财", "Select Wealth"],
    官鬼: ["指定官鬼", "Select Officer"],
  };
  function wt(e) {
    let n = Object.keys(Me).filter((i) => Me[i][2]?.test(e));
    return n.length === 1 ? n[0] : "general";
  }
  var ze = {
      父母: [
        "Parents",
        "生我，取文书、消息与庇护。",
        "Generates the palace element. Look for records, messages or support.",
      ],
      兄弟: [
        "Peers",
        "与我同气，取同伴、竞争与分配。",
        "Shares the palace element. Look for peers, competition or shared resources.",
      ],
      子孙: [
        "Children",
        "我生，取产出、晚辈与解忧。",
        "Generated by the palace. Look for results, younger people or relief.",
      ],
      妻财: [
        "Wealth",
        "我克，取财物、交易与可调度的资源。",
        "Controlled by the palace. Look for assets, trade or available resources.",
      ],
      官鬼: [
        "Officer",
        "克我，取职位、责任与外界约束。",
        "Controls the palace. Look for duties, roles and external demands.",
      ],
    },
    At = {
      木: "Wood",
      火: "Fire",
      土: "Earth",
      金: "Metal",
      水: "Water",
      青龙: "Dragon",
      朱雀: "Bird",
      勾陈: "Hook",
      螣蛇: "Snake",
      白虎: "Tiger",
      玄武: "Tortoise",
      旺: "strong",
      相: "supported",
      休: "resting",
      囚: "restricted",
      死: "weak",
      首卦: "Root",
      一世: "Stage 1",
      二世: "Stage 2",
      三世: "Stage 3",
      四世: "Stage 4",
      五世: "Stage 5",
      游魂: "Wandering soul",
      归魂: "Returning soul",
      明动优先: "moving line first",
      暗动优先: "latent movement first",
      不空不破优先: "free of void and breaks",
      持世优先: "Self takes priority",
      临应优先: "Other takes priority",
      旺相优先: "stronger in season",
      同级按爻序: "lower line breaks a tie",
      难出或无用: "unlikely to emerge yet",
      待时出用: "awaits a change in conditions",
      有用: "can emerge",
      ...Object.fromEntries(
        [..."甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥乾兑离震巽坎艮坤"].map((e, n) => [
          e,
          "Jia Yi Bing Ding Wu Ji Geng Xin Ren Gui Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai Qian Dui Li Zhen Xun Kan Gen Kun".split(
            " ",
          )[n],
        ]),
      ),
    },
    $t = {
      生: [
        "世生应",
        "我方把力量给了对方，留意付出能否得到回应。",
        "Self supports Other",
        "Check whether your effort is reciprocated.",
      ],
      被生: [
        "应生世",
        "外部条件能帮到我方，先辨这份支持能否落实。",
        "Other supports Self",
        "Check which outside support is actually available.",
      ],
      克: [
        "世克应",
        "主动权偏在我方，推动之前先看对方能否承接。",
        "Self controls Other",
        "Check whether the other side can meet your demands.",
      ],
      被克: [
        "应克世",
        "对方的要求牵制我方，先厘清限制来自哪里。",
        "Other controls Self",
        "Identify the conditions limiting your choices.",
      ],
      比和: [
        "世应比和",
        "双方用力方向相近，合作与争用同一资源都有可能。",
        "Self and Other share an element",
        "Shared interests can prompt cooperation or competition.",
      ],
    },
    ui = {
      回头生: [
        "变爻生扶本爻，后续条件可补原力。",
        "Return support · the new element nourishes the original.",
      ],
      回头克: [
        "变爻反制本爻，原有推动力受到牵制。",
        "Return control · the new element checks the original.",
      ],
      比和: ["前后五行相同，原有方向延续。", "Same element · the original tendency continues."],
      化泄: ["本爻生变爻，力量转向后续事务。", "Outflow · the original feeds the new line."],
      化耗: [
        "本爻克变爻，维持主导需要用力。",
        "Expenditure · controlling the new element takes effort.",
      ],
      回头冲: [
        "动变两支相冲，变化中有反复。",
        "Return clash · the branches pull in opposite directions.",
      ],
      回头合: [
        "动变两支相合，联系加深也可能形成牵绊。",
        "Return union · a closer tie can also delay movement.",
      ],
      化空: [
        "变支落旬空，后续作用待出空再看。",
        "Void · reassess the new line when its branch leaves the void.",
      ],
      化破: ["变支冲月建，后劲需待月令转换再核。", "Month break · reassess after the month changes."],
      化进神: ["同气前进，得时可增强。", "Advance · strength can build in season."],
      化退神: ["同气后退，原力有减弱之象。", "Retreat · strength may recede."],
      化墓: ["本爻之气入墓，作用暂收。", "Tomb · the original influence is held back."],
      化绝: ["本爻逢绝，生扶难以接续。", "Cutoff · support is interrupted."],
    },
    Tt = {
      乾为天: "Qian · Creative force",
      天风姤: "Gou · Encounter",
      天山遁: "Dun · Retreat",
      天地否: "Pi · Standstill",
      风地观: "Guan · Observation",
      山地剥: "Bo · Stripping away",
      火地晋: "Jin · Progress",
      火天大有: "Da You · Great resources",
      坎为水: "Kan · Repeated danger",
      水泽节: "Jie · Limits",
      水雷屯: "Zhun · Difficult beginnings",
      水火既济: "Ji Ji · Completion",
      泽火革: "Ge · Reform",
      雷火丰: "Feng · Abundance",
      地火明夷: "Ming Yi · Hidden light",
      地水师: "Shi · Discipline",
      艮为山: "Gen · Stillness",
      山火贲: "Bi · Grace",
      山天大畜: "Da Chu · Great restraint",
      山泽损: "Sun · Decrease",
      火泽睽: "Kui · Divergence",
      天泽履: "Lü · Careful steps",
      风泽中孚: "Zhong Fu · Inner truth",
      风山渐: "Jian · Gradual progress",
      震为雷: "Zhen · Shock",
      雷地豫: "Yu · Enthusiasm",
      雷水解: "Xie · Release",
      雷风恒: "Heng · Duration",
      地风升: "Sheng · Rising",
      水风井: "Jing · The well",
      泽风大过: "Da Guo · Great excess",
      泽雷随: "Sui · Following",
      巽为风: "Xun · Gentle influence",
      风天小畜: "Xiao Chu · Small restraint",
      风火家人: "Jia Ren · Family",
      风雷益: "Yi · Increase",
      天雷无妄: "Wu Wang · Innocence",
      火雷噬嗑: "Shi He · Biting through",
      山雷颐: "Yi · Nourishment",
      山风蛊: "Gu · Repair",
      离为火: "Li · Radiance",
      火山旅: "Lü · The traveler",
      火风鼎: "Ding · The vessel",
      火水未济: "Wei Ji · Unfinished work",
      山水蒙: "Meng · Learning",
      风水涣: "Huan · Dispersion",
      天水讼: "Song · Conflict",
      天火同人: "Tong Ren · Fellowship",
      坤为地: "Kun · Receptivity",
      地雷复: "Fu · Return",
      地泽临: "Lin · Approach",
      地天泰: "Tai · Peace",
      雷天大壮: "Da Zhuang · Great strength",
      泽天夬: "Guai · Resolution",
      水天需: "Xu · Waiting",
      水地比: "Bi · Union",
      兑为泽: "Dui · Joy",
      泽水困: "Kun · Exhaustion",
      泽地萃: "Cui · Gathering",
      泽山咸: "Xian · Influence",
      水山蹇: "Jian · Obstruction",
      地山谦: "Qian · Modesty",
      雷山小过: "Xiao Guo · Small excess",
      雷泽归妹: "Gui Mei · Marriage",
    },
    Nt = {
      general: [
        "世看自身条件，应看外部回应。先辨哪一方在动，再看生克能否落实。",
        "Self stands for your position and Other for outside conditions. Check which side moves and whether it can act.",
      ],
      shiye: [
        "官鬼看岗位与责任，父母看文书。把职位的变动与正式通知分开看。",
        "Officer represents the role and Parents the paperwork. Distinguish a change in duties from a written offer.",
      ],
      caifu: [
        "妻财看可支配的资源，子孙看来源，兄弟看分摊。先分清进项和实际可留的部分。",
        "Wealth indicates resources, Children their source and Peers how they are shared. Separate inflow from what remains.",
      ],
      academic: [
        "父母看卷面与文书，官鬼看考核要求。可对照准备进度和正式结果。",
        "Parents represents written work and Officer the assessment. Separate preparation from the published result.",
      ],
      house: [
        "父母看居所与契据，世看自身需要。分别核对使用条件与书面约定。",
        "Parents represents the home and its papers. Compare the needs of Self with the written terms.",
      ],
      lost: [
        "妻财代表所寻之物。伏藏时看覆盖它的飞神，动时留意物品最后一次转手。",
        "Wealth represents the item. Check the covering line if hidden, or the last handover if moving.",
      ],
      ganqing: [
        "世为自己，应为对方。生克看付出方向，冲合看相处节奏，不能凭一爻推定对方心意。",
        "Read Self and Other as the two sides. Support shows effort and branch ties suggest timing. Neither reveals another person’s intentions.",
      ],
      travel: [
        "世看出行者，应看目的地与外部安排。动爻提示行程中值得复核的变化。",
        "Self represents the traveler and Other the destination. Moving lines point to arrangements worth checking.",
      ],
      social: [
        "兄弟看同伴与分工，妻财看共享资源。世应相生时也要看责任落在哪一方。",
        "Peers represents collaborators and Wealth shared resources. Check who takes responsibility even if the two sides support each other.",
      ],
      litigation: [
        "官鬼看争议与约束，父母看材料，应看对方。把各方主张与已有记录分开看。",
        "Officer represents constraints, Parents the records and Other the counterpart. Separate claims from documented facts.",
      ],
    },
    Ht = {
      hidden: [
        "用神在伏位，要看飞神能否生扶，以及出伏条件是否具备。",
        "The focus is hidden. Check its cover and the conditions for emergence.",
      ],
      limited: [
        "用爻受限，先核对下列条件，再看生扶能否传到用爻。",
        "The focus faces limits. Check these before counting support.",
      ],
      reinforced: [
        "用爻发动后得助，原有方向有延续的条件。",
        "The change reinforces the focus and can sustain its direction.",
      ],
      seasonal: [
        "用爻得月令，已有时令之助。再看日辰与动爻能否接续。",
        "The season supports the focus. Check whether the day and active lines sustain it.",
      ],
      daily: [
        "用爻未得月令，日辰仍有生扶，可作眼前的助力。",
        "The season offers little strength, but the day gives nearer support.",
      ],
      weak: [
        "用爻失令，日辰也未直接生扶，需看原神能否发动相助。",
        "Season and day give little direct support. Check whether a source can act.",
      ],
    },
    Mt = {
      化回头克: "return control",
      化回头冲: "return clash",
      化退神: "retreat",
      化空: "change into void",
      化破: "change into month break",
      化墓: "change into tomb",
      化绝: "change into cutoff",
      入日墓: "day tomb",
      入动墓: "moving tomb",
      日绝: "day cutoff",
      月破: "month break",
      日破: "day break",
      旬空: "void",
      主用入此动墓: "this line holds the focus in a tomb",
      土弱逢巳论绝: "weak Earth meets cutoff at Si",
    },
    Dt = {
      生: [
        "世生用，自身的投入流向所问之事。",
        "Self feeds the focus. Your effort goes into the matter.",
      ],
      被生: [
        "用生世，所问之事有回馈自身的通道。",
        "The focus feeds Self. Support can flow back to you.",
      ],
      克: ["世克用，我方需要用力掌握进度。", "Self controls the focus. Steering it takes effort."],
      被克: [
        "用克世，事项本身对我方形成约束。",
        "The focus controls Self. The matter places demands on you.",
      ],
      比和: [
        "世用比和，自身条件与所问之事同气。",
        "Self and the focus share an element and draw on similar resources.",
      ],
    };
  function _t(e) {
    if (typeof e != "string" || e.length !== 2) return !1;
    let n = "甲乙丙丁戊己庚辛壬癸".indexOf(e[0]),
      i = "子丑寅卯辰巳午未申酉戌亥".indexOf(e[1]);
    return n >= 0 && i >= 0 && n % 2 === i % 2;
  }
  function Tn(e, { day: n, month: i }, o = "general", t = { method: "manual" }) {
    if (!_t(n) || !_t(i)) throw RangeError("Invalid day or month pillar");
    if (!Object.hasOwn(Me, o) || o === "auto") throw RangeError("Unknown topic");
    if (!Array.isArray(e) || e.length !== 6 || ![...e].every((v) => [6, 7, 8, 9].includes(v)))
      throw RangeError("Expected six line values from 6 to 9");
    let a = tt({ yaos: [...e], generation: t }, { day: n, month: i }),
      r = ["父母", "兄弟", "子孙", "妻财", "官鬼"].includes(o) ? { usefulGodRelative: o } : { topic: o },
      d = Et(a, r),
      m = Ct(a, d),
      y = a.yaosDetail,
      c = y.find((v) => v.isWorld),
      u = y.find((v) => v.isResponse),
      g = d.selectedCandidate,
      h = He(y, g),
      f = g && !h ? a.hiddenSpirits.find((v) => v.sixRelative === g.relative) : null,
      l = h || f || c,
      s = y.filter(
        (v) => v !== l && g?.references.some((k) => k.source === "本卦" && k.position === v.position),
      ),
      p = s.length ? ht(l, s) : null,
      E = Fe(l.wuxing),
      S = an(y, l, i[1]),
      T = rn.get(a.originalName),
      A = rn.get(a.changedName),
      N = We(T.name),
      I = We(A.name),
      H = {
        relation: ye(c.wuxing, u.wuxing),
        join: W(c.najiaDizhi, u.najiaDizhi),
        clash: _(c.najiaDizhi, u.najiaDizhi),
      },
      j = (v) => ({ yao: v, monthBranch: i[1], dayBranch: n[1], activeYaos: y }),
      P = (v, k) => [...sn(v, i[1]), ye(v.wuxing, k.wuxing) === "生" && Ne(v, k, i[1])].filter(Boolean),
      z = y.map((v, k) => ({
        limits: P(v, l),
        move: Ee(v, i[1]),
        dayClashAfter: v.changedYao && _(v.changedYao.dizhi, n[1]),
        dayJoinAfter: v.changedYao && W(v.changedYao.dizhi, n[1]),
        empty: v.isVoid && Ce(j(v)).status,
        rescued: v.isMonthBreak && we(j(v)).hasRescue,
        x: v,
        na: N[k],
        to: v.isChanging ? I[k] : null,
        quote: T.yaoCi[k],
        after: A.yaoCi[k],
        labels: En(v),
        broken: v.changedYao && _(v.changedYao.dizhi, i[1]),
        toSeason: v.changedYao && Q(v.changedYao.wuxing, i[1]),
        hidden: a.hiddenSpirits.find(($) => $.position === v.position),
        hiddenRelation: a.hiddenSpirits
          .filter(($) => $.position === v.position)
          .map(($) => ye(v.wuxing, $.wuxing))[0],
        relation: ye(v.wuxing, l.wuxing),
        dayEffect: ye(F(n[1]), v.wuxing),
      })),
      R = z[l.position - 1],
      C = f
        ? "hidden"
        : R.limits.length
          ? "limited"
          : R.move.supported
            ? "reinforced"
            : ["旺", "相"].includes(l.seasonState)
              ? "seasonal"
              : ["生", "比和"].includes(R.dayEffect)
                ? "daily"
                : "weak",
      w = an(y, c, i[1]),
      b = ye(c.wuxing, l.wuxing);
    return {
      choice: o,
      c: a,
      main: T,
      changed: A,
      rows: z,
      world: c,
      response: u,
      pair: H,
      roles: E,
      transfer: S,
      focus: l,
      hidden: f,
      secondary: s,
      why: p,
      verdicts: m,
      e: d,
      strength: C,
      towardSelf: w,
      fromSelf: b,
    };
  }
  function gn(e, n = !1) {
    let {
        c: i,
        main: o,
        changed: t,
        rows: a,
        world: r,
        response: d,
        pair: m,
        focus: y,
        hidden: c,
        transfer: u,
        choice: g,
        why: h,
        secondary: f,
        e: l,
      } = e,
      s = (x, M) => (n ? M : x),
      p = (x) => s(x, ze[x]?.[0] || At[x]),
      E = (...x) => x.filter(Boolean).join(" · "),
      S = (x) => s("初二三四五上"[x.position - 1] + "爻", "L" + x.position),
      T = (x) => [...x].map(p).join(s("", "-")),
      A = (x) => p(x.najiaDizhi) + s("", " ") + p(x.wuxing),
      N = (x) => (x.isWorld ? s("世", "Self") : x.isResponse ? s("应", "Other") : ""),
      I = (x) => [S(x), p(x.sixRelative), A(x)].join(" "),
      H = (x) => s(x.name, Tt[x.name]),
      j = Me[g][+n],
      P = E(
        s("月建 ", "Month ") + T(i.ganzhi.month),
        s("日辰 ", "Day ") + T(i.ganzhi.day),
        s("旬空 ", "Void ") + i.voidBranches.map(p).join(" "),
      ),
      z = E(p(i.palace.name) + s("宫", " palace") + " " + p(i.palace.wuxing), p(i.palaceStage)),
      R = $t[m.relation],
      C = E(
        R[n ? 2 : 0],
        m.join && s("地支六合", "Branch union"),
        m.clash && s("地支相冲", "Branch clash"),
      ),
      w =
        R[n ? 3 : 1] +
        (m.join
          ? s(
              "两支相合，事情有联系，也可能彼此牵绊。",
              " The branches bind, which can also slow action.",
            )
          : m.clash
            ? s("两支相冲，双方节奏易有分歧。", " The clash suggests different rhythms.")
            : ""),
      b = ({ x, empty: M, rescued: oe }) =>
        E(
          x.isChanging ? s("明动", "Moving") : x.isHiddenMove ? s("暗动", "Latent") : s("静", "Still"),
          s("月", "Month ") + p(x.seasonState),
          {
            生: s("日生", "Day supports"),
            克: s("日克", "Day controls"),
            被生: s("生日支", "Feeds day"),
            被克: s("克日支", "Controls day"),
            比和: s("日比和", "Matches day"),
          }[a[x.position - 1].dayEffect],
          M && s(M, M === "真空" ? "Deep void" : "Temporary void"),
          x.isMonthBreak &&
            (oe
              ? s("月破有救", "Month break with support")
              : s("月破无救", "Month break without support")),
          x.isDayBreak ? s("日破", "Day break") : x.isDayClash && s("日冲", "Day clash"),
          x.isLiuhe && s("合", "Joins ") + p(x.liuhePartner),
          x.isRiMu && s("入日墓", "Day tomb"),
          x.isDongMu && s("入动墓", "Moving tomb"),
          x.isRiJue && s("日绝", "Day cutoff"),
        ),
      v = (x) => {
        let M = x.hidden;
        if (!M) return "";
        let oe = l.hiddenSpiritVerdicts.find(
            (Le) => Le.position === M.position && Le.sixRelative === M.sixRelative,
          ),
          xe = {
            生: s("飞生伏", "Cover feeds hidden"),
            克: s("飞克伏", "Cover checks hidden"),
            被克: s("伏克飞", "Hidden checks cover"),
            被生: s("伏生飞", "Hidden feeds cover"),
            比和: s("飞伏比和", "Matching elements"),
          }[x.hiddenRelation];
        return E(
          s("伏神 ", "Hidden ") + I(M),
          xe,
          M.isVoid && s("伏空", "Hidden void"),
          p(oe.verdict),
          n
            ? oe.pending.length
              ? "Check the cover and seasonal support."
              : ""
            : [...oe.conditions.slice(0, 1), ...oe.counters.slice(0, 1), ...oe.pending.slice(0, 1)].join(
                "，",
              ),
        );
      },
      k = g === "general",
      $ = E(
        l.selectedCandidate?.relative
          ? c
            ? s("用神伏藏", "Hidden focus")
            : s("用神", "Focus")
          : s("以世为参照", "Self as reference"),
        I(y),
      ),
      J = k
        ? s(
            "未指定单一事项，先看世应。可切换主题或直接指定六亲。",
            "No single topic selected. Start with Self and Other, or select a relative.",
          )
        : c
          ? s(
              "本卦未见" + y.sixRelative + "，取同宫首卦对应的伏神。",
              "This relative is absent. Use the hidden line from the root of this palace.",
            )
          : h
            ? s(
                "用神多现，另见" + f.map(S).join("、") + "。按" + h + "，主看" + S(y) + "。",
                "Also found at " +
                  f.map(S).join(", ") +
                  ". Select " +
                  S(y) +
                  " because of the ranking rule “" +
                  p(h) +
                  "”.",
              )
            : y.isWorld && ["ganqing", "travel"].includes(g)
              ? s(
                  "以世为我，应看对方或外部环境。",
                  "Self represents the querent. Other represents the counterpart or surroundings.",
                )
              : s(
                  "本卦只有一处" + y.sixRelative + "，直接取" + S(y) + "。",
                  "Only " + S(y) + " matches this relative.",
                ),
      K = c ? v(a[y.position - 1]) : b(a[y.position - 1]),
      q = Nt[g]?.[+n] || ze[y.sixRelative][n ? 2 : 1],
      D = (x) => x.limits.map((M) => (n ? Mt[M] : M)).join(s("、", ", ")),
      te = a[y.position - 1],
      V =
        Ht[e.strength][+n] +
        (e.strength === "limited" ? s("受限于", " Limits include ") + D(te) + s("。", ".") : ""),
      ae =
        r === y
          ? l.selectedCandidate?.relative
            ? s(
                "用神持世，事项与自身直接相关。",
                "Self holds the focus, linking the matter directly to you.",
              )
            : ""
          : Dt[e.fromSelf][+n],
      re = E(
        ...["readySources", "readyTaboos"].map((x, M) => {
          let oe = e.towardSelf[x].map(S);
          return (
            oe.length &&
            oe.join(s("、", ", ")) + (M ? s("动克世", " checks Self") : s("动生世", " supports Self"))
          );
        }),
      ),
      Z = (x) =>
        [...i.yaosDetail, ...i.hiddenSpirits]
          .filter((M) => M.wuxing === x)
          .map((M) =>
            E(
              p(M.sixRelative),
              S(M) +
                (M.underYao
                  ? s("伏", " hidden")
                  : M.isChanging
                    ? s("动", " moving")
                    : M.isHiddenMove
                      ? s("暗动", " latent")
                      : ""),
            ),
          )
          .join(s("，", ", ")),
      X = [
        ["source", "原神", "Source", "生用", "feeds focus"],
        ["taboo", "忌神", "Pressure", "克用", "checks focus"],
        ["enemy", "仇神", "Indirect pressure", "生忌", "feeds pressure"],
      ].map(([x, M, oe, xe, Le]) => {
        let ce = e.roles[x];
        return [s(M, oe) + " " + p(ce), E(s(xe, Le), Z(ce) || s("未见", "absent"))];
      }),
      L = u.readySources.map(S).join(", "),
      O = u.readyTaboos.map(S).join(", "),
      Xe = u.connected
        ? s(
            O + "忌动而" + L + "原神同动，忌可转生原神，需合看能否通关。",
            O + " can feed " + L + " as well as check the focus. Look for an indirect path of support.",
          )
        : L
          ? s(L + "原神发动，具备生扶条件。", L + " can support the focus.")
          : O
            ? s(O + "忌神发动，制约较直接。", O + " can check the focus.")
            : u.sources.length + u.taboos.length
              ? s(
                  "原神或忌神虽动，受空破、动变等限制，暂缓判断。",
                  "Moving influences face constraints. Recheck voids, breaks and changes.",
                )
              : s(
                  "原神、忌神均未发动，先看用爻自身与日月的关系。",
                  "No active source or pressure. Start with the month and day.",
                ),
      ue = a
        .filter((x) => x.limits.length && (u.sources.includes(x.x) || u.taboos.includes(x.x)))
        .map(
          (x) =>
            S(x.x) +
            " " +
            (u.sources.includes(x.x) ? s("原神", "Source") : s("忌神", "Pressure")) +
            s("受限于", " limited by ") +
            D(x),
        ),
      Je = a.map((x) => {
        let { x: M, to: oe, quote: xe, after: Le } = x,
          ce = M.changedYao,
          de = [...x.labels, ...(x.broken ? ["化破"] : [])],
          Sn =
            M === y
              ? s("主看此爻", "Focus line")
              : {
                  生: s("生用", "Feeds focus"),
                  克: s("克用", "Checks focus"),
                  被生: s("用生此爻", "Fed by focus"),
                  被克: s("用克此爻", "Checked by focus"),
                  比和: s("与用比和", "Matches focus"),
                }[x.relation],
          gi = p(M.sixRelative) + " " + T(x.na) + s("", " ") + p(M.wuxing),
          pi = ce ? p(ce.liuqin) + " " + T(oe) + s("", " ") + p(ce.wuxing) : "",
          Ut = E(S(M), N(M), p(M.sixGod), gi),
          Wt = ce
            ? E(
                M.rawValue === 6 ? s("老阴变阳", "Old yin to yang") : s("老阳变阴", "Old yang to yin"),
                pi,
                s("变爻月", "Month ") + p(x.toSeason),
                x.dayJoinAfter && s("变支合日", "Joins day"),
                x.dayClashAfter && s("变支冲日", "Clashes with day"),
              )
            : "",
          Mn = de.map((Dn) => (n ? ui[Dn][1] : Dn + "，" + ui[Dn][0]));
        return (
          ce &&
            ce.liuqin !== M.sixRelative &&
            Mn.push(
              s(
                "由" + M.sixRelative + "化" + ce.liuqin + "。变爻按本宫取象，",
                p(M.sixRelative) + " changes to " + p(ce.liuqin) + ". ",
              ) + ze[ce.liuqin][n ? 2 : 1],
            ),
          ce &&
            x.move.impaired &&
            (de.includes("回头生") || de.includes("化进神")) &&
            Mn.push(
              s(
                "生进与制约并见，暂不把变爻算作有效助力。",
                "Support and constraints coincide. Do not count this change as effective support yet.",
              ),
            ),
          {
            title: Ut,
            from: gi,
            target: pi,
            move: Wt,
            notes: Mn,
            effect: Sn,
            state: b(x),
            hidden: v(x),
            symbol: p(M.sixGod),
            role: N(M),
            position: S(M),
            verse: n ? "" : ce ? "本卦「" + xe + "」　变卦同位「" + Le + "」" : "「" + xe + "」",
          }
        );
      }),
      Oe = Je.filter((x) => x.move),
      hn = Oe.length
        ? s("动爻 ", "Moving ") + Oe.map((x) => x.position).join(s("、", ", "))
        : s("静卦，无明动爻", "Static · no changing lines"),
      mn = E(s("世 ", "Self ") + I(r), s("应 ", "Other ") + I(d)),
      Hn = H(o) + (o === t ? "" : " → " + H(t)),
      fn = s("初至上", "Bottom to top") + " " + i.yaoArray.join(" "),
      yn = [
        s("观澜阁 · 六爻", "Chinese Divination · Liu Yao"),
        s("【盘面数据】", "[Chart]"),
        Hn,
        z,
        P,
        fn,
        hn,
        s(
          "世应、六神、六亲纳甲、动变及伏神",
          "Self, Other, spirits, relatives, Na Jia, changes and hidden lines",
        ),
        ...Je.map((x) => E(x.title, x.state, x.effect, x.move, ...x.notes, x.hidden, x.verse)),
        "",
        s("【关键结论】", "[Reading]"),
        j,
        $,
        J,
        q,
        K,
        V,
        ae,
        mn,
        C,
        w,
        re,
        ...X.map((x) => x.join(" · ")),
        Xe,
        ...ue,
        "",
        s("【解读请求】", "[Request]"),
        s(
          "结合本卦、变卦、用神、世应与日月，分清生克方向，说明支持和限制。仅供民俗参考，不断言吉凶或具体日期。",
          "Explain the evidence for and against each reading, including the focus, Self, Other, month, day and changing lines. Avoid definite outcomes or dates.",
        ),
      ].join(`
`);
    return {
      t: s,
      v: p,
      pos: S,
      ref: I,
      name: H,
      topic: j,
      palace: z,
      calendar: P,
      focusTitle: $,
      reason: J,
      condition: K,
      meaning: q,
      chain: X,
      balance: Xe,
      reading: mn,
      direction: C,
      interaction: w,
      textRows: Je,
      movement: hn,
      intro: fn,
      prompt: yn,
      strength: V,
      link: ae,
      impacts: re,
      constraints: ue,
    };
  }
  var ie = (e) => document.querySelector(e),
    je = () => document.documentElement.lang === "en",
    Xo = ie("#manual25"),
    li = [...Xo.querySelectorAll("select")],
    Nn = ie("#liuyao-hexagram"),
    Ae = ie("#ly-code"),
    Ke = ie("#ly-topic"),
    Jo = ie("#liuyao-question"),
    Pe = null,
    pn = new Map(),
    di = (e, n) => (je() ? n : e);
  function It(e, n) {
    return Object.entries(Me)
      .filter(([i]) => n || i !== "auto")
      .map(([i, [o, t]]) => `<option value="${i}" ${e === i ? "selected" : ""}>${di(o, t)}</option>`)
      .join("");
  }
  function Gt(e, n = !1) {
    return `<i aria-hidden="true" class="ly-bar ${(n ? e === 6 || e === 7 : e === 7 || e === 9) ? "" : "split"} ${e === 6 || e === 9 ? "move" : ""}"></i>`;
  }
  var Bt = () => Ae.value.normalize("NFKC").replace(/[\s,，、-]/g, "");
  let synced47 = Ae.value;
  function De(e = !1) {
    e ||
      (Ae.value = li
        .map((o) => o.value || "_")
        .join("")
        .replace(/_+$/, ""));
    synced47 = Ae.value;
    let n = Bt(),
      i = /^[6-9]{6}$/.test(n);
    return (
      Ae.setAttribute("aria-invalid", String(!i)),
      (ie("#ly-reverse").disabled = !i),
      (ie("#ly-note").textContent = i
        ? di(
            "初至上 · " + n + "　动爻 " + (n.match(/[69]/g) || []).length,
            "Bottom up · " + n + " · Moving " + (n.match(/[69]/g) || []).length,
          )
        : di(
            "请从初爻起输入六个数，每位为 6、7、8 或 9。",
            "Enter six digits from 6 to 9, starting at the bottom.",
          )),
      li.forEach((o, t) => {
        ((o.value = /^[6-9]$/.test(n[t]) ? n[t] : ""),
          (o.previousElementSibling.innerHTML = o.value ? Gt(+n[t]) : '<i class="ly-bar blank"></i>'));
      }),
      i
    );
  }
  Ae.oninput = () => De(!0);
  Ae.onkeydown = (e) => {
    e.key === "Enter" && ie("#ly-submit").click();
  };
  li.forEach((e) => (e.onchange = () => De()));
  ie("#ly-submit").onclick = () => {
    if (isShaking) return;
    if (!De(Ae.value !== synced47 || Ae.getAttribute("aria-invalid") === "true")) {
      showToast(
        di(
          "编码错误：请从初爻起输入六位数字，每位只能是 6、7、8 或 9。",
          "Invalid code. Enter six digits from 6 to 9.",
        ),
      );
      Ae.focus();
      return;
    }
    M25.manual();
  };
  ie("#ly-reverse").onclick = () => {
    ((Ae.value = [...Bt()].reverse().join("")), De(!0));
  };
  ie("#ly-clear").onclick = () => {
    ((Ae.value = ""), De(!0), Ae.focus());
  };
  function kt() {
    ((Ke.innerHTML = It(Ke.value || "auto", !0)), De(!0), Pe && (Yt(), Ot()));
  }
  De();
  kt();
  new MutationObserver(kt).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["lang"],
  });
  function Ft() {
    for (let e of pn.values()) e.cancelReading?.();
    pn.clear();
  }
  function jt() {
    ((Pe = null), Ft(), Nn.replaceChildren());
  }
  function qo(e) {
    let n = Solar.fromDate(new Date()).getLunar(),
      i = { month: n.getMonthInGanZhiExact(), day: n.getDayInGanZhiExact() },
      o = e.map((m) => m.n ?? (m.isYang ? (m.isChanging ? 9 : 7) : m.isChanging ? 6 : 8)),
      t = e.every((m) => m.coins)
        ? {
            method: "coins",
            coinSource: "simulated",
            coinThrows: e.map((m) => ({ coins: m.coins, total: m.n })),
          }
        : { method: "manual" },
      a = Ke.value === "auto" ? wt(Jo.value) : Ke.value;
    (t.method === "coins" && ((Ae.value = o.join("")), De(!0)), jt(), (Pe = Tn(o, i, a, t)));
    let { originalName: r, changedName: d } = Pe.c;
    (saveHistory("liuyao", { summary: r + (r === d ? "" : " → " + d) }),
      Pt(),
      showResult("liuyao-result"));
  }
  function Pt() {
    (Ft(), (Nn.innerHTML = '<section id="board25"></section>'), Yt(), Ot());
  }
  function Ot() {
    let e = Pe,
      n = je();
    if ((Nn.querySelector(".copy27")?.remove(), pn.has(n))) {
      Nn.prepend(pn.get(n));
      return;
    }
    let i = M27.attach("liuyao-hexagram", "六爻", [], [], "", () => gn(e, n).prompt);
    (pn.set(n, i), MSMPoster.add(i, () => Zo(e)));
  }
  function Yt() {
    let e = ie("#board25"),
      n = Pe,
      { main: i, changed: o, c: t, rows: a } = n,
      r = gn(n, je()),
      { t: d, name: m, textRows: y } = r,
      c = new Map([...e.querySelectorAll("details")].map((l) => [l.id, l.open])),
      u = [i, o]
        .map(
          (
            l,
            s,
          ) => `<div><small>${s ? (i === o ? d("静卦 · 不变", "Static · unchanged") : d("变卦", "Changed")) : d("本卦", "Primary")}</small><h4>${m(l)}</h4>
 <div class="ly-gua" role="img" aria-label="${m(l) + " · " + r.movement}">${[...t.yaoArray]
   .reverse()
   .map((p) => Gt(p, s))
   .join("")}</div>
 <small>${d("上", "Upper ") + r.v(l.upper) + " · " + d("下", "Lower ") + r.v(l.lower)}</small></div>`,
        )
        .join(""),
      g = d(
        ["世应", "六神", "六亲纳甲", "变爻", "伏神"],
        ["Line", "Spirit", "Na Jia", "Change", "Hidden"],
      ),
      h = a
        .map(({ x: l, hidden: s }, p) => {
          let E = y[p],
            S = [
              d("初二三四五上"[p], p + 1) + " " + E.role,
              E.symbol,
              E.from,
              E.target || "—",
              s ? r.v(s.sixRelative) + " " + r.v(s.najiaDizhi) + d("", " ") + r.v(s.wuxing) : "—",
            ];
          return `<div class="row25 ${l.isChanging ? "ly-hot" : ""} ${l.position === n.focus.position ? "ly-focus" : ""}">${S.map((T) => "<span>" + T + "</span>").join("")}</div>`;
        })
        .reverse()
        .join(""),
      f = y
        .map(
          (l, s) => `<details id="ly-line-${s + 1}" class="ly-line" ${l.move ? "open" : ""}>
 <summary>${l.title}<small>${l.move || l.state}</small></summary>
 <p>${l.move ? l.state + " · " : ""}${l.effect} · ${ze[a[s].x.sixRelative][je() ? 2 : 1]}</p>
 ${l.notes.map((p) => "<p>" + p + "</p>").join("")}
 ${l.hidden ? "<p>" + l.hidden + "</p>" : ""}${l.verse ? "<blockquote>" + l.verse + "</blockquote>" : ""}</details>`,
        )
        .join("");
    e.innerHTML = `<header>${r.palace}<br>${r.calendar}</header><div class="ly-duo">${u}</div>
 <div class="ly-caption">${r.movement}<br>${r.intro}</div>
 <div class="ly-grid"><section><h4>${d("一　用神取舍", "1　Selecting the focus")}</h4>
 <label>${d("切换取用", "Change focus")}<select id="ly-switch">${It(n.choice, !1)}</select></label>
 <strong>${r.focusTitle}</strong><p>${r.reason}</p><p>${r.meaning}</p><small>${r.condition}</small><p>${r.strength}</p>
 </section><section><h4>${d("二　世应关系", "2　Self and Other")}</h4>
 <strong>${r.direction}</strong><p>${r.reading}</p><p>${r.interaction}</p><p>${r.link}</p>
 ${[n.world, n.response].map((l) => "<small>" + y[l.position - 1].role + " · " + y[l.position - 1].state + "</small>").join("")}
 ${r.impacts ? "<p>" + r.impacts + "</p>" : ""}</section></div>
 <h4>${d("三　六亲生克", "3　Relative influences")}</h4>
 <dl>${r.chain.map(([l, s]) => `<dt>${l}</dt><dd>${s}</dd>`).join("")}</dl><p>${r.balance}</p>
 ${r.constraints.map((l) => "<small>" + l + "</small>").join("")}
 <h4>${d("四　纳甲与动变", "4　Na Jia and changes")}</h4>
 <div class="row25">${g.map((l) => "<b>" + l + "</b>").join("")}</div>${h}
 <small>${d("从初爻读起。朱色为动爻，底纹标出取用爻位。变爻六亲仍依本卦宫五行。", "Read from the bottom. Red lines change. Shading marks the focus position. Kinship follows the original palace.")}</small>
 ${f}
 <details id="ly-proof"><summary>${d("卦辞与爻力依据", "Hexagrams and line evidence")}</summary>
 ${(i === o ? [i] : [i, o]).map((l) => "<p>" + m(l) + " · " + d(l.description, r.v(l.upper) + " above " + r.v(l.lower)) + "</p>").join("")}
 ${
   je()
     ? y.map((l) => "<p>" + l.title + " · " + l.state + " · " + l.effect + "</p>").join("")
     : n.verdicts
         .split(/[；\n]/)
         .map((l) => "<p>" + l + "</p>")
         .join("")
 }
 </details>
 <small>${d("据 mingyu 六爻规则整理。六神类象仅供民俗参考，不能据此断定现实结果。", "Based on mingyu. Traditional symbols are for cultural interest only.")}</small>`;
    for (let [l, s] of c) ie("#" + l) && (ie("#" + l).open = s);
    ie("#ly-switch").onchange = (l) => {
      ((Ke.value = l.target.value),
        (Pe = Tn(t.yaoArray, t.ganzhi, Ke.value, t.generation)),
        Pt(),
        ie("#ly-switch").focus({ preventScroll: !0 }));
    };
  }
  function Zo(e) {
    let n = gn(e, je()),
      { t: i } = n;
    return {
      title: i("六爻卦象", "Six Lines"),
      date: n.calendar,
      en: je(),
      paint({ grid: o, label: t, caption: a, red: r, ink: d, script: m, list: y }) {
        (o([e.main, e.changed], 2, (c, u, g) => {
          t(
            c,
            g
              ? e.main === e.changed
                ? i("静卦", "Unchanged")
                : i("变卦", "Changed")
              : i("本卦", "Primary"),
          );
          let h = (f, l, s) => {
            let p = document.createElement("div");
            return ((p.style.cssText = s), (p.textContent = l), f.append(p), p);
          };
          h(c, n.name(u).split(" · ")[0], m(29, r) + "margin:6px 0 15px");
          for (let f of [...e.c.yaoArray].reverse()) {
            let s = h(
              c,
              "",
              "display:flex;width:124px;height:11px;margin:9px auto;gap:" +
                ((g ? f === 6 || f === 7 : f === 7 || f === 9) ? 0 : 16) +
                "px",
            );
            for (let p = 0; p < 2; p++) h(s, "", "flex:1;background:" + (f === 6 || f === 9 ? r : d));
          }
        }),
          a(n.intro + " · " + n.movement),
          a(n.topic),
          y([
            [i("取用", "Focus"), n.focusTitle],
            [i("世应", "Pair"), n.direction],
            [i("生克", "Force"), n.balance],
            ...n.textRows.filter((c) => c.move).map((c) => [c.position, c.target]),
          ]));
      },
    };
  }
  return qt(Qo);
})();
