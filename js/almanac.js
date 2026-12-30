/*! Brhiza/mingyu 286ce222436d3f1986bb8705532a1efa275e97ff · src/systems/fortune/data/scoring-bazi.json (tips, tags and dimensions), adapted scoring/bazi.ts. MIT, notice retained. Calendar: bundled lunar-javascript v1.7.9. */
window.Day44 = (() => {
  "use strict";
  const profiles = {
    比肩: {
      fav: {
        dims: { career: 4, relationship: 3, decision: 4, health: 3 },
        tag: "同辈协力",
        tip: "把最拿手的硬事亲自拿起来推进",
      },
      unfav: {
        dims: { wealth: -5, relationship: -3, decision: -2 },
        tag: "防争竞分流",
        tip: "遇分歧少硬顶，先把分工与账目写清",
      },
      neutral: {
        dims: { career: 2, decision: 2, health: 2 },
        tag: "自主推进",
        tip: "先完成独立可控的核心待办",
      },
    },
    劫财: {
      fav: {
        dims: { relationship: 5, career: 3, decision: 2 },
        tag: "借力破局",
        tip: "主动找靠谱伙伴拼船更快出结果",
      },
      unfav: {
        dims: { wealth: -8, relationship: -3, decision: -4 },
        tag: "慎破财人情",
        tip: "捂紧钱包，拒绝冲动请客与跟风投入",
      },
      neutral: {
        dims: { wealth: -4, decision: -2 },
        tag: "社交防耗",
        tip: "涉及钱款往来务必留凭证、定上限",
      },
    },
    食神: {
      fav: {
        dims: { wealth: 5, relationship: 5, health: 5, career: 4 },
        tag: "才华生财",
        tip: "把好点子落成方案或主动展示成果",
      },
      unfav: {
        dims: { career: -3, decision: -3 },
        tag: "防散漫拖延",
        tip: "先卡住截止时间交完正事再休闲",
      },
      neutral: {
        dims: { relationship: 4, health: 4, wealth: 3 },
        tag: "温润产出",
        tip: "用温和沟通替代硬碰硬更能成事",
      },
    },
    伤官: {
      fav: {
        dims: { career: 5, wealth: 5, decision: 3, relationship: -1 },
        tag: "破壁出彩",
        tip: "抓紧灵感高峰出干货，表达留三分余地",
      },
      unfav: {
        dims: { relationship: -7, career: -3, decision: -4, health: -2 },
        tag: "防口舌锋芒",
        tip: "重要消息写完先放十分钟再发，少当面挑刺",
      },
      neutral: {
        dims: { wealth: 3, relationship: -4, decision: -1 },
        tag: "锋芒慎言",
        tip: "对事不对人，把冲劲用在完善作品上",
      },
    },
    偏财: {
      fav: {
        dims: { wealth: 9, relationship: 4, decision: 4 },
        tag: "机会流动",
        tip: "主动对接外部资源或跟进潜在商机",
      },
      unfav: {
        dims: { wealth: -6, relationship: -2, decision: -3 },
        tag: "防浮躁散财",
        tip: "警惕“快钱”与临时邀约，守住现金流",
      },
      neutral: {
        dims: { wealth: 5, relationship: 2 },
        tag: "人脉流转",
        tip: "多看多聊，大额投入先核本金风险",
      },
    },
    正财: {
      fav: {
        dims: { wealth: 8, decision: 5, career: 4 },
        tag: "务实落袋",
        tip: "优先推进能产生确定回报的正事",
      },
      unfav: {
        dims: { health: -4, wealth: -3, career: -2 },
        tag: "防琐事耗神",
        tip: "砍掉低价值杂务，把精力留给核心交付",
      },
      neutral: { dims: { wealth: 5, decision: 3 }, tag: "稳健进账", tip: "按清单稳稳收口，少做空想" },
    },
    七杀: {
      fav: {
        dims: { career: 7, decision: 5, wealth: 3, health: -1 },
        tag: "攻坚立威",
        tip: "直面最难的那件事集中火力突破",
      },
      unfav: {
        dims: { health: -6, relationship: -5, decision: -4, career: -2 },
        tag: "防高压内耗",
        tip: "大任务拆成三小步先做第一步，拒接无理加码",
      },
      neutral: {
        dims: { career: 3, health: -3, relationship: -2 },
        tag: "承压推进",
        tip: "抓大放小，晚间留出放空卸压时间",
      },
    },
    正官: {
      fav: {
        dims: { career: 7, decision: 6, relationship: 4 },
        tag: "秩序得助",
        tip: "走正规流程汇报沟通更容易拿到背书",
      },
      unfav: {
        dims: { health: -4, decision: -2, career: -2 },
        tag: "防束缚焦虑",
        tip: "先满足底线要求，别在完美主义里内耗",
      },
      neutral: { dims: { career: 4, decision: 4 }, tag: "规范稳行", tip: "重要沟通留好书面记录" },
    },
    偏印: {
      fav: {
        dims: { decision: 5, health: 2, career: 3 },
        tag: "深度洞察",
        tip: "留一段独处时间做深度研究或查漏",
      },
      unfav: {
        dims: { relationship: -5, health: -4, decision: -3 },
        tag: "防钻牛角尖",
        tip: "别在脑内空转反刍，出门走走或找人聊两句",
      },
      neutral: {
        dims: { decision: 2, relationship: -2 },
        tag: "静思复盘",
        tip: "先做客观事实盘点，少主观揣测",
      },
    },
    正印: {
      fav: {
        dims: { health: 6, relationship: 5, decision: 5, career: 5 },
        tag: "贵人护持",
        tip: "卡点主动向有经验的前辈请教",
      },
      unfav: {
        dims: { career: -3, decision: -2, wealth: -2 },
        tag: "防依赖怠惰",
        tip: "别等万事俱备，挑一件小事立刻启动",
      },
      neutral: {
        dims: { health: 4, relationship: 3, decision: 3 },
        tag: "涵养蓄力",
        tip: "保持温和节奏，打牢基础工作",
      },
    },
  };
  const seq = (keys, s) => Object.fromEntries(keys.map((k, i) => [k, s.split("|")[i]]));
  const glyph = seq(
    [
      ..."甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥木火土金水鼠牛虎兔龙蛇马羊猴鸡狗猪建除满平定执破危成收开闭",
    ],
    "Jia|Yi|Bing|Ding|Wu|Ji|Geng|Xin|Ren|Gui|Zi|Chou|Yin|Mao|Chen|Si|Wu|Wei|Shen|You|Xu|Hai|Wood|Fire|Earth|Metal|Water|Rat|Ox|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog|Pig|Establish|Remove|Fill|Balance|Settle|Hold|Break|Caution|Complete|Gather|Open|Close",
  );
  const direction = seq(
    "东 南 西 北 东北 东南 西北 西南 中".split(" "),
    "East|South|West|North|NE|SE|NW|SW|Center",
  );
  const activities = seq(
    LunarUtil.YI_JI,
    "Rites|Prayer|Prayers for children|Consecration|Ritual art|Fasting rites|Ritual fasting|Bathing|Thanksgiving|Temple building|Hearth offerings|Incense|Earth offerings|Moving the hearth|Carving|Marriage|Engagement|Betrothal gifts|Formal introductions|Welcoming a son-in-law|Visiting parents|Placing a bed|Bridal canopy|Coming of age|Pledges|Welcoming a household member|Tailoring|Face threading|Grooming|Grave repairs|Opening a grave|Breaking burial ground|Burial|Memorial stone|Beginning mourning|Ending mourning|Preparing a grave|Preparing a coffin|Encoffining|Moving a coffin|Memorial rites|Moving in|Setting an altar|Fitting a door|Renovation|Foundations|Groundbreaking|Raising a beam|Setting pillars|Digging wells or ponds|Waterworks|Dismantling|Demolition|Removing walls|Repairing walls|Cutting timber|Building a stove|Lifting restrictions|Drilling post holes|Fitting screens|Roofing|Opening a latrine|Building storage|Sealing gaps|Road repairs|Building bridges|Building a latrine|Building a levee|Digging ponds|Logging|Digging canals|Digging wells|Cleaning|Draining water|House building|Joining roof beams|Building pens|Door repairs|Setting footings|Making beams|Decorating walls|Scaffolding|Opening a business|Hanging a sign|Receiving money|Seeking income|Opening storage|Buying a car|Buying property|Hiring|Dispatching goods|Installing machinery|Making vehicles|Weaving|Brewing|Dyeing|Casting metal|Shipbuilding|Collecting honey|Planting|Fishing|Making nets|Herding|Setting millstones|Learning a craft|Starting school|Haircut|Visiting the sick|Meeting a mentor|Boating|Crossing water|Acupuncture|Travel|Moving|Separate households|Shaving|Nail care|Taking in livestock|Trapping|Hunting|Training livestock|Visiting friends|Taking office|Seeking care|Treatment|Litigation|Laying foundations|Demolition|Building a house|Building a warehouse|Contracts and trade|Trade|Contracts|Installing equipment|Meeting friends|Medical care|No major undertakings|Only listed activities|Funeral rites|Pest control|Returning home|None",
  );
  const spirits = seq(
    LunarUtil.SHEN_SHA,
    "None|Heavenly Grace|Barking Hound|Mother Store|No Barrier|Four Aspects|Paired Hound|Five Unions|Triple Harmony|Cleansing Spirit|Monthly Virtue|Month Void|Joined Monthly Virtue|Monthly Grace|Shade of Time|Five Riches|Vital Breath|Golden Coffer|Assisting Day|Hidden Virtue|Sixfold Harmony|Posterity|Azure Dragon|Continuity|Bright Hall|Royal Day|Peace|Official Day|Good Timing|Blessing|Six Rites|Golden Hall|Precious Light|People’s Day|Arrival|Sky Horse|Respect|Protection|Travelling Horse|Heavenly Queen|Open Virtue|Heavenly Joy|Heavenly Healer|Steward|Wise Heart|Jade House|Guard Day|Timely Virtue|Release|Sunlit Hour|Sky Store|Heavenly Shaman|Jade Hall|Good Fortune|Heavenly Virtue|Joined Heavenly Virtue|Wish|Pardon|Sky Seal|Hidden Spirit|Relief|Five Voids|Five Separations|Double Day|Return Day|Blood Branch|Sky Thief|Earth Seal|Wandering Trouble|White Tiger|Small Drain|Ending|River Chief|Sudden Loss|Monthly Sha|Month Establishment|Outbound Loss|Great Hour|Setback|Salty Pool|Opposition|Display|Nine Pits|Nine Scorches|Dipper|Death Spirit|Monthly Harm|Spent Breath|Month Break|Large Drain|Sky Prison|Dark Warrior|Month Aversion|Month Depletion|Return Taboo|Minor Hour|Sky Penalty|Vermilion Bird|Nine Hollows|Sky Officer|Earth Fire|Four Strikes|Great Sha|Coiling Array|Eight Special Days|Disruption|Sky Fire|Blood Taboo|Earth Office|Month Penalty|Water Dragon|Earth Pouch|Eight Winds|Four Wastes|Four Taboos|Four Limits|Five Tombs|Yin Mismatch|Four Drains|Yang Mismatch|Solitary Star|Minor Assembly|Great Assembly|Eight Dragons|Seven Birds|Nine Tigers|Six Snakes|Sky Dog|Harsh Action|Discord|Year Edge|Pursuit|Three Losses|Triple Yin|Yin against Yang|Yin Position|Yin-Yang Break|Double Mismatch|Yin-Yang Clash|Spirit Cry|Single Yin|Yin End|Pure Yang|Yang Error|Seven Seals|Completion|Lone Yang|Yang End|Pure Yin|Great Retreat|Four Separations|Yang Break",
  );
  const gloss = {};
  for (const line of `\n天恩 月恩 福德 福生|取感恩与回馈之意，可向提供帮助的人致谢。|Gratitude. Thank someone who helped.\n鸣吠 鸣吠对|旧历用于丧葬择日，只在相关礼俗中看。|A marker specific to traditional funeral rites.\n母仓 天仓 五富 金匮|取仓储丰足之象，适合清点存量、整理账册。|Stores and reserves. Take inventory before adding supplies.\n不将 天喜 天愿|常见于婚嫁礼俗，可借此商量双方意愿。|A wedding custom. Check what both sides want.\n四相 时德 时阳 生气|取顺应时令之意，可按季节安排起居与劳作。|Seasonal rhythm. Adapt the pace to the season.\n五合 三合 六合|取相合之意，先找共同点再商量分工。|Cooperation. Start with common ground and agree on roles.\n除神 解神 解除 天赦 月空|象征解结，适合清理遗留事项、化解误会。|Release. Clear unfinished tasks or clarify a misunderstanding.\n月德 月德合 天德 天德合 阴德 阳德|以宽厚相待，遇到分歧可请中间人调和。|Forbearance. Invite a mediator when opinions differ.\n时阴 阴神 守日 敬安 要安|以安定守成为重，适合照看家事与日常维护。|Stability. Look after household routines and upkeep.\n相日 临日 官日 王日 民日 司命 天符|取各尽其职之象，先确认谁负责、谁复核。|Stewardship. Agree on an owner and a reviewer.\n益后 续世|重在延续与传承，可整理家书、记录长辈的故事。|Continuity. Preserve family letters or stories.\n青龙 明堂 金堂 宝光 玉宇 玉堂|常取光明通达之象，可把计划公开讲清楚。|Clarity. Present a plan in words others can follow.\n吉期 六仪 成日|重时序与礼节，可复核仪式安排和宾客名单。|Timing and etiquette. Check the order of events.\n天马 驿马|取走动联络之象，可核实行程、约见时间。|Movement. Confirm routes and meeting times.\n天后 普护 圣心 天医 天巫|取照拂之意，给自己与家人留出休息时间。|Care. Allow time for rest and family.\n五虚 月虚 九空 四穷 四废 大退|取后力不足之象，先核实人手和物资是否到位。|Thin reserves. Check staffing and supplies.\n五离 四离 孤辰|取分离或交替之象，交接时把未完事项写清。|Separation or transition. Leave a clear handover.\n重日 复日|旧说主重叠反复，留心重复预约或多次提交。|Repetition. Check for duplicate bookings or submissions.\n血支 血忌 白虎 天刑 四击|旧俗提醒慎用利器，动手前留意工具和周边环境。|A traditional caution around tools and sharp edges.\n天贼 劫煞 元武|取遗失疏漏之意，出门前点清随身物品。|Oversight. Check personal belongings on departure.\n土符 土府 地囊 地火|多见于动土禁忌，修缮前核实范围和工序。|An earthwork marker. Verify the scope of repairs.\n游祸 往亡 归忌 八风 触水龙 九坎|与出行礼俗相关，给往返路程留足时间。|Travel customs. Allow time for the return trip.\n小耗 大耗 四耗 大败|象征耗散，留心零星开支与重复采购。|Depletion. Review incidental spending and repeat orders.\n致死 死神 死气 五墓 三丧 鬼哭|是旧时丧祭用语，只作礼俗标记，不预示生死。|Historical mourning terms with no predictive meaning.\n河魁 天罡 天牢 勾陈 天吏|取牵制之意，检查手续、条款和未解的依赖。|Constraints. Review paperwork and dependencies.\n月煞 月害 月刑 月厌|月日之间取牵绊之象，先核对约定，避免误解。|Monthly friction. Confirm agreements before acting.\n月建|月日同支，旧俗重当令之气，宜先定次序。|The day repeats the month branch. Set priorities.\n月破|日支与月建相冲，旧俗偏向拆旧、少作长约。|Opposite month and day branches. Review old arrangements.\n大时 小时 岁薄 四忌 九焦|提醒看准时机，重要安排预留调整空间。|Timing. Leave room to revise important plans.\n咸池 厌对 招摇 朱雀 行狠 了戾|取言语人情之戒，少作揣测，先听清对方原意。|Speech and social ties. Listen before drawing conclusions.\n大煞 灾煞 天火 天狗 逐阵|取突发干扰之象，提前想好替代方案。|Interruption. Prepare a fallback plan.\n八专 阴错 阳错 小会 大会 八龙 七鸟 九虎 六蛇 三阴 阴道冲阳 阴位 阴阳交破 阴阳俱错 阴阳击冲 单阴 绝阴 纯阳 阳错阴冲 七符 孤阳 绝阳 纯阴 阳破阴冲|旧历阴阳配合的择日标记，婚仪等安排以双方协商为准。|A traditional pairing marker. Agree on ceremonial plans together.\n`
    .trim()
    .split("\n")) {
    const [keys, zh, en] = line.split("|");
    keys.split(" ").forEach((k) => (gloss[k] = [zh, en]));
  }
  const pz = seq(
    [..."甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥"],
    "开仓出货|栽种移植|修理灶台|剃头理发|接受田产|撕毁契据|上机织布|制作酱料|引水开渠|诉讼争执|占卜问事|举行冠礼|祭祀|打井|哭丧|远行|铺盖屋顶|服药|安置床铺|宴客饮酒|食犬肉|婚嫁",
  );
  const pzEN = seq(
    Object.keys(pz),
    "opening granaries|planting|stove repairs|haircuts|accepting farmland|tearing up deeds|weaving|making sauces|diverting water|litigation|divination|coming-of-age rites|offering rites|digging wells|ritual mourning|long journeys|roofing|taking medicine|positioning beds|hosting a feast|eating dog meat|marriage",
  );
  const phase = seq(
    [..."建除满平定执破危成收开闭"],
    "立计划，明确起点|清理冗余，辞旧迎新|核对存量，量力而行|调停分歧，平整修补|敲定细节，稳定节奏|按约执行，跟进落实|拆旧修整，检查薄弱处|留意边界，预留余地|完成交付，确认结果|收拢资料，盘点得失|开启交流，尝试新事|暂停扩张，安静整理",
  );
  const phaseEN = seq(
    Object.keys(phase),
    "Set a starting point|Clear the old|Check capacity|Reconcile differences|Settle details|Follow through|Inspect what needs repair|Leave a margin|Confirm delivery|Take stock|Open a conversation|Pause and organize",
  );
  const by = (id) => document.getElementById(id),
    en = () => document.documentElement.lang === "en";
  const L = (z, e) => (en() ? e : z),
    g = (x) => (en() ? glyph[x] : x),
    gz = (x) => (en() ? [...x].map(g).join("-") : x),
    wx = (s, w) => g(s) + L("", " ") + g(w),
    join = (a) => a.join(L("、", ", ")),
    dir = (x) =>
      en()
        ? x
            .split("、")
            .map((t) => direction[t.replace("正", "")])
            .join(" / ")
        : x;
  const act = (a) => join(a.map((x) => (en() ? activities[x] : x))),
    star = (x) => (en() ? spirits[x] : x);
  const gods = seq(
    "比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印".split(" "),
    "Peer|Rob Wealth|Eating God|Hurting Officer|Indirect Wealth|Direct Wealth|Seven Killings|Direct Officer|Indirect Resource|Direct Resource",
  );
  const god = (x) => (en() ? gods[x] : x);
  const advice = {
    比肩: [
      "Take the lead on a task you know well.",
      "Write down roles before debating credit.",
      "Finish one independent task.",
      "独自包揽大家的决定",
      "making decisions for the group alone",
    ],
    劫财: [
      "Invite a reliable collaborator.",
      "Decline unplanned social spending.",
      "Agree on a spending limit and keep receipts.",
      "替人随口承诺",
      "promising on someone else’s behalf",
    ],
    食神: [
      "Show a draft of a creative idea.",
      "Set a deadline before taking a break.",
      "Use a gentle approach in conversation.",
      "只构思却不动笔",
      "leaving ideas unwritten",
    ],
    伤官: [
      "Try a new solution and invite feedback.",
      "Reread a sensitive reply after ten minutes.",
      "Critique the draft and respect its author.",
      "当众挑错",
      "public criticism",
    ],
    偏财: [
      "Follow up on an outside opportunity.",
      "Pause before accepting a rushed offer.",
      "Compare a few options before committing.",
      "跟风答应邀约",
      "joining just because others did",
    ],
    正财: [
      "Confirm the terms of a concrete deliverable.",
      "Cut small chores to protect focus.",
      "Reconcile one item at a time.",
      "省略收支记录",
      "skipping receipts",
    ],
    七杀: [
      "Focus on a difficult milestone.",
      "Break the task into three steps and start small.",
      "Leave time to unwind tonight.",
      "临时加码赶工",
      "taking on rushed extra work",
    ],
    正官: [
      "Use the usual review process.",
      "Meet the essentials before polishing.",
      "Keep a written record of key points.",
      "跳过必要流程",
      "skipping a required review",
    ],
    偏印: [
      "Check an assumption in quiet time.",
      "Talk through a worry with someone.",
      "Verify the facts before interpreting them.",
      "反复猜测对方用意",
      "guessing at motives",
    ],
    正印: [
      "Ask an experienced person one clear question.",
      "Try a small step with what you know.",
      "Make time for study and rest.",
      "只收集资料不实践",
      "collecting notes without practice",
    ],
  };
  const pairs = (a, b, set) => a !== b && set.split(" ").some((t) => t.includes(a) && t.includes(b));
  const relation = seq(
    "伏吟 天干五合 天干相冲 同干 六合 六冲 相刑 自刑 六害 六破 同支 三合两支 天克地冲".split(" "),
    "Repeated pillar|Stem union|Stem clash|Same stem|Branch union|Branch clash|Penalty|Self-penalty|Harm|Break|Same branch|Two of a triad|Stem control & branch clash",
  );
  function contacts([s, b], { gan: a, zhi: z }) {
    const h = [];
    if (a === s && b === z) h.push("伏吟");
    if (pairs(a, s, "甲己 乙庚 丙辛 丁壬 戊癸")) h.push("天干五合");
    if (pairs(a, s, "甲庚 乙辛 丙壬 丁癸")) h.push("天干相冲");
    if (a === s) h.push("同干");
    if (z === b) h.push("同支");
    if (LIU_HE[b] === z) h.push("六合");
    if (LIU_CHONG[b] === z) {
      h.push("六冲");
      if (wxKe(TG_WX[a]) === TG_WX[s] || wxKe(TG_WX[s]) === TG_WX[a]) h.push("天克地冲");
    }
    if (isXing(b, z)) h.push(b === z ? "自刑" : "相刑");
    if (LIU_HAI[b] === z) h.push("六害");
    if (pairs(b, z, "子酉 丑辰 寅亥 卯午 巳申 未戌")) h.push("六破");
    if (b !== z && SAN_HE[b] === SAN_HE[z]) h.push("三合两支");
    return h;
  }
  const scope = [
    [
      "年柱",
      "Year",
      "长辈与外部往来",
      "family and outside contacts",
      "提前确认拜访时间",
      "Confirm visit times",
      "请熟人牵线",
      "Ask for an introduction",
      "给久未联系的人捎个口信",
      "Send an old acquaintance a note",
    ],
    [
      "月柱",
      "Month",
      "工作与分工",
      "work and roles",
      "把临时改动写进交接单",
      "Record changes in the handover",
      "约同伴一起校对成果",
      "Review a draft with a colleague",
      "按原定顺序完成手头工作",
      "Follow the current work plan",
    ],
    [
      "日柱",
      "Day",
      "自己与亲近的人",
      "close relationships",
      "先复述对方的意思再回应",
      "Paraphrase before replying",
      "商量一件双方都想办的小事",
      "Plan something you both enjoy",
      "留出一段不被打扰的谈话时间",
      "Make time for a quiet conversation",
    ],
    [
      "时柱",
      "Hour",
      "后续计划与收尾",
      "next steps",
      "给交付时间留余量",
      "Allow extra time for delivery",
      "确认下一步由谁接手",
      "Agree who takes over next",
      "把明天的第一步写下来",
      "Write down tomorrow’s first step",
    ],
  ];
  function interpret(p, i, day) {
    const h = contacts(day, p),
      t = scope[i],
      word = (j) => L(t[j], t[j + 1]);
    const hard = h.some((x) => /冲|刑|害|破/.test(x)),
      soft = h.some((x) => /合/.test(x)),
      same = h.includes("伏吟");
    const focus = word(2),
      tag = word(0) + " " + gz(p.gan + p.zhi);
    const code = h.length
      ? join(h.map((x) => L(x, relation[x])))
      : L("无直接合冲刑害", "No direct contact");
    const why = same
      ? L("同柱重现，留意旧事反复", "A repeated pattern invites review")
      : hard && soft
        ? L("有合也有牵制，合作先议边界", "Mixed signals. Agree on limits first")
        : hard
          ? L("节奏易有出入", "Allow for different expectations")
          : soft
            ? L("可借协作推进", "Look for a shared step")
            : h.length
              ? L("相同处可沿用旧经验", "Reuse a familiar approach")
              : L("按常态安排", "Keep the usual pace");
    const step = word(hard || same ? 4 : soft ? 6 : 8);
    return {
      i: i,
      h: h,
      hard: hard,
      soft: soft,
      tag: tag,
      code: code,
      step: step,
      focus: focus,
      note: focus + " · " + why + L("，", ". ") + step + L("。", "."),
    };
  }
  const toneName = (x, w) =>
    x.yongShen === w
      ? L("用神", "Useful")
      : x.xiShen === w
        ? L("喜神", "Supportive")
        : x.jiShen === w
          ? L("忌神", "Challenging")
          : x.chouShen === w
            ? L("仇神", "Draining")
            : L("闲神", "Neutral");
  const dateKey = (d) =>
    [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  function almanac(d) {
    const year = d.getFullYear(),
      m = d.getMonth() + 1,
      n = d.getDate(),
      l = Solar.fromYmdHms(year, m, n, 12, 0, 0).getLunar();
    const day = l.getDayInGanZhi(),
      [s, b] = day;
    const officer = getJianXing(getSolarMonthNum(new Date(year, m - 1, n, 12)), b).name;
    return {
      l: l,
      day: day,
      s: s,
      b: b,
      iso: dateKey(d),
      officer: officer,
      yi: l.getDayYi(),
      ji: l.getDayJi(),
      good: l.getDayJiShen(),
      bad: l.getDayXiongSha(),
      tai: l.getDayPositionTai(),
      chong: l.getDayChongGan() + l.getDayChong(),
      sha: l.getDaySha(),
      peng: [l.getPengZuGan(), l.getPengZuZhi()],
    };
  }
  function readDay(d, c) {
    const a = almanac(d),
      { day: day, s: s, b: b, l: l } = a,
      sw = TG_WX[s],
      bw = DZ_WX[b];
    const x = c?.xy || { yongShen: sw, xiShen: wxSheng(sw), jiShen: wxKeWo(sw), chouShen: wxKe(sw) };
    const value = (w) =>
      w === x.yongShen ? 12 : w === x.xiShen ? 7 : w === x.jiShen ? -9 : w === x.chouShen ? -12 : 0;
    const offset = ((s.charCodeAt(0) + b.charCodeAt(0)) % 9) - 4;
    const score = Math.max(40, Math.min(98, 62 + value(sw) + value(bw) + offset));
    const sign = (n) => (n < 0 ? String(n) : "+" + n);
    const scoreNote =
      L("基础 62，日干 ", "Base 62, stem ") +
      sign(value(sw)) +
      L("，日支 ", ", branch ") +
      sign(value(bw)) +
      L("，干支微调 ", ", cyclical offset ") +
      sign(offset) +
      L("。仅作民俗参考。", ". For cultural interest only.");
    const stem = L("天干 ", "Stem ") + wx(s, sw),
      branch = L("地支 ", "Branch ") + wx(b, bw);
    const model = {
      ...a,
      sw: sw,
      bw: bw,
      score: score,
      scoreNote: scoreNote,
      c: c,
      x: x,
      stem: stem,
      branch: branch,
    };
    if (!c) return model;
    const master = c.dayP.gan,
      ten = LunarUtil.SHI_SHEN[master + s];
    const rows = [c.yearP, c.monthP, c.dayP, c.hourP]
      .filter(Boolean)
      .map((p, i) => interpret(p, i, day));
    const order = [2, 1, 0, 3].map((i) => rows[i]).filter(Boolean);
    const lead =
      order.find((r) => r.hard || r.h.includes("伏吟")) ||
      order.find((r) => r.soft) ||
      order.find((r) => r.h.length) ||
      rows[2];
    const changes = rows.filter((r) => r.hard).length;
    const tone = value(sw) > 0 ? "fav" : value(sw) < 0 ? "unfav" : "neutral";
    const strong =
      rows.filter((r) => r.h.includes("六冲")).length >= 2 ||
      rows.filter((r) => r.h.some((v) => v.endsWith("刑"))).length >= 2 ||
      (rows.some((r) => r.h.includes("六冲")) && rows.some((r) => r.h.some((v) => v.endsWith("刑"))));
    const key = strong ? (tone === "fav" ? "neutral" : "unfav") : tone,
      profile = profiles[ten][key],
      tips = advice[ten];
    const idea = L(profile.tip, tips[["fav", "unfav", "neutral"].indexOf(key)]);
    const pause = L(tips[3], tips[4]);
    const state = strong
      ? L("多处冲刑，建议放缓", "Multiple tensions. Slow down")
      : tone === "fav"
        ? L("日干得喜用", "Supportive stem")
        : tone === "unfav"
          ? L("日干遇忌仇", "Challenging stem")
          : L("日干平和", "Neutral stem");
    const main = god(ten) + " · " + L(profile.tag, state);
    const hidden = join(
      LunarUtil.ZHI_HIDE_GAN[b].map((h) => g(h) + " " + god(LunarUtil.SHI_SHEN[master + h])),
    );
    const trios = ["申子辰", "亥卯未", "寅午戌", "巳酉丑", "寅卯辰", "巳午未", "申酉戌", "亥子丑"];
    const sets = trios.flatMap((t, i) =>
      t.includes(b) &&
      [...t].every((z) => z === b || [c.yearP, c.monthP, c.dayP, c.hourP].some((p) => p?.zhi === z))
        ? [
            gz(t) +
              L(i < 4 ? "三合齐支" : "三会齐支", i < 4 ? " complete triad" : " complete seasonal group"),
          ]
        : [],
    );
    const natal =
      L("日主 ", "Day Master ") +
      wx(master, TG_WX[master]) +
      " · " +
      L("用神 ", "Useful ") +
      g(x.yongShen) +
      " · " +
      L("喜神 ", "Support ") +
      g(x.xiShen) +
      " · " +
      L("忌神 ", "Avoid ") +
      g(x.jiShen);
    const reason = stem + " · " + toneName(x, sw) + " / " + branch + " · " + toneName(x, bw);
    const steps = [idea.replace(/[。.]$/, ""), lead.step].join(L("。", ". ")) + L("。", "."),
      avoid = pause + L("，尤其涉及", ", especially with ") + lead.focus;
    const focus = ["wealth", "relationship", "career", "health", "decision"].sort(
      (a, b) => Math.abs(profile.dims[b] || 0) - Math.abs(profile.dims[a] || 0),
    )[0];
    const target = {
      wealth: /财|市|券|交易|置产/,
      relationship: /婚|嫁|友|盟|亲|纳采/,
      career: /任|业|市|学|艺|造/,
      health: /浴|扫|解除|理发/,
      decision: /行|徙|盟|券/,
    }[focus];
    const match = (list) => list.filter((k) => target.test(k)).map((k) => act([k]));
    const hints = [match(a.yi), match(a.ji)];
    const cross = hints[1].length
      ? L("通书列忌，相关安排先核实条件", "Listed under Avoid. Check prerequisites first") +
        " · " +
        join(hints[1])
      : hints[0].length
        ? L("通书列宜，可结合自身安排", "Listed under Favor. Consider your circumstances") +
          " · " +
          join(hints[0])
        : L(
            "通书无对应事项，个人建议只作日常提示。",
            "No matching activity. Keep personal guidance separate.",
          );
    return {
      ...model,
      rows: rows,
      lead: lead,
      ten: ten,
      main: main,
      idea: idea,
      avoid: avoid,
      steps: steps,
      reason: reason,
      natal: natal,
      hidden: hidden,
      state: state,
      sets: sets,
      cross: cross,
      changes: changes,
      master: master,
      key: key,
    };
  }
  spirits.玄武 = "Dark Warrior";
  const panel = (title, html, open = false) =>
    '<details class="d44-fold"' +
    (open ? " open" : "") +
    "><summary>" +
    title +
    "</summary>" +
    html +
    "</details>";
  const line = (k, v, c = "") =>
    '<div class="d44-line ' + c + '"><b>' + k + "</b><span>" + v + "</span></div>";
  const mark = (v, t) => '<div class="d44-title"><b>' + v + "</b><span>" + t + "</span></div>";
  const hint = (t) => '<div class="d44-note">' + t + "</div>";
  const termNames = seq(
    "立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒".split(
      " ",
    ),
    "Spring Begins|Rain Water|Insects Awaken|Spring Equinox|Clear and Bright|Grain Rain|Summer Begins|Grain Buds|Grain in Ear|Summer Solstice|Minor Heat|Major Heat|Autumn Begins|End of Heat|White Dew|Autumn Equinox|Cold Dew|Frost Descent|Winter Begins|Minor Snow|Major Snow|Winter Solstice|Minor Cold|Major Cold",
  );
  const colors = seq([..."木火土金水"], "Green|Red, purple|Yellow, brown|White, gold|Black, navy");
  const lucky = (w) => (en() ? colors[w] : WX_LUCKY_COLOR[w]);
  const hourText = (w) =>
    en()
      ? { 木: "03–07", 火: "09–13", 土: "07–09 / 13–15", 金: "15–19", 水: "21–01" }[w]
      : WX_SHICHEN[w][1];
  const fruit = seq([..."木火土金水"], "青苹果|樱桃|黄桃|梨|蓝莓"),
    fruitEN = seq([..."木火土金水"], "Green apple|Cherries|Yellow peach|Pear|Blueberries");
  const pLabel = (a) =>
    !a.c
      ? L("示例，无个人档案", "Example without a profile")
      : a.c.p.unknown
        ? L("三柱估算，时辰不详", "Three pillars, birth hour unknown")
        : L("四柱命盘", "Four pillars");
  function taiText(x) {
    if (!en()) return x;
    const [obj, pos] = x.split(" "),
      areas = {
        门: "door",
        碓: "pestle",
        磨: "mill",
        厕: "latrine",
        厨: "kitchen",
        灶: "stove",
        炉: "hearth",
        仓: "store",
        库: "warehouse",
        房: "room",
        床: "bed",
        栖: "perch",
      };
    return (
      (obj === "占大门"
        ? "main gate"
        : [...obj]
            .map((k) => areas[k])
            .filter(Boolean)
            .join(", ")) +
      " · " +
      (pos.startsWith("外") ? "outside " : "inside ") +
      dir(pos.replace(/外|房内/, ""))
    );
  }
  function sections(a) {
    const {
      l: l,
      day: day,
      s: s,
      b: b,
      sha: sha,
      chong: chong,
      tai: tai,
      peng: peng,
      officer: officer,
      c: c,
    } = a;
    const hit = c ? a.rows.filter((r) => r.h.includes("六冲")).map((r) => r.tag) : [];
    const clash =
      L("冲", "Clash with ") +
      g(l.getDayChongShengXiao()) +
      " (" +
      gz(chong) +
      ") · " +
      L("煞", "Sha ") +
      dir(sha);
    const clashNote =
      L(
        "日支" + b + "与" + chong[1] + "对冲。煞方是旧历所标的方位。",
        "The " +
          g(b) +
          " and " +
          g(chong[1]) +
          " branches oppose each other. Sha marks a traditional direction. ",
      ) +
      (c
        ? hit.length
          ? L("对应本命", "Natal contact · ") +
            join(hit) +
            L("，安排变动先沟通。", ". Confirm changes early.")
          : L("本命各柱未见此冲。", "No such clash in the natal pillars.")
        : "");
    const guide =
      L("日干、日支各配一句旧时禁忌，", "Old cautions for the stem and branch. ") +
      L(
        "仅供了解习俗，切勿据此停药或延误就医。",
        "Never change medication or delay care on this basis.",
      );
    const sayings = [s, b].map((v, i) =>
      L(peng[i] + " · 旧俗忌" + pz[v], g(v) + " · A traditional caution about " + pzEN[v]),
    );
    const path =
      star(l.getDayTianShen()) +
      " · " +
      L(
        l.getDayTianShenType() + l.getDayTianShenLuck(),
        l.getDayTianShenLuck() === "吉" ? "Yellow path · favorable" : "Black path · caution",
      );
    const fortune = g(officer) + " · " + L(phase[officer], phaseEN[officer]);
    const positions = [
      ["财神", "Wealth", l.getDayPositionCaiDesc()],
      ["喜神", "Joy", l.getDayPositionXiDesc()],
      ["福神", "Blessing", l.getDayPositionFuDesc()],
    ]
      .map(([z, e, k]) => L(z, e) + " " + dir(k))
      .join(" · ");
    return {
      clash: clash,
      clashNote: clashNote,
      guide: guide,
      sayings: sayings,
      path: path,
      fortune: fortune,
      positions: positions,
      tai: taiText(tai),
    };
  }
  const labels = () => [L("吉神宜趋", "Favorable spirits"), L("凶煞宜忌", "Cautionary spirits")];
  function personal(a) {
    if (!a.c)
      return hint(
        L(
          "填写生辰后，按日主、喜忌与各柱关系生成个人宜忌。",
          "Add a birth profile to see how the day interacts with your chart.",
        ),
      );
    return (
      '<div class="d44-advice">' +
      line(L("个人宜", "Favor"), a.steps, "plus") +
      line(L("个人忌", "Avoid"), a.avoid, "minus") +
      hint(a.cross) +
      "</div>"
    );
  }
  function topics(a) {
    const r = a.rows,
      y = a.x.yongShen;
    const expense = L(
      "遇到临时支出，先和经手人核对金额。",
      "Confirm any unexpected expense with the person handling it.",
    );
    const money = /财/.test(a.ten)
      ? a.idea
      : a.changes
        ? expense
        : L("整理常用账目，留好收据。", "Organize routine expenses and keep receipts.");
    return (
      line(L("事业", "Work"), r[1].code + " · " + r[1].step) +
      line(L("感情", "Relationships"), r[2].code + " · " + r[2].step) +
      line(L("财务", "Money"), money) +
      line(
        L("作息", "Rest"),
        a.changes
          ? L(
              "安排之间留一段空档，临时变化也有时间应对。",
              "Leave a break between appointments in case plans change.",
            )
          : L("按原本作息收尾，睡前搁下待办。", "Keep your routine and set tasks aside before bedtime."),
      ) +
      line(L("幸运数字", "Number"), WX_LUCKY_NUM[y].split("、")[0]) +
      line(L("幸运方位", "Direction"), dir(WX_DIRECTION[y])) +
      line(L("贵人方位", "Helper"), dir(TIANYI_DIR[a.master])) +
      line(L("幸运颜色", "Color"), lucky(y)) +
      line(L("参考时段", "Hours"), hourText(y)) +
      line(L("时令取色 · 水果", "Fruit"), L(fruit[y], fruitEN[y]))
    );
  }
  function summary(a) {
    const { c: c, lead: lead } = a;
    if (!c) return a.stem + " · " + a.branch;
    return lead.tag + " · " + lead.code + L("。", ". ") + lead.note;
  }
  function prompt(a, cal) {
    const v = sections(a);
    const name = cal ? L("每日黄历", "Daily almanac") : L("每日运势", "Daily outlook");
    const data = [
      a.iso + " · " + gz(a.day) + " · " + pLabel(a),
      a.stem + " / " + a.branch,
      L(a.iso === dateKey(new Date()) ? "今日评分 " : "当日评分 ", "Day score ") + a.score + "/100",
      a.scoreNote,
    ];
    if (a.c)
      data.push(
        L("个人流日", "Personal day"),
        a.natal,
        a.reason,
        a.main,
        a.state,
        L("藏干十神 ", "Hidden stems ") + a.hidden,
        ...a.rows.map((r) => [r.tag, r.code, r.note].join(" · ")),
        ...a.sets,
      );
    data.push(
      L("通书宜 ", "Favor ") + act(a.yi),
      L("通书忌 ", "Avoid ") + act(a.ji),
      v.clash,
      v.clashNote,
      v.path,
      v.fortune,
    );
    if (cal)
      data.push(
        v.positions,
        L("胎神 ", "Tai Shen ") + v.tai,
        L("彭祖百忌 ", "Peng Zu ") + v.sayings.join(" / "),
        v.guide,
        ...[a.good, a.bad].map(
          (ar, i) =>
            labels()[i] +
            " · " +
            join(ar.map((k) => star(k) + (gloss[k] ? " (" + gloss[k][+en()] + ")" : ""))),
        ),
      );
    const result = a.c
      ? [
          a.state,
          summary(a),
          L("个人宜 ", "Personal focus ") + a.steps,
          L("个人忌 ", "Caution ") + a.avoid,
          a.cross,
        ]
      : [
          L(
            "无个人档案，只读通书，示例分不作个人判断。",
            "No natal chart. Discuss the almanac only. The score is illustrative.",
          ),
        ];
    const task = L(
      "逐条引用所选日期的依据，区分通书原文与个人建议。合冲并见时说明取舍，不补造时柱，不把旧俗当作医疗、投资建议。",
      "Use the selected date and cite the evidence. Distinguish general customs from personal advice. Explain mixed contacts. Never infer missing hours or give medical or investment advice.",
    );
    return [
      L("观澜阁 · ", "Chinese Divination · ") + name,
      L("【盘面数据】", "[Evidence]"),
      ...data,
      "",
      L("【关键结论】", "[Reading]"),
      ...result,
      "",
      L("【解读请求】", "[Request]"),
      task,
    ].join("\n");
  }
  function share(host, a, cal = false) {
    const text = prompt(a, cal),
      english = en(),
      v = sections(a);
    const bar = M27.attach(host.id, cal ? "每日黄历" : "每日运势", [], [], "", () => text);
    const title = cal ? L("每日黄历", "Daily almanac") : L("每日运势", "Daily outlook");
    const stamp = a.iso + " · " + gz(a.day) + " · " + pLabel(a);
    const mainText = cal ? v.fortune : (a.c ? a.main + " · " : "") + a.score + "/100";
    const list = cal
      ? [
          [L("宜", "Favor"), act(a.yi)],
          [L("忌", "Avoid"), act(a.ji)],
          [L("冲煞", "Clash"), v.clash],
          [L("胎神", "Tai Shen"), v.tai],
          [L("吉神", "Favorable"), join(a.good.map(star))],
          [L("凶煞", "Caution"), join(a.bad.map(star))],
          [L("彭祖百忌", "Peng Zu"), v.sayings.join(" / ")],
        ]
      : [[L("流日", "Day"), a.reason || summary(a)]];
    if (a.c)
      list.push(
        [L("命盘", "Natal"), a.natal],
        [L("互动", "Contact"), summary(a)],
        [L("个人宜", "Focus"), a.steps],
        [L("个人忌", "Avoid"), a.avoid],
      );
    const foot = cal ? v.guide : a.c ? a.cross : v.clash;
    MSMPoster.add(bar, () => ({
      title: title,
      date: stamp,
      en: english,
      paint: ({ main: main, caption: caption, list: paint }) => {
        main(mainText, english ? 25 : 31);
        paint(list);
        caption(foot);
      },
    }));
    if (host.id === "daily24") host.append(bar);
  }
  function put(id, html) {
    const el = by(id);
    el.querySelector(".copy27")?.cancelReading?.();
    el.innerHTML = html;
    return el;
  }
  function displayFortune(a) {
    const { c: c, day: day, iso: iso, lead: lead, rows: rows } = a;
    const now = iso === dateKey(new Date());
    by("fortune-heading").textContent =
      (now ? L("今日运势", "Today’s outlook") : L("流日运势", "Daily outlook")) +
      (!c ? L("（示例）", " · Example") : c.p.unknown ? L("（三柱估算）", " · Three pillars") : "");
    by("fortune-fill-btn").textContent = c
      ? L("修改生日", "Edit birth data")
      : L("填写生日，查看我的运势", "Add birth data");
    const head =
      '<div class="d44-head"><div class="fortune-score"><div class="fs-num">' +
      a.score +
      '</div><div class="fs-unit">/ 100</div></div><div>' +
      hint(iso + "　" + gz(day)) +
      "<strong>" +
      (a.main || a.stem) +
      "</strong><div>" +
      (a.natal || pLabel(a)) +
      "</div></div></div>";
    let body = head;
    if (c) {
      body +=
        hint(a.reason + " · " + a.state) +
        mark(L("流日与命盘", "Day and natal chart"), lead.tag + " · " + lead.code) +
        '<div class="d44-lead">' +
        lead.note +
        "</div>" +
        personal(a);
      body += panel(
        L("逐柱断语与藏干十神", "Pillar readings and hidden stems"),
        line(L("流日藏干", "Hidden stems"), a.hidden) +
          rows.map((r) => line(r.tag, "<strong>" + r.code + "</strong><br>" + r.note)).join("") +
          (a.sets.length
            ? line(
                L("合会", "Groups"),
                join(a.sets) +
                  L("，齐支不等同于化局。", ". Presence alone does not imply transformation."),
              )
            : "") +
          hint(
            L(
              "按日、月、年、时顺序，先看冲刑害破与伏吟，再看合。三合两支只作线索。",
              "Read day, month, year and hour in order. Check tensions or repeats before unions. Two branches alone do not complete a triad.",
            ),
          ),
      );
      body += panel(L("事业、感情与生活提示", "Work, relationships and daily choices"), topics(a));
    } else
      body +=
        personal(a) +
        line(L("通书宜", "Favor"), act(a.yi), "plus") +
        line(L("通书忌", "Avoid"), act(a.ji), "minus");
    body += panel(
      L("评分依据", "Score breakdown"),
      hint(
        a.scoreNote +
          L(
            "分数限于 40 至 98，柱间关系只用于断语。",
            " Range 40–98. Contacts inform the reading only.",
          ),
      ),
    );
    const box = put("fortune-content", '<div class="d44">' + body + "</div>");
    share(box, a);
  }
  function spiritBlock(arr, i) {
    const groups = new Map();
    for (const name of arr) {
      const explain = gloss[name]?.[+en()] || L("此栏无列项。", "No entries.");
      if (!groups.has(explain)) groups.set(explain, []);
      groups.get(explain).push(star(name));
    }
    const tone = i ? "minus" : "plus";
    return (
      '<div class="d44-spirits ' +
      tone +
      '">' +
      mark(labels()[i], arr[0] === "无" ? "0" : arr.length) +
      "<div>" +
      join(arr.map(star)) +
      "</div>" +
      panel(L("逐项详解", "Read meanings"), [...groups].map(([t, k]) => line(join(k), t)).join("")) +
      "</div>"
    );
  }
  function displayCalendar(a, d) {
    const { l: l, b: b, s: s, day: day, iso: iso, sw: sw } = a,
      v = sections(a);
    const next = getNextJieqi(d);
    by("jieqi-banner").textContent =
      L("下一节气 ", "Next term ") +
      L(next.name, termNames[next.name]) +
      " · " +
      dateKey(next.date) +
      " · " +
      Math.ceil((next.date - d) / 864e5) +
      L(" 天后", " days");
    const lunarDay = L(
      l.getMonthInChinese() + "月" + l.getDayInChinese(),
      (l.getMonth() < 0 ? "Leap " : "") + Math.abs(l.getMonth()) + " / " + l.getDay(),
    );
    const items = [
      [L("公历", "Date"), iso],
      [L("农历", "Lunar month / day"), lunarDay],
      [
        L("干支 · 日干五行", "Day · stem element"),
        gz(day) +
          " · " +
          g(sw) +
          "<br><small>" +
          L("纳音 " + l.getDayNaYin(), "Na Yin · " + g(l.getDayNaYin().slice(-1))) +
          "</small>",
      ],
      [L("建星值日", "Officer"), v.fortune],
      [L("值神", "Day guardian"), v.path],
      [L("冲煞", "Clash"), v.clash],
    ];
    by("huangli-content").innerHTML = items
      .map(
        ([k, t]) =>
          '<div class="huangli-item"><div class="hl-label">' +
          k +
          '</div><div class="hl-value">' +
          t +
          "</div></div>",
      )
      .join("");
    by("hl-summary").innerHTML = [a.yi, a.ji]
      .map(
        (ar, i) =>
          '<div class="hl-summary-' +
          (i ? "ji" : "yi") +
          '"><div class="hl-summary-title">' +
          (i ? L("通书忌", "Avoid") : L("通书宜", "Favor")) +
          '</div><div class="hl-summary-big">' +
          act(ar.slice(0, 2)) +
          "</div></div>",
      )
      .join("");
    let body =
      mark(L("黄历宜忌", "Almanac activities"), iso) +
      line(L("宜", "Favor"), '<span class="hl-auspicious">' + act(a.yi) + "</span>", "plus") +
      line(L("忌", "Avoid"), '<span class="hl-inauspicious">' + act(a.ji) + "</span>", "minus") +
      hint(v.positions);
    body += a.c
      ? mark(L("命盘参照", "Personal context"), a.main) +
        hint(a.natal + " · " + a.lead.tag + " " + a.lead.code) +
        personal(a)
      : personal(a);
    body +=
      mark(L("神煞详解", "Spirits and meanings"), v.path) +
      '<div class="d44-duo">' +
      spiritBlock(a.good, 0) +
      spiritBlock(a.bad, 1) +
      "</div>" +
      hint(
        L(
          "吉凶可以并见。神煞按月日查表，不能单凭数量定吉凶。",
          "Both types may appear. These month and day markers are not a vote on the outcome.",
        ),
      );
    body +=
      line(L("冲煞", "Clash"), "<strong>" + v.clash + "</strong><br>" + v.clashNote) +
      line(
        L("胎神占方", "Tai Shen"),
        "<strong>" +
          v.tai +
          "</strong><br>" +
          L(
            "前段为旧时家居部位，后段为内外方位，源于安居避扰的民俗。",
            "Traditional household location and direction associated with keeping a quiet home.",
          ),
      );
    body += line(L("彭祖百忌", "Peng Zu"), v.sayings.join("<br>")) + hint(v.guide);
    body += panel(
      L("查表说明", "About the calendar"),
      hint(
        L(
          "通书宜忌、神煞与值神采用 lunar-javascript 的日历日口径。建星沿用正午节气月，交节当天可能与按整日换月的通书有别。彭祖原文独立列示，不增删宜忌。",
          "Activities and spirits use the lunar-javascript civil date. The officer uses the solar month at noon. They can differ on a term boundary. Peng Zu sayings are independent.",
        ),
      ) + legacy(a),
    );
    const host = put("huangli-detail", '<div class="d44">' + body + "</div>");
    share(host, a, true);
    by("huangli-shichen").innerHTML = Array.from({ length: 12 }, (_, i) => {
      const h = Solar.fromYmdHms(d.getFullYear(), d.getMonth() + 1, d.getDate(), i * 2, 0, 0).getLunar(),
        good = h.getTimeTianShenLuck() === "吉";
      const hh = (n) => String((n + 24) % 24).padStart(2, "0");
      return (
        '<div class="huangli-item"><div class="hl-label">' +
        hh(2 * i - 1) +
        ":00–" +
        hh(2 * i + 1) +
        ':00</div><div class="hl-value">' +
        gz(h.getTimeInGanZhi()) +
        '<br><span class="tag ' +
        (good ? "tag-green" : "tag-red") +
        '">' +
        star(h.getTimeTianShen()) +
        " · " +
        (good ? L("吉", "Good") : L("凶", "Caution")) +
        "</span></div></div>"
      );
    }).join("");
    by("huangli-clothing").dataset.stem=sw;
    by("huangli-clothing").innerHTML =
      '<div class="d44">' +
      mark(L("日干取色", "Stem colors"), wx(s, sw)) +
      [wxShengWo(sw), sw, wxSheng(sw), wxKe(sw), wxKeWo(sw)]
        .map((w, i) =>
          line(
            L(
              ["生我", "同气", "我生", "我克", "克我"][i],
              ["Resource", "Peer", "Output", "Wealth", "Officer"][i],
            ),
            g(w) + " · " + lucky(w),
          ),
        )
        .join("") +
      "</div>";
  }
  Object.assign(activities, {
    上官赴任: "Taking office",
    服药: "Medication",
    签约: "Signing",
    登山: "Climbing",
    行船: "Sailing",
    修筑堤防: "Building levees",
    余事勿取: "Only listed activities",
    修灶: "Stove repairs",
    受田: "Taking land",
    破券: "Tearing up deeds",
    合酱: "Making sauces",
    汲水: "Drawing water",
    问卜: "Divination",
    冠带: "Coming of age",
    穿井: "Digging wells",
    哭泣: "Mourning",
    苫盖: "Roofing",
    会客: "Hosting",
    吃犬: "Eating dog meat",
  });
  function legacy(a) {
    const old = getHuangliYiJi(a.s, a.b, null, ((DI_ZHI.indexOf(a.l.getMonthZhiExact()) + 10) % 12) + 1);
    if (old.yi.length <= 3) old.yi.push("余事勿取");
    return panel(
      L("旧版建除简表对照", "Compare earlier officer table"),
      hint(
        L(
          "旧表合并彭祖关键词，仅供版本对照，不纳入主表及个人建议。",
          "Earlier officer rules with Peng Zu keywords. Excluded from the reading.",
        ),
      ) +
        line(L("旧表宜", "Old favor"), '<span class="old44-yi">' + act(old.yi) + "</span>") +
        line(L("旧表忌", "Old avoid"), '<span class="old44-ji">' + act(old.ji) + "</span>"),
    );
  }
  let selected = null;
  function brief(y, m, n) {
    const l = Solar.fromYmdHms(y, m, n, 12, 0, 0).getLunar(),
      pillars = [l.getYearInGanZhiExact(), l.getMonthInGanZhiExact(), l.getDayInGanZhi()];
    by("cal-day-detail").innerHTML =
      '<div class="dd-top"><span class="dd-lunar">' +
      L(
        "农历" + getLunarDateStr(solarToLunar(y, m, n)),
        "Lunar " + (l.getMonth() < 0 ? "leap " : "") + Math.abs(l.getMonth()) + "/" + l.getDay(),
      ) +
      '</span><span class="dd-gz">' +
      pillars.map((k, i) => gz(k) + L("年月日"[i], [" year", " month", " day"][i])).join(" ") +
      '</span><span class="dd-sol">' +
      dateKey(new Date(y, m - 1, n)) +
      " · " +
      L(
        "周" + "日一二三四五六"[l.getWeek()],
        ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][l.getWeek()],
      ) +
      "</span></div>" +
      [l.getDayYi(), l.getDayJi()]
        .map(
          (ar, i) =>
            '<div class="dd-yiji"><div class="dd-col"><span class="dd-tag ' +
            (i ? "ji" : "yi") +
            '">' +
            (i ? L("忌", "Avoid") : L("宜", "Favor")) +
            '</span><span class="dd-items">' +
            act(ar.slice(0, 6)) +
            "</span></div></div>",
        )
        .join("");
  }
  function load(d = new Date()) {
    if (!d) d = new Date();
    const y = d.getFullYear(),
      m = d.getMonth() + 1,
      n = d.getDate();
    if (!isValidYMD(y, m, n)) return showToast(L("公历须在 1900–2100 年", "Choose a date in 1900–2100"));
    selected = new Date(d);
    CAL_SEL = { y: y, m: m, d: n };
    CAL_VIEW = { y: y, m: m };
    by("hl-date").value = dateKey(d);
    renderCalendar();
    const a = readDay(d, computeUserChart());
    displayFortune(a);
    displayCalendar(a, d);
  }
  function home(r, d) {
    const a = readDay(d, computeUserChart());
    if (!a.c) return;
    if (en())
      r.innerHTML =
        "<strong>Personal day · " +
        gz(a.day) +
        " · " +
        god(a.ten) +
        "</strong><br>" +
        a.natal +
        "<br>" +
        a.reason;
    r.insertAdjacentHTML(
      "beforeend",
      '<div class="d44-mini">' + a.lead.tag + " · " + a.lead.code + "<br>" + a.idea + "</div>",
    );
    share(r, a);
  }
  function refresh() {
    if (typeof today24 === "function" && window.M27) today24();
    if (selected) load(selected);
  }
  function fromInput() {
    const str = by("hl-date").value;
    if (!str) return load();
    const [y, m, d] = str.split("-").map(Number);
    if (!isValidYMD(y, m, d)) return showToast(L("公历须在 1900–2100 年", "Choose a date in 1900–2100"));
    load(new Date(y, m - 1, d, 12));
  }
  return {
    home: home,
    load: load,
    brief: brief,
    fromInput: fromInput,
    refresh: refresh,
    readDay: readDay,
    prompt: prompt,
    act: act,
    open: () => load(selected && dateKey(selected) !== dateKey(new Date()) ? selected : new Date()),
    render: () => displayFortune(readDay(selected || new Date(), computeUserChart())),
  };
})();
