(() => {
  "use strict";
  const _ = {
    spouse: {
      紫微: "有主见，自尊心强",
      天机: "聪明多变",
      太阳: "开朗大方",
      武曲: "刚烈独立，说话直接",
      天同: "温和善良，乐观随和",
      廉贞: "善于交际",
      天府: "温文尔雅，兴趣广泛",
      太阴: "细腻敏感，重感情",
      贪狼: "才艺超群，社交能力强",
      巨门: "口才好",
      天相: "正直踏实，守信用",
      天梁: "稳重老成，善讲道理",
      七杀: "一见钟情快",
      破军: "追求自由，不喜约束",
    },
    aux: ["红鸾", "天喜", "天姚", "咸池", "孤辰", "寡宿", "天哭", "天虚", "天巫"],
    ni: [
      "命宫为一切分析的起点",
      "身宫可看影响最重的宫位",
      "亮度系统（庙/旺/得/利/平/不/陷）影响星力发挥",
      "杀破狼三星一定同在三方，构成变动格局",
      "紫微星为帝座，天府为财库",
      "化禄星主财，性守——代表财运和享受",
      "化权星性刚，代表官印——代表权力和掌控",
      "化科星主科名，名气很大——代表名声和贵人",
      "化忌星主劫杀——代表阻碍和困难",
      "大限四化与流年四化叠加判断",
      "官禄宫最喜欢权星入进来",
      "杀破狼格局代表变动与开创",
    ],
    quotes: {
      紫微: [
        "紫微为君，以左辅右弼为相。",
        "Zi Wei is the sovereign, with Zuo Fu and You Bi as ministers.",
        "骨髓赋",
        "总论篇",
        "gsf-1-2",
      ],
      天机: [
        "天机主聪明、机变、好动。",
        "Tian Ji suggests intelligence, adaptability and a restless spirit.",
        "紫微斗数全集",
        "卷四·北斗六星论",
        "qj-4-2",
      ],
      太阳: [
        "太阳主名誉、公务、社交。",
        "Tai Yang concerns reputation, public duties and social life.",
        "紫微斗数全集",
        "卷四·北斗六星论",
        "qj-4-3",
      ],
      武曲: [
        "武曲主刚毅果决，善理财经营。",
        "Wu Qu stands for resolve and a gift for managing resources.",
        "紫微斗数全集",
        "卷四·北斗六星论",
        "qj-4-4",
      ],
      天同: [
        "星曜各有所主，各有庙旺利陷之分，会照吉凶之别。",
        "Stars differ in their roles, strength and relationships to one another.",
        "紫微斗数全集",
        "卷一·总论",
        "qj-1-1",
      ],
      廉贞: [
        "廉贞文武兼备，多才艺。",
        "Lian Zhen combines scholarly and martial talents.",
        "紫微斗数全集",
        "卷四·北斗六星论",
        "qj-4-5",
      ],
      天府: [
        "天府属土，南斗令星，乃禄库之主。",
        "Tian Fu, an earth star of the Southern Dipper, guards the storehouse.",
        "紫微斗数全集",
        "卷三·南斗六星论",
        "qj-3-1",
      ],
      太阴: [
        "太阴为中天主星，属水。",
        "Tai Yin is a central star associated with water.",
        "紫微斗数全集",
        "卷三·南斗六星论",
        "qj-3-2",
      ],
      贪狼: [
        "贪狼主多才艺、社交广。",
        "Tan Lang suggests many talents and a wide circle of friends.",
        "紫微斗数全集",
        "卷三·南斗六星论",
        "qj-3-3",
      ],
      巨门: [
        "巨门为口才之星，宜律师、教师、传媒。",
        "Ju Men links eloquence to law, teaching and communication.",
        "紫微斗数全集",
        "卷三·南斗六星论",
        "qj-3-4",
      ],
      天相: [
        "天相属水，化气为印，乃辅佐之星。",
        "Tian Xiang, associated with water and the official seal, represents assistance.",
        "紫微斗数全集",
        "卷三·南斗六星论",
        "qj-3-5",
      ],
      天梁: [
        "天梁属土，化气为荫，乃老人之星。",
        "Tian Liang, associated with earth, suggests shelter and elders.",
        "紫微斗数全集",
        "卷三·南斗六星论",
        "qj-3-6",
      ],
      七杀: [
        "七杀为将星，性刚毅果决。",
        "Qi Sha is the general, firm and decisive.",
        "骨髓赋",
        "七杀星论",
        "gsf-3-1",
      ],
      破军: [
        "破军属水，化气为耗，乃破坏创新之星。",
        "Po Jun, a water star, represents the cost of clearing room for change.",
        "紫微斗数全集",
        "卷四·北斗六星论",
        "qj-4-6",
      ],
      空: [
        "某宫无主星时，借其对宫主星论该宫之事。",
        "When a palace is empty, read it with the principal stars directly opposite.",
        "骨髓赋",
        "十二宫论",
        "gsf-9-4",
      ],
      命: [
        "命宫者，一身之根本，万事之枢纽。",
        "The Life Palace is the foundation and the pivot of the chart.",
        "紫微斗数全书",
        "十二宫论·命宫",
        "qs-1-1",
      ],
      财帛: [
        "财帛宫主一生之财源、收入、理财方式。",
        "Wealth concerns sources of income and how resources are managed.",
        "紫微斗数全书",
        "十二宫论·财帛宫",
        "qs-2-1",
      ],
      官禄: [
        "官禄宫主事业、地位、社会成就。",
        "Career covers work, position and public achievements.",
        "紫微斗数全书",
        "十二宫论·官禄宫",
        "qs-3-1",
      ],
      夫妻: [
        "夫妻宫主配偶气质、婚姻状态。",
        "Partnership concerns temperament and the state of the relationship.",
        "紫微斗数全书",
        "十二宫论·夫妻宫",
        "qs-4-1",
      ],
      田宅: [
        "田宅宫为命盘财库，正财能否守住看此宫",
        "Home is the storehouse of the chart, showing what one keeps.",
        "骨髓赋",
        "十二宫论",
        "gsf-9-3",
      ],
      福德: [
        "福德宫为精神享受，心安与否看此宫",
        "Inner Life concerns contentment and peace of mind.",
        "骨髓赋",
        "十二宫论",
        "gsf-9-3",
      ],
      父母: [
        "父母宫为长辈关系，亦主文书契约。",
        "Parents concerns ties to elders, papers and agreements.",
        "骨髓赋",
        "十二宫论",
        "gsf-9-3",
      ],
      迁移: [
        "命宫为本，三方为用：财帛主财源、官禄主事业、迁移主外缘。",
        "Life is the foundation. Wealth, Career and Travel show income, work and outside ties.",
        "骨髓赋",
        "十二宫论",
        "gsf-9-1",
      ],
      大限: [
        "再看大限流年，定其一生进退之节。",
        "Decades and years give a rhythm to advance and retreat.",
        "骨髓赋",
        "总论篇",
        "gsf-1-3",
      ],
      流年: [
        "四化为命盘之精华——化禄主财、化权主势、化科主名",
        "The transformations link Lu to resources, Quan to influence and Ke to recognition.",
        "紫微斗数全书",
        "四化论",
        "qs-5-1",
      ],
    },
    hua: [
      [
        "能从擅长的事获得回应",
        "Build on a skill others appreciate",
        "适合主动表态并承担结果",
        "State a position and own the outcome",
        "用实绩建立口碑",
        "Build a reputation through concrete work",
        "别把一次失误当成定论",
        "Allow room to learn from a mistake",
      ],
      [
        "同辈互助能省力",
        "Accept help from peers",
        "说清谁来牵头",
        "Decide who will lead",
        "经验可以互教",
        "Teach each other useful skills",
        "旧账宜当面核清",
        "Clear up old accounts directly",
      ],
      [
        "日常体贴有助于亲近",
        "Small kindnesses build closeness",
        "别让一个人包办决定",
        "Share the decisions",
        "坦白表达更容易被理解",
        "Speak plainly about expectations",
        "误解宜尽早澄清",
        "Clear up misunderstandings early",
      ],
      [
        "一起尝试新事物能增进信任",
        "Trying something together builds trust",
        "给晚辈一项独立职责",
        "Give a learner a real responsibility",
        "多肯定具体进步",
        "Recognize specific progress",
        "少把自己的期待压给对方",
        "Avoid passing on your expectations",
      ],
      [
        "留意已有技能的回报",
        "Notice the value of existing skills",
        "先定支出优先级",
        "Rank expenses",
        "让收支有据可查",
        "Keep clear records",
        "预留临时开销",
        "Allow for unexpected costs",
      ],
      [
        "从熟悉的活动中放松",
        "Return to a familiar pastime",
        "自己安排休息节奏",
        "Set your own pace",
        "记录忙闲变化",
        "Keep a record of busy spells",
        "防止日程排得过满",
        "Avoid overbooking",
      ],
      [
        "在外可多向熟人求教",
        "Ask a contact for local guidance",
        "出门前主动确认安排",
        "Confirm travel plans yourself",
        "靠守约建立外部信誉",
        "Build trust by keeping appointments",
        "给路程留出余量",
        "Allow extra travel time",
      ],
      [
        "可从共同兴趣结识伙伴",
        "Meet people through common interests",
        "分清团队里的决定权",
        "Clarify decision rights",
        "以可靠的介绍建立信任",
        "Make dependable introductions",
        "减少含糊的人情承诺",
        "Avoid vague promises of favors",
      ],
      [
        "留意现有工作的延伸机会",
        "Explore opportunities related to current work",
        "权责需要相称",
        "Match authority with responsibility",
        "整理作品更容易获得认可",
        "Collect work samples for review",
        "给返工留出时间",
        "Allow time for revisions",
      ],
      [
        "善用已有的居家资源",
        "Make use of household resources",
        "家中大事先明确分工",
        "Divide household duties explicitly",
        "妥善整理居所文书",
        "Organize home records",
        "及早处理反复搁置的家务",
        "Address recurring household chores",
      ],
      [
        "保留滋养自己的日常爱好",
        "Keep a rewarding personal hobby",
        "主动划出独处时间",
        "Protect time alone",
        "读写有助梳理心绪",
        "Write to clarify your thoughts",
        "少为未发生的事反复推演",
        "Limit rehearsing hypothetical problems",
      ],
      [
        "长辈经验值得借鉴",
        "Draw on an elder’s experience",
        "代办事情先确认权限",
        "Check permission before acting",
        "留意师长指点与文书往来",
        "Review guidance and correspondence",
        "重要约定再次确认",
        "Reconfirm important agreements",
      ],
    ],
    time: [
      [
        "把反复想做的事练成一项长处，少让旁人的评价左右方向。",
        "Develop a lasting skill from an interest you keep returning to.",
        "选一件愿意独立负责的事，年末回看自己做了哪些决定。",
        "Choose a responsibility and review the decisions you made by year end.",
      ],
      [
        "同辈关系的重心在长期互助，先分清哪些责任可以共享。",
        "Build mutual support by agreeing on which duties to share.",
        "若有合办事项，事前写清分工和费用。",
        "For a shared project, record duties and costs up front.",
      ],
      [
        "共同生活的节奏比一时热度更值得观察，留意双方如何处理不同意见。",
        "Notice how two people sustain daily life and work through disagreement.",
        "安排一次不受打扰的谈话，核对时间安排和彼此承诺。",
        "Set aside an uninterrupted conversation to review schedules and promises.",
      ],
      [
        "陪伴的重点会从代劳转向放手，给晚辈独立尝试的机会。",
        "Gradually move from doing things for a learner to letting them try.",
        "挑一个小任务交给晚辈，约好何时一起回顾。",
        "Hand over a small task and agree on when to review it together.",
      ],
      [
        "长期看收入从何而来，也要看哪些开支会持续增加。",
        "Trace recurring income and the costs that may grow over time.",
        "把固定开销与临时花费分列，复查一项持续扣费。",
        "Separate fixed and occasional costs and review one recurring charge.",
      ],
      [
        "留意忙闲是否有规律，给长期责任安排可持续的作息。",
        "Build a sustainable routine around long responsibilities.",
        "标出最忙的几段日程，提前留出休息时间。",
        "Mark the busiest weeks and reserve breaks in advance.",
      ],
      [
        "外部环境是观察重点，比较不同地方能提供的学习和合作机会。",
        "Compare the learning and collaboration available in different settings.",
        "换环境之前，先用一次短访验证期待。",
        "Test expectations with a short visit before a move.",
      ],
      [
        "长久合作靠分工和守约，留意谁能在关键时刻接手。",
        "Notice who follows through and can cover essential work.",
        "开始一次小合作，结束后一起核对目标和投入。",
        "Try a small joint task and compare effort with goals afterward.",
      ],
      [
        "这段大限重在形成可持续的专长，责任扩大时也要争取相应权限。",
        "Build a durable specialty and match wider duties with authority.",
        "选一项能展示能力的成果，先和伙伴约定完成标准。",
        "Agree on one visible work sample and a definition of completion.",
      ],
      [
        "居所与家庭分工需要长远安排，给未来变化留下空间。",
        "Keep household plans flexible as family roles evolve.",
        "先解决一个影响全家日常使用的具体问题。",
        "Resolve one practical problem that affects the whole household.",
      ],
      [
        "长期的满足来自可重复的日常安排，试着保留一项不求成绩的爱好。",
        "Protect a lasting interest that needs no measure of performance.",
        "每周留一段自由时间，观察什么活动真正让自己放松。",
        "Keep a weekly break and notice which activity helps you unwind.",
      ],
      [
        "师承与家庭责任同样值得留意，把依赖口传的经验记下来。",
        "Record practical knowledge passed down by mentors and elders.",
        "复核一份重要文书，或与长辈确认一次待办安排。",
        "Review an important record or confirm an errand with an elder.",
      ],
    ],
    names: {
      日月夹命: "Sun and Moon flank Life",
      日出扶桑: "Sunrise in the east",
      月落亥宫: "Moon in Hai",
      月生沧海: "Moon over the sea",
      辅弼拱主: "Assistants attend the ruler",
      君臣庆会: "Ruler and ministers assemble",
      财印夹禄: "Wealth and seal flank Lu",
      禄马佩印: "Fortune and Horse carry the seal",
      坐贵向贵: "Patrons here and opposite",
      马头带剑: "Sword at the horse’s head",
      七杀朝斗: "Qi Sha faces the Dipper",
      日月并明: "Sun and Moon both shine",
      明珠出海: "Pearl rising from the sea",
      日月同临: "Sun and Moon arrive together",
      刑囚夹印: "Penalty and restraint flank the seal",
      科权禄拱: "Recognition, authority and gain converge",
      贪火相逢: "Tan Lang meets Fire",
      武曲守垣: "Wu Qu guards the enclosure",
      府相朝垣: "Tian Fu and Tian Xiang face Life",
      紫府朝垣: "Zi Wei and Tian Fu face Life",
      文星暗拱: "Hidden literary support",
      权禄生逢: "Authority meets gain",
      羊刃入庙: "The blade at full strength",
      巨机居卯: "Ju Men and Tian Ji in Mao",
      明禄暗禄: "Visible and hidden gain",
      科明暗禄: "Visible recognition and hidden gain",
      金舆扶驾: "Golden carriage escort",
      财荫夹印: "Wealth and shelter flank the seal",
      日月夹财: "Sun and Moon flank Wealth",
      财禄夹马: "Wealth and Lu flank the Horse",
      荫印拱身: "Shelter and seal support Body",
      日月照璧: "Sun and Moon light the jade",
      金灿光辉: "Golden radiance",
      生不逢时: "Difficult timing",
      禄逢两杀: "Lu meets two challenges",
      马落空亡: "Horse in the void",
      日月藏辉: "Veiled Sun and Moon",
      财与囚仇: "Wealth meets restraint",
      一生孤贫: "Limited support",
      君子在野: "Talent outside the court",
      两重华盖: "Double canopy",
      风云际会: "New openings through movement",
      锦上添花: "Support builds on strength",
      禄衰马困: "Movement with limited support",
      衣锦还乡: "Later recognition",
      步数无依: "Two unsettled decades",
      水上驾星: "Alternating years",
      吉凶相伴: "Mixed influences",
      枯木逢春: "A stronger cycle follows a weak start",
      紫府同宫: "Zi Wei and Tian Fu together",
      阳梁昌禄: "Sun, Shelter, Letters and Gain",
      武贪格: "Wu Qu and Tan Lang",
      杀破狼: "Qi Sha, Po Jun and Tan Lang",
      机月同梁: "Strategy, Moon, Harmony and Shelter",
      廉贞天相格: "Lian Zhen and Tian Xiang",
      武曲七杀: "Wu Qu and Qi Sha",
      天同天梁格: "Tian Tong and Tian Liang",
      日月同宫: "Sun and Moon together",
      巨日同宫: "Ju Men and the Sun",
      石中隐玉: "Jade hidden in stone",
      紫微入命: "Zi Wei in Life",
      辅弼夹命: "Assistants flank Life",
      昌曲夹命: "Literary stars flank Life",
      魁钺夹命: "Patrons flank Life",
      双禄朝垣: "Twin Lu converge",
      三奇加会: "Three transformations meet",
      羊陀夹忌: "Blades flank friction",
      火铃夹命: "Fire and Bell flank Life",
      空劫夹命: "Void and Loss flank Life",
      廉杀羊: "Lian Zhen, Qi Sha and Qing Yang",
      巨火羊: "Ju Men, Fire and Qing Yang",
      铃昌陀武: "Bell, Wen Chang, Tuo Luo and Wu Qu",
      马头带箭: "Arrow at the horse’s head",
      化禄入财: "Gain in Wealth",
      化权入官: "Authority in Career",
      机月同梁三星会: "Three of the strategy quartet",
      辅弼同会: "Assistants meet",
      魁钺同会: "Patrons meet",
      科权双会: "Recognition and authority meet",
      化科入命: "Recognition in Life",
      化科入身: "Recognition in Body",
      火贪格: "Fire and Tan Lang",
      铃贪格: "Bell and Tan Lang",
      昌曲同会: "Literary stars meet",
      昌曲坐命: "Literary stars in Life",
      禄存守命: "Lu Cun in Life",
      禄存守身: "Lu Cun in Body",
      天马入命: "Tian Ma in Life",
      天马在迁: "Tian Ma in Travel",
    },
    matrix: [
      [
        ["命", "Life", "行事取向", "Personal style"],
        ["习惯先定全局，再把细务交给合适的人", "You set the direction before handing off details"],
        ["擅长临场换法，难处在几条路都想试", "You adapt quickly but may keep too many options open"],
        ["愿意站出来承担，容易答应得太快", "You step forward readily and may say yes too soon"],
        ["看重实绩，做决定前常先算得失", "You weigh costs and look for tangible results"],
        ["善于让人放松，遇到分歧却容易往后拖", "You put people at ease but may postpone a disagreement"],
        ["有自己的分寸，越在意的事越要把界限说清", "Strong convictions call for clear boundaries"],
        ["做事留有余地，起步前喜欢先备好资源", "You prefer a reserve before you begin"],
        ["观察细密，常从别人忽略的小处下判断", "You notice small clues that others miss"],
        [
          "好奇心是动力，兴趣多时尤其要选主次",
          "Curiosity drives you, so choose which interest comes first",
        ],
        [
          "习惯追问证据，先听完再反问更能说服人",
          "Your questions carry more weight after a patient hearing",
        ],
        ["擅长调停，答应帮忙前也要说明自己的立场", "You mediate well when your own position is clear"],
        ["遇事常替人兜底，留意对方是否需要指点", "You offer protection readily, so ask before advising"],
        [
          "临事敢作决断，仓促时要留一次复核",
          "You decide quickly under pressure and benefit from a second check",
        ],
        [
          "敢拆掉旧办法，先试一小步更容易看清代价",
          "You challenge old methods and learn from small trials",
        ],
      ],
      [
        ["兄弟", "Siblings", "手足与同辈", "Peers and siblings"],
        ["同辈间常有人主持大局，轮流做主能少些压力", "Sharing the lead eases pressure among peers"],
        ["各有主意，临时变更记得通知每个人", "Keep everyone informed when plans change"],
        ["容易主动照应手足，也要给对方回馈的机会", "Let siblings return the care you offer"],
        ["共同花费宜当面算清，免得情分变成人情账", "Settle shared costs openly to protect goodwill"],
        ["一起吃饭闲聊比正式说理更能拉近关系", "A shared meal can do more than a formal talk"],
        ["熟人也有各自的底线，借用物品先问一句", "Ask before borrowing even from close kin"],
        ["彼此能做后援，先商量哪些事可以托付", "Agree on what you can rely on each other for"],
        ["关心常藏在细节里，主动问候比猜心有效", "A quiet check-in makes unspoken care visible"],
        [
          "共同兴趣多，别把一时热闹当成长久约定",
          "Shared interests need follow-through to become lasting plans",
        ],
        ["容易为旧事争辩，先核对双方记得的经过", "Compare memories before debating an old quarrel"],
        ["擅在同辈间传话，重要决定让当事人直谈", "Leave important decisions to those directly involved"],
        ["长幼间照顾多，帮忙时少替人拿主意", "Offer help without deciding for a sibling"],
        ["各自独立，临时求助要讲明时限", "Independent peers appreciate a clear deadline for a favor"],
        ["相处方式会随阶段改变，旧分工可以重谈", "Revisit old family roles as circumstances change"],
      ],
      [
        ["夫妻", "Partnership", "相处与承诺", "Commitment"],
        [
          "彼此都重体面，分歧宜私下谈，决定一起做",
          "Discuss differences privately and make decisions together",
        ],
        ["相处需要新鲜感，计划变了要及时解释", "Keep plans flexible and explain changes promptly"],
        ["容易一方付出较多，定期交换照顾者的角色", "Take turns caring so generosity goes both ways"],
        ["习惯用行动表达关心，也要说出感受", "Pair practical help with words of affection"],
        ["相处重舒适，琐事若总搁着会磨掉耐心", "A relaxed bond still needs a plan for chores"],
        [
          "吸引力与界限同样重要，先谈清交往分寸",
          "Discuss personal boundaries while attraction is strong",
        ],
        ["重视共同生活的安稳，先对齐储蓄和消费习惯", "Compare spending and saving habits early"],
        ["很在意语气，心有疑问时先问清原意", "Ask what was meant before interpreting a tone"],
        [
          "社交圈越广，越需要留出只属于两人的时间",
          "A broad social circle calls for protected time together",
        ],
        ["容易把讨论变成辩论，先复述彼此的需要", "Repeat each other’s needs before debating the issue"],
        ["重公平也重默契，把隐形家务一起列出来", "Make unseen chores part of a fair division of labor"],
        [
          "关心容易说成教导，先问对方想倾诉还是求建议",
          "Ask whether your partner wants advice or a listening ear",
        ],
        [
          "各自都要空间，忙碌时约定固定的联系时间",
          "Agree on regular contact while preserving independence",
        ],
        ["相处节奏多变，重大改变前先确认共同底线", "Agree on shared limits before a major change"],
      ],
      [
        ["子女", "Children", "陪伴与传承", "Care and mentoring"],
        ["容易替晚辈规划全程，留一个选择让对方做主", "Leave a real choice to the person you guide"],
        ["适合用问题带着探索，别急着揭晓答案", "Let questions lead discovery before giving answers"],
        ["公开肯定努力，也要听听私下的顾虑", "Praise effort openly and hear concerns privately"],
        [
          "用小目标教会担当，少用排名衡量进步",
          "Teach responsibility through small goals and personal progress",
        ],
        ["一起玩能建立信任，约定仍需前后一致", "Play builds trust when rules stay consistent"],
        ["规则宜早讲清，犯错后也要给出修补的办法", "Set rules early and show how to make amends"],
        ["提供稳定支持，资源可分次交给晚辈管理", "Hand over responsibility for supplies in stages"],
        ["善察情绪起伏，安静陪伴有时比追问有用", "Quiet company can help more than repeated questions"],
        [
          "鼓励广泛尝试，再陪着选一项坚持下去",
          "Explore widely together before choosing one skill to pursue",
        ],
        ["晚辈爱问缘由，允许反问能教会辨别", "Welcome questions to teach independent judgment"],
        ["适合协商家规，让晚辈参与分配任务", "Invite younger people to help divide tasks"],
        ["保护之心较重，可先示范再放手", "Demonstrate once before stepping back"],
        [
          "鼓励独立挑战，提前约好何时求助",
          "Set a point at which an independent learner can ask for help",
        ],
        ["适合一起动手改造，允许失败后重新来过", "Make room to rebuild after an experiment fails"],
      ],
      [
        ["财帛", "Wealth", "收入与支配", "Resources"],
        ["长于统筹多笔开支，大额安排先分清轻重", "Rank large commitments before allocating resources"],
        ["收入思路灵活，多条渠道要分别记清成本", "Track the cost of each income source separately"],
        ["容易为人情或公益花费，事先留出专门额度", "Give social spending a separate allowance"],
        ["重视投入产出，定期核对实际收支最合拍", "Review actual income and costs against expectations"],
        ["舒适小物容易积少成多，先看一月总数", "Review a month of small comforts together"],
        ["合作收益要写清归属，熟人也照章办理", "Put shared earnings and ownership in writing"],
        ["偏向稳步积累，留意闲置物品占了多少资源", "Check what unused belongings cost to keep"],
        ["善于细水长流，定期查一查自动续费", "Check recurring charges to protect small savings"],
        [
          "爱为体验付费，新鲜感过去后再判断值不值",
          "Let novelty settle before judging the value of an experience",
        ],
        ["靠表达和协商争取条件，口头报价要留底", "Keep a written record of negotiated terms"],
        ["代管款项讲究公私分明，交接时双方核对", "Verify handovers and keep shared funds separate"],
        ["常为照顾他人承担费用，先商量分担比例", "Agree on how to share the costs of caring"],
        ["决策快，临时的大额支出要多核一次用途", "Double-check the purpose of a sudden large expense"],
        [
          "更换工具或方向会有额外成本，先列过渡开销",
          "List transition costs before replacing tools or changing course",
        ],
      ],
      [
        ["疾厄", "Wellbeing", "作息与负荷", "Pace and rest"],
        ["习惯扛起责任，日程里也要有人能接班", "Build a handover into a demanding schedule"],
        ["思绪转得快，收工前写下明天再想的事", "Write down unfinished thoughts before switching off"],
        ["忙着回应他人，给自己留段不接消息的时间", "Protect a quiet interval away from messages"],
        ["容易把休息也排成任务，偶尔给日程留白", "Leave some rest time unstructured"],
        ["重视舒适感，规律的小休比一直拖到周末容易坚持", "Try short regular breaks during the week"],
        ["对自己要求紧，计划变动时允许调整标准", "Adjust expectations when plans change"],
        ["习惯固定节奏，忙季也尽量保留熟悉的休息时段", "Keep a familiar break even in a busy season"],
        ["容易受环境干扰，留意光线和声音对休息的影响", "Notice how light and sound affect your rest"],
        ["活动多时容易连续赴约，空出一晚不赶场", "Keep an evening free between social events"],
        ["反复推敲容易忘记时间，给讨论定个结束点", "Set an end time for lengthy discussions"],
        ["配合别人的时间多，先圈出自己的空档", "Reserve personal time before fitting in other requests"],
        ["照顾别人时容易忽略自己，及早安排轮替", "Share caring duties before they crowd out rest"],
        ["倾向一鼓作气，长任务可分段停下来歇一歇", "Pause between stages of a long effort"],
        [
          "作息常随计划变化，先保住一个固定的休息习惯",
          "Anchor a changing schedule with one regular pause",
        ],
      ],
      [
        ["迁移", "Travel", "外出与新环境", "New surroundings"],
        ["到了新地方容易担任召集人，先听本地人的经验", "Hear local experience before taking the lead"],
        ["走动中易发现替代路线，行前备一份简表", "Carry a short backup plan for a change of route"],
        ["在外愿意主动结识人，别把行程排得太满", "Make room for new contacts without overbooking"],
        ["重效率和路费，出发前核对换乘余量", "Check transfer times as well as travel costs"],
        ["适合从熟悉的活动融入陌生环境", "Use a familiar activity to settle into a new place"],
        ["在外重规矩，先弄清当地习惯和办事流程", "Learn local customs and procedures before acting"],
        ["看重新落脚点的稳定，先确认日常所需", "Check everyday essentials before settling in"],
        ["对居住氛围敏感，短住体验有助判断", "Try a short stay to get a feel for the surroundings"],
        ["容易从兴趣聚会认识新朋友，给深交留时间", "Allow promising introductions time to grow"],
        ["陌生环境多靠问路和沟通，关键信息再确认", "Confirm important directions in unfamiliar places"],
        ["外出适合结伴分工，预先约好会合点", "Divide travel duties and agree on a meeting point"],
        ["在外重视前辈经验，可多问一位本地熟人", "Seek a second local perspective on advice"],
        ["独自开路有魄力，提前想好遇变如何折返", "Plan a way back before setting off independently"],
        [
          "换环境带来新做法，先试住再做长期安排",
          "Test a new setting before making lasting arrangements",
        ],
      ],
      [
        ["仆役", "Friends", "朋友与协作", "Friendships and teams"],
        [
          "容易成为组织者，记得让安静的人也有发言机会",
          "Make room for quieter voices when organizing a group",
        ],
        ["点子来自交流，散会前定下谁来试行", "Choose who will test the ideas raised in discussion"],
        ["热心牵线，介绍双方认识前先征得同意", "Ask both sides before making an introduction"],
        ["合作看实绩，先谈交付再谈长期分工", "Agree on a deliverable before a long collaboration"],
        ["待人随和，帮忙前先看看时间够不够", "Check your calendar before offering a favor"],
        [
          "公私往来要有分寸，涉及利益时把规则写明",
          "Set written rules where friendship and interests overlap",
        ],
        ["朋友间常互通资源，借还时间宜先约好", "Agree on a return date when sharing resources"],
        ["擅长私下倾听，转述心事前要先问本人", "Get permission before sharing a confidence"],
        ["能串起不同圈子，重要合作仍需慢慢磨合", "Give new collaborators time to find a rhythm"],
        ["意见相左时易起口角，讨论时只谈具体行为", "Discuss specific actions when opinions differ"],
        ["擅长调解纠纷，别替双方许下承诺", "Mediate without making promises for either side"],
        ["常被请去解围，先弄清自己能帮到哪一步", "Define how far you can help before stepping in"],
        ["偏好果断的搭档，紧急时谁拍板要先讲好", "Agree on who can decide under pressure"],
        ["团队换人时机会多，先把交接资料留全", "Keep handover notes when a team changes"],
      ],
      [
        ["官禄", "Career", "职责与成长", "Work and development"],
        ["善于统筹与定方向，授权时也要讲清验收标准", "Set clear standards when delegating work"],
        ["长于拆解难题，方案定稿前给试验设个期限", "Set a deadline for testing competing solutions"],
        ["适合讲解和对外协调，成果要让伙伴共同署名", "Share credit when representing a team"],
        ["擅长把计划落到数字，定期检查进度偏差", "Turn plans into measures and review deviations"],
        [
          "重视工作氛围，遇到难题要尽早说出来",
          "Raise difficulties early to preserve a good working climate",
        ],
        ["兼顾创意与规章，先问清哪些地方可以变通", "Find out where rules allow creative choices"],
        ["适合管理长期项目，记得定期淘汰旧流程", "Review outdated procedures on long projects"],
        [
          "细致的后台工作容易被忽略，定期整理成果",
          "Document the value of careful work behind the scenes",
        ],
        [
          "擅长跨界联络，先选一个方向做出代表作",
          "Build one strong example of your cross-disciplinary work",
        ],
        ["善于找出漏洞，指出问题时附上改法", "Pair a critique with a practical correction"],
        ["适合协调流程，把各方职责写成一份清单", "Write a shared list of responsibilities across teams"],
        ["擅长带新人和把关，逐步把经验写成范例", "Turn mentoring experience into reusable examples"],
        ["在压力下能迅速定夺，事后留时间复盘", "Review decisions made under pressure"],
        ["擅长重整旧局，改动前保留可恢复的版本", "Keep a working version before redesigning a process"],
      ],
      [
        ["田宅", "Home", "居所与家务", "Home and household"],
        [
          "家中大事容易一人作主，先收齐大家的意见",
          "Gather everyone’s views before a household decision",
        ],
        ["喜欢调整布局，先量好尺寸再动家具", "Measure before trying a new layout"],
        ["常把家当作聚会处，也要保留安静角落", "Keep a quiet corner in a sociable home"],
        ["家用设备看重耐用，维修凭据集中收好", "Keep repair records for household equipment"],
        ["舒适比排场重要，先改善最常用的角落", "Improve the most used corner of your home first"],
        ["共用空间要有约定，隐私区域彼此尊重", "Agree on shared spaces and respect private areas"],
        ["擅长储备家用，定期盘点能避免重复购买", "Check household stores before buying more"],
        ["重视安静与采光，不同时段都走一遍再选", "Visit at different hours to judge light and quiet"],
        ["装饰兴趣多，添置前先决定旧物去向", "Choose what to retire before adding new decor"],
        ["共住容易对细节有异议，先写下共同约定", "Write down shared expectations when living together"],
        ["适合轮值分工，照顾到每个人的作息", "Rotate chores around different schedules"],
        [
          "常惦记长辈的便利，改造前先问使用习惯",
          "Ask elders about daily routines before changing a room",
        ],
        ["喜欢迅速定方案，动工前再核一次范围", "Confirm the scope before starting work at home"],
        ["容易想彻底改造，先从一个房间试起", "Try a change in one room before a full renovation"],
      ],
      [
        ["福德", "Inner Life", "安顿身心", "Sources of contentment"],
        [
          "习惯掌握全局，偶尔把安排权交给别人也能放松",
          "Let someone else plan an outing once in a while",
        ],
        ["动脑很有乐趣，也要允许问题暂时无解", "Enjoy a puzzle without needing to finish it today"],
        ["从分享中得到快乐，独处时也可保留一项爱好", "Keep a private hobby alongside shared pleasures"],
        ["完成目标才安心，试试不计成绩的消遣", "Try a pastime with no score to keep"],
        ["日常小乐最能解乏，给喜欢的事固定留时", "Make a regular place for small pleasures"],
        ["感受浓烈时，借写作或创作慢慢梳理", "Use a creative outlet to sort through strong feelings"],
        ["安稳来自熟悉的秩序，偶尔变个小花样", "Add a little variety to a reassuring routine"],
        [
          "安静独处能理清心绪，需要时也可找人说说",
          "Balance quiet reflection with a trusted conversation",
        ],
        ["体验丰富才觉有趣，挑一项慢慢享受", "Savor one experience before seeking the next"],
        ["常在心里反复推演，写下已知和猜测有助收尾", "Separate facts from guesses when thoughts circle"],
        [
          "周围和气才容易放松，也给自己的偏好留位置",
          "Make room for your preferences while keeping the peace",
        ],
        [
          "帮助别人带来满足，休息时可以暂时卸下责任",
          "Set responsibilities aside when it is time to rest",
        ],
        ["攻克难关后最有成就感，记得留出缓冲", "Allow time to unwind after a demanding challenge"],
        ["换一种做法常能换心情，试试新的散步路线", "Try a different walking route for a change of mood"],
      ],
      [
        ["父母", "Parents", "长辈与师承", "Elders and mentors"],
        [
          "面对权威重礼数，提出不同意见时可先说共同目标",
          "Start with shared aims when disagreeing with authority",
        ],
        ["长辈常有不同主意，重要安排以最后确认为准", "Confirm the final plan when advice changes"],
        ["适合主动报平安，也要给长辈讲近况的机会", "Share your news and invite an elder to do the same"],
        ["关心常体现在办实事上，把代办事项逐一核清", "Check practical errands with the person you help"],
        ["相处重和气，难谈的事可分几次聊", "Take several short conversations for a difficult subject"],
        [
          "代办手续时分清授权范围，避免好心越界",
          "Clarify permission before handling another person’s affairs",
        ],
        ["重视家中积累，适合共同整理重要资料", "Organize important family records together"],
        ["容易察觉长辈的情绪，先问需要哪种陪伴", "Ask what kind of company an elder would enjoy"],
        ["共同爱好能缩短代际距离，邀请长辈一起体验", "Invite an elder to share a favorite activity"],
        ["意见多时先核事实，避免把提醒听成责备", "Check facts before reading blame into a reminder"],
        ["常在家人间协调，重要消息尽量直接确认", "Confirm important family messages directly"],
        ["重视传承与经验，问问旧办法适用的条件", "Ask when an inherited method works best"],
        [
          "独立意识强，重大决定提前说明能减少误解",
          "Explain an independent decision early to avoid confusion",
        ],
        ["家庭角色改变时，重新商量照顾和联系的方式", "Revisit care and contact as family roles change"],
      ],
    ],
  };
  function Ye(s) {
    const L = s.palaces.find((k) => k.branch === s.mingGongBranch);
    if (!L) return { stars: [], keywords: [], nature: "" };
    const j = L.stars.filter((k) => k.type === "major").map((k) => k.name),
      ce = {
        紫微: ["尊贵", "独立", "领导"],
        天机: ["智慧", "机变", "善谋"],
        太阳: ["阳刚", "官贵", "慷慨"],
        武曲: ["财富", "刚毅", "果断"],
        天同: ["温和", "享福", "随缘"],
        廉贞: ["才艺", "桃花", "多变"],
        天府: ["财库", "稳重", "保守"],
        太阴: ["柔美", "财富", "细腻"],
        贪狼: ["欲望", "桃花", "多才"],
        巨门: ["善辩", "多思", "口才"],
        天相: ["辅佐", "行政", "稳健"],
        天梁: ["荫护", "医药", "长辈"],
        七杀: ["将星", "果决", "孤克"],
        破军: ["开创", "变动", "破旧"],
      },
      N = {
        紫微: "帝王星",
        天机: "智慧星",
        太阳: "贵人星",
        武曲: "财帛星",
        天同: "福德星",
        廉贞: "桃花星",
        天府: "财库星",
        太阴: "财富星",
        贪狼: "桃花星",
        巨门: "是非星",
        天相: "印绶星",
        天梁: "荫庇星",
        七杀: "将帅星",
        破军: "变动星",
      },
      f = j.flatMap((k) => ce[k] ?? []).slice(0, 5),
      de = j.length > 0 ? (N[j[0]] ?? "") : "空宫";
    return { stars: j, keywords: f, nature: de };
  }
  const { spouse: Se, aux: re, ni: V, quotes: je, matrix: Be, names: ze } = _,
    U = Object.keys(Se),
    xe = (s, L) => Object.fromEntries(s.map((S, j) => [S, L.split("|")[j]])),
    Fe = xe(
      U.concat(["文昌", "文曲", "左辅", "右弼"], re),
      "Zi Wei|Tian Ji|Tai Yang|Wu Qu|Tian Tong|Lian Zhen|Tian Fu|Tai Yin|Tan Lang|Ju Men|Tian Xiang|Tian Liang|Qi Sha|Po Jun|Wen Chang|Wen Qu|Zuo Fu|You Bi|Hong Luan|Tian Xi|Tian Yao|Xian Chi|Gu Chen|Gua Su|Tian Ku|Tian Xu|Tian Wu",
    ),
    Ne = xe(
      U,
      "strong views and pride|quick to adapt|outgoing and generous|independent and direct|kind and easygoing|socially skilled|courteous and curious|sensitive and affectionate|talented and sociable|articulate|honest and reliable|mature and thoughtful|quick to feel a spark|drawn to freedom",
    ),
    He = {
      庙: "exalted",
      旺: "strong",
      得: "well placed",
      利: "favored",
      平: "even",
      不: "subdued",
      陷: "weak",
      闲: "quiet",
    },
    le = [
      "Start with the Life Palace.",
      "Body marks a recurring area of attention.",
      "Placement affects how readily a star expresses its qualities.",
      "Read the three change stars together.",
      "Zi Wei represents authority and Tian Fu the storehouse.",
      "Lu points to resources and enjoyment.",
      "Quan points to responsibility and control.",
      "Ke points to recognition and help.",
      "Ji marks a sticking point.",
      "Read the year’s transformations alongside the decade’s.",
      "Quan in Career highlights responsibility.",
      "The change trio favors initiative and renewal.",
    ],
    De = "Jia Yi Bing Ding Wu Ji Geng Xin Ren Gui".split(" "),
    Ie = "Zi Chou Yin Mao Chen Si Wu Wei Wu Shen You Xu Hai".split(" "),
    Ze = {
      骨髓赋: "Marrow Rhapsody",
      紫微斗数全书: "Complete Book of Zi Wei",
      紫微斗数全集: "Collected Works of Zi Wei",
    },
    qe = ["禄", "权", "科", "忌"],
    Ge = ["Gain", "Authority", "Recognition", "Friction"],
    Je = [
      "主见|分工|承诺|陪伴|收入|休息|出行|人脉|职责|家务|闲暇|沟通",
      "personal decisions|shared duties|commitments|mentoring|income|rest|travel|contacts|responsibilities|household tasks|leisure|talks with elders",
    ],
    ue = (s) => htmlEscape(String(s)).replace(/"/g, "&quot;"),
    T = (s, L, S = "span", j = "") =>
      "<" + S + ' class="' + j + '" data-en38="' + ue(L) + '">' + ue(s) + "</" + S + ">",
    Ee = () => document.documentElement.lang === "en";
  window.readings38 = (s, L, S, j, ce) => {
    const N = L.palaces,
      f = (t) => N[(t + 12) % 12],
      de = (t) => N.find((a) => a.stars.some((e) => e.name === t)),
      k = (t) => t.stars.filter((a) => U.includes(a.name)),
      H = s.mingIdx,
      he = Be.map((t, a) => f(H - a)),
      q = (t) => (H - t.branch + 12) % 12,
      $ = (t) => Be[q(t)],
      Ke = (t) => f(t.branch + 6),
      pe = Ye(L),
      E = s.daXian,
      ge = (t, a) =>
        t.name === "杀破狼"
          ? [0, 4, 6, 8].includes(q(a)) && k(a).some((e) => ["七杀", "破军", "贪狼"].includes(e.name))
          : t.palaces.some((e) =>
              e === "身宫" ? a.branch === s.shenIdx : e.replace(/宫$/, "") === a.name,
            ),
      me = (t) => E.findIndex((a) => a.startAge <= t && t <= a.endAge),
      ee = (t) => t - s.currentYear + s.age,
      fe = (t) => qe.map((a) => ({ k: a, s: t[a], p: de(t[a]), j: qe.indexOf(a) })),
      I = fe(s.four),
      M = E.map((t, a) => ({ d: t, i: a, b: t.index, map: ce(L, a).transforms, age: t.startAge })),
      we = (t) => {
        const a = getYearPillar(t);
        return {
          year: t,
          age: ee(t),
          pillar: a,
          b: DI_ZHI.indexOf(a.zhi),
          map: ZIWEI_FOUR_TRANSFORM[a.gan],
        };
      },
      Oe = (t) => {
        const a = !!t,
          e = (n, l) => (a ? l : n),
          i = (n) => e(n, Fe[n]),
          h = (n) => e(n.name === "仆役" ? "交友宫" : n.name + "宫", $(n)[0][1]),
          d = (n) => $(n)[0][2 + t],
          b = (n) => e(DI_ZHI[n.branch], Ie[n.branch]),
          J = (n) => e(TIAN_GAN[n.stem], De[n.stem]),
          ye = (n) => h(n) + " · " + J(n) + e("", " ") + b(n),
          be = (n) => e(V[n], le[n]),
          K = (n) => Je[t].split("|")[q(n)],
          W = (n) => {
            const [l, r, m, u, F] = je[n];
            return e(
              "「" + l + "」  《" + m + "》" + u + " · " + F,
              "“" + r + "”  " + Ze[m] + " · " + F,
            );
          },
          v = (n) => n.join(e("、", ", ")),
          Re = (n) =>
            n.brightnessRaw ? e("（" + n.brightnessRaw + "）", " (" + He[n.brightnessRaw] + ")") : "",
          y = (n, l = !1) => v(k(n).map((r) => i(r.name) + (l ? Re(r) : ""))) || e("空宫", "Empty"),
          g = (n) =>
            e(
              n.name,
              ze[n.name] ||
                (n.name.includes("化")
                  ? Fe[n.name.slice(0, 2)] +
                    (n.name.includes("化禄")
                      ? " gain in Life"
                      : n.name.endsWith("命")
                        ? " friction in Life"
                        : " friction in Travel")
                  : "Traditional pattern"),
            ),
          O = (n) => e(n.s + "化" + n.k, i(n.s) + " · " + Ge[n.j]),
          R = (n) => O(n) + " → " + h(n.p),
          P = (n, l) => (l.length ? n + " " + v(l.map(R)) : ""),
          nn = (n) => {
            const l = n.conditions || {},
              r = [g(n)];
            return (
              a &&
                n.source?.includes("全书") &&
                n.source.includes("第") &&
                r.push(
                  "Complete Book · " +
                    (n.source.includes("定贵")
                      ? "Rank"
                      : n.source.includes("定富")
                        ? "Wealth"
                        : "Constraints") +
                    " §" +
                    n.source.match(/第(\d+)/)?.[1],
                ),
              l.required?.length &&
                r.push(
                  e(
                    l.required.join("、"),
                    v(N.filter((m) => ge(n, m)).map((m) => h(m) + " (" + y(m) + ")")),
                  ),
                ),
              l.bonus?.length &&
                r.push(
                  e(
                    "助势 " + l.bonus.join("、"),
                    l.bonus.length + " supporting factor" + (l.bonus.length === 1 ? "" : "s"),
                  ),
                ),
              l.breaking?.length &&
                r.push(
                  e(
                    "制约 " + l.breaking.join("、"),
                    l.breaking.length + " limiting factor" + (l.breaking.length === 1 ? "" : "s"),
                  ),
                ),
              n.description.includes("存疑格") && r.push(e("注文存疑", "Disputed reading")),
              r.join(" · ")
            );
          };
        function an(n) {
          const l = k(n),
            r = Ke(n),
            m = !l.length,
            u = m ? k(r) : l,
            F = [f(n.branch + 4), f(n.branch + 8), r],
            D = $(n),
            Q = (m ? e("空宫 · 借" + h(r) + " ", "Empty · via " + h(r) + " ") : "") + y(m ? r : n, !0),
            w = u.map((o) => i(o.name) + " · " + D[1 + U.indexOf(o.name)][t] + e("。", ".")),
            A = S.filter((o) => ge(o, n)),
            X = S.filter((o) => !A.includes(o) && F.some((c) => ge(o, c))),
            Y = I.filter((o) => o.p === n),
            ve = I.filter((o) => F.includes(o.p)),
            ke =
              Y.map((o) => O(o) + " · " + _.hua[q(n)][o.j * 2 + t] + e("。", ".")).join(" ") ||
              e("本宫无生年四化。", "No natal transformation here."),
            oe = P(e("三方四正会照", "From related palaces"), ve),
            ie = F.map((o, c) => (c === 2 ? e("对宫 ", "Opposite ") : "") + h(o) + " · " + y(o)).join(
              "  /  ",
            ),
            se = A.length
              ? A.map(nn).join(`
`)
              : e("本宫未单独成格。", "No direct pattern here."),
            z = X.length ? e("会照参考 ", "Related patterns · ") + v(X.map(g)) : "",
            x = [];
          if (
            (n.branch === H &&
              pe.keywords.length &&
              x.push(
                e(pe.nature + " · " + [...new Set(pe.keywords)].join("、"), "Life focus · " + y(n)),
              ),
            n.branch === s.shenIdx &&
              x.push(e("身宫同在此处，" + V[1] + "。", "Body is here. " + le[1])),
            n.name === "夫妻")
          ) {
            (x.push(
              e("合参福德宫 · ", "Read with Inner Life · ") +
                y(he[10]) +
                e(
                  "。相处看双方分工，也看彼此如何放松。",
                  ". Compare how you share duties and how you rest.",
                ),
            ),
              x.push(
                ...u.map(
                  (c) =>
                    i(c.name) +
                    e(
                      "所象征的伴侣气质是" + Se[c.name] + "。",
                      " suggests a partner who is " + Ne[c.name] + ".",
                    ),
                ),
              ));
            const o = n.stars.filter((c) => re.includes(c.name));
            o.length &&
              x.push(
                v(o.map((c) => i(c.name))) +
                  " · " +
                  v([
                    ...new Set(
                      o.map((c) =>
                        re.indexOf(c.name) < 4
                          ? e("留心交往机会与界限", "Notice invitations and boundaries")
                          : e("给独处和沟通各留时间", "Make time for both solitude and conversation"),
                      ),
                    ),
                  ]),
              );
          }
          if (u.length === 2) {
            const o = u.find((Le) => ["庙", "旺"].includes(Le.brightnessRaw)),
              c = u.find((Le) => Le.brightnessRaw === "陷");
            o &&
              c &&
              x.push(
                e(
                  "两星强弱有别，先看" + o.name + "能发挥之处，再用" + c.name + "提醒自己留意盲点。",
                  "The two differ in strength. Start with " +
                    i(o.name) +
                    " and use " +
                    i(c.name) +
                    " to check for blind spots.",
                ),
              );
          }
          n.name === "疾厄" &&
            x.push(e("只谈日常节奏，不作健康判断。", "A reflection on daily routines only."));
          let Ae = m ? "空" : je[n.name] ? n.name : u[0]?.name || "空";
          const Te = [W(Ae), ...(u.length && Ae !== u[0].name ? [W(u[0].name)] : [])].join(`
`),
            Ce =
              n.name === "命"
                ? 0
                : n.name === "官禄" && Y.some((o) => o.j === 1)
                  ? 10
                  : A.some((o) => o.name === "杀破狼")
                    ? 11
                    : Y.length
                      ? 5 + Y[0].j
                      : u.some((o) => ["紫微", "天府"].includes(o.name))
                        ? 4
                        : 2;
          return {
            title: ye(n),
            sub: d(n),
            stars: Q,
            lines: w.join(`
`),
            context: ie,
            trans: [ke, oe].filter(Boolean).join(`
`),
            pattern: [se, z].filter(Boolean).join(`
`),
            extra: x.join(`
`),
            quote: Te,
            tip: be(Ce),
            brief: v(A.map(g)),
            short: y(m ? r : n),
            action: w[0],
          };
        }
        const Pe = he.map(an);
        function tn(n) {
          const { b: l, age: r, d: m, year: u, map: F } = n,
            D = f(l),
            Q = Pe[q(D)],
            w = fe(F),
            A = me(r),
            X = u && A >= 0 ? fe(M[A].map) : I,
            Y = u ? e("流年", "Year") : e("大限", "Decade"),
            ve = u
              ? u +
                e(
                  "年 · " + n.pillar.gan + n.pillar.zhi + " · 虚岁" + r,
                  " · " + De[TIAN_GAN.indexOf(n.pillar.gan)] + " " + b(D) + " · nominal age " + r,
                )
              : e("虚岁", "Ages ") + m.startAge + "–" + m.endAge + e(" · " + J(D) + "干", " · " + J(D)),
            ke =
              u && A < 0
                ? e(
                    "本年不在十二大限范围内，参看生年四化。",
                    "Outside the twelve decades. Compared with natal influences.",
                  )
                : u
                  ? e("所在大限 " + h(f(M[A].b)), "Decade · " + h(f(M[A].b)))
                  : "",
            oe = w.filter((o) => o.p === D),
            ie = w.filter((o) => X.some((c) => c.p === o.p && c.k === o.k)),
            se = w.filter((o) => X.some((c) => c.p === o.p && (c.j === 3) != (o.j === 3))),
            z = u && A >= 0 ? e("大限", "decade") : e("生年", "natal"),
            x = [
              ke,
              oe.length ? e("入本宫 ", "Here · ") + v(oe.map(O)) : "",
              ie.length ? e("与" + z + "同宫同化 ", "Repeated " + z + " themes · ") + v(ie.map(R)) : "",
              se.length
                ? e(
                    "与" + z + "吉忌交叠，先核实条件 · ",
                    "Mixed with " + z + " influences. Check assumptions · ",
                  ) + v(se.map((o) => h(o.p)))
                : "",
            ].filter(Boolean).join(`
`),
            Te = j
              .filter((o) =>
                u
                  ? o.unit === "流年" && (r === o.startAge || r === o.endAge)
                  : o.unit === "大限" && r === o.startAge,
              )
              .map(
                (o) =>
                  g(o) +
                  " · " +
                  o.startAge +
                  "–" +
                  o.endAge +
                  e("岁 · 《定杂局》第" + o.no + "条「" + o.note + "」", " · Mixed Patterns §" + o.no) +
                  (o.status === "disputed" ? e("（存疑）", " (disputed)") : ""),
              ).join(`
`),
            Ce =
              _.time[q(D)][t + (u ? 2 : 0)] +
              (a ? " " : "") +
              e(
                "禄在" +
                  h(w[0].p) +
                  "，可从" +
                  K(w[0].p) +
                  "上找助力。忌在" +
                  h(w[3].p) +
                  "，涉及" +
                  K(w[3].p) +
                  "时多留余地。",
                "Look for support in " +
                  K(w[0].p) +
                  " (" +
                  h(w[0].p) +
                  "). Allow extra room for " +
                  K(w[3].p) +
                  " (" +
                  h(w[3].p) +
                  ").",
              );
          return {
            head: ve,
            title: Y + " · " + Q.title,
            stars: Q.stars,
            lines: Q.lines,
            advice: Ce,
            trans: w.map((o) => R(o) + " · " + _.hua[q(o.p)][o.j * 2 + t]).join(`
`),
            overlay: x,
            pattern: Te || e("此段未见定杂局命中。", "No mixed pattern in this interval."),
            quote: W(u ? "流年" : "大限"),
          };
        }
        return {
          cards: Pe,
          period: tn,
          pattern: g,
          route: R,
          note: be,
          sign: y,
          label: ye,
          field: P,
          star: i,
        };
      },
      Z = [0, 1].map(Oe),
      p = (t, a, e = "span", i = "") => T(t[0][a], t[1][a], e, i),
      ne = (t, a) => T(t, a, "h4"),
      Qe = he
        .map((t, a) => {
          const e = Z.map((i) => i.cards[a]);
          return (
            '<details class="zw38-card" data-b="' +
            t.branch +
            '" ' +
            (a ? "" : "open") +
            "><summary><i>" +
            String(a + 1).padStart(2, "0") +
            "</i><div>" +
            p(e, "title", "b") +
            p(e, "sub", "small") +
            p(e, "stars", "div", "zw38-stars") +
            '</div></summary><div class="zw38-copy">' +
            p(e, "lines", "p", "zw38-main") +
            (e[0].extra ? p(e, "extra", "p") : "") +
            p(e, "context", "div", "zw38-related") +
            ne("生年四化", "Natal transformations") +
            p(e, "trans", "p", "zw38-trans") +
            ne("格局依据", "Pattern evidence") +
            p(e, "pattern", "p", "zw38-pattern") +
            ne("天纪选读", "Tian Ji notes") +
            p(e, "tip", "p") +
            p(e, "quote", "blockquote") +
            "</div></details>"
          );
        })
        .join(""),
      G = s.currentYear,
      Me = s.lunar.lunarYear;
    let B = G,
      C = me(s.age);
    function Xe(t) {
      return Z.map((a) => a.period(t));
    }
    function ae(t) {
      if (!t)
        return T(
          s.age < E[0].startAge ? "尚未入首限，可选择首限预览。" : "已过末限，可选择大限回看。",
          "Outside the cycle. Choose a decade to explore it.",
          "p",
        );
      const a = Xe(t);
      return (
        p(a, "head", "small") +
        p(a, "title", "b") +
        p(a, "stars", "div", "zw38-stars") +
        p(a, "lines", "p", "zw38-main") +
        p(a, "advice", "p") +
        p(a, "trans", "div", "zw38-routes") +
        (a[0].overlay ? p(a, "overlay", "p") : "") +
        ne("定杂局", "Mixed patterns") +
        p(a, "pattern", "p") +
        p(a, "quote", "blockquote")
      );
    }
    const te = (t, a, e, i) =>
      '<option value="' +
      t +
      '" data-en38="' +
      ue(e) +
      '"' +
      (i ? " selected" : "") +
      ">" +
      a +
      "</option>";
    function _e() {
      const t = new Set(Array.from({ length: 10 }, (a, e) => G + e));
      for (const a of E) for (let e = a.startAge; e <= a.endAge; e++) t.add(Me + e - 1);
      return (
        "<label>" +
        T("大限", "Decade") +
        '<select id="zw38-d">' +
        (C < 0 ? te(-1, "限外 · 当前", "Now · outside range", !0) : "") +
        E.map((a, e) =>
          te(
            e,
            a.startAge + "–" + a.endAge + "岁 · " + Z[0].label(f(a.index)).split(" · ")[0],
            a.startAge + "–" + a.endAge + " · " + $(f(a.index))[0][1],
            e === C,
          ),
        ).join("") +
        "</select></label><label>" +
        T("流年", "Year") +
        '<select id="zw38-y">' +
        Array.from(t)
          .sort((a, e) => a - e)
          .map((a) =>
            te(
              a,
              a + "年 · " + (a === G ? "本年" : ee(a) + "岁"),
              a + " · " + (a === G ? "Now" : "age " + ee(a)),
              a === B,
            ),
          )
          .join("") +
        "</select></label>"
      );
    }
    const Ve =
      '<section id="zw38">' +
      T("十二宫断语", "Twelve palaces", "h3") +
      T(
        "点开宫位，合看三方四正。古籍摘句据开源辑录本，天纪选读为课程要点整理。",
        "Open a palace to compare its trines and opposite. Excerpts follow the source collection. Tian Ji notes summarize lessons.",
        "p",
        "zw38-note",
      ) +
      '<div class="zw38-cards">' +
      Qe +
      "</div>" +
      T("大限与流年", "Decades and years", "h3") +
      T(
        V[9] + "。切换大限可查看该限首年，选择年份会同步大限。",
        "Compare both layers. A decade opens at its first year. Picking a year selects its decade.",
        "p",
        "zw38-note",
      ) +
      '<div class="zw38-pick">' +
      _e() +
      '</div><div class="zw38-time" aria-live="polite"><article>' +
      ae(M[C]) +
      "</article><article>" +
      ae(we(B)) +
      '</article></div><details class="zw38-school"><summary>' +
      T("《天纪》读盘要点", "Tian Ji reading guide") +
      "</summary>" +
      V.map((t, a) => T(t, le[a], "p")).join("") +
      "</details></section>";
    function Ue(t, a) {
      const e = t.querySelector("#zw38-d"),
        i = t.querySelector("#zw38-y");
      function h() {
        a.cancelReading();
        const d = a.querySelector("textarea");
        ((d.hidden = !0), (d.value = ""), (e.value = C), (i.value = B));
        const b = t.querySelectorAll(".zw38-time article");
        ((b[0].innerHTML = ae(M[C])), (b[1].innerHTML = ae(we(B))));
      }
      ((e.onchange = () => {
        ((C = +e.value), (B = C < 0 ? G : Me + E[C].startAge - 1), h());
      }),
        (i.onchange = () => {
          ((B = +i.value),
            (C = me(ee(B))),
            C < 0 &&
              !e.querySelector('[value="-1"]') &&
              e.insertAdjacentHTML("afterbegin", te(-1, "限外", "Outside range", !1)),
            h());
        }));
    }
    const We = (t) => [M[C], we(B)].filter(Boolean).map(t.period);
    function $e(t) {
      const a = Ee(),
        e = Z[+a],
        i = (d, b) => (a ? b : d),
        h = e.cards.map((d) =>
          [d.title, d.stars, d.lines, d.extra, d.context, d.trans, d.pattern, d.tip, d.quote].filter(
            Boolean,
          ).join(`
`),
        );
      return [
        a
          ? `Zi Wei Dou Shu · Chart data
Life and Body · ` +
            e.label(f(H)) +
            " / " +
            e.label(f(s.shenIdx)) +
            `
` +
            e.field("Natal transformations", I) +
            `
Key themes · ` +
            S.map(e.pattern).join(", ")
          : t.split("【解读请求】")[0],
        i("【十二宫断语 · 生年四化与格局】", "Twelve palaces · natal transformations and patterns"),
        ...h,
        i("【所选大限与流年断语】", "Selected decade and year"),
        ...We(e).map((d) =>
          Object.values(d).join(`
`),
        ),
        i(
          `【解读请求】
请分清生年、所选大限四化和流年四化，结合三方四正，按十二宫逐一说明断语与依据。古籍仅作辑录本引文，区分借星和实坐，不据此诊断或断定事件。`,
          "Explain the twelve palaces and selected periods in English. Distinguish borrowed stars and natal, decade and annual influences. Treat excerpts as collected readings only. Avoid diagnoses and certain predictions.",
        ),
      ].join(`

`);
    }
    function en(t) {
      const a = Ee(),
        e = Z[+a],
        i = (d, b) => (a ? b : d),
        h = We(e);
      return {
        date: i("流年选读 · " + B + "年", "Selected year · " + B),
        en: a,
        title: i("紫微斗数", "Zi Wei Dou Shu"),
        paint({
          body: d,
          caption: b,
          main: J,
          grid: ye,
          label: be,
          script: K,
          red: W,
          muted: v,
          rule: Re,
        }) {
          function y(g, O, R = 17) {
            const P = document.createElement("div");
            ((P.textContent = g),
              (P.style.cssText = "text-align:left;line-height:1.55;font-size:" + R + "px;color:" + O),
              d.append(P));
          }
          (b(i("命宫主星", "Life Palace")),
            J(e.cards[0].stars, 27),
            b(
              i("命宫 · ", "Life · ") +
                e.label(f(H)).split(" · ")[1] +
                i("　身宫 · ", "   Body · ") +
                e.label(f(s.shenIdx)).split(" · ")[1] +
                "   " +
                i(
                  s.wuxingJu,
                  { 金: "Metal", 水: "Water", 木: "Wood", 火: "Fire", 土: "Earth" }[s.juElement] +
                    " " +
                    s.juNum,
                ),
            ),
            y(e.field(i("生年四化", "Natal"), I), W),
            y(
              i("格局 · ", "Patterns · ") + (S.map(e.pattern).join(" / ") || i("未成格", "No match")),
              v,
            ),
            b(i("十二宫断语", "Twelve palaces")),
            e.cards.forEach((g) =>
              y(
                g.title +
                  "  " +
                  g.lines.replaceAll(
                    `
`,
                    " ",
                  ) +
                  (g.stars.includes("借") || g.stars.includes("via")
                    ? i("（借对宫）", " (opposite)")
                    : ""),
                "inherit",
              ),
            ),
            y(e.cards[0].quote, v, 16));
          for (const g of h)
            (y(g.head + "  " + g.title, W, 20),
              y(
                g.advice +
                  " " +
                  g.trans.replaceAll(
                    `
`,
                    " / ",
                  ) +
                  " " +
                  g.pattern,
                "inherit",
              ));
        },
      };
    }
    s.deep38 = { html: Ve, bind: Ue, prompt: $e, poster: en };
  };
})();
