/*! Qi Men v4.2 · adapted from Brhiza/mingyu 286ce222436d3f1986bb8705532a1efa275e97ff · MIT license in qm-engine */
var QM42 = (() => {
  var Wn = Object.defineProperty;
  var La = Object.getOwnPropertyDescriptor;
  var Qa = Object.getOwnPropertyNames;
  var $a = Object.prototype.hasOwnProperty;
  var ja = (e, n) => {
      for (var r in n) Wn(e, r, { get: n[r], enumerable: !0 });
    },
    Fa = (e, n, r, i) => {
      if ((n && typeof n == "object") || typeof n == "function")
        for (let o of Qa(n))
          !$a.call(e, o) &&
            o !== r &&
            Wn(e, o, { get: () => n[o], enumerable: !(i = La(n, o)) || i.enumerable });
      return e;
    };
  var Ya = (e) => Fa(Wn({}, "__esModule", { value: !0 }), e);
  var bo = {};
  ja(bo, { analyze: () => Oe, describe: () => on, topics: () => We });
  var Ua = {
      乙乙: [
        "同一想法反复打磨，先请局外人看一遍。",
        "Ask a fresh reader to review a much revised idea.",
      ],
      乙丙: ["沟通有了开端，再确认双方期待是否一致。", "Check expectations once a conversation opens."],
      乙丁: ["两种长处可以互补，适合一人拟稿一人校对。", "Pair a writer with a reviewer."],
      乙戊: ["从商议转入执行前，先确认谁能调动资源。", "Check who can release resources before acting."],
      乙己: ["想法还没说透，先用一个例子说明。", "Use an example to clear up an unclear idea."],
      乙庚: ["协商碰到硬条件，核准权益归属。", "Clarify ownership where terms are rigid."],
      乙壬: ["事情一时推不动，先找到第一道关口。", "Locate the earliest bottleneck."],
      乙癸: ["环节牵连较多，逐项核对前置条件。", "Check dependencies one at a time."],
      丙乙: ["适合把想法写下来，请相关人确认。", "Circulate a written proposal for review."],
      丙丙: ["同一事项有两份说法，先统一版本。", "Reconcile competing versions of the same document."],
      丙丁: ["文字醒目，注意读者会如何理解。", "Consider how readers will interpret prominent wording."],
      丙己: ["文书可能卡在中途，查看签收记录。", "Check receipt of documents in transit."],
      丙庚: ["主动表达易遇反弹，先了解异议。", "Hear objections before pressing a point."],
      丙辛: ["条件可以相接，约清各自负责的部分。", "Define the two sides of a potential agreement."],
      丙壬: ["变更多，先按时间重排消息。", "Put changing messages in chronological order."],
      丙癸: [
        "表面热闹，核实背后有谁实际跟进。",
        "Check who will follow through after a public announcement.",
      ],
      丁乙: ["适合私下请教，再整理成文。", "Seek quiet advice before drafting."],
      丁丙: ["两条信息先后到达，核对哪条有效。", "Check which of two updates still applies."],
      丁丁: ["细处有线索，回查批注与附件。", "Look for clues in annotations and attachments."],
      丁戊: ["用具体成果说明手里的资源能做什么。", "Show what available resources can achieve."],
      丁己: ["旧约牵住新安排，翻看原先的条款。", "Check earlier commitments before rescheduling."],
      丁庚: ["双方步调有差，先约一个能碰面的时间。", "Find a time both parties can make."],
      丁辛: ["表达受限，先查提交格式和权限。", "Check format and permissions before submitting."],
      丁壬: ["分散意见有机会合成一个方案。", "Combine separate suggestions in a shared draft."],
      戊乙: [
        "已有积累可借人引荐，准备简短说明。",
        "Prepare a short introduction to your existing work.",
      ],
      戊丁: ["亮出已有成果，方便对方判断。", "Show a concrete result to aid a decision."],
      戊戊: ["资源集中，先盘点存量再添置。", "Take inventory before adding more."],
      戊己: ["帮得上忙的人未必有空，预留替手。", "Arrange cover in case a helper is unavailable."],
      戊庚: ["调配遇限制，核对谁有批准权。", "Verify who can approve a change of resources."],
      戊辛: ["突发消息先核实，再调整原计划。", "Verify surprising news before changing course."],
      戊壬: ["牵涉多方，画明交付先后。", "Map the order of handoffs across teams."],
      戊癸: ["条件尚有遮掩，先把口头约定写明。", "Put informal terms in writing."],
      己乙: ["细节藏在旧资料里，查回最初版本。", "Check the earliest version for obscured details."],
      己丙: ["消息来得急，先辨发信人的意图。", "Clarify the purpose of an urgent message."],
      己丁: ["文件易被搁置，查清归档位置。", "Locate a document that may have been filed away."],
      己戊: ["有储备但调用不便，确认取用方式。", "Check access to resources held in reserve."],
      己己: ["盲点重复出现，换个人复查。", "Invite another person to check a recurring blind spot."],
      己庚: ["旧争议重提时，按记录澄清经过。", "Use records to clarify a recurring dispute."],
      己辛: ["顾虑太多时，先写下能核实的三点。", "List three verifiable facts when worries accumulate."],
      己壬: [
        "限制一层套一层，先拆开必要条件。",
        "Separate essential conditions from extra restrictions.",
      ],
      己癸: ["信息来源含混，保留原始凭据。", "Keep the original record when sources are unclear."],
      庚乙: ["硬条件中找交集，问清哪些可以谈。", "Ask which fixed terms are open to discussion."],
      庚丙: [
        "措辞容易正面相撞，先交换书面意见。",
        "Exchange written views before a difficult discussion.",
      ],
      庚丁: ["短暂的便利未必持久，确认有效期。", "Check how long a temporary arrangement lasts."],
      庚戊: ["执行与资源相互牵制，先定可用额度。", "Establish the available capacity before acting."],
      庚己: ["流程带来约束，检查是否漏办手续。", "Check for a missing procedural step."],
      庚庚: ["双方都坚持原案，先找共同标准。", "Agree on a common standard when positions harden."],
      庚辛: ["强硬叠加，暂停争辩并留存事实。", "Pause a heated exchange and record the facts."],
      庚壬: ["小处梗阻，给下一次交接留些余量。", "Allow extra time for a minor handoff delay."],
      庚癸: ["重要关口受阻，先确认替代方案。", "Identify an alternative to a blocked route."],
      辛丙: ["表面合意也需再核文字细节。", "Recheck the wording even after apparent agreement."],
      辛丁: ["可用补充说明消除误会。", "Use a short clarification to address a misunderstanding."],
      辛戊: ["可用资源承压，先保留必要部分。", "Protect essential capacity under pressure."],
      辛己: ["条件过细容易卡住，列明必做项。", "Separate mandatory steps from optional details."],
      辛庚: ["交锋容易升级，先设暂停条件。", "Agree when to pause a tense discussion."],
      辛辛: ["反复苛求自己时，为复核设个期限。", "Set a limit on repeated self-review."],
      辛壬: ["转述可能失真，请当事人确认。", "Verify secondhand information with the source."],
      辛癸: ["有遮护之象，妥善保存关键材料。", "Keep important materials in a protected place."],
      壬乙: ["细小变化值得追踪，记下前后差别。", "Track small changes against an earlier record."],
      壬丙: ["节奏冷热不一，先协调时间表。", "Synchronize schedules when the pace varies."],
      壬丁: ["合意之中有牵挂，说明未决事项。", "Name unresolved points in a tentative agreement."],
      壬戊: [
        "变化有落脚处，试着把灵感变成样稿。",
        "Give a changing idea a concrete form in a prototype.",
      ],
      壬己: ["流转受阻，追查上一步停在哪里。", "Trace a stalled transfer back one step."],
      壬庚: ["变动遇刚性要求，核准不可改的日期。", "Check fixed dates before moving a plan."],
      壬辛: ["环节缠绕，减少中间转手次数。", "Reduce intermediaries in a tangled process."],
      壬壬: ["多条路径相互交错，先理清主线。", "Pick out the main sequence among crossing paths."],
      壬癸: ["口信容易落空，要一个明确回执。", "Request explicit acknowledgement of a message."],
      癸乙: ["线索微弱，顺着已有记录查找。", "Follow the written trail when clues are faint."],
      癸丙: ["明暗信息并见，比较公开稿与原稿。", "Compare the public version with the original."],
      癸戊: ["现有资源有附带条件，先问清用途。", "Check conditions attached to existing resources."],
      癸己: ["适合整理暂不公开的资料。", "Organize material that is still private."],
      癸庚: ["消息传得快，核准后再转发。", "Verify fast-moving news before sharing it."],
      癸辛: ["选择受限，确认还有哪些合规途径。", "Check which permitted options remain."],
      癸壬: ["旧疑问再次出现，追溯最初出处。", "Trace a recurring doubt to its original source."],
      癸癸: ["信息层层遮挡，一次只核对一个问题。", "Resolve one uncertainty at a time."],
    },
    Ht = (e) => Ua[e];
  var Me = {
    auspiciousDoors: ["开门", "休门", "生门"],
    xunHeads: ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"],
    jiaGods: ["九地", "太阴", "六合"],
    controlStems: ["丁", "己", "癸"],
    thingStems: ["乙", "丁", "己"],
  };
  var dn = {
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
  var qa = {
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
    Ln = class extends Error {
      constructor(r, i, o = {}) {
        super(i, o);
        this.code = r;
        ((this.name = "DomainError"),
          (this.status = o.status ?? qa[r]),
          (this.path = o.path),
          (this.issues =
            o.issues ?? (o.path !== void 0 ? [{ path: o.path, message: i, code: r }] : void 0)));
      }
      code;
      status;
      path;
      issues;
    };
  function Qn(e, n = "input") {
    return new Ln("INPUT_VALIDATION_ERROR", e, { path: n });
  }
  var gn = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    ae = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"],
    pn = Array.from({ length: 60 }, (e, n) => `${gn[n % 10]}${ae[n % 12]}`),
    $n = new Map(pn.map((e, n) => [e, n]));
  var N = {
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
  var Ze = ["木", "火", "土", "金", "水"],
    Ka = new Set(Ze);
  var w = N.STEM_WUXING,
    ue = N.BRANCH_WUXING,
    Mt = N.STEM_YINYANG,
    wt = N.BRANCH_YINYANG,
    jn = N.NAYIN_MAP,
    Dt = N.XUN_KONG_MAP;
  var _t = N.STEM_CHANGSHENG_START_FIRE,
    Va = { ..._t, ...N.STEM_CHANGSHENG_START_WATER },
    It = N.WUXING_CHANGSHENG_START,
    Bt = N.TIAN_GAN_HE,
    kt = N.TIAN_GAN_CHONG,
    Ot = N.LIUHE_MAP,
    za = N.LIUHE_WUXING,
    Fn = N.SANHE_GROUPS,
    Wt = N.SANHE_WUXING,
    Lt = N.SANHUI_GROUPS,
    Qt = N.LIUCHONG_MAP,
    $t = N.ANHE_MAP,
    jt = N.LIUHAI_MAP,
    Ft = N.LIUPO_MAP,
    er = N.SANXING_MAP,
    Yt = N.BRANCH_SANXING,
    nr = N.SANXING_TYPES,
    Yn = N.BRANCH_HIDDEN_STEMS,
    ce = N.SHENG_MAP,
    we = N.KE_MAP;
  function Ut(e) {
    return Object.fromEntries(Ze.map((n) => [n, Ze.find((r) => e[r] === n)]));
  }
  var tr = Ut(ce),
    ar = Ut(we),
    rr = N.JIE_TERM_MONTH_INDEX;
  function Ke(e, n = "地支") {
    if (!e || !Object.hasOwn(ue, e)) throw new Error(`${n}无效：${e ?? ""}`);
    return e;
  }
  var ko = Object.entries(Fn);
  function hn(e, n) {
    if (!(!Object.hasOwn(ce, e) || !Object.hasOwn(ce, n)))
      return e === n ? "比和" : ce[e] === n ? "生" : ce[n] === e ? "被生" : we[e] === n ? "克" : "被克";
  }
  function Te(e, n) {
    let r = hn(e, n);
    if (!r) throw new Error(`五行生克参数无效：${e || "空"} -> ${n || "空"}`);
    return r;
  }
  function De(e, n) {
    return Object.hasOwn(ce, e) && ce[e] === n;
  }
  function J(e, n) {
    return Object.hasOwn(we, e) && we[e] === n;
  }
  function Un(e, n) {
    let r = hn(e, n);
    if (!r) throw new Error(`无法确定月令五行状态：${e}/${n}`);
    return r === "比和" ? "旺" : r === "生" ? "相" : r === "被生" ? "休" : r === "被克" ? "囚" : "死";
  }
  function fn(e, n) {
    return Un(ue[Ke(n)], e);
  }
  var Jt = {
      1: { name: "乾", symbol: "☰", nature: "天", element: "金", lines: [1, 1, 1] },
      2: { name: "兑", symbol: "☱", nature: "泽", element: "金", lines: [1, 1, 0] },
      3: { name: "离", symbol: "☲", nature: "火", element: "火", lines: [1, 0, 1] },
      4: { name: "震", symbol: "☳", nature: "雷", element: "木", lines: [1, 0, 0] },
      5: { name: "巽", symbol: "☴", nature: "风", element: "木", lines: [0, 1, 1] },
      6: { name: "坎", symbol: "☵", nature: "水", element: "水", lines: [0, 1, 0] },
      7: { name: "艮", symbol: "☶", nature: "山", element: "土", lines: [0, 0, 1] },
      8: { name: "坤", symbol: "☷", nature: "地", element: "土", lines: [0, 0, 0] },
    },
    Gi = new Map(
      Object.entries(Jt).map(([e, n]) => [n.lines.join(""), { index: Number(e), trigram: n }]),
    );
  var qt = Object.fromEntries(Object.values(Jt).map((e) => [e.name, e.element])),
    yn = { 坎: 1, 坤: 2, 震: 3, 巽: 4, 乾: 6, 兑: 7, 艮: 8, 离: 9 };
  var dr = [..."子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬"],
    Ve = [..."坎艮震巽离坤兑乾"],
    pe = Ve.map((e) => yn[e]),
    Xn = Object.fromEntries(Ve.map((e, n) => [pe[n], e])),
    ze = Object.fromEntries(
      Ve.map((e, n) => [e, ["正北", "东北", "正东", "东南", "正南", "西南", "正西", "西北"][n]]),
    ),
    wi = Object.fromEntries(Ve.map((e) => [e, ze[e].replace(/^正/u, "")]));
  function Zt(e) {
    let n = dr.indexOf(e);
    if (n < 0) throw Qn("坐山须为二十四山之一。");
    return Ve[Math.floor(((n + 1) % 24) / 3)];
  }
  var Vt = ae.map((e) => [e, Zt(e)]),
    zt = Object.fromEntries(Vt.map(([e, n]) => [e, yn[n]])),
    Kt = Object.fromEntries(Vt.map(([e, n]) => [e, ze[n]])),
    ki = Object.fromEntries(
      ae.map((e, n) => {
        let r = Kt[e],
          i = ae[(Math.round(n / 3) * 3) % 12];
        return [e, e === i ? r : `${r}偏${Kt[i].slice(-1)}`];
      }),
    );
  var le = { ...Object.fromEntries(pe.map((e) => [e, qt[Xn[e]]])), 5: "土" },
    Jn = zt,
    gr = { 戊: "卯", 己: "未", 庚: "寅", 辛: "午", 壬: "辰", 癸: "巳" },
    Sn = Object.fromEntries(Object.entries(gr).map(([e, n]) => [e, Jn[n]])),
    _e = dn.palaceStars,
    ea = _e.map((e, n) => {
      let r = Xn[n + 1] ?? "中";
      return [`${r}${"一二三四五六七八九"[n]}宫`, ze[r] ?? "中央"];
    }),
    bn = Object.fromEntries(_e.map((e, n) => [e, le[n + 1]])),
    qn = dn.doorPalaces,
    na = Object.fromEntries(Object.entries(qn).map(([e, n]) => [e, le[n]])),
    re = { ...na, 中门: le[5] },
    Zn = Object.fromEntries(Object.entries(qn).map(([e, n]) => [n, e])),
    Ie = Object.fromEntries(
      Object.entries(dn.tombBranches).map(([e, n]) => [e, { branch: n, palace: Jn[n] }]),
    ),
    pr = new Set(pe.slice(0, 4));
  function Kn(e, n) {
    return n === 5 ? "中" : e === pr.has(n) ? "内" : "外";
  }
  function ta(e, n) {
    return e.tianPan.star === n || e.tianPan.companionStar === n;
  }
  function Vn(e, n) {
    return e.tianPan.stem === n || e.tianPan.companionStem === n;
  }
  function zn(e, n) {
    return e.tianPan.star === n
      ? e.tianPan.stem
      : e.tianPan.companionStar === n
        ? e.tianPan.companionStem
        : void 0;
  }
  function Q(e) {
    let { stem: n, companionStem: r } = e.tianPan;
    return r ? (n ? [n, r] : [r]) : n ? [n] : [];
  }
  function en(e) {
    let { star: n, companionStar: r } = e.tianPan;
    return r ? (n ? [n, r] : [r]) : n ? [n] : [];
  }
  function aa(e) {
    if (!re[e]) throw new Error(`八门 "${e}" 无法识别。`);
    return re[e];
  }
  function hr(e, n) {
    let r = e ? re[e] : void 0;
    return !!(r && J(r, le[n]));
  }
  function ra(e) {
    let n = Q(e);
    return {
      doorPressure: hr(e.renPan?.door, e.gong),
      punishments: n.filter((r) => Sn[r] === e.gong),
      tombs: n.flatMap((r) => {
        let i = Ie[r];
        return i?.palace === e.gong ? [{ stem: r, branch: i.branch }] : [];
      }),
    };
  }
  function Pn(e, n, r, i) {
    r !== void 0 && (e[r] ? (n[r] ??= []).push(i) : (e[r] = i));
  }
  function nn(e) {
    let n = Object.create(null),
      r = Object.create(null),
      i = Object.create(null),
      o = Object.create(null),
      u = Object.create(null),
      s = Object.create(null),
      a = Object.create(null),
      t = Object.create(null),
      l = Object.create(null);
    for (let d of e) {
      let { gong: m, tianPan: f, diPan: S, renPan: p, shenPan: h } = d;
      ((n[m] ??= d),
        (r[f.star] ??= d),
        f.companionStar !== void 0 && (r[f.companionStar] ??= d),
        (o[h.god] ??= d),
        Pn(i, l, p.door, d),
        Pn(s, t, S.stem, d),
        Pn(u, a, f.stem, d),
        f.companionStem !== f.stem && Pn(u, a, f.companionStem, d));
    }
    return {
      byGong: n,
      byDoor: i,
      byGod: o,
      byStar: r,
      byHeavenStem: u,
      byEarthStem: s,
      repeatedEarthStems: t,
      repeatedHeavenStems: a,
      repeatedDoors: l,
    };
  }
  function tn(e, n, r) {
    let i = e.byEarthStem[r];
    return i && Vn(i, n) ? i : e.repeatedEarthStems[r]?.find((o) => Vn(o, n));
  }
  var fr = /\{(\d+)\}/gu,
    oa = new Map();
  function C(e, n) {
    if (!e.includes("{")) return e;
    let r = oa.get(e);
    if (!r) {
      let i = e.split(fr),
        o = i.filter((s, a) => a % 2).map(Number),
        u = i.filter((s, a) => a % 2 === 0);
      ((r = (s) => {
        let a = u[0];
        for (let t = 0; t < o.length; t++) a += String(s[o[t]]) + u[t + 1];
        return a;
      }),
        oa.set(e, r));
    }
    return r(n);
  }
  var et = {
    gods: ["值符", "九天", "九地", "玄武", "白虎", "六合", "太阴", "螣蛇"],
    feipanGods: ["值符", "螣蛇", "太阴", "六合", "白虎", "太常", "玄武", "九地", "九天"],
    hourConditions: {
      jia: "六甲时辰（甲时），甲遁于六仪之下；",
      gui: "六癸时辰，癸为阴干之末；",
      tomb: "{0}（{1}，{2}入{3}宫/{4}支），事情停滞，不宜举事；",
      wuBuYu: "五不遇时（日干{0}遇时干{1}克日干），事多不顺，不宜举事；",
    },
  };
  function Be(e, n) {
    let r = [];
    for (let i of n) i.when(e) && r.push(typeof i.produce == "function" ? i.produce(e) : i.produce);
    return r;
  }
  var ia = [..."戊己庚辛壬癸丁丙乙"],
    is = pe.map((e) => _e[e - 1]),
    Sr = pe.map((e) => Zn[e]),
    ss = ea.map((e, n) => (n === 4 ? "中门" : Zn[n + 1])),
    us = et.feipanGods,
    cs = et.gods,
    ls = new Map(_e.map((e, n) => [e, n])),
    ms = new Map(ia.map((e, n) => [e, n])),
    ds = new Map(Sr.map((e, n) => [e, n])),
    gs = Int8Array.from({ length: 10 }, (e, n) => pe.indexOf(n));
  function br(e) {
    let n = $n.get(e) ?? -1;
    if (n < 0) throw new Error(`无法识别干支 "${e}"。`);
    return n;
  }
  function ke(e) {
    let n = br(e);
    return n % 10 === 0 ? ia[Math.floor(n / 10)] : e[0];
  }
  var sa = {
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
  var xr = sa;
  function he(e, n) {
    return xr[e + n];
  }
  var v = {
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
  var xn = new Set(Me.auspiciousDoors),
    Er = new Set(Me.xunHeads),
    Rr = new Set(Me.jiaGods),
    Gr = new Set(Me.controlStems),
    Nr = new Set(Me.thingStems),
    Cr = { ...Sn },
    an = new Map(Object.entries(v.threeQiRules)),
    vr = new Map(Object.entries(v.sanZhaGodConfig)),
    ua = new Map(
      [...an].flatMap(([e, n]) =>
        n.aids.map(([r, i], o) => {
          let [u, s] = n.aids[1 - o];
          return [
            e + r,
            {
              rule: n,
              xunShou: i,
              otherStem: u,
              otherXunShou: s,
              xunHeads: n.aids.map(([, a]) => a).join("/"),
            },
          ];
        }),
      ),
    ),
    Ar = new Map(Object.entries(v.dun)),
    Hr = v.wuHeHourStemByDayStem,
    Mr = v.tianFuShiMap,
    wr = v.temporalRules;
  function q(e, n, r, i, o) {
    return { key: `pattern:${e}:${o}`, name: n, tone: r, summary: i, palace: o };
  }
  function U(e, n, r, i = e, o) {
    let u = v.patterns[e],
      s = u.tone === "good" ? "good" : "bad";
    return q(i, o ?? u.name, s, C(u.summary, r), n);
  }
  function Dr(e, n, r) {
    let {
        gong: i,
        name: o,
        diPan: { stem: u },
        renPan: { door: s },
        shenPan: { god: a },
      } = e,
      t;
    for (let l of Ar.get(s) ?? [])
      l.key === t ||
        (l.gong !== void 0 && l.gong !== i) ||
        (l.heaven && !n.includes(l.heaven)) ||
        (l.god && l.god !== a) ||
        (l.earth && (typeof l.earth == "string" ? u !== l.earth : !l.earth.includes(u))) ||
        (r.push(q(l.key, l.name, "good", C(l.summary, [o, s, u]), i)), (t = l.key));
  }
  function _r(e, n, r, i) {
    let {
      gong: o,
      name: u,
      diPan: { stem: s },
      renPan: { door: a },
      shenPan: { god: t },
    } = e;
    if (!n.length || !a || !t) return;
    let l = (S, p) => i.push(U(S, o, p)),
      d = a === "杜门" && n.includes("丁") && s === "己" && t === "太阴",
      m = n.find((S) => Gr.has(S)),
      f = n.find((S) => Nr.has(S));
    (a === "景门" && r && (t === "九天" || t === "九地") && l("tianJia", [r, t, u]),
      a === "杜门" && m && Rr.has(t) && !d && l("diJia", [m, t, u]),
      a === "惊门" &&
        n.includes("壬") &&
        (o === 2 || t === "九天") &&
        l("renJia", [o === 2 ? "临坤二宫" : `合${t}`, u]),
      (d || (a === "伤门" && t === "六合" && f)) &&
        l("wuJia", [d ? `丁奇、太阴、杜门下临地盘己于${u}` : `${f}、伤门、六合同宫于${u}`]),
      a === "死门" && m && t === "九地" && l("guiJia", [m, u]),
      a === "伤门" && n.includes("庚") && o === 4 && l("shenJia", [u]));
  }
  function Ir(e) {
    let n = {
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
    for (let r of e) {
      let {
          gong: i,
          name: o,
          element: u,
          diPan: { stem: s },
          renPan: { door: a },
          shenPan: { god: t },
        } = r,
        l = re[a],
        d = Q(r),
        m = d.find((p) => an.has(p)),
        f = xn.has(a),
        S = vr.get(t);
      if (
        (Dr(r, d, n.dun),
        m && f && S && n.zha.push(q(S.key, S.name, "good", C(v.text.zha, [m, a, t, o, S.summary]), i)),
        _r(r, d, m, n.jia),
        a && l && u)
      ) {
        let p = `${a}（${l}）`,
          h = `${o}（${u}）`;
        (J(l, u) && n.doorPressure.push(q("menPo", "门迫", "bad", C(v.text.menPo, [p, h]), i)),
          De(u, l) &&
            n.doorGenerating.push(
              q("gongShengMen", "宫生门", "good", C(v.text.gongShengMen, [h, p]), i),
            ),
          De(l, u) &&
            n.doorGenerating.push(
              q("menShengGong", "门生宫", "good", C(v.text.menShengGong, [p, h]), i),
            ));
      }
      for (let p of d) {
        let h = an.get(p),
          R = ua.get(p + s),
          D = s ? he(p, s) : void 0;
        if (h && R && D?.type !== "bad") {
          let B = `${h.name}得使`;
          (n.deShi.push(q(h.aidKey, B, "good", C(v.text.deShi, [p, s, R.xunShou, o, B]), i)),
            f &&
              n.deShi.push({
                key: `pattern:deShiPlusGoodDoor:${i}:${p}`,
                name: `${B}临吉门`,
                tone: "good",
                summary: C(v.text.deShiPlusGoodDoor, [B, a]),
                palace: i,
              }));
        }
        if (h?.tomb.gong === i) {
          let B = `${h.name}入墓`;
          n.qiTombs.push(
            q(h.tomb.key, B, "bad", C(v.text.qiTomb, [p, o, h.tomb.branch, B, h.tomb.result]), i),
          );
        }
        if (h?.pressure.palaces.includes(i)) {
          let { key: B, reason: $, result: A } = h.pressure;
          n.qiControl.push(q(B, `${h.name}受制`, "bad", C(v.text.qiControl, [p, o, $, A]), i));
        }
        Cr[p] === i &&
          n.punishments.push(q(`jiXing:${p}`, `${p}击刑`, "bad", C(v.text.punishment, [p, o]), i));
        let ne = Ie[p];
        (!h &&
          ne?.palace === i &&
          n.stemTombs.push({
            key: `pattern:ruMu:${p}:${i}:tian`,
            name: `${p}入墓`,
            tone: "bad",
            summary: C(v.text.stemTomb, [p, o, ne.branch]),
            palace: i,
          }),
          D &&
            n.stemPairs.push(
              q(`stemPair:${p}_${s}`, D.name, D.type, C(v.text.stemPair, [p, s, o, D.summary]), i),
            ));
      }
    }
    return n;
  }
  function Br(e, n, r) {
    let { dayStem: i, dayGanZhi: o, hourGanZhi: u } = e,
      s = o ? ke(o) : i !== "甲" ? i : void 0;
    if (s) {
      let t = tn(n, "庚", s),
        l = tn(n, s, "庚"),
        d = i || s,
        m = o?.startsWith("甲") ? `（${o}遁${s}）` : "";
      (t && r.push(U("dayFuGan", t.gong, [d, m, t.name])),
        l && l.gong !== t?.gong && r.push(U("dayFeiGan", l.gong, [d, m, l.name])));
    }
    let a = new Map();
    for (let t of wr) {
      let l = e[t.field];
      if (!l) continue;
      let d = a.get(l);
      d || ((d = ke(l)), a.set(l, d));
      let m = tn(n, t.heaven, d);
      if (!m) continue;
      let f = t.label + l.charAt(0) + (l.startsWith("甲") ? `（${l}遁${d}）` : "");
      r.push(q(t.key, t.name, "bad", C(v.text.temporal, [t.heaven, f, m.name, t.detail]), m.gong));
    }
    !i ||
      !u ||
      (Er.has(u)
        ? r.push({
            key: "pattern:tianFuShi",
            name: "天辅时",
            tone: "good",
            summary: C(v.text.tianFuShi, [u]),
          })
        : Mr[i] === u &&
          r.push({
            key: "pattern:tianFuShiVariant",
            name: "天辅时（别传）",
            tone: "good",
            summary: C(v.text.tianFuShiVariant, [i, u]),
          }),
      Hr[i] === u.charAt(0) &&
        r.push({
          key: `pattern:wuHeShi:${i}:${u}`,
          name: "五合时",
          tone: "good",
          summary: C(v.text.wuHeShi, [i, u]),
        }));
  }
  function ca(e, n = nn(e.jiuGongGe)) {
    let { zhiFu: r, zhiShi: i } = e,
      o = Ir(e.jiuGongGe),
      u = [...o.dun, ...o.deShi],
      s = r ? n.byStar[r] : void 0,
      a = i ? n.byDoor[i] : void 0,
      t = s && zn(s, r),
      l = xn.has(i);
    if (
      (a &&
        l &&
        an.has(a.diPan.stem) &&
        u.push(U("baoJianSanQiDeShi", a.gong, [i, a.diPan.stem, a.name])),
      s)
    ) {
      let d = s.diPan.stem,
        m = ua.get(d + (t || "")),
        S = !!((t && d ? he(t, d) : void 0)?.type === "bad" && t && t in w && d in w && J(w[t], w[d]));
      if (m && !S) {
        let p = xn.has(s.renPan.door) ? `同宫又得${s.renPan.door}，更利。` : "";
        u.push(
          U(
            "sanQiYouLiuYi",
            s.gong,
            [m.xunShou, t || "", d, s.name, m.rule.name, m.xunShou, t || "", p],
            `sanQiYouLiuYi:${d}`,
          ),
        );
      }
    }
    u.push(...o.zha, ...o.jia);
    for (let [d, { risePalaces: m, display: f }] of an) {
      let S = n.byHeavenStem[d],
        p = S && m.includes(S.gong) ? S : n.repeatedHeavenStems[d]?.find((h) => m.includes(h.gong));
      p &&
        u.push(
          U(
            "shengDian",
            p.gong,
            [f, p.name, d === "丁" ? "火临兑金，" : "得本气之地，"],
            `${d}ShengDian`,
            `${d}奇升殿`,
          ),
        );
    }
    if (
      (u.push(...o.qiTombs, ...o.qiControl),
      s && a && s.gong === a.gong && u.push(U("fuShiTongGong", s.gong, [r, i, s.name])),
      s &&
        (s.diPan.stem === "丙" || s.diPan.stem === "丁") &&
        u.push(U("xiangZuo", s.gong, [r, s.diPan.stem, s.name])),
      s && t === "庚")
    ) {
      let d = tn(n, "丙", "庚");
      (d && u.push(U("gengZhiFuBoGe", d.gong, [d.name, r])),
        s.diPan.stem === "丙" && u.push(U("gengZhiFuGeBo", s.gong, [r, s.name])));
    } else if (s && t) {
      s.diPan.stem === "庚" && u.push(U("tianYiFeiGongGe", s.gong, [r, t, s.name]));
      let d = n.byHeavenStem.庚;
      d?.diPan.stem === t && u.push(U("tianYiFuGongGe", d.gong, [r, t, d.name]));
    }
    if ((Br(e, n, u), a?.diPan.stem === "丁")) {
      let d = a.renPan.door,
        m = xn.has(d) ? C(v.text.yunvGoodDoor, [d]) : C(v.text.yunvOtherDoor, [d]);
      u.push(U("yunvShoumen", a.gong, [i, a.name, m]));
    }
    return (
      u.push(...o.doorPressure, ...o.doorGenerating, ...o.punishments, ...o.stemTombs, ...o.stemPairs),
      u
    );
  }
  var Ee = {
    auspiciousDoors: ["开门", "休门", "生门"],
    difficultDoors: ["伤门", "死门", "惊门"],
    supportiveGods: ["值符", "太阴", "六合", "九天", "九地"],
    difficultGods: ["螣蛇", "白虎", "玄武"],
    returnPatterns: ["青龙返首", "飞鸟跌穴"],
    yunvPatterns: ["玉女守门", "人遁", "地遁"],
  };
  var Re = {
    initial: [
      { id: "sanQiAllGood", all: ["乙奇升殿", "丙奇升殿", "丁奇升殿"] },
      { id: "sanQiAllBad", all: ["日奇入墓", "月奇入墓", "星奇入墓"], sources: "blockedQi" },
      {
        id: "dunPlusReturning",
        any: ["青龙返首", "飞鸟跌穴"],
        requiresGoodDun: !0,
        sources: "dunAndReturn",
      },
    ],
    afterBaihu: [{ id: "bingGengDual", all: ["太白入荧", "荧入太白"] }],
    afterDingRen: [
      { id: "yunvPlusYinDe", all: ["玉女守门"], any: ["人遁", "地遁"], sources: "yunvAndDun" },
      { id: "fuyinPlusBad", tag: "伏吟", requiresBad: !0, sources: "badNames" },
      { id: "fanyinPlusBad", tag: "反吟", requiresBad: !0, sources: "badNames" },
    ],
    withHorse: [
      { id: "fuyinPlusHorse", tag: "伏吟", requiresHorse: !0 },
      { id: "fanyinPlusHorse", tag: "反吟", requiresHorse: !0 },
    ],
    doors: {
      白虎猖狂: [
        {
          doors: ["开门", "惊门"],
          key: "baihuKaiJing",
          name: "白虎会开惊",
          detail: "，合“会开惊动神位”，辛金得门气助，客势更锐；偏兵事强攻参考，不替代通用吉凶评分。",
        },
        {
          doors: ["休门"],
          key: "baihuXiuMen",
          name: "白虎逢休门",
          detail: "，乙奇得水助而辛金泄气，主客交锋胜败趋平；偏兵事缓和参考，不替代通用吉凶评分。",
        },
      ],
      丁壬化木: [
        {
          doors: ["伤门"],
          key: "dingRenBlocked",
          name: "丁壬逢伤杜",
          detail: "，虽曰相生，但防伤害牵连，不宜强用；偏逃亡、隐遁和兵事用门参考，不作通用吉凶评分。",
        },
        {
          doors: ["杜门"],
          key: "dingRenBlocked",
          name: "丁壬逢伤杜",
          detail: "，虽曰相生，但防闭塞难通，不宜强用；偏逃亡、隐遁和兵事用门参考，不作通用吉凶评分。",
        },
        {
          doors: ["生门"],
          key: "dingRenShengMen",
          name: "丁壬生门利遁",
          detail: "，合“逃亡绝迹者逢之最利，生门吉助足成功”；偏逃亡、隐遁和避难参考，不作通用吉凶评分。",
        },
      ],
    },
    palacePatterns: [
      ["青龙返首", "qinglongReturningHost"],
      ["飞鸟跌穴", "flyingBirdGuest", "flyingBirdShengMen"],
      ["朱雀投江", "zhuqueToujiangHost"],
      ["螣蛇夭矫", "tengsheYaoyaoHold"],
    ],
  };
  var la = {
    goodVoid: {
      key: "goodVoid:{0}",
      name: "{1}吉格逢空",
      summary: "{1}虽见吉格，但宫位逢空亡，吉象有落空之忧。",
    },
    triGood: {
      key: "triGood:{0}",
      name: "{1}三吉聚气",
      summary: "{1}聚集{2}个吉格，吉象叠加。",
      tone: "super-good",
    },
    triBad: {
      key: "triBad:{0}",
      name: "{1}三凶集结",
      summary: "{1}聚集{2}个凶格，凶象叠加。",
      tone: "super-bad",
    },
    mixed: {
      key: "mixed:{0}",
      name: "{1}吉凶混杂",
      summary: "{1}同时见吉格与凶格，气机不纯，需分清主次。",
    },
    doorPattern: { key: "{0}:{1}", name: "{2}", summary: "{3}{4}同宫{5}{6}" },
    sanQiAllGood: {
      key: "sanQiAllGood",
      name: "三奇齐升",
      summary: "乙、丙、丁三奇同时升殿得位，三奇之气齐显。",
      tone: "super-good",
      sources: ["乙奇升殿", "丙奇升殿", "丁奇升殿"],
    },
    sanQiAllBad: {
      key: "sanQiAllBad",
      name: "三奇齐困",
      summary: "乙、丙、丁三奇同时受困，三奇之力闭塞。",
      tone: "super-bad",
    },
    dunPlusReturning: {
      key: "dunPlusReturning",
      name: "遁格返首叠加",
      summary: "遁格与青龙返首或飞鸟跌穴同盘，吉格叠加。",
      tone: "super-good",
    },
    baihuPlusKill: {
      key: "baihuPlusKill",
      name: "白虎助凶",
      summary: "{0}白虎猖狂叠加凶门凶神，凶象加重。",
      tone: "super-bad",
    },
    bingGengDual: {
      key: "bingGengDual",
      name: "主客互攻",
      summary: "太白入荧与荧入太白同盘，主客互克互攻。",
      tone: "super-bad",
      sources: ["太白入荧", "荧入太白"],
    },
    yunvPlusYinDe: {
      key: "yunvPlusYinDe",
      name: "阴德相扶",
      summary: "玉女守门遇人遁或地遁，柔顺与暗助之象叠加。",
      tone: "super-good",
    },
    fuyinPlusBad: {
      key: "fuyinPlusBad",
      name: "伏吟带凶",
      summary: "伏吟主迟滞，又见明确凶格，阻滞与凶象并见。",
      tone: "super-bad",
    },
    fanyinPlusBad: {
      key: "fanyinPlusBad",
      name: "反吟翻覆",
      summary: "反吟主反复变动，又见明确凶格，翻覆与凶象并见。",
      tone: "super-bad",
    },
    menpoPlusBad: {
      key: "menpoPlusBad",
      name: "迫上加凶",
      summary: "{0}门迫叠加凶门凶神，行动受压且环境不利。",
      tone: "super-bad",
    },
    luckPlusQi: {
      key: "luckPlusQi",
      name: "吉门三奇",
      summary: "{0}吉门吉神叠三奇得使，助力与关键资源同时出现。",
      tone: "super-good",
    },
    fuyinPlusHorse: {
      key: "fuyinPlusHorse",
      name: "静中藏动",
      summary: "伏吟主静，驿马主动，表面停滞而内有变化。",
      sources: ["伏吟", "驿马"],
    },
    fanyinPlusHorse: {
      key: "fanyinPlusHorse",
      name: "动荡翻滚",
      summary: "反吟叠驿马，变动与反复之象并见。",
      tone: "super-bad",
      sources: ["反吟", "驿马"],
    },
    qinglongReturningHost: {
      key: "qinglongReturningHost:{0}",
      name: "青龙返首利主",
      summary: "{1}青龙返首，合“甲加丙利为主”，宜后应、伏藏、暗渡；偏兵事主客参考，不替代通用吉格评分。",
      sources: ["青龙返首", "{1}"],
    },
    flyingBirdGuest: {
      key: "flyingBirdGuest:{0}",
      name: "飞鸟跌穴利客",
      summary:
        "{1}飞鸟跌穴，合“丙加甲利为客”，宜主动前征、扬势而进；偏兵事主客参考，不替代通用吉格评分。",
      sources: ["飞鸟跌穴", "{1}"],
    },
    flyingBirdShengMen: {
      key: "flyingBirdShengMen:{0}",
      name: "飞鸟会生门",
      summary:
        "{1}飞鸟跌穴同宫生门，合“会合生门相助，则坐生击死，一战百胜”；偏兵事助胜参考，不重复加算通用吉格评分。",
      sources: ["飞鸟跌穴", "{1}生门"],
    },
    zhuqueToujiangHost: {
      key: "zhuqueToujiangHost:{0}",
      name: "朱雀投江利主",
      summary:
        "{1}朱雀投江，合“遇交战，主胜客败”；若先发攻人而转为客，则防强行取败、将士刑伤。偏兵事主客参考，不替代通用凶格评分。",
      sources: ["朱雀投江", "{1}"],
    },
    tengsheYaoyaoHold: {
      key: "tengsheYaoyaoHold:{0}",
      name: "螣蛇夭矫宜守",
      summary:
        "{1}螣蛇夭矫，合“主军宜固守”；遇敌勿轻战，亦合“蛇矫为客者不害”的活诀，偏兵事主客与守避参考，不替代通用凶格评分。",
      sources: ["螣蛇夭矫", "{1}"],
    },
    tengsheMoveWuJi: {
      key: "tengsheMoveWuJi:{0}:{1}:{2}",
      name: "螣蛇迁戊己",
      summary:
        "{3}螣蛇夭矫，古法急迁甲子戊、甲戌己两土宫；本盘取天盘戊所在{4}、天盘己所在{5}，以土制癸水，偏避兵迁营参考，不作通用吉凶评分。",
      sources: ["螣蛇夭矫", "甲子戊：天盘戊{4}", "甲戌己：天盘己{5}"],
    },
  };
  function j(e, n = [], r, i) {
    let o = la[e],
      u = (a) => C(a, n),
      s = i && Object.hasOwn(i, "palace") ? { palace: i.palace } : {};
    return {
      key: `combo:${u(o.key)}`,
      name: u(o.name),
      tone: i?.tone ?? o.tone ?? "mixed",
      summary: u(o.summary),
      ...s,
      sources: r ?? o.sources.map(u),
    };
  }
  var Ge = {
    stemObjectClues: {
      甲: "主木性直瘦、青蓝，兼丝麻布帛花果",
      乙: "主木性直瘦、青蓝，兼丝麻布帛花果",
      丙: "主火性尖斜华彩、赤紫，兼文书羽毛",
      丁: "主火性尖斜华彩、赤紫，兼文书羽毛",
      戊: "主土性方厚盘旋，兼沙土陶瓷",
      己: "主土性方厚盘旋，兼沙土陶瓷",
      庚: "主金性圆坚洁白，兼铁石有声",
      辛: "主金性圆坚洁白，兼铁石有声",
      壬: "主水族纹曲、苍黑，兼鳞甲珍珠",
      癸: "主水族纹曲、苍黑，兼鳞甲珍珠",
    },
    starObjectClues: {
      天蓬: "主白色水象",
      天芮: "主黑色土象",
      天冲: "主碧色木象",
      天辅: "主绿色木象",
      天禽: "主黄色土象",
      天心: "主白色金象",
      天柱: "主赤色金象",
      天任: "主白黄土象",
      天英: "主紫赤火象",
    },
    godObjectClues: {
      值符: "主贵物财帛、首领之物",
      螣蛇: "主怪异虚花、歪斜之物",
      太阴: "主雕琢文书、羽毛飞物",
      六合: "主布帛果实、两体交连",
      白虎: "主伤损金石、锋芒破危",
      玄武: "主水族胎形、字迹纹曲、秽污之物",
      九地: "主深藏旧物、神祇暗昧",
      九天: "主利器盘旋、有声有足、光亮之物",
    },
    doorObjectClues: {
      休门: "主坑坎包裹、休息聚藏",
      生门: "主初成高大、发生隆起",
      伤门: "主转动有声、震动捕获",
      杜门: "主闭塞难通、未成隐藏",
      景门: "主华彩光芒、投书发扬",
      死门: "主废缺不活、吊死行刑",
      惊门: "主损伤缺口、歪斜惊惶",
      开门: "主通利刚健、圆转能动",
    },
    tianSanMenTargets: [
      { name: "太冲", branch: "卯" },
      { name: "小吉", branch: "未" },
      { name: "从魁", branch: "酉" },
    ],
    tianMaTargets: [{ name: "太冲天马", branch: "卯" }],
    tianGangTargets: [{ name: "斗星天罡", branch: "辰" }],
    tingTingBaiJianTargets: {
      tingTing: [{ name: "亭亭（神后）", branch: "子" }],
      baiJian: [
        { name: "白奸功曹", branch: "寅" },
        { name: "白奸胜光", branch: "午" },
        { name: "白奸天罡", branch: "辰" },
      ],
    },
    diSiHuOffsets: [
      { name: "除", offset: 1 },
      { name: "定", offset: 4 },
      { name: "危", offset: 7 },
      { name: "开", offset: 10 },
    ],
    boardDescriptions: {
      objectClues: {
        name: "射覆物象克应",
        intro: "按天盘干、九星、八神、八门取射覆物象：",
        note: "偏物形、颜色、材质、状态线索参考，不作通用吉凶评分。",
      },
      stemPressure: {
        name: "十干迫制",
        intro: "奇仪临受克之宫：",
        note: "合“甲乙金宫、丙丁坎内、戊己惧杜伤、庚辛离上、壬癸生死方”的十干迫制口径；需再合旺衰强弱判断，只作命宫、奇仪受制证据参考，不作通用吉凶评分。",
      },
    },
    hostGuestCombos: {
      星: { key: "starPalaceHostGuest", label: "九星" },
      门: { key: "doorPalaceHostGuest", label: "八门" },
    },
    xingDeBySolarTerm: [
      ["冬至 小寒 大寒", { baseTerm: "冬至", deBranch: "卯", xingBranch: "酉" }],
      ["立春 雨水 惊蛰", { baseTerm: "立春", deBranch: "辰", xingBranch: "戌" }],
      ["春分 清明 谷雨", { baseTerm: "春分", deBranch: "午", xingBranch: "子" }],
      ["立夏 小满 芒种", { baseTerm: "立夏", deBranch: "未", xingBranch: "丑" }],
      ["夏至 小暑 大暑", { baseTerm: "夏至", deBranch: "酉", xingBranch: "卯" }],
      ["立秋 处暑 白露", { baseTerm: "立秋", deBranch: "戌", xingBranch: "辰" }],
      ["秋分 寒露 霜降", { baseTerm: "秋分", deBranch: "子", xingBranch: "午" }],
      ["立冬 小雪 大雪", { baseTerm: "立冬", deBranch: "丑", xingBranch: "未" }],
    ],
    sanJiaByXun: [
      ["甲寅 甲申", "孟甲"],
      ["甲子 甲午", "仲甲"],
      ["甲辰 甲戌", "季甲"],
    ],
    youDuBranchByDayStem: [
      ["甲 己", "丑"],
      ["乙 庚", "子"],
      ["丙 辛", "寅"],
      ["丁 壬", "巳"],
      ["戊 癸", "申"],
    ],
    attackAvoidanceByDayStem: [
      ["甲 乙", { direction: "正西", palaces: [7] }],
      ["丙 丁", { direction: "正北", palaces: [1] }],
      ["戊 己", { direction: "正东", palaces: [3] }],
      ["庚 辛", { direction: "正南", palaces: [9] }],
      ["壬 癸", { direction: "四维", palaces: [8, 4, 2, 6] }],
    ],
    xiongBranchByMonthBranch: [
      ["寅 卯 辰", "寅"],
      ["巳 午 未", "巳"],
      ["申 酉 戌", "申"],
      ["亥 子 丑", "亥"],
    ],
    wuJiangDirectionByDayBranch: [
      ["寅 午 戌", { direction: "东方", palace: 3 }],
      ["亥 卯 未", { direction: "南方", palace: 9 }],
      ["申 子 辰", { direction: "西方", palace: 7 }],
      ["巳 酉 丑", { direction: "北方", palace: 1 }],
    ],
    daJiangJunBranchByYearBranch: [
      ["寅 卯 辰", "子"],
      ["巳 午 未", "卯"],
      ["申 酉 戌", "午"],
      ["亥 子 丑", "酉"],
    ],
    shiZhongJiangXingHourByDayBranch: [
      ["申 子 辰", "卯"],
      ["巳 酉 丑", "子"],
      ["亥 卯 未", "午"],
      ["寅 午 戌", "酉"],
    ],
  };
  var Ls = { 星: ma("星"), 门: ma("门") };
  function ma(e) {
    return {
      比和: { text: `${e}宫比和`, action: "和", advice: "势均" },
      生: { text: `宫生${e}`, action: "生", advice: "利客" },
      被生: { text: `${e}生宫`, action: "生", advice: "利主" },
      被克: { text: `${e}克宫`, action: "克", advice: "利客" },
      克: { text: `宫克${e}`, action: "克", advice: "利主" },
    };
  }
  var Qs = Ge.stemObjectClues,
    $s = Ge.starObjectClues,
    js = Ge.godObjectClues,
    Fs = Ge.doorObjectClues;
  var Qr = w;
  function da({ gong: e, element: n }, r) {
    let i = Qr[r];
    return e !== 5 && i && J(n, i) ? i : void 0;
  }
  var Ys = Ge.hostGuestCombos;
  var Us = Ge.boardDescriptions;
  var $r = new Set(Ee.auspiciousDoors),
    ga = new Set(Ee.difficultDoors),
    jr = new Set(Ee.supportiveGods),
    pa = new Set(Ee.difficultGods);
  function Fr(e, n) {
    return e.some((r) => r === n || r.includes(n));
  }
  function Yr(e, n) {
    return e.byGong[n]?.name || `${n}宫`;
  }
  function Ne(e, n) {
    return n ? e.byGong[n] : void 0;
  }
  function nt(e, n, r) {
    return e ? n.has(e.renPan.door) && r.has(e.shenPan.god) : !1;
  }
  function tt(e) {
    return `${e.renPan.door}、${e.shenPan.god}`;
  }
  function fa(e, n) {
    return e.startsWith("门迫") && e.includes(`（${n.name}`);
  }
  function Ur(e, n) {
    let { byPalace: r } = e.patterns,
      i = new Set(e.voidPalaces?.map((o) => o.palace));
    for (let [o, u] of r.entries()) {
      let s = Yr(e.palaces, o),
        a = new Set(u.map((m) => m.name)),
        t = [],
        l = [];
      for (let m of u)
        (m.tone === "bad" && l.push(m),
          m.tone === "good" &&
            ((m.key.startsWith("pattern:deShiPlusGoodDoor:") && a.has(m.name.replace("临吉门", ""))) ||
              t.push(m)));
      let d = i.has(o);
      (d &&
        t.length > 0 &&
        l.length === 0 &&
        n.push(
          j(
            "goodVoid",
            [o, s],
            t.map((m) => m.name),
            { palace: o },
          ),
        ),
        !(u.length < 2) &&
          (t.length >= 3 &&
            l.length === 0 &&
            !d &&
            n.push(
              j(
                "triGood",
                [o, s, t.length],
                t.map((m) => m.name),
                { palace: o },
              ),
            ),
          l.length >= 3 &&
            t.length === 0 &&
            n.push(
              j(
                "triBad",
                [o, s, l.length],
                l.map((m) => m.name),
                { palace: o },
              ),
            ),
          t.length > 0 &&
            l.length > 0 &&
            n.push(
              j(
                "mixed",
                [o, s],
                [...t, ...l].map((m) => m.name),
                { palace: o },
              ),
            )));
    }
  }
  var Xr = new Set(["天遁", "地遁", "人遁", "神遁", "鬼遁", "风遁", "云遁", "龙遁", "虎遁"]),
    Jr = new Set(Ee.returnPatterns),
    qr = new Set(Ee.yunvPatterns);
  function Zr(e) {
    let n = new Set(),
      r = new Map(),
      i = new Map(),
      o = [],
      u = [],
      s = [],
      a = [],
      t = [],
      l = !1;
    for (let d of e) {
      let { name: m, palace: f, tone: S } = d;
      n.add(m);
      let p = Xr.has(m) && S === "good";
      if (
        ((p || Jr.has(m)) && s.push(m),
        p && (l = !0),
        qr.has(m) && a.push(m),
        m.endsWith("奇得使") && t.push(d),
        S === "bad" && (o.push(m), m.includes("奇") && u.push(m)),
        !f)
      )
        continue;
      let h = r.get(m);
      h ? h.push(d) : r.set(m, [d]);
      let R = i.get(f);
      R ? R.push(d) : i.set(f, [d]);
    }
    return {
      names: n,
      byName: r,
      byPalace: i,
      badNames: o,
      blockedQi: u,
      dunAndReturn: s,
      yunvAndDun: a,
      deShi: t,
      hasGoodDun: l,
    };
  }
  function Tn(e) {
    return e.map(
      ({
        id: n,
        all: r,
        any: i,
        tag: o,
        requiresGoodDun: u,
        requiresBad: s,
        requiresHorse: a,
        sources: t,
      }) => ({
        when: ({ patterns: l, patternTags: d, horseStar: m }) =>
          (!r || r.every((f) => l.names.has(f))) &&
          (!i || i.some((f) => l.names.has(f))) &&
          (!o || Fr(d ?? [], o)) &&
          (!u || l.hasGoodDun) &&
          (!s || l.badNames.length > 0) &&
          (!a || !!m),
        produce: ({ patterns: l }) => j(n, [], t && (o ? [o, ...l[t]] : l[t])),
      }),
    );
  }
  var Kr = Tn(Re.initial),
    Vr = Tn(Re.afterBaihu),
    zr = Tn(Re.afterDingRen),
    eo = Tn(Re.withHorse);
  function ha(e, { palaces: n, patterns: r }, i) {
    for (let o of r.byName.get(e) ?? []) {
      let u = Ne(n, o.palace);
      if (!u) continue;
      let s = u.renPan.door,
        a = Re.doors[e].find(({ doors: t }) => t.includes(s));
      a &&
        i.push(
          j("doorPattern", [a.key, u.gong, a.name, u.name, e, s, a.detail], [e, u.name + s], {
            palace: u.gong,
          }),
        );
    }
  }
  function no(e, n) {
    let r = e.patternTags ?? [],
      { byName: i, deShi: o } = e.patterns;
    n.push(...Be(e, Kr));
    let s = i.get("白虎猖狂")?.find((m) => nt(Ne(e.palaces, m.palace), ga, pa));
    if (s) {
      let m = Ne(e.palaces, s.palace);
      n.push(
        j("baihuPlusKill", [m?.name || ""], ["白虎猖狂", m ? tt(m) : "凶门凶神"], { palace: s.palace }),
      );
    }
    (ha("白虎猖狂", e, n), n.push(...Be(e, Vr)), ha("丁壬化木", e, n), n.push(...Be(e, zr)));
    let a = e.jiuGongGe.find((m) => nt(m, ga, pa) && r.some((f) => fa(f, m)));
    a && n.push(j("menpoPlusBad", [a.name], ["门迫", tt(a)], { palace: a.gong }));
    let t = o.find((m) => nt(Ne(e.palaces, m.palace), $r, jr));
    if (t) {
      let m = Ne(e.palaces, t.palace);
      n.push(j("luckPlusQi", [m?.name || ""], [m ? tt(m) : "吉门吉神", t.name], { palace: t.palace }));
    }
    n.push(...Be(e, eo));
    let l = e.palaces.byHeavenStem.戊,
      d = e.palaces.byHeavenStem.己;
    for (let [m, f, S] of Re.palacePatterns)
      for (let p of i.get(m) ?? []) {
        let h = Ne(e.palaces, p.palace);
        if (!h) continue;
        let R = { palace: h.gong },
          D = [h.gong, h.name];
        (n.push(j(f, D, void 0, R)),
          S && h.renPan.door === "生门" && n.push(j(S, D, void 0, R)),
          f === "tengsheYaoyaoHold" &&
            l &&
            d &&
            n.push(j("tengsheMoveWuJi", [h.gong, l.gong, d.gong, h.name, l.name, d.name], void 0, R)));
      }
  }
  function to(e, n) {
    if (e.tone !== "super-good") return e;
    let { byGong: r, byDoor: i, byGod: o, byStar: u } = n.palaces,
      s =
        e.palace !== void 0
          ? [r[e.palace]]
          : e.key === "combo:sanShengDi"
            ? [n.zhiFu ? u[n.zhiFu] : void 0, o.九天, i.生门]
            : e.sources.flatMap((t) =>
                (n.patterns.byName.get(t) ?? []).map((l) => Ne(n.palaces, l.palace)),
              ),
      a = [];
    for (let t of new Set(s)) {
      if (!t) continue;
      let { gong: l, name: d } = t,
        { doorPressure: m, punishments: f, tombs: S } = ra(t),
        p = new Set(
          (n.patterns.byPalace.get(l) ?? []).filter(({ tone: h }) => h === "bad").map((h) => h.name),
        );
      (m || n.patternTags?.some((h) => fa(h, t))) && p.add("门迫");
      for (let h of f) p.add(`${h}击刑`);
      for (let { stem: h } of S) {
        let R = h === "乙" ? "日奇" : h === "丙" ? "月奇" : h === "丁" ? "星奇" : h;
        p.add(`${R}入墓`);
      }
      for (let h of Q(t)) da(t, h) && p.add(`奇仪受制（${h}）`);
      (n.voidPalaces?.some((h) => h.palace === l) && p.add("旬空"),
        p.size && a.push(`${d}同宫见${[...p].join("、")}`));
    }
    return a.length
      ? {
          ...e,
          tone: "mixed",
          summary: `${e.summary}${a.join("；")}，叠加吉意受制。`,
          sources: [...e.sources, ...a],
        }
      : e;
  }
  function ya(e, n = nn(e.jiuGongGe)) {
    let r = { ...e, palaces: n, patterns: Zr(e.classicPatterns ?? []) },
      i = [];
    (Ur(r, i), no(r, i));
    let o = new Set();
    return i.filter((u) => (o.has(u.key) ? !1 : (o.add(u.key), !0))).map((u) => to(u, r));
  }
  var k = {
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
  var Sa = {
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
  var fu = k.qiNames,
    yu = k.qiStemHeads,
    Su = k.qiInstruments,
    bu = k.qiRoaming,
    oo = new Set(k.goodDoors),
    Pu = new Set(k.badDoors),
    xu = new Set(k.goodGods),
    Tu = new Set(k.badGods);
  var Eu = Sa.exact;
  var Ru = k.insightTemplates.map(({ key: e, level: n, text: r }) => ({
    when: ({ values: i }) => i[e] !== void 0,
    produce: ({ palace: { gong: i, name: o }, values: u }) => ({
      gong: i,
      name: o,
      level: n,
      summary: C(r, u[e]),
    }),
  }));
  var io = new Set(k.QIMEN_HARM_DOORS),
    so = new Set(k.QIMEN_TOP_GOOD_PATTERNS),
    uo = new Set(k.QIMEN_PASSIVE_GOOD_NAMES),
    co = new Set(k.QIMEN_SAN_QI);
  function En(e) {
    return [...new Set(e.filter(Boolean))];
  }
  var ba = { 鬼假: "死门", 神假: "伤门", 人假: "惊门" },
    lo = { 乙: [6, 7], 丙: [1], 丁: [1] },
    mo = {
      乙: new Set([
        "日奇受制",
        "日奇入墓",
        "日奇入雾",
        "青龙逃走",
        "白虎猖狂",
        "日奇伏刑",
        "日奇受刑",
        "万事皆屯",
        "日入天网",
        "墓入不明",
        "乙击刑",
        "乙入墓",
      ]),
      丙: new Set([
        "月奇受制",
        "月奇入墓",
        "荧入太白",
        "太白入荧",
        "月奇勃格",
        "勃格",
        "格勃",
        "岁干勃格",
        "月干勃格",
        "日干勃格",
        "时干勃格",
        "火孛入刑",
        "孛乱来临",
        "华盖孛师",
        "干合荧惑",
      ]),
      丁: new Set([
        "星奇受制",
        "星奇入墓",
        "朱雀投江",
        "螣蛇夭矫",
        "奇入墓",
        "火入勾神",
        "织女寻牛",
        "朱雀入狱",
      ]),
    };
  function go(e, n, r, i, o) {
    if (
      lo[e]?.includes(n) ||
      Ie[e]?.palace === n ||
      r.some(
        (s) =>
          s.summary.includes(`天盘${e}`) ||
          s.summary.includes(`${e}加`) ||
          s.summary.includes(`${e}奇`) ||
          (e === "丙" && s.name.includes("勃格")),
      )
    )
      return !1;
    let u = mo[e];
    return !((u && i.some((s) => u.has(s))) || (o && e in w && J(w[e], le[n])));
  }
  function Pa(e) {
    let n = new Set((e.voidPalaces ?? []).map((a) => a.palace)),
      r = new Map();
    for (let a of e.classicPatterns ?? [])
      for (let t of new Set(a.palaces)) {
        let l = r.get(t);
        l ? l.push(a) : r.set(t, [a]);
      }
    let i = e.patternTags ?? [],
      o = [],
      u = [];
    for (let a of e.jiuGongGe) {
      if (a.gong === 5 && e.method !== "feipan") continue;
      let { gong: t, name: l, renPan: d, shenPan: m } = a,
        f = d.door,
        S = f ? aa(f) : "",
        p = r.get(t) ?? [],
        h = p.filter(
          ({ type: y, name: x }) => y === "bad" && !(x === "地罗遮蔽" && a.diPan.stem !== "壬"),
        ),
        R = h.some(({ name: y }) => k.counterQi.includes(y)),
        D = w[a.diPan.stem],
        ne = Q(a),
        B =
          ["乙", "丙", "丁"].includes(a.diPan.stem) &&
          ne.some((y) => {
            let x = w[y];
            return !["乙", "丙", "丁"].includes(y) && !!(x && D && J(x, D));
          }),
        $ = h.some(({ name: y }) => y.includes("勃格")),
        A = p
          .filter(
            ({ type: y, name: x }) =>
              !(
                y !== "good" ||
                uo.has(x) ||
                ((R || B || $) && (x.endsWith("得使") || x === "三奇游六仪"))
              ),
          )
          .map(({ name: y }) => y);
      for (let y of i) {
        let [x] = y.split("（", 2);
        !y.startsWith(x + "（") ||
          !k.auspiciousTags.includes(x) ||
          !y.includes(`于${l}`) ||
          ((x === "三奇得使" || x === "三奇游六仪") && (R || B || $)) ||
          A.some((H) => H.includes(x) || x.includes(H)) ||
          A.push(x);
      }
      let M = En(A),
        me = (y) => {
          let x = h.filter((H) => H.name.endsWith(y)).map((H) => H.name);
          return x.length ? x : i.some((H) => H.startsWith(`${y}（`) && H.includes(`落${l}`)) ? [y] : [];
        },
        Z = (y) => y.endsWith("击刑") || y.endsWith("入墓"),
        X = !!(f && S && J(S, le[t])),
        de = n.has(t),
        K = !!(f && io.has(f)),
        xe = !!(f && M.some((y) => ba[y] === f) && !M.some((y) => !(y in ba))),
        je = K && !xe,
        Fe = h.filter((y) => y.name !== "门迫" && !Z(y.name)),
        Ye = (y) => {
          let x = [],
            H = [];
          for (let te of y) {
            let W = te.match(/^(岁干|月干|日干|时干)?勃格$/u);
            if (W) {
              W[1] && !x.includes(W[1]) && x.push(W[1]);
              continue;
            }
            H.push(te);
          }
          return (
            (x.length || y.includes("勃格")) && H.push(x.length ? `勃格(${x.join("/")}同引)` : "勃格"),
            H
          );
        },
        Ue = Ye(
          En([
            ...me("击刑"),
            X ? `门迫（${f}克${l}）` : "",
            ...me("入墓"),
            de ? "空亡（待冲空/填实）" : "",
            je ? `凶门${f}` : "",
            ...Fe.map((y) => y.name),
          ]),
        );
      if (M.length > 0 && Ue.length > 0) {
        let y = Ue.length === 1 && de,
          x = X || je || Fe.length || h.some(({ name: W }) => Z(W)),
          H = M.some((W) => so.has(W)),
          te = y ? "吉格逢空（待填实/冲空）" : H && x ? "吉格折损/反凶" : "吉格折损";
        o.push({ gong: t, palaceName: l, goodPatterns: M, negativeFactors: Ue, verdict: te });
      }
      let ve = h.map((y) => y.name);
      X && !ve.includes("门迫") && ve.push("门迫");
      let Ae = Ye(En(ve));
      if (Ae.length > 0) {
        let y = [],
          x = o.some((ie) => ie.gong === t),
          H = Ae.includes("朱雀入狱");
        f && oo.has(f) && !X && !de && !(x && H) && y.push(`吉门${f}`);
        let te = Q(a).filter((ie) => co.has(ie));
        for (let ie of te) go(ie, t, h, Ae, X) && y.push(`天盘${ie}奇`);
        f && S && !K && De(le[t], S) && y.push(`宫生门（${l}生${f}）`);
        let W =
          de ||
          X ||
          me("击刑").length > 0 ||
          me("入墓").length > 0 ||
          (Q(a).includes("戊") && (a.diPan.stem === "辛" || a.diPan.stem === "庚"));
        (m.god === "值符" || ta(a, e.zhiFu)) &&
          !W &&
          y.push(m.god === "值符" ? "值符神护持" : `值符星${e.zhiFu}护持`);
        let Xe = En(y);
        u.push({ gong: t, palaceName: l, badPatterns: Ae, rescueFactors: Xe, hasRescue: Xe.length > 0 });
      }
    }
    let s = k.globalConstraints.flatMap(({ flag: a, tags: t, text: l }) => {
      if (a) return e.specialConditions?.[a] ? [l] : [];
      let d = i.filter((m) => t?.includes(m)).join("、");
      return d ? [C(l, [d])] : [];
    });
    return { damagedGoodPalaces: o, badRescuePalaces: u, globalConstraints: s };
  }
  function Oe(e) {
    let { year: n, month: r, day: i, hour: o } = e.ganzhi,
      u = {
        jiuGongGe: e.jiuGongGe,
        zhiFu: e.zhiFu,
        zhiShi: e.zhiShi,
        yearGanZhi: n,
        monthGanZhi: r,
        dayGanZhi: i,
        dayStem: i[0],
        dayBranch: i[1],
        hourGanZhi: o,
        hourStem: o[0],
        hourBranch: o[1],
      },
      s = ca(u),
      a = [e.zhiFuLandingPalace, e.zhiShiLandingPalace].includes(e.horseStar.palace),
      t = ya({
        ...u,
        classicPatterns: s,
        activeGanZhi: o,
        voidPalaces: e.voidPalaces,
        horseStar: a ? e.horseStar : void 0,
        patternTags: e.patternTags,
        yearBranch: n[1],
        monthBranch: r[1],
        solarTerm: e.timeInfo.solarTerm,
        actualSolarTerm: e.timeInfo.solarTerm,
        epoch: e.timeInfo.epoch,
      }),
      l = Pa({ ...e, method: "zhuanpan" });
    return { combos: t, relations: l, classicPatterns: s };
  }
  var xa = {
    新中式宣纸: "Rice paper",
    清雅: "Light",
    玄青星盘: "Midnight",
    观澜阁: "Chinese Divination",
    测算: "Yi",
    我的信息: "My profile",
    编辑: "Edit",
    今日灵签: "Daily lot",
    今日未抽: "Ready to draw",
    命盘名片: "Chart card",
    填写生日后生成: "Add birthday first",
    运势打卡: "Check-in",
    今日运势: "Today’s outlook",
    宜: "Favor",
    忌: "Avoid",
    看自己: "Know yourself",
    命: "Life",
    八字全解: "BaZi chart",
    紫微斗数: "Zi Wei Dou Shu",
    看他人: "Relationships",
    感情合盘: "Love match",
    星座运势: "Horoscope",
    看结果: "Ask a question",
    六爻断事: "Liu Yao",
    你的: "Your",
    已生成: "is ready",
    "点击查看 ›": "View ›",
    每日黄历: "Almanac",
    年度运势: "Year ahead",
    姓名评分: "Name score",
    看面相: "Face reading",
    手相解读: "Palm reading",
    全部功能: "All tools",
    "‹ 返回首页": "‹ Home",
    生辰八字排盘: "BaZi · Four Pillars",
    选填: "Optional",
    出生日期历法: "Birth calendar",
    公历: "Gregorian",
    农历: "Lunar",
    时辰不详: "Birth time unknown",
    农历年: "Lunar year",
    月份: "Month",
    日期: "Day",
    闰月: "Leap month",
    阳历年份: "Gregorian year",
    出生分: "Birth minute",
    对应时辰: "Double hour",
    男: "Male",
    女: "Female",
    经度时差: "longitude correction",
    均时差: "equation of time",
    开始排盘测算: "Calculate BaZi",
    四柱命盘: "Four Pillars",
    原局刑冲合会害: "Natal stem and branch interactions",
    五行能量: "Five Elements",
    五行喜用: "Favorable elements",
    格局: "Chart pattern",
    月令: "Month ruler",
    透干: "Revealed stems",
    成破: "Outcome",
    "子平法 ·": "Ziping method ·",
    姓名与八字互参: "Name and BaZi",
    十神: "Ten Gods",
    神煞解析: "Shen Sha · Symbolic stars",
    大运流年: "Luck cycles",
    运势总览: "Overview",
    命格总评: "Chart overview",
    事业运势: "Career",
    学业运势: "Studies",
    姻缘感情: "Relationships",
    "感情月份问答：": "Love by month",
    财运分析: "Wealth",
    "财运月份问答：": "Money by month",
    健康调养: "Well-being",
    生成我的命盘图: "Create chart image",
    双人八字合盘: "Compare two BaZi charts",
    关系类型: "Relationship",
    "情侣/夫妻": "Partners",
    合作: "Colleagues",
    朋友: "Friends",
    亲子: "Parent and child",
    第一人: "Person A",
    公历日期: "Gregorian date",
    出生时间: "Birth time",
    出生城市: "Birth city",
    输入或选择城市: "Enter or choose a city",
    姓名: "Name",
    第二人: "Person B",
    查看合盘: "Compare charts",
    奇门遁甲: "Qi Men Dun Jia",
    所问何事: "Question",
    留空可直接看盘: "Leave blank to view the chart",
    现在: "Now",
    所问方位: "Direction",
    不限: "Any",
    东: "East",
    东南: "Southeast",
    南: "South",
    西南: "Southwest",
    西: "West",
    西北: "Northwest",
    北: "North",
    东北: "Northeast",
    排盘: "Cast chart",
    用神定位: "Significators",
    断语: "Reading",
    民俗参考: "For cultural interest",
    梅花易数: "Mei Hua · Plum Blossom",
    时间起卦: "Cast by time",
    报数: "Number",
    请输入正整数: "Enter a positive integer",
    报数起卦: "Cast by number",
    六爻铜钱摇卦: "Liu Yao · Six Lines",
    乾: "Qian",
    坤: "Kun",
    泰: "Tai",
    "准备摇卦...": "Ready to toss…",
    "摇卦（剩余": "Toss coins (",
    "次）": " left)",
    重新摇卦: "Start over",
    初爻: "Line 1",
    老阴: "Old yin",
    少阳: "Young yang",
    少阴: "Young yin",
    老阳: "Old yang",
    二爻: "Line 2",
    三爻: "Line 3",
    四爻: "Line 4",
    五爻: "Line 5",
    上爻: "Line 6",
    按录入装卦: "Build hexagram",
    卦象结果: "Hexagram reading",
    紫微简易运势: "Zi Wei · Star chart",
    年份: "Year",
    出生时: "Birth hour",
    分钟: "Minute",
    "经度（可选）": "Longitude (optional)",
    性别: "Sex",
    查看紫微运势: "Calculate Zi Wei",
    紫微命盘简析: "Zi Wei chart overview",
    姓名五行打分: "Name and Five Elements",
    请输入姓名: "Enter a Chinese name",
    开始评分: "Score name",
    姓名评分结果: "Name analysis",
    "📌 星座按": "📌 Signs use the",
    阳历: "Gregorian",
    日期划分: "calendar.",
    查看星座运势: "View horoscope",
    本周运势: "This week",
    万年历: "Calendar",
    日: "Sun",
    一: "Mon",
    二: "Tue",
    三: "Wed",
    四: "Thu",
    五: "Fri",
    六: "Sat",
    平安夜: "Christmas Eve",
    圣诞节: "Christmas",
    元旦: "New Year",
    吉时择吉: "Lucky hours",
    节日节气: "Solar terms",
    日期换算: "Convert date",
    重要日期: "Key dates",
    手动复制盘面: "Copy the chart manually",
    分: "pts",
    "幸运数字：": "Lucky number ·",
    "幸运方位：": "Lucky direction ·",
    "贵人方位：": "Helpful direction ·",
    "幸运颜色：": "Lucky colors ·",
    "📈 综合运势": "📈 Overview",
    "核心趋势：": "Trend ·",
    "具体表现：": "In practice ·",
    "💗 感情运势": "💗 Love",
    "目前单身：": "Single ·",
    "已有伴侣：": "With a partner ·",
    "💼 事业运势": "💼 Career",
    "状态：": "Outlook ·",
    "建议：": "Advice ·",
    "💰 财运运势": "💰 Finances",
    "🌿 健康运势": "🌿 Health",
    "🍊 今日水果": "🍊 Fruit of the day",
    "宜食：": "Suggested ·",
    每日黄历详查: "Daily almanac",
    天: "days",
    选择日期: "Choose a date",
    查看该日黄历: "View almanac",
    "✅ 今日宜": "✅ Favor",
    "❌ 今日忌": "❌ Avoid",
    "🔥 干支纳音": "🔥 Gan-Zhi · Na Yin",
    "⭐ 建星值日": "⭐ Day officer",
    "🐲 冲煞": "🐲 Clash and direction",
    "📜 彭祖百忌": "📜 Peng Zu taboos",
    "💰 财神方": "💰 Wealth",
    "😊 喜神方": "😊 Joy",
    "🙏 福神方": "🙏 Fortune",
    "📅 下一节气": "📅 Next solar term",
    今日时辰吉凶: "Today’s double hours",
    今日五行穿衣: "Colors to wear",
    今日为: "Today is",
    "日，日主五行属": " · Day element",
    "☯ 平稳（土）": "Matches today’s energy.",
    "⚠ 不宜（水）": "Traditionally worn for business discussions.",
    出生年份: "Birth year",
    今日出行分析: "Travel reading",
    阳历月份: "Month",
    阳历日期: "Day",
    时间校正: "Time correction",
    采用真太阳时: "Use true solar time",
    开始合婚测算: "Check compatibility",
    多模型评分维度: "Scoring dimensions",
    系统级关系分类: "Relationship type",
    多模型分析结果: "Model results",
    风险结构分析: "Potential challenges",
    地支互动模型: "Branch interactions",
    优势结构分析: "Strengths",
    现实建议系统: "Practical suggestions",
    从相册上传: "Upload photo",
    拍照: "Camera",
    面相照片预览: "Face preview",
    离线快测: "Offline reading",
    面相总论: "Face overview",
    "气色 · 神态": "Complexion and expression",
    "三停 · 面型": "Facial thirds and shape",
    五官详解: "Facial features",
    十二宫要览: "Twelve palaces",
    左手: "Left hand",
    点击上传左手: "Upload left palm",
    拍摄左手: "Photograph left palm",
    左手掌纹预览: "Left palm preview",
    右手: "Right hand",
    点击上传右手: "Upload right palm",
    拍摄右手: "Photograph right palm",
    右手掌纹预览: "Right palm preview",
    掌中总论: "Palm overview",
    "掌色 · 气血": "Color and vitality",
    四大主线详解: "Four major lines",
    七大掌丘: "Seven mounts",
    "✷ 特殊纹路": "✷ Special markings",
    先天后天合参: "Comparing both hands",
    综合断语与开运: "Reading and suggestions",
    周公解梦: "Dreams of Zhou Gong",
    查梦: "Search",
    常见梦速查: "Common dreams",
    掉牙: "Losing teeth",
    蛇: "Snake",
    水: "Water",
    捡钱: "Finding money",
    飞翔: "Flying",
    着火: "Fire",
    掉头发: "Hair loss",
    结婚: "Marriage",
    取消: "Cancel",
    查看更多: "Show more",
    八字命理: "BaZi",
    运程走势十年: "Ten-year outlook",
    六爻占卜: "Liu Yao",
    摇钱起卦断事: "Coin casting",
    时间或报数起卦: "Time or number",
    命宫主星简析: "Life Palace stars",
    五行五格打分: "Five Grids",
    本周运势速览: "This week",
    八字合婚: "Compatibility",
    关系模型评分: "Match score",
    双掌掌纹合参: "Both hands",
    合盘: "Compare charts",
    双人八字互参: "Two BaZi charts",
    时家拆补转盘: "Rotating chart",
    "查原文·读白话": "Original texts",
    我的: "Profile",
    生辰档案: "Birth profiles",
    新增档案: "Add profile",
    经度: "Longitude",
    可手动填写: "Enter manually",
    保存档案: "Save profile",
    "📜 测算历史": "📜 History",
    暂无历史记录: "No readings yet",
    清空全部历史: "Clear history",
    "ℹ 关于": "ℹ About",
    首页: "Home",
    更多: "More",
    提示: "Note",
    接口类型: "Provider",
    模型名称: "Model name",
    保存设置: "Save settings",
    "✕ 退出": "✕ Exit",
    海报预览: "Poster preview",
    关闭海报预览: "Close preview",
    海报: "Poster",
    "🎋 今日灵签": "🎋 Daily lot",
    "解签：": "Interpretation",
    "今日锦囊：": "Today’s advice",
    顺: "Smooth",
    阻: "Difficult",
    喜: "Happy",
    "🗓 重要节日": "🗓 Key dates",
    本卦: "Primary",
    互卦: "Nuclear",
    变卦: "Changed",
    手动录入完成: "Lines entered",
    世应: "Self / Other",
    六神: "Six spirits",
    六亲纳甲: "Kin & Na Jia",
    变爻: "Change",
    伏神: "Hidden",
    "💼 事业": "💼 Career",
    "💰 财运": "💰 Money",
    "💕 感情": "💕 Love",
    "🏥 健康": "🏥 Health",
    星座档案: "Sign profile",
    元素属性: "Element",
    守护星: "Ruling planet",
    象征符号: "Symbol",
    宫位类型: "Modality",
    性格特征: "Personality",
    "✅ 优点": "✅ Strengths",
    "⚠ 缺点": "⚠ Challenges",
    本周运势详解: "Weekly reading",
    "💕 爱情运势": "💕 Love",
    "🏥 健康运势": "🏥 Health",
    本月四周走势: "Four-week trend",
    星座配对: "Sign compatibility",
    "💚 最佳配对": "💚 Best matches",
    "💔 最差配对": "💔 Challenging matches",
    本周幸运信息: "Lucky details",
    "🎨 幸运颜色": "🎨 Color",
    "🔢 幸运数字": "🔢 Number",
    "🧭 幸运方位": "🧭 Direction",
    "📅 幸运日": "📅 Day",
    "💎 幸运宝石": "💎 Stone",
    "⭐ 综合运势": "⭐ Overall",
    天格: "Heaven",
    人格: "Person",
    地格: "Earth",
    外格: "Outer",
    总格: "Total",
    三才配置: "Three Talents",
    五行旺衰: "Element balance",
    十神关系: "Ten Gods",
    地支稳定: "Branch stability",
    格局同频: "Pattern alignment",
    时间动态: "Timing",
    "分类依据：": "Classification criteria",
    五行旺衰模型: "Element balance model",
    "结构描述：": "Structure",
    "关键变量：": "Key factors",
    "推理逻辑：": "Reasoning",
    十神关系模型: "Ten Gods model",
    结构格局模型: "Pattern model",
    "稳定期倾向：": "Steadier periods",
    "风险窗口期：": "Periods of caution",
    "模型结论：": "Model conclusion",
    三柱命盘: "Three Pillars",
    十二时辰: "Twelve hours",
    不详: "Unknown",
    三柱神煞: "Three-pillar stars",
    时辰: "Hour",
    时段: "Time span",
    月令印星生身: "The month’s Resource supports the Day Master.",
    日主通根有力: "The Day Master is firmly rooted.",
    三柱暂取: "Provisional (three pillars)",
    当前档案: "Active profile",
    删除: "Delete",
    "☯ 八字命理": "☯ BaZi",
    "↻ 重新测算": "↻ Recalculate",
    "💞 合婚配对": "💞 Compatibility",
    合婚: "Compatibility",
    "🔮 占卜起卦": "🔮 Divination",
    六爻: "Liu Yao",
    "🎋 每日小玩": "🎋 Daily activities",
    灵签: "Daily lot",
    "📋 其他记录": "📋 Other readings",
    星座: "Zodiac",
    六步看盘: "Six steps",
    原局刑冲: "Interactions",
    姓名与八: "Name and BaZi",
    生成海报: "Create poster",
    年柱: "Year",
    月柱: "Month",
    日柱: "Day",
    日主: "Day Master",
    时柱: "Hour",
    四柱神煞: "Symbolic stars by pillar",
    "六步看盘 ·": "Six steps ·",
    看气势笔记: "Balance notes",
    分强弱笔记: "Strength notes",
    找病药笔记: "Remedy notes",
    论原局笔记: "Natal chart notes",
    察大运笔记: "Luck cycle notes",
    找流年笔记: "Annual notes",
    "写下本步判断…": "Write your observations…",
    导出看盘笔记: "Export notes",
    手动复制笔记: "Copy notes manually",
    生肖: "Zodiac animal",
    八字: "BaZi",
    时间口径: "Time basis",
    月令边界: "Solar term boundaries",
    命宫: "Life Palace",
    身宫: "Body Palace",
    胎元: "Tai Yuan · Conception pillar",
    同党: "Support",
    异党: "Drain",
    身弱有根: "Weak but rooted",
    旺: "Peak",
    相: "Rising",
    休: "Rest",
    囚: "Bound",
    死: "Dormant",
    通根: "Rooted",
    藏干: "Hidden stems",
    结构: "Structure",
    日主通根: "The Day Master has roots.",
    印星护身: "Resource support",
    喜神: "Xi Shen · Favorable",
    次要帮助: "Secondary support",
    用神: "Yong Shen · Useful",
    帮助最大: "Primary support",
    忌神: "Ji Shen · Unfavorable",
    影响最坏: "Most adverse",
    仇神: "Chou Shen · Adverse",
    次坏影响: "Secondary challenge",
    闲神: "Xian Shen · Neutral",
    吉凶参半: "Mixed",
    "五行缺：": "Missing elements ·",
    无: "None",
    用神无力: "Weak useful element",
    调候用神: "Seasonal adjustment",
    格成待扶承财: "Formed · support needed to manage Wealth",
    月令取格: "Month-based pattern",
    "用神介绍：": "Useful element",
    大运排表: "Decade cycles",
    "【日主分析】": "Day Master analysis",
    "【格局简析】": "Pattern analysis",
    "【五行调候】": "Element balance",
    "【喜用神指导】": "Favorable elements",
    本命造以: "This chart favors",
    "为喜神、": "and uses",
    "✅ 推荐行业：": "✅ Suggested fields",
    "⚠ 不推荐：": "⚠ Less suited",
    身弱不担财: "Weak Day Master with a heavy Wealth load",
    赚得多花得多: "high earnings and spending",
    "【先天体质】": "Constitution",
    "【调养建议】": "Well-being tips",
    五行局: "Element cycle",
    "命宫 / 身宫": "Life / Body Palace",
    当前大限: "Current decade",
    真太阳时: "True solar time",
    紫微斗数命盘: "Zi Wei star chart",
    命宫主星: "Life Palace stars",
    当前大限落: "Current decade in",
    十年大限轴: "Decade timeline",
    火贪格: "Huo Tan · Fire and Desire",
    杀破狼: "Sha Po Lang · Three stars of change",
    武曲七杀: "Wu Qu and Qi Sha",
    天同天梁格: "Tian Tong and Tian Liang",
    天马入命: "Tian Ma in the Life Palace",
    辅弼同会: "Zuo Fu and You Bi together",
    魁钺同会: "Tian Kui and Tian Yue together",
    财与囚仇: "Cai Yu Qiu Chou · Wealth and constraint",
    四化: "Four Transformations",
    流年周期图: "Annual cycle chart",
    流年周期: "Annual cycles",
    流年周期趋势图: "Annual trend",
    月相: "Moon phase",
    "月相：": "Phase ·",
    周天星度图: "Star positions",
    周天星度: "Star positions",
    命盘示意: "Chart sketch",
    四化解析: "Interpreting the Four Transformations",
    命格综述: "Chart overview",
    本盘命宫在: "Life Palace in",
    "，身宫在": ", Body Palace in",
    "，属": ", element cycle",
    "，本年流年宫为": ", annual palace",
    星象性格: "Personality",
    星象良缘: "Love and marriage",
    星分财运: "Finances",
    官禄事业: "Career",
    健康概况: "Health",
    人际关系: "Relationships",
    人生轨迹: "Life stages",
    阶段主题: "Decade theme",
    虚岁: "Nominal age",
    干支: "Gan-Zhi",
    流年宫: "Annual palace",
    趋势: "Trend",
    分值: "Score",
    平稳: "Steady",
    顺势: "In flow",
    月序: "Month",
    流月宫: "Monthly palace",
    提示分: "Score",
    命格总结: "Summary",
    把优势变成作品: "Show your strengths",
    先稳现金流: "Keep cash flow steady",
    关系要有边界: "Set clear boundaries",
    用节律养状态: "Find a routine",
    甲: "Jia",
    乙: "Yi",
    丙: "Bing",
    丁: "Ding",
    戊: "Wu",
    己: "Ji",
    庚: "Geng",
    辛: "Xin",
    壬: "Ren",
    癸: "Gui",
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
    木: "Wood",
    火: "Fire",
    土: "Earth",
    金: "Metal",
    阴: "Yin",
    阳: "Yang",
    鼠: "Rat",
    牛: "Ox",
    虎: "Tiger",
    兔: "Rabbit",
    龙: "Dragon",
    马: "Horse",
    羊: "Goat",
    猴: "Monkey",
    鸡: "Rooster",
    狗: "Dog",
    猪: "Pig",
    比肩: "Peer",
    劫财: "Rob Wealth",
    食神: "Eating God",
    伤官: "Hurting Officer",
    偏财: "Indirect Wealth",
    正财: "Direct Wealth",
    七杀: "Seven Killings",
    正官: "Direct Officer",
    偏印: "Indirect Resource",
    正印: "Direct Resource",
    印星: "Resource",
    食伤: "Output",
    比劫: "Peers",
    财星: "Wealth",
    官星: "Authority",
    官杀: "Authority",
    印: "Resource",
    身强: "Strong",
    身弱: "Weak",
    中和: "Balanced",
    中和偏强: "Slightly strong",
    中和偏弱: "Slightly weak",
    从强格: "Follow strength",
    从弱格: "Follow weakness",
    从杀格: "Follow Power",
    从儿格: "Follow Output",
    从财格: "Follow Wealth",
    从势格: "Follow momentum",
    曲直格: "Qu Zhi · Wood",
    炎上格: "Yan Shang · Fire",
    稼穑格: "Jia Se · Earth",
    从革格: "Cong Ge · Metal",
    润下格: "Run Xia · Water",
    专旺格: "Dominant element",
    建禄格: "Jian Lu · Prosperity",
    阳刃格: "Yang Ren · Blade",
    化气格: "Transformation",
    从格: "Following pattern",
    成格: "Established",
    偏成待运引透: "Partial, awaiting a cycle",
    破格: "Broken",
    平常: "Ordinary",
    格神暗藏待透: "Hidden, awaiting emergence",
    轻度破格偏破: "Partly disrupted",
    破格有救意: "Possible recovery",
    破而复成: "Restored",
    天干: "Stem",
    地支: "Branch",
    日干: "Day stem",
    时干: "Hour stem",
    喜用: "Helpful",
    忌避: "Adverse",
    时柱不详: "Hour unknown",
    个人流日: "Daily reading",
    三柱估算: "Three-pillar estimate",
    正东: "East",
    正南: "South",
    正西: "West",
    正北: "North",
    中央: "Center",
    风: "Wind",
    水象: "Water",
    火象: "Fire",
    风象: "Air",
    土象: "Earth",
    基本宫: "Cardinal",
    固定宫: "Fixed",
    变动宫: "Mutable",
    白羊座: "Aries",
    金牛座: "Taurus",
    双子座: "Gemini",
    巨蟹座: "Cancer",
    狮子座: "Leo",
    处女座: "Virgo",
    天秤座: "Libra",
    天蝎座: "Scorpio",
    射手座: "Sagittarius",
    摩羯座: "Capricorn",
    水瓶座: "Aquarius",
    双鱼座: "Pisces",
    水星: "Mercury",
    金星: "Venus",
    火星: "Mars",
    木星: "Jupiter",
    土星: "Saturn",
    天王星: "Uranus",
    海王星: "Neptune",
    冥王星: "Pluto",
    月亮: "Moon",
    立春: "Spring Begins",
    雨水: "Rain Water",
    惊蛰: "Insects Awake",
    春分: "Spring Equinox",
    清明: "Clear and Bright",
    谷雨: "Grain Rain",
    立夏: "Summer Begins",
    小满: "Grain Buds",
    芒种: "Grain in Ear",
    夏至: "Summer Solstice",
    小暑: "Minor Heat",
    大暑: "Major Heat",
    立秋: "Autumn Begins",
    处暑: "End of Heat",
    白露: "White Dew",
    秋分: "Autumn Equinox",
    寒露: "Cold Dew",
    霜降: "Frost",
    立冬: "Winter Begins",
    小雪: "Light Snow",
    大雪: "Heavy Snow",
    冬至: "Winter Solstice",
    小寒: "Minor Cold",
    大寒: "Major Cold",
    建日: "Establish",
    除日: "Remove",
    满日: "Full",
    平日: "Balance",
    定日: "Settle",
    执日: "Hold",
    破日: "Break",
    危日: "Danger",
    成日: "Success",
    收日: "Receive",
    开日: "Open",
    闭日: "Close",
    青色: "Teal",
    绿色: "Green",
    红色: "Red",
    紫色: "Purple",
    黄色: "Yellow",
    棕色: "Brown",
    白色: "White",
    银色: "Silver",
    金色: "Gold",
    黑色: "Black",
    深蓝: "Navy",
    蓝色: "Blue",
    灰色: "Gray",
    吉: "Good",
    凶: "Poor",
    大吉: "Excellent",
    中吉: "Good",
    上吉: "Very good",
    小吉: "Fair",
    末吉: "Modest luck",
    上上: "Best",
    大凶: "Adverse",
    小凶: "Caution",
    平: "Neutral",
    次吉: "Good",
    招财: "Wealth",
    不宜: "Avoid",
    合日: "Day union",
    冲日: "Day clash",
    临日: "Same branch",
    三合: "Trine",
    刑害: "Conflict",
    祭祀: "Rites",
    修饰垣墙: "Wall repairs",
    平治道涂: "Road work",
    嫁娶: "Weddings",
    安葬: "Burials",
    动土: "Digging",
    栽种: "Planting",
    开市: "Opening a shop",
    剃头: "Haircuts",
    穿井: "Digging wells",
    余事勿取: "Avoid other activities",
    出行: "Travel",
    祈福: "Prayers",
    求嗣: "Prayers for children",
    开光: "Consecration",
    订盟: "Betrothal",
    纳采: "Proposals",
    交易: "Trade",
    立券: "Contracts",
    纳财: "Collecting payments",
    挂匾: "Signs",
    移徙: "Moving",
    入宅: "Moving in",
    安床: "Setting a bed",
    修造: "Repairs",
    纳畜: "Livestock",
    解除: "Release",
    扫舍: "Cleaning",
    破土: "Groundbreaking",
    启钻: "Opening a tomb",
    入殓: "Encoffining",
    移柩: "Moving a coffin",
    成服: "Mourning",
    除服: "End of mourning",
    诸事不宜: "Avoid major plans",
    馀事勿取: "Avoid other activities",
    "诸事不宜。": "Avoid major plans",
    上梁: "Setting beams",
    会亲友: "Visiting",
    沐浴: "Bathing",
    伐木: "Logging",
    作灶: "Stove work",
    求医: "Seeking care",
    治病: "Treatment",
    理发: "Haircuts",
    拆卸: "Demolition",
    斋醮: "Fasting rites",
    赴任: "Taking office",
    开仓: "Opening stores",
    置产: "Buying property",
    修坟: "Tomb repairs",
    立碑: "Memorials",
    盖屋: "Building",
    安门: "Doors",
    造车器: "Cart making",
    结网: "Net making",
    牧养: "Herding",
    捕捉: "Trapping",
    起基: "Foundations",
    裁衣: "Tailoring",
    经络: "Weaving",
    教牛马: "Training animals",
    春节: "Spring Festival",
    元宵节: "Lantern Festival",
    端午节: "Dragon Boat",
    七夕节: "Qixi",
    中秋节: "Mid-Autumn",
    重阳节: "Double Ninth",
    除夕: "Lunar New Year’s Eve",
    情人节: "Valentine’s Day",
    妇女节: "Women’s Day",
    植树节: "Arbor Day",
    愚人节: "April Fools’ Day",
    劳动节: "Labor Day",
    青年节: "Youth Day",
    儿童节: "Children’s Day",
    建党节: "Party Day",
    建军节: "Army Day",
    教师节: "Teachers’ Day",
    国庆节: "National Day",
    切换: "Switch",
    编辑档案: "Edit profile",
    修改生日: "Edit birthday",
    可生成专属名片: "Ready to create",
    保存图片: "Save image",
    查看完整命盘: "Full chart",
    已复制: "Copied",
    已复制到剪贴板: "Copied to clipboard",
    暂无: "None",
    未启用: "Off",
    再占一卦: "New reading",
    正位: "Upright",
    逆位: "Reversed",
    过去: "Past",
    现在的位置: "Present",
    未来: "Future",
    指引: "Guidance",
    障碍: "Obstacle",
    现状: "Situation",
    "六爻占卜完成！": "Six Lines ready",
    "计算中...": "Calculating…",
    "排盘中...": "Calculating…",
    "正在解读梦境…": "Reading your dream…",
    切换为当前档案: "Set as active",
    已保存档案: "Profile saved",
    已删除档案: "Profile deleted",
    已切换当前档案: "Profile switched",
    良好匹配倾向: "Good match",
    高度匹配倾向: "Strong match",
    中等匹配倾向: "Moderate match",
    一般匹配倾向: "Fair match",
    低匹配倾向: "Low compatibility",
    合婚配对: "Compatibility",
    生肖配对: "Animal signs",
    羊刃: "Yang Ren · Blade",
    驿马: "Yi Ma · Travel",
    德秀贵人: "De Xiu · Talent",
    空亡: "Kong Wang · Void",
    华盖: "Hua Gai · Canopy",
    将星: "Jiang Xing · General",
    灾煞: "Zai Sha · Adversity",
    金神: "Jin Shen · Metal",
    金舆: "Jin Yu · Carriage",
    劫煞: "Jie Sha · Rivalry",
    亡神: "Wang Shen · Loss",
    孤辰: "Gu Chen · Solitude",
    勾绞: "Gou Jiao · Entanglement",
    天德贵人: "Tian De · Virtue",
    月德贵人: "Yue De · Lunar virtue",
    太极贵人: "Tai Ji · Insight",
    禄神: "Lu Shen · Prosperity",
    天乙贵人: "Tian Yi · Patron",
    文昌贵人: "Wen Chang · Learning",
    桃花: "Tao Hua · Romance",
    红艳: "Hong Yan · Charm",
    魁罡: "Kui Gang · Resolve",
    国印贵人: "Guo Yin · Seal",
    天医: "Tian Yi · Healing",
    寡宿: "Gua Su · Solitude",
    天罗: "Tian Luo · Net",
    地网: "Di Wang · Net",
    学堂: "Xue Tang · Study",
    词馆: "Ci Guan · Letters",
    福星贵人: "Fu Xing · Fortune",
    天厨贵人: "Tian Chu · Kitchen",
    天喜: "Tian Xi · Joy",
    红鸾: "Hong Luan · Romance",
    孤鸾煞: "Gu Luan · Solitude",
    阴阳差错: "Yin Yang · Mismatch",
    疾厄: "Health",
    财帛: "Wealth",
    子女: "Children",
    夫妻: "Marriage",
    兄弟: "Siblings",
    父母: "Parents",
    福德: "Fortune",
    田宅: "Property",
    官禄: "Career",
    交友: "Friends",
    仆役: "Friends",
    迁移: "Travel",
    化禄: "Hua Lu · Prosperity",
    化权: "Hua Quan · Power",
    化科: "Hua Ke · Recognition",
    化忌: "Hua Ji · Challenge",
    禄: "Lu",
    权: "Quan",
    科: "Ke",
    忌星: "Ji",
    动: "Change",
    身: "Body",
    新月: "New moon",
    娥眉月: "Waxing crescent",
    峨眉月: "Waxing crescent",
    上弦: "First quarter",
    上弦月: "First quarter",
    盈凸月: "Waxing gibbous",
    满月: "Full moon",
    亏凸月: "Waning gibbous",
    下弦: "Last quarter",
    下弦月: "Last quarter",
    残月: "Waning crescent",
    观察: "Observation",
    符: "Star",
    使: "Gate",
    空: "Void",
    空亡宫: "Void palace",
    芮禽: "Rui + Qin",
    地: "Earth",
    上元: "Upper",
    中元: "Middle",
    下元: "Lower",
    坎一: "Kan 1",
    坤二: "Kun 2",
    震三: "Zhen 3",
    巽四: "Xun 4",
    中五: "Center 5",
    乾六: "Qian 6",
    兑七: "Dui 7",
    艮八: "Gen 8",
    离九: "Li 9",
    值符: "Zhi Fu",
    九天: "Jiu Tian",
    九地: "Jiu Di",
    玄武: "Xuan Wu",
    白虎: "Bai Hu",
    六合: "Liu He",
    太阴: "Tai Yin",
    螣蛇: "Teng She",
    腾蛇: "Teng She",
    太常: "Tai Chang",
    天蓬: "Tian Peng",
    天芮: "Tian Rui",
    天冲: "Tian Chong",
    天辅: "Tian Fu",
    天禽: "Tian Qin",
    天心: "Tian Xin",
    天柱: "Tian Zhu",
    天任: "Tian Ren",
    天英: "Tian Ying",
    开门: "Kai · Open",
    休门: "Xiu · Rest",
    生门: "Sheng · Life",
    伤门: "Shang · Injury",
    杜门: "Du · Block",
    景门: "Jing · View",
    死门: "Si · Death",
    惊门: "Jing · Fear",
    门迫: "Gate pressure",
    击刑: "Punishment",
    入墓: "Tomb",
    符使同宫: "Leaders together",
    马星: "Horse",
    星伏吟: "Repeating stars",
    门伏吟: "Repeating gates",
    星反吟: "Opposing stars",
    门反吟: "Opposing gates",
    三奇得吉门: "Three wonders meet a good gate",
    三奇得使: "Three wonders meet the envoy",
    宫生门: "Palace supports gate",
    门生宫: "Gate supports palace",
    青龙返首: "Returning Dragon",
    飞鸟跌穴: "Bird enters nest",
    青龙逃走: "Dragon escapes",
    荧入太白: "Mars meets Venus",
    朱雀投江: "Vermilion Bird dives",
    日奇入雾: "Sun in mist",
    白虎猖狂: "Tiger unleashed",
    太白入荧: "Venus meets Mars",
    螣蛇夭矫: "Coiling Serpent",
    贵人入狱: "Confined patron",
    天假: "Heavenly aid",
    飞干格: "Flying stem",
    织女寻牛: "Weaver seeks Oxherd",
    地罗遮蔽: "Earth net",
    蛇化为龙: "Serpent becomes dragon",
    天乙伏宫格: "Hidden Tian Yi",
    日干勃格: "Day stem obstruction",
    狱入天牢: "Celestial prison",
    干合荧惑: "Stem joins Mars",
    奇入朱雀: "Wonder meets Vermilion Bird",
    地刑玄武: "Xuan Wu punishment",
    小格: "Minor pattern",
    万事皆屯: "Early obstacles",
    青龙: "Qing Long",
    朱雀: "Zhu Que",
    勾陈: "Gou Chen",
    官鬼: "Authority",
    妻财: "Wealth",
    子孙: "Output",
    世: "Self",
    应: "Other",
    初: "1",
    上: "6",
    兑: "Dui",
    离: "Li",
    震: "Zhen",
    巽: "Xun",
    坎: "Kan",
    艮: "Gen",
    紫微: "Zi Wei",
    天机: "Tian Ji",
    太阳: "Tai Yang",
    武曲: "Wu Qu",
    天同: "Tian Tong",
    廉贞: "Lian Zhen",
    天府: "Tian Fu",
    贪狼: "Tan Lang",
    巨门: "Ju Men",
    天相: "Tian Xiang",
    天梁: "Tian Liang",
    破军: "Po Jun",
    左辅: "Zuo Fu",
    右弼: "You Bi",
    文昌: "Wen Chang",
    文曲: "Wen Qu",
    天魁: "Tian Kui",
    天钺: "Tian Yue",
    禄存: "Lu Cun",
    天马: "Tian Ma",
    擎羊: "Qing Yang",
    陀罗: "Tuo Luo",
    铃星: "Ling Xing",
    地空: "Di Kong",
    地劫: "Di Jie",
    咸池: "Xian Chi",
    解神: "Jie Shen",
    天空: "Tian Kong",
    天使: "Tian Shi",
    蜚廉: "Fei Lian",
    天官: "Tian Guan",
    截路: "Jie Lu",
    天刑: "Tian Xing",
    龙池: "Long Chi",
    天月: "Tian Yue",
    天才: "Tian Cai",
    封诰: "Feng Gao",
    月德: "Yue De",
    阴煞: "Yin Sha",
    八座: "Ba Zuo",
    天贵: "Tian Gui",
    天厨: "Tian Chu",
    天虚: "Tian Xu",
    恩光: "En Guang",
    旬空: "Void",
    天哭: "Tian Ku",
    天寿: "Tian Shou",
    台辅: "Tai Fu",
    天巫: "Tian Wu",
    天德: "Tian De",
    三台: "San Tai",
    破碎: "Po Sui",
    天伤: "Tian Shang",
    凤阁: "Feng Ge",
    天福: "Tian Fu",
    年解: "Nian Jie",
    天姚: "Tian Yao",
    截空: "Jie Kong",
    副旬: "Fu Xun",
    副截: "Fu Jie",
    大耗: "Da Hao",
    "🪪 命盘名片": "🪪 Chart card",
    "（寄干）": " (guest stem)",
    "（已变）": " (changed)",
    所问之事: "Your question",
    "（阳历）": "(Gregorian)",
    "。": ".",
    乾为天: "Qian · Creative",
    坤为地: "Kun · Receptive",
    水雷屯: "Zhun · Beginnings",
    山水蒙: "Meng · Inexperience",
    水天需: "Xu · Waiting",
    天水讼: "Song · Conflict",
    地水师: "Shi · Army",
    水地比: "Bi · Union",
    风天小畜: "Xiao Chu · Restraint",
    天泽履: "Lü · Treading",
    地天泰: "Tai · Peace",
    天地否: "Pi · Standstill",
    天火同人: "Tong Ren · Fellowship",
    火天大有: "Da You · Possession",
    地山谦: "Qian · Modesty",
    雷地豫: "Yu · Enthusiasm",
    泽雷随: "Sui · Following",
    山风蛊: "Gu · Repair",
    地泽临: "Lin · Approach",
    风地观: "Guan · Observation",
    火雷噬嗑: "Shi He · Biting through",
    山火贲: "Bi · Grace",
    山地剥: "Bo · Splitting",
    地雷复: "Fu · Return",
    天雷无妄: "Wu Wang · Innocence",
    山天大畜: "Da Chu · Taming",
    山雷颐: "Yi · Nourishment",
    泽风大过: "Da Guo · Excess",
    坎为水: "Kan · Water",
    离为火: "Li · Fire",
    泽山咸: "Xian · Influence",
    雷风恒: "Heng · Duration",
    天山遁: "Dun · Retreat",
    雷天大壮: "Da Zhuang · Power",
    火地晋: "Jin · Progress",
    地火明夷: "Ming Yi · Hidden light",
    风火家人: "Jia Ren · Family",
    火泽睽: "Kui · Opposition",
    水山蹇: "Jian · Obstruction",
    雷水解: "Xie · Release",
    山泽损: "Sun · Decrease",
    风雷益: "Yi · Increase",
    泽天夬: "Guai · Breakthrough",
    天风姤: "Gou · Encounter",
    泽地萃: "Cui · Gathering",
    地风升: "Sheng · Rising",
    泽水困: "Kun · Exhaustion",
    水风井: "Jing · Well",
    泽火革: "Ge · Change",
    火风鼎: "Ding · Vessel",
    震为雷: "Zhen · Thunder",
    艮为山: "Gen · Mountain",
    风山渐: "Jian · Gradual progress",
    雷泽归妹: "Gui Mei · Marrying maiden",
    雷火丰: "Feng · Abundance",
    火山旅: "Lü · Traveler",
    巽为风: "Xun · Wind",
    兑为泽: "Dui · Lake",
    风水涣: "Huan · Dispersion",
    水泽节: "Jie · Limits",
    风泽中孚: "Zhong Fu · Inner truth",
    雷山小过: "Xiao Guo · Small excess",
    水火既济: "Ji Ji · Completion",
    火水未济: "Wei Ji · Before completion",
    海中金: "Sea Gold",
    炉中火: "Furnace Fire",
    大林木: "Forest Wood",
    路旁土: "Roadside Earth",
    剑锋金: "Sword Metal",
    山头火: "Hilltop Fire",
    涧下水: "Ravine Water",
    城头土: "City Wall Earth",
    白蜡金: "Wax Metal",
    杨柳木: "Willow Wood",
    泉中水: "Spring Water",
    屋上土: "Roof Earth",
    霹雳火: "Lightning Fire",
    松柏木: "Pine Wood",
    长流水: "Flowing Water",
    沙中金: "Sand Gold",
    山下火: "Hillside Fire",
    平地木: "Plain Wood",
    壁上土: "Wall Earth",
    金箔金: "Gold Leaf",
    覆灯火: "Lamp Fire",
    天河水: "Sky River",
    大驿土: "Post Road Earth",
    钗钏金: "Jewelry Metal",
    桑柘木: "Mulberry Wood",
    大溪水: "Stream Water",
    沙中土: "Sandy Earth",
    天上火: "Sky Fire",
    石榴木: "Pomegranate Wood",
    大海水: "Ocean Water",
    "静卦，无变爻": "No changing lines",
    年月日时起卦法: "Date and hour",
    数字起卦法: "Number method",
    月建: "Month",
    日辰: "Day",
    体: "Subject",
    用: "Influence",
    体克用: "Subject controls influence",
    用克体: "Influence controls subject",
    用生体: "Influence supports subject",
    体生用: "Subject supports influence",
    体用比和: "Same element",
    比肩格: "Peer pattern",
    杂气比肩格: "Mixed Qi · Peer",
    劫财格: "Rob Wealth pattern",
    杂气劫财格: "Mixed Qi · Rob Wealth",
    食神格: "Eating God pattern",
    杂气食神格: "Mixed Qi · Eating God",
    伤官格: "Hurting Officer pattern",
    杂气伤官格: "Mixed Qi · Hurting Officer",
    偏财格: "Indirect Wealth pattern",
    杂气偏财格: "Mixed Qi · Indirect Wealth",
    正财格: "Direct Wealth pattern",
    杂气正财格: "Mixed Qi · Direct Wealth",
    七杀格: "Seven Killings pattern",
    杂气七杀格: "Mixed Qi · Seven Killings",
    正官格: "Direct Officer pattern",
    杂气正官格: "Mixed Qi · Direct Officer",
    偏印格: "Indirect Resource pattern",
    杂气偏印格: "Mixed Qi · Indirect Resource",
    正印格: "Direct Resource pattern",
    杂气正印格: "Mixed Qi · Direct Resource",
    正月: "Month 1",
    二月: "Month 2",
    三月: "Month 3",
    四月: "Month 4",
    五月: "Month 5",
    六月: "Month 6",
    七月: "Month 7",
    八月: "Month 8",
    九月: "Month 9",
    十月: "Month 10",
    冬月: "Month 11",
    腊月: "Month 12",
    初一: "1",
    初二: "2",
    初三: "3",
    初四: "4",
    初五: "5",
    初六: "6",
    初七: "7",
    初八: "8",
    初九: "9",
    初十: "10",
    十一: "11",
    十二: "12",
    十三: "13",
    十四: "14",
    十五: "15",
    十六: "16",
    十七: "17",
    十八: "18",
    十九: "19",
    二十: "20",
    廿一: "21",
    廿二: "22",
    廿三: "23",
    廿四: "24",
    廿五: "25",
    廿六: "26",
    廿七: "27",
    廿八: "28",
    廿九: "29",
    三十: "30",
    周日: "Sun",
    周一: "Mon",
    周二: "Tue",
    周三: "Wed",
    周四: "Thu",
    周五: "Fri",
    周六: "Sat",
    子时: "Zi hour",
    丑时: "Chou hour",
    寅时: "Yin hour",
    卯时: "Mao hour",
    辰时: "Chen hour",
    巳时: "Si hour",
    午时: "Wu hour",
    未时: "Wei hour",
    申时: "Shen hour",
    酉时: "You hour",
    戌时: "Xu hour",
    亥时: "Hai hour",
    "空 马": "Void / Horse",
    "符 使": "Star / Gate",
    多云: "Cloudy",
    今日: "Today",
    点选: "Choose",
    "本卦：": "Primary ·",
    今日已抽: "Drawn",
    命宫无主星: "No major star in the Life Palace",
    无主星: "No major star",
    宫位: "Palace",
    已保存: "Saved",
    三方四正: "Palace triad and opposite",
    流年: "Annual",
    大限: "Decade",
    流月: "Monthly",
    主星: "Major stars",
    紫微入命: "Zi Wei in the Life Palace",
    紫府同宫: "Zi Wei and Tian Fu together",
    三奇加会: "Three Wonders",
    机月同梁: "Ji Yue Tong Liang",
    日月同宫: "Sun and Moon together",
    武贪格: "Wu Qu and Tan Lang",
    双禄朝垣: "Twin prosperity",
    当前: "Current",
    "正在排盘…": "Calculating…",
    同支结构: "Shared branches",
    相合结构: "Combinations",
    冲刑害破结构: "Conflicts",
    年: "Year",
    月: "Month",
    时: "Hour",
    三柱: "Three pillars",
    四柱: "Four pillars",
    时柱不计: "Hour omitted",
    原文断语: "Original passage",
    梦例原文: "Original account",
    白话解读: "Modern Chinese reading",
    第二人给第一人: "B supports A",
    第一人给第二人: "A supports B",
    五行互补: "Element balance",
    日主生克与十神: "Day Masters and Ten Gods",
    跨盘刑冲合会害: "Cross-chart interactions",
    双向喜用覆盖: "Two-way support",
    单向喜用覆盖: "One-way support",
    双向互补: "Mutual support",
    单向互补: "One-way support",
    互补有限: "Limited support",
    无明显互补: "No clear support",
    年柱不详: "Year unknown",
    天乙飞宫格: "Tian Yi flying palace",
    伏干格: "Hidden stem",
    玉女守门: "Jade Maiden guards the gate",
    天辅时: "Tian Fu hour",
    五合时: "Five unions",
    岁格: "Year pattern",
    月格: "Month pattern",
    时格: "Hour pattern",
    岁干勃格: "Year stem blockage",
    月干勃格: "Month stem blockage",
    时干勃格: "Hour stem blockage",
    勃格: "Obstruction",
    格勃: "Reversed obstruction",
    日奇得使: "Sun meets envoy",
    月奇得使: "Moon meets envoy",
    星奇得使: "Star meets envoy",
    三奇游六仪: "Wonders among six stems",
    宝鉴三奇得使: "Three Wonders with envoy",
    真诈: "Zhen Zha · Strategy",
    重诈: "Chong Zha · Strategy",
    休诈: "Xiu Zha · Strategy",
    相佐: "Mutual aid",
    日奇伏刑: "Sun under restraint",
    奇仪得顺: "Aligned stems",
    奇仪相佐: "Stems in support",
    阴中返阳: "Yang within Yin",
    日奇受刑: "Sun under pressure",
    日入天网: "Sun in the net",
    月奇浮云: "Moon in clouds",
    月奇勃格: "Moon obstruction",
    火孛入刑: "Fire under restraint",
    月精合佑: "Moon protection",
    孛乱来临: "Disorder",
    华盖孛师: "Canopy and comet",
    为人遁: "Human concealment",
    加中复奇: "Returning wonder",
    奇入太阴: "Wonder meets the Moon",
    青龙得光: "Dragon finds light",
    火入勾神: "Fire meets Gou Shen",
    朱雀入狱: "Confined bird",
    丁壬化木: "Ding and Ren form Wood",
    青龙入云: "Dragon in clouds",
    青龙耀明: "Shining dragon",
    青龙出地: "Emerging dragon",
    青龙符格: "Dragon and chief",
    青龙失惊: "Startled dragon",
    青龙网罗: "Dragon in net",
    青龙华盖: "Dragon canopy",
    墓入不明: "Obscured tomb",
    孛师: "Comet",
    奇入墓: "Wonder in tomb",
    伏格青龙: "Hidden dragon",
    地户逢鬼: "Spirit at earth gate",
    刑格返名: "Return under restraint",
    魂神入墓: "Spirit in tomb",
    刑网高张: "Net of restraints",
    日合六格: "Sun and six patterns",
    亭亭: "Ting Ting",
    刑青龙格: "Restrained dragon",
    刑格: "Restraint",
    太白: "Tai Bai · Venus",
    干格白虎: "Stem and tiger",
    大格: "Major pattern",
    狱神入奇: "Prison meets wonder",
    龙困遭伤: "Wounded dragon",
    刑狱之格: "Confinement",
    白虎伤格: "Wounded tiger",
    狱入自刑: "Self-restraint",
    蛇入狱刑: "Confined serpent",
    直格华盖: "Canopy pattern",
    小蛇: "Small serpent",
    蛇入冶炉: "Serpent in furnace",
    干合蛇刑: "Serpent restraint",
    蛇凶入狱: "Serpent in prison",
    太白骑蛇: "Venus rides serpent",
    螣蛇格干: "Serpent blocks stem",
    地网四张: "Earth net",
    螣蛇飞空: "Flying serpent",
    华盖逢星: "Canopy meets star",
    盖遇孛师: "Canopy meets comet",
    罗网青龙: "Dragon caught in net",
    华盖地户: "Canopy at earth gate",
    大格飞名: "Flying fame",
    复见螣蛇: "Serpent returns",
    天网四张: "Heavenly net",
    木入金乡: "Wood enters Metal",
    火入水乡: "Fire enters Water",
    天遁: "Heaven escape",
    神遁: "Divine escape",
    虎遁: "Tiger escape",
    地遁: "Earth escape",
    鬼遁: "Spirit escape",
    龙遁: "Dragon escape",
    风遁: "Wind escape",
    云遁: "Cloud escape",
    人遁: "Human escape",
    地假: "Earth aid",
    人假: "Human aid",
    物假: "Material aid",
    鬼假: "Spirit aid",
    神假: "Divine aid",
    本命盘: "Natal chart",
    高匹配倾向: "High compatibility",
    需磨合倾向: "Needs adjustment",
    互补型系统: "Complementary",
    协同型系统: "Cooperative",
    羊刃格: "Yang Ren · Blade",
    十神分析: "Ten Gods",
    手动复制: "Copy manually",
    天地: "Heaven and Earth",
    出生时间不详: "Time unknown",
    时辰未知: "Time unknown",
    档案已保存: "Profile saved",
    请选择出生小时: "Choose a birth hour",
    请核对农历年份: "Check the lunar year",
    该月没有这一天: "This day does not exist in the selected month",
    "八字排盘完成！": "BaZi chart ready",
    "摇卦完成！": "Cast complete",
    字: "Heads",
    背: "Tails",
    已保存到本机: "Saved locally",
    复制解读: "Copy reading",
    解读已复制: "Reading copied",
    重新生成: "Regenerate",
    请先上传照片: "Upload a photo first",
    请上传图片文件: "Choose an image",
    照片已上传: "Photo uploaded",
    历史已清空: "History cleared",
    "请输入姓名！": "Enter a name",
    请先完成排盘: "Calculate the chart first",
    "正在生成海报…": "Creating poster…",
    首卦: "Root",
    一世: "Stage 1",
    二世: "Stage 2",
    三世: "Stage 3",
    四世: "Stage 4",
    五世: "Stage 5",
    游魂: "Wandering soul",
    归魂: "Returning soul",
    同类: "Same element",
    我生: "Generates",
    生我: "Receives support",
    我克: "Controls",
    克我: "Controlled by",
    同柱伏吟: "Repeated pillar",
    地支同支: "Same branch",
    天干同干: "Same stem",
    相刑: "Penalty",
    相破: "Break",
    六害: "Harm",
    六冲: "Clash",
    天克地冲: "Stem and branch clash",
    天干五合: "Stem combination",
    天干相冲: "Stem clash",
    未收录: "Not in dictionary",
    无记录: "No records",
    切换档案: "Switch profile",
    保存修改: "Save changes",
    返回首页: "Home",
    生成名片: "Create card",
    与: "and",
    宜补益: "Support",
    "左手已就绪 ✓": "Left palm ready ✓",
    "右手已就绪 ✓": "Right palm ready ✓",
    日主与月令: "Day Master and month",
    "顺势·吉": "Favorable",
    "冲动·慎": "Caution",
    "渐进·顺": "Progress",
    "守成·平": "Steady",
    长生: "Chang Sheng · Growth",
    冠带: "Guan Dai · Maturity",
    临官: "Lin Guan · Office",
    帝旺: "Di Wang · Peak",
    衰: "Shuai · Decline",
    病: "Bing · Illness",
    墓: "Mu · Tomb",
    绝: "Jue · End",
    胎: "Tai · Embryo",
    养: "Yang · Nurture",
  };
  var rn = {
    ...xa,
    旺: "in season",
    相: "supported",
    休: "resting",
    囚: "confined",
    死: "depleted",
    中五: "Center 5",
    中央: "Center",
    正北: "North",
    正西: "West",
    正东: "East",
    正南: "South",
    天辅时别传: "Alternate Tian Fu hour",
    伏吟: "Repetition",
    反吟: "Reversal",
    门迫: "Gate pressure",
    马星: "Travel Horse",
    击刑: "Penalty",
    入墓: "Entombment",
    开门: "Open",
    休门: "Rest",
    生门: "Life",
    伤门: "Injury",
    杜门: "Seclusion",
    景门: "Display",
    死门: "Death",
    惊门: "Alarm",
    值符: "Chief",
    九天: "Heavens",
    九地: "Earths",
    螣蛇: "Serpent",
    白虎: "Tiger",
    六合: "Harmony",
    太阴: "Moon",
    玄武: "Warrior",
    吉格逢空: "Support in void",
    三吉聚气: "Support cluster",
    三凶集结: "Pressure cluster",
    吉凶混杂: "Mixed signals",
    三奇齐升: "Three Wonders rise",
    三奇齐困: "Three Wonders blocked",
    遁格返首叠加: "Return and retreat",
    白虎助凶: "Tiger adds pressure",
    主客互攻: "Clashing roles",
    阴德相扶: "Quiet support",
    伏吟带凶: "Stalled under pressure",
    反吟翻覆: "Reversal under pressure",
    迫上加凶: "Compounded pressure",
    吉门三奇: "Wonders with a helpful gate",
    静中藏动: "Movement in stillness",
    动荡翻滚: "Movement and reversal",
    青龙返首利主: "Dragon favors host",
    飞鸟跌穴利客: "Bird favors guest",
    飞鸟会生门: "Bird at Life",
    朱雀投江利主: "Red Bird favors host",
    螣蛇夭矫宜守: "Serpent favors caution",
    螣蛇迁戊己: "Serpent shifts to Wu and Ji",
    白虎会开惊: "Tiger with Open or Alarm",
    白虎逢休门: "Tiger at Rest",
    丁壬逢伤杜: "Ding and Ren under strain",
    丁壬生门利遁: "Ding and Ren at Life",
    "天辅时（别传）": "Tian Fu hour (variant)",
    奇仪相佐: "Complementary stems",
    宫生门: "Palace feeds gate",
    门生宫: "Gate feeds palace",
  };
  function at(e) {
    return e
      ? rn[e]
        ? rn[e]
        : e.endsWith("临吉门")
          ? at(e.slice(0, -3)) + " with a helpful gate"
          : /^[日月星]奇(入墓|受制|得使)$/.test(e)
            ? { 日: "Sun", 月: "Moon", 星: "Star" }[e[0]] +
              " " +
              { 入墓: "in storage", 受制: "restrained", 得使: "meets envoy" }[e.slice(2)]
            : /^[乙丙丁]奇升殿$/.test(e)
              ? rn[e[0]] + " ascends"
              : /^.(入墓|击刑)$/.test(e)
                ? rn[e[0]] + " " + rn[e.slice(1)]
                : e
      : "";
  }
  var fe = {
      开门: [
        "有公开接洽之意，先找到能拍板的人。",
        "Open a conversation with the person who can decide.",
      ],
      生门: ["取积累之象，先看手上有什么能接着用。", "Take stock of resources you can build on."],
      休门: ["宜缓和关系，给彼此留出回复时间。", "Ease the pace and leave time for a reply."],
      伤门: [
        "主动争取也容易有摩擦，先说清边界。",
        "Initiative can bring friction. Agree on limits first.",
      ],
      杜门: ["消息未通，先找出哪一步缺资料或许可。", "Look for missing information or permission."],
      景门: ["重呈现与文书，展示前再核一遍细节。", "Review details before presenting your work."],
      死门: ["取收束之象，先处理未完的旧事。", "Close unfinished work before opening a new thread."],
      惊门: ["消息容易引起波动，先核对原话。", "Check the original wording before reacting to news."],
      天蓬: ["敢试也易冒进，先定退出条件。", "Set limits before experimenting."],
      天芮: ["提醒回看积留的问题。", "Revisit a recurring problem."],
      天冲: ["行动快，动手前确认顺序。", "Check the order of steps before acting quickly."],
      天辅: ["重学习与辅佐，适合请人复核。", "Seek feedback from someone experienced."],
      天禽: ["居中协调，留意各方衔接。", "Coordinate the handoff between people."],
      天心: ["重判断，列明取舍标准。", "Write down how you will choose."],
      天柱: ["言语易有分歧，约定统一说法。", "Resolve disagreements over wording."],
      天任: ["贵在持续，确认谁能长期负责。", "Identify who can sustain the effort."],
      天英: ["重声誉与表现，保留实证。", "Keep evidence behind public claims."],
      值符: ["看主事人能否协调资源。", "Check whether the lead can coordinate resources."],
      螣蛇: ["想象易添枝节，把猜想和事实分开。", "Separate assumptions from observations."],
      太阴: ["细节宜私下核实。", "Confirm sensitive details in private."],
      六合: ["重牵线与合意，核对双方理解。", "Check that both parties share the same understanding."],
      白虎: ["气势急，交涉时给对方留余地。", "Leave room for negotiation under pressure."],
      玄武: ["信息有隐处，查源头和记录。", "Trace incomplete information to its source."],
      九地: ["宜稳住基础，逐项落实。", "Secure the basics one step at a time."],
      九天: ["宜放宽视野，再估所需时间。", "Consider a wider scope and estimate the time it needs."],
    },
    We = {
      general: [
        "综合",
        "Overview",
        ["hour", "chief", "gate"],
        "时干看事情，符使分看主事人与落实途径。先把下一步交给具体的人。",
        "Read the hour for the issue, the chief for leadership and the lead gate for action. Assign the next step.",
      ],
      career: [
        "事业",
        "Career",
        ["开门", "chief"],
        "开门看机会，值符看决策。先问清岗位权限，再准备能说明能力的成果。",
        "Open represents opportunity and the chief represents authority. Check the scope of the role and prepare a work sample.",
      ],
      money: [
        "财务",
        "Resources",
        ["生门", "戊"],
        "生门看增益，戊看已有资源。把已到账和待确认的部分分开记录。",
        "Life represents growth and Wu existing resources. Record confirmed and pending amounts separately.",
      ],
      love: [
        "感情",
        "Relationships",
        ["六合", "乙", "庚"],
        "六合看双方联结，乙庚作两方旁参。找一件具体的事，听听彼此的期待。",
        "Harmony represents connection. Yi and Geng stand for two perspectives. Ask what each person wants in a specific situation.",
      ],
      study: [
        "学业",
        "Study",
        ["天辅", "景门"],
        "天辅看学习方法，景门看答卷呈现。用一次限时练习区分知识盲点和表达失误。",
        "Tian Fu represents learning and Display the submitted work. Use a timed exercise to separate gaps in knowledge from presentation errors.",
      ],
      travel: [
        "出行",
        "Travel",
        ["horse", "开门", "景门"],
        "驿马看动向，开门看通路，景门看票证。核准出发时间和转乘地点。",
        "The Horse marks movement, Open the route and Display the documents. Verify times and transfer points.",
      ],
      social: [
        "合作",
        "Partnership",
        ["六合", "chief", "玄武"],
        "六合看协作，值符看分工，玄武提醒信息缺口。把交付标准写进双方能看到的记录。",
        "Harmony points to teamwork, the chief to accountability and the Warrior to missing facts. Document shared criteria for delivery.",
      ],
      lost: [
        "失物",
        "Lost items",
        ["hour", "玄武", "六合"],
        "时干代物，玄武看隐处，六合看交接。按最后一次确认的时间倒推经手人和存放处。",
        "Use the hour for the item, Warrior for hidden places and Harmony for handoffs. Retrace the last confirmed sighting.",
      ],
    },
    Ta = {
      同宫: [
        "日时同宫",
        "Shared palace",
        "人和事落在一处。先分清自己能改变什么，哪些条件还要等别人确认。",
        "Separate what you control from what still needs confirmation.",
      ],
      比和: [
        "日时比和",
        "Matching elements",
        "两宫同气，容易有共同点。先约定一个双方都能接受的目标。",
        "Shared ground can help. Agree on a goal both sides accept.",
      ],
      生: [
        "日宫生时宫",
        "Day feeds hour",
        "问者一方要多投入。先算清愿意花多少时间，再答应交期。",
        "The effort falls on you. Budget your time before promising a deadline.",
      ],
      被生: [
        "时宫生日宫",
        "Hour feeds day",
        "事情一方有回助之象。先确认可以借用的资源何时到位。",
        "The situation may offer support. Check when it will be available.",
      ],
      克: [
        "日宫克时宫",
        "Day checks hour",
        "问者有主导之象。先试一小步，听到反馈再扩大范围。",
        "You may have room to steer. Test a small change and listen for feedback.",
      ],
      被克: [
        "时宫克日宫",
        "Hour checks day",
        "外部条件牵制较多。先找出不能改的限制，再调整自己的计划。",
        "Identify fixed constraints before revising your plan.",
      ],
    };
  var O = (e) => e.filter(Boolean).join(" · "),
    Le = (e) => [...new Set(e)],
    ho = /[\u3400-\u9fff]/,
    Rn = {
      三奇齐升: [
        "乙丙丁各得其位。把协商、展示和文书分给合适的人。",
        "Yi, Bing and Ding each rise. Match negotiation, presentation and drafting to different strengths.",
      ],
      三奇齐困: [
        "三奇同时受阻，先处理各环节共有的限制。",
        "All three Wonders face constraints. Look for a shared bottleneck.",
      ],
      遁格返首叠加: [
        "遁格与返首或跌穴并见，先安顿好能承接的地方。",
        "A retreat coincides with a returning Dragon or Bird. Secure a place to regroup.",
      ],
      白虎助凶: [
        "白虎猖狂又遇紧张的门神组合，宜暂缓交锋。",
        "Tiger pressure meets a difficult gate and deity. Pause the dispute.",
      ],
      主客互攻: [
        "丙庚互加，双方各有坚持。请中间人复述两边的条件。",
        "Bing and Geng trade places. Ask a mediator to restate each position.",
      ],
      阴德相扶: [
        "玉女守门与人遁或地遁并见，先私下征询意见。",
        "The Jade Maiden meets a retreat. Seek advice in private first.",
      ],
      伏吟带凶: [
        "伏吟遇阻，重复同一步前先查旧问题。",
        "Repetition meets resistance. Review old problems before retrying.",
      ],
      反吟翻覆: [
        "反吟又受牵制，给回调留时间。",
        "Reversal meets resistance. Leave time to revise the plan.",
      ],
      迫上加凶: [
        "门克宫又见不利门神，先缩小尝试范围。",
        "Gate pressure coincides with difficult signs. Reduce the scope of a test.",
      ],
      吉门三奇: [
        "吉门吉神与奇得使相逢，可先借助已有联系。",
        "A favorable gate and deity join a Wonder with its envoy. Start with existing contacts.",
      ],
      青龙返首利主: [
        "以主方作参照，先稳住原有安排。",
        "Read from the host position. Protect existing arrangements.",
      ],
      飞鸟跌穴利客: [
        "从来访一方看，先确认对方有意接洽。",
        "From the guest position, confirm that the host welcomes contact.",
      ],
      飞鸟会生门: [
        "飞鸟跌穴又临生门，核实新机会所需的资源。",
        "The Bird meets Life. Check the resources a new opportunity requires.",
      ],
      朱雀投江利主: [
        "从接收方看，重要消息宜回读确认。",
        "From the receiving side, read back important messages.",
      ],
      螣蛇夭矫宜守: [
        "癸加丁，消息易变，先保留原方案。",
        "Gui over Ding suggests changing messages. Keep the original plan available.",
      ],
      螣蛇迁戊己: [
        "螣蛇夭矫再参戊己两宫，复看备选位置。",
        "Compare the Wu and Ji palaces as alternative positions.",
      ],
      白虎会开惊: [
        "辛加乙又逢开惊，公开交涉前先确认底线。",
        "Xin over Yi with Open or Alarm. Agree on limits before public discussion.",
      ],
      白虎逢休门: [
        "辛加乙又逢休门，给僵局留些缓和时间。",
        "Rest joins Xin over Yi. Allow time for tension to ease.",
      ],
      丁壬逢伤杜: [
        "丁壬虽合，伤杜提示另有摩擦或阻隔。",
        "Ding and Ren combine, but Injury or Seclusion can complicate agreement.",
      ],
      丁壬生门利遁: [
        "丁壬相合又逢生门，适合先把后备条件备好。",
        "Life joins Ding and Ren. Prepare a fallback.",
      ],
      门迫: [
        "门的五行克落宫。现有做法与环境抵触，先改做法再试。",
        "The gate checks its palace. Adjust the approach to fit the setting.",
      ],
      星伏吟: [
        "九星各归原位。回顾上次停在哪里，再看条件有无变化。",
        "Stars return home. Check what has changed since the last attempt.",
      ],
      门伏吟: [
        "八门各守原位。沿用旧办法前先复盘。",
        "Gates return home. Review the old routine before repeating it.",
      ],
      星反吟: [
        "九星转到对宫。立场有变时，给彼此留出重谈的余地。",
        "Stars face their home palaces. Leave room to renegotiate.",
      ],
      门反吟: [
        "门落对宫。路径可能反复，准备一条替代路线。",
        "Gates face their homes. Keep an alternative route.",
      ],
      马星: [
        "驿马主动。确认交接人和时间，留意临时变化。",
        "The Horse symbolizes movement. Reconfirm the handoff and time.",
      ],
      符使同宫: [
        "值符星和值使门同落一宫。找出既能决定又能执行的人。",
        "The chief and lead gate coincide. Identify who can decide and act.",
      ],
      三奇得吉门: [
        "乙丙丁之一与开休生之一同宫。借现有通路试行。",
        "A Wonder meets Open, Rest or Life. Test an existing opportunity.",
      ],
      吉格逢空: [
        "有可取之处但条件还悬着。把承诺落实到具体时间。",
        "Support meets a void. Confirm when a promise can be fulfilled.",
      ],
      吉凶混杂: [
        "分开看助力和阻力，先验证阻力能否解除。",
        "Check what might block the available support.",
      ],
      三吉聚气: [
        "同宫多重助力，先试最容易落实的一项。",
        "Several supportive patterns coincide. Test the most accessible one.",
      ],
      三凶集结: [
        "多项牵制叠在一处。先解决最影响进度的一项。",
        "Several constraints coincide. Address the largest bottleneck first.",
      ],
      静中藏动: [
        "伏吟与驿马并见。大体未变，细节仍可能要调整。",
        "Repetition meets the Horse. Check details even if the plan holds.",
      ],
      动荡翻滚: [
        "反吟与驿马并见。确认变更后再行动。",
        "Reversal meets the Horse. Confirm changes before acting.",
      ],
      青龙返首: [
        "戊加丙，以已有基础接应新机会。先找熟悉流程的人。",
        "Wu over Bing. Build on an existing connection.",
      ],
      飞鸟跌穴: [
        "丙加戊，取归巢之象。先确认机会能落到何处。",
        "Bing over Wu. Identify a concrete home for an opportunity.",
      ],
      朱雀投江: [
        "丁加癸，防消息遗失。重要约定留一份书面记录。",
        "Ding over Gui. Keep a written record of agreements.",
      ],
      螣蛇夭矫: [
        "癸加丁，消息容易被误解。先请对方复述关键安排。",
        "Gui over Ding. Clarify messages before acting.",
      ],
      白虎猖狂: [
        "辛加乙，强硬容易伤及协商。列出可退让的条件。",
        "Xin over Yi. List negotiable points before taking a firm stance.",
      ],
      青龙逃走: [
        "乙加辛，柔遇刚制。先确认手边资源能否留住。",
        "Yi over Xin. Check which resources will stay available.",
      ],
      入墓: [
        "取收藏之象，核实尚未公开的条件。",
        "The stem enters storage. Look for a condition that has yet to surface.",
      ],
      击刑: [
        "取牵制之象，先检查流程中相互冲突的要求。",
        "A stem meets its penalty palace. Check for conflicting requirements.",
      ],
      受制: [
        "奇受宫克，换个环境再观察。",
        "The palace restrains a Wonder. Reassess in a different setting.",
      ],
      升殿: [
        "三奇得位，可先发挥已有长处。",
        "A Wonder occupies a favorable position. Start with a known strength.",
      ],
      得使: [
        "三奇与所配之仪相遇，先找到能引荐或落实的人。",
        "A Wonder meets its instrument. Find someone who can make an introduction.",
      ],
      宫生门: [
        "环境可为行动提供条件，先确认能借用什么。",
        "The setting feeds the gate. Confirm what resources are available.",
      ],
      门生宫: [
        "行动反哺环境，适合先做能改善条件的事。",
        "The gate feeds its palace. Improve the setting through a small action.",
      ],
    },
    Ea = {
      比和: ["门宫比和，方法与环境相合。", "Gate and palace match."],
      生: ["门生宫，行动可改善环境。", "Gate feeds palace. Action can improve conditions."],
      被生: ["宫生门，环境可助行动。", "Palace feeds gate. The setting supports action."],
      克: Rn.门迫,
      被克: ["宫克门，先看环境允许做到哪一步。", "Palace checks gate. Find the practical limit first."],
    };
  function on(
    e,
    { en: n = !1, topic: r = "general", direction: i = "不限", selected: o, analysis: u = Oe(e) } = {},
  ) {
    let s = +n,
      a = (c, g) => (n ? g : c),
      t = (c) => (n ? at(c) : c),
      l = (c) => (n ? [...c].map(t).join("-") : c),
      { day: d, hour: m } = e.focus,
      f = e.zhiFuLandingPalace,
      S = e.zhiShiLandingPalace,
      p = e.horseStar.palace,
      { solarTerm: h, epoch: R, fuTou: D } = e.timeInfo,
      ne = e.ganzhi.month[1],
      B = (c) => t(fn(c, ne)),
      $ = e.jiuGongGe,
      A = (c) => $.find((g) => g.gong === c),
      M = (c) => t(A(c).name.slice(0, 2)),
      me = $.find((c) => c.tianPan.companionStar === "天禽").gong,
      Z = $.find((c) => c.direction.replace(/^正/, "") === i)?.gong,
      X = We[r],
      de = (c) =>
        ({ day: d, hour: m, chief: f, gate: S, horse: p })[c] ||
        $.find((g) => [g.renPan.door, g.shenPan.god, ...Q(g), ...en(g)].includes(c)).gong,
      K = de(X[2][0]),
      xe = o || Z || K,
      je = a("月令", "Month ") + t(ne) + " " + t(ue[ne]),
      Fe = a(
        h + R + " · " + (e.isYangDun ? "阳" : "阴") + "遁" + "零一二三四五六七八九"[e.juShu] + "局",
        t(h) + " · " + t(R) + " · " + (e.isYangDun ? "Yang" : "Yin") + " Dun " + e.juShu,
      ),
      Ye = [
        a("四柱　", "Four Pillars · ") + Object.values(e.ganzhi).map(l).join("　"),
        O([
          je,
          a("符头 ", "Fu Tou ") + l(D),
          a("时旬首 ", "Hour head ") + l(e.xunShou),
          a("实宫", "Original ") +
            M(e.xunShouPalace) +
            (e.xunShouPalace === 5 ? a("，寄坤二", " via Kun 2") : ""),
        ]),
      ].join(`
`),
      Ue = (c) => [
        e.voidPalaces
          .filter((g) => g.palace === c)
          .map((g) => t(g.branch))
          .join(a("", "/")),
        c === p ? t(e.horseStar.branch) : "",
      ],
      ve =
        a("空亡　", "Void · ") +
        e.voidPalaces.map((c) => t(c.branch) + a("", " ") + M(c.palace)).join(a("　", " / ")) +
        "　" +
        a("驿马　", "Horse · ") +
        t(e.horseStar.branch) +
        a("", " ") +
        M(p),
      { combos: Ae, classicPatterns: y, relations: x } = u,
      H = new Map();
    function te(c, g, _, P, I, L = []) {
      let V = c + "|" + (g || 0);
      H.has(V) || H.set(V, { key: c, n: g, kind: I, tone: _, evidence: [], from: [], id: V });
      let Y = H.get(V);
      (I === "classic" && (Y.tone = _),
        (Y.evidence = Le([...Y.evidence, P])),
        (Y.from = Le([...Y.from, ...L])));
    }
    for (let c of Ae)
      te(
        c.name.replace(/^..宫/, ""),
        c.palace,
        c.tone.replace("super-", ""),
        c.summary,
        "combo",
        c.sources,
      );
    for (let c of e.patternDetails)
      te(
        c.tag.split("（")[0],
        $.find((g) => c.tag.includes(g.name))?.gong,
        "neutral",
        c.tag + "　" + c.summary,
        "basic",
      );
    for (let c of y) te(c.name, c.palace, c.tone, c.summary, "classic");
    let W = [...H.values()],
      Xe = (c, g) => (c === g ? "同宫" : Te(A(c).element, A(g).element)),
      ie = (c, g) =>
        ({
          同宫: ["同宫", "same palace"],
          比和: ["比和", "same element"],
          生: ["生", "feeds"],
          被生: ["受生于", "fed by"],
          克: ["克", "checks"],
          被克: ["受克于", "checked by"],
        })[Xe(c, g)][s],
      Je = (c, g) =>
        c === g
          ? M(c) + " " + ie(c, g)
          : [M(c), t(A(c).element), ie(c, g), M(g), t(A(g).element)].join(" "),
      F = {};
    for (let c of $) {
      let g = c.gong,
        _ = g === 5,
        P = c.renPan.door,
        I = c.shenPan.god,
        L = c.diPan.stem,
        V = Q(c),
        Y = en(c),
        [z, He] = Ue(g),
        se = O([z && a("空亡 ", "Void ") + z, He && a("驿马 ", "Horse ") + He]),
        ln = O([
          f === g && a("值符", "Chief star"),
          S === g && a("值使", "Lead gate"),
          g === Z && a("所问方位", "Direction"),
        ]),
        _n = [
          g === d && a("日", "D"),
          g === m && a("时", "H"),
          r !== "general" && g === K && a("用", "T"),
        ]
          .filter(Boolean)
          .join("/"),
        qe = W.filter((T) => T.n === g),
        ge = x.damagedGoodPalaces.find((T) => T.gong === g),
        In = x.badRescuePalaces.find((T) => T.gong === g),
        Bn =
          In?.rescueFactors.map((T) =>
            n
              ? T.startsWith("吉门")
                ? t(T.slice(2)) + " gate"
                : T.startsWith("天盘")
                  ? t(T[2]) + " Wonder"
                  : T.startsWith("宫生")
                    ? "palace feeds gate"
                    : "chief support"
              : T,
          ) || [],
        Rt = Le(qe.filter((T) => T.tone === "good" && T.kind !== "combo").map((T) => t(T.key))),
        Gt = Le(qe.filter((T) => T.tone === "bad" && T.kind !== "combo").map((T) => t(T.key))),
        Nt = O([
          ge && (n ? "Support qualified" : ge.verdict + " · " + ge.negativeFactors.join(" / ")),
          Rt.length && a("助力 ", "Support ") + Rt.join(" / "),
          Gt.length && a("牵制 ", "Pressure ") + Gt.join(" / "),
          In &&
            (Bn.length ? a("救应 ", "Relief ") + Bn.join(" / ") : a("未见明确救应", "No listed relief")),
        ]),
        mn = (T) => t(T) + " " + B(T),
        Ia = O([
          M(g) + a("宫", ""),
          t(c.direction),
          mn(c.element),
          !_ && (Kn(e.isYangDun, g) === "内" ? a("内盘", "Inner") : a("外盘", "Outer")),
        ]),
        kn = V.map(t).join("+"),
        Ct = Y.map(t).join("+"),
        On = t(c.anGan?.stem),
        Ba = O([
          kn && a("天盘", "Heaven ") + kn,
          a("地盘", "Earth ") + t(L),
          On && a("暗干", "Hidden ") + On,
          Ct,
          t(P),
          t(I),
          ln,
          se,
        ]),
        ka = V.map(
          (T, Wa) =>
            (Wa ? a("寄干 ", "Guest ") : "") +
            t(T) +
            a("加", " over ") +
            t(L) +
            " · " +
            t(he(T, L).name),
        ),
        vt = z ? a("空亡提示条件待落实，先求证。", "A void calls for confirmation. ") : "",
        At = He ? a("驿马主动，给变更留余地。", "The Horse suggests allowing for changes.") : "",
        Oa = _
          ? [
              a(
                "中五寄坤二。天禽携中宫地干" + L + "随天芮转至" + M(me) + "，本宫不另排门神。",
                "Center 5 joins Kun 2. Tian Qin carries " +
                  t(L) +
                  " with Tian Rui to " +
                  M(me) +
                  ". No separate gate or deity here.",
              ),
            ]
          : [
              t(P) + " · " + mn(re[P]) + "　" + Ea[Te(re[P], c.element)][s] + " " + fe[P][s],
              ...Y.map((T) => t(T) + " · " + mn(bn[T]) + "　" + fe[T][s]),
              t(I) + "　" + fe[I][s],
              vt + At,
              Nt,
            ].filter(Boolean);
      F[g] = {
        n: g,
        title: Ia,
        name: M(g),
        dir: t(c.direction),
        roles: _n,
        flags: se,
        signs: ln,
        sky: kn,
        earth: t(L),
        hidden: On,
        star: Ct,
        door: t(P),
        god: t(I),
        empty: z,
        moving: He,
        local: qe,
        facts: Ba,
        lines: Oa,
        pairs: ka,
        balance: Nt,
        caution:
          vt + At ||
          (ge
            ? a("助力受限，先确认阻力能否解除。", "Check the limits on the available support.")
            : In && !Bn.length
              ? a("牵制未解，先留退路。", "Leave room to step back.")
              : ""),
        season: mn(c.element),
      };
    }
    let wa = W.filter((c) => !c.n);
    for (let c of W) {
      let g = F[c.n],
        _ = c.key;
      ((c.label = t(_)),
        (c.place = g?.name || a("全局", "Chart")),
        (c.type = {
          good: ["助力", "Support"],
          bad: ["牵制", "Pressure"],
          neutral: ["旁参", "Context"],
          mixed: ["合参", "Combined"],
        }[c.tone][s]));
      let P = c.n && Q(A(c.n)).find((z) => he(z, A(c.n).diPan.stem).name === _),
        I = Rn[_] || (P && Ht(P + A(c.n).diPan.stem)) || Rn[_.slice(-2)],
        L = n ? c.from.map(t).filter((z) => !ho.test(z)) : c.from,
        V = O([
          P && t(P) + " over " + g.earth,
          g ? g.facts : Object.values(e.ganzhi).map(l).join(" "),
          ...L.slice(0, 6),
        ]);
      c.proof = n ? V : O([...c.evidence, ...L]);
      let Y =
        c.tone === "good"
          ? a("先验证助力能否落实。", "Confirm that the support is available.")
          : c.tone === "bad"
            ? a("先核查阻力，再安排进度。", "Check the constraint before committing to a date.")
            : a("结合所问和同宫条件再取舍。", "Weigh this alongside other signs in the palace.");
      c.tip = O([I?.[s] || Y, g?.caution || (g && fe[A(c.n).renPan.door]?.[s])]);
    }
    let Da = (c) => {
        let g = e.focus[c],
          _ = e.ganzhi[c],
          P = ke(_),
          I = A(g),
          L = w[P],
          V = I.tianPan.companionStem === P ? a("寄干", "guest") : a("主干", "main"),
          Y = (_[0] === "甲" ? l(_) + a("遁", " hides in ") : "") + t(P),
          z =
            c === "day" ? a("问者 · 日干", "Querent · Day stem") : a("所问 · 时干", "Issue · Hour stem"),
          He = O([z + " " + Y, V, t(L) + " " + B(L)]),
          se = F[g],
          ln = Te(L, I.element),
          _n = {
            比和: ["干宫比和", "Stem matches palace"],
            生: ["干生宫", "Stem feeds palace"],
            被生: ["宫生干", "Palace feeds stem"],
            克: ["干克宫", "Stem checks palace"],
            被克: ["宫克干", "Palace checks stem"],
          }[ln][s],
          qe = O([_n, se.season, se.door, se.star, se.god, se.flags]);
        return {
          n: g,
          line: He,
          role: z,
          where: Y,
          text: qe,
          tip: O([
            c === "day"
              ? t(I.shenPan.god) + " " + fe[I.shenPan.god][s]
              : t(I.renPan.door) + " " + fe[I.renPan.door][s],
            se.local
              .filter((ge) => ge.kind === "combo")
              .map((ge) => ge.label)
              .slice(0, 2)
              .join(" / "),
          ]),
        };
      },
      ct = ["day", "hour"].map(Da),
      lt = Ta[Xe(d, m)],
      mt = lt[s],
      dt = lt[s + 2],
      gt = Je(d, m),
      pt = X[2].map((c) => ({
        n: de(c),
        label:
          {
            chief: a("值符 ", "Chief ") + t(e.zhiFu),
            gate: a("值使 ", "Lead ") + t(e.zhiShi),
            hour: a("时干", "Hour stem"),
            horse: a("驿马", "Horse"),
          }[c] || t(c),
      })),
      Mn = Le([K, m, d, ...X[2].map(de), Z].filter(Boolean)),
      wn = W.slice().sort((c, g) => ht(c) - ht(g));
    function ht(c) {
      let g = Mn.indexOf(c.n);
      return (g >= 0 ? g : c.n ? 10 : 2.5) * 10 + (c.kind === "combo" ? 0 : c.kind === "basic" ? 1 : 2);
    }
    let ft = wa.find((c) => /伏吟|反吟/.test(c.key) && Rn[c.key]),
      Dn = Mn.find((c) => F[c].caution),
      yt = Dn ? M(Dn) + " · " + F[Dn].caution : ft?.tip || Ea[Te(re[A(K).renPan.door], A(K).element)][s],
      St = pt.map((c) => c.label + " → " + M(c.n)).join(" / "),
      bt = F[K],
      Pt =
        X[s + 3] +
        (r === "general"
          ? ""
          : " " + bt.name + a("临", " · ") + bt.door + a("，", " · ") + fe[A(K).renPan.door][s]),
      xt = X[s],
      Tt = r === "general" ? Je(f, S) : Je(d, K),
      Et = [
        { n: f, label: a("值符 ", "Chief star ") + t(e.zhiFu) },
        { n: S, label: a("值使 ", "Lead gate ") + t(e.zhiShi) },
      ],
      _a = $.map((c) => {
        let g = F[c.gong];
        return [n ? g.name : c.name, g.dir, g.sky, g.earth, g.star, g.door, g.god, g.flags, g.hidden]
          .map((_) => _ || "—")
          .join(" | ");
      });
    return {
      cells: F,
      patterns: W,
      priority: wn,
      summary: Fe,
      basis: Ye,
      leaders: Et,
      marks: ve,
      monthText: je,
      focus: ct,
      headline: mt,
      judgment: dt,
      connection: gt,
      tip: yt,
      anchors: pt,
      action: Pt,
      topicTitle: xt,
      axisText: Tt,
      labels: St,
      chosen: Z,
      active: xe,
      day: d,
      hour: m,
      chief: f,
      gate: S,
      bird: me,
      compare: Je,
      prompt: (c, g, _) =>
        [
          a("观澜阁 · 奇门遁甲", "Chinese Divination · Qi Men Dun Jia"),
          a("【盘面数据】", "[Chart]"),
          a("所问　", "Question ") + JSON.stringify(g.trim() || a("未填写", "Unspecified")),
          a("方位　", "Direction ") + t(i) + (Z ? " · " + M(Z) : ""),
          c +
            a(
              " 北京时间（UTC+8）· 时家拆补转盘 · 中五寄坤二 · 交节到秒 · 23 时换日",
              " Beijing (UTC+8) · Hourly Chai Bu rotation · Center joins Kun 2 · Solar terms to the second · Day changes at 23:00",
            ),
          Fe,
          Ye,
          Et.map((P) => P.label + " " + M(P.n)).join(" / "),
          ve,
          a("【九宫】", "[Nine palaces]"),
          a(
            "宫位 | 方位 | 天盘 | 地盘 | 九星 | 八门 | 八神 | 空马 | 暗干",
            "Palace | Direction | Heaven | Earth | Star | Gate | Deity | Void / Horse | Hidden",
          ),
          ..._a,
          F[5].lines[0],
          a("【用神定位】", "[Significators]"),
          ...ct.map((P) => O([P.line, M(P.n), P.text, P.tip])),
          O([xt, St, Tt]),
          Z && Je(d, Z),
          a("【当前宫位】", "[Selected palace]"),
          F[xe].title,
          F[xe].facts,
          ...F[xe].pairs,
          ...F[xe].lines,
          a("【格局与依据】", "[Patterns and evidence]"),
          ...wn.map((P) => O([P.place, P.label, P.type])),
          ...(n ? [] : e.patternTags),
          ...Le([_, ...Mn.map((P) => wn.find((I) => I.n === P)), ft].filter(Boolean)).map((P) =>
            O([P.place, P.label, P.proof, P.tip]),
          ),
          a("【关键结论】", "[Reading]"),
          O([mt, gt]),
          dt,
          yt,
          Pt,
          a("【解读请求】", "[Request]"),
          a(
            "请围绕所问，引用本盘日时干、主题用神、格局与空马，兼看助力和限制。区分取象与现实建议，避免断言，仅供民俗参考。",
            "Answer in English. Cite the day and hour palaces, topic, patterns, voids and Horse. Separate symbolism from practical suggestions. Avoid predictions. For cultural interest only.",
          ),
        ].filter(Boolean).join(`
`),
    };
  }
  function Ra(e, n, r, i) {
    let o = (s, a) => (i ? a : s),
      u = e.cells[e.active];
    return {
      title: o("奇门遁甲", "Qi Men Dun Jia"),
      en: i,
      date: r + o(" · 北京时间", " · Beijing"),
      paint({ caption: s, main: a, label: t, grid: l, list: d, red: m, script: f, ink: S }) {
        (a(e.summary, i ? 23 : 30),
          s(
            e.basis.split(`
`)[0],
          ),
          l([4, 9, 2, 3, 5, 7, 8, 1, 6], 3, (p, h) => {
            let R = e.cells[h],
              D = (ne, B, $) => {
                let A = document.createElement("div");
                ((A.textContent = ne), (A.style.cssText = f(B, $)), p.append(A));
              };
            (D(R.name + (R.roles ? " · " + R.roles : ""), i ? 17 : 20, S),
              D(h === 5 ? o("寄坤二", "Via Kun 2") : R.door, 22, m),
              h === 5
                ? t(p, o("禽随芮", "Qin + Rui"))
                : (t(p, R.god), t(p, R.star.includes("+") ? o("芮禽", "Rui + Qin") : R.star)),
              D((R.sky ? R.sky + " / " : "") + R.earth, 17, S),
              R.flags && D(R.flags, 15, m));
          }),
          s(e.leaders.map((p) => p.label + " " + e.cells[p.n].name).join(" · ")),
          a(e.headline, 26),
          d([
            ...e.focus.map((p) => [
              p.role.split(" · ")[1],
              p.where + " · " + e.cells[p.n].name + " · " + e.cells[p.n].door,
            ]),
            [e.topicTitle, e.labels],
            [o("选宫", "Palace"), u.title],
            [o("格局", "Pattern"), n.place + " · " + n.label + " · " + n.type],
          ]),
          s(e.tip));
      },
    };
  }
  var fo = MSMQimen,
    E = (e) => document.getElementById("qm-" + e),
    Na = document.getElementById("panel-qimen"),
    yo = E("form"),
    sn = E("question"),
    Cn = E("direction"),
    un = E("result"),
    ee = E("date"),
    ye = E("time"),
    be = E("board"),
    Qe = E("manual"),
    rt = [4, 9, 2, 3, 5, 7, 8, 1, 6],
    oe,
    cn,
    ot,
    b,
    Pe,
    Se,
    Ca,
    Gn = "general",
    Nn = 0,
    $e = () => document.documentElement.lang === "en",
    G = (e, n) => ($e() ? n : e),
    va = un.querySelector(".qm-layout"),
    Ce = (e) =>
      '<button type="button" class="qm-link" data-goto="' + e + '">' + b.cells[e].name + "</button>";
  function it() {
    let e = new Date(Date.now() + 288e5).toISOString();
    ((ee.value = e.slice(0, 10)), (ye.value = e.slice(11, 19)));
  }
  var Aa = M27.reading(E("copy").parentElement, Ha);
  function vn() {
    (Nn++,
      clearTimeout(Ca),
      (Qe.hidden = !0),
      (Qe.value = ""),
      (E("copy").querySelector("span").textContent = G("复制给 AI", "Copy for AI")));
  }
  function st() {
    (Aa(), (un.hidden = !0), (oe = null), (E("error").textContent = ""), vn());
  }
  function So() {
    Na.classList.contains("active") && !ee.dataset.edited && !oe && it();
  }
  new MutationObserver(So).observe(Na, { attributes: !0, attributeFilter: ["class"] });
  function Ga() {
    let e = document.querySelector(
      '#more-grid [data-mod="' + MODULES.findIndex((n) => n.tab === "qimen") + '"]',
    );
    e &&
      ((e.tabIndex = 0),
      e.setAttribute("role", "button"),
      (e.onkeydown = (n) => {
        (n.key === "Enter" || n.key === " ") &&
          (n.preventDefault(), e.click(), sn.focus({ preventScroll: !0 }));
      }));
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ga) : Ga();
  it();
  E("now").onclick = () => {
    (delete ee.dataset.edited, st(), it());
  };
  for (let e of [ee, ye])
    e.addEventListener("input", () => {
      ((ee.dataset.edited = "1"), st());
    });
  function Ha() {
    return b.prompt(cn, sn.value, Pe);
  }
  function An() {
    (Aa(),
      (E("asked").textContent = sn.value.trim() ? G("所问　", "Question · ") + sn.value.trim() : ""),
      vn());
  }
  sn.addEventListener("input", An);
  Cn.onchange = () => {
    oe && ((Se = void 0), Hn(!1));
  };
  new MutationObserver(() => {
    oe && Hn(!1, Pe?.id);
  }).observe(document.documentElement, { attributes: !0, attributeFilter: ["lang"] });
  function Hn(e = !0, n) {
    (An(),
      (b = on(oe, { en: $e(), selected: Se, analysis: ot, topic: Gn, direction: Cn.value })),
      (Se = b.active),
      (E("summary").textContent = b.summary),
      (E("stamp").textContent = cn + G("　北京时间", " · Beijing time")),
      (E("basis").textContent = b.basis),
      (E("leaders").innerHTML = b.leaders
        .map((o) => "<span>" + o.label + " · " + Ce(o.n) + "</span>")
        .join("")),
      (E("marks").textContent = b.marks));
    let r = be.parentElement.querySelector(".qm-note");
    ((r.textContent = G(
      "上南下北 · 点宫详看 · 日为问者，时为所问，用为主题主宫",
      "South up · D day, H hour, T topic. C chief, L lead, V void, M horse. Select a palace.",
    )),
      be.replaceChildren());
    for (let o of rt) {
      let u = b.cells[o],
        s = document.createElement("button");
      if (
        ((s.type = "button"),
        (s.className = "qm-cell"),
        (s.dataset.gong = o),
        s.setAttribute("aria-controls", "qm-detail"),
        s.setAttribute("aria-label", u.title + " · " + u.facts + " " + u.roles),
        o === b.chosen && (s.dataset.direction = Cn.value),
        o === 5)
      )
        (s.classList.add("qm-center"),
          (s.innerHTML =
            "<b>" +
            u.name +
            "</b><span>" +
            G("地", "Earth ") +
            u.earth +
            "</span><small>" +
            G("寄坤二", "Via Kun 2") +
            "</small>"));
      else {
        let a = $e()
            ? ["", "N", "SW", "E", "SE", "", "NW", "W", "NE", "S"][o]
            : u.dir.replace(/^正/, ""),
          t = [u.empty && G("空", "V"), u.moving && G("马", "M")].filter(Boolean).join(" "),
          l = u.star.includes("+") ? G("芮禽", "Rui + Qin") : u.star,
          d = [b.chief === o && G("符", "C"), b.gate === o && G("使", "L")].filter(Boolean).join(" ");
        s.innerHTML =
          '<span class="qm-row qm-meta"><span><b>' +
          u.name +
          '</b> <span class="qm-dir">' +
          a +
          '</span></span><span class="qm-mark">' +
          t +
          '</span></span><span class="qm-row"><span>' +
          u.god +
          "</span><span>" +
          l +
          '</span></span><span class="qm-row"><strong class="qm-door">' +
          u.door +
          '</strong><span class="qm-mark">' +
          d +
          '</span></span><span class="qm-row qm-stems"><span><small>' +
          G("天", "H ") +
          "</small>" +
          u.sky +
          "</span><span><small>" +
          G("地", "E ") +
          "</small>" +
          u.earth +
          '</span></span><span class="qm-roles">' +
          (u.roles || "") +
          "</span>";
      }
      be.append(s);
    }
    let i = va.lastElementChild;
    ((i.innerHTML =
      '<div class="qm-top"><label for="qm-topic">' +
      G("问事取用", "Topic") +
      '</label><select id="qm-topic">' +
      Object.entries(We)
        .map(
          ([o, u]) =>
            '<option value="' + o + '" ' + (o === Gn ? "selected" : "") + ">" + u[+$e()] + "</option>",
        )
        .join("") +
      '</select></div><div id="qm-reading"><h4>' +
      b.headline +
      "</h4><b>" +
      b.connection +
      "</b><p>" +
      b.judgment +
      '</p><p class="qm-alert">' +
      b.tip +
      "</p><p>" +
      b.anchors.map((o) => o.label + " " + Ce(o.n)).join("　") +
      "</p><small>" +
      b.axisText +
      "</small><p>" +
      b.action +
      "</p></div><h4>" +
      G("用神落宫", "Significators") +
      '</h4><div id="qm-focus">' +
      b.focus
        .map(
          (o) =>
            "<section><b>" +
            o.line +
            " → " +
            Ce(o.n) +
            "</b><div>" +
            o.text +
            "</div><p>" +
            o.tip +
            "</p></section>",
        )
        .join("") +
      (b.chosen
        ? "<section>" +
          G("方位旁参 ", "Direction ") +
          Ce(b.chosen) +
          " · " +
          b.compare(b.day, b.chosen) +
          "</section>"
        : "") +
      '</div><details class="qm-guide"><summary>' +
      b.monthText +
      " · " +
      G("取用和旺衰依据", "Reading guide") +
      "</summary><p>" +
      G(
        "日干为问者，时干为所问。查天盘主干和寄干，遇甲按该旬所遁六仪定位。比较两宫五行，再看各干与落宫、门与宫的生克。",
        "Day represents you and hour the issue. Read main and guest heaven stems, tracing Jia through its hidden instrument. Compare palace elements, then stem and gate against palace.",
      ) +
      "</p><p>" +
      G(
        "按月支本气，同月为旺，月生为相，生月为休，克月为囚，月克为死。旺衰只表时令。门看做法，星看倾向，神看情境。",
        "By month element, matching is in season, fed is supported, feeding is resting, checking is confined, and checked is depleted. Gates describe actions, stars tendencies and deities context. C chief, L lead gate, V void, M horse.",
      ) +
      "</p></details><h4>" +
      G("格局合参", "Patterns") +
      " <small>" +
      G("点选看依据", "Select for evidence") +
      '</small></h4><div id="qm-tags"></div><div id="qm-rule" aria-live="polite"></div><p class="qm-note">' +
      G(
        "依 mingyu 规则取象。格局可同宫并见，古法吉凶仅供民俗参考。",
        "Based on mingyu. Multiple signs can coincide. For cultural interest only.",
      ) +
      "</p>"),
      (E("topic").onchange = (o) => {
        ((Gn = o.target.value), (Se = void 0), Hn(!1), E("topic").focus({ preventScroll: !0 }));
      }),
      ut(Se, n),
      MSMPoster.add(E("copy").parentElement, () => Ra(b, Pe, cn, $e())),
      (un.hidden = !1),
      e &&
        (E("summary").focus({ preventScroll: !0 }),
        un.scrollIntoView({ block: "start", behavior: "instant" })));
  }
  function ut(e, n) {
    (Se !== e || Pe) &&
      ((Se = e),
      (b = on(oe, { en: $e(), selected: e, analysis: ot, topic: Gn, direction: Cn.value })),
      An());
    for (let t of be.children) t.setAttribute("aria-pressed", String(+t.dataset.gong === e));
    let r = b.cells[e],
      i = E("detail");
    ((i.hidden = !1),
      (i.innerHTML =
        '<div class="qm-flex"><strong>' +
        r.title +
        "</strong><span>" +
        (e === 5
          ? G("禽随芮至 ", "Qin follows Rui to ") + Ce(b.bird)
          : G("对宫 ", "Opposite ") + Ce(10 - e)) +
        "</span></div><p>" +
        r.facts +
        "</p>" +
        r.pairs.map((t) => "<b>" + t + "</b>").join("") +
        r.lines.map((t) => "<p>" + t + "</p>").join("") +
        (e === 5
          ? ""
          : '<div class="qm-vs">' +
            G("与问者对照　", "With querent · ") +
            b.compare(b.day, e) +
            "</div>") +
        (r.local.length
          ? '<div class="qm-local">' +
            r.local
              .map(
                (t) =>
                  '<button type="button" class="qm-link" data-key="' +
                  b.patterns.indexOf(t) +
                  '">' +
                  t.label +
                  "</button>",
              )
              .join("") +
            "</div>"
          : "")));
    let o = [...r.local, ...b.priority.filter((t) => t.n !== e)],
      u = E("tags");
    u.replaceChildren();
    let s = o.slice(0, Math.max(5, r.local.length)),
      a = document.createElement("details");
    a.innerHTML =
      "<summary>" +
      G("其余格局", "More patterns") +
      " (" +
      (o.length - s.length) +
      ')</summary><div class="qm-others"></div>';
    for (let t of o) {
      let l = document.createElement("button");
      ((l.type = "button"),
        (l.className = "qm-tag"),
        (l.dataset.key = b.patterns.indexOf(t)),
        (l.dataset.kind = t.kind),
        (l.textContent = t.label + " · " + t.place),
        l.setAttribute("aria-controls", "qm-rule"),
        (s.includes(t) ? u : a.lastElementChild).append(l));
    }
    (o.length > s.length && u.append(a),
      Ma(o.find((t) => t.id === n) || o[0]),
      s.includes(Pe) || (a.open = !0));
  }
  function Ma(e) {
    Pe = e;
    for (let r of va.querySelectorAll("[data-key]"))
      r.setAttribute("aria-pressed", String(b.patterns[r.dataset.key] === Pe));
    let n =
      e.kind === "combo"
        ? G("复合", "Compound")
        : e.kind === "basic"
          ? G("基础", "Basic")
          : G("经典", "Classic");
    E("rule").innerHTML =
      "<b>" +
      n +
      " · " +
      e.label +
      " · " +
      e.type +
      " " +
      (e.n ? Ce(e.n) : e.place) +
      "</b><p>" +
      e.proof +
      "</p><p>" +
      e.tip +
      "</p>";
  }
  un.addEventListener("click", (e) => {
    let n = e.target.closest("[data-gong],[data-goto],[data-key]");
    if (!(!oe || !n))
      if (n.dataset.key) {
        An();
        let r = b.patterns[n.dataset.key];
        (Ma(r), E("rule").scrollIntoView({ block: "nearest", behavior: "instant" }));
      } else {
        let r = +(n.dataset.gong || n.dataset.goto);
        (ut(r, n.closest("#qm-rule") ? Pe.id : null),
          n.dataset.goto
            ? (be.querySelector('[data-gong="' + r + '"]').focus({ preventScroll: !0 }),
              E("detail").scrollIntoView({ block: "center" }))
            : E("detail").getBoundingClientRect().top > innerHeight - 145 &&
              be.scrollIntoView({ block: "start" }));
      }
  });
  be.onkeydown = (e) => {
    let n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key];
    if (!n) return;
    e.preventDefault();
    let r = rt.indexOf(+e.target.dataset.gong),
      i = rt[(r + n + 9) % 9];
    (be.querySelector('[data-gong="' + i + '"]').focus(), ut(i));
  };
  yo.onsubmit = (e) => {
    if ((e.preventDefault(), st(), !ee.value || !ye.value || !ee.validity.valid || !ye.validity.valid)) {
      (showToast(
        (E("error").textContent =
          document.documentElement.lang === "en"
            ? "Enter a valid date and Beijing time."
            : !ee.value && !ye.value
              ? "请填写起局日期和时间（北京时间）。"
              : !ee.value
                ? "请填写起局日期。"
                : !ye.value
                  ? "请填写起局时间（北京时间）。"
                  : "请填写有效的公历日期和北京时间。"),
      ),
        (!ee.value || !ee.validity.valid ? ee : ye).focus());
      return;
    }
    let n = ye.value.length === 5 ? ye.value + ":00" : ye.value;
    cn = ee.value + " " + n;
    try {
      oe = fo.cast(...cn.split(/\D/).map(Number));
    } catch {
      E("error").textContent = "无法起局，请检查公历日期和北京时间。";
      return;
    }
    ((ot = Oe(oe)), (Se = void 0), Hn());
  };
  E("copy").onclick = async () => {
    if (!oe) return;
    let e = Ha(),
      n = Nn,
      r = !1;
    try {
      (await navigator.clipboard.writeText(e), (r = !0));
    } catch {
      if (n !== Nn) return;
      ((Qe.hidden = !1), (Qe.value = e), Qe.select());
      try {
        r = document.execCommand("copy");
      } catch {}
    }
    if (n === Nn) {
      if (((Qe.hidden = r), !r)) {
        showToast("请手动复制已选中的文本");
        return;
      }
      (vn(),
        (E("copy").querySelector("span").textContent = G("已复制", "Copied")),
        showToast("已复制到剪贴板"),
        (Ca = setTimeout(vn, 1800)));
    }
  };
  return Ya(bo);
})();
