/* https://github.com/Brhiza/mingyu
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
(() => {
  var ie = {
    short: { year: "年", month: "月", day: "日", hour: "时" },
    full: { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" },
  };
  var be = ie.full,
    gr = ie.short,
    N = Object.keys(gr);
  var B = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    P = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
    k = Array.from({ length: 60 }, (e, r) => `${B[r % 10]}${P[r % 12]}`),
    pr = new Map(k.map((e, r) => [e, r]));
  var p = {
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
  var W = ["木", "火", "土", "金", "水"],
    Er = new Set(W);
  var le = ["比肩", "劫财", "食神", "伤官", "偏财", "正财", "七杀", "正官", "偏印", "正印"];
  var M = p.STEM_WUXING,
    C = p.BRANCH_WUXING,
    Oe = p.STEM_YINYANG,
    Be = p.BRANCH_YINYANG,
    ce = p.NAYIN_MAP,
    Ue = p.XUN_KONG_MAP,
    j = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"],
    ue = p.STEM_CHANGSHENG_START_FIRE,
    we = { ...ue, ...p.STEM_CHANGSHENG_START_WATER },
    F = p.WUXING_CHANGSHENG_START,
    me = p.TIAN_GAN_HE,
    he = p.TIAN_GAN_CHONG,
    fe = p.LIUHE_MAP,
    $e = p.LIUHE_WUXING,
    U = p.SANHE_GROUPS,
    L = p.SANHE_WUXING,
    Z = p.SANHUI_GROUPS,
    de = p.LIUCHONG_MAP,
    We = p.ANHE_MAP,
    ge = p.LIUHAI_MAP,
    pe = p.LIUPO_MAP,
    yr = p.SANXING_MAP,
    Se = p.BRANCH_SANXING,
    Le = p.SANXING_TYPES,
    Ee = p.BRANCH_HIDDEN_STEMS,
    H = p.SHENG_MAP,
    O = p.KE_MAP;
  function De(e) {
    return Object.fromEntries(W.map((r) => [r, W.find((n) => e[n] === r)]));
  }
  var Nr = De(H),
    Ar = De(O),
    _r = p.JIE_TERM_MONTH_INDEX;
  function I(e, r = "天干") {
    if (!e || !Object.hasOwn(M, e)) throw new Error(`${r}无效：${e ?? ""}`);
    return e;
  }
  function _(e, r = "地支") {
    if (!e || !Object.hasOwn(C, e)) throw new Error(`${r}无效：${e ?? ""}`);
    return e;
  }
  function K(e) {
    return P.indexOf(e);
  }
  function ze(e, r, n = "follow-fire") {
    if (!Object.hasOwn(F, e)) throw new Error("五行无效：" + e);
    let o = e === "土" && n === "follow-water" ? "申" : F[e],
      t = (K(_(r)) - K(o) + 12) % 12;
    return j[t];
  }
  function ye(e, r, n = {}) {
    let o = I(e),
      t = _(r),
      s = P.indexOf(t),
      i = n.earthRule ?? "follow-fire";
    if (i === "independent") return ze(M[o], t);
    let m = i === "follow-water" ? we : ue,
      { start: h, dir: f } = m[o],
      c = P.indexOf(h),
      g = f === 1 ? (s - c + 12) % 12 : (c - s + 12) % 12;
    return j[g];
  }
  function Ne(e, r) {
    return me[I(e)].partner === I(r);
  }
  function Ae(e, r) {
    return he[I(e)] === I(r);
  }
  function V(e, r) {
    return fe[_(e)] === _(r);
  }
  function D(e, r) {
    return de[_(e)] === _(r);
  }
  function _e(e, r) {
    return ge[_(e)] === _(r);
  }
  function xe(e, r) {
    return pe[_(e)] === _(r);
  }
  function Xe(e) {
    return Le[_(e)];
  }
  function Re(e, r) {
    return Ye(e, r) ? Xe(e) : void 0;
  }
  function Ye(e, r) {
    let n = _(e),
      o = _(r);
    return Se[n].includes(o);
  }
  var dn = Object.entries(U);
  function ke(e, r) {
    if (!(!Object.hasOwn(H, e) || !Object.hasOwn(H, r)))
      return e === r ? "比和" : H[e] === r ? "生" : H[r] === e ? "被生" : O[e] === r ? "克" : "被克";
  }
  function v(e, r) {
    return Object.hasOwn(H, e) && H[e] === r;
  }
  function R(e, r) {
    return Object.hasOwn(O, e) && O[e] === r;
  }
  function Te(e, r) {
    let n = ke(e, r);
    if (!n) throw new Error(`无法确定月令五行状态：${e}/${r}`);
    return n === "比和" ? "旺" : n === "生" ? "相" : n === "被生" ? "休" : n === "被克" ? "囚" : "死";
  }
  function He(e, r) {
    let n = B.indexOf(I(e)),
      o = B.indexOf(I(r)),
      t = o - n;
    return (n % 2 !== 0 && o % 2 === 0 && (t += 2), le[((t % 10) + 10) % 10]);
  }
  function je(e) {
    return C[_(e)];
  }
  var q = {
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
  var Gr = M,
    Fe = (e) => new Set(e.flatMap(([r, n]) => [r + n, n + r])),
    T = q.pairLabels,
    Ie = [
      ...Object.entries(U).map(([e, r]) => ({ name: "三合局", element: L[e], members: r.join("") })),
      ...Object.entries(Z).map(([, e]) => ({ name: "三会局", element: je(e[1]), members: e.join("") })),
    ],
    Ze = q.halfGroups,
    Pr = Ze.map((e) => ({ ...e, pairs: Fe([e.members]) })),
    vr = Object.entries(U).map(([e, [r, n, o]]) => ({ element: L[e], mid: n, pairs: Fe([r + o]) }));
  function J(e, r) {
    let n = e + r,
      o = Pr.find((s) => s.pairs.has(n));
    if (o) return { kind: "banhe", name: o.name, element: o.element };
    let t = vr.find((s) => s.pairs.has(n));
    if (t) return { kind: "gonghe", element: t.element, mid: t.mid };
  }
  var qn = q.familyMembers;
  function Ge(e) {
    let r = Gr[e];
    if (!r) throw new Error(`未知天干：${e}`);
    return r;
  }
  function z(e, r) {
    return Te(e, r);
  }
  function Ke(e, r) {
    return Object.hasOwn(C, e) && Object.hasOwn(C, r) && D(e, r);
  }
  function Q(e, r) {
    let n = e.gan + r.gan,
      o = e.zhi + r.zhi,
      t = [];
    (e.ganZhi === r.ganZhi
      ? t.push({ kind: "fuyin", name: T.fuyin, values: [e.ganZhi, r.ganZhi] })
      : (e.gan === r.gan && t.push({ kind: "sameStem", name: T.sameStem, values: [...n] }),
        e.zhi === r.zhi && t.push({ kind: "sameBranch", name: T.sameBranch, values: [...o] })),
      (R(e.stemElement, r.stemElement) || R(r.stemElement, e.stemElement)) &&
        D(e.zhi, r.zhi) &&
        t.push({ kind: "tiankediChong", name: T.tiankediChong, values: [e.ganZhi, r.ganZhi] }),
      Ne(e.gan, r.gan) && t.push({ kind: "tianhe", name: T.tianhe, values: [...n] }),
      Ae(e.gan, r.gan) && t.push({ kind: "tianchong", name: T.tianchong, values: [...n] }),
      V(e.zhi, r.zhi) && t.push({ kind: "liuhe", name: T.liuhe, values: [...o] }),
      D(e.zhi, r.zhi) && t.push({ kind: "liuchong", name: T.liuchong, values: [...o] }),
      _e(e.zhi, r.zhi) && t.push({ kind: "liuhai", name: T.liuhai, values: [...o] }),
      xe(e.zhi, r.zhi) && t.push({ kind: "po", name: T.po, values: [...o] }));
    let s = Re(e.zhi, r.zhi);
    return (s && t.push({ kind: "xing", name: T.xing, values: [...o], subtype: s }), t);
  }
  var Mr = { status: "待计算", reason: "独立八字尚未完成双方喜用与忌神分析。" },
    Ve = ["person1", "person2"],
    qe = (e, r) =>
      e === r ? "同类" : v(e, r) ? "生对方" : v(r, e) ? "受对方生" : R(e, r) ? "克对方" : "受对方克",
    ee = (e, r) => He(e, r);
  function Je(e, r) {
    let n = { person1: e, person2: r },
      o = e.day,
      t = r.day,
      s = {
        person1Stem: o.gan,
        person1Element: o.stemElement,
        person2Stem: t.gan,
        person2Element: t.stemElement,
        person1ToPerson2: qe(o.stemElement, t.stemElement),
        person2ToPerson1: qe(t.stemElement, o.stemElement),
        person2AsPerson1TenGod: ee(o.gan, t.gan),
        person1AsPerson2TenGod: ee(t.gan, o.gan),
      },
      i = N.flatMap((l) =>
        N.map((u) => {
          let a = e[l],
            b = r[u],
            d = Q(a, b);
          a.zhi === b.zhi &&
            !d.some((y) => y.kind === "sameBranch") &&
            d.push({ kind: "sameBranch", name: "地支同支", values: [a.zhi, b.zhi] });
          let E = J(a.zhi, b.zhi);
          if (E) {
            let y = E.kind === "banhe" ? `${E.name}(合${E.element})` : `拱合(暗拱${E.element})`;
            d.push({ kind: E.kind, name: y, element: E.element, values: [a.zhi, b.zhi] });
          }
          return {
            person1Pillar: l,
            person2Pillar: u,
            person1GanZhi: a.ganZhi,
            person2GanZhi: b.ganZhi,
            relations: d,
          };
        }),
      ),
      m = new Map();
    for (let l of Ve)
      for (let u of N) {
        let a = n[l][u].zhi,
          b = m.get(a);
        b ? b.push({ person: l, pillar: u }) : m.set(a, [{ person: l, pillar: u }]);
      }
    let h = new Set(N.map((l) => e[l].zhi)),
      f = new Set(N.map((l) => r[l].zhi)),
      c = Ie.flatMap((l) => {
        let u = [...l.members].map((a) => ({ branch: a, sources: m.get(a) ?? [] }));
        return u.some((a) => !a.sources.length)
          ? []
          : u.every((a) => h.has(a.branch)) || u.every((a) => f.has(a.branch))
            ? []
            : new Set(u.flatMap((a) => a.sources.map((b) => b.person))).size < 2
              ? []
              : [
                  {
                    name: l.name,
                    element: l.element,
                    members: u.map(({ branch: a, sources: b }) => ({
                      branch: a,
                      sources: b.map((d) => ({ ...d })),
                    })),
                  },
                ];
      }),
      g = Ve.flatMap((l) => {
        let u = l === "person1" ? "person2" : "person1",
          a = n[l].day.gan;
        return N.map((b) => {
          let d = n[u][b],
            E = d.hiddenStems[0].stem;
          return {
            observer: l,
            source: u,
            pillar: b,
            stem: d.gan,
            stemTenGod: ee(a, d.gan),
            branch: d.zhi,
            mainStem: E,
            branchMainTenGod: ee(a, E),
          };
        });
      });
    return {
      dayMasterRelation: s,
      comparisons: i,
      combinations: c,
      tenGodMappings: g,
      usefulGodCoverage: Mr,
      limitation:
        "双方干支配对、十神映射及三支齐备仅为结构事实；不证明成化、双方感情、相处行为、合作收益或事件结果。",
    };
  }
  var re = {
    seasonRank: { 旺: 4, 相: 3, 休: 2, 囚: 1, 死: 0 },
    storage: { 辰: "癸", 戌: "丁", 丑: "辛", 未: "乙" },
    residual: { 辰: "乙", 戌: "辛", 丑: "癸", 未: "丁" },
  };
  function Or(e, r) {
    return N.filter((n) => n !== r && Ke(e[r].zhi, e[n].zhi)).map((n) => ({
      position: n,
      branch: e[n].zhi,
    }));
  }
  var Qe = re.seasonRank;
  function Br(e, r) {
    return Ur(e, r);
  }
  function Ur(e, r) {
    let n = e.month.branchElement;
    return N.flatMap((o) => {
      let t = e[o],
        s = Or(e, o);
      return t.hiddenStems.flatMap(({ stem: i }, m) => {
        let h = Ge(i);
        if (r !== void 0 && h !== r) return [];
        let f = s.length === 0,
          c = m === 0 && t.branchElement === h,
          g = "辰戌".includes(t.zhi) ? "戊" : "丑未".includes(t.zhi) ? "己" : void 0,
          l = !f && h === "土" && c && i === g && s.every((x) => e[x.position].branchElement === "土"),
          u =
            !f &&
            c &&
            ["旺", "相"].includes(z(n, h)) &&
            s.every((x) => {
              let A = e[x.position].branchElement;
              return A !== h && ["囚", "死"].includes(z(n, A));
            }),
          a = N.indexOf(o),
          b = !f && c && s.every((x) => Math.abs(N.indexOf(x.position) - a) === 3),
          d = Qe[z(n, h)] ?? 2,
          E = s.length ? Math.max(...s.map((x) => Qe[z(n, e[x.position].branchElement)] ?? 2)) : 2,
          y = b && d >= E,
          S;
        return (
          f
            ? (S = "未受冲")
            : l
              ? (S = "库土本气同类冲动")
              : u
                ? (S = "得令本气受失令异类冲")
                : y
                  ? (S = "年时遥冲减力有限（根气犹存）")
                  : (S =
                      d > E
                        ? "受冲减力（旺冲衰，余气犹存）"
                        : d < E
                          ? "受冲减力（衰逢旺冲，根气大损）"
                          : "受冲减力（势均互损）"),
          [
            {
              position: o,
              branch: t.zhi,
              stem: i,
              hiddenIndex: m,
              hiddenRole: ["本气", "中气", "余气"][m],
              source: c ? "branch-main-qi" : "hidden-qi",
              stable: f,
              actionable: f || l || u || y,
              clashStatus: S,
              clashSources: s,
            },
          ]
        );
      });
    });
  }
  var wr = re.storage,
    $r = re.residual,
    er = new Set(["长生", "临官", "帝旺"]);
  function rr(e, r) {
    return Br(e, r).map((n) => Wr(n, e.day.earthRule));
  }
  function Wr(e, r) {
    let n = ye(e.stem, e.branch, { earthRule: r }),
      o =
        e.hiddenIndex === 0
          ? "本气"
          : wr[e.branch] === e.stem
            ? "正库"
            : $r[e.branch] === e.stem
              ? "余气"
              : er.has(n)
                ? "生禄"
                : "弱藏";
    return { ...e, stage: n, kind: o, strongStage: er.has(n) };
  }
  function Lr(e) {
    return e === "天干冲" ? "相冲" : e;
  }
  function tr(e, r) {
    let n = e.day,
      o = r.day,
      t = Q(n, o),
      s = new Set(t.map((G) => G.kind)),
      i = R(n.stemElement, o.stemElement) || R(o.stemElement, n.stemElement),
      m = s.has("tianchong") || (i && !s.has("tianhe")),
      h = "比和";
    s.has("tianhe")
      ? (h = "五合")
      : s.has("tianchong")
        ? (h = "天干冲")
        : v(n.stemElement, o.stemElement) || v(o.stemElement, n.stemElement)
          ? (h = "相生")
          : i && (h = "相克");
    let f = "无明显刑冲合害",
      g = [
        ["liuhe", "六合"],
        ["liuchong", "六冲"],
        ["xing", "相刑"],
        ["liuhai", "相害"],
        ["po", "相破"],
      ].filter(([G]) => s.has(G));
    s.has("sameBranch") || s.has("fuyin")
      ? (f = "同支")
      : g.length
        ? (f = g[0][1])
        : v(n.branchElement, o.branchElement) || v(o.branchElement, n.branchElement)
          ? (f = "相生")
          : (R(n.branchElement, o.branchElement) || R(o.branchElement, n.branchElement)) && (f = "相克");
    let l = J(n.zhi, o.zhi),
      u = l?.kind === "gonghe" ? l : void 0,
      a = u ? `两日支${n.zhi}${o.zhi}暗拱${u.element}局（待原局/岁运${u.mid}填实引化）。` : "",
      b = l?.kind === "banhe" ? l : void 0,
      d = b ? `两日支${n.zhi}${o.zhi}${b.name}（合${b.element}）。` : "",
      E = s.has("tianhe") && s.has("liuhe"),
      y = m && s.has("liuchong"),
      S = g.filter(([, G]) => G !== f),
      x = S.length ? `地支另见${S.map(([, G]) => G).join("、")}。` : "",
      A = E
        ? "日柱天干五合、地支六合，构成天地德合结构；具体合化与相处仍须结合双方原局及现实核验。"
        : y
          ? "日柱天干相冲或相克且地支六冲，构成天克地冲结构；须结合双方原局根气及现实磨合核验。"
          : `日柱天干${Lr(h)}、地支${f}；作用仍须结合双方原局月令及现实互动核验。`;
    return {
      person1DayGanZhi: n.ganZhi,
      person2DayGanZhi: o.ganZhi,
      stemRelation: h,
      stemConflict: m,
      branchRelation: f,
      relations: t,
      ...(b ? { banhe: { name: b.name, element: b.element } } : {}),
      ...(u ? { gonghe: { element: u.element, missingBranch: u.mid } } : {}),
      isTianDeHe: E,
      isTianKeDiChong: y,
      judgment: A + a + d + x,
    };
  }
  function w(e, r) {
    if (!r.length) return 0;
    let n = new Set(r),
      o = 0;
    for (let t of N) (n.has(e[t].stemElement) && o++, n.has(e[t].branchElement) && o++);
    return o;
  }
  var Pe = new Set(["本气", "生禄", "正库"]);
  function nr(e, r) {
    let n = e.favorableWuxing ?? [],
      o = e.unfavorableWuxing ?? [],
      t = new Set(e.conditionalUnfavorableStems ?? []),
      s = e.primaryFavorableWuxing || n[0] || "",
      i = 0,
      m = 0,
      h = 0,
      f = 0,
      c = 0,
      g = new Map(),
      l = (a) => (g.has(a) || g.set(a, rr(r, a)), g.get(a));
    for (let a of n) {
      let b = a === s,
        d = l(a),
        E = d.some((A) => A.actionable && Pe.has(A.kind)),
        y = N.filter((A) => r[A].stemElement === a && !t.has(r[A].gan)),
        S = d.filter((A) => A.actionable && A.hiddenIndex === 0).length,
        x = d.filter((A) => A.actionable && A.hiddenIndex > 0 && Pe.has(A.kind)).length;
      (y.length > 0 &&
        (E
          ? ((i += y.length * (b ? 2.5 : 1.5)), b ? (m += y.length) : (h += y.length))
          : ((i += y.length * (b ? 0.5 : 0.3)), (f += y.length))),
        S > 0 && ((i += S * (b ? 2.5 : 1.5)), b ? (m += S) : (h += S)),
        x > 0 && (i += x * (b ? 0.8 : 0.5)));
    }
    for (let a of o) {
      let b = l(a),
        d = b.some((S) => S.actionable && Pe.has(S.kind)),
        E = N.filter((S) => r[S].stemElement === a).length,
        y = b.filter((S) => S.actionable && S.hiddenIndex === 0).length;
      ((d || y > 0) && (c += E + y), (i -= E * (d ? 1.2 : 0.4) + y * 1.2));
    }
    let u = n.length
      ? m > 0
        ? `主用${s}有实根补益(${m}处)`
        : h > 0
          ? `次用有实根补益(${h}处)`
          : f > 0
            ? "仅见虚浮无根或受冲之气"
            : "未见实根补益"
      : "待定";
    return {
      score: Math.round(i * 10) / 10,
      rootedPrimaryHits: m,
      rootedSecondaryHits: h,
      floatingFavCount: f,
      rootedAvoidHits: c,
      qualityLabel: u,
    };
  }
  function or(e, r, n, o) {
    let t = e.favorableWuxing ?? [],
      s = n.favorableWuxing ?? [],
      i = e.unfavorableWuxing ?? [],
      m = n.unfavorableWuxing ?? [],
      h = e.incrementStatus === "部分判定",
      f = n.incrementStatus === "部分判定",
      c = w(o, t),
      g = w(r, s),
      l = w(o, i),
      u = w(r, m),
      a = nr(e, o),
      b = nr(n, r),
      d =
        !t.length && !s.length
          ? "双方缺失"
          : !t.length || !s.length
            ? "一方缺失"
            : h && f
              ? "双方部分判定"
              : h || f
                ? "一方部分判定"
                : "完整",
      E = t.length ? w(o, [t[0]]) : 0,
      y = s.length ? w(r, [s[0]]) : 0,
      S = t.length > 0 && t.every(($) => m.includes($)),
      x = s.length > 0 && s.every(($) => i.includes($)),
      A = a.rootedPrimaryHits === 0 && a.rootedSecondaryHits === 0 && a.rootedAvoidHits > 0,
      G = b.rootedPrimaryHits === 0 && b.rootedSecondaryHits === 0 && b.rootedAvoidHits > 0,
      X = c > 0 && ((S && l >= c) || (E === 0 && l > c) || (A && l >= c)),
      Y = g > 0 && ((x && u >= g) || (y === 0 && u > g) || (G && u >= g)),
      te = X ? 0 : c,
      oe = Y ? 0 : g,
      se,
      ae;
    if (d === "双方缺失" || d === "一方缺失")
      ((se = "资料不足"),
        (ae = `${d}，暂不直接定性双方喜用互补等级；可参照各自已列喜用与忌神五行对照。`));
    else {
      se = te > 0 && oe > 0 ? "双向喜用覆盖" : te > 0 || oe > 0 ? "单向喜用覆盖" : "未见喜用覆盖";
      let $ = d !== "完整" ? "（其中中和/部分裁定盘按已定喜用计，中性五行不硬归喜忌）" : "",
        hr = S || x,
        Ce = [X ? "第一人" : "", Y ? "第二人" : ""].filter(Boolean).join("、"),
        fr =
          X || Y
            ? hr
              ? `；${Ce}喜忌对冲或主用虚浮无根且对方忌神偏重，未计为有效互补`
              : `；${Ce}主用缺位或仅见虚浮且对方忌神偏重，未计为有效互补`
            : "";
      ae = `第一人喜用（${t.join("、")}）在第二人四柱主气出现 ${c} 处［${a.qualityLabel}］（忌神 ${i.join("、") || "无"} 出现 ${l} 处）；第二人喜用（${s.join("、")}）在第一人四柱主气出现 ${g} 处［${b.qualityLabel}］（忌神 ${m.join("、") || "无"} 出现 ${u} 处）${$}${fr}。`;
    }
    return {
      person1Useful: [...t],
      person2Useful: [...s],
      person1CoveredByPerson2Count: te,
      person2CoveredByPerson1Count: oe,
      person1RawCoveredByPerson2Count: c,
      person2RawCoveredByPerson1Count: g,
      person1Downgraded: X,
      person2Downgraded: Y,
      person1AvoidCountInPerson2: l,
      person2AvoidCountInPerson1: u,
      person1RootedSupplyScore: a.score,
      person2RootedSupplyScore: b.score,
      person1SupplyQuality: a.qualityLabel,
      person2SupplyQuality: b.qualityLabel,
      dataStatus: d,
      level: se,
      judgment: ae,
    };
  }
  var ne = (e) => be[e].slice(0, 1);
  function sr(e, r, n) {
    return (
      e.tenGodMappings
        .filter((t) => t.observer === r && (n.includes(t.stemTenGod) || n.includes(t.branchMainTenGod)))
        .map(
          (t) =>
            `${ne(t.pillar)}${[n.includes(t.stemTenGod) ? `${t.stem}(${t.stemTenGod})` : "", n.includes(t.branchMainTenGod) ? `${t.branch}(${t.branchMainTenGod})` : ""].filter(Boolean).join("/")}`,
        )
        .join("、") || "四柱明面未见"
    );
  }
  function Dr(e, r, n) {
    return (
      n
        .flatMap(([t, s]) => {
          let i = e.comparisons.find((m) => m.person1Pillar === t && m.person2Pillar === s);
          return i?.relations.length
            ? [
                `${r.person1}${ne(t)}${i.person1GanZhi}×${r.person2}${ne(s)}${i.person2GanZhi}(${i.relations.map((m) => m.name).join("、")})`,
              ]
            : [];
        })
        .join("；") || "所核柱位无直接刑冲合害"
    );
  }
  var Me = (e) => document.getElementById(e),
    ar = (e) => String(e).padStart(2, "0"),
    Kr = (e) => e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  Me("cities26").innerHTML = Object.keys(CITY_LNG_INDEX)
    .filter((e) => e.includes("·"))
    .map((e) => '<option value="' + e + '"></option>')
    .join("");
  function mr(e, r) {
    let [n, o, t] = e[r + "date"].split("-").map(Number),
      [s, i] = e[r + "time"].split(":").map(Number);
    return { year: n, month: o, day: t, clock: s, minute: i };
  }
  function ir(e, r, n) {
    let city = document.querySelectorAll(".pair-solar")[r === "a" ? 0 : 1].checked
        ? e[r + "city"].trim()
        : "",
      o = cityLongitude(city);
    if (city && !Number.isFinite(o)) throw new RangeError(n + "的城市未匹配，请从列表中选择。");
    let t = buildChartCore({ ...mr(e, r), longitude: o, useTrueSolar: o != null }),
      s = Object.fromEntries(
        N.map((l, u) => {
          let { gan: a, zhi: b } = t.pillars[u];
          return [
            l,
            {
              gan: a,
              zhi: b,
              ganZhi: a + b,
              stemElement: TG_WX[a],
              branchElement: DZ_WX[b],
              hiddenStems: DZ_CG[b].map((d) => ({ stem: d })),
            },
          ];
        }),
      ),
      { yongShen: i, xiShen: m, jiShen: h, chouShen: f } = t.xy,
      c = {
        favorableWuxing: [...new Set([i, m].filter(Boolean))],
        unfavorableWuxing: [...new Set([h, f].filter(Boolean))],
      };
    return {
      pillars: s,
      useful: c,
      core: t,
      solar: o != null,
      date: e[r + "date"],
      gender: e[r + "sex"],
      name: e[r + "name"],
    };
  }
  function Vr(e) {
    let r = ir(e, "a", "第一人"),
      n = ir(e, "b", "第二人"),
      o = Je(r.pillars, n.pillars),
      t = o.dayMasterRelation,
      s = or(r.useful, r.pillars, n.useful, n.pillars),
      i = (c) => Dr(o, { person1: "甲方", person2: "乙方" }, c),
      m = (c) =>
        "第一人看第二人，" + sr(o, "person1", c) + "。第二人看第一人，" + sr(o, "person2", c) + "。",
      h = {
        日常相处: () =>
          "日月两柱互参 · " +
          i([
            ["day", "day"],
            ["month", "month"],
          ]),
        分工合作: () => "分工与财星食伤互照 · " + m(["正财", "偏财", "食神", "伤官"]),
        兴趣交流: () => "同频与志趣 · " + m(["比肩", "劫财", "食神", "伤官"]),
        学习引导: () => "学习吸收与表达 · " + m(["正印", "偏印", "食神", "伤官"]),
      },
      f = [s.person1RootedSupplyScore, s.person2RootedSupplyScore];
    return {
      people: [r, n],
      compat: o,
      day: t,
      use: s,
      scores: f,
      focus: (h[e.kind] || h.日常相处)(),
      kind: e.kind,
      deep: tr(r.pillars, n.pillars),
    };
  }
  {
    let o = Me("hp26"),
      t = Me("syn26");
    o.addEventListener("invalid", () => HP43.error(t, "请检查双方的出生日期和时间。"), true);
    ((o.oninput = () => HP43.clear(t)),
      (o.onsubmit = (s) => {
        s.preventDefault();
        try {
          if (!M27.ready("hp-a") || !M27.ready("hp-b")) return HP43.clear(t);
          let data = Object.fromEntries(new FormData(o));
          HP43.show(t, Vr(data));
        } catch (i) {
          if (!(i instanceof RangeError)) throw i;
          HP43.error(t, i.message);
        }
        t.scrollIntoView?.({ block: "start" });
      }));
  }
})();
