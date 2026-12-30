(() => {
  var ue = ["旬空", "副旬", "截路", "截空", "空亡", "副截"],
    ce = ["左辅", "右弼", "文昌", "文曲", "天魁", "天钺", "禄存", "天马"];
  var _ = (n, e) => n.palaces.find((t) => t.branch === ((e % 12) + 12) % 12),
    m = (n, e, t) => _(n, e).stars.some((a) => a.name === t),
    me = (n, e, t) => t.some((a) => m(n, e, a)),
    Z = (n, e) => n.palaces.find((t) => t.stars.some((a) => a.name === e))?.branch ?? -1,
    U = (n, e) => n.palaces.find((t) => t.name === e)?.branch ?? -1,
    z = (n) => [n, (n + 4) % 12, (n + 8) % 12, (n + 6) % 12],
    Y = (n) => (n + 11) % 12,
    $ = (n) => (n + 1) % 12,
    K = (n) => (n + 6) % 12,
    le = (n, e) => me(n, e, ue),
    H = (n, e, t) => _(n, e).stars.some((a) => a.siHua === t),
    ge = (n, e, t) => _(n, e).stars.find((a) => a.name === t),
    pn = (n, e, t) => {
      let a = ge(n, e, t)?.brightnessRaw;
      return a === "庙" || a === "旺";
    },
    yn = (n, e) => {
      let t = _(n, e).stars.filter((a) => ce.includes(a.name)).length;
      for (let a of ["禄", "权", "科"]) H(n, e, a) && t++;
      return t;
    },
    he = (n, e) => _(n, e).stars.filter((t) => t.type === "major").length,
    V = [
      {
        no: 1,
        name: "日月夹命",
        note: "不坐空亡，遇逢本宫有吉星是也",
        status: "derivable",
        inProject: "loose",
        fn: (n) => {
          let e = n.mingGongBranch;
          return le(n, e) || yn(n, e) === 0
            ? !1
            : (m(n, Y(e), "太阳") && m(n, $(e), "太阴")) || (m(n, Y(e), "太阴") && m(n, $(e), "太阳"));
        },
      },
      {
        no: 2,
        name: "日出扶桑",
        note: "日在卯守命是也，守官禄宫亦然",
        status: "derivable",
        inProject: "none",
        fn: (n) => Z(n, "太阳") === 3 && (n.mingGongBranch === 3 || U(n, "官禄") === 3),
      },
      {
        no: 3,
        name: "月落亥宫",
        note: "月在亥守命是也，又名月朗天门",
        status: "derivable",
        inProject: "none",
        fn: (n) => Z(n, "太阴") === 11 && n.mingGongBranch === 11,
      },
      {
        no: 4,
        name: "月生沧海",
        note: "月在子宫守田宅是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => Z(n, "太阴") === 0 && U(n, "田宅") === 0,
      },
      {
        no: 5,
        name: "辅弼拱主",
        note: "紫微守命，二星来拱是也，夹之亦然",
        status: "derivable",
        inProject: "loose",
        fn: (n) => {
          let e = n.mingGongBranch;
          if (!m(n, e, "紫微")) return !1;
          let t = z(e).some((i) => m(n, i, "左辅")) && z(e).some((i) => m(n, i, "右弼")),
            a = (m(n, Y(e), "左辅") && m(n, $(e), "右弼")) || (m(n, Y(e), "右弼") && m(n, $(e), "左辅")),
            r = m(n, e, "左辅") && m(n, e, "右弼");
          return t || a || r;
        },
      },
      {
        no: 6,
        name: "君臣庆会",
        note: "紫微左右同守命是也，更会相武阴妙上",
        status: "derivable",
        inProject: "loose",
        fn: (n) => {
          let e = n.mingGongBranch;
          return m(n, e, "紫微") && m(n, e, "左辅") && m(n, e, "右弼");
        },
      },
      {
        no: 7,
        name: "财印夹禄",
        note: "禄守命，梁相来夹是也，入财亦然",
        status: "unreachable",
        why: "天梁与天相的相对宫位是恒定的：天梁永远在天相顺时针下一宫（相→梁 宫距恒为 1，2,400 盘实测无一例外）。两星既不能分居命宫两侧，也不能同入命宫三方，「梁相来夹」在安星法上无解。同〈定富局〉财荫夹印。",
        inProject: "none",
      },
      {
        no: 8,
        name: "禄马佩印",
        note: "马前有禄，印星同宫是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          if (!m(n, e, "天马")) return !1;
          let t = (a) => m(n, a, "禄存") || H(n, a, "禄");
          return (t(e) || t($(e))) && m(n, e, "天相");
        },
      },
      {
        no: 9,
        name: "坐贵向贵",
        note: "谓魁钺在命迭相坐拱是也",
        status: "derivable",
        inProject: "loose",
        fn: (n) => {
          let e = n.mingGongBranch,
            t = K(e);
          return (m(n, e, "天魁") && m(n, t, "天钺")) || (m(n, e, "天钺") && m(n, t, "天魁"));
        },
      },
      {
        no: 10,
        name: "马头带剑",
        note: "谓马有刃是也，不是居午格",
        status: "unreachable",
        why: "「马有刃」= 天马与擎羊同宫。天马只居寅申巳亥，且恒在禄存前一宫或与禄存同宫；擎羊恒在禄存后一宫。两者宫位不相交，同宫永不可能（4,800 盘实测 delta 无 0）。注文末句「不是居午格」已自行排除「命在午」的读法——原文否定的读法被项目写成了唯一条件，原文肯定的读法在安星上不存在。此条注文两种读法皆不可行。",
        inProject: "wrong",
      },
      {
        no: 11,
        name: "七杀朝斗",
        note: "见前批注。〈骨髓赋〉：「七杀朝斗，爵禄荣昌」",
        status: "derivable",
        inProject: "none",
        fn: (n) => m(n, n.mingGongBranch, "七杀") && [0, 2, 6, 8].includes(n.mingGongBranch),
      },
      {
        no: 12,
        name: "日月并明",
        note: "见前批注。通行解：太阳在巳、太阴在酉，命坐巳或酉",
        status: "disputed",
        why: "注文只作「见前批注」，而〈骨髓赋〉无「日月并明」四字，各家所定宫位不一（有取巳亥者、有取命丑未日月在巳酉者）。此处取流传最广的一种：太阳巳、太阴酉，命坐巳酉。",
        inProject: "none",
        fn: (n) =>
          Z(n, "太阳") === 5 && Z(n, "太阴") === 9 && (n.mingGongBranch === 5 || n.mingGongBranch === 9),
      },
      {
        no: 13,
        name: "明珠出海",
        note: "见前批注。命未空宫，对宫丑日月同度拱照",
        status: "derivable",
        inProject: "ok",
        fn: (n) => {
          let e = n.mingGongBranch;
          if (e !== 7 || he(n, e) > 0) return !1;
          let t = K(e);
          return m(n, t, "太阳") && m(n, t, "太阴");
        },
      },
      {
        no: 14,
        name: "日月同临",
        note: "见前批注。日月同宫守命",
        status: "derivable",
        inProject: "ok",
        fn: (n) => {
          let e = n.mingGongBranch;
          return m(n, e, "太阳") && m(n, e, "太阴");
        },
      },
      {
        no: 15,
        name: "刑囚夹印",
        note: "天刑廉贞同临身命，主武勇之人",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.shenGongBranch,
            t = n.mingGongBranch,
            a = (r) => m(n, r, "天刑") && m(n, r, "廉贞");
          return a(t) || a(e);
        },
      },
      {
        no: 16,
        name: "科权禄拱",
        note: "见前批注。科权禄三化会命三方",
        status: "derivable",
        inProject: "partial",
        fn: (n) => {
          let e = z(n.mingGongBranch);
          return ["禄", "权", "科"].every((t) => e.some((a) => H(n, a, t)));
        },
      },
      {
        no: 17,
        name: "贪火相逢",
        note: "谓二星守命同居庙旺是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return m(n, e, "贪狼") && m(n, e, "火星") && pn(n, e, "贪狼") && pn(n, e, "火星");
        },
      },
      {
        no: 18,
        name: "武曲守垣",
        note: "武守命卯宫是也，余不是",
        status: "derivable",
        inProject: "none",
        fn: (n) => n.mingGongBranch === 3 && m(n, 3, "武曲"),
      },
      {
        no: 19,
        name: "府相朝垣",
        note: "见前批注。命寅申，府相分居财帛、官禄朝命",
        status: "derivable",
        inProject: "loose",
        fn: (n) => {
          let e = n.mingGongBranch;
          if (e !== 2 && e !== 8) return !1;
          let t = U(n, "财帛"),
            a = U(n, "官禄"),
            r = Z(n, "天府"),
            i = Z(n, "天相");
          return (r === t && i === a) || (r === a && i === t);
        },
      },
      {
        no: 20,
        name: "紫府朝垣",
        note: "见前批注。命坐寅申，紫府同宫",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return (e === 2 || e === 8) && m(n, e, "紫微") && m(n, e, "天府");
        },
      },
      {
        no: 21,
        name: "文星暗拱",
        note: "见前批注。昌曲夹命（暗拱）",
        status: "unreachable",
        why: "文昌与文曲的相对宫位恒为偶数（0/2/4/6/8/10，全十二时辰 1,152 盘实测），两星永不改居相邻两宫，无法从两侧夹命宫。注文出自〈骨髓赋〉「文星暗拱，身命逢之」，赋句原义或指三方拱照，但「夹」的读法在安星上无解。",
        inProject: "ok",
      },
      {
        no: 22,
        name: "权禄生逢",
        note: "二星守命庙旺是也，陷不是",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return !H(n, e, "权") || !H(n, e, "禄")
            ? !1
            : _(n, e)
                .stars.filter((a) => a.siHua === "权" || a.siHua === "禄")
                .every((a) => a.brightnessRaw !== "陷");
        },
      },
      {
        no: 23,
        name: "羊刃入庙",
        note: "辰戌丑未守命遇吉是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return ![1, 4, 7, 10].includes(e) || !m(n, e, "擎羊") ? !1 : yn(n, e) > 0;
        },
      },
      {
        no: 24,
        name: "巨机居卯",
        note: "见前批注。巨门天机同宫卯守命",
        status: "derivable",
        inProject: "none",
        fn: (n) => n.mingGongBranch === 3 && m(n, 3, "巨门") && m(n, 3, "天机"),
      },
      {
        no: 25,
        name: "明禄暗禄",
        note: "见前批注。禄存守命（明），对宫化禄（暗）",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return m(n, e, "禄存") && H(n, K(e), "禄");
        },
      },
      {
        no: 26,
        name: "科明暗禄",
        note: "见前批注（所指赋句不明，通行注家有二解）",
        status: "disputed",
        why: "注文仅「见前批注」，所指不明。此处按与上条对举的读法：命宫坐化科（明），对宫有禄存（暗）。亦有注家解作「化科守命 + 三方有禄」，二者不可通约。",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return H(n, e, "科") && m(n, K(e), "禄存");
        },
      },
      {
        no: 27,
        name: "金舆扶驾",
        note: "紫微守命，前后有日月来夹是也",
        status: "unreachable",
        why: "紫微与太阳的宫位差恒为 9（紫微在 b 则太阳恒在 b+9，即紫微后三宫），2,400 盘实测无一例外。紫微守命时，日月永不可能分居命宫前后两宫，「前后有日月来夹」在安星法上无解。",
        inProject: "none",
      },
    ];
  function wn(n) {
    let e = [];
    for (let t of V)
      t.fn && t.fn(n) && e.push({ no: t.no, name: t.name, note: t.note, status: t.status });
    return e;
  }
  var Ot = V.filter((n) => !!n.fn).length,
    Ut = V.filter((n) => n.status === "unreachable");
  var Cn = (n, e) => n.palaces.find((t) => t.branch === ((e % 12) + 12) % 12),
    B = (n, e, t) => Cn(n, e).stars.some((a) => a.name === t),
    de = (n, e) => n.palaces.find((t) => t.stars.some((a) => a.name === e))?.branch ?? -1,
    Pn = (n, e) => n.palaces.find((t) => t.name === e)?.branch ?? -1,
    Gn = (n) => (n + 11) % 12,
    xn = (n) => (n + 1) % 12,
    fe = (n, e) => Cn(n, e).stars.filter((t) => t.type === "major").length,
    nn = [
      {
        no: 1,
        name: "财荫夹印",
        note: "相守命，武梁来夹是也，田宅宫亦然",
        status: "unreachable",
        inProject: "none",
        why: "注文要求武曲、天梁分居天相两侧。天梁恒在天相后一宫（相→梁 delta 恒 1，2,304 盘实测无一例外），这一半可满足；但武曲与天相的宫距只取偶数（delta ∈ {0,2,4,6,8,10}，实测），武曲永不能在天相相邻宫——「夹」的那一半无解。「田宅宫亦然」只是把命宫换成田宅宫，几何约束不变，同样无解。财＝武曲（财星），荫＝天梁（荫星），印＝天相。",
      },
      {
        no: 2,
        name: "日月夹财",
        note: "武守命，日月来夹是也，财帛宫亦然",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = de(n, "武曲");
          if (e < 0) return !1;
          let t = (i) => B(n, Gn(i), "太阴") && B(n, xn(i), "太阳"),
            a = n.mingGongBranch === e && t(e),
            r = Pn(n, "财帛") === e && t(e);
          return a || r;
        },
        why: "可达，但形态唯一：太阳恒在武曲后一宫（delta 恒 1），注文「日月来夹」在安星上只能是「太阴居前一宫、太阳居后一宫」。「财帛宫亦然」为注文自带的扩展读法，一并实现。",
      },
      {
        no: 3,
        name: "财禄夹马",
        note: "马守命，武禄来夹是也，逢生旺尤妙",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return B(n, e, "天马") ? B(n, Gn(e), "武曲") && B(n, xn(e), "禄存") : !1;
        },
        why: "可达但极稀（12,900 盘 26 例，0.20%），且形态唯一：禄存永不在天马前一宫，「武禄来夹」只能是禄存居后、武曲居前。注文「逢生旺尤妙」为加分项，非成立条件，不并入主判。",
      },
      {
        no: 4,
        name: "荫印拱身",
        note: "身临田宅，梁相拱冲是也，勿坐空亡",
        status: "unreachable",
        inProject: "none",
        why: "天梁恒在天相后一宫（相邻星对）。「拱」位是田宅宫 +4/+8，「冲」位是 +6，三个位置两两相隔至少 2 宫，相邻两星不可能同时落入——「拱」读法（同入三方）、「冲」读法（一拱一冲）、以及宽容读法（同入三方四正）在安星上全部无解。与〈定贵局〉财印夹禄、〈定富局〉财荫夹印同属「梁相夹/拱」家族，全部不可达。",
      },
      {
        no: 5,
        name: "日月照璧",
        note: "日月临田宅宫是也，喜居墓库",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = Pn(n, "田宅");
          return e < 0 ? !1 : B(n, e, "太阳") && B(n, e, "太阴");
        },
        why: "日月同宫只出现在丑、未两宫，恰为「墓库」，注文「喜居墓库」一句与安星恒等式完全自洽，无需另判。",
      },
      {
        no: 6,
        name: "金灿光辉",
        note: "太阳单守，命在午宫是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => n.mingGongBranch === 6 && B(n, 6, "太阳") && fe(n, 6) === 1,
      },
    ];
  function Sn(n) {
    let e = [];
    for (let t of nn)
      t.fn && t.fn(n) && e.push({ no: t.no, name: t.name, note: t.note, status: t.status });
    return e;
  }
  var Kt = nn.filter((n) => !!n.fn).length,
    Jt = nn.filter((n) => n.status === "unreachable");
  var be = ["旬空", "副旬", "截路", "截空", "空亡", "副截"],
    vn = ["地空", "地劫"],
    pe = ["擎羊", "陀罗", "火星", "铃星"],
    tn = (n, e) => n.palaces.find((t) => t.branch === ((e % 12) + 12) % 12),
    w = (n, e, t) => tn(n, e).stars.some((a) => a.name === t),
    Hn = (n, e, t) => t.some((a) => w(n, e, a)),
    Bn = (n, e, t) => tn(n, e).stars.some((a) => a.siHua === t),
    Zn = (n, e) => n.palaces.find((t) => t.stars.some((a) => a.name === e))?.branch ?? -1,
    ye = (n) => [n, (n + 4) % 12, (n + 8) % 12, (n + 6) % 12],
    en = (n, e) => Hn(n, e, be),
    we = (n, e, t) => tn(n, e).stars.find((a) => a.name === t),
    E = (n, e, t) => we(n, e, t)?.brightnessRaw === "陷",
    an = [
      {
        no: 1,
        name: "生不逢时",
        note: "命坐空亡逢廉贞是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return en(n, e) && w(n, e, "廉贞");
        },
      },
      {
        no: 2,
        name: "禄逢两杀",
        note: "禄坐空亡又逢空劫杀星是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return (w(n, e, "禄存") || Bn(n, e, "禄")) && en(n, e) && vn.every((a) => w(n, e, a));
        },
        why: "「两杀」按空劫双至读（注文「空劫杀星」并列）。空劫同宫是时辰的结构性条件，只在子午时出现，故此格天然稀有（17,280 盘 27 例，0.156%）。",
      },
      {
        no: 3,
        name: "马落空亡",
        note: "马既落亡，虽禄冲会无用，主奔波",
        status: "disputed",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return w(n, e, "天马") && en(n, e);
        },
        why: "注文未限定守命。任意宫读法在宽空亡口径下 49.17%（仅旬空 32.99%），且因旬空宫与天马宫同由年支定，触发按年支组恒定——三分之一的人按生年即注定，失去格的判别力。取守命读法（4.10%），保留稀疏性并注明取舍。",
      },
      {
        no: 4,
        name: "日月藏辉",
        note: "日月反背又逢巨暗是也",
        status: "disputed",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch,
            t = Zn(n, "太阳"),
            a = Zn(n, "太阴");
          return t < 0 || a < 0 || !(E(n, t, "太阳") || E(n, a, "太阴"))
            ? !1
            : ye(e).some((i) => w(n, i, "巨门") && E(n, i, "巨门"));
        },
        why: "「反背」严读为日月皆陷，再合巨门落陷共三条件——17,280 盘 0 次。三陷互斥是安星几何的结果：太阳与巨门同属紫微系（宫距恒定），太阳陷宫与巨门陷宫不可能同时出现。取宽读：日月任一陷（反背）+命三方逢陷巨门。历代注家对「反背」本无定解，故标 disputed。",
      },
      {
        no: 5,
        name: "财与囚仇",
        note: "武贞同守身命是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch,
            t = n.shenGongBranch;
          return (w(n, e, "武曲") && w(n, t, "廉贞")) || (w(n, e, "廉贞") && w(n, t, "武曲"));
        },
        why: "武曲与廉贞宫距恒为 4（2,304 盘实测，武廉永不同宫），注文「同守身命」只能取分守读法：一守命、一守身。身宫与命宫之差恒为偶数（身 = 命 + 2×时支序），与武廉恒距 4 相容，实测可达（17,280 盘 457 例，2.65%）。",
      },
      {
        no: 6,
        name: "一生孤贫",
        note: "谓破守命星陷地是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return w(n, e, "破军") && E(n, e, "破军");
        },
      },
      {
        no: 7,
        name: "君子在野",
        note: "谓四杀守身命而言临陷地是也",
        status: "disputed",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch,
            t = pe.filter((a) => w(n, e, a));
          return t.length < 2 ? !1 : t.some((a) => E(n, e, a));
        },
        why: "「四杀守身命」严读为四星全落身命两宫——羊陀恒隔二宫可以分居身命（身命恰隔二宫时），但火铃再同落此两宫在 17,280 盘上 0 次。非结构性无解（无纯安星证明），故不标 unreachable，取宽读：命宫 ≥2 颗四杀且其一落陷。「身命并判」的更宽读法未并入，触发率会更高。",
      },
      {
        no: 8,
        name: "两重华盖",
        note: "谓禄存化禄坐命遇空劫是也",
        status: "derivable",
        inProject: "none",
        fn: (n) => {
          let e = n.mingGongBranch;
          return w(n, e, "禄存") && Bn(n, e, "禄") && Hn(n, e, vn);
        },
        why: "「两重」按双禄同坐命读：禄存坐命且命宫有化禄（年干使某星化禄恰好落在禄存宫，17,280 盘 104 例，0.60%），再遇地空地劫，得 11 例（0.064%）。历代注家有取单禄宽读者（1.9%），从严。",
      },
    ];
  function jn(n) {
    let e = [];
    for (let t of an)
      t.fn && t.fn(n) && e.push({ no: t.no, name: t.name, note: t.note, status: t.status });
    return e;
  }
  var Wt = an.filter((n) => !!n.fn).length,
    Qt = an.filter((n) => n.status === "unreachable");
  var Pe = ["擎羊", "陀罗", "火星", "铃星", "地空", "地劫"],
    P = ["擎羊", "陀罗", "火星", "铃星"],
    j = ["地空", "地劫"];
  function X(n) {
    return n.stars.filter((e) => e.type === "major").map((e) => e.name);
  }
  function sn(n, e) {
    return n.stars.find((t) => t.name === e);
  }
  function l(n, e) {
    return n.stars.some((t) => t.name === e);
  }
  function d(n, e) {
    return n.palaces.find((t) => t.stars.some((a) => a.name === e));
  }
  function rn(n, e) {
    return n.palaces.find((t) => t.branch === ((e % 12) + 12) % 12);
  }
  function An(n, e = P) {
    return n.stars.filter((t) => e.includes(t.name)).length;
  }
  function p(n, e = Pe) {
    return n.stars.some((t) => e.includes(t.name));
  }
  function C(n) {
    let e = n.mingGongBranch,
      t = [e, (e + 4) % 12, (e + 8) % 12, (e + 6) % 12];
    return n.palaces.filter((a) => t.includes(a.branch));
  }
  function R(n, e) {
    let t = n.mingGongBranch;
    return [t, (t + 4) % 12, (t + 8) % 12, (t + 6) % 12].includes(e);
  }
  function Ge(n, e) {
    return rn(n, (e + 6) % 12);
  }
  function A(n, e) {
    return { prev: rn(n, (e + 11) % 12), next: rn(n, (e + 1) % 12) };
  }
  function g(n) {
    return new Set(C(n).flatMap((e) => e.stars.map((t) => t.name)));
  }
  function M(n, e = P) {
    return C(n).reduce((t, a) => t + An(a, e), 0);
  }
  function q(n, e) {
    return sn(n, e)?.brightness === "bright";
  }
  function on(n, e) {
    return sn(n, e)?.brightness === "dim";
  }
  function b(n, e) {
    return sn(n, e)?.siHua;
  }
  function _n(n, e) {
    return n.stars.some((t) => t.siHua === e);
  }
  function J(n, e) {
    return C(n).some((t) => _n(t, e));
  }
  var L = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
  function xe(n, e, t) {
    if (!l(e, "紫微")) return;
    let a = g(n),
      r = a.has("左辅"),
      i = a.has("右弼");
    if (!r || !i) return;
    let o = ["紫微入命", "左辅右弼同会三方四正"],
      s = [],
      u = [];
    ((a.has("文昌") || a.has("文曲")) && s.push("再会文昌或文曲"),
      (a.has("天魁") || a.has("天钺")) && s.push("魁钺贵人加照"),
      b(e, "紫微") === "权" && s.push("紫微化权"),
      M(n, j) >= 2 && u.push("地空地劫双夹会照（紫微忌空劫）"),
      t.push({
        name: "君臣庆会",
        level: u.length ? "good" : "excellent",
        description:
          "紫微入命，左辅右弼同会，帝王得贤臣辅佐，主大富大贵、统御之命。一生贵人不绝，宜走政商高位、跨界领袖之途。",
        palaces: ["命宫"],
        conditions: { required: o, bonus: s, breaking: u },
        source: "《紫微斗数全书·君臣庆会格》",
      }));
  }
  function Ce(n, e, t) {
    let a = d(n, "紫微"),
      r = d(n, "天府");
    if (!a || !r || a.branch !== r.branch) return;
    let i = a.branch === n.mingGongBranch,
      o = i ? ["紫微天府同入命宫"] : ["紫微天府同宫（不在命宫，会照减力）"],
      s = [],
      u = [],
      c = g(n);
    (c.has("左辅") && c.has("右弼") && s.push("左辅右弼同会"),
      (c.has("文昌") || c.has("文曲")) && s.push("再会昌曲"),
      p(a, j) && u.push("紫府宫坐空劫（破紫府之贵气）"),
      An(a, P) >= 2 && u.push("紫府宫见双煞同坐"),
      t.push({
        name: "紫府同宫",
        level: i && !u.length ? "excellent" : "good",
        description: i
          ? "紫微天府同入命宫，帝相并临，尊贵之命。主品行端正、衣食无忧、有领导才能，宜担任要职。需要左右辅弼来配合方为完整大格。"
          : "紫微天府同宫但未坐命，主一生有贵人贵气依托，但本身不一定大富贵，需看会照吉煞而定。",
        palaces: [a.name],
        conditions: { required: o, bonus: s, breaking: u },
        source: "《紫微斗数全书·紫府同宫格》",
      }));
  }
  function Se(n, e, t) {
    let a = d(n, "天府"),
      r = d(n, "天相");
    if (
      !a ||
      !r ||
      !R(n, a.branch) ||
      !R(n, r.branch) ||
      (a.branch === n.mingGongBranch && r.branch === n.mingGongBranch) ||
      a.branch === r.branch
    )
      return;
    let i = ["天府坐命三方", "天相坐命三方", "两星不同宫"],
      o = [],
      s = [];
    ((l(e, "禄存") || _n(e, "禄")) && o.push("命宫见禄"),
      g(n).has("左辅") && o.push("再会左辅"),
      p(e, P) && s.push("命宫坐煞星"),
      M(n, P) >= 3 && s.push("三方四正煞星过多"),
      t.push({
        name: "府相朝垣",
        level: s.length ? "good" : "excellent",
        description:
          '天府天相分守命宫三方四正，文武并济、权印双辉，主一生衣食丰足、地位崇高。古书云"府相朝垣千钟食禄"，常见于政界、企业管理者。',
        palaces: [a.name, r.name],
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书·府相朝垣格》",
      }));
  }
  function ve(n, e, t) {
    let a = g(n);
    if (!a.has("太阳") || !a.has("天梁") || !a.has("文昌") || !a.has("禄存")) return;
    let r = d(n, "太阳"),
      i = d(n, "天梁"),
      o = ["太阳会命宫三方", "天梁会命宫三方", "文昌会命宫三方", "禄存会命宫三方"],
      s = [],
      u = [];
    (q(r, "太阳") && s.push("太阳庙旺"),
      q(i, "天梁") && s.push("天梁庙旺"),
      J(n, "科") && s.push("再会化科"),
      on(r, "太阳") && u.push("太阳落陷（阳梁失辉）"),
      M(n, P) >= 2 && u.push("三方煞重"),
      t.push({
        name: "阳梁昌禄",
        level: u.length ? "good" : "excellent",
        description:
          '太阳、天梁、文昌、禄存四星齐会命宫三方，号称"科举之星"，主清贵显达、考运极佳，宜走学术、文教、研究、专业认证之路，一生功名易就。',
        palaces: [r.name, i.name],
        conditions: { required: o, bonus: s, breaking: u },
        source: "《紫微斗数全书·阳梁昌禄格》",
      }));
  }
  function Be(n, e, t) {
    let a = d(n, "贪狼");
    if (!a) return;
    let r = d(n, "火星"),
      i = d(n, "铃星");
    for (let [o, s] of [
      ["火星", r],
      ["铃星", i],
    ]) {
      if (
        !s ||
        !(
          a.branch === s.branch ||
          (a.branch + 4) % 12 === s.branch ||
          (a.branch + 8) % 12 === s.branch ||
          (a.branch + 6) % 12 === s.branch
        ) ||
        !R(n, a.branch)
      )
        continue;
      let c = [`贪狼${a.branch === s.branch ? "同宫" : "会照"}${o}`, "贪狼会照命宫三方"],
        h = [],
        f = [];
      (q(a, "贪狼") && h.push("贪狼庙旺"),
        (b(a, "贪狼") === "禄" || b(a, "贪狼") === "权") && h.push("贪狼化禄/化权"),
        p(a, ["擎羊", "陀罗"]) && f.push("贪狼宫又见羊陀（破横发之力）"),
        p(a, j) && f.push("贪狼遇空劫（财来财去）"),
        t.push({
          name: o === "火星" ? "火贪格" : "铃贪格",
          level: f.length ? "good" : "excellent",
          description: `贪狼遇${o}${a.branch === s.branch ? "同宫" : "三方会照"}，主突发横财、突如其来的机遇。古书云“贪狼遇火铃，必发横财”，但来得快去得也快，宜见好就收。${f.length ? "本盘破格条件已触发，发力打折。" : ""}`,
          palaces: [a.name, s.name],
          conditions: { required: c, bonus: h, breaking: f },
          source: "《紫微斗数骨髓赋》",
        }));
    }
  }
  function Ze(n, e, t) {
    let a = d(n, "武曲"),
      r = d(n, "贪狼");
    if (
      !a ||
      !r ||
      !(a.branch === r.branch || (a.branch + 6) % 12 === r.branch) ||
      (!R(n, a.branch) && !R(n, r.branch))
    )
      return;
    let o = [a.branch === r.branch ? "武曲贪狼同宫（丑/未）" : "武曲贪狼对宫拱照", "会照命宫三方"],
      s = [],
      u = [];
    ((g(n).has("火星") || g(n).has("铃星")) && s.push("再遇火星/铃星（火贪/铃贪叠加）"),
      b(a, "武曲") === "禄" && s.push("武曲化禄"),
      p(a, ["擎羊", "陀罗"]) && u.push("武贪宫见羊陀"),
      p(a, j) && u.push("武贪宫遇空劫"),
      t.push({
        name: "武贪格",
        level: u.length ? "good" : "excellent",
        description:
          '武曲贪狼会命，财星与桃花欲望星交辉，古书云"武贪不发少年人"——三十岁后方能厚积薄发。主中年以后大富大贵，财源由人脉、应酬、欲望管理而来，适合金融、投机、销售、娱乐业。',
        palaces: [a.name, r.name],
        conditions: { required: o, bonus: s, breaking: u },
        source: "《紫微斗数骨髓赋》",
      }));
  }
  function He(n, e, t) {
    let a = g(n),
      r = ["七杀", "破军", "贪狼"].filter((u) => a.has(u));
    if (r.length < 3) return;
    let i = ["七杀、破军、贪狼三星齐入命宫三方四正"],
      o = [],
      s = [];
    ((J(n, "禄") || J(n, "权")) && o.push("三方有化禄或化权（动得有力）"),
      a.has("左辅") && a.has("右弼") && o.push("辅弼同会（变动中得贵人）"),
      M(n, P) >= 3 && s.push("煞星过重（动而无成）"),
      p(e, j) && s.push("命坐空劫（动得辛苦）"),
      t.push({
        name: "杀破狼",
        level: s.length ? "caution" : "good",
        description:
          "七杀、破军、贪狼三星会命，开创闯荡之命格。一生变动多、不甘平凡，宜创业、军警、业务、销售。中年后才能稳定守成，年轻时易因冲动失利。",
        palaces: C(n)
          .filter((u) => r.includes(X(u)[0]))
          .map((u) => u.name),
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书·杀破狼》",
      }));
  }
  function je(n, e, t) {
    let a = g(n),
      r = ["天机", "太阴", "天同", "天梁"].filter((u) => a.has(u));
    if (r.length < 4) return;
    let i = ["天机、太阴、天同、天梁四星齐入命宫三方四正"],
      o = [],
      s = [];
    ((a.has("文昌") || a.has("文曲")) && o.push("再会昌曲"),
      J(n, "科") && o.push("再会化科"),
      M(n, P) >= 3 && s.push("煞星过多（机月同梁忌煞）"),
      p(e, P) && s.push("命宫坐煞"),
      t.push({
        name: "机月同梁",
        level: s.length ? "good" : "excellent",
        description:
          "天机太阴天同天梁四星齐入命迁财官，文质彬彬、聪慧善谋。最适合公职、学术、文艺、医疗、服务等需稳定累积的行业，不宜大冒险大投机。",
        palaces: C(n)
          .filter((u) => r.some((c) => X(u).includes(c)))
          .map((u) => u.name),
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书·机月同梁格》",
      }));
  }
  function Ae(n, e) {
    let t = d(n, "廉贞"),
      a = d(n, "天相");
    if (!t || !a || t.branch !== a.branch) return;
    let r = t.branch === n.mingGongBranch,
      i = ["廉贞天相同宫"],
      o = [],
      s = [];
    ((l(t, "禄存") || b(t, "廉贞") === "禄") && o.push("见禄存或廉贞化禄"),
      g(n).has("左辅") && o.push("左辅会照"),
      p(t, ["擎羊"]) && s.push("廉相宫坐擎羊（廉杀羊倾向）"),
      b(t, "廉贞") === "忌" && s.push("廉贞化忌"),
      e.push({
        name: "廉贞天相格",
        level: s.length ? "caution" : r ? "good" : "neutral",
        description:
          "廉贞天相同宫，印绶格局，主秉公处事、清廉之名，宜任公职、行政管理、法务、企划。怕见擎羊化忌，则反主官非。",
        palaces: [t.name],
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书》",
      }));
  }
  function _e(n, e) {
    let t = d(n, "武曲"),
      a = d(n, "七杀");
    if (!t || !a || t.branch !== a.branch) return;
    let r = t.branch === n.mingGongBranch,
      i = ["武曲七杀同宫"],
      o = [],
      s = [];
    (b(t, "武曲") === "权" && o.push("武曲化权"),
      b(t, "武曲") === "禄" && o.push("武曲化禄"),
      b(t, "武曲") === "忌" && s.push("武曲化忌（武曲化忌为财劫之兆）"),
      p(t, ["擎羊", "陀罗", "火星", "铃星"]) && s.push("武杀宫煞星过多"),
      e.push({
        name: "武曲七杀",
        level: s.length ? "caution" : r ? "excellent" : "good",
        description:
          "武曲七杀同宫，将星配财星，主果决刚毅、理财能力强，适合金融、军警、创业。但忌见化忌煞星，否则凶险。一生奋斗、积财但操心。",
        palaces: [t.name],
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书》",
      }));
  }
  function Me(n, e) {
    let t = d(n, "天同"),
      a = d(n, "天梁");
    if (!t || !a || t.branch !== a.branch) return;
    let r = ["天同天梁同宫"],
      i = [],
      o = [];
    (g(n).has("文昌") && i.push("文昌会照"),
      b(t, "天同") === "禄" && i.push("天同化禄"),
      p(t, P) && o.push("煞星同坐"),
      e.push({
        name: "天同天梁格",
        level: o.length ? "neutral" : "good",
        description:
          "天同天梁同宫，福星与荫星共会，主宽厚和善、乐于助人，宜医疗、教育、宗教、社会公益。但偏温和保守，难成大富大贵之局。",
        palaces: [t.name],
        conditions: { required: r, bonus: i, breaking: o },
        source: "《紫微斗数全书》",
      }));
  }
  function Ie(n, e) {
    let t = d(n, "太阳"),
      a = d(n, "太阴");
    if (!t || !a || t.branch !== a.branch || (t.branch !== 1 && t.branch !== 7)) return;
    let r = t.branch === n.mingGongBranch,
      i = [`太阳太阴同入${L[t.branch]}宫`],
      o = [],
      s = [];
    (t.branch === 7 && o.push("未宫日月同辉（古书云未宫日月双美）"),
      g(n).has("文昌") && g(n).has("文曲") && o.push("昌曲会照"),
      p(t, P) && s.push("日月宫煞星同坐"),
      e.push({
        name: "日月同宫",
        level: s.length ? "good" : r ? "excellent" : "good",
        description: `太阳太阴于${L[t.branch]}宫同宫，阴阳平衡，文武兼备。主异性缘佳、事业顺遂、名声远播。${t.branch === 7 ? "未宫日月双美尤佳。" : "丑宫日月同宫力量较平。"}`,
        palaces: [t.name],
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书》",
      }));
  }
  function Te(n, e) {
    let { prev: t, next: a } = A(n, n.mingGongBranch);
    if (!t || !a) return;
    let r = l(t, "太阳"),
      i = l(t, "太阴"),
      o = l(a, "太阳"),
      s = l(a, "太阴");
    if (!((r && s) || (i && o))) return;
    let c = r ? t : a,
      h = i ? t : a,
      f = ["太阳太阴分居命宫前后两宫"],
      y = [],
      G = [];
    (q(c, "太阳") && y.push("太阳庙旺"),
      q(h, "太阴") && y.push("太阴庙旺"),
      (on(c, "太阳") || on(h, "太阴")) && G.push("日月落陷（夹命无光）"),
      e.push({
        name: "日月夹命",
        level: G.length ? "good" : "excellent",
        description:
          "太阳太阴分居命宫两侧夹照，光明磊落，一生贵人相助，事业蓬勃。男主官贵，女主旺夫兴家。日月须不落陷方为真夹。",
        palaces: [c.name, h.name],
        conditions: { required: f, bonus: y, breaking: G },
        source: "《紫微斗数全书·日月夹命》",
      }));
  }
  function De(n, e) {
    let t = d(n, "巨门"),
      a = d(n, "太阳");
    if (!t || !a || t.branch !== a.branch || (t.branch !== 2 && t.branch !== 8)) return;
    let r = t.branch === n.mingGongBranch,
      i = [`巨门太阳同入${L[t.branch]}宫`],
      o = [],
      s = [];
    (t.branch === 2 && o.push("寅宫太阳庙旺，巨门得日光化解是非"),
      (b(t, "巨门") === "禄" || b(t, "巨门") === "权") && o.push("巨门化禄/化权（口才生财）"),
      b(t, "巨门") === "忌" && s.push("巨门化忌（口舌官非）"),
      t.branch === 8 && s.push("申宫太阳偏西，巨门暗曜更显"),
      e.push({
        name: "巨日同宫",
        level: s.length ? "caution" : r && t.branch === 2 ? "excellent" : "good",
        description: `巨门太阳同${L[t.branch]}宫，太阳化解巨门暗曜，主以口才、传媒、外语、专业立业。寅宫为佳，申宫力减。怕巨门化忌则官非。`,
        palaces: [t.name],
        conditions: { required: i, bonus: o, breaking: s },
        source: "《紫微斗数全书·巨日同宫》",
      }));
  }
  function Ne(n, e, t) {
    if (!l(e, "巨门") || (e.branch !== 0 && e.branch !== 6)) return;
    let a = [`巨门入命于${L[e.branch]}宫`],
      r = [],
      i = [];
    ((b(e, "巨门") === "禄" || b(e, "巨门") === "权") && r.push("巨门化禄/化权"),
      g(n).has("文昌") && r.push("文昌会照（石中隐玉得明）"),
      b(e, "巨门") === "忌" && i.push("巨门化忌（玉藏深泥）"),
      p(e, P) && i.push("命坐煞星"),
      t.push({
        name: "石中隐玉",
        level: i.length ? "caution" : "excellent",
        description:
          '巨门坐命子午，外表平凡而内蕴才学。早年默默无闻、中年方显贵气，宜走专业、研究、口才、传媒。需有禄权或文昌相助方能"凿石见玉"。',
        palaces: ["命宫"],
        conditions: { required: a, bonus: r, breaking: i },
        source: "《紫微斗数骨髓赋·石中隐玉》",
      }));
  }
  function $e(n, e, t) {
    if (e.branch !== 7 || X(e).length > 0) return;
    let a = Ge(n, e.branch);
    if (!a || !l(a, "太阳") || !l(a, "太阴")) return;
    let r = ["命宫在未为空宫", "对宫丑宫为太阳太阴同度"],
      i = [],
      o = [];
    ((g(n).has("文昌") || g(n).has("文曲")) && i.push("再会昌曲"),
      (g(n).has("左辅") || g(n).has("右弼")) && i.push("辅弼相助"),
      M(n, P) >= 2 && o.push("煞星会照（珠光黯淡）"),
      t.push({
        name: "明珠出海",
        level: o.length ? "good" : "excellent",
        description:
          '命未空宫，对宫丑宫日月同辉拱照，号"明珠出海"。主出生平凡、后天努力出头，宜远赴他乡、学术研究或大公司高位，主大富大贵。',
        palaces: ["命宫", a.name],
        conditions: { required: r, bonus: i, breaking: o },
        source: "《紫微斗数全集·明珠出海》",
      }));
  }
  function Ee(n, e, t) {
    if (!l(e, "紫微") || l(e, "天府")) return;
    let peers = X(e).filter((star) => star !== "紫微"),
      sitting = peers.length ? "紫微与" + peers.join("、") + "同坐命宫" : "紫微独坐命宫",
      a = [sitting],
      r = [],
      i = [],
      o = g(n);
    (o.has("左辅") && o.has("右弼") && r.push("左辅右弼同会"),
      o.has("文昌") && o.has("文曲") && r.push("文昌文曲同会"),
      !o.has("左辅") && !o.has("右弼") && i.push("无辅弼（孤君无臣）"),
      p(e, j) && i.push("紫微遇空劫（古书最忌）"),
      t.push({
        name: "紫微入命",
        level: i.length ? "caution" : r.length ? "excellent" : "good",
        description:
          sitting +
          '，帝王之星，自尊心强、有领导魅力。但紫微最忌"在野孤君"——若无左右辅弼相会，反成孤高自傲、易招毁谤。',
        palaces: ["命宫"],
        conditions: { required: a, bonus: r, breaking: i },
        source: "《紫微斗数全书》",
      }));
  }
  function Re(n, e) {
    let { prev: t, next: a } = A(n, n.mingGongBranch);
    if (!t || !a) return;
    let r = l(t, "左辅"),
      i = l(t, "右弼"),
      o = l(a, "左辅"),
      s = l(a, "右弼");
    if (!((r && s) || (i && o))) return;
    let u = ["左辅右弼分居命宫前后两宫"],
      c = [],
      h = [];
    ((g(n).has("天魁") || g(n).has("天钺")) && c.push("再会魁钺"),
      e.push({
        name: "辅弼夹命",
        level: "excellent",
        description:
          '左辅右弼夹命，传统论述认为此格象征贵人相助与福厚特质。适合走仕途、大企业管理等能发挥组织才能的方向。古书云"左辅右弼，终身福厚"——强调此格在组织协调中的优势。',
        palaces: ["命宫", t.name, a.name],
        conditions: { required: u, bonus: c, breaking: h },
        source: "《紫微斗数全书·辅弼夹命》",
      }));
  }
  function qe(n, e) {
    let { prev: t, next: a } = A(n, n.mingGongBranch);
    if (!t || !a) return;
    let r = l(t, "文昌"),
      i = l(t, "文曲"),
      o = l(a, "文昌"),
      s = l(a, "文曲");
    ((r && s) || (i && o)) &&
      e.push({
        name: "昌曲夹命",
        level: "excellent",
        description:
          '文昌文曲夹命宫，主聪明俊秀、文采斐然，宜走文教、学术、艺术、写作。古书云"昌曲夹命主科甲"，最利考运。',
        palaces: ["命宫", t.name, a.name],
        conditions: { required: ["文昌文曲分居命宫前后两宫"] },
        source: "《紫微斗数全书》",
      });
  }
  function Le(n, e) {
    let { prev: t, next: a } = A(n, n.mingGongBranch);
    if (!t || !a) return;
    let r = l(t, "天魁") && l(a, "天钺"),
      i = l(t, "天钺") && l(a, "天魁");
    (!r && !i) ||
      e.push({
        name: "魁钺夹命",
        level: "good",
        description:
          "天魁天钺夹命，男称天乙、女称玉堂，一生贵人提携。考试、求职、关键时刻常有意外贵人相助。",
        palaces: ["命宫", t.name, a.name],
        conditions: { required: ["天魁天钺分居命宫前后两宫"] },
        source: "《紫微斗数全书》",
      });
  }
  function Fe(n, e, t) {
    let a = C(n),
      r = !1,
      i = !1;
    for (let o of a) (o.stars.some((s) => s.siHua === "禄") && (r = !0), l(o, "禄存") && (i = !0));
    !r ||
      !i ||
      t.push({
        name: "双禄朝垣",
        level: "excellent",
        description:
          '化禄、禄存同会命宫三方四正，财源涌动、衣食丰足。古书云"双禄朝垣，富比陶朱"，主一生不愁财，多有正财横财兼得。',
        palaces: a.map((o) => o.name),
        conditions: {
          required: ["化禄会照三方四正", "禄存会照三方四正"],
          breaking: p(e, j) ? ["命坐空劫（双禄遇空，财来财去）"] : void 0,
        },
        source: "《紫微斗数全书·双禄朝垣》",
      });
  }
  function ke(n, e) {
    let t = C(n),
      a = !1,
      r = !1,
      i = !1;
    for (let o of t)
      for (let s of o.stars)
        (s.siHua === "禄" && (a = !0), s.siHua === "权" && (r = !0), s.siHua === "科" && (i = !0));
    a &&
      r &&
      i &&
      e.push({
        name: "三奇加会",
        level: "excellent",
        description:
          '化禄、化权、化科三吉化齐会命宫三方四正，号称"三奇加会"。主一生功名、财富、贵人三全，是紫微斗数最高吉格之一。',
        palaces: t.map((o) => o.name),
        conditions: { required: ["化禄、化权、化科三吉化齐会命宫三方四正"] },
        source: "《紫微斗数全书·三奇加会》",
      });
  }
  function Oe(n, e, t) {
    let a = e.stars.find((r) => r.siHua === "禄" && r.type === "major");
    a &&
      t.push({
        name: `${a.name}化禄入命`,
        level: "good",
        description: `${a.name}化禄坐命，主生财顺利、人缘佳、机缘多。${a.name === "武曲" ? "武曲化禄属正财，宜实业、金融。" : a.name === "太阴" ? "太阴化禄属阴财、不动产。" : a.name === "贪狼" ? "贪狼化禄属人脉财、桃花财。" : ""}`,
        palaces: ["命宫"],
        conditions: { required: [`${a.name}化禄坐命宫`] },
        source: "《紫微斗数全书》",
      });
  }
  function Ue(n, e) {
    let t = (n.mingGongBranch + 6) % 12;
    for (let a of n.palaces) {
      if (a.branch !== n.mingGongBranch && a.branch !== t) continue;
      let r = a.stars.find((o) => o.siHua === "忌" && o.type === "major");
      if (!r) continue;
      let i = a.branch === n.mingGongBranch;
      e.push({
        name: `${r.name}化忌入${i ? "命" : "迁"}`,
        level: "caution",
        description: i
          ? `${r.name}化忌坐命宫，需留意自身固执、心理障碍或健康隐患，凡事退一步思考。化忌不一定坏，代表此星能量需要特别关注。`
          : `${r.name}化忌坐迁移宫，外出、远行、人际关系易有波折，宜守不宜动。`,
        palaces: [a.name],
        conditions: { required: [`${r.name}化忌坐${i ? "命" : "迁"}宫`] },
        source: "《紫微斗数全书》",
      });
    }
  }
  function Ye(n, e) {
    for (let t of n.palaces) {
      if (!t.stars.find((u) => u.siHua === "忌") || t.branch !== n.mingGongBranch) continue;
      let { prev: r, next: i } = A(n, t.branch);
      if (!r || !i) continue;
      let o = l(r, "擎羊") && l(i, "陀罗"),
        s = l(r, "陀罗") && l(i, "擎羊");
      if (!(!o && !s)) {
        e.push({
          name: "羊陀夹忌",
          level: "caution",
          description:
            '化忌坐命，左右擎羊陀罗夹命，古书云"羊陀夹忌为败局"，主一生劳碌奔波、坎坷不顺、身心俱疲。需以德行修养与积极做事化解，凡事谨慎为上。',
          palaces: ["命宫", r.name, i.name],
          conditions: { required: ["化忌坐命", "擎羊陀罗分居命宫前后两宫"] },
          source: "《紫微斗数骨髓赋·羊陀夹忌》",
        });
        return;
      }
    }
  }
  function Ke(n, e) {
    let { prev: t, next: a } = A(n, n.mingGongBranch);
    if (!t || !a) return;
    let r = l(t, "火星") && l(a, "铃星"),
      i = l(t, "铃星") && l(a, "火星");
    (!r && !i) ||
      e.push({
        name: "火铃夹命",
        level: "caution",
        description:
          "火星铃星分居命宫前后两宫夹命，主性急、易冲动、突发意外或纠纷。需培养耐性、避免冲动决策。",
        palaces: ["命宫", t.name, a.name],
        conditions: { required: ["火星铃星分居命宫前后两宫"] },
        source: "《紫微斗数全书》",
      });
  }
  function Je(n, e) {
    let { prev: t, next: a } = A(n, n.mingGongBranch);
    if (!t || !a) return;
    let r = l(t, "地空") && l(a, "地劫"),
      i = l(t, "地劫") && l(a, "地空");
    (!r && !i) ||
      e.push({
        name: "空劫夹命",
        level: "caution",
        description:
          '地空地劫夹命，主财来财去、思想脱俗、易遁入宗教哲学。古书云"空劫夹命，财不聚"。宜技艺、宗教、研究等不重物质之业。',
        palaces: ["命宫", t.name, a.name],
        conditions: { required: ["地空地劫分居命宫前后两宫"] },
        source: "《紫微斗数全书》",
      });
  }
  function Xe(n, e) {
    let t = g(n);
    t.has("廉贞") &&
      t.has("七杀") &&
      t.has("擎羊") &&
      e.push({
        name: "廉杀羊",
        level: "caution",
        description:
          "廉贞、七杀、擎羊三星会照命宫三方，传统论述中标记为需要特别关注的组合。此格在大限流年触发时提醒保持谨慎态度：驾驶安全、人际和平、医疗决策需理性——强调主动管理而非消极宿命。",
        palaces: ["命宫"],
        conditions: { required: ["廉贞、七杀、擎羊三星会照三方四正"] },
        source: "《紫微斗数全书·廉杀羊》",
      });
  }
  function We(n, e) {
    let t = g(n);
    t.has("巨门") &&
      t.has("火星") &&
      t.has("擎羊") &&
      e.push({
        name: "巨火羊",
        level: "caution",
        description:
          '巨门、火星、擎羊三星会照，传统古籍记载此格为需要警惕之组合（古文"终身缢死"为宿命论表述，今已不适用）。现代理解为：此组合象征直言易触发冲突、情绪激烈时需要自我觉察。修养方向是：练习温和表达、主动化解对立、培养情绪管理。',
        palaces: ["命宫"],
        conditions: { required: ["巨门、火星、擎羊三星会照三方四正"] },
        source: "《紫微斗数骨髓赋·巨火羊》",
      });
  }
  function Qe(n, e) {
    let t = g(n);
    t.has("铃星") &&
      t.has("文昌") &&
      t.has("陀罗") &&
      t.has("武曲") &&
      e.push({
        name: "铃昌陀武",
        level: "caution",
        description:
          '铃星、文昌、陀罗、武曲四星齐会，传统古籍记载此为需要特别关注之组合（古文"限至投河"为宿命论表述，非现代理解）。现代建议为：此组合在大限流年触发时，提醒理性处理重大决策、关注情绪波动、维持生活的稳定性——强调主动管理而非消极等待。',
        palaces: ["命宫"],
        conditions: { required: ["铃星、文昌、陀罗、武曲四星会照三方四正"] },
        source: "《紫微斗数骨髓赋·铃昌陀武》",
      });
  }
  function ze(n, e, t) {
    if (e.branch !== 6 || !l(e, "擎羊")) return;
    let a = ["擎羊于午宫坐命"],
      r = [],
      i = [];
    ((g(n).has("七杀") || g(n).has("破军")) && r.push("再会七杀或破军（武职大贵）"),
      (g(n).has("天魁") || g(n).has("天钺")) && r.push("魁钺加照"),
      t.push({
        name: "马头带箭",
        level: r.length ? "good" : "caution",
        description:
          '擎羊于午宫坐命，号"马头带箭"，古书云"威镇边疆"。此格象征果决行动力与竞争精神，适合需要执行力与果敢决策的职业方向。传统论述同时提醒此格需要配合吉利星曜才能最优发挥——强调组合影响而非单星独论。',
        palaces: ["命宫"],
        conditions: { required: a, bonus: r },
        source: "《紫微斗数骨髓赋·马头带箭》",
      }));
  }
  function Ve(n, e) {
    let t = d(n, "禄存");
    if (!t) return;
    let a = t.branch === n.mingGongBranch,
      r = t.branch === n.shenGongBranch;
    (!a && !r) ||
      e.push({
        name: a ? "禄存守命" : "禄存守身",
        level: "good",
        description: a
          ? "禄存坐命，主一生衣食无忧、财禄稳定。性格保守，善积累，但羊陀夹禄须防小人。最宜配化禄、左辅右弼方为大格。"
          : "禄存入身宫，主中年后财源稳定、得禄自享。倪师说「禄存入身，财气近身」——配偶或事业方向能带来稳定财禄。",
        palaces: [a ? "命宫" : "身宫"],
        conditions: { required: [a ? "禄存入命宫" : "禄存入身宫"] },
        source: "《紫微斗数全书·禄存星》",
      });
  }
  function nt(n, e) {
    let t = d(n, "天马");
    if (!t) return;
    let a = t.branch === n.mingGongBranch,
      r = t.branch === (n.mingGongBranch + 6) % 12;
    (!a && !r) ||
      e.push({
        name: a ? "天马入命" : "天马在迁",
        level: "neutral",
        description: a
          ? "天马坐命，主一生奔波、动中得财，宜走商旅、外勤、跨界发展。倪师说「天马入命，无禄不发」——若再会禄存或化禄即「禄马交驰」之富格。"
          : "天马在迁移宫，主外出有利、远行得财，宜异乡发展。配化禄主异地生财，配煞星则旅途多波折。",
        palaces: [t.name],
        conditions: { required: [a ? "天马入命宫" : "天马入迁移宫"] },
        source: "《紫微斗数全书·天马星》",
      });
  }
  function et(n, e) {
    let t = n.palaces.find((r) => r.name === "财帛");
    if (!t) return;
    let a = t.stars.find((r) => r.type === "major" && r.siHua === "禄");
    a &&
      e.push({
        name: "化禄入财",
        level: "good",
        description: `${a.name}化禄入财帛宫，主财源畅通、收入稳定。倪师讲化禄是「正财」象征——这个化禄星所代表的能力（${a.name}的核心特质）是你赚钱的主轴。配禄存或天马则财源更广。`,
        palaces: ["财帛"],
        conditions: { required: [`${a.name}化禄入财帛宫`] },
        source: "《紫微斗数全书·四化论》",
      });
  }
  function tt(n, e) {
    let t = n.palaces.find((r) => r.name === "官禄");
    if (!t) return;
    let a = t.stars.find((r) => r.type === "major" && r.siHua === "权");
    a &&
      e.push({
        name: "化权入官",
        level: "good",
        description: `${a.name}化权入官禄宫，主事业有掌控力、能担当独当一面的职位。化权代表权力与执行力——${a.name}化权说明你在事业上能成为决策者或核心执行者，宜走管理或技术权威路线。`,
        palaces: ["官禄"],
        conditions: { required: [`${a.name}化权入官禄宫`] },
        source: "《紫微斗数全书·四化论》",
      });
  }
  function at(n, e) {
    let t = n.palaces.find((i) => i.branch === n.mingGongBranch),
      a = n.palaces.find((i) => i.branch === n.shenGongBranch),
      r = [t, a].filter((i) => !!i);
    for (let i of r) {
      let o = i.stars.find((u) => u.type === "major" && u.siHua === "科");
      if (!o) continue;
      let s = i.branch === n.mingGongBranch;
      e.push({
        name: s ? "化科入命" : "化科入身",
        level: "good",
        description: `${o.name}化科入${s ? "命" : "身"}宫，主名声、文书、学术运。倪师讲化科是「贵人星」——${o.name}化科带来的是被人看重的特质，宜从事文书、教育、研究、咨询、文创等“以名取利”的方向。`,
        palaces: [s ? "命宫" : "身宫"],
        conditions: { required: [`${o.name}化科入${s ? "命" : "身"}宫`] },
        source: "《紫微斗数全书·四化论》",
      });
      return;
    }
  }
  function rt(n, e, t) {
    let a = g(n),
      r = ["天机", "太阴", "天同", "天梁"].filter((o) => a.has(o));
    if (r.length !== 3) return;
    let i = ["天机", "太阴", "天同", "天梁"].filter((o) => !a.has(o));
    t.push({
      name: "机月同梁三星会",
      level: "neutral",
      description: `机月同梁需天机、太阴、天同、天梁四星齐会三方四正方为完整真格；本盘只会齐其中 3 颗（${r.join("、")}），缺${i.join("、")}未会，并非完整真格，力量减一档。文质带谋，宜公职、教研、医疗、服务等靠积累与稳定的行业，关键看缺位星与四化的配合。`,
      palaces: C(n)
        .filter((o) => r.some((s) => X(o).includes(s)))
        .map((o) => o.name),
      conditions: { required: [`三方四正会${r.join("、")}（机月同梁缺${i.join("、")}）`] },
      source: "《紫微斗数全书·机月同梁格》",
    });
  }
  function it(n, e) {
    let t = g(n);
    if (!t.has("文昌") || !t.has("文曲")) return;
    let a = n.palaces.find((i) => i.branch === n.mingGongBranch);
    if (!a) return;
    let r = l(a, "文昌") && l(a, "文曲");
    e.push({
      name: r ? "昌曲坐命" : "昌曲同会",
      level: "good",
      description: r
        ? "文昌文曲同入命宫，主聪明俊秀、文采斐然，宜文学、教育、写作、咨询。最忌化忌——昌曲化忌主文书契约暗亏。"
        : "文昌文曲同会三方四正，主才华横溢、口才文笔俱佳。宜走需要表达与文采的行业，化科加持则名声大显。",
      palaces: ["命宫"],
      conditions: { required: ["文昌、文曲同会命宫三方四正"] },
      source: "《紫微斗数全书·文星论》",
    });
  }
  function ot(n, e) {
    let t = g(n);
    !t.has("左辅") ||
      !t.has("右弼") ||
      e.push({
        name: "辅弼同会",
        level: "good",
        description:
          "左辅右弼同会命宫三方四正，主一生贵人不绝、人缘极佳。最宜领导岗位与团队合作型工作。倪师说「辅弼夹命，平生贵人多」——你不是单打独斗的命，要善用人际网络。",
        palaces: ["命宫"],
        conditions: { required: ["左辅、右弼同会命宫三方四正"] },
        source: "《紫微斗数全书·辅弼论》",
      });
  }
  function st(n, e) {
    let t = g(n);
    !t.has("天魁") ||
      !t.has("天钺") ||
      e.push({
        name: "魁钺同会",
        level: "good",
        description:
          '天魁天钺同会命宫三方四正，主"天乙贵人"加持，关键时刻总有贵人提携。倪师说「魁钺夹命，必为贵人」——遇到困难时身边会出现得力相助者，宜主动维护人脉。',
        palaces: ["命宫"],
        conditions: { required: ["天魁、天钺同会命宫三方四正"] },
        source: "《紫微斗数全书·魁钺论》",
      });
  }
  function ut(n, e) {
    let t = C(n),
      a = !1,
      r = !1;
    for (let i of t)
      for (let o of i.stars)
        (o.type === "major" && o.siHua === "科" && (a = !0),
          o.type === "major" && o.siHua === "权" && (r = !0));
    !a ||
      !r ||
      e.push({
        name: "科权双会",
        level: "good",
        description:
          '化科 + 化权 同会三方四正，主名权双美——既有学识/名声（科），又有掌控力（权），宜走"专业权威"路线（如医生、律师、教授、技术骨干），名利双收且根基扎实。',
        palaces: ["命宫"],
        conditions: { required: ["化科、化权同会命宫三方四正"] },
        source: "《紫微斗数全书·四化会照》",
      });
  }
  function ct(n) {
    let e = [],
      t = (a, r, i) => {
        for (let o of a) {
          let s = o.status === "disputed" ? "〔存疑格：注文歧义，按最通行读法判定〕" : "";
          e.push({
            name: o.name,
            level: i,
            description: `原书第${o.no}条：「${o.note}」${s}`,
            palaces: ["命宫"],
            conditions: { required: [`《全书》${r}第${o.no}条：${o.note}`] },
            source: `《紫微斗数全书·卷一·${r}》第${o.no}条`,
          });
        }
      };
    return (
      t(wn(n), "定贵局", "excellent"),
      t(Sn(n), "定富局", "good"),
      t(jn(n), "定贫贱局", "caution"),
      e
    );
  }
  function Mn(n) {
    let e = [],
      t = n.palaces.find((o) => o.branch === n.mingGongBranch);
    if (!t) return e;
    (xe(n, t, e),
      Ce(n, t, e),
      Se(n, t, e),
      ve(n, t, e),
      Be(n, t, e),
      Ze(n, t, e),
      He(n, t, e),
      je(n, t, e),
      Ae(n, e),
      _e(n, e),
      Me(n, e),
      Ie(n, e),
      Te(n, e),
      De(n, e),
      Ne(n, t, e),
      $e(n, t, e),
      Ee(n, t, e),
      Re(n, e),
      qe(n, e),
      Le(n, e),
      Fe(n, t, e),
      ke(n, e),
      Oe(n, t, e),
      Ue(n, e),
      Ye(n, e),
      Ke(n, e),
      Je(n, e),
      Xe(n, e),
      We(n, e),
      Qe(n, e),
      ze(n, t, e),
      Ve(n, e),
      nt(n, e),
      et(n, e),
      tt(n, e),
      at(n, e),
      rt(n, t, e),
      it(n, e),
      ot(n, e),
      st(n, e),
      ut(n, e));
    let a = ct(n),
      r = new Map(e.map((o) => [o.name, o])),
      i = e.slice();
    for (let o of a) {
      let s = r.get(o.name);
      if (s) {
        let u = i.indexOf(s);
        i[u] = {
          ...o,
          conditions: {
            required: o.conditions.required,
            bonus: s.conditions?.bonus,
            breaking: s.conditions?.breaking,
          },
        };
      } else i.push(o);
    }
    return i;
  }
  var W = (n, e) => n.palaces.find((t) => t.branch === ((e % 12) + 12) % 12),
    x = (n, e) => W(n, e).stars,
    In = (n, e, t) => x(n, e).some((a) => a.name === t);
  var cn = (n, e) => x(n, e).filter((t) => t.type === "major"),
    Q = (n) => [n, (n + 4) % 12, (n + 8) % 12, (n + 6) % 12],
    mn = ["擎羊", "陀罗", "火星", "铃星", "地空", "地劫"],
    mt = ["左辅", "右弼", "文昌", "文曲", "天魁", "天钺", "禄存", "天马"],
    lt = ["旬空", "副旬", "截路", "截空", "空亡", "副截"],
    gt = [1, 4, 7, 10],
    ht = (n) => n.brightnessRaw === "陷",
    dt = (n) => n.brightnessRaw === "庙" || n.brightnessRaw === "旺",
    F = (n, e) => {
      let t = cn(n, e);
      return t.length === 0 || t.every(ht);
    },
    ft = (n, e) => cn(n, e).some(dt),
    Nn = (n, e) =>
      e.reduce(
        (t, a) =>
          t +
          x(n, a).filter(
            (r) => mt.includes(r.name) || (r.type === "major" && r.siHua && r.siHua !== "忌"),
          ).length,
        0,
      ),
    bt = (n, e) => e.reduce((t, a) => t + x(n, a).filter((r) => mn.includes(r.name)).length, 0),
    pt = (n, e) => x(n, e).some((t) => lt.includes(t.name)),
    un = (n, e) => {
      let t = e.palaceBranch;
      if (!ft(n, t)) return !1;
      let a = Q(t);
      return Nn(n, a) >= 2 && bt(n, a) <= 1;
    },
    Tn = (n, e) => {
      let t = n.palaces.find((a) => a.stars.some((r) => r.name === e))?.branch;
      return t === void 0 ? !1 : pt(n, t);
    },
    ln = (n, e) => (((n.birthInfo.year + e - 1 - 4) % 12) + 12) % 12,
    Dn = (n, e) => {
      let t = ln(n, e),
        a = x(n, t).filter((s) => mn.includes(s.name)).length;
      if (x(n, t).some((s) => s.siHua === "忌") || a >= 2) return "xiong";
      let i = Q(t);
      return i.some((s) => x(n, s).some((u) => u.name === "禄存" || u.siHua === "禄")) || Nn(n, i) >= 2
        ? "ji"
        : "ping";
    },
    $n = [
      {
        no: 1,
        name: "风云际会",
        note: "身命虽弱二限逢禄马是也",
        status: "derivable",
        unit: "大限",
        why: "「二限」双层读法流年层近空转：流年命宫十年走十宫，三方四正覆盖面 ≈ 全盘，大限层成立时流年层几乎必然成立（实测计数相同），故判大限层。",
        judge: (n, e) =>
          F(n, n.mingGongBranch)
            ? F(n, n.shenGongBranch)
              ? e
                  .filter((t) => {
                    let a = Q(t.palaceBranch),
                      r = a.some((o) => x(n, o).some((s) => s.name === "禄存" || s.siHua === "禄")),
                      i = a.some((o) => In(n, o, "天马"));
                    return r && i;
                  })
                  .map((t) => ({ dx: t }))
              : []
            : [],
      },
      {
        no: 2,
        name: "锦上添花",
        note: "谓限破恶星而行吉地是也",
        status: "derivable",
        unit: "大限",
        judge: (n, e) =>
          e
            .filter((t) => x(n, t.palaceBranch).some((a) => mn.includes(a.name)) && un(n, t))
            .map((t) => ({ dx: t })),
      },
      {
        no: 3,
        name: "禄衰马困",
        note: "限逢七杀禄马空亡是也",
        status: "derivable",
        unit: "大限",
        judge: (n, e) =>
          e
            .filter((t) => {
              let r = Q(t.palaceBranch).some((o) => In(n, o, "七杀")),
                i = Tn(n, "禄存") && Tn(n, "天马");
              return r && i;
            })
            .map((t) => ({ dx: t })),
      },
      {
        no: 4,
        name: "衣锦还乡",
        note: "少年不遂四十后行墓运是也",
        status: "disputed",
        unit: "大限",
        why: "「少年不遂」为履历陈述，命盘不可判，仅实现「四十后行墓运」半句：大限起岁 ≥ 40 且限命宫在丑辰未戌。前半句留待使用者自证或他表旁证。",
        judge: (n, e) =>
          e.filter((t) => t.startAge >= 40 && gt.includes(t.palaceBranch)).map((t) => ({ dx: t })),
      },
      {
        no: 5,
        name: "步数无依",
        note: "前限接后限连绵不分是也",
        status: "disputed",
        unit: "大限",
        why: "「连绵不分」注家无定解，取「相邻两限限命宫皆弱（无主星可依）」读法，hit 记在后限。宫弱 = 无主星或主星全陷。",
        judge: (n, e) => {
          let t = [];
          for (let a = 1; a < e.length; a++) {
            let r = e[a - 1],
              i = e[a];
            F(n, r.palaceBranch) &&
              F(n, i.palaceBranch) &&
              t.push({
                dx: i,
                detail: `前限 ${r.startAge}-${r.endAge} 岁（${W(n, r.palaceBranch).name}）连此限皆弱`,
              });
          }
          return t;
        },
      },
      {
        no: 6,
        name: "水上驾星",
        note: "一年好一年不好是也",
        status: "disputed",
        unit: "流年",
        why: "「好」「不好」原文无判据，自建度量判（凶 = 流年命宫坐生年化忌或六煞≥2；吉 = 三方会禄或会吉≥2 且命宫不凶），不计流年四化，故颗粒度粗；流年地支按公历年序推，农历/立春边界年 ±1 岁误差。交替 = 连续两岁吉凶相接。",
        judge: (n, e) => {
          let t = e.length ? e[e.length - 1].endAge : 100,
            a = [];
          for (let r = 1; r < t; r++) {
            let i = Dn(n, r),
              o = Dn(n, r + 1);
            if ((i === "ji" && o === "xiong") || (i === "xiong" && o === "ji")) {
              let u = ln(n, r + 1);
              a.push({
                startAge: r,
                endAge: r + 1,
                detail: `第 ${r}-${r + 1} 岁（虚岁）吉凶交替，后一年流年命宫在 ${W(n, u).name}`,
              });
            }
          }
          return a;
        },
      },
      {
        no: 7,
        name: "吉凶相伴",
        note: "命有主星限前则发限衰不发是也",
        status: "disputed",
        unit: "大限",
        why: "断句歧义（「限前则发」一作限逢、一作限强），取「命宫有主星且本限限好 （限命宫强 + 三方会吉≥2 + 六煞≤1）则为发限」读法。",
        judge: (n, e) =>
          cn(n, n.mingGongBranch).length === 0 ? [] : e.filter((t) => un(n, t)).map((t) => ({ dx: t })),
      },
      {
        no: 8,
        name: "枯木逢春",
        note: "谓命衰限好是也",
        status: "derivable",
        unit: "大限",
        judge: (n, e) =>
          F(n, n.mingGongBranch) ? e.filter((t) => un(n, t)).map((t) => ({ dx: t })) : [],
      },
    ];
  function yt(n, e) {
    let t = [...n.daXians].sort((r, i) => r.startAge - i.startAge),
      a = [];
    for (let r of $n) {
      if (!r.judge) continue;
      let i = r.why;
      for (let o of r.judge(n, t)) {
        let s = o.dx,
          u = s?.startAge ?? o.startAge,
          c = s?.endAge ?? o.endAge,
          h = s?.palaceBranch ?? (o.startAge !== void 0 ? ln(n, o.endAge ?? o.startAge) : void 0);
        (e?.age !== void 0 &&
          (u === void 0 ||
            c === void 0 ||
            (r.unit === "大限" ? e.age < u || e.age > c : e.age !== u && e.age !== c))) ||
          a.push({
            no: r.no,
            name: r.name,
            note: r.note,
            status: r.status,
            unit: r.unit,
            startAge: u,
            endAge: c,
            palaceBranch: h,
            palaceName: h === void 0 ? void 0 : W(n, h).name,
            detail: o.detail,
            why: i,
          });
      }
    }
    return (a.sort((r, i) => r.no - i.no || (r.startAge ?? 0) - (i.startAge ?? 0)), a);
  }
  var aa = $n.filter((n) => !!n.judge).length;
  function En(n) {
    return yt(n, { age: n.currentAge });
  }
  var Rn = TIAN_GAN,
    wt = null,
    Pt = -1;
  function gn(n) {
    let e = (wt ??= Rn.map((n) => iztro.util.getMutagensByHeavenlyStem(n)))[n];
    return e ? { 禄: e[0], 权: e[1], 科: e[2], 忌: e[3] } : { 禄: "", 权: "", 科: "", 忌: "" };
  }
  function qn(n, e, t) {
    let a =
      e === Pt
        ? null
        : (() => {
            let i = n.daXians[e];
            return i ? (n.palaces.find((o) => o.branch === i.palaceBranch) ?? null) : null;
          })();
    if (!a) return null;
    let r = a.stem;
    return { stemIndex: r, stemName: Rn[r] ?? "", transforms: gn(r) };
  }
  var Ln = {
    化禄: "与配偶有先天缘分，配偶个性乐观，婚后感情更好，配偶越来越会赚钱，缘分深厚；自化禄则财来财去，感情有但难守",
    化权: "婚姻多为主动争取而来，配偶掌握决策权，大部分事情配偶自行裁决，需学会放手；争取型婚姻，越强求越难得",
    化科: "视为小禄，能与配偶和谐相处，有贵人缘，利于恋爱结婚；科在夫妻主配偶有名声或专业技能",
    化忌: "欠下婚姻债务，早婚早离，建议晚婚或不婚；配偶对本人有怨言；化忌冲夫妻宫尤凶——生离死别之兆",
  };
  var {
      NAYIN_MAP: Gt,
      SHENG_MAP: Fn,
      KE_MAP: kn,
      tables: xt,
      DUTY_NAMES: Ct,
      hexagrams: St,
      relationEvidence: vt,
    } = {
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
      SHENG_MAP: { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" },
      KE_MAP: { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" },
      tables: {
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
      },
      DUTY_NAMES: ["建", "除", "满", "平", "定", "执", "破", "危", "成", "收", "开", "闭"],
      hexagrams: [
        { name: "乾为天", symbol: "☰☰" },
        { name: "天风姤", symbol: "☰☴" },
        { name: "天山遁", symbol: "☰☶" },
        { name: "天地否", symbol: "☰☷" },
        { name: "风地观", symbol: "☴☷" },
        { name: "山地剥", symbol: "☶☷" },
        { name: "火地晋", symbol: "☲☷" },
        { name: "火天大有", symbol: "☲☰" },
        { name: "坎为水", symbol: "☵☵" },
        { name: "水泽节", symbol: "☵☱" },
        { name: "水雷屯", symbol: "☵☳" },
        { name: "水火既济", symbol: "☵☲" },
        { name: "泽火革", symbol: "☱☲" },
        { name: "雷火丰", symbol: "☳☲" },
        { name: "地火明夷", symbol: "☷☲" },
        { name: "地水师", symbol: "☷☵" },
        { name: "艮为山", symbol: "☶☶" },
        { name: "山火贲", symbol: "☶☲" },
        { name: "山天大畜", symbol: "☶☰" },
        { name: "山泽损", symbol: "☶☱" },
        { name: "火泽睽", symbol: "☲☱" },
        { name: "天泽履", symbol: "☰☱" },
        { name: "风泽中孚", symbol: "☴☱" },
        { name: "风山渐", symbol: "☴☶" },
        { name: "震为雷", symbol: "☳☳" },
        { name: "雷地豫", symbol: "☳☷" },
        { name: "雷水解", symbol: "☳☵" },
        { name: "雷风恒", symbol: "☳☴" },
        { name: "地风升", symbol: "☷☴" },
        { name: "水风井", symbol: "☵☴" },
        { name: "泽风大过", symbol: "☱☴" },
        { name: "泽雷随", symbol: "☱☳" },
        { name: "巽为风", symbol: "☴☴" },
        { name: "风天小畜", symbol: "☴☰" },
        { name: "风火家人", symbol: "☴☲" },
        { name: "风雷益", symbol: "☴☳" },
        { name: "天雷无妄", symbol: "☰☳" },
        { name: "火雷噬嗑", symbol: "☲☳" },
        { name: "山雷颐", symbol: "☶☳" },
        { name: "山风蛊", symbol: "☶☴" },
        { name: "离为火", symbol: "☲☲" },
        { name: "火山旅", symbol: "☲☶" },
        { name: "火风鼎", symbol: "☲☴" },
        { name: "火水未济", symbol: "☲☵" },
        { name: "山水蒙", symbol: "☶☵" },
        { name: "风水涣", symbol: "☴☵" },
        { name: "天水讼", symbol: "☰☵" },
        { name: "天火同人", symbol: "☰☲" },
        { name: "坤为地", symbol: "☷☷" },
        { name: "地雷复", symbol: "☷☳" },
        { name: "地泽临", symbol: "☷☱" },
        { name: "地天泰", symbol: "☷☰" },
        { name: "雷天大壮", symbol: "☳☰" },
        { name: "泽天夬", symbol: "☱☰" },
        { name: "水天需", symbol: "☵☰" },
        { name: "水地比", symbol: "☵☷" },
        { name: "兑为泽", symbol: "☱☱" },
        { name: "泽水困", symbol: "☱☵" },
        { name: "泽地萃", symbol: "☱☷" },
        { name: "泽山咸", symbol: "☱☶" },
        { name: "水山蹇", symbol: "☵☶" },
        { name: "地山谦", symbol: "☷☶" },
        { name: "雷山小过", symbol: "☳☶" },
        { name: "雷泽归妹", symbol: "☳☱" },
      ],
      relationEvidence: {
        用生体: { support: ["外部条件生扶体卦"], constraints: [] },
        比和: { support: ["体用同五行，关系同气"], constraints: [] },
        体克用: { support: ["体卦对用卦具有制约能力"], constraints: ["主动推进可能伴随消耗"] },
        体生用: { support: ["体卦向事项一方投入"], constraints: ["体卦存在泄耗"] },
        用克体: { support: [], constraints: ["外部事项对体卦形成压力"] },
      },
    },
    Bt = DI_ZHI,
    Qn = (n) => new Error(n),
    Zt = (n) => TG_WX[n],
    Ht = (n) => DZ_WX[n],
    On = (n) => DI_ZHI.indexOf(n);
  function jt(n) {
    return [n.getYearZhi(), Math.abs(n.getMonth()), n.getDay(), n.getMonth() < 0];
  }
  function At(n, e) {
    let t = new Map();
    for (let a of n) t.set(e(a), a);
    return t;
  }
  function zn(n, e) {
    return ((n % e) + e) % e;
  }
  function _t(n, e) {
    return zn(typeof n == "bigint" ? Number(n % BigInt(e)) : n, e);
  }
  function I(n, e) {
    let t = _t(n, e);
    return t === 0 ? e : t;
  }
  function Mt(n) {
    return [...n.slice(1, 4), ...n.slice(2, 5)];
  }
  function It(n, e) {
    let t = [...n];
    return ((t[e - 1] = 1 - t[e - 1]), t);
  }
  var T = {
      1: { name: "乾", symbol: "☰", nature: "天", element: "金", lines: [1, 1, 1] },
      2: { name: "兑", symbol: "☱", nature: "泽", element: "金", lines: [1, 1, 0] },
      3: { name: "离", symbol: "☲", nature: "火", element: "火", lines: [1, 0, 1] },
      4: { name: "震", symbol: "☳", nature: "雷", element: "木", lines: [1, 0, 0] },
      5: { name: "巽", symbol: "☴", nature: "风", element: "木", lines: [0, 1, 1] },
      6: { name: "坎", symbol: "☵", nature: "水", element: "水", lines: [0, 1, 0] },
      7: { name: "艮", symbol: "☶", nature: "山", element: "土", lines: [0, 0, 1] },
      8: { name: "坤", symbol: "☷", nature: "地", element: "土", lines: [0, 0, 0] },
    },
    Tt = new Map(
      Object.entries(T).map(([n, e]) => [e.lines.join(""), { index: Number(n), trigram: e }]),
    );
  function Un(n) {
    return Tt.get(n.join(""));
  }
  var sa = Object.fromEntries(Object.values(T).map((n) => [n.name, n.element]));
  var Dt = At(St, (n) => n.symbol);
  function Yn(n, e, t) {
    if (!Number.isInteger(t) || t < 1 || t > 6)
      throw new Error(`动爻位置必须在 1-6 之间，当前为 ${t}。`);
    return t > 3 ? { tiGua: e, yongGua: n } : { tiGua: n, yongGua: e };
  }
  function Vn(n, e) {
    if (!Number.isInteger(n) || n < 1 || n > 8)
      throw new Error(`上卦索引必须在 1-8 之间，当前为 ${n}。`);
    if (!Number.isInteger(e) || e < 1 || e > 8)
      throw new Error(`下卦索引必须在 1-8 之间，当前为 ${e}。`);
    let t = n,
      a = e,
      r = T[t],
      i = T[a];
    if (!r || !i) throw new Error(`无法根据上下卦索引 (${n}, ${e}) 找到对应八卦。`);
    let o = Dt.get(`${r.symbol}${i.symbol}`);
    if (!o) throw new Error(`未能匹配到符号为 "${r.symbol}${i.symbol}" 的六十四卦。`);
    return { ...o, yaoCi: o.yaoCi ? [...o.yaoCi] : void 0 };
  }
  var hn = new Map(Bt.map((n, e) => [n, e + 1]));
  function ne(n, e, t, a) {
    let r = { upperTrigramIndex: n, lowerTrigramIndex: e, movingYaoIndex: t };
    return { ...r, calculation: { ...a, ...r } };
  }
  function Kn(n, e, t, a) {
    if (!Number.isInteger(n) || n < t || n > a) throw Qn(`${e}必须是 ${t}-${a} 之间的整数。`, "meihua");
  }
  function Nt(n, e) {
    if (!Number.isSafeInteger(n) || (n ?? 0) <= 0) throw Qn(`${e}必须提供安全范围内的正整数`, "meihua");
    return n;
  }
  function $t(n, e) {
    let [t, a, r, i] = jt(e);
    (Kn(a, "农历月份", 1, 12), Kn(r, "农历日期", 1, 30));
    let o = n.hour.substring(1, 2),
      s = hn.get(o);
    if (!s) throw new Error(`梅花易数无法识别时支 "${n.hour}"。`);
    let u = hn.get(t);
    if (!u) throw new Error(`梅花易数无法识别农历年支 "${t}"。`);
    let c = u + a + r,
      h = c + s;
    return ne(I(c, 8), I(h, 8), I(h, 6), {
      method: "年月日时起卦法",
      methodKey: "time",
      yearZhi: t,
      yearZhiIndex: u,
      month: a,
      day: r,
      isLeapMonth: i,
      timeZhi: o,
      timeZhiIndex: s,
    });
  }
  var Et = xt.countedMethods;
  function Rt(n, e, t) {
    let a = Et[n];
    Nt(e, a.validation);
    let r = hn.get(t);
    if (!r) throw new Error(`${a.timing}无法识别起卦时辰`);
    let i = e <= Number.MAX_SAFE_INTEGER - r ? e + r : BigInt(e) + BigInt(r);
    return ne(I(e, 8), I(a.sumForLower ? i : r, 8), I(i, 6), {
      method: a.label,
      methodKey: n,
      [a.input]: e,
      timeZhi: t,
      timeZhiIndex: r,
      ...(typeof i == "bigint" ? { totalWithTimeExact: i.toString() } : { totalWithTime: i }),
    });
  }
  function qt(n, e) {
    return Rt("number", n, e);
  }
  function Jn(n, e) {
    let t = n.slice(0, 3),
      a = n.slice(3, 6),
      r = Un(t),
      i = Un(a);
    if (!r || !i) {
      let s = e === "互卦" ? "下互" : "下卦",
        u = e === "互卦" ? "上互" : "上卦";
      throw new Error(`梅花易数${e}经卦匹配失败：${s}${t.join("")}、${u}${a.join("")}。`);
    }
    return { hexagram: Vn(i.index, r.index), upper: i.trigram, lower: r.trigram };
  }
  function Xn(n, e) {
    return Object.hasOwn(kn, n) && kn[n] === e;
  }
  function Wn(n, e) {
    return Object.hasOwn(Fn, n) && Fn[n] === e;
  }
  function Lt(n, e) {
    return n === e
      ? "比和"
      : Wn(n, e)
        ? "用生体"
        : Wn(e, n)
          ? "体生用"
          : Xn(n, e)
            ? "用克体"
            : Xn(e, n)
              ? "体克用"
              : "关系未定";
  }
  function Ft(n, e, t) {
    return Math.max(e, Math.min(t, n));
  }
  function kt(n) {
    return !!(n && n.length === 2 && Object.hasOwn(Gt, n));
  }
  function ee(n, e, t) {
    if (!kt(n)) return { delta: 0, stemTone: "neutral", branchTone: "neutral", overallTone: "neutral" };
    let a = Zt(n[0]),
      r = Ht(n[1]),
      i = e.includes(a) ? "fav" : t.includes(a) ? "unfav" : "neutral",
      o = e.includes(r) ? "fav" : t.includes(r) ? "unfav" : "neutral",
      s = i === "fav" ? 3.2 : i === "unfav" ? -3.2 : 0,
      u = o === "fav" ? 3.2 : o === "unfav" ? -3.2 : 0,
      c = s * 0.45 + u * 0.55,
      h = ((e.length - t.length) / 5) * 3.2,
      f = Ft(h * 0.15, -0.6, 0.6),
      y = c - h + f,
      G = c > 0.3 ? "fav" : c < -0.3 ? "unfav" : "neutral";
    return { delta: y, stemTone: i, branchTone: o, overallTone: G };
  }
  function te(n, e) {
    let t = zn(On(e) - On(n), 12);
    return Ct[t];
  }
  var S = (n) => document.getElementById(n);
  window.report24 = (n) => {
    if (!n.raw24) return "";
    let e = n.raw24
        .map((c) => ({
          branch: DI_ZHI.indexOf(c.earthlyBranch),
          stem: TIAN_GAN.indexOf(c.heavenlyStem),
          name: c.name === "命宫" ? "命" : c.name.replace(/宫$/, ""),
          stars: [c.majorStars, c.minorStars, c.adjectiveStars].flatMap((h, f) =>
            h.map((y) => ({
              name: y.name,
              type: ["major", "minor", "adjective"][f],
              brightnessRaw: y.brightness,
              brightness: ["庙", "旺"].includes(y.brightness)
                ? "bright"
                : y.brightness === "陷"
                  ? "dim"
                  : "normal",
              siHua: y.mutagen,
            })),
          ),
        }))
        .sort((c, h) => c.branch - h.branch),
      t = {
        palaces: e,
        mingGongBranch: n.mingIdx,
        shenGongBranch: n.shenIdx,
        currentAge: n.age,
        birthInfo: { year: n.lunar.lunarYear },
        daXians: n.daXian.map((c) => ({ ...c, palaceBranch: c.index })),
      },
      h38 = Mn(t),
      r = [...h38, ...En(t).map((c) => ({ name: c.unit + " · " + c.name, description: c.note }))]
        .map((c) => "<article><strong>" + c.name + "</strong><br>" + c.description + "</article>")
        .join(""),
      i = t.daXians[n.dxIndex],
      o = qn(t, n.dxIndex);
    function s(c, h, f = !1) {
      return (
        "<article><strong>" +
        c +
        "</strong>" +
        Object.entries(h)
          .map(([y, G]) => {
            let v = e.find((fn) => fn.stars.some((bn) => bn.name === G));
            return (
              '<div class="hua24">' +
              G +
              "　化" +
              y +
              "　" +
              (v ? v.name + "宫 · " + DI_ZHI[v.branch] : "未定位") +
              (f && v?.name === "夫妻"
                ? "<details><summary>夫妻宫传统解读</summary>" + Ln["化" + y] + "</details>"
                : "") +
              "</div>"
            );
          })
          .join("") +
        "</article>"
      );
    }
    let u = { ...gn(TIAN_GAN.indexOf(n.yearPillar.gan)), ...n.four };
    readings38(n, t, h38, yt(t), qn);
    return (
      n.deep38.html +
      ziweiSection(
        "格局",
        '<div class="read24" id="patterns24">' + (r || "本盘暂无命中格局") + "</div>",
        !0,
      ) +
      ziweiSection(
        "四化",
        '<div class="read24">' +
          s("生年四化 · " + n.yearPillar.gan + "年", u, !0) +
          s(
            (n.age < i.startAge
              ? "首限四化（尚未入大限） · "
              : n.age > i.endAge
                ? "末限四化 · "
                : "大限四化 · ") +
              i.startAge +
              "至" +
              i.endAge +
              "岁 · " +
              o.stemName +
              "干",
            o.transforms,
          ) +
          "</div>",
        !0,
      )
    );
  };
  window.today24 = () => {
    renderTodayBanner();
    let n = new Date(),
      e = Solar.fromYmdHms(n.getFullYear(), n.getMonth() + 1, n.getDate(), 12, 0, 0).getLunar(),
      t = e.getDayInGanZhi();
    ((S("tb-date").textContent =
      n.getMonth() +
      1 +
      "月" +
      n.getDate() +
      "日 · " +
      e.getMonthInChinese() +
      "月" +
      e.getDayInChinese()),
      (S("tb-gz").textContent = t + "日 · " + te(e.getMonthZhiExact(), t[1]) + "日"));
    let a = loadProfile(),
      r = S("daily24");
    if (!a || !isValidYMD(a.year, a.month, a.day)) {
      r.innerHTML =
        '<button class="btn btn-secondary btn-sm" onclick="editProfile()">先填生辰，查看个人流日</button>';
      return;
    }
    let i = computePersonChart({
        ...a,
        clock: a.unknown ? -1 : (a.clock ?? 12),
        minute: a.minute ?? 0,
        minuteKnown: a.minute != null,
        useTrueSolar: !a.unknown && a.useTrueSolar && a.lng != null,
        longitude: a.lng,
      }),
      o = i.xiyong,
      s = i.dayPillar.gan,
      u = ee(t, o.wxGood, o.wxAvoid),
      c = { fav: "喜用", unfav: "忌避", neutral: "平" };
    r.innerHTML =
      "<strong>个人流日" +
      (a.unknown ? "（三柱估算）" : "") +
      " · " +
      t +
      " · " +
      getShiShen(s, t[0]) +
      "</strong><br>日主 " +
      s +
      TG_WX[s] +
      "　用神 " +
      o.yongShen +
      "　喜神 " +
      o.xiShen +
      "<br>天干 " +
      t[0] +
      TG_WX[t[0]] +
      "（" +
      c[u.stemTone] +
      "）　地支 " +
      t[1] +
      DZ_WX[t[1]] +
      "（" +
      c[u.branchTone] +
      "）";
    Day44.home(r, n);
  };
  window.addEventListener("load", today24);
  function oe() {
    let n = new Date();
    setTimeout(
      () => {
        (today24(), oe());
      },
      new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1).getTime() - n.getTime() + 200,
    );
  }
  oe();
  document.addEventListener("visibilitychange", () => {
    document.hidden || today24();
  });
})();
