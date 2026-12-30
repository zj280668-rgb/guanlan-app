var BaziTopics = (() => {
  var ge = Object.defineProperty;
  var We = Object.getOwnPropertyDescriptor;
  var Ce = Object.getOwnPropertyNames;
  var Me = Object.prototype.hasOwnProperty;
  var Ae = (o, h) => {
      for (var f in h) ge(o, f, { get: h[f], enumerable: !0 });
    },
    Ie = (o, h, f, i) => {
      if ((h && typeof h == "object") || typeof h == "function")
        for (let m of Ce(h))
          !Me.call(o, m) &&
            m !== f &&
            ge(o, m, { get: () => h[m], enumerable: !(i = We(h, m)) || i.enumerable });
      return o;
    };
  var De = (o) => Ie(ge({}, "__esModule", { value: !0 }), o);
  var He = {};
  Ae(He, { render: () => Ge, computeMonthScores: () => computeMonthScores });
  // v4.8 仅八字专题。五行方位、河图生成数（土十取尾数0）与十神类象沿用传统。
  // 现代行业、专业和城市是类比索引，不是古籍定论。双语条目由原 data-en38 机制切换。
  const groups = ["正官七杀", "正印偏印", "食神伤官", "正财偏财", "比肩劫财"];
  const groupOf = (s) => groups.findIndex((g) => g.includes(s));
  // 每行依次为方位、数对、取象、行业、专业、城市。专业前缀0至4依次为官印食财比，按培养方向类比。
  const atlas = {
    木: [
      "东|east",
      "38",
      "生长、培育与木材|growth, education and timber",
      "教育|Education/出版|Publishing/医疗健康|Healthcare/服装纺织|Textiles/家具|Furniture/园艺|Horticulture/文化创意|Creative industries/心理咨询|Counselling",
      "1教育学|Education/1临床医学|Clinical medicine/2汉语言文学|Chinese literature/2视觉传达设计|Visual communication/1农学|Agronomy/1教育技术学|Educational technology/3农林经济管理|Agricultural economics/4运动训练|Sports coaching",
      "杭州·茶叶贸易|Hangzhou · tea trade/苏州·园林营造|Suzhou · garden design/南京·高校教育|Nanjing · universities/福州·榕树与绿化|Fuzhou · banyan trees/昆明·花卉贸易|Kunming · flower trade/宁波·东部纺织业|Ningbo · eastern textile industry",
    ],
    火: [
      "南|south",
      "27",
      "光热、电能与传播|heat, electricity and visibility",
      "能源电力|Power generation/电子通信|Telecommunications/餐饮烹饪|Cooking/演艺娱乐|Entertainment/广告营销|Advertising/化工|Chemical industry/照明|Lighting/互联网运营|Digital operations",
      "2电子信息工程|Electronic information engineering/1电气工程及其自动化|Electrical engineering/3市场营销|Marketing/2广告学|Advertising/2烹饪与营养教育|Culinary and nutrition education/4表演|Performing arts/0消防工程|Fire safety engineering/1光电信息科学与工程|Optoelectronics",
      "深圳·南方电子产业|Shenzhen · southern electronics hub/广州·南方会展贸易|Guangzhou · southern exhibition trade/长沙·电视娱乐|Changsha · television production/海口·热带日照|Haikou · tropical sunshine/重庆·夏热与电力工程|Chongqing · summer heat and power engineering/合肥·显示面板产业|Hefei · display technology",
    ],
    土: [
      "中|center",
      "50",
      "承载、土地与组织|land, structures and coordination",
      "地产建筑|Real estate and construction/农业|Farming/行政管理|Public administration/仓储|Warehousing/矿业|Mining/陶瓷建材|Ceramics and building materials/殡葬|Funeral services/人力资源|Human resources",
      "2土木工程|Civil engineering/2建筑学|Architecture/0行政管理|Public administration/4人力资源管理|Human resource management/1地质学|Geology/3工程造价|Construction costing/0土地资源管理|Land management",
      "北京·行政中枢|Beijing · administrative center/郑州·中原枢纽|Zhengzhou · Central Plains hub/成都·盆地农业|Chengdu · basin agriculture/武汉·华中枢纽|Wuhan · central transport hub/洛阳·中原腹地|Luoyang · Central Plains/西安·关中平原|Xi’an · Guanzhong Plain",
    ],
    金: [
      "西|west",
      "49",
      "金属、精密与规制|metals, precision and rules",
      "金融|Finance/法律|Legal services/机械制造|Machinery/IT硬件|IT hardware/汽车|Automotive/珠宝|Jewellery/军警|Military and police/精密仪器|Precision instruments",
      "0法学|Law/3金融学|Finance/2机械设计制造及其自动化|Mechanical engineering/2计算机科学与技术（硬件方向）|Computer science (hardware)/1口腔医学|Dentistry/1精密仪器|Precision instrumentation/2车辆工程|Vehicle engineering",
      "兰州·西北装备制造|Lanzhou · northwestern machinery/长春·汽车研发|Changchun · automotive research/沈阳·机床制造|Shenyang · machine tools/鞍山·钢铁冶炼|Anshan · steelmaking/无锡·金属贸易|Wuxi · metals trading/宝鸡·钛金属加工|Baoji · titanium processing",
    ],
    水: [
      "北|north",
      "16",
      "流动、运输与交流|flow, transport and exchange",
      "贸易|Trade/物流航运|Freight and shipping/旅游|Tourism/传媒|Media/餐饮酒水|Beverages/渔业|Fisheries/清洁环保|Environmental services/咨询中介|Consulting",
      "3国际经济与贸易|International trade/0物流管理|Logistics management/2新闻学|Journalism/3旅游管理|Tourism management/1心理学|Psychology/1海洋科学|Marine science/4航海技术|Navigation",
      "上海·临海贸易|Shanghai · maritime trade/天津·北方航运枢纽|Tianjin · northern shipping hub/大连·船舶制造|Dalian · shipbuilding/青岛·海洋科研|Qingdao · ocean research/厦门·海峡贸易|Xiamen · strait trade/哈尔滨·北方寒冷气候|Harbin · cold northern climate",
    ],
  };
  // 天干100，地支按本中余气分摊100，与 buildBaziEnergy 相同。月令加权、旺度阈值及以下分值均为本站比较尺度。
  function hiddenWeight(z, i) {
    return [[100], [70, 30], [60, 30, 10]][DZ_CG[z].length - 1][i];
  }
  function computeMonthScores(pillars, xy, nowYear) {
    const day = pillars[2].gan,
      pro = xy.pro || {},
      hot = pro.dryHot >= 2 && !pro.coldWet,
      cold = pro.coldWet >= 2 && !pro.dryHot;
    const role = (w) =>
      w === xy.yongShen ? 12 : w === xy.xiShen ? 7 : w === xy.jiShen ? -9 : w === xy.chouShen ? -12 : 0;
    const energy = buildBaziEnergy(pillars).energy;
    return Array.from({ length: 12 }, (_, i) => {
      const month = i + 1,
        { gan, zhi } = getMonthPillarExact(nowYear, month, 15),
        gw = TG_WX[gan],
        zw = DZ_WX[zhi];
      const lunar = Solar.fromYmd(nowYear, month, 15).getLunar(),
        dates = [lunar.getPrevJie(), lunar.getNextJie()]
          .map((j) => j.getSolar())
          .map((s) => [s.getMonth(), s.getDay()]);
      const hidden = DZ_CG[zhi].reduce(
        (v, g, j) => v + (role(TG_WX[g]) * hiddenWeight(zhi, j)) / 100,
        0,
      );
      let links = [],
        interaction = 0;
      pillars.forEach(({ zhi: z }, j) => {
        [LIU_HE[z] === zhi, LIU_CHONG[z] === zhi, isXing(z, zhi), LIU_HAI[z] === zhi].forEach(
          (on, k) => {
            if (on) {
              links.push([j, z, k]);
              interaction += [4, -5, -3, -2][k] * [1, 1.4, 1.6, 1][j];
            }
          },
        );
      });
      // 流干十神对应官杀克日、印生日、食伤泄日、财耗日、比劫助日。原局同类越重，越少加分。
      const g = groupOf(getShiShen(day, gan)),
        support = g === 1 || g === 4;
      const balance = Math.max(-1, Math.min(1, (50 - xy.tongPct) / 20));
      const force = (support ? 1 : -1) * balance * 5 + Math.max(-4, Math.min(3, 3 - energy[gw] / 45));
      const adjust = (w) =>
        hot
          ? w === "水"
            ? 4
            : w === "金"
              ? 2
              : w === "火"
                ? -3
                : 0
          : cold
            ? w === "火"
              ? 4
              : w === "水"
                ? -3
                : 0
            : 0;
      const climate = adjust(gw) + adjust(zw),
        base = role(gw) + role(zw) * 0.6,
        raw = 50 + base + hidden * 0.55 + interaction + force + climate;
      return {
        month,
        gz: gan + zhi,
        gw,
        zw,
        score: Math.round(Math.max(0, Math.min(100, raw))),
        raw,
        dates,
        links,
        interaction,
        force,
        climate,
        hot,
        cold,
        g,
        base,
        hidden: hidden * 0.55,
        weight: energy[gw],
      };
    });
  }

  // 各专题按官印食财比五组，各分强而透出且非忌仇、藏支或分量较轻或忌仇两种读法。
  const readings = [
    [
      "可先定责任边界，再排全年任务。|Set responsibilities before planning the year.",
      "先从月度小目标试行规则。|Try a monthly goal before adding rules.",
      "可把学习和积累作为主线。|Build the year around learning.",
      "先找可用的资料和指导。|Identify accessible sources and mentors.",
      "可用作品检验想法。|Test ideas through finished work.",
      "先做小样，再决定投入。|Prototype before committing.",
      "可按资源和交付节点排计划。|Plan around resources and milestones.",
      "先清点手里的时间与预算。|Inventory time and funds first.",
      "可借同伴协作推进计划。|Work with peers on shared plans.",
      "先独立试行，再找互补伙伴。|Try it independently before seeking a partner.",
    ],
    [
      "可考察职责清晰的管理岗。|Explore management roles with clear authority.",
      "可先试项目协调，核对授权范围。|Try project coordination and check your mandate.",
      "适合从研究或培训岗位入手。|Explore research or training roles.",
      "可先跟岗学习，验证专业门槛。|Shadow a specialist to check entry requirements.",
      "可优先试技术开发或内容创作。|Try development or creative work.",
      "先用一件样品检验技术方向。|Test a technical path with one sample.",
      "可尝试客户经营与销售。|Explore sales and account management.",
      "先跟进小订单，练习报价。|Practise pricing on a small order.",
      "可试团队协作或竞技型岗位。|Try team or competitive roles.",
      "可从分工明确的短期合作开始。|Try a short collaboration with defined roles.",
    ],
    [
      "适合用考纲和限时模拟组织复习。|Use the syllabus and timed exams.",
      "先给单个薄弱点设验收标准。|Set one test for a weak area.",
      "可先搭知识框架，再闭卷复述。|Outline concepts and recall them unaided.",
      "可从一份范例提取解题步骤。|Extract steps from a worked example.",
      "可把讲题和实验作为复习主线。|Make demonstrations and experiments central.",
      "先试讲一道题，定位表达卡点。|Explain one problem to find gaps.",
      "可用真实案例串联课程。|Connect courses through case studies.",
      "先用小项目检验知识能否落地。|Try a small practical assignment.",
      "可用小组互评找出盲点。|Use peer review to find blind spots.",
      "可先独做，再与同学核对思路。|Work alone first and compare methods.",
    ],
    [
      "适合先谈承诺和各自责任。|Discuss commitments and responsibilities.",
      "先确认彼此对一次约定的理解。|Clarify one shared expectation.",
      "可直接讨论双方需要的支持。|Discuss the support each person needs.",
      "先问清对方想被倾听还是需要建议。|Ask whether listening or advice would help.",
      "可借共同活动表达期待。|Express hopes through shared activities.",
      "试着把一个期待说成具体请求。|Turn one wish into a clear request.",
      "可先谈共同开支与时间安排。|Discuss shared expenses and time.",
      "从一次出行的分摊谈起。|Start with expenses for one outing.",
      "可把独处和相处时间一起商量。|Agree on time together and apart.",
      "先从一项共同兴趣试探相处节奏。|Explore a shared interest at a comfortable pace.",
    ],
    [
      "可优先核对合同义务和付款期限。|Review obligations and payment dates.",
      "先查一项固定扣款的条款。|Check the terms of one recurring charge.",
      "可先整理票据和长期账目。|Organize receipts and long-term records.",
      "从一周收据还原支出。|Reconstruct spending from a week of receipts.",
      "可对照工时和项目回款。|Compare work hours with payments.",
      "先估算一次试作的成本。|Estimate the cost of a trial.",
      "可分开核算固定与浮动收入。|Separate regular and variable income.",
      "先记一笔收支的实际到账时间。|Record when a payment actually clears.",
      "共同出资前可先谈结算和退出。|Discuss settlement and exit terms before pooling funds.",
      "先核实共同消费如何分摊。|Check how shared costs are split.",
    ],
    [
      "可在固定日程中预留休息。|Schedule regular breaks.",
      "先检查一个最紧的日程空档。|Review a crowded part of the day.",
      "可把睡眠与恢复记录放在一起看。|Compare sleep and recovery notes.",
      "先记录几天醒后的精神状态。|Track morning energy for a few days.",
      "可在持续输出之间留恢复时间。|Allow recovery between work sessions.",
      "先观察一次长任务后的疲劳感。|Notice fatigue after one long task.",
      "可核对工作量是否挤占休息。|Check whether work crowds out rest.",
      "先记一次加班后的作息变化。|Note changes after working late.",
      "可和同伴约定适合自己的活动强度。|Agree on a comfortable activity level with peers.",
      "先按自身感受调整集体活动节奏。|Adjust group activities to your comfort.",
    ],
  ];
  function interpret(o, key, en, t, F) {
    const tr = (x) => x.split("|")[+en],
      join = (a) => a.join(en ? ", " : "、"),
      xy = o.x,
      dm = TG_WX[o.g],
      idx = ne.indexOf(key);
    const roles = [xy.yongShen, xy.xiShen, xy.jiShen, xy.chouShen],
      role = (w) =>
        tr(
          ["用神|Useful ", "喜神|Favorable ", "忌神|Adverse ", "仇神|Opposing ", "闲神|Neutral "][
            roles.indexOf(w) < 0 ? 4 : roles.indexOf(w)
          ],
        ) + t(w);
    const names = ["官杀|Authority", "印星|Resource", "食伤|Output", "财星|Wealth", "比劫|Peers"].map(
      tr,
    );
    const focus = [
      [1, 1, 1, 1, 1],
      [1.5, 1.1, 1.3, 1.2, 1],
      [1.1, 1.6, 1.5, 0.8, 1],
      o.partner === "正官" ? [1.7, 1, 1, 1, 1.2] : [1, 1, 1, 1.7, 1.2],
      [1, 0.9, 1.3, 1.7, 1.15],
      [1.1, 1.3, 1.1, 1, 1],
    ];
    const rows = groups
      .map((pair, j) => {
        let hits = o.natal
          .filter((x) => pair.includes(x.star))
          .map((x) => ({
            ...x,
            wt: x.z ? hiddenWeight(x.z, DZ_CG[x.z].indexOf(x.a)) * (x.i === 1 ? 1.5 : 1) : 100,
          }))
          .sort((a, b) => b.wt - a.wt);
        let mass = hits.reduce((s, x) => s + x.wt, 0),
          visible = hits.some((x) => !x.z),
          el = hits.length ? TG_WX[hits[0].a] : null,
          pattern = !!o.patternStar && pair.includes(o.patternStar);
        return {
          j,
          hits,
          el,
          mass,
          visible,
          pattern,
          rank:
            mass * focus[idx][j] +
            (visible ? 18 : 0) +
            (pattern ? 45 : 0) +
            (el === roles[0] ? 35 : el === roles[1] ? 15 : 0),
        };
      })
      .filter((x) => x.mass)
      .sort((a, b) => b.rank - a.rank);
    const r = rows[0],
      strong = r.mass >= 150,
      avoid = roles.slice(2).includes(r.el),
      star = r.hits[0].star;
    const advice = tr(readings[idx][2 * r.j + Number(!strong || !r.visible || avoid)]);
    const lead =
      advice +
      " " +
      t(o.pattern) +
      " · " +
      tr("日主|Day Master ") +
      t(o.g) +
      (en ? " " : "") +
      t(dm) +
      " · " +
      t(xy.strengthName) +
      " · " +
      t(star) +
      (en ? " (" : "（") +
      role(r.el) +
      (en ? ")" : "）") +
      (r.el === roles[0] ? "" : " · " + role(roles[0]));
    const lens = tr(
      [
        "综合五组|All groups",
        "侧重官杀与食伤|Authority and Output weighted",
        "侧重印星与食伤|Resource and Output weighted",
        o.partner === "正官"
          ? "侧重官杀与日常相处|Authority weighted for relationships"
          : "侧重财星与日常相处|Wealth weighted for relationships",
        "侧重财星与食伤|Wealth and Output weighted",
        "侧重印星与休整|Resource weighted for rest",
      ][idx],
    );
    const why =
      lens +
      " · " +
      names[r.j] +
      tr(strong ? "偏旺| is prominent" : "分量有限| has limited weight") +
      " " +
      r.mass +
      tr("分，| points, ") +
      tr(r.visible ? "有透干|visible" : "仅藏支|hidden only") +
      (r.pattern ? tr("，与取格十神同组|, same group as the pattern marker") : "") +
      " · " +
      join(r.hits.map(F)) +
      tr(
        "。天干100，支内按藏气分100，月支乘1.5，同组满150取旺。专题再看透干、用喜与取格；仅藏、未达旺线或逢忌仇时先小步尝试。|. Each stem and branch gets 100 points. Hidden stems split the branch, with a 1.5 month multiplier. A group is prominent at 150. Visibility, helpful roles and the pattern affect selection. Hidden, lighter or adverse markers favor smaller trials.",
      );
    let out = [lead, why];
    out.advice = advice;
    if (idx !== 1) return out;
    const ranked = rows.slice().sort((a, b) => b.mass - a.mass || b.rank - a.rank),
      top = ranked[0],
      j = top.j;
    const field = (w, i) => tr(atlas[w][i]),
      pair = (label, i, fn) =>
        tr(label) +
        " " +
        roles
          .slice(i, i + 2)
          .map((w) => role(w) + " · " + fn(w))
          .join(" ｜ ");
    const view = (out.view = { jobs: [], cities: [], majors: [] });
    function collect(group, label, items) {
      view[group].push({ label, items });
      return join(items);
    }
    const jobs = (w) =>
      field(w, 2) +
      " — " +
      collect("jobs", role(w) + " · " + field(w, 2), atlas[w][3].split("/").map(tr));
    out.push(
      pair("✅ 推荐行业：|✅ Suggested industries ·", 0, jobs),
      pair("⚠ 慎入行业：|⚠ Industries to review ·", 2, jobs),
    );
    const match =
      names[j] +
      tr(top.mass >= 150 ? "偏旺| is prominent" : "相对最高，未达旺线| ranks first below threshold") +
      " " +
      top.mass +
      " · " +
      join(top.hits.map(F));
    const track = tr(
      [
        "体制与管理|public service and management",
        "教研与文职|research and documentation",
        "创作与技术|creative and technical work",
        "经营与销售|business and sales",
        "合伙与竞技|partnerships and competition",
      ][j],
    );
    out.push(
      match +
        tr(
          top.mass >= 150
            ? "。行业内可比较|. Within these sectors compare "
            : "。仅作岗位观察方向：|. Explore cautiously · ",
        ) +
        track,
    );
    view.match = match;
    const [a, b, c, d] = roles,
      num = (w) => atlas[w][1],
      digits = [...num(a), num(b)[0]],
      aux = num(dm)
        .split("")
        .find((x) => !digits.includes(x));
    if (aux && !avoidDay()) digits.push(aux);
    function avoidDay() {
      return dm === c || dm === d;
    }
    out.push(
      tr("适合的数字 · |Suggested digits · ") +
        join((view.digits = [...new Set(digits)])) +
        tr(
          "。河图数按用神两数、喜神首数，日主取首个不重复辅数，逢忌仇略过。|. Hetu uses both useful digits and the first favorable digit. Add the first unused day digit unless adverse or opposing.",
        ) +
        " " +
        [a, b].map((w) => role(w) + " " + join([...num(w)])).join(" / ") +
        tr(" · 日主数对| · Day pair ") +
        t(dm) +
        " " +
        join([...num(dm)]) +
        tr(" · 慎用| · Caution ") +
        role(c) +
        " " +
        join([...num(c)]),
    );
    const direction = (w) => role(w) + " · " + field(w, 0);
    const cities = (w) => {
      // 先按用喜分配名额，再以实际产业类象匹配十神。无产业描述的地理、气候类城市保持表序。
      const pool = atlas[w][5].split("/"),
        tags = [
          "行政",
          "高校|研发|科研",
          "营造|纺织|电子|电视|面板|机床|制造|冶炼|加工",
          "贸易|海运|港口",
          "枢纽|工程",
        ];
      const rank = (city) =>
        ranked.reduce((v, r) => v + (new RegExp(tags[r.j]).test(city) ? r.mass : 0), 0);
      return (
        direction(w) +
        " — " +
        collect(
          "cities",
          direction(w),
          pool
            .sort((x, y) => rank(y) - rank(x))
            .slice(0, w === a ? 3 : 2)
            .map(tr),
        )
      );
    };
    out.push(
      tr("适合的国内城市 · |Domestic cities · ") + cities(a) + " ｜ " + cities(b),
      tr("慎入方位 · |Directions to review · ") +
        direction(c) +
        " / " +
        direction(d) +
        tr(
          "。用神取三城，喜神取两城。方位按五行，城市按所列地理、气候或产业类比，同组优先参考十神分量对应的产业，不代表从现居地出发的方向。|. Three useful and two favorable cities, with industry ties ranked by marker weights. Directions are symbolic. Cities reflect geography, climate or industry, not bearings from home.",
        ),
    );
    const majors = (w) =>
      field(w, 2) +
      " — " +
      collect(
        "majors",
        role(w) + " · " + field(w, 2),
        atlas[w][4]
          .split("/")
          .sort((x, y) => Number(y[0] == j) - Number(x[0] == j))
          .slice(0, 3)
          .map((x) => tr(x.slice(1))),
      );
    out.push(
      pair("适合的专业 · |Suggested majors ·", 0, majors),
      pair("⚠ 慎选专业 · |Majors to review ·", 2, majors),
      match +
        tr("。同五行内优先看|. Within each element, prioritize ") +
        tr(
          [
            "管理法政|policy, law and management",
            "学术研究|academic research",
            "应用创作|applied and creative work",
            "商科经营|business",
            "团队实训|team projects",
          ][j],
        ) +
        tr(
          "。填志愿时对照选科要求、课程和兴趣，类象不作录取或择业依据。|. Check prerequisites, courses and interests. Symbolic links cannot determine admissions or careers.",
        ),
    );
    return out;
  }
  var ne = ["overall", "career", "study", "love", "wealth", "health"],
    we = ["正财", "偏财"],
    je = ["正官", "七杀"],
    qe = ["正印", "偏印"],
    ke = ["食神", "伤官"],
    be = [..."木火土金水"];
  function Se(o, h, f) {
    let { dayName: i, xy: m, dayPillar: T, monthPillar: A, liunian: j } = o,
      d = be.map((n) => h[n]),
      I = d.reduce((n, c) => n + c),
      G = (n) => be.filter((c) => h[c] === n(...d)),
      L = G(Math.max),
      x = G(Math.min),
      D = be.map((n, c) => ({ k: n, value: d[c], pct: +((100 * d[c]) / I).toFixed(1) })),
      a = (n) => getShiShen(i, n),
      e = o.basePillars.flatMap(({ gan: n, zhi: c }, v) => [
        ...(v === 2 ? [] : [{ i: v, a: n, star: a(n) }]),
        ...DZ_CG[c].map((N) => ({ i: v, a: N, z: c, star: a(N) })),
      ]),
      b = o.gender === "female" ? je : we,
      r = {
        overall: [],
        career: [...je, "正印"],
        study: [...qe, ...ke],
        love: b,
        wealth: [...we, ...ke],
        health: [],
      };
    function t(n) {
      if (!n) return null;
      let [c, v] = n,
        N = DZ_CG[v][0],
        Y = [a(c), a(N)],
        F = [TG_WX[c], DZ_WX[v]],
        y = [c, ...DZ_CG[v]]
          .map((P, U) => ({ a: P, hidden: U > 0, star: a(P) }))
          .filter((P) => we.includes(P.star));
      return { gz: n, a: c, z: v, b: N, stars: Y, wx: F, cash: y, n: y.length };
    }
    let u = j.map(({ year: n, gz: c, score: v, dayun: N }) => ({
        year: n,
        score: v,
        y: t(c),
        dy: t(N),
      })),
      g = u[0].year,
      q = (n) =>
        n === m.yongShen ? 2 : n === m.xiShen ? 1 : n === m.jiShen ? -1 : n === m.chouShen ? -2 : 0,
      S = {};
    for (let n of ne) {
      let F = function (w) {
          return w
            ? n === "health"
              ? w.wx.reduce((W, B) => W + (L.includes(B) ? 3 : x.includes(B) ? 2 : 0), 0)
              : n === "overall"
                ? w.wx.reduce((W, B) => W + Math.abs(q(B)), 0)
                : w.stars.reduce((W, B, O) => {
                    let J = c.indexOf(B);
                    return W + (J < 0 ? 0 : (J < 2 ? 4 : 2) - (O ? 1 : 0));
                  }, 0) + (n === "wealth" ? w.n : 0)
            : 0;
        },
        c = r[n],
        v = ["love", "health", "overall"].includes(n),
        N = v ? T.zhi : A.zhi,
        Y = (w) => (w ? (LIU_HE[N] === w.z ? 1 : LIU_CHONG[N] === w.z ? -1 : 0) : 0),
        y = u.map((w) => {
          let { y: H, dy: W, score: B } = w,
            O = Y(H),
            J = Y(W),
            te = W?.gz === H.gz,
            V = W && H.stars.some((oe) => c.includes(oe) && W.stars.includes(oe)),
            se = n === "overall" ? Math.abs(B - 50) / 4 : 0,
            ae =
              2 * F(H) +
              F(W) +
              (O ? (n === "love" ? 10 : 3) : 0) +
              (J ? 1 : 0) +
              (te ? 3 : 0) +
              (V ? 2 : 0) +
              se;
          return { ...w, rel: O, cycleRel: J, join: V, repeat: te, rank: ae };
        }),
        P = y
          .slice()
          .sort((w, H) => H.rank - w.rank || w.year - H.year)
          .slice(0, 3)
          .sort((w, H) => w.year - H.year),
        U = e.filter((w) => c.includes(w.star)).sort((w, H) => +!!w.z - +!!H.z),
        Q = f.map(({ month: w, gz: H, score: W }, B) => {
          let O = t(H),
            J = Y(O),
            te = B ? W - f[B - 1].score : 0,
            V = O.stars.filter((ae) => ["劫财", "七杀", "伤官"].includes(ae)).length,
            se =
              n === "overall"
                ? 0
                : F(O) * 2 + J * (n === "love" ? 15 : 6) - V * (n === "wealth" ? 8 : 3);
          return { detail: f[B], month: w, p: O, rel: J, score: W, change: te, value: W + se };
        });
      S[n] = { key: n, day: v, anchor: N, target: c, hits: U, rows: y, picks: P, monthly: Q };
    }
    let k = [];
    return (
      o.basePillars.forEach(({ zhi: n }, c) =>
        o.basePillars.slice(c + 1).forEach(({ zhi: v }) => {
          (LIU_HE[n] === v || LIU_CHONG[n] === v) && k.push({ a: n, b: v, join: LIU_HE[n] === v });
        }),
      ),
      {
        first: g,
        topics: S,
        years: u,
        natal: e,
        hi: L,
        lo: x,
        stats: D,
        x: m,
        g: i,
        z: T.zhi,
        relations: k,
        unknown: o.unknown,
        pattern: o.geju.name,
        patternStar: o.geju.selectedStem ? getShiShen(i, o.geju.selectedStem) : o.geju.monthRole,
        partner: b[0],
        status: o.geju.chengBai,
        pillars: o.basePillars.map((n) => n.gan + n.zhi),
      }
    );
  }
  function ve(o, h) {
    let {
        first: f,
        topics: i,
        natal: m,
        hi: T,
        lo: A,
        stats: j,
        x: d,
        g: I,
        z: G,
        relations: L,
        unknown: x,
        pattern: D,
        pillars: a,
      } = o,
      e = (s, l) => (h ? l : s),
      { word: b, gz: r } = window.topicTerms,
      t = (s) =>
        h
          ? s === "月令杂气土旺（未透他格）"
            ? "Mixed month · Earth prevails without another visible pattern"
            : b(s)
          : s,
      u = (s) => (h ? r(s) : s),
      g = (s) => s.map(t).join(e("、", ", ")),
      q = e(
        ["命格总评", "事业", "学业", "姻缘", "财运", "健康"],
        ["Overview", "Career", "Study", "Relationships", "Wealth", "Wellbeing"],
      ),
      S = (s) =>
        s === d.yongShen
          ? e("用", "useful")
          : s === d.xiShen
            ? e("喜", "favored")
            : s === d.jiShen
              ? e("忌", "adverse")
              : s === d.chouShen
                ? e("仇", "opposing")
                : e("平", "neutral"),
      k = (s) => t(s) + " " + S(s),
      n =
        e("日主", "Day Master ") +
        t(I) +
        e("", " ") +
        t(TG_WX[I]) +
        " · " +
        t(d.strengthName) +
        " · " +
        e("用神 ", "Useful ") +
        t(d.yongShen) +
        " · " +
        e("喜神 ", "Favorable ") +
        t(d.xiShen),
      c = (s) =>
        s ? e("大运 ", "Cycle ") + u(s.gz) + " " + g(s.stars) : e("尚未起运", "Before first cycle"),
      v = e(
        "流年天干与地支全部藏干中，每见一次正财或偏财计一次。",
        "Counts Direct and Indirect Wealth in the year stem and all hidden stems of its branch.",
      ),
      N = e(
        "民俗应期仅供观察，不预测收益、疾病或必然事件。",
        "For cultural reflection only. These cues cannot predict returns, illness or events.",
      ),
      Y = e(["年", "月", "日", "时"], ["Year", "Month", "Day", "Hour"]),
      F = (s) =>
        e(
          Y[s.i] + (s.z ? "支" + s.z + "藏" : "干") + s.a + "为" + s.star,
          Y[s.i] + (s.z ? " branch " + t(s.z) + " hides " : " stem ") + t(s.a) + " · " + t(s.star),
        ),
      w = [
        [
          "新职责会占用哪些时间？|Review how new duties affect your time.",
          "回顾旧计划，保留有效做法。|Review and retain what works.",
          "先做小样，再征求反馈。|Test a prototype.",
          "对照目标盘点资源。|Match resources to goals.",
          "约定分工与复盘时间。|Agree on roles and a review date.",
        ],
        [
          "把岗位边界与考核标准写清，再谈新职责。|Clarify duties and review criteria.",
          "先找导师听取反馈，再选择进修方向。|Seek feedback before choosing training.",
          "整理案例，争取试做机会。|Prepare a demo for a trial project.",
          "核实项目资源和实际报酬。|Check resources and compensation.",
          "约定谁拍板、谁交付。|Decide who approves and who delivers.",
        ],
        [
          "用限时模拟检验备考节奏。|Try a timed mock exam.",
          "串联笔记，隔天闭卷复述。|Outline notes and recall them tomorrow.",
          "用讲题或作品检验掌握程度。|Teach or demonstrate what you learned.",
          "用新知识解决实际问题。|Apply new skills to a practical task.",
          "和同伴互批，记录不同解法。|Exchange work and compare methods.",
        ],
        [
          "谈清如何分担责任，也保留各自选择。|Discuss duties and room for choice.",
          "先听对方需要怎样的支持，再给建议。|Ask what support is wanted.",
          "用具体请求表达期待。|State your expectations clearly.",
          "借共同安排谈谈时间和开支。|Discuss time and shared expenses.",
          "谈谈独处和见面的频率。|Discuss time together and apart.",
        ],
        [
          "核对合同交付节点和应收日期。|Check milestones and payment dates.",
          "整理凭证，检查长期订阅。|Review receipts and subscriptions.",
          "对照投入工时与实际回款。|Compare hours spent with payments.",
          "分开记录稳定与临时进账。|Track regular and occasional receipts separately.",
          "共同开支先约定分摊和结算日期。|Agree on cost sharing and settlement dates.",
        ],
        [
          "检查忙碌日程里是否留了休息空档。|Check for breaks on busy days.",
          "回看哪些休息安排容易坚持。|Identify sustainable routines.",
          "连续活动之间预留恢复时间。|Leave recovery time between activities.",
          "把加班和休息一并记进日历。|Plan for overtime and downtime.",
          "与同伴约好休息时间，按实际状态调整。|Plan breaks and adjust to how you feel.",
        ],
      ],
      H = (s, l) =>
        w[ne.indexOf(s)][
          ["正官七杀", "正印偏印", "食神伤官", "正财偏财", "比肩劫财"].findIndex((p) => p.includes(l))
        ].split("|")[+h];
    function W(s, l) {
      let p = s.day ? e("日支", "day branch ") : e("月支", "month branch ");
      return l ? (l > 0 ? e("六合", "combines with ") : e("冲", "clashes with ")) + p + t(s.anchor) : "";
    }
    function B(s, l) {
      let { key: p, target: re } = s,
        { y: C, dy: X, rel: M, cycleRel: Z, year: pe, join: me, repeat: he } = l,
        _ = C.stars.find((z) => re.includes(z)) || C.stars[0],
        R = pe + " · " + u(C.gz),
        ye = p === "love" && M ? (M > 0 ? e("日支逢合", "Day pair") : e("日支逢冲", "Day clash")) : t(_),
        ee = [
          c(X) + (Z ? e("，", ", ") + W(s, Z) : ""),
          e("流年干", "Year stem ") +
            t(C.a) +
            " " +
            t(C.stars[0]) +
            e("，支", " / branch ") +
            t(C.z) +
            e("藏", " holds ") +
            t(C.b) +
            " " +
            t(C.stars[1]),
          W(s, M),
          he
            ? e("岁运并临", "Year repeats cycle")
            : me
              ? e("岁运同见", "Both show ") +
                t(C.stars.find((z) => re.includes(z) && X.stars.includes(z)))
              : "",
          C.wx.map(k).join(" / "),
        ];
      (p === "health" &&
        ee.push(
          C.wx.some((z) => T.includes(z))
            ? e("再见原局高占比五行", "Reinforces the largest share")
            : C.wx.some((z) => A.includes(z))
              ? e("补入低占比五行", "Adds to the smallest share")
              : "",
        ),
        p === "wealth" && ee.push(O(C)),
        p === "overall" && ee.push(e("岁运分 ", "Annual score ") + l.score));
      let K = H(p, _);
      (p === "love" &&
        M &&
        (K =
          M > 0
            ? e(
                "适合讨论共同计划，先确认双方是否愿意。",
                "Discuss a shared plan and check for mutual interest.",
              )
            : e(
                "计划有分歧时先各说底线，留时间再商量。",
                "Share limits if plans conflict and allow time to reconsider.",
              )),
        p === "wealth" &&
          _ === "偏财" &&
          (K = e(
            "把临时项目的预期款与已收款分栏记录。",
            "Record expected and received project fees separately.",
          )));
      let ie = C.wx.some((z) => d.wxGood.includes(z)),
        ce = C.wx.some((z) => d.wxAvoid.includes(z)),
        le = X?.wx.some((z) => d.wxGood.includes(z)),
        de = X?.wx.some((z) => d.wxAvoid.includes(z)),
        fe = X
          ? he
            ? e("岁运并临，同一干支在两层重现。", "The year repeats both parts of the cycle.")
            : me
              ? e("专题十神在岁运两层呼应。", "The cycle and year share a topic marker.")
              : ie && ce
                ? e("年干支喜忌兼见，宜分步观察。", "The year mixes supportive and adverse elements.")
                : le && ie
                  ? e("运、年都见喜用。", "Cycle and year both show supportive elements.")
                  : de && ie
                    ? e(
                        "运中见忌，流年有喜用调和。",
                        "The year offsets an adverse element in the cycle.",
                      )
                    : le && ce
                      ? e("运中见喜用，流年也有牵制。", "The year tempers support from the cycle.")
                      : de && ce
                        ? e(
                            "岁运都见忌神或仇神，宜留余量。",
                            "Both periods contain adverse elements. Leave room for change.",
                          )
                        : M
                          ? e(
                              "流年引动原局" + (s.day ? "日" : "月") + "支。",
                              "The year activates the natal " + (s.day ? "day" : "month") + " branch.",
                            )
                          : e("本年从十神分工看变化。", "Consider how the annual roles differ.")
          : e("未交大运，仅参照流年。", "No cycle yet. Read the year alone.");
      return (
        X && (ee[0] += " (" + X.wx.map(k).join(" / ") + ")"),
        _ === "七杀" &&
          p === "career" &&
          (K = e(
            "临时任务先确认授权和截止日，避免把协助变成长期加责。",
            "Confirm authority and deadlines before a temporary assignment becomes permanent.",
          )),
        _ === "偏印" &&
          p === "study" &&
          (K = e(
            "试用两种解法处理同一题，再标出各自适用的条件。",
            "Solve one problem two ways and note when each method applies.",
          )),
        p === "health" &&
          M < 0 &&
          (K = e(
            "日程变动时，先在日历里保留原有的休息时段。",
            "Protect an existing rest period when plans change.",
          )),
        { header: R, focus: ye, tip: fe + " " + K, basis: ee.filter(Boolean).join(" · ") }
      );
    }
    function O(s) {
      return (
        e("财星", "Wealth ") +
        s.n +
        (s.n
          ? " · " +
            s.cash
              .map(
                (l) =>
                  e(l.hidden ? "藏" : "透", l.hidden ? "hidden " : "visible ") +
                  t(l.a) +
                  " " +
                  t(l.star),
              )
              .join(" / ")
          : "")
      );
    }
    function J(s, l) {
      let p = i[s],
        re = interpret(o, s, h, t, F),
        C = q[l],
        X = p.target.length
          ? [
              e("取", "Markers · ") + g(p.target),
              p.hits.length
                ? p.hits.map(F).join(" / ")
                : e("原局天干与藏干均未见所取十神", "No matching visible or hidden stems"),
            ].join(" · ")
          : s === "health"
            ? j.map((Z) => t(Z.k) + " " + Z.pct + "%").join(" · ")
            : a.map(u).join(" · "),
        M = {
          overall: e("看岁运分起伏与喜忌", "Annual score shifts and element roles"),
          career: e("看官杀、正印与月支合冲", "Authority, Direct Resource and month interactions"),
          study: e("看印星、食伤与月支合冲", "Resource, Output and month interactions"),
          love: e("看配偶星与日支合冲", "Partner markers and day interactions"),
          wealth: e("看财星、食伤与月支合冲", "Wealth, Output and month interactions"),
          health: e("看强弱五行再现与日支合冲", "Element extremes and day interactions"),
        }[s];
      return {
        title: C,
        selection: M,
        evidence: X,
        intro: re,
        years: p.picks.map((Z) => B(p, Z)),
        all: p.rows.map((Z) => B(p, Z)),
        questions: te(p),
      };
    }
    function te(s) {
      let { key: l, monthly: p } = s;
      return {
        overall: [
          ["哪几个月整体运势更好？", "Which months look more supportive?", 1],
          ["哪几个月处于低谷期？", "Which months score lower?", -1],
          ["哪几个月最容易出现转折？", "Which months show a shift?", 0],
          ["哪几个月适合主动发力？", "When could I take initiative?", 2],
          ["哪几个月需要谨慎应对？", "When should I slow down?", -2],
        ],
        love: [
          ["哪几个月关系更稳定？", "When could I build stability?", 1],
          ["哪几个月最易出现分歧？", "When might views differ?", -1],
          ["哪几个月适合确定未来？", "When could we discuss plans?", 2],
        ],
        wealth: [
          ["哪几个月资金更宽松？", "When might budgets feel easier?", 1],
          ["哪几个月花销压力较大？", "When should I review expenses?", -1],
          ["哪几个月不宜冲动花钱？", "When should I pause before buying?", -2],
        ],
        study: [
          ["哪几个月适合集中复习？", "When could I focus on review?", 1],
          ["哪几个月适合练习表达？", "When could I practise presenting?", 2],
        ],
        career: [
          ["哪几个月适合争取新职责？", "When could I ask for new duties?", 1],
          ["哪几个月宜复核进度？", "When should I review deadlines?", -1],
        ],
        health: [["哪几个月宜多留休息时间？", "When could I leave more time for breaks?", -1]],
      }[l].map(([C, X, M]) => {
        let Z = (_) =>
            M === 0
              ? Math.abs(_.change)
              : Math.sign(M) * _.value +
                (Math.abs(M) === 2
                  ? 12 *
                    _.p.stars.filter((R) =>
                      (M < 0
                        ? ["劫财", "偏财"]
                        : l === "love"
                          ? s.target
                          : ["食神", "伤官", "正官"]
                      ).includes(R),
                    ).length
                  : 0),
          pe = e(C, X),
          he = p
            .filter((_) => M || _.month > 1)
            .sort(
              (_, R) =>
                Z(R) - Z(_) ||
                (Math.sign(M) || 1) *
                  (R.detail.raw - _.detail.raw || R.detail.interaction - _.detail.interaction) ||
                _.month - R.month,
            )
            .slice(0, 3)
            .map(({ month: _, p: R, rel: ye, score: ee, change: K, detail: dt }) => {
              let dates = dt.dates
                  .map(([mm, dd]) =>
                    e(
                      mm + "月" + dd + "日",
                      [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                      ][mm - 1] +
                        " " +
                        dd,
                    ),
                  )
                  .join("–"),
                ie = t(R.z) + e("月（约", " month (approx. ") + dates + e("）", ")"),
                sign = (v) => (v > 0 ? "+" : "") + Number(v.toFixed(2)),
                links = dt.links
                  .map(
                    ([j, z, k]) =>
                      Y[j] +
                      " " +
                      t(z) +
                      " " +
                      e(["合", "冲", "刑", "害"], ["combination", "clash", "penalty", "harm"])[k],
                  )
                  .join(" / "),
                flow = e(
                  ["克日", "生日", "泄日", "耗日", "助日"],
                  ["controls", "nourishes", "drains", "costs effort for", "supports"],
                )[dt.g],
                ce = [
                  e("流月十神 · 干", "Monthly Ten Gods · stem ") +
                    t(R.a) +
                    " " +
                    t(R.stars[0]) +
                    e("，支", " / branch ") +
                    t(R.z) +
                    e("本气", " primary ") +
                    t(R.b) +
                    " " +
                    t(R.stars[1]),
                  R.wx.map(k).join(" / "),
                  W(s, ye),
                  e("月分 ", "Base score ") + ee + e("/100，相对比较", "/100, relative comparison"),
                  e("干支", "Stem and branch ") + sign(dt.base),
                  e("藏干", "Hidden ") +
                    DZ_CG[R.z].map((x) => t(x) + " " + k(TG_WX[x])).join(" / ") +
                    " " +
                    sign(dt.hidden),
                  flow +
                    e("主，同党", " the Day Master, support ") +
                    d.tongPct +
                    "%" +
                    e("，流干同类原局权重", " · natal weight of stem element ") +
                    dt.weight +
                    " " +
                    sign(dt.force),
                  (links || e("无合冲刑害", "No branch links")) + " " + sign(dt.interaction),
                  e(
                    dt.hot ? "偏燥调候" : dt.cold ? "寒湿调候" : "调候中性",
                    dt.hot ? "Dry chart" : dt.cold ? "Cold damp chart" : "Neutral climate",
                  ) +
                    " " +
                    sign(dt.climate),
                  M === 0 ? e("较上月 ", "Change ") + (K > 0 ? "+" : "") + K : "",
                ].filter(Boolean),
                le =
                  M === 2 && l === "study"
                    ? R.stars.find((z) => ["食神", "伤官"].includes(z))
                    : R.stars.find((z) => s.target.includes(z)),
                de = {
                  正印: e("正印重梳理，可归纳主线。", "Direct Resource favors an outline."),
                  偏印: e(
                    "偏印重联想，可对照不同解法。",
                    "Indirect Resource suggests comparing approaches.",
                  ),
                  食神: e("食神看持续输出，可安排练习。", "Eating God suggests steady practice."),
                  伤官: e("伤官看表达，可先试讲一遍。", "Hurting Officer suggests a rehearsal."),
                  正财: e("正财看固定安排。", "Direct Wealth points to recurring commitments."),
                  偏财: e("偏财看临时机会。", "Indirect Wealth points to occasional opportunities."),
                  正官: e("正官看规则和承诺。", "Direct Officer points to commitments."),
                  七杀: e("七杀看时限与压力。", "Seven Killings points to deadlines."),
                  比肩: e("比肩看平等协作。", "Peer suggests sharing tasks."),
                  劫财: e("劫财看资源分配。", "Rob Wealth highlights shared resources."),
                }[le || R.stars[0]],
                fe =
                  M === -2
                    ? e("非必要开支隔天再决定。", "Revisit optional purchases tomorrow.")
                    : H(l, le || R.stars[0]);
              return {
                label: ie + " · " + u(R.gz),
                reason: ce.join(" · "),
                advice:
                  de +
                  " " +
                  (M === -2 && l === "overall"
                    ? e("先确认期限，给变动留出余量。", "Check deadlines and leave room for changes.")
                    : fe),
              };
            });
        return { q: pe, answers: he };
      });
    }
    let V = ne.map(J),
      se = f + "–" + (f + 9),
      ae = (s, l) => e(s, l),
      oe = x ? e("三柱估算 · 时柱不详", "Three pillars · Hour unknown") : e("四柱八字", "Four Pillars"),
      xe = e(
        "取公历15日所在节气月。基础50加干支喜忌、藏干、流干生克、合冲刑害和调候后取整。专题另按十神和合冲排序，转折看月分差。权重仅供民俗比较。",
        "Solar month containing the 15th. Start at 50, add element roles, hidden stems, Day Master interaction, branch links and climate, then round. Topics also rank markers and branch links. Shifts use adjacent differences. Folklore weights only.",
      );
    return {
      sections: V,
      year: B,
      cash: O,
      pair: u,
      w: t,
      rule: v,
      span: se,
      ref: n,
      meta: oe,
      data: () => [
        oe,
        a.map(u).join(" "),
        n,
        t(D),
        V[5].evidence,
        se + " " + v,
        o.years.map((s) => s.year + " " + O(s.y)).join(" / "),
        f + " " + xe,
        ...V.flatMap((s) => [
          s.title + " · " + s.intro.join(" "),
          s.evidence,
          ...s.years.map((l) => l.header + " " + l.basis + " " + l.tip),
        ]),
        N,
      ],
      warning: N,
      method: xe,
      cycle: c,
      label: ae,
    };
  }
  var ue = (o) => document.getElementById(o),
    ze = (o) => String(o).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;"),
    E = (o, h, f = "span", i = "") =>
      "<" + f + ' class="' + i + '" data-en38="' + ze(h) + '">' + ze(o) + "</" + f + ">",
    $ = (o, h) => E(o, h, "p", "bz-note"),
    Te = () => document.documentElement.lang === "en";
  function Re(o, h, f) {
    let { years: i, stats: m } = o,
      T = (a) => 28 + a * 29,
      A = (a) => 112 - a * 40,
      j = i.map(({ y: a }, e) => T(e) + "," + A(a.n)).join(" "),
      d =
        '<figure class="bz-fig">' +
        E("流年财星走势", "Annual Wealth stars", "figcaption") +
        '<svg viewBox="0 0 308 144" aria-hidden="true">' +
        [0, 1, 2]
          .map(
            (a) =>
              '<path class="bz-guide" d="M20 ' +
              A(a) +
              'H300"/><text x="8" y="' +
              (A(a) + 4) +
              '">' +
              a +
              "</text>",
          )
          .join("") +
        '<polygon class="bz-wash" points="28,125 ' +
        j +
        ' 289,125"/><polyline class="bz-line" points="' +
        j +
        '"/>' +
        i
          .map(
            ({ year: a, y: e }, b) =>
              '<circle class="bz-dot" cx="' +
              T(b) +
              '" cy="' +
              A(e.n) +
              '" r="3.8"/><text x="' +
              T(b) +
              '" y="' +
              (A(e.n) - 10) +
              '">' +
              e.n +
              '</text><text x="' +
              T(b) +
              '" y="134">' +
              (b ? String(a).slice(-2) : a) +
              "</text>",
          )
          .join("") +
        "</svg>" +
        $(h.rule + "与收入高低无关。", f.rule + " This does not measure income.") +
        "<details><summary>" +
        E("逐年查看财星出处", "Inspect each year") +
        "</summary>" +
        i
          .map(({ year: a, y: e }) =>
            $(a + " " + e.gz + " · " + h.cash(e), a + " " + f.pair(e.gz) + " · " + f.cash(e)),
          )
          .join("") +
        "</details></figure>",
      I = (a, e, b = 0) => {
        let r = (a * 2 * Math.PI) / 5;
        return [154 + Math.sin(r) * e, 119 - Math.cos(r) * e + b].map((t) => t.toFixed(2));
      },
      G = (a) => m.map((e, b) => I(b, a)).join(" "),
      L = Math.max(...m.map((a) => a.value)),
      x = m.map((a, e) => I(e, (78 * a.value) / L)),
      D =
        '<figure class="bz-fig">' +
        E("五行强弱 · 原局占比", "Five elements · Natal shares", "figcaption") +
        '<svg viewBox="0 0 308 233" aria-hidden="true">' +
        [1, 2, 3, 4].map((a) => '<polygon class="bz-guide" points="' + G(19.5 * a) + '"/>').join("") +
        m.map((a, e) => '<path class="bz-guide" d="M154 119L' + I(e, 78) + '"/>').join("") +
        '<polygon class="bz-shape" points="' +
        x.join(" ") +
        '"/>' +
        m
          .map(({ k: a, pct: e }, b) => {
            let [r, t] = I(b, 111, 7);
            return (
              '<circle class="bz-dot" cx="' +
              x[b][0] +
              '" cy="' +
              x[b][1] +
              '" r="3.5"/><text data-en38="' +
              f.w(a) +
              '" x="' +
              r +
              '" y="' +
              t +
              '">' +
              a +
              '</text><text x="' +
              r +
              '" y="' +
              (+t + 16) +
              '">' +
              e +
              "%</text>"
            );
          })
          .join("") +
        "</svg>" +
        $(
          "天干与藏干按原盘权重合计，最强一项为外圈。仅作民俗参考，不用于诊断。如有不适请就医。",
          "Weighted stems include hidden stems. The outer ring marks the highest share. For cultural use only. Consult a professional for symptoms.",
        ) +
        "</figure>";
    return { wealth: d, health: D };
  }
  function topic481(j, d) {
    const z = j.intro,
      e = d.intro,
      a = z.view,
      b = e.view;
    const fold = (body, cn = "盘面依据", en = "Chart evidence") =>
      '<details class="proof481">' + E(cn, en, "summary") + body + "</details>";
    let html =
      E(z.advice, e.advice, "p", "bz-lead") +
      fold(
        $(z[0].slice(z.advice.length), e[0].slice(e.advice.length)) +
          $(z[1], e[1]) +
          $(j.evidence, d.evidence),
      );
    if (!a) return html;
    function panel(id, cn, en, body, warn = false) {
      return (
        '<section class="part481 ' +
        (warn ? "warn481" : "") +
        '" data-kind="' +
        id +
        '">' +
        E(cn, en, "h4") +
        body +
        "</section>"
      );
    }
    function list(key, start = 0) {
      return a[key]
        .slice(start, start + 2)
        .map(({ label, items }, i) => {
          const other = b[key][start + i],
            city = key === "cities";
          return (
            (city ? "" : E(label, other.label, "div", "group481")) +
            '<div class="chips481">' +
            items
              .map(
                (v, k) =>
                  '<span class="chip481">' +
                  E(v, other.items[k]) +
                  (city ? E(label, other.label, "small") : "") +
                  "</span>",
              )
              .join("") +
            "</div>"
          );
        })
        .join("");
    }
    const tip = (n) =>
      $(z[n].slice(a.match.length).replace(/^。/, ""), e[n].slice(b.match.length).replace(/^\. /, ""));
    html +=
      panel(
        "jobs",
        "推荐行业",
        "Suggested industries",
        list("jobs") + tip(4) + fold($(a.match, b.match), "岗位依据", "Role evidence"),
      ) +
      panel("avoid", "慎入行业", "Industries to review", list("jobs", 2), true) +
      panel(
        "digits",
        "适合的数字",
        "Suggested digits",
        '<div class="chips481">' +
          a.digits.map((v) => "<b>" + v + "</b>").join("") +
          "</div>" +
          fold(
            $(z[5].slice(z[5].indexOf("。") + 1), e[5].slice(e[5].indexOf(". ") + 2)),
            "数字依据",
            "Digit selection",
          ),
      ) +
      panel(
        "cities",
        "适合的国内城市",
        "Domestic cities",
        list("cities") +
          $(z[7].split("。")[0], e[7].split(". ")[0]) +
          fold(
            $(z[7].split("。").slice(1).join("。"), e[7].split(". ").slice(1).join(". ")),
            "城市依据",
            "City selection",
          ),
      ) +
      panel("majors", "推荐专业", "Suggested majors", list("majors") + tip(10)) +
      panel("review", "慎选专业", "Majors to review", list("majors", 2), true);
    return html;
  }

  function Ee(o, h, f) {
    let i = Re(o, h, f),
      m = new Set();
    return (
      ne.forEach((T, A) => {
        let j = h.sections[A],
          d = f.sections[A],
          I = ue("bazi-" + T),
          G =
            '<div class="bz-topic">' +
            topic481(j, d) +
            (i[T] || "") +
            '<div class="bz-kicker">' +
            E("应期参考", "Timing cues", "b") +
            "<span>" +
            h.span +
            "</span></div>" +
            $(
              j.selection + "，列出关联较强的三年。",
              d.selection + ". Three relevant years are shown.",
            ) +
            '<div class="bz-list">' +
            j.years
              .map((x, D) => {
                let a = d.years[D];
                return (
                  "<article>" +
                  E(x.header, a.header, "strong") +
                  E(x.focus, a.focus, "em") +
                  E(x.tip, a.tip, "p") +
                  $(x.basis, a.basis) +
                  "</article>"
                );
              })
              .join("") +
            "</div>" +
            (o.unknown
              ? $("三柱估算，交运时间待核。", "Three-pillar estimate. Cycle dates are approximate.")
              : "") +
            '<button type="button" class="bz-share action27">' +
            E("分享本专题", "Share this topic") +
            "</button></div>",
          L = ue("bazi-mq-" + T);
        ((I.innerHTML = G),
          (L.innerHTML =
            E(o.first + " · 月份问答", o.first + " · Monthly questions", "b") +
            j.questions
              .map(({ q: x, answers: D }, a) => {
                let e = d.questions[a];
                return (
                  '<button type="button" aria-expanded="false" class="month-q">' +
                  E(x, e.q) +
                  '</button><div class="month-q-ans">' +
                  D.map(({ label: b, reason: r, advice: t }, u) => {
                    let g = e.answers[u];
                    return (
                      "<div>" +
                      E(b, g.label, "strong") +
                      E(t, g.advice, "p") +
                      E(r, g.reason, "p") +
                      "</div>"
                    );
                  }).join("") +
                  $(h.method, f.method) +
                  "</div>"
                );
              })
              .join("")),
          L.querySelectorAll(".month-q").forEach(
            (x, D) =>
              (x.onclick = () => {
                let a = x.classList.toggle("opened");
                x.setAttribute("aria-expanded", a);
                let e = A + "-" + D;
                a ? m.add(e) : m.delete(e);
              }),
          ));
      }),
      m
    );
  }
  function Ge(o, h, f) {
    let i = Se(o, h, f),
      m = ve(i, !1),
      T = ve(i, !0),
      A = Ee(i, m, T),
      j = -1,
      d = () => (Te() ? T : m);
    function I(r) {
      return Array.from(A).flatMap((t) => {
        let [u, g] = t.split("-").map(Number);
        if (j !== -1 && j !== u) return [];
        let q = r.sections[u].questions[g];
        return [q.q, ...q.answers.map((S) => [S.label, S.reason, S.advice].join(" · "))];
      });
    }
    function G() {
      let r = d(),
        t = r.label,
        u = r.sections[j],
        g = i.pillars.map(r.pair).join(" "),
        q = [
          t("观澜阁 · 八字", "BaZi") + " · " + (u?.title || t("八字全解", "All topics")),
          t("【盘面数据】", "[Chart]"),
          r.meta,
          g,
          r.ref,
          r.w(i.pattern),
          o.unknown
            ? t("候选时柱与十神", "Possible hour pillars") +
              " " +
              SHICHEN_NAMES.map((k, n) => {
                let c = getHourPillar(i.g, n);
                return r.pair(c.gan + c.zhi) + " " + r.w(getShiShen(i.g, c.gan));
              }).join(" / ")
            : o.useTrueSolar
              ? t("真太阳时校正", "Solar correction applied")
              : t("钟表时间", "Civil time"),
          t("【关键结论】", "[Reading]"),
        ];
      u
        ? (q.push(
            r.span,
            u.selection,
            ...u.intro,
            u.evidence,
            ...u.years.map((k) => k.header + " " + k.basis + " " + k.tip),
          ),
          j === 4 && q.push(r.rule, ...i.years.map((k) => k.year + " " + r.cash(k.y))),
          q.push(r.warning))
        : (q.push(
            ...i.pillars.map((k, n) =>
              [
                t("年月日时"[n] + "柱", ["Year", "Month", "Day", "Hour"][n]),
                r.pair(k),
                n === 2 ? t("日主", "Day Master") : r.w(getShiShen(i.g, k[0])),
                t("藏干 ", "Hidden ") + DZ_CG[k[1]].map(r.w).join(" / "),
              ].join(" · "),
            ),
          ),
          q.push(
            t("同党 ", "Support ") + i.x.tongPct + "% · " + t("忌神 ", "Adverse ") + r.w(i.x.jiShen),
            ...r.data().slice(4),
          ));
      let S = I(r);
      return (
        S.length && q.push(i.first + " " + r.method, ...S),
        [
          ...q,
          t("【解读请求】", "[Request]"),
          t(
            "结合原局与所列大运、流年十神，按专题解释应期与局限。若附月问答，解释流月依据。请勿推断身份、疾病或投资收益。",
            "Explain timing and limits by topic using the chart, cycles and annual Ten Gods. Explain any monthly evidence included. Do not infer identity, illness or financial returns.",
          ),
        ].join(`
`)
      );
    }
    function L() {
      let r = Te(),
        t = d(),
        u = t.sections[j],
        g = t.label;
      return {
        en: r,
        title: u?.title || g("八字全解", "All topics"),
        date: t.span + " · " + t.meta,
        paint({ main: q, caption: S, list: k, grid: n, label: c, red: v, ink: N, script: Y }) {
          (n(i.pillars, i.pillars.length, (y, P, U) => {
            c(y, g("年月日时"[U] + "柱", ["Year", "Month", "Day", "Hour"][U]));
            let Q = document.createElement("div");
            ((Q.style.cssText = Y(r ? 20 : 34, U === 2 ? v : N)),
              (Q.textContent = t.pair(P)),
              y.append(Q),
              c(y, U === 2 ? g("日主", "Day Master") : t.w(getShiShen(i.g, P[0]))));
          }),
            S(t.ref),
            u
              ? (S(u.intro.join(" ")),
                S(u.evidence),
                q(g("应期参考", "Timing cues"), 28),
                k(u.years.map((y) => [y.header, y.basis + " · " + y.tip])),
                j === 4 &&
                  S(
                    g("财星次数 ", "Wealth counts ") +
                      t.span +
                      " · " +
                      i.years.map((y) => y.y.n).join(" / "),
                  ))
              : (q(g("应期参考", "Timing cues"), 28),
                k(
                  t.sections.map((y) => [
                    y.title,
                    y.years.map((P) => P.header.split(" · ")[0] + " " + P.focus).join(" / "),
                  ]),
                ),
                S(g("流年财星次数 ", "Annual Wealth counts ") + i.years.map((y) => y.y.n).join(" / ")),
                S(t.sections[5].evidence)));
          let F = I(t).slice(-4);
          (F.length && (q(i.first + " · " + F[0], 24), F.slice(1, 4).forEach((y) => S(y))),
            S(t.warning));
        },
      };
    }
    let x = ue("bazi-share-area");
    (x.querySelector(".copy27")?.cancelReading?.(),
      ue("bz-scope")?.remove(),
      x.querySelector(".bz-hint")?.remove());
    let D = M27.attach("bazi-share-area", "八字", [], [], "", G);
    MSMPoster.add(D, L);
    let a = document.createElement("label");
    ((a.id = "bz-scope"),
      (a.innerHTML =
        E("复制、海报与 AI 解读范围", "Copy, poster and AI scope") +
        '<select><option value="-1" data-en38="All topics">八字全解</option>' +
        m.sections
          .map(
            (r, t) =>
              '<option value="' +
              t +
              '" data-en38="' +
              T.sections[t].title +
              '">' +
              r.title +
              "</option>",
          )
          .join("") +
        "</select>"),
      D.before(a));
    let e = document.createElement("div");
    ((e.className = "bz-hint"),
      (e.innerHTML = E(
        "复制与 AI 附已展开的问答，海报取最后展开的一题。",
        "Copy and AI include open answers. The poster shows the most recently opened one.",
      )),
      D.after(e));
    let b = a.querySelector("select");
    ((b.onchange = () => {
      ((j = +b.value), D.cancelReading(), (D.querySelector("textarea").hidden = !0));
    }),
      document.querySelectorAll("#bazi-result .bz-share").forEach(
        (r, t) =>
          (r.onclick = () => {
            ((b.value = String(t)),
              b.onchange(),
              a.scrollIntoView({ block: "center" }),
              b.focus({ preventScroll: !0 }));
          }),
      ));
  }
  return De(He);
})();
