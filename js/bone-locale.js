/*
https://github.com/chxb/chenggu/tree/0f86a690499bfe828aa534fea17f241c85f038f1
MIT License

Copyright (c) 2024 chxb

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

https://github.com/Ficere/tianji/tree/0b3e64f6008c2a20b3d1b6deb2d3c4344f848dd9
MIT License

Copyright (c) 2026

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
const Chenggu = (() => {
  "use strict";
  // Units are qian (10 qian = 1 liang). Sources and licenses in NOTICE.
  const YEAR = Object.freeze([
    12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 7, 9, 12, 10, 7,
    15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 6,
  ]);
  const MONTH = Object.freeze([6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5]);
  const DAY = Object.freeze([
    5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16,
    6,
  ]);
  const HOUR = Object.freeze([16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6]);
  const verses = Object.freeze({
    male: Object.freeze({
      21: Object.freeze([
        "短命非业谓大空，平生灾难事重重；凶祸频临陷逆境，终世困苦事不成。",
        "“大空”写接连受挫时的无力感。开篇用词很重，不能据此判断人的寿命。",
        "The opening expresses helplessness after repeated setbacks. Its harsh language cannot predict lifespan.",
      ]),
      22: Object.freeze([
        "身寒骨冷苦伶仃，此命推来生乞人。碌碌巴巴无度日，终年打拱过平年。",
        "诗里的人四处作揖求助，忙了一年只够糊口。写的是贫寒中求人相助的难处。",
        "A year of bowing and asking for help barely pays for food. The verse dwells on the cost of dependence.",
      ]),
      23: Object.freeze([
        "此命推来骨自轻，求谋作事事难成。妻儿兄弟应难许，别作散人处他乡。",
        "谋事屡受阻，家人也难搭手。“他乡”给故事留了一条出路，换个环境重新开始。",
        "With plans stalled and little help at home, the speaker imagines starting over elsewhere.",
      ]),
      24: Object.freeze([
        "此命推来福禄无，门庭困苦总难营。六亲骨肉皆无靠，流到他乡作老翁。",
        "从难以撑起家门写到异乡老去，贯穿全诗的是离乡谋生的孤独。",
        "The struggle to support a household leads to a lonely life far from home.",
      ]),
      25: Object.freeze([
        "此命推来祖业微，门庭营度似稀奇。六亲骨肉如冰炭，一生勤劳自把持。",
        "家底薄，亲属间也有隔阂。“自把持”说的是把日子握在自己手里。",
        "A small inheritance and distant relatives put the work of building a household in one's own hands.",
      ]),
      26: Object.freeze([
        "平生衣禄苦中求，独自经营事不休。离祖出门宜早计，晚来衣禄自无忧。",
        "前半首写独自谋生的忙碌，后半首把离乡闯荡与晚年的安稳连在一起。",
        "An exhausting start on one's own gives way to the hope of security after leaving home.",
      ]),
      27: Object.freeze([
        "一生作事少商量，难靠祖宗作主张。独马单枪空做去，早来晚岁部无长。",
        "“单枪独马”点出无人商量的处境。一个人埋头忙，容易缺少长久的打算。",
        "The lone rider has nobody to consult. Working alone leaves little room to plan ahead.",
      ]),
      28: Object.freeze([
        "一生作事似飘蓬，祖宗产业在梦中。若不过房并改姓，也当移徙两三通。",
        "“飘蓬”是随风滚动的蓬草。过房、改姓和搬迁都是旧时家庭变动的写照。",
        "Tumbleweed evokes an unsettled home. Adoption into another family and repeated moves illustrate that instability.",
      ]),
      29: Object.freeze([
        "初年运限未曾享，纵有功名在后底。须过四旬绕可上，移居改姓始为良。",
        "功名来得迟，诗把四十岁写成转折点。迁居改姓寄托了另找出路的愿望。",
        "Recognition comes late in this story. Forty marks a turning point, and moving represents a fresh start.",
      ]),
      30: Object.freeze([
        "劳劳碌碌苦中求，东走西奔何日休。若使终身勤与俭，老来稍可免忧愁。",
        "开头问奔忙何时能停，结尾给出朴素的回答，靠勤俭给晚年留些余地。",
        "The opening asks when the running around will end. Thrift offers some breathing room later in life.",
      ]),
      31: Object.freeze([
        "忙忙碌碌苦中求，何日云开见日头。难得祖基家可立，中年衣食渐无忧。",
        "“云开”把转机写成久阴见晴。少有祖产可依，生活靠自己逐步安定下来。",
        "Sunlight breaking through cloud evokes the gradual relief of establishing a home with little inherited wealth.",
      ]),
      32: Object.freeze([
        "初年运蹇事难谋，渐有财源如水流。到得中年衣食旺，那时名利一齐来。",
        "财源被比作渐渐汇起的流水，重点是从早年的举步维艰走向中年的宽裕。",
        "Income gathers like flowing water, turning a difficult start into greater comfort in middle age.",
      ]),
      33: Object.freeze([
        "早年做事事难成，百计徒劳枉费心。半世自如流水去，后来运到得黄金。",
        "“流水”写时光溜走，“黄金”写后来才见的收获。前后的反差道出了等待之久。",
        "Water marks the passing years and gold the delayed reward. The contrast conveys a long wait.",
      ]),
      34: Object.freeze([
        "此命福气果如何，僧道门中衣禄多。离祖出家方得妙，终朝拜佛念彌陀。",
        "诗借寺院生活写离开家业、清心度日的选择，描绘了古人想象的另一种安身之处。",
        "Monastic life offers an older ideal of finding a place in the world outside the family trade.",
      ]),
      35: Object.freeze([
        "平生福量不周全，祖业根基觉少传。营业生涯宜守旧，时来衣食胜从前。",
        "家中能传下来的不多，诗中人守住熟悉的营生，等到时机好转才渐渐宽裕。",
        "With little to inherit, the speaker holds on to a familiar trade until circumstances improve.",
      ]),
      36: Object.freeze([
        "不须劳碌过平生，独自成家福不轻。早有福星常照命，任君行去百般成。",
        "“独自成家”与“福星”并写，既赞赏独立立业，也庆幸一路遇到好机会。",
        "Building a household independently goes hand in hand with the good fortune of timely opportunities.",
      ]),
      37: Object.freeze([
        "此命般般事不成，弟兄少力自孤成。虽然祖业须微有，来得明时去得明。",
        "弟兄帮不上多少忙，薄薄的家底也来去得快。诗里最难的是把已有的积累留住。",
        "Small family assets come and go quickly. Holding on to gains proves harder than acquiring them.",
      ]),
      38: Object.freeze([
        "一生骨肉最清高，早入黄门姓名标。待看年将三十六，蓝袍脱去换红袍。",
        "蓝袍换红袍借官服颜色写晋升。三十六岁是诗中的叙事节点，无法据此推定升职年份。",
        "A change from blue robes to red signifies promotion. Age thirty-six belongs to the story and sets no timetable.",
      ]),
      39: Object.freeze([
        "此命终身运不穷，劳劳作事尽皆空。苦心竭力成家计，到得那时在梦中。",
        "费心经营的家计转眼如梦，写出了付出很多却留不住成果的失落。",
        "A hard-won household vanishes like a dream, expressing the disappointment of seeing effort slip away.",
      ]),
      40: Object.freeze([
        "生平衣禄是绵长，件件心中自主张。前面风霜多受过，后来必定享安康。",
        "“自主张”点出自己拿主意的性格。前面的风霜衬出后来安稳生活的可贵。",
        "Independent decisions carry the speaker through hard years and make later peace especially precious.",
      ]),
      41: Object.freeze([
        "此命推来事不同，为人能干略凡庸。中年还有逍遥福，不比前年运未通。",
        "诗把能干与平凡放在一起，写一个起初并不起眼的人，到中年才有从容的余地。",
        "An able but unassuming person finally finds time to breathe in middle age.",
      ]),
      42: Object.freeze([
        "得宽怀处且宽怀，何用双眉皱不开。若使中年命运济，那时名利一齐来。",
        "开篇先劝人舒展眉头，再写名利。眼下能宽心的事，可以先放下。",
        "The verse asks the reader to relax a furrowed brow before considering future success.",
      ]),
      43: Object.freeze([
        "为人心性最聪明，作事轩昂近贵人。衣禄一生天数定，不须劳碌是丰享。",
        "这里的“贵人”指愿意提携的人。诗把处事机敏、举止大方与得到赏识联系起来。",
        "Quick thinking and a confident manner attract the attention of someone able to offer support.",
      ]),
      44: Object.freeze([
        "来事由天莫苦求，须知福禄胜前途。当年财帛难如意，晚景欣然便不忧。",
        "诗以“莫苦求”劝解眼前的拮据，把希望放在日后少些牵挂、心境舒展上。",
        "The speaker counsels patience through a lean period and looks forward to fewer worries.",
      ]),
      45: Object.freeze([
        "名利推来竟若何，前途辛苦后奔波。命中难养男与女，骨肉扶持也不多。",
        "名利与养家两头奔忙，亲人能分担的又少。“难养”写照料之苦，不能推断生育结果。",
        "Public ambitions compete with care at home. The lines describe the burden of care and say nothing reliable about fertility.",
      ]),
      46: Object.freeze([
        "东西南北尽皆空，出姓移名更觉隆。衣禄无亏天数定，中年晚景一般同。",
        "四处碰壁后，诗中人离开原有的家族环境另谋生计，日子渐渐稳定。",
        "After dead ends in every direction, the speaker finds a steadier livelihood beyond the family circle.",
      ]),
      47: Object.freeze([
        "此命推来旺末年，妻荣子贵自怡然。平生原有滔滔福，可有财源如水源。",
        "结尾以不断涌出的泉水比喻家用充足。诗人眼中的晚福还包括一家人各有所成。",
        "A spring that keeps flowing stands for abundance, shared with a family whose members thrive.",
      ]),
      48: Object.freeze([
        "幼年运道未曾享，若是蹉跎再不兴。兄弟六亲皆无靠，一身事业晚年成。",
        "早年亲属助力有限，事业到晚年才见起色。“蹉跎”提醒人留意白白耗去的时间。",
        "A career takes shape late with little family support. The warning concerns opportunities lost through delay.",
      ]),
      49: Object.freeze([
        "此命推来福不轻，自成自立耀门庭。从来富贵人亲近，使婢差奴过一生。",
        "“自成自立”是全诗的起点。后两句用旧时大户人家的排场描绘社会地位的变化。",
        "Self-reliance changes the family's standing, pictured through the trappings of a wealthy household.",
      ]),
      50: Object.freeze([
        "为名为利终日劳，中年福禄也多遭。老来是有财星照，不比前番日下高。",
        "为名利忙了大半生，到老来才有余裕。“财星”寄托的是辛苦终于有所回报的心愿。",
        "After years spent pursuing recognition, the star of wealth symbolizes a long-awaited return on effort.",
      ]),
      51: Object.freeze([
        "一世荣华事事通，不须劳碌自享丰。弟兄叔侄皆如意，家业成时福禄宏。",
        "诗把兄弟叔侄一一写进来，家业兴旺的画面里也包含亲族间的和睦。",
        "The list of relatives shows that a flourishing household includes harmony across generations.",
      ]),
      52: Object.freeze([
        "一世享通事事能，不须劳思自然能。家族欣然心皆好，家业丰享自称心。",
        "前两句写办事顺手，后两句转到全家称心。个人的从容和家里的安定彼此呼应。",
        "Ease in daily tasks is reflected in a contented family and a stable home.",
      ]),
      53: Object.freeze([
        "此格推来气像真，兴家发达在其中。一生福禄安排家，欲是人间一富翁。",
        "“兴家”是这首的中心。古人以家业从小到大，描绘亲手积累财富的满足。",
        "The pleasure of building up a household over time is central to this portrait of prosperity.",
      ]),
      54: Object.freeze([
        "此命推来厚且清，诗画满腹看功成。丰衣足食自然稳，正是人间有福人。",
        "“诗画满腹”写学养，丰衣足食写生活。诗里看重的是才情有施展之地，日常也有保障。",
        "Learning and artistic ability find an outlet alongside the comfort of a secure livelihood.",
      ]),
      55: Object.freeze([
        "走马扬鞭争名利，少年做事费筹谋。一朝福禄源源至，富贵荣华耀六亲。",
        "扬鞭赶路写少年求取功名的急切，后半首描绘努力得到认可、亲人也引以为荣。",
        "A young rider urges the horse onward. Later recognition brings pride to the wider family.",
      ]),
      56: Object.freeze([
        "此格推来礼义通，一生福禄用无穷。甜酸苦辣皆尝过，财源滚滚稳且丰。",
        "酸甜苦辣是阅历的比喻。尝过世事之后仍懂得礼义，才是诗中安稳生活的底色。",
        "The many tastes of life stand for experience. Courtesy and integrity endure through changing circumstances.",
      ]),
      57: Object.freeze([
        "福禄丰盈万事全，一生荣耀显双亲。名扬威振人钦敬，处世逍遥似遇春。",
        "荣耀双亲、受人敬重之后，诗人落笔在“春”字上，把自在的心情写成了春日风光。",
        "After honoring family and earning respect, the speaker captures contentment in an image of spring.",
      ]),
      58: Object.freeze([
        "平生福禄自然来，名利双全福禄偕。雁塔题名为贵客，紫袍玉带走金阶。",
        "“雁塔题名”用进士留名的典故写科举成功，紫袍玉带则描绘随后入仕的荣耀。",
        "An inscription at the Wild Goose Pagoda recalls exam success. Purple robes and a jade belt signify office.",
      ]),
      59: Object.freeze([
        "细推此格妙且清，必定财高礼义通。甲第之中应有分，扬鞭走马显威荣。",
        "“甲第”指科举名列前茅。诗把才学、礼义和骑马报捷的意气串成一幅得志图。",
        "Learning and good conduct culminate in a high exam ranking and a triumphant ride.",
      ]),
      60: Object.freeze([
        "一朝金榜快题名，显祖荣宗立大功。衣食定然原裕足，田园财帛更丰盛。",
        "金榜题名让家族增光，田园丰足让生活有靠。诗写出了旧时读书人的两重愿望。",
        "Success in the examinations honors the family, while productive fields provide lasting security.",
      ]),
      61: Object.freeze([
        "不作朝中金榜客，定为世上一财翁。聪明天赋经书熟，名显高科自是荣。",
        "诗给才智安排了两条出路，一条是读书入仕，一条是经营家业，各有成就。",
        "The verse imagines two ways to use one's talents, through scholarship or by building a thriving business.",
      ]),
      62: Object.freeze([
        "此命推来福不穷，读书必定显亲宗。紫衣金带为卿相，富贵荣华皆可同。",
        "紫衣金带是高官的装束。诗中人靠读书取得功名，也让亲族感到光彩。",
        "Purple robes and a gold belt represent high office won through study and shared as family pride.",
      ]),
      63: Object.freeze([
        "命主为官福禄长，得来富贵定非常。名题雁塔传金榜，定中高科天下扬。",
        "雁塔与金榜都指向科举。两次写到留名，突出的是学有所成后被众人看见。",
        "The pagoda and the honor roll both record names, emphasizing public recognition after long study.",
      ]),
      64: Object.freeze([
        "此格威权不可挡，紫袍金带坐高望。荣华富贵虽能及，积玉堆金满储仓。",
        "官服、座次与满仓财物层层铺开，表现古人对权力、声望和物质富足的想象。",
        "Robes, a prominent seat and full storehouses convey an older vision of influence and material comfort.",
      ]),
      65: Object.freeze([
        "细推此命福不轻，安国安邦极品人。文纷雕梁徽富贵，威声照耀四方闻。",
        "从安邦写到声名远播，诗人以治理一方、为众人做事来衡量成就。",
        "Service to the community and skill in government give the figure in this verse a lasting reputation.",
      ]),
      66: Object.freeze([
        "此格人间一福人，堆金积玉满堂春。从来富贵由天定，正勿垂绅谒圣君。",
        "金玉满堂写家境，入朝朝见写身份。诗把在家富足与在外受重视并列为福。",
        "Treasure at home and an audience at court pair private comfort with public esteem.",
      ]),
      67: Object.freeze([
        "此命生来福自宏，田园家业最高隆。平生衣禄丰盈足，一世荣华万事通。",
        "“田园家业”点明衣食的来源。在这幅农家图景里，土地有收成，一家人就有底气。",
        "Productive fields anchor this rural picture of a family confident it can meet its needs.",
      ]),
      68: Object.freeze([
        "富贵由大莫苦求，万金家计不须谋。十年不比前番事，祖业根基水上舟。",
        "前两句写家底丰厚，末句却把祖业比作水上小舟，提醒读者家境也会随时势起伏。",
        "A wealthy inheritance is likened to a boat on water. Even a comfortable household can face changing tides.",
      ]),
      69: Object.freeze([
        "君是人间前禄星，一生富贵众人钦。纵然福禄由天定，安享荣华过一生。",
        "诗把人比作掌管俸禄的星宿，借众人的钦羡来形容生活优裕、心境安闲。",
        "A star associated with official income embodies a life of leisure admired by others.",
      ]),
      70: Object.freeze([
        "此命推来福不轻，不须愁虑苦劳心。一生天定衣与禄，富贵荣华主一生。",
        "两次写到衣禄和富贵，反复强调的是不必为日常生计苦恼的自在。",
        "Repeated images of abundance express the freedom of living without constant worry over basic needs.",
      ]),
      71: Object.freeze([
        "此命生来大不同，公侯卿相在其中。一生自有逍遥福，富贵荣华极品隆。",
        "“公侯卿相”借最高的官爵形容显达。诗把地位与闲适并写，寄托两者兼得的愿望。",
        "The highest ranks of office symbolize distinction, paired here with the rare luxury of leisure.",
      ]),
      72: Object.freeze([
        "此命推来天下隆，必定人间一主公。富贵荣华数不尽，定为乾坤一蛟龙。",
        "“蛟龙”是帝王气象的比喻。这首见于男命表，但四项权重相加达不到这一档。",
        "A dragon evokes a ruler. The men's collection includes this verse beyond the maximum possible sum.",
      ]),
    }),
    female: Object.freeze({
      21: Object.freeze([
        "生身此命运不通，乌云盖月黑朦胧。莫向故园载花木，可来幽地种青松。",
        "乌云遮月写眼前的迷茫，移种青松则暗示换一处适合扎根的地方，或许能打开局面。",
        "Clouds hide the moon. Planting a pine elsewhere suggests looking for a setting where growth is possible.",
      ]),
      22: Object.freeze([
        "女命孤冷独凄身，此身推来路乞人。操心烦恼难度日，一生痛苦度光阴。",
        "孤身度日还要为衣食操心，诗写出缺少照应时的辛酸。这样的困境尤其需要实际的支持。",
        "The speaker struggles alone with basic needs. The hardship highlights the value of practical support.",
      ]),
      23: Object.freeze([
        "女命生来轻薄人，营谋事作难称心。六亲骨肉亦无靠，奔走劳碌困苦门。",
        "想做的事屡屡不如愿，身边又少有人搭手。诗中奔走的身影表现了独力谋生的疲惫。",
        "Plans repeatedly go awry. The constant travel conveys the exhaustion of making a living alone.",
      ]),
      24: Object.freeze([
        "女命推来福禄无，治家艰难辛苦多。丈夫儿女不亲爱，奔走他乡作游姑。",
        "家务艰辛又得不到体谅，远走他乡成了诗中人寻找安身之处的办法。",
        "Unappreciated work at home prompts the speaker to seek a place of her own farther away.",
      ]),
      25: Object.freeze([
        "此命一身八字低，家庭艰辛多苦妻。娘家亲友冷如炭，一生勤劳多忧眉。",
        "娘家冷淡、家事繁重，两重压力都落在一个人肩上。结句写的是长期操劳的愁容。",
        "A heavy workload and little help from relatives leave lasting worry on the speaker's face.",
      ]),
      26: Object.freeze([
        "平生依禄但苦求，两次配夫带忧愁。咸酸苦辣他偿过，晚年衣食本无忧。",
        "诗把谋生、感情中的波折比作尝遍各种滋味，结尾才转向衣食安稳的晚景。",
        "Different tastes stand for upheavals in work and relationships before a more settled old age.",
      ]),
      27: Object.freeze([
        "此格做事单独强，难告夫君作主张。心问口来口问心，晚景衣禄宜自生。",
        "“心问口来口问心”写反复掂量的过程。重要的事由自己拿主意，晚年生计也早作安排。",
        "The inner dialogue captures careful deliberation about independent decisions and provision for later life.",
      ]),
      28: Object.freeze([
        "女命生来八字轻，为善作事也无因。你把别人当亲生，别人对你假殷情。",
        "“当亲生”与“假殷情”形成反差，写的是一片真心未得到同样回应的委屈。",
        "Treating someone as family and receiving only polite gestures in return leaves the speaker hurt.",
      ]),
      29: Object.freeze([
        "花支艳来硬性身，自奔自力不求人。若问求财方可止，在苦有甜度光阴。",
        "鲜艳花朵衬出刚强性情。诗中人靠自己谋生，吃过苦也尝到了甜头。",
        "A vivid blossom complements a strong will. Earning a living independently brings both hardship and satisfaction.",
      ]),
      30: Object.freeze([
        "女命推来比郎强，婚姻大事碍无障。中年走过坎坷地，末年渐经行前强。",
        "开篇夸人能干，中段写生活的坎坷，末句才见好转。整首赞赏的是遇事能撑得住。",
        "A capable woman weathers a difficult middle period. The closing lines celebrate her resilience.",
      ]),
      31: Object.freeze([
        "早年行运在忙头，劳碌奔波苦勤求。费力劳心把家立，后来晚景名忧愁。",
        "前半首尽写奔忙，后半首才点出忙的是立家。家业成形以后，心里的挂念仍在。",
        "Early bustle turns out to be the work of establishing a home. Some concerns remain even after it is built.",
      ]),
      32: Object.freeze([
        "时逢运来带吉神，从有凶星转灰尘。真变假来假成真，结拜弟妹当亲生。",
        "吉凶、真假在诗中相互转换。结尾写结拜手足般的情谊，点出患难中可贵的信任。",
        "Appearances and circumstances change, while friends as close as siblings offer trust in difficult times.",
      ]),
      33: Object.freeze([
        "初限命中有变化，中年可比树落花。勤俭持家难度日，晚年成业享荣华。",
        "落花比喻中途的失意。一路勤俭仍觉艰难，直到后来，经营多年的事才开花结果。",
        "Falling blossoms mark a setback. Years of careful work finally bear fruit later in the story.",
      ]),
      34: Object.freeze([
        "矮巴勾枣难捞枝，看破红尘最相宜。谋望求财空费力，婚姻三娶两次离。",
        "伸手够不到高枝上的枣，形容所求暂时超出能力。婚姻句也在写反复受挫的心情。",
        "Fruit beyond reach symbolizes a goal that feels unattainable. The marriage lines echo that frustration.",
      ]),
      35: Object.freeze([
        "女子走冰怕冰薄，出行交易受残霜。婚姻周郎休此意，官司口舌须相加。",
        "走在薄冰上，是诗人形容心里没底的方式。涉及约定、交易或感情时，先把容易误解的地方说清。",
        "Thin ice conveys uncertainty. Clear agreements can help prevent disputes in business and relationships.",
      ]),
      36: Object.freeze([
        "忧悉常锁两眉间，家业挂心不等闲。从今以后防口角，任意行移不相关。",
        "眉头紧锁源于放不下家事。后两句提醒人，焦虑时容易说重话，让小事变成争执。",
        "Household concerns furrow the brow. Worry can turn a small disagreement into an argument.",
      ]),
      37: Object.freeze([
        "此命推来费运多，若作摧群受折磨。山路崎岖吊下耳，左插右安心难留。",
        "崎岖山路写处境难行，左右试探写难以安心。诗中人还在寻找适合自己的落脚处。",
        "A rough mountain path and hesitant steps evoke the search for a place to settle.",
      ]),
      38: Object.freeze([
        "凤鸣岐山四方扬，女命逢此大吉昌。走失夫君音信有，晚年衣禄财盈箱。",
        "“凤鸣岐山”借凤凰报喜。远人的音讯与晚年丰足，都是诗中盼来的好消息。",
        "A phoenix heralds good news on Mount Qi. Word from an absent partner and a secure home follow.",
      ]),
      39: Object.freeze([
        "女命推来运未能，劳碌奔波一场空。好似俊鸟在笼锁，中年未限凄秋风。",
        "笼中俊鸟有翅难展，写出了有本事却处处受限的感受。秋风又添了一层失落。",
        "A fine bird trapped in a cage pictures constrained talent. An autumn wind deepens the sense of loss.",
      ]),
      40: Object.freeze([
        "月令崎岖运不良，千辛万苦受煎熬。女身受得多苦难，晚年福禄比密甜。",
        "前面反复写吃苦，末句才落到甜味。苦与甜相衬，表现熬过难关后的欣慰。",
        "The sweetness of the ending gains meaning from the hardships described throughout the opening.",
      ]),
      41: Object.freeze([
        "此命推来一般艰，女子为人很非凡。中年逍遥多自在，晚年更比中年超。",
        "日子艰难，诗中的女子却有过人之处。中年渐得闲适，晚年的生活又更从容。",
        "An exceptional woman finds increasing ease in middle age and beyond after a difficult beginning.",
      ]),
      42: Object.freeze([
        "杜井破废已多年，今有泉水出来鲜。资生济竭人称美，中运来转喜安然。",
        "荒井重新涌出清泉，既能解自己的渴，也能接济旁人。诗用这幅画面写转机与善意。",
        "A neglected well yields fresh water again. Renewed resources allow the speaker to help others too.",
      ]),
      43: Object.freeze([
        "推车靠涯道路通，女名求财也无穷。婚姻出配无阻碍，疾病口舌离身躬。",
        "推车终于走上通路，象征遇到的阻碍逐渐减少。后面几句把这种顺畅延伸到日常相处。",
        "A cart reaches an open road. The sense of obstacles clearing extends to work and relationships.",
      ]),
      44: Object.freeze([
        "夜梦金银醒来空，立志谋业运不通。婚姻难成交易散，夫君趟失未见踪。",
        "梦见金银，醒来却两手空空。后面列举的诸多失意都围绕期待落空这一层意思。",
        "Dream riches vanish on waking. The later disappointments develop the same theme of unmet expectations.",
      ]),
      45: Object.freeze([
        "女命终身驳杂多，六亲骨肉不相助。命中男女都难养，劳碌辛苦还奔波。",
        "家事、照料和谋生交织在一起，亲人能分担的却少。诗感叹的是一个人身兼数职的辛劳。",
        "Earning a living and caring for a household collide when few relatives can share the load.",
      ]),
      46: Object.freeze([
        "孤舟行水离沙滩，离乡出外早过家。是非口舌皆无碍，婚姻合配紫微房。",
        "小船离开浅滩，水路终于通畅。诗用行舟比喻离开熟悉环境后，渐渐找到自己的方向。",
        "A boat clears a sandbar and gains room to move. Leaving familiar surroundings opens a new course.",
      ]),
      47: Object.freeze([
        "时来运转喜开颜，多年枯木逢春花。枝叶重生多茂盛，凡人见得都赞夸。",
        "枯木逢春又抽出新枝，写久无进展的事重新有了生机，旁人也看见了这番变化。",
        "New shoots on an old tree make a long-awaited recovery visible to everyone around it.",
      ]),
      48: Object.freeze([
        "一朵鲜花镜中开，看着极好取不来。劝你休把镜花想，此命推来主可癫。",
        "镜中花看得见却摘不到。诗人劝人从诱人的想象中抽身，看看手里真正能把握的东西。",
        "Flowers in a mirror cannot be picked. The image invites attention to what is actually within reach.",
      ]),
      49: Object.freeze([
        "一生为人福宏名，心兹随君显门庭。容貌美丽惹人爱，银钱富足万事成。",
        "诗把好名声、家庭兴旺和生活宽裕写在一起，带有旧时以家门声望衡量成就的眼光。",
        "Reputation and prosperity are pictured through the older custom of measuring success by family standing.",
      ]),
      50: Object.freeze([
        "马氏太公不相和，好命逢此忧凝多。恩人无义反为仇，是非平地起风波。",
        "太公与马氏的故事引出相处不和。即使曾有恩情，也可能因误会生出怨言。",
        "An old tale about Jiang Taigong and his wife introduces the way gratitude can give way to resentment.",
      ]),
      51: Object.freeze([
        "肥羊一群入出场，防虎逢之把口张。适口充饥心欢喜，女命八字大吉昌。",
        "羊群与猛虎的画面先紧后松，最后落在饱食的欢喜上，写的是机会来临时的满足。",
        "The flock and tiger create tension that gives way to a full meal, an image of opportunity seized.",
      ]),
      52: Object.freeze([
        "顺风行舟扯起帆，上天又助一顺风。不用费力逍遥去，任意顺行大亨通。",
        "船已顺风，扬帆后又添一阵好风。接连两次写风，形容时机与外力恰好都在帮忙。",
        "A second fair wind fills an already moving sail, capturing the pleasure of timing and help coming together.",
      ]),
      53: Object.freeze([
        "此命相貌眉目清，文武双全功名成。一生衣禄皆无缺，可算世上积福人。",
        "“文武双全”夸才干全面。后两句把最实在的福气落在平日吃穿都有着落上。",
        "Versatility earns recognition, while reliable food and clothing provide everyday comfort.",
      ]),
      54: Object.freeze([
        "运开满腹好文章，谋事求财大吉祥。出行交易多得稳，到处亨通姓名扬。",
        "文章写得好，外出办事也顺手。诗把才学有用武之地与名声渐起连在一起。",
        "Writing skill finds a practical outlet. Successful ventures carry the speaker's reputation farther afield.",
      ]),
      55: Object.freeze([
        "发政旅仁志量高，女命求财任他乡。交舍婚姻多有意，无君出外有音耗。",
        "从远行谋生写到等候音讯，串起全诗的是身在异地仍惦记彼此的情分。",
        "Travel for work and waiting for news reveal the ties that persist across distance.",
      ]),
      56: Object.freeze([
        "明珠辉吐离埃来，女有口有清散开。走失郎君当两归，交易有成永无灾。",
        "明珠拂去尘土又有光泽，象征误会消散。重逢与事情谈妥，都是这份明朗的延伸。",
        "A pearl shines as dust clears. Reconciliation and successful agreements echo that renewed clarity.",
      ]),
      57: Object.freeze([
        "游鱼戏水被网惊，踊身变化入龙门。三根杨柳垂金钱，万朵桃花显价能。",
        "游鱼受惊后跃过龙门，写意外带来的转折。后面的杨柳与桃花把惊险换成明媚春景。",
        "A startled fish leaps through the Dragon Gate. Willows and peach blossoms turn a scare into a scene of renewal.",
      ]),
      58: Object.freeze([
        "此命推来转悠悠，时运未来莫强求。幸得今日重反点，自有好运在后头。",
        "开头劝人别在时机未到时强求，结尾又写局面转动。诗的意味在于给变化留点时间。",
        "The speaker allows time for circumstances to turn instead of forcing a result too soon.",
      ]),
      59: Object.freeze([
        "雨雪载途活泥泞，交易不安难出生。疾病还拉婚姻慢，谋望求财事难寻。",
        "雨雪把路变成泥泞，出行、办事都慢下来。诗中种种不顺都像在泥地里赶路。",
        "Snow and rain turn the road to mud. Delays in everyday plans feel like trudging through it.",
      ]),
      60: Object.freeze([
        "女命八字喜气和，谋事求财吉庆多。口舌渐消疾病少，夫君走别归老窠。",
        "争执平息，远人归家。诗用日常生活恢复和气的画面，写心愿渐渐有着落。",
        "Arguments settle and a traveler comes home. The return of household harmony gives hope a concrete form.",
      ]),
      61: Object.freeze([
        "缘木求鱼事多难，虽不得鱼无害反。若是行险弄巧地，事不遂心枉安凡。",
        "“缘木求鱼”是爬树捉鱼。目标与方法不合时，先换个办法，免得冒险还白费力气。",
        "Climbing a tree to catch fish illustrates a mismatch between means and ends. A different approach may help.",
      ]),
      62: Object.freeze([
        "指日高升气象新，走失待人有信音。好命遇事遂心好，伺病口舌皆除根。",
        "升迁得信、等待有回音，几件事都由悬而未决转向明朗，呼应开头的“气象新”。",
        "News of advancement and a long-awaited reply bring clarity to several open questions at once.",
      ]),
      63: Object.freeze([
        "五官脱运难抬头，妇命须当把财求。交易少行有人助，一生衣禄不须愁。",
        "开头写处境低落，后面写有人帮忙。把生计顾好、量力安排往来，是这首的落脚点。",
        "A difficult start eases when help arrives. The verse values a secure livelihood and manageable commitments.",
      ]),
      64: Object.freeze([
        "俊鸟曾得出胧中，脱离为难显威风。一朝得意福力至，东南西北任意通。",
        "俊鸟飞出笼子，终于能展翅。四方通达写的是摆脱束缚后，眼前多了许多选择。",
        "A bird released from its cage can fly in any direction, an image of choices restored.",
      ]),
      65: Object.freeze([
        "女命推来福非轻，兹善为事受人敬。天降文王开基业，八百年来富贵门。",
        "诗借周文王奠定基业的故事，赞赏以善意赢得尊重，也重视一代代积累的成果。",
        "The story of King Wen founding a dynasty links kindness and respect to work that outlasts one generation.",
      ]),
      66: Object.freeze([
        "时来运转闺阁楼，贤德淑女君子求。击鼓乐之大吉庆，女命逢此喜悠悠。",
        "“击鼓乐之”写欢庆时的鼓声。诗把彼此欣赏、心意相投的喜悦写得热闹可闻。",
        "Celebratory drums give sound to the joy of affection and mutual admiration.",
      ]),
      67: Object.freeze([
        "乱丝无头定有头，碰得亲事暂折磨。交易出行无好处，谋事求财心不遂。",
        "一团乱丝看不出头绪，耐心找却总有线头。后面的波折都在说明理清关系需要时间。",
        "A tangled skein still has a loose end. Finding it takes patience, as does sorting out complicated relationships.",
      ]),
      68: Object.freeze([
        "水底明月不可捞，女命早限运未高。交易出行难获利，未运终得渐见好。",
        "水中月影无法捞起，比喻早年所求难以抓住。结尾让目光移向后来慢慢出现的改善。",
        "The moon's reflection slips through one's hands. Early frustration yields to gradual improvement.",
      ]),
      69: Object.freeze([
        "太公封祖不非凡，女子求财稳如山。交易合伙多吉庆，疾病口角遗天涯。",
        "借太公受封写长久等待后的认可。“稳如山”则把重心放在合作时彼此信得过。",
        "Taigong's eventual recognition rewards a long wait. A mountain symbolizes steadiness in partnership.",
      ]),
      70: Object.freeze([
        "本命推断喜气新，恰遇郎君金遂心。坤身来交正当运，富贵衣禄乐平生。",
        "相遇恰逢其时，彼此又合心意。诗把这份投契和衣食充裕并列为生活中的喜事。",
        "A meeting at the right time brings companionship, celebrated alongside material comfort.",
      ]),
      71: Object.freeze([
        "此命推来宏运交，不须再愁苦劳难。一生身有衣禄福，安享荣华胜班超。",
        "末句借班超建功的名声作衬托。诗中最令人羡慕的，仍是辛劳之后能够安心享受生活。",
        "The closing comparison with the famed general Ban Chao celebrates the freedom to rest after hardship.",
      ]),
    }),
  });
  const stems = "甲乙丙丁戊己庚辛壬癸";
  const branches = "子丑寅卯辰巳午未申酉戌亥";
  const cycle = Array.from(YEAR, (_, i) => stems[i % 10] + branches[i % 12]);
  function integer(value, min, max, field) {
    if (!Number.isInteger(value) || value < min || value > max) {
      throw new RangeError(field + " must be an integer in [" + min + ", " + max + "]");
    }
    return value;
  }
  function format(qian, language = "zh") {
    integer(qian, 1, 99, "qian");
    const digits = "零一二三四五六七八九";
    const a = Math.floor(qian / 10),
      b = qian % 10;
    if (language === "en") return [a && a + " liang", b && b + " qian"].filter(Boolean).join(" ");
    return (a ? digits[a] + "两" : "") + (b ? digits[b] + "钱" : "");
  }
  function lookup(qian, gender) {
    integer(qian, 21, 72, "qian");
    if (gender !== "male" && gender !== "female") throw new TypeError("Unknown verse table");
    const row = verses[gender][qian];
    return row ? { poem: row[0], zh: row[1], en: row[2] } : null;
  }
  function calculate({ year: year, month: month, day: day, hour: hour, gender: gender }) {
    const index = cycle.indexOf(year);
    if (index < 0) throw new RangeError("Unknown lunar Ganzhi year");
    integer(month, -12, 12, "month");
    if (!month) throw new RangeError("Month cannot be zero");
    integer(day, 1, 30, "day");
    integer(hour, 0, 11, "hour");
    const parts = {
      year: YEAR[index],
      month: MONTH[Math.abs(month) - 1],
      day: DAY[day - 1],
      hour: HOUR[hour],
    };
    const total = parts.year + parts.month + parts.day + parts.hour;
    return {
      parts: parts,
      total: total,
      leap: month < 0,
      branch: branches[hour],
      gender: gender,
      reading: lookup(total, gender),
    };
  }
  return Object.freeze({ calculate: calculate, lookup: lookup, format: format });
})();
const ChengguPanel = (() => {
  "use strict";
  const field = (key) => document.getElementById("chenggu-" + key);
  const form = field("form"),
    output = field("result"),
    locationNote = document.getElementById("cg-location");
  const english = () => document.documentElement.lang === "en";
  const pad = (n) => String(n).padStart(2, "0");
  const time = (h, m) => pad(h) + ":" + pad(m);
  const branchNames = "Zi Chou Yin Mao Chen Si Wu Wei Shen You Xu Hai".split(" ");
  const stemNames = "Jia Yi Bing Ding Wu Ji Geng Xin Ren Gui".split(" ");
  let cancelReading;
  function invalidate() {
    cancelReading?.();
    cancelReading = undefined;
    output.classList.remove("show");
    output.replaceChildren();
  }
  function fill(p) {
    invalidate();
    locationNote.textContent = "";
    field("date").value = p ? [p.year, pad(p.month), pad(p.day)].join("-") : "";
    const unknown = !!p && (p.unknown || p.clock == null || p.clock < 0);
    field("time").value = !p || unknown ? "" : time(p.clock, p.minute ?? 0);
    field("city").value = p?.city || "";
    field("lng").value = p?.lng ?? cityLongitude(p?.city) ?? "";
    field("use-true-solar").checked = !unknown && p?.useTrueSolar !== false;
    field("gender").value = p?.gender === "female" ? "female" : "male";
    M27.reset("chenggu", { unknown: unknown, lunarInput: p?.lunarInput });
  }
  function resolve(p) {
    const context = normalizeBaziTime(p.year, p.month, p.day, p.clock, p.minute, p.useTrueSolar, p.lng);
    const date = Solar.fromYmd(p.year, p.month, p.day).next(context.dayShift);
    const lunar = date.getLunar();
    const year = lunar.getYearInGanZhi(),
      month = lunar.getMonth(),
      day = lunar.getDay();
    const result = Chenggu.calculate({
      year: year,
      month: month,
      day: day,
      hour: context.hourIdx,
      gender: p.gender,
    });
    return {
      result: result,
      context: context,
      date: date,
      lunar: lunar,
      year: year,
      month: month,
      day: day,
    };
  }
  function describe(chart, en) {
    const {
      result: r,
      context: c,
      date: date,
      lunar: lunar,
      year: year,
      month: month,
      day: day,
    } = chart;
    const female = r.gender === "female";
    const sex = en ? (female ? "Female" : "Male") : female ? "女命" : "男命";
    const total = Chenggu.format(r.total, en ? "en" : "zh");
    const labels = en ? ["Year", "Month", "Day", "Hour"] : ["农历年", "农历月", "农历日", "时辰"];
    const values = en
      ? [
          stemNames["甲乙丙丁戊己庚辛壬癸".indexOf(year[0])] +
            "-" +
            branchNames["子丑寅卯辰巳午未申酉戌亥".indexOf(year[1])],
          (month < 0 ? "Leap " : "") + Math.abs(month),
          String(day),
          branchNames[c.hourIdx],
        ]
      : [year, lunar.getMonthInChinese() + "月", lunar.getDayInChinese(), r.branch + "时"];
    const rows = Object.values(r.parts).map((q, i) => [
      labels[i],
      values[i],
      Chenggu.format(q, en ? "en" : "zh"),
    ]);
    const sum = Object.values(r.parts).join(" + ") + " = " + r.total + (en ? " qian" : " 钱");
    const stamp = date.toYmd() + " " + time(c.realClock, c.realMin);
    const basis = c.useTrueSolar
      ? (en ? "Clock " : "钟表 ") +
        time(c.clock, c.minute) +
        " → " +
        (en ? "True solar " : "真太阳时 ") +
        stamp
      : (en ? "Clock time " : "钟表时间 ") + stamp;
    const rule = en
      ? "Lunar New Year boundary. Leap months keep their regular weight."
      : "按农历年，闰月按同名月。";
    const heading = sex + (en ? " · Total weight" : " · 总骨重");
    const gloss = r.reading?.[en ? "en" : "zh"] || (en ? "No verse in this table" : "暂无对应歌诀");
    const verse = r.reading?.poem || "";
    const request = en
      ? "Explain the imagery in English using the weights above. Avoid predictions and gender stereotypes."
      : "请核对四项权重，结合原句解释意象与时代背景。不要预测寿命、婚育或贫富，不按性别给人下定论。";
    const prompt = [
      en ? "Bone Weighing" : "观澜阁 · 称骨算命",
      basis,
      rule,
      ...rows.map((row) => row.join(" · ")),
      sum,
      heading + " " + total,
      verse,
      gloss,
      en ? "Reading request" : "【解读请求】",
      request,
    ].join("\n");
    return {
      rows: rows,
      sex: sex,
      heading: heading,
      total: total,
      basis: basis,
      sum: sum,
      verse: verse,
      gloss: gloss,
      prompt: prompt,
    };
  }
  function render(chart) {
    const zh = describe(chart, false),
      en = describe(chart, true);
    const active = () => (english() ? en : zh);
    function node(parent, tag, css, text, translation) {
      const el = document.createElement(tag);
      if (css) el.className = css;
      if (text) el.textContent = text;
      if (translation) el.dataset.cgEn = translation;
      parent.append(el);
      return el;
    }
    node(output, "p", "cg-meta", zh.heading, en.heading);
    node(output, "div", "cg-total", zh.total, en.total);
    node(output, "p", "cg-meta", zh.basis, en.basis);
    const parts = node(output, "dl", "cg-parts");
    zh.rows.forEach((row, i) => {
      const col = node(parts, "div");
      node(col, "dt", "", row[0], en.rows[i][0]);
      const dd = node(col, "dd");
      node(dd, "span", "", row[1], en.rows[i][1]);
      node(dd, "small", "", row[2], en.rows[i][2]);
    });
    node(output, "p", "cg-meta", zh.sum, en.sum);
    node(output, "h3", "", "歌诀原文");
    const poem = node(output, "blockquote", "cg-verse");
    poem.lang = "zh-CN";
    const lines = zh.verse.match(/[^，。；！？]+[，。；！？]?/gu) || ["暂无对应歌诀"];
    lines.forEach((line) => node(poem, "div", "", line));
    node(output, "h3", "", "白话解读");
    node(output, "p", "cg-gloss", zh.gloss, en.gloss);
    node(output, "p", "cg-meta", "旧时歌诀仅供民俗娱乐参考，骨重不能衡量个人价值或预测人生。");
    const tools = M27.attach(output.id, "称骨算命", [], [], "", () => active().prompt);
    cancelReading = tools.cancelReading;
    MSMPoster.add(tools, () => {
      const v = active();
      return {
        en: english(),
        title: english() ? "Bone Weighing" : "称骨算命",
        date: v.sex,
        paint({ main: main, caption: caption, grid: grid, label: label }) {
          main(v.total);
          grid(v.rows, 2, (cell, row) => {
            label(cell, row[0] + " · " + row[1]);
            label(cell, row[2]);
          });
          lines.forEach((line) => main(line, 26));
          caption(v.gloss);
        },
      };
    });
    output.classList.add("show");
    output.focus({ preventScroll: true });
    output.scrollIntoView({ block: "start", behavior: "instant" });
    return zh.sex + " · " + zh.total;
  }
  function submit(event) {
    event.preventDefault();
    invalidate();
    if (!M27.ready("chenggu")) return;
    const [year, month, day] = field("date").value.split("-").map(Number);
    const [clock, minute] = field("time").value.split(":").map(Number);
    const useTrueSolar = field("use-true-solar").checked;
    const lng = field("lng").value === "" ? null : field("lng").valueAsNumber;
    if (useTrueSolar && !Number.isFinite(lng)) {
      locationNote.textContent = "请输入经度或选择出生城市";
      field("lng").focus();
      return;
    }
    const p = {
      year: year,
      month: month,
      day: day,
      clock: clock,
      minute: minute,
      useTrueSolar: useTrueSolar,
      lng: lng,
      gender: field("gender").value,
      lunarInput: M27.lunar("chenggu"),
    };
    const summary = render(resolve(p));
    saveHistory("chenggu", { ...p, summary: summary });
  }
  form.addEventListener("submit", submit);
  form.addEventListener("input", invalidate);
  form.addEventListener("change", invalidate);
  form.addEventListener(
    "click",
    (event) => {
      if (event.target.closest('.seg27 button[aria-pressed="false"]')) invalidate();
    },
    true,
  );
  field("city").oninput = () => {
    const lng = cityLongitude(field("city").value);
    field("lng").value = Number.isFinite(lng) ? lng : "";
    locationNote.textContent =
      field("city").value && !Number.isFinite(lng) ? "未找到城市，请手填经度" : "";
  };
  field("lng").oninput = () => {
    locationNote.textContent = "";
    if (cityLongitude(field("city").value) !== field("lng").valueAsNumber) field("city").value = "";
  };
  document.getElementById("cg-profile").onclick = () => {
    const profile = loadProfile();
    if (profile) fill(profile);
    else showToast("暂无档案，可在「我的」中添加");
  };
  return {
    fill: fill,
    rerun(p) {
      switchTab("chenggu");
      fill(p);
      form.requestSubmit();
    },
  };
})();
(() => {
  "use strict";
  const words = {
      回到今天: "Today",
      当日时辰吉凶: "Hours of the day",
      当日五行穿衣: "Element colors",
      "双人合盘 · 八字与紫微": "Pair charts · BaZi & Zi Wei",
      八字与紫微互参: "BaZi & Zi Wei",
      解读主题: "Reading focus",
      "性别（选填，仅排紫微大限）": "Gender (optional, for Zi Wei cycles only)",
      日常相处: "Daily life",
      分工合作: "Collaboration",
      兴趣交流: "Shared interests",
      学习引导: "Learning",
      暂不排大限: "Skip decade",
      新中式宣纸: "Rice paper",
      清雅: "Light",
      玄青星盘: "Midnight",
      "保存 / 导出当前结果为 PDF": "Save or export these results as a PDF",
      "导出 PDF": "Export PDF",
      观澜阁: "Chinese Divination",
      测算: "Yi",
      我的信息: "My profile",
      "点击填写生日，开启专属运势": "Enter your birthday for a personal reading",
      编辑: "Edit",
      今日灵签: "Daily lot",
      "每日一签，问今日心气与行事宜忌": "Draw a lot for today’s advice",
      今日未抽: "Ready to draw",
      命盘名片: "Chart card",
      "生成一张专属命盘小卡，可保存分享": "Create a card to save or share",
      填写生日后生成: "Add birthday first",
      运势打卡: "Check-in",
      "记录每天状态，生成本月气运曲线": "Track your mood over the month",
      今日运势: "Today’s outlook",
      宜: "Favor",
      忌: "Avoid",
      "先填生辰，查看个人流日": "Add your birthday to see your day reading",
      "查看完整黄历 ›": "Full almanac ›",
      看自己: "Know yourself",
      命: "Life",
      八字全解: "BaZi chart",
      "看清自己 · 找准方向": "Explore your strengths",
      紫微斗数: "Zi Wei Dou Shu",
      "看清阶段 · 看懂变化": "Life stages and changes",
      看他人: "Relationships",
      感情合盘: "Love match",
      "看清缘分 · 判断走向": "Explore your connection",
      星座运势: "Horoscope",
      "看懂性情 · 把握节奏": "Traits and weekly trends",
      看结果: "Ask a question",
      六爻断事: "Liu Yao",
      "问一件事 · 看清结果": "A six-line reading",
      你的: "Your",
      "12 个月运势曲线": "12-month forecast",
      已生成: "is ready",
      "哪几个月最旺？哪几个月要避？": "Which months look promising or call for care?",
      "点击查看 ›": "View ›",
      每日黄历: "Almanac",
      年度运势: "Year ahead",
      姓名评分: "Name score",
      看面相: "Face reading",
      手相解读: "Palm reading",
      全部功能: "All tools",
      "‹ 返回首页": "‹ Home",
      生辰八字排盘: "BaZi · Four Pillars",
      "姓名（选填，用于姓名与八字互参）": "Name (optional, for name analysis)",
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
      "出生时（24小时制）": "Birth hour (24 h)",
      出生分: "Birth minute",
      对应时辰: "Double hour",
      "性别（用于推算大运顺逆）": "Sex (sets the luck cycle direction)",
      男: "Male",
      女: "Female",
      "出生地经度（真太阳时校正，选填）": "Birth longitude (optional, for true solar time)",
      "如 116.4 北京，121.5 上海": "Beijing 116.4, Shanghai 121.5",
      "搜出生城市（全国371城）": "Find a birth city (371 cities)",
      采用真太阳时校正: "Use true solar time",
      "⏱ 勾选真太阳时后：真太阳时 ＝ 钟表时间 ＋": "⏱ True solar time = clock time +",
      经度时差: "longitude correction",
      "（每偏离 120°E 一度差 4 分钟）＋": " (4 minutes per degree from 120° E) +",
      均时差: "equation of time",
      "（地球轨道造成，全年 −14~+16 分钟，本程序按 NOAA 算法精算）。":
        " (−14 to +16 minutes over the year, calculated using the NOAA formula).",
      "偏西地区出生者真太阳时常比钟表早半小时，足以改变时辰；若要和只按钟表时间的手算结果对比，可取消勾选。":
        "In western China the difference can exceed half an hour and change the hour pillar. Clear the box to use clock time.",
      开始排盘测算: "Calculate BaZi",
      四柱命盘: "Four Pillars",
      原局刑冲合会害: "Natal stem and branch interactions",
      排盘后显示四柱干支关系图: "Calculate a chart to see the interactions.",
      五行能量: "Five Elements",
      五行喜用: "Favorable elements",
      格局: "Chart pattern",
      月令: "Month ruler",
      透干: "Revealed stems",
      成破: "Outcome",
      "子平法 ·": "Ziping method ·",
      "格局看月令与透干，旺衰喜用看扶抑，调候看寒暖燥湿。三者并参。":
        "Read the month and visible stems alongside the Day Master’s strength and the seasonal climate.",
      姓名与八字互参: "Name and BaZi",
      十神: "Ten Gods",
      神煞解析: "Shen Sha · Symbolic stars",
      大运流年: "Luck cycles",
      未来十年运程走势: "Ten-year outlook",
      运势总览: "Overview",
      "点击下方问题，按未来十年流年为您解答：": "Select a question about the next ten years.",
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
      "出生城市选填。填写后校正真太阳时，留空按钟表时间排盘。":
        "Birth cities are optional. Enter a city for true solar time or leave it blank for clock time.",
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
      "时家 · 拆补 · 转盘 · 中五寄坤二": "Hourly rotating chart · Chai Bu method · Center 5 joins Kun 2",
      所问何事: "Question",
      "选填，问题不保存": "Optional, never saved",
      留空可直接看盘: "Leave blank to view the chart",
      "起局时间（北京时间）": "Chart time (Beijing)",
      现在: "Now",
      "起局日期（北京时间）": "Date in Beijing",
      "起局时分秒（北京时间）": "Time in Beijing, including seconds",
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
      "复制给 AI": "Copy for AI",
      "将当前盘面发送至 AI 设置中的接口": "Send this chart to the endpoint in AI settings",
      "AI 解读": "AI reading",
      "AI 解读结果": "AI response",
      手动复制奇门盘面: "Copy the Qi Men chart manually",
      "四柱、起局依据与读盘说明": "Four Pillars and chart guide",
      "按北京时间（UTC+8）起局，交节精确到秒，23 时换日。中五寄坤二，值使从旬首实宫起算。":
        "Beijing time (UTC+8). Solar terms are timed to the second. The day changes at 23:00. Center 5 joins Kun 2. The lead gate starts from the original palace of the cycle head.",
      "各宫第二行左为八神、右为九星，第三行为八门，末行为天盘干与地盘干。芮禽即天芮与天禽，加号后为寄干。符、使分别标出值符星和值使门，空、马表示时旬空亡与驿马。":
        "Each cell shows deity and star, gate, then heaven and earth stems. Rui + Qin is a pair of stars. A plus sign before a stem marks a guest stem. Star and Gate mark the leaders. Void and Horse mark empty branches and travel.",
      "九宫，南上北下，东左西右，选择宫位查看详情":
        "Nine palaces. South at top, east on left. Select a palace for details.",
      "上南下北 · 左东右西 · 选宫查看详情": "South up · East left · Select a palace",
      用神定位: "Significators",
      "通用取用，查天盘主干与寄干。甲取所遁之仪。":
        "Use the main and guest heaven stems. For Jia, use its hidden stem.",
      "点标签查看依据 · 民俗参考": "Select a pattern for its basis",
      断语: "Reading",
      民俗参考: "For cultural interest",
      梅花易数: "Mei Hua · Plum Blossom",
      "以当前农历年月日和时辰起卦。报数时，以所报正整数配合当前时辰起卦。":
        "Cast using the current lunar date and hour, or combine a positive integer with the current hour.",
      时间起卦: "Cast by time",
      报数: "Number",
      请输入正整数: "Enter a positive integer",
      报数起卦: "Cast by number",
      六爻铜钱摇卦: "Liu Yao · Six Lines",
      "心诚则灵 · 默念所求之事 · 点击摇卦": "Focus on your question, then toss the coins.",
      乾: "Qian",
      坤: "Kun",
      泰: "Tai",
      "准备摇卦...": "Ready to toss…",
      "所问之事（选填）": "Question (optional)",
      "如：近期事业运势如何？": "How might my career develop?",
      "摇卦（剩余": "Toss coins (",
      "次）": " left)",
      重新摇卦: "Start over",
      "手动录入六爻（自下而上）": "Enter six lines from bottom to top",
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
      "如 116.40": "e.g. 116.40",
      性别: "Sex",
      "使用真太阳时（按出生地经度与均时差修正）": "Use true solar time (longitude and equation of time)",
      查看紫微运势: "Calculate Zi Wei",
      紫微命盘简析: "Zi Wei chart overview",
      姓名五行打分: "Name and Five Elements",
      "结合八字五行喜忌，为姓名评分": "Check how a Chinese name fits your BaZi elements.",
      请输入姓名: "Enter a Chinese name",
      "出生年份（选填，结合八字更准）": "Birth year (optional, for BaZi)",
      "如 1995": "e.g. 1995",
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
      "今日运势（示例）": "Today’s outlook (sample)",
      "填写生日，查看我的运势": "Add birthday for a personal reading",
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
      "🌿 距下一个节气": "🌿 Next solar term",
      天: "days",
      选择日期: "Choose a date",
      查看该日黄历: "View almanac",
      "✅ 今日宜": "✅ Favor",
      "❌ 今日忌": "❌ Avoid",
      "📅 公历（阳历）": "📅 Gregorian date",
      "🌙 农历（阴历）": "🌙 Lunar date",
      "🔥 干支纳音": "🔥 Gan-Zhi · Na Yin",
      "⭐ 建星值日": "⭐ Day officer",
      "🐲 冲煞": "🐲 Clash and direction",
      "📜 彭祖百忌": "📜 Peng Zu taboos",
      "💰 财神方": "💰 Wealth",
      "😊 喜神方": "😊 Joy",
      "🙏 福神方": "🙏 Fortune",
      "📅 下一节气": "📅 Next solar term",
      今日时辰吉凶: "Today’s double hours",
      "十二时辰各有宜忌，吉时办大事、凶时宜静守":
        "Each two-hour period has a traditional rating for activity or rest.",
      今日五行穿衣: "Colors to wear",
      "依当日干支五行，择色而衣以助运": "Traditional colors for the day’s element",
      今日为: "Today is",
      "日，日主五行属": " · Day element",
      "。穿着取色如下：": " · Suggested colors",
      "生助今日之气，得贵人扶持、诸事顺遂":
        "Supports the day’s element and symbolizes help from others.",
      "☯ 平稳（土）": "Matches today’s energy.",
      "💰 招财（金）": "Associated with expression and creativity.",
      "⚠ 不宜（水）": "Traditionally worn for business discussions.",
      "今日出行宜忌（结合生辰）": "Travel outlook by birthday",
      "填入您的阳历出生日期，查看今日是否适合出行办事":
        "Enter your Gregorian birthday for a travel reading.",
      出生年份: "Birth year",
      查看今日出行建议: "Check travel outlook",
      今日出行分析: "Travel reading",
      "八字合婚 · 关系模型分析": "BaZi compatibility",
      "双方可分别选择公历或农历。本模块输出结构化匹配评分，不作宿命判断。":
        "Choose either calendar for each person. Scores describe a traditional model and do not predict outcomes.",
      "🌙 男方 / 一方": "🌙 Partner A",
      "合婚按三柱计算，时柱不计。": "Uses three pillars, excluding the hour.",
      "A 方 阳历年份": "A · Gregorian year",
      阳历月份: "Month",
      "A 方 阳历月份": "A · Month",
      阳历日期: "Day",
      "A 方 阳历日期": "A · Day",
      "A 方 性别": "A · Sex",
      "出生小时（24小时制，可选）": "Birth hour (24 h, optional)",
      "A 方 出生小时（24小时制，可选）": "A · Birth hour (24 h, optional)",
      "不详 / 不计时柱": "Unknown / omit hour",
      "出生分钟（可选）": "Birth minute (optional)",
      "A 方 出生分钟（可选）": "A · Birth minute (optional)",
      "不详 / 不校分": "Unknown / omit minutes",
      "出生地经度（真太阳时用）": "Birth longitude (for true solar time)",
      "如北京 116.40": "Beijing 116.40",
      "A 方 出生地经度（真太阳时用）": "A · Longitude",
      "仅在填写分钟并勾选真太阳时后参与计算。":
        "Used only with birth minutes and true solar time enabled.",
      时间校正: "Time correction",
      采用真太阳时: "Use true solar time",
      "需先填写出生分钟。": "Enter the birth minute first.",
      "🌸 女方 / 另一方": "🌸 Partner B",
      "B 方 阳历年份": "B · Gregorian year",
      "B 方 阳历月份": "B · Month",
      "B 方 阳历日期": "B · Day",
      "B 方 性别": "B · Sex",
      "B 方 出生小时（24小时制，可选）": "B · Birth hour (24 h, optional)",
      "B 方 出生分钟（可选）": "B · Birth minute (optional)",
      "如上海 121.47": "Shanghai 121.47",
      "B 方 出生地经度（真太阳时用）": "B · Longitude",
      开始合婚测算: "Check compatibility",
      "关系匹配度（模型评分）": "Compatibility score",
      多模型评分维度: "Scoring dimensions",
      系统级关系分类: "Relationship type",
      多模型分析结果: "Model results",
      风险结构分析: "Potential challenges",
      地支互动模型: "Branch interactions",
      优势结构分析: "Strengths",
      "时间动态（可选参考）": "Timing (optional)",
      现实建议系统: "Practical suggestions",
      "麻衣神相 · 面相解读": "Mai Yi · Face reading",
      "配置 AI 接口": "Configure AI endpoint",
      AI设置: "AI settings",
      "📌 上传或拍摄一张": "📌 Take or upload a",
      "正面、光线明亮、五官清晰": "well-lit front view",
      "的照片，大师为你观气色、相三停、断流年": "with clear facial features.",
      "点击上传照片，或使用下方按钮拍照": "Select a photo or use the camera below.",
      从相册上传: "Upload photo",
      拍照: "Camera",
      面相照片预览: "Face preview",
      "AI 智能解读": "AI reading",
      离线快测: "Offline reading",
      面相总论: "Face overview",
      "气色 · 神态": "Complexion and expression",
      "三停 · 面型": "Facial thirds and shape",
      五官详解: "Facial features",
      十二宫要览: "Twelve palaces",
      流年运势与开运建议: "Year ahead and suggestions",
      "※ 面相仅供娱乐参考，命由己造，相由心生。":
        "For entertainment only. Your choices shape your life.",
      "灵犀手相 · 双掌全解": "Palm reading",
      "融《麻衣神相》掌纹之学与西洋手相精要，行「先天左手 + 后天右手」双掌合参之法":
        "Compare the left hand’s traditional associations with innate traits to the right hand’s acquired traits.",
      "📌 请上传/拍摄": "📌 Photograph your",
      "摊平手掌、掌心向镜头、纹路清晰": "open palm with lines in focus",
      "的照片。至少传一只手；双手齐传可加做「先天 vs 后天」对照。":
        "facing the camera. One photo is enough. Add both to compare hands.",
      左手: "Left hand",
      "先天 · 早年根基与天赋": "Early life and innate traits",
      点击上传左手: "Upload left palm",
      拍摄左手: "Photograph left palm",
      左手掌纹预览: "Left palm preview",
      右手: "Right hand",
      "后天 · 现状与努力结果": "Present life and acquired traits",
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
      "※ 手相仅供娱乐参考，纹随心转，命由己造。":
        "For entertainment only. Your choices shape your life.",
      周公解梦: "Dreams of Zhou Gong",
      "梦见了什么？如牙齿掉了": "Enter Chinese keywords or use a topic below",
      梦境关键词或描述: "Dream keywords or description",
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
      "输入关键词或一段梦境，在本机查找原文。":
        "Search local texts with Chinese keywords or a dream description.",
      手动复制梦境提示: "Copy the dream prompt manually",
      "点击「AI 解读」才会向已设置的接口发送梦境和相关引文。":
        "Only AI reading sends your dream and matching passages to the configured endpoint.",
      "去 AI 设置": "AI settings",
      取消: "Cancel",
      查看更多: "Show more",
      "古书中的吉凶仅供民俗娱乐参考，不能据此判断现实中的安危。":
        "These traditional readings are for entertainment and cannot predict real dangers.",
      典籍来源与开源许可: "Sources and licenses",
      "《周公解梦》通行本 27 章 988 条，另选王符《潜夫论·梦列》14 则。引文保留原书异体字及疑似讹字，关键词与白话为本页整理。仅有相近词时，须以原句中的具体情景为准。":
        "The collection includes 988 passages in 27 chapters of Zhou Gong’s Dream Book and 14 excerpts from Wang Fu’s Meng Lie. Original spellings and possible errors are preserved. Check the exact context of each match.",
      八字命理: "BaZi",
      "四柱排盘·喜用神": "Four Pillars",
      运程走势十年: "Ten-year outlook",
      六爻占卜: "Liu Yao",
      摇钱起卦断事: "Coin casting",
      时间或报数起卦: "Time or number",
      命宫主星简析: "Life Palace stars",
      五行五格打分: "Five Grids",
      本周运势速览: "This week",
      "宜忌·吉时·穿衣": "Hours and colors",
      八字合婚: "Compatibility",
      关系模型评分: "Match score",
      "气色·三停·流年": "Facial features",
      双掌掌纹合参: "Both hands",
      合盘: "Compare charts",
      双人八字互参: "Two BaZi charts",
      时家拆补转盘: "Rotating chart",
      "查原文·读白话": "Original texts",
      我的: "Profile",
      生辰档案: "Birth profiles",
      新增档案: "Add profile",
      "尚无档案。添加生辰后，首页将显示个人流日。": "Add a profile to see your personal daily reading.",
      经度: "Longitude",
      可手动填写: "Enter manually",
      保存档案: "Save profile",
      "生日信息仅保存在本机，用于个性化测算": "Birth details stay on this device for personal readings.",
      "📜 测算历史": "📜 History",
      "最多保留 50 条 · 八字/合婚可一键重新测算":
        "Up to 50 entries. Recalculate BaZi and compatibility in one tap.",
      暂无历史记录: "No readings yet",
      清空全部历史: "Clear history",
      "ℹ 关于": "ℹ About",
      "本应用为传统民俗文化体验工具，所有测算结果仅供娱乐与参考，请勿作为人生重大决策的唯一依据。命由天定，运在人为。":
        "Explore Chinese folk traditions for entertainment. Use your own judgment when making important decisions.",
      首页: "Home",
      更多: "More",
      提示: "Note",
      "AI 设置": "AI settings",
      接口类型: "Provider",
      "OpenAI 兼容（通义千问 / 智谱 / 自建代理…）": "OpenAI compatible (Qwen, Zhipu or proxy)",
      "Anthropic（Claude，环境内可用）": "Anthropic (Claude, where available)",
      "接口地址 Base URL": "Base URL",
      "API Key（本机保存，仅用于请求所选接口）": "API key (stored locally for this provider)",
      模型名称: "Model name",
      "💡 浏览器直连第三方接口常因": "💡 Direct calls may be blocked by",
      "跨域(CORS)": "CORS",
      "被拦截，且密钥会暴露在前端。正式部署时": "and expose your key in the browser.",
      "强烈建议经你自己的服务器/Node 代理转发": "Use your own server or Node proxy",
      "（把 Base URL 指向代理地址），既绕过跨域又隐藏密钥。":
        "and point the Base URL to it to keep the key private.",
      保存设置: "Save settings",
      "你的 12 个月运势曲线": "Your 12-month forecast",
      "🔺 最旺月份：": "🔺 Strongest months ·",
      "🔻 宜避月份：": "🔻 Caution ·",
      "※ 依你的喜用神与各流月干支推算，分数越高表示该月气场越契合。":
        "Higher scores indicate months that align more closely with your favorable elements.",
      "※ 不要过于相信这些 ※": "For entertainment only",
      "✕ 退出": "✕ Exit",
      海报预览: "Poster preview",
      关闭海报预览: "Close preview",
      海报: "Poster",
      手机可长按图片保存: "Touch and hold to save on mobile",
      "下载 PNG": "Download PNG",
      "观澜阁 v4.8.1 · 2026-12-24 · 历法 lunar-javascript · 紫微 iztro · 图表 ECharts":
        "Chinese Divination v4.8.1 · 2026-12-24 · Calendar by lunar-javascript · Zi Wei by iztro · Charts by ECharts",
      "🎋 今日灵签": "🎋 Daily lot",
      "解签：": "Interpretation",
      "今日锦囊：": "Today’s advice",
      "每日一签，今日重复打开会保持同一签。": "Your lot stays the same all day.",
      "📿 运势日历打卡": "📿 Daily check-in",
      "选择一个今日状态，记下这一日的气。": "How is your day going?",
      顺: "Smooth",
      阻: "Difficult",
      喜: "Happy",
      "🗓 重要节日": "🗓 Key dates",
      "农历节日（春节·端午·中秋等）请在日历中查看对应日期。":
        "See the calendar for lunar festivals such as Spring Festival, Dragon Boat and Mid-Autumn.",
      本卦: "Primary",
      互卦: "Nuclear",
      外部事项对体卦形成压力: "External conditions put pressure on the subject.",
      变卦: "Changed",
      外部条件生扶体卦: "External conditions support the subject.",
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
      "※ 仅供娱乐参考。": "For entertainment only.",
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
      "💡 本周箴言：": "💡 Weekly thought",
      "※ 星座运势仅供娱乐参考。": "For entertainment only.",
      "搭配尚可，可进一步优化。": "A fair match with room to improve.",
      "三才五格（康熙笔画）": "Three Talents and Five Grids (Kangxi strokes)",
      天格: "Heaven",
      人格: "Person",
      地格: "Earth",
      外格: "Outer",
      总格: "Total",
      三才配置: "Three Talents",
      "时柱未纳入，评分自动降低时柱相关权重":
        "Hour-related factors carry less weight without an hour pillar.",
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
      "按三柱估算旺衰喜用，并列出十二个候选时柱。":
        "Estimate from three pillars and compare all twelve possible hours.",
      三柱命盘: "Three Pillars",
      十二时辰: "Twelve hours",
      不详: "Unknown",
      "时辰不详，旺衰喜用按三柱估算。交节和起运暂以当日正午为准，未校正真太阳时。交节当日的年、月柱及近子时的日柱可能有变化。":
        "Three-pillar estimate. Solar term boundaries and the start of luck cycles are approximate.",
      三柱神煞: "Three-pillar stars",
      十二时辰候选时柱: "Possible hour pillars",
      "按本盘日干推算，十神取时干。子时从前一日 23 时起算，当晚 23 时后须按次日日干重排。":
        "Hour stems follow the Day Master. The Zi hour starts at 23:00 on the previous day.",
      时辰: "Hour",
      时段: "Time span",
      "时辰不详，按公历当日估算，不作真太阳时校正。":
        "Time unknown. This estimate uses the Gregorian date without a solar correction.",
      月令印星生身: "The month’s Resource supports the Day Master.",
      日主通根有力: "The Day Master is firmly rooted.",
      "三柱估算 · 补充时辰后请重新排盘。调候需完整四柱。":
        "Three-pillar estimate. Add the birth hour for seasonal analysis.",
      三柱暂取: "Provisional (three pillars)",
      "时柱不详，透干可能变化。补齐四柱后再看成破与特殊格。":
        "The hour pillar may change the visible stems and the pattern outcome.",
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
      "第1步　看气势": "1. Element balance",
      "第2步　分强弱": "2. Strength",
      "第3步　找病药": "3. Challenges and remedies",
      "第4步　论原局": "4. Natal chart",
      "第5步　察大运": "5. Luck cycles",
      "第6步　找流年": "6. Annual influences",
      看气势笔记: "Balance notes",
      分强弱笔记: "Strength notes",
      找病药笔记: "Remedy notes",
      论原局笔记: "Natal chart notes",
      察大运笔记: "Luck cycle notes",
      找流年笔记: "Annual notes",
      "月令与全局最旺的五行一致吗？": "Does the strongest element match the month ruler?",
      "写下本步判断…": "Write your observations…",
      "令、地、势中，哪一项最能解释旺衰结论？": "Which factor best explains the strength rating?",
      "规则提示，供复核": "Check these indicators against the chart.",
      "用神有根或有生扶吗？哪些关系会影响它？": "Is the useful element rooted or supported?",
      "哪一组干支关系最影响格局？": "Which interaction most affects the pattern?",
      "哪步大运补足喜用，又引动了哪一柱？":
        "Which cycle brings favorable elements, and which pillar does it activate?",
      "十神按干 / 支本气排列，按交运年份匹配大运。":
        "Ten Gods are listed by stem and primary branch energy. Cycles match their starting years.",
      "哪些年份同时引动原局与大运？": "Which years activate both the natal chart and the luck cycle?",
      导出看盘笔记: "Export notes",
      手动复制笔记: "Copy notes manually",
      "绿=合 · 蓝=会 · 红=冲 · 紫=刑 · 橙=害 · 灰=破；合化是否成立还需看月令与透干，此图只示关系存在。":
        "Green · combination, blue · meeting, red · clash, purple · punishment, orange · harm, gray · break. Transformation depends on the chart.",
      生肖: "Zodiac animal",
      八字: "BaZi",
      时间口径: "Time basis",
      月令边界: "Solar term boundaries",
      命宫: "Life Palace",
      身宫: "Body Palace",
      胎元: "Tai Yuan · Conception pillar",
      同党: "Support",
      异党: "Drain",
      "同党（印+比劫）与异党（食伤+财+官杀）只看五行阵营；最终按月令、通根、透干、藏干和调候综合断为":
        "Support includes Resources and Peers. Output, Wealth and Authority are on the other side. The final rating also considers season, roots and visible stems.",
      身弱有根: "Weak but rooted",
      旺: "Peak",
      相: "Rising",
      休: "Rest",
      囚: "Bound",
      死: "Dormant",
      通根: "Rooted",
      藏干: "Hidden stems",
      结构: "Structure",
      "月令官杀克身，失令": "The month’s Authority restrains the Day Master.",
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
      "· 偏弱：金、土": "· Weaker elements · Metal and Earth",
      用神无力: "Weak useful element",
      "用神受冲克或被制，发挥受限": "The useful element is constrained.",
      调候用神: "Seasonal adjustment",
      "旺衰看日主强弱，调候看月令寒暖燥湿。两者口径不同，调候仅供参照，不改变原喜用。":
        "Strength and seasonal climate are separate readings. Climate does not change the favorable elements above.",
      格成待扶承财: "Formed · support needed to manage Wealth",
      "偏财透干有根，未见有力的比劫夺财。承财仍需印比扶身。":
        "Indirect Wealth is visible and rooted. Resources and Peers can support the Day Master in managing Wealth.",
      月令取格: "Month-based pattern",
      "用神介绍：": "Useful element",
      "每个人五行力量常有偏盛或偏弱，": "To balance the elements,",
      "帮助最大，可助你保持平衡、激发优势。": "offers the most support.",
      "为次要帮助；忌神": "offers secondary support. The unfavorable element",
      "影响最坏，宜尽量回避。": "is the strongest challenge.",
      大运排表: "Decade cycles",
      "哪几个月整体运势更好？": "Which months look strongest?",
      "哪几个月处于低谷期？": "Which months look weakest?",
      "哪几个月最容易出现转折？": "When are turning points likely?",
      "哪几个月适合主动发力？": "When is it best to take action?",
      "哪几个月需要谨慎应对？": "When should I be cautious?",
      "【日主分析】": "Day Master analysis",
      "【格局简析】": "Pattern analysis",
      "【五行调候】": "Element balance",
      "【喜用神指导】": "Favorable elements",
      本命造以: "This chart favors",
      "为喜神、": "and uses",
      "✅ 推荐行业：": "✅ Suggested fields",
      "⚠ 不推荐：": "⚠ Less suited",
      "日支（配偶宫）为": "Spouse Palace (day branch) ·",
      身弱不担财: "Weak Day Master with a heavy Wealth load",
      赚得多花得多: "high earnings and spending",
      "【先天体质】": "Constitution",
      "【调养建议】": "Well-being tips",
      "※ 命理仅作养生参考，身体不适请及时就医。":
        "For cultural reference only. Seek medical care if you feel unwell.",
      "哪几个月关系更稳定？": "Which months favor stability?",
      "哪几个月最易出现分歧？": "When are disagreements more likely?",
      "哪几个月适合确定未来？": "When might we plan our future?",
      "哪几个月资金更宽松？": "When is cash flow easier?",
      "哪几个月花销压力较大？": "When are costs higher?",
      "哪几个月不宜冲动花钱？": "When should I avoid impulse purchases?",
      五行局: "Element cycle",
      "命宫 / 身宫": "Life / Body Palace",
      当前大限: "Current decade",
      真太阳时: "True solar time",
      紫微斗数命盘: "Zi Wei star chart",
      命宫主星: "Life Palace stars",
      当前大限落: "Current decade in",
      十年大限轴: "Decade timeline",
      "※ 紫微斗数流派在闰月、起限与四化表上存在差异，本模块展示安星诀基础盘口径。":
        "Schools differ on leap months, starting ages and transformations. This chart follows the An Xing Jue approach.",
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
      "十二福星（十二辅星）": "Twelve supporting stars",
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
      "2026 流月（节气月）": "2026 solar months",
      "大限 · 流年 · 流月": "Decades, years and months",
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
      "围绕命宫主星选择长期主题，用作品、证书或可复用流程累积专业信用。":
        "Build a portfolio around the main stars of your Life Palace.",
      先稳现金流: "Keep cash flow steady",
      "把收入、储蓄、保障分层管理，避免用单次机会替代长期计划。":
        "Plan income, savings and protection separately.",
      关系要有边界: "Set clear boundaries",
      "重要合作提前确认分工、时间与退出机制，善意与规则同时存在。":
        "Agree on roles, timing and how to end joint projects.",
      用节律养状态: "Find a routine",
      "固定睡眠、运动和复盘时间，长期稳定比短期冲刺更能放大好运。":
        "Make time for regular sleep, exercise and reflection.",
      "综合建议：以本命优势做长期主线，以大限观察阶段重点，以流年作为年度复盘坐标。涉及医疗、投资、婚姻和职业重大决策，请同时使用现实信息与专业意见。":
        "Use natal strengths for long-term goals, decade themes to set priorities and yearly readings to review progress.",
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
      请手动复制已选中的文本: "Copy the selected text manually",
      "日主与月令条文（附条件，未判为本盘适用）":
        "Day Master and month references (conditions may differ)",
      暂无满足条件的条文: "No matching text",
      "未找到，可手填经度": "Enter longitude manually",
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
      "命运之牌正在揭晓……": "Revealing your cards…",
      "六爻占卜完成！": "Six Lines ready",
      "紫微斗数命盘推算完成！": "Zi Wei chart ready",
      "计算中...": "Calculating…",
      "排盘中...": "Calculating…",
      "请先输入梦境关键词或描述。": "Enter a dream first.",
      "正在解读梦境…": "Reading your dream…",
      切换为当前档案: "Set as active",
      请填写有效的公历日期: "Enter a valid Gregorian date",
      请填写有效的农历日期: "Enter a valid lunar date",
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
      "今日运势（三柱估算）": "Today (three pillars)",
      "本局未见匹配的格局。": "No matching patterns.",
      "（寄干）": " (guest stem)",
      "（已变）": " (changed)",
      所问之事: "Your question",
      "（阳历）": "(Gregorian)",
      "。": ".",
      "空亡在民俗中有待落实之意。先查清哪些约定尚未确认，再安排下一步。":
        "A void suggests unfinished business. Confirm any open agreements before taking the next step.",
      "驿马常取变动之象。若涉及出行或交接，先核对时间、地点，给变化留些余地。":
        "The Horse suggests change. Check times and places, and allow room for adjustments.",
      "反吟常取反复之象。可以先小范围试行，再根据反馈调整。":
        "Fan Yin suggests reversals. Start with a small trial and use feedback to adjust.",
      "伏吟有回到原位之象。可先回看上次停在哪一步，确认条件有变化再推进。":
        "Fu Yin suggests repetition. Check where things stalled and what has changed.",
      "所问之宫见门迫，传统上取受制之象。可先找出限制进度的条件，逐项核实。":
        "Gate pressure suggests constraints. Identify and verify what is holding things up.",
      "符使同宫，传统上取力量集中之象。可先选定一件最要紧的事，明确由谁跟进。":
        "Both leaders share a palace. Choose one priority and agree who will follow up.",
      "符使分落两宫，可把目标和具体做法分开梳理，再核对两者是否一致。":
        "The leaders occupy different palaces. Check whether your approach fits your goal.",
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
      "无主星（借对宫）": "No major star (see opposite palace)",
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
      "可启用真太阳时；启用后经度必填。": "Enter longitude if you enable true solar time.",
      第二人给第一人: "B supports A",
      第一人给第二人: "A supports B",
      五行互补: "Element balance",
      日主生克与十神: "Day Masters and Ten Gods",
      跨盘刑冲合会害: "Cross-chart interactions",
      "甲方为第一人，乙方为第二人": "Person A is first, Person B second.",
      双向喜用覆盖: "Two-way support",
      单向喜用覆盖: "One-way support",
      双向互补: "Mutual support",
      单向互补: "One-way support",
      互补有限: "Limited support",
      无明显互补: "No clear support",
      年柱不详: "Year unknown",
      "体卦对用卦具有制约能力，主动推进可能伴随消耗": "The subject can shape events, at an energy cost.",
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
      "命宫主星组合较简，建议结合三方四正和流年四化综合判断。":
        "Few stars occupy the Life Palace. Read it with related palaces and annual transformations.",
      高匹配倾向: "High compatibility",
      需磨合倾向: "Needs adjustment",
      互补型系统: "Complementary",
      协同型系统: "Cooperative",
      羊刃格: "Yang Ren · Blade",
      十神分析: "Ten Gods",
      手动复制: "Copy manually",
      "综合评分 · 五行互补": "Overall element balance",
      "查看四柱十神（天干 / 地支主气）": "Ten Gods by pillar (stem / primary branch energy)",
      "按喜用根气双向计分，忌神可扣至负分。分数不代表关系成功率。":
        "Scores can be negative. They describe element balance, not the odds of a successful relationship.",
      "大限 · 步数无依": "Decade · Bu Shu Wu Yi",
      "流年 · 水上驾星": "Annual · Shui Shang Jia Xing",
      "原书未收录此梦。本地词库未找到相关条目，可换个关键词或请 AI 解读。":
        "No matching text. Try another Chinese keyword or use AI reading.",
      "请先在 AI 设置中选择 OpenAI 兼容接口，填写接口地址、API Key 和模型并保存，再点击「AI 解读」。也可以直接复制给 AI。":
        "In AI settings, save an OpenAI-compatible endpoint, key and model, or copy the prompt for AI.",
      天地: "Heaven and Earth",
      "帝旺之刃，刚决有力亦宜节制": "Resolve and self-control",
      "迁动奔波，利外出与变化": "Travel and change",
      "德才相济，须德秀同见方取": "Talent paired with virtue",
      "旬中空位，所临事项宜重落实": "Matters awaiting confirmation",
      "才艺思辨之象，也主独处": "Creativity and solitude",
      组织担当与统领之象: "Leadership and responsibility",
      "冲动风险之象，宜稳健行事": "Caution with impulses",
      "特殊干支标记，是否成格另论": "A special pillar marker",
      器用与生活福分之象: "Comfort and resources",
      "竞争与突发之象，宜守规则": "Rivalry and sudden changes",
      "谋虑敏锐，过度则易多思": "Insight and overthinking",
      "独立内敛之象，宜主动沟通": "Independence and reserve",
      "牵绊口舌之象，契约宜明": "Disputes and entanglements",
      "月令德星，主化解与宽厚": "Forbearance",
      "月令德星，主仁厚与助力": "Kindness and support",
      "十二长生之一，重感受与人际呈现": "Sensitivity and social expression",
      "帝旺之刃，刚决有力亦宜节制；查法：日干": "Resolve and self-control",
      "迁动奔波，利外出与变化；查法：年支/日支": "Travel and change",
      "德才相济，须德秀同见方取；查法：月令": "Talent paired with virtue",
      "旬中空位，所临事项宜重落实；查法：日柱旬空": "Matters awaiting confirmation",
      "才艺思辨之象，也主独处；查法：年支/日支": "Creativity and solitude",
      "组织担当与统领之象；查法：年支/日支": "Leadership and responsibility",
      "冲动风险之象，宜稳健行事；查法：年支/日支": "Caution with impulses",
      "特殊干支标记，是否成格另论；查法：日柱": "A special pillar marker",
      "器用与生活福分之象；查法：日干": "Comfort and resources",
      "竞争与突发之象，宜守规则；查法：年支/日支": "Rivalry and sudden changes",
      "谋虑敏锐，过度则易多思；查法：年支/日支": "Insight and overthinking",
      "独立内敛之象，宜主动沟通；查法：年支": "Independence and reserve",
      "牵绊口舌之象，契约宜明；查法：年支": "Disputes and entanglements",
      "月令德星，主化解与宽厚；查法：月令": "Forbearance",
      "月令德星，主仁厚与助力；查法：月令": "Kindness and support",
      "十二长生之一，重感受与人际呈现；查法：日干长生": "Sensitivity and social expression",
      "与今日同气，旺运添彩、提振精神": "Matches the day’s element.",
      "泄秀生财，宜社交表达、灵感创意": "Associated with expression and creativity.",
      "我克为财，谈钱议事可着此色": "Traditionally worn for business discussions.",
      "克泄今日之气，今日尽量少穿": "Traditionally less suited to the day.",
      出生时间不详: "Time unknown",
      时辰未知: "Time unknown",
      "填写生日，生成你的年度运势曲线": "Add your birthday to see a 12-month forecast?",
      "生成命盘名片需要先填写生日。现在填写？": "Add your birthday to create a chart card?",
      "确认清空全部历史记录？": "Clear all reading history?",
      档案已保存: "Profile saved",
      请选择出生小时: "Choose a birth hour",
      "时辰将记为不详。": "Time will be saved as unknown.",
      请核对农历年份: "Check the lunar year",
      该月没有这一天: "This day does not exist in the selected month",
      请选择出生小时或勾选时辰不详: "Select an hour or choose unknown",
      "时辰不详，紫微无法排盘。请补充出生时辰。": "Zi Wei requires a birth hour.",
      "合盘需要双方时辰，请补充第一人的出生时间。": "Enter Person A’s birth time to compare charts.",
      "合盘需要双方时辰，请补充第二人的出生时间。": "Enter Person B’s birth time to compare charts.",
      "八字排盘完成！": "BaZi chart ready",
      "合婚模型分析完成！": "Compatibility reading ready",
      "摇卦完成！": "Cast complete",
      "三枚铜钱旋转中…": "Tossing coins…",
      字: "Heads",
      背: "Tails",
      已保存到本机: "Saved locally",
      "保存失败，请导出笔记": "Save failed. Export your notes.",
      复制解读: "Copy reading",
      解读已复制: "Reading copied",
      重新生成: "Regenerate",
      请先上传照片: "Upload a photo first",
      请先上传或拍摄照片: "Upload or take a photo first",
      请至少上传一只手的照片: "Add at least one palm photo",
      请上传图片文件: "Choose an image",
      照片已上传: "Photo uploaded",
      "照片已就绪，点击下方按钮开始看面相": "Photo ready. Choose a reading below.",
      "请填写有效的公历日期和北京时间。": "Enter a valid Gregorian date and Beijing time.",
      "无法起局，请检查公历日期和北京时间。": "Check the chart date and Beijing time.",
      "请填写完整的出生日期！": "Enter a complete birth date.",
      "正在结合盘面生成解读…": "Preparing the reading…",
      历史已清空: "History cleared",
      "请输入姓名！": "Enter a name",
      "请输入中文姓名！": "Enter a Chinese name",
      "请输入完整姓名（至少2个汉字）！": "Enter at least two Chinese characters",
      请先完成排盘: "Calculate the chart first",
      "正在生成海报…": "Creating poster…",
      "正在生成命盘图…": "Creating chart…",
      "生成失败，请重试": "Could not create the image. Try again.",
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
      "🤖 大师正在端详…": "Reading…",
      "公历须在 1900–2100 年": "Gregorian date must fall in 1900–2100",
      "AI 设置已保存（仅存于本机）": "AI settings saved locally",
      "请前往 AI 设置，选择 OpenAI 兼容接口，填写有效的接口地址（Base URL）和 API Key 后保存。也可以直接使用「复制给 AI」。":
        "Save an OpenAI-compatible Base URL and API key in AI settings, or use Copy for AI.",
      "左手已就绪 ✓": "Left palm ready ✓",
      "右手已就绪 ✓": "Right palm ready ✓",
      日主与月令: "Day Master and month",
      "⚠ 出生地经度应在 -180 到 180 之间": "Longitude must be between −180 and 180.",
      "⚠ 使用真太阳时请填写 -180 至 180 的出生地经度":
        "True solar time requires a longitude between −180 and 180.",
      "正在生成 PDF…在打印窗口选择「另存为 PDF」": "Select Save as PDF in the print dialog.",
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
      "本年各月较为平均，无特别突出之月份。": "No month stands out this year.",
    },
    stars = {
      紫微: "Zi Wei",
      天机: "Tian Ji",
      太阳: "Tai Yang",
      武曲: "Wu Qu",
      天同: "Tian Tong",
      廉贞: "Lian Zhen",
      天府: "Tian Fu",
      太阴: "Tai Yin",
      贪狼: "Tan Lang",
      巨门: "Ju Men",
      天相: "Tian Xiang",
      天梁: "Tian Liang",
      七杀: "Qi Sha",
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
      火星: "Huo Xing",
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
      孤辰: "Gu Chen",
      天刑: "Tian Xing",
      龙池: "Long Chi",
      天月: "Tian Yue",
      空亡: "Kong Wang",
      红鸾: "Hong Luan",
      天才: "Tian Cai",
      封诰: "Feng Gao",
      月德: "Yue De",
      阴煞: "Yin Sha",
      八座: "Ba Zuo",
      天贵: "Tian Gui",
      天厨: "Tian Chu",
      天虚: "Tian Xu",
      恩光: "En Guang",
      华盖: "Hua Gai",
      旬空: "Xun Kong",
      天哭: "Tian Ku",
      天寿: "Tian Shou",
      台辅: "Tai Fu",
      天巫: "Tian Wu",
      天德: "Tian De",
      三台: "San Tai",
      破碎: "Po Sui",
      天喜: "Tian Xi",
      寡宿: "Gua Su",
      天伤: "Tian Shang",
      凤阁: "Feng Ge",
      天福: "Tian Fu",
      年解: "Nian Jie",
      天姚: "Tian Yao",
      截空: "Jie Kong",
      副旬: "Fu Xun",
      副截: "Fu Jie",
      大耗: "Da Hao",
    },
    meaning = {
      紫微: "Emperor",
      天机: "Strategist",
      太阳: "Sun",
      武曲: "Finance",
      天同: "Harmony",
      廉贞: "Integrity",
      天府: "Treasury",
      太阴: "Moon",
      贪狼: "Desire",
      巨门: "Great Gate",
      天相: "Minister",
      天梁: "Protector",
      七杀: "Seven Killings",
      破军: "Pioneer",
    };
  const cityNames = {
    北京: "Beijing",
    天津: "Tianjin",
    保定: "Baoding",
    唐山: "Tangshan",
    廊坊: "Langfang",
    张家口: "Zhangjiakou",
    承德: "Chengde",
    沧州: "Cangzhou",
    石家庄: "Shijiazhuang",
    秦皇岛: "Qinhuangdao",
    衡水: "Hengshui",
    邢台: "Xingtai",
    邯郸: "Handan",
    临汾: "Linfen",
    吕梁: "Lüliang",
    大同: "Datong",
    太原: "Taiyuan",
    忻州: "Xinzhou",
    晋中: "Jinzhong",
    晋城: "Jincheng",
    朔州: "Shuozhou",
    运城: "Yuncheng",
    长治: "Changzhi",
    阳泉: "Yangquan",
    乌兰察布: "Ulanqab",
    乌海: "Wuhai",
    兴安盟: "Hinggan",
    包头: "Baotou",
    呼伦贝尔: "Hulunbuir",
    呼和浩特: "Hohhot",
    巴彦淖尔: "Bayannur",
    赤峰: "Chifeng",
    通辽: "Tongliao",
    鄂尔多斯: "Ordos",
    锡林郭勒: "Xilingol",
    阿拉善盟: "Alxa",
    丹东: "Dandong",
    大连: "Dalian",
    抚顺: "Fushun",
    朝阳: "Chaoyang",
    本溪: "Benxi",
    沈阳: "Shenyang",
    盘锦: "Panjin",
    营口: "Yingkou",
    葫芦岛: "Huludao",
    辽阳: "Liaoyang",
    铁岭: "Tieling",
    锦州: "Jinzhou",
    阜新: "Fuxin",
    鞍山: "Anshan",
    吉林: "Jilin",
    四平: "Siping",
    延边: "Yanbian",
    松原: "Songyuan",
    白城: "Baicheng",
    白山: "Baishan",
    辽源: "Liaoyuan",
    通化: "Tonghua",
    长春: "Changchun",
    七台河: "Qitaihe",
    伊春: "Yichun",
    佳木斯: "Jiamusi",
    双鸭山: "Shuangyashan",
    哈尔滨: "Harbin",
    大兴安岭: "Daxing'anling",
    大庆: "Daqing",
    牡丹江: "Mudanjiang",
    绥化: "Suihua",
    鸡西: "Jixi",
    鹤岗: "Hegang",
    黑河: "Heihe",
    齐齐哈尔: "Qiqihar",
    上海: "Shanghai",
    南京: "Nanjing",
    南通: "Nantong",
    宿迁: "Suqian",
    常州: "Changzhou",
    徐州: "Xuzhou",
    扬州: "Yangzhou",
    无锡: "Wuxi",
    泰州: "Taizhou",
    淮安: "Huai'an",
    盐城: "Yancheng",
    苏州: "Suzhou",
    连云港: "Lianyungang",
    镇江: "Zhenjiang",
    丽水: "Lishui",
    台州: "Taizhou",
    嘉兴: "Jiaxing",
    宁波: "Ningbo",
    杭州: "Hangzhou",
    温州: "Wenzhou",
    湖州: "Huzhou",
    绍兴: "Shaoxing",
    舟山: "Zhoushan",
    衢州: "Quzhou",
    金华: "Jinhua",
    亳州: "Bozhou",
    六安: "Lu'an",
    合肥: "Hefei",
    安庆: "Anqing",
    宣城: "Xuancheng",
    宿州: "Suzhou",
    池州: "Chizhou",
    淮北: "Huaibei",
    淮南: "Huainan",
    滁州: "Chuzhou",
    芜湖: "Wuhu",
    蚌埠: "Bengbu",
    铜陵: "Tongling",
    阜阳: "Fuyang",
    马鞍山: "Ma'anshan",
    黄山: "Huangshan",
    三明: "Sanming",
    南平: "Nanping",
    厦门: "Xiamen",
    宁德: "Ningde",
    泉州: "Quanzhou",
    漳州: "Zhangzhou",
    福州: "Fuzhou",
    莆田: "Putian",
    钓鱼岛: "Diaoyudao",
    龙岩: "Longyan",
    上饶: "Shangrao",
    九江: "Jiujiang",
    南昌: "Nanchang",
    吉安: "Ji'an",
    宜春: "Yichun",
    抚州: "Fuzhou",
    新余: "Xinyu",
    景德镇: "Jingdezhen",
    萍乡: "Pingxiang",
    赣州: "Ganzhou",
    鹰潭: "Yingtan",
    东营: "Dongying",
    临沂: "Linyi",
    威海: "Weihai",
    德州: "Dezhou",
    日照: "Rizhao",
    枣庄: "Zaozhuang",
    泰安: "Tai'an",
    济南: "Jinan",
    济宁: "Jining",
    淄博: "Zibo",
    滨州: "Binzhou",
    潍坊: "Weifang",
    烟台: "Yantai",
    聊城: "Liaocheng",
    莱芜: "Laiwu",
    菏泽: "Heze",
    青岛: "Qingdao",
    三门峡: "Sanmenxia",
    信阳: "Xinyang",
    内黄: "Neihuang",
    南阳: "Nanyang",
    周口: "Zhoukou",
    商丘: "Shangqiu",
    安阳: "Anyang",
    平顶山: "Pingdingshan",
    开封: "Kaifeng",
    新乡: "Xinxiang",
    洛阳: "Luoyang",
    济源: "Jiyuan",
    漯河: "Luohe",
    濮阳: "Puyang",
    焦作: "Jiaozuo",
    许昌: "Xuchang",
    郑州: "Zhengzhou",
    驻马店: "Zhumadian",
    鹤壁: "Hebi",
    仙桃: "Xiantao",
    十堰: "Shiyan",
    咸宁: "Xianning",
    天门: "Tianmen",
    孝感: "Xiaogan",
    宜昌: "Yichang",
    恩施: "Enshi",
    武汉: "Wuhan",
    潜江: "Qianjiang",
    神农架: "Shennongjia",
    荆州: "Jingzhou",
    荆门: "Jingmen",
    襄阳: "Xiangyang",
    鄂州: "Ezhou",
    随州: "Suizhou",
    黄冈: "Huanggang",
    黄石: "Huangshi",
    娄底: "Loudi",
    岳阳: "Yueyang",
    常德: "Changde",
    张家界: "Zhangjiajie",
    怀化: "Huaihua",
    株洲: "Zhuzhou",
    永州: "Yongzhou",
    湘潭: "Xiangtan",
    湘西: "Xiangxi",
    益阳: "Yiyang",
    衡阳: "Hengyang",
    邵阳: "Shaoyang",
    郴州: "Chenzhou",
    长沙: "Changsha",
    东莞: "Dongguan",
    中山: "Zhongshan",
    云浮: "Yunfu",
    佛山: "Foshan",
    广州: "Guangzhou",
    惠州: "Huizhou",
    揭阳: "Jieyang",
    梅州: "Meizhou",
    汕头: "Shantou",
    汕尾: "Shanwei",
    江门: "Jiangmen",
    河源: "Heyuan",
    深圳: "Shenzhen",
    清远: "Qingyuan",
    湛江: "Zhanjiang",
    潮州: "Chaozhou",
    珠海: "Zhuhai",
    肇庆: "Zhaoqing",
    茂名: "Maoming",
    阳江: "Yangjiang",
    韶关: "Shaoguan",
    北海: "Beihai",
    南宁: "Nanning",
    崇左: "Chongzuo",
    来宾: "Laibin",
    柳州: "Liuzhou",
    桂林: "Guilin",
    梧州: "Wuzhou",
    河池: "Hechi",
    玉林: "Yulin",
    百色: "Baise",
    贵港: "Guigang",
    贺州: "Hezhou",
    钦州: "Qinzhou",
    防城港: "Fangchenggang",
    万宁: "Wanning",
    三亚: "Sanya",
    三沙: "Sansha",
    东方: "Dongfang",
    临高: "Lingao",
    乐东: "Ledong",
    五指山: "Wuzhishan",
    保亭: "Baoting",
    儋州: "Danzhou",
    定安: "Ding'an",
    屯昌: "Tunchang",
    文昌: "Wenchang",
    昌江: "Changjiang",
    海口: "Haikou",
    澄迈: "Chengmai",
    琼中: "Qiongzhong",
    琼海: "Qionghai",
    白沙: "Baisha",
    陵水: "Lingshui",
    重庆: "Chongqing",
    乐山: "Leshan",
    内江: "Neijiang",
    凉山: "Liangshan",
    南充: "Nanchong",
    宜宾: "Yibin",
    巴中: "Bazhong",
    广元: "Guangyuan",
    广安: "Guang'an",
    德阳: "Deyang",
    成都: "Chengdu",
    攀枝花: "Panzhihua",
    泸州: "Luzhou",
    甘孜: "Garze",
    眉山: "Meishan",
    绵阳: "Mianyang",
    自贡: "Zigong",
    资阳: "Ziyang",
    达州: "Dazhou",
    遂宁: "Suining",
    阿坝: "Aba",
    雅安: "Ya'an",
    六盘水: "Liupanshui",
    安顺: "Anshun",
    毕节: "Bijie",
    贵阳: "Guiyang",
    遵义: "Zunyi",
    铜仁: "Tongren",
    黔东南: "Qiandongnan",
    黔南: "Qiannan",
    黔西南: "Qianxinan",
    临沧: "Lincang",
    丽江: "Lijiang",
    保山: "Baoshan",
    大理: "Dali",
    德宏: "Dehong",
    怒江: "Nujiang",
    文山: "Wenshan",
    昆明: "Kunming",
    昭通: "Zhaotong",
    普洱: "Pu'er",
    曲靖: "Qujing",
    楚雄: "Chuxiong",
    玉溪: "Yuxi",
    红河: "Honghe",
    西双版纳: "Xishuangbanna",
    迪庆: "Deqin",
    山南: "Shannan",
    拉萨: "Lhasa",
    日喀则: "Shigatse",
    昌都: "Chamdo",
    林芝: "Nyingchi",
    那曲: "Nagqu",
    阿里: "Ngari",
    咸阳: "Xianyang",
    商洛: "Shangluo",
    安康: "Ankang",
    宝鸡: "Baoji",
    延安: "Yan'an",
    杨凌: "Yangling",
    榆林: "Yulin",
    汉中: "Hanzhong",
    渭南: "Weinan",
    西安: "Xi'an",
    铜川: "Tongchuan",
    临夏: "Linxia",
    兰州: "Lanzhou",
    嘉峪关: "Jiayuguan",
    天水: "Tianshui",
    定西: "Dingxi",
    平凉: "Pingliang",
    庆阳: "Qingyang",
    张掖: "Zhangye",
    武威: "Wuwei",
    甘南: "Gannan",
    白银: "Baiyin",
    酒泉: "Jiuquan",
    金昌: "Jinchang",
    陇南: "Longnan",
    果洛: "Golog",
    海东: "Haidong",
    海北: "Haibei",
    海南: "Hainan",
    海西: "Haixi",
    玉树: "Yushu",
    西宁: "Xining",
    黄南: "Huangnan",
    中卫: "Zhongwei",
    吴忠: "Wuzhong",
    固原: "Guyuan",
    石嘴山: "Shizuishan",
    银川: "Yinchuan",
    乌鲁木齐: "Urumqi",
    五家渠: "Wujiaqu",
    伊犁: "Ili",
    克州: "Kizilsu",
    克拉玛依: "Karamay",
    博尔塔拉: "Bortala",
    吐鲁番: "Turpan",
    和田: "Hotan",
    哈密: "Hami",
    喀什: "Kashgar",
    图木舒克: "Tumxuk",
    塔城: "Tacheng",
    巴音郭楞: "Bayingolin",
    昌吉: "Changji",
    石河子: "Shihezi",
    铁门关: "Tiemenguan",
    阿克苏: "Aksu",
    阿勒泰: "Altay",
    阿拉尔: "Aral",
    台中: "Taichung",
    台北: "Taipei",
    高雄: "Kaohsiung",
    香港: "Hong Kong",
    澳门: "Macao",
  };
  function cityName(v) {
    const k = v.split("·").at(-1).replace(/市$/, "");
    return Object.hasOwn(cityNames, k) ? cityNames[k] : v;
  }
  const key = "xuanxu.language",
    btn = document.getElementById("lang36"),
    html = document.documentElement,
    originalTitle = document.title;
  const originals = new WeakMap(),
    attributes = new WeakMap(),
    implicit = new WeakSet();
  const han = /[\u3400-\u9fff]/,
    stems = "甲乙丙丁戊己庚辛壬癸",
    branches = "子丑寅卯辰巳午未申酉戌亥";
  const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const num = (s) => "零一二三四五六七八九十".indexOf(s);
  const word = (k) => (Object.hasOwn(words, k) ? words[k] : k);
  const gz = (s) => word(s[0]) + "-" + word(s[1]);
  const starList = (s, detail = false) =>
    s
      .split("、")
      .map((x) =>
        stars[x] ? stars[x] + (detail && meaning[x] ? " (" + meaning[x] + ")" : "") : word(x),
      )
      .join(", ");
  const splitNames = (s) => s.split("、").map(word).join(", ");
  const qmNotes = {
    天蓬: "Canopy",
    天芮: "Illness",
    天冲: "Impulse",
    天辅: "Assistant",
    天禽: "Center",
    天心: "Heart",
    天柱: "Pillar",
    天任: "Duty",
    天英: "Brilliance",
    值符: "Chief",
    九天: "Nine Heavens",
    九地: "Nine Earths",
    太阴: "Moon",
    六合: "Harmony",
    白虎: "White Tiger",
    玄武: "Dark Warrior",
    螣蛇: "Serpent",
  };
  const qmGloss = (k) => word(k) + (qmNotes[k] ? " (" + qmNotes[k] + ")" : "");
  function qi(s, e) {
    let m;
    if (e.closest(".qm-cell")) {
      if (s === "天") return "H ";
      if (s === "地") return "E ";
      if (s === "马") return "Horse";
      if (e.matches(".qm-dir"))
        return { 东: "E", 西: "W", 南: "S", 北: "N", 东南: "SE", 西南: "SW", 东北: "NE", 西北: "NW" }[s];
    }
    if ((m = s.match(/^(.+)([上中下]元) · ([阴阳])遁(.)局$/)))
      return word(m[1]) + " · " + word(m[2]) + " cycle · " + word(m[3]) + " Dun " + num(m[4]);
    if ((m = s.match(/^(.+)　北京时间$/))) return m[1] + " · Beijing time";
    if ((m = s.match(/^(值符|值使)　(.+) ·$/)))
      return (m[1] === "值符" ? "Chief star · " : "Lead gate · ") + qmGloss(m[2]) + " ·";
    if ((m = s.match(/^四柱　(.+)\n节气　(.+) · (.+)　符头　(.+)\n时旬首　(.+) · 实宫(..)/)))
      return (
        "Four Pillars    " +
        m[1].split("　").map(gz).join("   ") +
        "\nSolar term    " +
        word(m[2]) +
        " · " +
        word(m[3]) +
        " cycle    Fu Tou · " +
        gz(m[4]) +
        "\nHour cycle head    " +
        gz(m[5]) +
        " " +
        word(m[5][2] || "") +
        " · Palace " +
        word(m[6]) +
        (s.endsWith("寄坤二") ? " (joins Kun 2)" : "")
      );
    if ((m = s.match(/^地(.) · 寄坤二$/))) return "Earth " + word(m[1]) + " · Kun 2";
    if ((m = s.match(/^禽随芮至(..)$/))) return "Qin with Rui in " + word(m[1]);
    if ((m = s.match(/^中五宫，地盘(.)。中五寄坤二，天禽携.随天芮转至(..)。/)))
      return (
        "Center 5 · Earth " +
        word(m[1]) +
        " joins Kun 2. Tian Qin follows Tian Rui to " +
        word(m[2]) +
        "."
      );
    if (
      (m = s.match(/^(..)宫 · (.+?) · (.)　八神(..)、九星(.+?)、八门(..)、天盘(.+?)、地盘(.)([^。]*)。/))
    ) {
      let labels = [
        word(m[1]),
        word(m[2]),
        word(m[3]),
        "Deity " + qmGloss(m[4]),
        "Star " + m[5].split("、").map(qmGloss).join(" + "),
        "Gate " + word(m[6]),
        "Heaven " + splitNames(m[7]),
        "Earth " + word(m[8]),
      ];
      for (let a of m[9].split("、"))
        if (a)
          labels.push(
            a.startsWith("值符")
              ? "Chief star"
              : a.startsWith("值使")
                ? "Lead gate"
                : (a.startsWith("空亡") ? "Void " : "Horse ") + [...a.slice(2)].map(word).join(" / "),
          );
      return (
        labels.join(" · ") +
        (s.includes("所问方位") ? " · Selected direction" : "") +
        (s.includes("本宫格局")
          ? "\nPatterns · " + s.split("本宫格局　")[1].split("、").map(pattern).join(", ")
          : "")
      );
    }
    if ((m = s.match(/^空亡　(.+)　驿马　(.+)$/)))
      return (
        "Void · " +
        m[1]
          .split("　")
          .map((x) => word(x[0]) + " in " + word(x.slice(1)))
          .join(", ") +
        "　Horse · " +
        word(m[2][0]) +
        " in " +
        word(m[2].slice(1))
      );
    if ((m = s.match(/^(问者 · 日干|所问 · 时干) (?:(..)遁)?(.) →$/)))
      return (
        (m[1][0] === "问" ? "Querent · Day stem " : "Question · Hour stem ") +
        (m[2] ? gz(m[2]) + " hides in " : "") +
        word(m[3]) +
        " →"
      );
    if ((m = s.match(/^方位旁参　(.+) →$/))) return "Direction · " + word(m[1]) + " →";
    if ((m = s.match(/^所问　(.+)$/s))) return "Question · " + m[1];
    if ((m = s.match(/^展开其余格局（(\d+)）$/))) return "More patterns (" + m[1] + ")";
    if (e.matches(".qm-tag")) {
      const [k, n] = s.split(" · ");
      return pattern(k) + (n ? " · " + word(n) : "");
    }
    if ((m = s.match(/^值符(..)落$/))) return "Chief star " + word(m[1]) + " in ";
    if ((m = s.match(/^，值使(..)落$/))) return ", lead gate " + word(m[1]) + " in ";
    if ((m = s.match(/^(..)与(..)同落$/))) return word(m[1]) + " and " + word(m[2]) + " share ";
    if (s === "。时干落") return ". Hour stem in ";
    if (s === "。日干与时干同在") return ". Day and hour stems in ";
    if ((m = s.match(/^，临(..)、(..)。(驿马在)?$/)))
      return " with " + word(m[1]) + " and " + qmGloss(m[2]) + ". " + (m[3] ? "Horse in " : "");
    if ((m = s.match(/^逢(.+)空。$/))) return " is void for " + [...m[1]].map(word).join(" and ") + ".";
  }
  function pattern(k) {
    return words[k] || (/^(.)击刑$|^(.)入墓$/.test(k) ? word(k[0]) + " · " + word(k.slice(1)) : word(k));
  }
  function zi(s, e) {
    let m;
    if (s === "命宫 · 命") return "Life Palace";
    if (stars[s])
      return (
        stars[s] + (meaning[s] && !e.closest(".ziwei-chart,svg,.ziwei-wheel") ? " · " + meaning[s] : "")
      );
    if (s.startsWith("辅：")) return "Aux · " + starList(s.slice(2));
    if (s.split("、").every((x) => stars[x])) return starList(s, !e.closest(".ziwei-chart,svg"));
    if ((m = s.match(/^(.)([二三四五六])局$/))) return word(m[1]) + " " + num(m[2]);
    if ((m = s.match(/^命宫：(.) · 身宫：(.)$/)))
      return "Life · " + word(m[1]) + " / Body · " + word(m[2]);
    if ((m = s.match(/^本年流年落 (..)（(.)）$/)))
      return "This year · " + word(m[1]) + " (" + word(m[2]) + ")";
    if ((m = s.match(/^，主星：(.+?)(；本年流年落|。)$/)))
      return ", stars · " + starList(m[1]) + (m[2] === "。" ? "." : ". This year in ");
    if ((m = s.match(/^(本命|\d+年流年)四化（(.)年）$/)))
      return (
        (m[1] === "本命" ? "Natal" : m[1].slice(0, 4) + " annual") +
        " transformations · " +
        word(m[2]) +
        " year"
      );
    if ((m = s.match(/^生年四化 · (.)年$/))) return "Birth year · " + word(m[1]) + " transformations";
    if ((m = s.match(/^大限四化 · (\d+)至(\d+)岁 · (.)干$/)))
      return "Decade transformations · Ages " + m[1] + "–" + m[2] + " · " + word(m[3]) + " stem";
    if ((m = s.match(/^(.+)　(化.)　(.+?)宫 · (.)$/)))
      return (
        starList(m[1]) +
        "　" +
        word(m[2]) +
        "　" +
        word(m[3] === "命" ? "命宫" : m[3]) +
        " · " +
        word(m[4])
      );
    if ((m = s.match(/^(化.) · (.+)$/))) return word(m[1]) + " · " + starList(m[2], true);
    if ((m = s.match(/^([禄权科忌])：(.+)$/))) return word("化" + m[1]) + " · " + starList(m[2]);
    if (/^[禄权科忌]..( [禄权科忌]..)*$/.test(s))
      return s
        .split(" ")
        .map((x) => word("化" + x[0]).split(" · ")[0] + " · " + starList(x.slice(1)))
        .join(", ");
    if ((m = s.match(/^(.+) · (吉|动|喜) · (.+)$/)))
      return starList(m[1]) + " · " + word(m[2]) + " · " + word(m[3]);
    if ((m = s.match(/^(?:(..)宫（)?([子丑寅卯辰巳午未申酉戌亥])宫）?$/)))
      return (m[1] ? word(m[1]) + " · " : "") + word(m[2]) + " palace";
    if ((m = s.match(/^当前虚岁\s*(\d+)，大限落在$/))) return ". Nominal age " + m[1] + ", decade in ";
    if ((m = s.match(/^当前虚岁(\d+)，大限顺逆为(.+?)。/)))
      return (
        "Nominal age " +
        m[1] +
        ". Decades run " +
        (m[2].includes("逆") ? "backward" : "forward") +
        ". Annual indications reflect traditional associations only."
      );
    if ((m = s.match(/^(\d+) 流月（节气月）$/))) return m[1] + " solar months";
    if ((m = s.match(/^月龄：(.+) 天 · 照明率：(.+)$/)))
      return "Moon age · " + m[1] + " days · " + m[2] + " illuminated";
    if ((m = s.match(/^月日黄经示意：(.+)$/))) return "Angular separation · " + m[1];
  }
  function calendar(s, e) {
    let m;
    if ((m = s.match(/^(\d+)月$/))) return months[m[1] - 1];
    if ((m = s.match(/^(\d{1,2})点（(.)时）$/))) return m[1] + ":00 (" + word(m[2]) + ")";
    if ((m = s.match(/^(\d{2})分$/))) return e.matches("option") ? m[1] : m[1] + " pts";
    if ((m = s.match(/^(.)时（([\d-]+)）$/))) return word(m[1]) + " (" + m[2] + ")";
    if ((m = s.match(/^(\d+)年\s*(\d+)月$/))) return months[m[2] - 1] + " " + m[1];
    if ((m = s.match(/^(闰)?(\d{4})\s*年\s*(\d+)\s*月\s*(\d+)\s*日( 周.)?$/)))
      return (
        (m[1] ? "Leap · " : "") +
        m[2] +
        "-" +
        m[3].padStart(2, "0") +
        "-" +
        m[4].padStart(2, "0") +
        (m[5] ? " · " + word(m[5].trim()) : "")
      );
    if ((m = s.match(/^(\d+)月(\d+)日(.*)$/)))
      return (
        months[m[1] - 1] + " " + m[2] + (m[3].startsWith(" · ") ? " · " + lunar(m[3].slice(3)) : m[3])
      );
    if ((m = lunar(s))) return m;
    if ((m = s.match(/^(..)日 · (.日)$/))) return gz(m[1]) + " · " + word(m[2]);
    if ((m = s.match(/^(..)年 (..)月 (..)日 \[属(.)\]$/)))
      return "Y " + gz(m[1]) + " · M " + gz(m[2]) + " · D " + gz(m[3]) + " · " + word(m[4]);
    if ((m = s.match(/^（阳历 (\d+) 月 (\d+) 日）还有$/)))
      return " (" + months[m[1] - 1] + " " + m[2] + ") in ";
    if ((m = s.match(/^(.+)（(\d+) 天后）$/))) return word(m[1]) + " in " + m[2] + " days";
    if ((m = s.match(/^冲(.)（(..)）$/))) return "Clash · " + word(m[1]) + " (" + gz(m[2]) + ")";
    if ((m = s.match(/^煞(.+)$/))) return "Avoid " + word(m[1]);
    if ((m = s.match(/^(.日)·(黑道凶日|黄道吉日)$/)))
      return word(m[1]) + " · " + (m[2][0] === "黑" ? "Unfavorable" : "Favorable");
    if ((m = s.match(/^最强时刻：(.+)$/)))
      return (
        "Peak hours · " +
        m[1]
          .replace(/(.)时\(([\d~]+)点\)/g, (_, k, h) => word(k) + " " + h.replace("~", "–"))
          .replaceAll("、", ", ")
      );
    if ((m = s.match(/^🎏 (\d+)年 二十四节气（精确时刻）$/))) return "Solar terms · " + m[1];
  }
  function lunar(s) {
    const m = s.match(
      /^(?:农历)?(闰)?([正冬腊一二三四五六七八九十]{1,2})月([初廿一二三四五六七八九十]{1,3})$/,
    );
    if (!m) return;
    return (
      "Lunar " +
      (m[1] ? "leap " : "") +
      ({ 正: 1, 十: 10, 十一: 11, 十二: 12, 冬: 11, 腊: 12 }[m[2]] || num(m[2])) +
      "/" +
      word(m[3])
    );
  }
  function bazi(s, e) {
    let m;
    if ((m = s.match(/^钟表：(.)时( \/ 真太阳：(.)时 ([\d:]+)(.*))?$/)))
      return (
        "Clock · " +
        word(m[1]) +
        (m[2]
          ? " / Solar · " + word(m[3]) + " " + m[4] + (m[5].includes("已变") ? " (changed)" : "")
          : "")
      );
    if ((m = s.match(/^(.)时时? · (.+)$/)))
      return (
        word(m[1]) +
        " hour · " +
        m[2].replace("真太阳时", "Solar").replace(/（(.)）/, (_, k) => " (" + word(k) + ")")
      );
    if (
      (m = s.match(
        /^钟表 ([\d:]+) ＋ 经度时差 (.+?) 分 ＋ 均时差 (.+?) 分 ＝ 真太阳时 ([\d:]+)（(.)时(.*)）$/,
      ))
    )
      return (
        "Clock " +
        m[1] +
        " · Longitude " +
        m[2] +
        " min · Equation of time " +
        m[3] +
        " min · Solar " +
        m[4] +
        " (" +
        word(m[5]) +
        (m[6].includes("已变") ? ", hour changed" : "") +
        ")"
      );
    if ((m = s.match(/^(.+)起，未到(.+)（(.+)）$/)))
      return word(m[1]) + " to " + word(m[2]) + " (" + m[3] + ")";
    if ((m = s.match(/^已记 (\d+\/\d+)$/))) return m[1] + " noted";
    if ((m = s.match(/^月令(.)，(.)当令。燥热支 (\d+)，寒湿支 (\d+)。$/)))
      return (
        "Month branch " +
        word(m[1]) +
        " favors " +
        word(m[2]) +
        ". Hot and dry branches · " +
        m[3] +
        ", cold and damp · " +
        m[4] +
        "."
      );
    if ((m = s.match(/^全局(.+)最旺，(.+)最弱，(.+)。$/)))
      return (
        "Strongest · " +
        splitNames(m[1]) +
        " · Weakest · " +
        splitNames(m[2]) +
        " · " +
        (m[3].includes("未明显")
          ? "No clear climate bias."
          : m[3].includes("燥热")
            ? "Hot and dry."
            : "Cold and damp.")
      );
    if ((m = s.match(/^命主 (.)(.) · (.+)$/)))
      return "Day Master · " + word(m[1]) + " " + word(m[2]) + " · " + word(m[3]);
    if ((m = s.match(/^用神 (.) · 喜神 (.) · 忌神 (.)$/)))
      return (
        "Useful · " + word(m[1]) + " / Favorable · " + word(m[2]) + " / Unfavorable · " + word(m[3])
      );
    if ((m = s.match(/^得令 · (.+)　得地 · (.+)$/)))
      return (
        "Season · " +
        (m[1].includes("不") ? "unsupported" : "supported") +
        " · Roots · " +
        (m[2] === "通根" ? "present" : "absent")
      );
    if ((m = s.match(/^得势 · 同党 ([\d.]+%) \/ 异党 ([\d.]+%)（.+）$/)))
      return "Support " + m[1] + " / drain " + m[2];
    if ((m = s.match(/^药 · 按(.+)取用，先看(.)，再看(.)能否相助。$/)))
      return (
        "For a " +
        word(m[1]).toLowerCase() +
        " chart, consider " +
        word(m[2]) +
        " first and " +
        word(m[3]) +
        " for support."
      );
    if ((m = s.match(/^专业旺衰分 (.+)$/))) return "Strength score " + m[1];
    if ((m = s.match(/^(\d+)个(..)$/))) return word(m[2]) + " × " + m[1];
    if ((m = s.match(/^· 偏弱：(.+)$/))) return "· Weaker · " + splitNames(m[1]);
    if ((m = s.match(/^调候 · (.)(.)生(.)月 · (.+)$/)))
      return (
        "Seasonal adjustment · " +
        word(m[1]) +
        " " +
        word(m[2]) +
        " in " +
        word(m[3]) +
        " month · " +
        word(m[4].slice(0, 2)) +
        " " +
        (m[4].endsWith("后") ? "passed" : "ahead")
      );
    if ((m = s.match(/^旺衰喜用　喜(.)，用(.)$/)))
      return "Balance · Favorable " + word(m[1]) + " · Useful " + word(m[2]);
    if ((m = s.match(/^(.)(.)生(.)月，.中(.)(.)（(..)）当令。$/)))
      return (
        word(m[1]) +
        " " +
        word(m[2]) +
        " born in " +
        word(m[3]) +
        " month. " +
        word(m[4]) +
        " " +
        word(m[5]) +
        " (" +
        word(m[6]) +
        ") rules the month."
      );
    if (e.id === "gj34-basis") {
      const t = s
        .replace(/本气(.)未透/g, (_, k) => "Primary stem " + word(k) + " is hidden")
        .replace(
          /本气(.)透([年月时、]+)干/g,
          (_, k, x) => "Primary stem " + word(k) + " appears in " + pos(x),
        )
        .replace(
          /(.)(.)（(..)）透([年月时、]+)干/g,
          (_, k, a, b, x) => word(k) + " " + word(a) + " (" + word(b) + ") appears in " + pos(x),
        )
        .replace(
          /取月令所藏的(.)(.)/g,
          (_, g, w) => "Use the hidden " + word(g) + " " + word(w) + " of the month",
        )
        .replace("本气透干优先", "The visible primary stem takes priority")
        .replace(
          "无可优先取用的透干，按本气取格",
          "No visible stem takes priority. Use the primary stem",
        )
        .replaceAll("。", ". ")
        .replaceAll("，", ", ");
      if (!han.test(t)) return t;
    }
    if ((m = s.match(/^(..) 大运（(.+)岁 · (.+)年） · 动态评分$/)))
      return gz(m[1]) + " cycle · Ages " + m[2] + " · " + m[3] + " · Score ";
    if (s === "· 用神在此运为") return " · Useful element stage · ";
    if ((m = s.match(/^· 实时用神由(.)偏向(.)$/)))
      return " · Shift from " + word(m[1]) + " toward " + word(m[2]);
    if ((m = s.match(/^用神偏移：(.)→(.)$/)))
      return "Useful element · " + word(m[1]) + " → " + word(m[2]);
    if ((m = s.match(/^(顺势·吉|冲动·慎|渐进·顺|守成·平) (\d+)分$/)))
      return word(m[1]) + " · " + m[2] + " pts";
    if (e.closest("#bazi-liunian-detail") && e.matches("small"))
      return s
        .split("；")
        .map((v) =>
          v
            .replace(
              /^三(合|会)(.)[局方]被引动$/,
              (_, a, b) => word(b) + (a === "合" ? " trine activated" : " meeting activated"),
            )
            .replace(/^天克地冲：(..)冲克(..)$/, (_, a, b) => gz(a) + " clashes with " + gz(b))
            .replace(/^岁运并临：(..)$/, (_, a) => "Year and cycle coincide · " + gz(a)),
        )
        .join(". ");
    if ((m = s.match(/^天干：(.+)$/))) return "Stem · " + word(m[1]);
    if ((m = s.match(/^支藏：(.+)$/)))
      return (
        "Hidden · " +
        m[1]
          .split(" ")
          .map((x) => word(x[0]) + " " + word(x.slice(1)))
          .join(", ")
      );
    if ((m = s.match(/^日主(.)（(.)），属(.)性。本命造$/)))
      return "Day Master · " + word(m[1]) + " (" + word(m[3]) + " " + word(m[2]) + "). Strength · ";
    if ((m = s.match(/^约 (\d+) 岁 (\d+) 个月起运 .+$/)))
      return "Starts at about " + m[1] + " years " + m[2] + " months. Ten Gods follow stem and branch.";
    if ((m = s.match(/^....·(.)排 · 起运约 (\d+) 岁 (\d+) 个月（(.+) 交运）$/)))
      return (
        (m[1] === "逆" ? "Reverse" : "Forward") +
        " · Starts at " +
        m[2] +
        " years " +
        m[3] +
        " months (" +
        m[4] +
        ")"
      );
    if ((m = s.match(/^(\d+)起$/))) return "From " + m[1];
    if ((m = s.match(/^(\d+[-–]\d+)岁$/))) return "Ages " + m[1];
    if ((m = s.match(/^与(原局|大运..)冲合 · (.+)$/)))
      return (m[1] === "原局" ? "Natal" : "Cycle " + gz(m[1].slice(2))) + " · " + fields(m[2]);
    if ((m = s.match(/^日主 (.)（(.)）· (.+)$/)))
      return "Day Master · " + word(m[1]) + " " + word(m[2]) + " · " + word(m[3]);
    if ((m = s.match(/^喜用倾向：(.+)$/))) return "Favorable · " + splitNames(m[1]);
  }
  function pos(x) {
    return x
      .split("、")
      .map((y) => word(y + "柱"))
      .join(" and ");
  }
  const compounds = [
    "天干",
    "地支",
    "日主",
    "用神",
    "喜神",
    "忌神",
    "时柱不详",
    "喜用",
    "忌避",
    "官杀",
    "印星",
    "食伤",
    "比劫",
    "财星",
    "官星",
    "日柱",
    "三柱估算",
    "个人流日",
    "年柱",
    "月柱",
    "时柱",
    "月建",
    "日辰",
    "旬空",
    "体克用",
    "用克体",
    "用生体",
    "体生用",
    "体用比和",
    "比肩",
    "劫财",
    "食神",
    "伤官",
    "偏财",
    "正财",
    "七杀",
    "正官",
    "偏印",
    "正印",
    "父母",
    "妻财",
    "子孙",
    "官鬼",
    "兄弟",
    "三合",
    "六合",
    "半合",
    "三会",
    "时柱不计",
    "年干",
    "日干",
    "时干",
    "空亡",
    "乾",
    "兑",
    "离",
    "震",
    "巽",
    "坎",
    "艮",
    "坤",
  ];
  const links = {
    乾: "Qian",
    兑: "Dui",
    离: "Li",
    震: "Zhen",
    巽: "Xun",
    坎: "Kan",
    艮: "Gen",
    坤: "Kun",
    合: "union",
    冲: "clash",
    破: "break",
    刑: "penalty",
    害: "harm",
    六合: "union",
    半合: "half trine",
    三合: "trine",
    三会: "meeting",
    时柱不计: "hour omitted",
    年干: "Year stem",
  };
  const term = new RegExp(
    compounds.join("|") +
      "|[" +
      stems +
      "][" +
      branches +
      "]|[" +
      stems +
      branches +
      "水木金火土阴阳冲合破刑害年月时身计体用印]",
    "gy",
  );
  function piece(x) {
    if (!han.test(x)) return x;
    if (Object.hasOwn(words, x)) return word(x);
    if (/^(\d{4})年$/.test(x)) return x.slice(0, -1);
    if (/^[\u4e00-\u9fff]时$/.test(x) && branches.includes(x[0])) return word(x[0]) + " hour";
    let out = [],
      i = 0;
    while (i < x.length) {
      term.lastIndex = i;
      let k = term.exec(x)?.[0];
      if (!k) return x;
      out.push(
        links[k] ||
          (k.length === 2 && stems.includes(k[0]) && branches.includes(k[1]) ? gz(k) : word(k)),
      );
      i += k.length;
    }
    return out.join(" ");
  }
  function fields(s) {
    const t = s.replace(/[\u3400-\u9fff]+/g, piece);
    return han.test(t)
      ? s
      : t
          .replaceAll("（", " (")
          .replaceAll("）", ")")
          .replaceAll("、", ", ")
          .replaceAll("：", " · ")
          .replaceAll("　", " · ");
  }
  const cgWords = {
    称骨算命: "Bone Weighing",
    四项骨重与歌诀: "Weights & verse",
    歌诀版本: "Verse table",
    男命: "Male",
    女命: "Female",
    带入当前档案: "Use current profile",
    称骨重: "Calculate",
    查表口径与歌诀出处: "Method and sources",
    "按农历年、月、日和时辰计重，闰月按同名月。男女骨重相同，歌诀分表。":
      "Weights use the lunar year, month, day and double hour. Leap months use the same weight as their regular month. Both tables use identical weights and separate verses.",
    "农历正月初一换年，零点换日。子时为 23:00 至次日 00:59。真太阳时按北京时间校正，跨日后重新换算农历。":
      "The year begins on Lunar New Year and the day changes at midnight. Zi runs from 23:00 to 00:59. True solar time adjusts Beijing time. If the date changes, the lunar date is recalculated.",
    "一两等于十钱。四项最高分别为十九、十八、十八、十六钱，合计七两一钱。女命表缺七两二钱，不借用男命歌诀。":
      "One liang equals ten qian. The maxima of 19, 18, 18 and 16 qian add up to 7 liang 1 qian. The female table lacks a verse for 7 liang 2 qian. No male verse is substituted.",
    "骨重表经 chxb/chenggu 与 Ficere/tianji 交叉核对。歌诀照录 chxb/chenggu 流传本，保留异文。白话为今译，仅供民俗文化交流。":
      "Weights checked against chxb/chenggu and Ficere/tianji. Original Chinese verses follow chxb/chenggu, including variant wording. Modern readings are for cultural interest only.",
    "称骨需要出生时辰，请补充出生时间。": "Enter a birth time to calculate the weight.",
    "请前往 AI 设置，选择 OpenAI 兼容接口，填写有效的接口地址（Base URL）和 API Key 后保存。也可以直接使用「复制给 AI」。":
      "In AI Settings, select an OpenAI-compatible service, enter a valid base URL and API key, then save. You can also use Copy for AI.",
    "正在结合盘面生成解读…": "Preparing your reading…",
    "认证失败（401），请在 AI 设置中检查 API Key。":
      "Authentication failed (401). Check the key in AI Settings.",
    "请求过于频繁或额度不足（429），请稍后重试或检查账户额度。":
      "Rate or quota limit reached (429). Try again later or check your quota.",
    "接口未返回有效的解读文本，请检查模型和接口格式。":
      "No reading returned. Check the model and response format.",
    "请求超时（45 秒），请稍后重试。": "Request timed out after 45 seconds. Try again later.",
    "接口响应不是有效的 JSON，请检查接口地址和模型。":
      "Invalid JSON response. Check the endpoint and model.",
    "连接失败，请检查密钥、余额和网络。": "Connection failed. Check your key, balance and network.",
    请输入经度或选择出生城市: "Enter a longitude or select a birth city.",
    "未找到城市，请手填经度": "City not found. Enter the longitude manually.",
    "暂无档案，可在「我的」中添加": "Add a profile in My Account first.",
    歌诀原文: "Original Chinese verse",
    白话解读: "In plain English",
    暂无对应歌诀: "No verse in this table",
    "旧时歌诀仅供民俗娱乐参考，骨重不能衡量个人价值或预测人生。":
      "For cultural interest only. These weights cannot determine personal worth or predict a life.",
  };
  function translate(s, e) {
    if (e.dataset.cgEn) return e.dataset.cgEn;
    if (e.closest(".cg-verse")) return s;
    if (
      Object.hasOwn(cgWords, s) &&
      e.closest("#panel-chenggu,#more-grid,#history-list-content,#toast-container")
    )
      return cgWords[s];
    if (s.startsWith("接口请求失败（HTTP ") && e.closest("#panel-chenggu"))
      return (
        "Request failed (HTTP " +
        s.split("HTTP ")[1].split("）")[0] +
        "). Check the endpoint and model or try again later."
      );
    const cgSummary = s.match(/^(男命|女命) · ([一二三四五六七])两(?:([一二三四五六七八九])钱)?$/);
    if (cgSummary && e.closest("#history-list-content"))
      return (
        cgWords[cgSummary[1]] +
        " · " +
        Chenggu.format(10 * num(cgSummary[2]) + (cgSummary[3] ? num(cgSummary[3]) : 0), "en")
      );
    if (!han.test(s)) return s;
    let m, t;
    if (e.closest("#panel-qimen") && (t = qi(s, e))) return t;
    if (e.closest("#panel-bazi") && s === "沐浴") return "Mu Yu · Bath";
    if (e.closest("#panel-ziwei") && s === "命宫 · 命") return "Life Palace";
    if (e.closest("#panel-ziwei") && s === "当前大限落") return "Current decade in ";
    if (e.closest("#panel-ziwei") && s === "本盘命宫在") return "Life Palace in ";
    if (e.closest("#panel-ziwei") && s === "，身宫在") return ", Body Palace in ";
    if (e.closest("#panel-ziwei") && s === "，属") return ", cycle · ";
    if (e.closest("#panel-ziwei") && s === "，本年流年宫为") return ", annual palace · ";
    if (e.closest("#panel-ziwei") && s === "，主星：") return ", stars · ";
    if (e.closest("#panel-ziwei") && (t = zi(s, e))) return t;
    if (e.matches("#list27 .line27 b,#list27 .box26 p,.pc-info") && !words[s]) {
      const parts = s.split(" · ");
      if (parts.length > 2 && /\d{4}-\d\d-\d\d/.test(s))
        parts[parts.length - 1] = cityName(parts.at(-1));
      return parts
        .join(" · ")
        .replace(/^档案 (\d+)/, "Profile $1")
        .replace(/(^| · )(男|女)(?= · |$)/, (_, p, k) => p + word(k))
        .replace("时辰不详", "Time unknown");
    }
    if (e.matches(".c-sub") && word(s).startsWith("Month ")) return word(s).replace("Month ", "M");
    if (e.closest("#board25") && "一二三四五六".includes(s)) return String(num(s));
    if (e.closest("#hp26") && ["第一人", "第二人"].includes(s))
      return s === "第一人" ? "Person 1" : "Person 2";
    if (e.closest("#panel-hepan") && s === "日") return "Day";
    if ((m = s.match(/^查看更多（余 (\d+) 条）$/))) return "Show more (" + m[1] + " left)";
    if ((m = s.match(/^(?:变卦|本卦) · (.+?)　(..?)宫属(.) · (.+)$/)))
      return (
        word(s.slice(0, 2)) +
        " · " +
        word(m[1]) +
        " / " +
        word(m[2]) +
        " palace · " +
        word(m[3]) +
        " / " +
        word(m[4])
      );
    if ((m = s.match(/^(.+?) · 静卦，无变爻$/))) return word(m[1]) + " · No changing lines";
    if ((m = s.match(/^(.+)型系统（(.+)）$/))) return m[2];
    if ((m = s.match(/^(-?[\d.]+) 分$/))) return m[1] + " pts";
    if ((m = s.match(/^(.+) · 断语$/))) return word(m[1]) + " · Reading";
    if ((m = s.match(/^真太阳时 (.+)$/))) return "Solar time · " + m[1];
    if ((m = s.match(/^(.+)看(.+)([年月日时])柱 · (..) \/ (..)$/)))
      return (
        word(m[1]) +
        " → " +
        word(m[2]) +
        " " +
        word(m[3] + "柱") +
        " · " +
        word(m[4]) +
        " / " +
        word(m[5])
      );
    if ((m = s.match(/^(.+) · (.+) · (.+)大限$/)))
      return (
        piece(m[1]) +
        " · " +
        m[2].replace(/命宫(.)/, (_, k) => "Life in " + word(k)) +
        " · " +
        word(m[3].replace("当前", "")) +
        " decade"
      );
    if ((m = s.match(/^刑冲合会害 · (.+)$/))) return "Interactions · " + fields(m[1]);
    if ((m = s.match(/^神煞 · (.+)$/))) return "Symbolic stars · " + splitNames(m[1]);
    if ((m = s.match(/^十神（除日干，含藏干）· (.+)$/)))
      return "Ten Gods (including hidden stems) · " + fields(m[1]);
    if ((m = s.match(/^格局 · (.+?) · (.+?)。/)))
      return "Pattern · " + word(m[1]) + " · " + word(m[2]) + ". " + s.slice(m[0].length);
    if ((m = s.match(/^病 · (.+)$/)))
      return (
        "Challenges · " +
        m[1]
          .split("；")
          .map((v) =>
            v
              .replace(/^忌神(.)当令$/, (_, a) => "Unfavorable " + word(a) + " rules the month")
              .replace(/^用神(.)居最弱$/, (_, a) => "Useful " + word(a) + " is weakest")
              .replace(/^刑冲害见(.+)$/, (_, a) => fields(a)),
          )
          .join(". ")
      );
    if ((m = s.match(/^([\d]+)月（(..)，(.+)$/)))
      return s
        .replace(/。$/, "")
        .split("；")
        .map((x) =>
          x.replace(
            /^(\d+)月（(..)，(.+)）$/,
            (_, n, g, d) =>
              months[n - 1] +
              " (" +
              gz(g) +
              ") · " +
              ({
                相对偏顺: "relatively smooth",
                相对偏滞: "relatively slow",
                "流月引动喜用，气场上扬": "supportive month",
                "流月触忌神，宜守不宜进": "proceed cautiously",
                "运势起落较大，易生变动转折": "possible turning point",
              }[d] || d),
          ),
        )
        .join(". ");
    if ((m = s.match(/^([\d.]+°E) · 经度时差 (.+) 分$/))) return m[1] + " · Offset " + m[2] + " min";
    if ((m = s.match(/^该年无闰(\d+)月$/))) return "No leap month " + m[1] + " in this year";
    if ((m = s.match(/^第(\d+)爻 · (\d+)字$/))) return "Line " + m[1] + " · Heads " + m[2];
    if ((m = s.match(/^第(\d+)爻：(.+)$/))) return "Line " + m[1] + " · " + word(m[2]);
    if ((m = s.match(/^姓名评分：(\d+)分 \((.+)\)$/)))
      return "Score · " + m[1] + " (" + word(m[2]) + ")";
    if ((m = s.match(/^甲方(.)..×乙方(.)..\((.+)\)$/)))
      return (
        "A " +
        word(m[1] + "柱") +
        " " +
        gz(s.slice(3, 5)) +
        " × B " +
        word(m[2] + "柱") +
        " " +
        gz(s.slice(9, 11)) +
        " (" +
        splitNames(m[3]) +
        ")"
      );
    if ((m = s.match(/^(第.人) (.)(.) · (.+?)，视对方为(..)。$/)))
      return (
        word(m[1]) +
        " · " +
        word(m[2]) +
        " " +
        word(m[3]) +
        " · " +
        word(m[4]) +
        " · Partner as " +
        word(m[5])
      );
    if (
      (m = s.match(
        /^....·(.)排 · 起运约 (\d+) 岁 (\d+) 个月（(.+) 交运） · 当前约 (\d+) 岁（点击大运查看流年）$/,
      ))
    )
      return (
        (m[1] === "逆" ? "Reverse" : "Forward") +
        " · Starts at " +
        m[2] +
        " years " +
        m[3] +
        " months (" +
        m[4] +
        "). Age " +
        m[5] +
        ". Select a decade for annual readings."
      );
    if ((m = s.match(/^A方（.方） 与 B方（.方） 的关系匹配度为$/)))
      return "Compatibility between A and B · ";
    if (e.matches(".qm-mark") && s === "马") return "Horse";
    if (e.matches(".gc-name,.tl-tx,.cc-name"))
      return (
        {
          紫微斗数: "Zi Wei",
          奇门遁甲: "Qi Men",
          周公解梦: "Dreams",
          梅花易数: "Mei Hua",
          看面相: "Face reading",
          手相解读: "Palm reading",
          八字合婚: "BaZi match",
          合盘: "Pair charts",
        }[s] || word(s)
      );
    if (e.matches(".c-sub") && s === "圣诞节") return "Xmas";
    if (e.matches(".c-sub") && s === "平安夜") return "Eve";
    if (Object.hasOwn(words, s)) return word(s);
    if ((t = calendar(s, e))) return t;
    if ((t = bazi(s, e))) return t;
    if ((m = s.match(/^本月 (\d+) 天 · 连续 (\d+) 天$/))) return m[1] + " days · Streak " + m[2];
    if ((m = s.match(/^本月已打卡 (\d+) 天，连续 (\d+) 天/)))
      return m[1] + " days this month · " + m[2] + " in a row";
    if ((m = s.match(/^今日已抽：(.+)$/))) return "Drawn · " + word(m[1]);
    if ((m = s.match(/^已记 (\d+)\/6$/))) return m[1] + "/6 notes";
    if ((m = s.match(/^点选 (\d+) 张$/)))
      return " Pick " + m[1] + " card" + (m[1] === "1" ? "" : "s") + " ";
    if ((m = s.match(/^\/ (\d+) 张$/))) return "/ " + m[1];
    if ((m = s.match(/^第 (\d+) 周$/))) return "Week " + m[1];
    if ((m = s.match(/^(\d+)\s*分$/))) return m[1] + " pts";
    if ((m = s.match(/^(\d+)画 · (.)$/))) return m[1] + " strokes · " + word(m[2]);
    if ((m = s.match(/^([AB])方（.方）（属(.)）$/))) return "Partner " + m[1] + " · " + word(m[2]);
    if ((m = s.match(/^(相合|同支|冲刑害破)结构（(\d+)）$/)))
      return (
        { 相合: "Combinations", 同支: "Shared branches", 冲刑害破: "Conflicts" }[m[1]] +
        " (" +
        m[2] +
        ")"
      );
    if ((m = s.match(/^(.+起卦法) · (.)时 · 第(\d+)爻动$/)))
      return word(m[1]) + " · " + word(m[2]) + " hour · Moving line " + m[3];
    if ((m = s.match(/^综合解读（关于"(.+)"）$/)))
      return "Reading · " + (m[1] === "所问之事" ? "Your question" : m[1]);
    if ((m = s.match(/^相关原文 · 《周公解梦》(\d+) 条( · 《梦列》(\d+) 则)?$/)))
      return "Zhou Gong · " + m[1] + " matches" + (m[3] ? " · Meng Lie · " + m[3] : "");
    if ((m = s.match(/^(\S+)\s+(.+)$/u)))
      if (!han.test(m[1]) && words[m[2]]) return m[1] + " " + word(m[2]);
    if ((m = s.match(/^(.+?)(?: ·)? (\d+[-–]\d+)岁( ◀)?$/)))
      return word(m[1]) + " · Ages " + m[2] + (m[3] || "");
    if (/^(当前 · )?\d{4}年 /.test(s)) s = s.replace("年 ", " ");
    return fields(s);
  }
  // v4.8 八字结果旧版未覆盖的术语和动态证据，按文本节点切换，沿用 originals 还原。
  const gloss48 = {
    文章学识与名誉之象: "Writing, scholarship and recognition",
    "用神不透干且无根，力量不足": "The useful element has neither a visible stem nor a root.",
    "辛金夏月火炎金燥且原局全无壬癸，壬水淘洗降温为当前调候急需":
      "Summer Xin Metal with hot Fire and no Ren or Gui. This seasonal reading prioritizes cooling Ren Water.",
    "填写出生信息后，这里将显示四柱和五行。": "Enter birth details to see the pillars and elements.",
    阴差阳错: "Yin–Yang mismatch",
    十恶大败: "Ten Defeats",
    "桃花（咸池）": "Peach Blossom",
    勾绞: "Entanglement",
    "月令财星耗身，失令": "Wealth in the month draws on the Day Master.",
    日主无根: "The Day Master has no branch root.",
    "金水偏寒，宜火调候": "Cold Metal and Water suggest warming Fire.",
    用神中等: "Moderate useful element",
    "用神仅藏于地支，力量中等": "Hidden in branches only, with moderate strength.",
    "聪敏好学，利文字与表达": "Learning, writing and expression",
    食禄与生活品位之象: "Food and enjoyment",
    学习领悟与专门技艺之象: "Learning and specialist skills",
    "人缘魅力之象，宜守关系边界": "Social attraction and personal boundaries",
    "贵人扶助，遇事多得转圜": "Help from others",
    "悟性敏锐，喜钻研玄理": "Insight and inquiry",
    喜庆姻缘与人际和合之象: "Partnership and harmony",
    "传统日柱标记，关系沟通宜清楚": "Day marker for clear communication",
    "医药、照护与恢复之象": "Care and recovery",
    "日主当令，得月令之旺": "The season supports the Day Master.",
    "月令根遇冲，力有折损": "A clash weakens the month root.",
    "月令杂气土旺（未透他格）": "Mixed month with strong Earth and no other visible pattern",
    半合助身: "A partial combination supports the Day Master.",
    "局燥，喜金水调候润通": "A dry chart calls for Metal and Water.",
    用神有力: "Strong useful element",
    "用神透干且通根，得地有力": "Visible and rooted.",
    "临官得禄，重实践与自立": "Practice and independence",
    "传统日柱标记，财务承诺宜谨慎": "Day marker for caution with financial commitments",
    原局各柱之间无明显刑冲合会害: "No major natal branch interactions.",
    "守信重责，利章印与管理": "Trust, duty and management",
    "清静晚熟之象，宜经营关系": "Solitude and gradual relationship building",
    "月令食伤泄身，失令": "Output in the month drains the Day Master.",
    "火土偏燥，宜金水调候": "Dry Fire and Earth suggest Metal and Water.",
    三合成局助身: "A trine supports the Day Master.",
    "杀印相生，化杀为权": "Resource channels Seven Killings into authority.",
    "刚决有担当，宜以纪律化锋芒": "Resolve balanced by discipline",
    喜悦庆合之象: "Joy and union",
    "官杀重而无印，压力大": "Strong Authority without Resource suggests pressure.",
    "寒湿，喜火调候暖局": "Fire warms a cold, damp chart.",
    用神有根但未充分透干: "Rooted but not fully visible.",
  };
  function english48(s, e, v) {
    if (gloss48[s]) return gloss48[s];
    if (v && !han.test(v)) return v;
    const chart = window.BAZI_STATE;
    if (!chart) return v;
    const { xy: x, geju: p, dayName: g, monthPillar: m } = chart,
      pat = gloss48[p.name] || word(p.name),
      use = word(x.yongShen),
      day = word(g),
      month = word(m.zhi);
    if (s.startsWith("钟表 "))
      return s
        .replace("钟表", "Clock")
        .replace("经度时差", "longitude")
        .replace("均时差", "equation of time")
        .replaceAll(" 分", " min")
        .replace("真太阳时", "solar time")
        .replace(
          /（(.)时(.*?)）.*/,
          (_, z, a) =>
            " (" + word(z) + (a.includes("已变") ? ", hour changed" : "") + "). Day boundary at 23:00.",
        );
    if (s.startsWith("格局 ·"))
      return (
        "Pattern · " +
        pat +
        " · " +
        word(p.chengBai) +
        ". " +
        day +
        " in " +
        month +
        " month. Primary stem " +
        word(DZ_CG[m.zhi][0]) +
        (p.selectedStem
          ? ". Selected stem " + word(p.selectedStem) + " · " + word(getShiShen(g, p.selectedStem))
          : "")
      );
    if (s.startsWith("药 ·"))
      return (
        "Balance · " +
        word(x.strengthName) +
        ". Start with " +
        use +
        ", then consider support from " +
        word(x.xiShen) +
        (s.includes("复核") ? ". A combination may not resolve a clash." : ".")
      );
    if (s.startsWith("《穷通宝鉴》"))
      return (
        "Qiong Tong Bao Jian · " +
        day +
        " in " +
        month +
        " month. Stems discussed in the seasonal passage · " +
        [
          ...new Set(
            s
              .split("　")
              .pop()
              .match(/[甲乙丙丁戊己庚辛壬癸]/g) || [],
          ),
        ]
          .map(word)
          .join(", ")
      );
    if (s.startsWith("本盘参看") || (e.closest("#climate25") && /^[甲乙丙丁戊己庚辛壬癸].生.月/.test(s)))
      return (
        "Chart comparison · " +
        [
          ...new Set(
            s
              .split("　")
              .pop()
              .match(/[甲乙丙丁戊己庚辛壬癸]/g) || [],
          ),
        ]
          .map(
            (k) =>
              word(k) +
              " (" +
              (chart.basePillars.some((a) => a.gan === k)
                ? "visible"
                : chart.basePillars.some((a) => DZ_CG[a.zhi].includes(k))
                  ? "hidden"
                  : "absent") +
              ")",
          )
          .join(", ")
      );
    if (s.includes("象征") && s.includes("补足"))
      return (
        word(s[0]) +
        " · " +
        {
          金: "resolve and order",
          木: "growth and kindness",
          火: "warmth and expression",
          水: "adaptability and reflection",
          土: "steadiness and trust",
        }[s[0]]
      );
    if (s.startsWith("日常可"))
      return {
        金: "Order, simple objects and white tones.",
        木: "Plants, reading and green tones.",
        火: "Daylight, expression and warm colors.",
        水: "Quiet reflection and blue tones.",
        土: "Practical routines and earthy tones.",
      }[x.yongShen];
    if (s.startsWith("原局用神"))
      return (
        use +
        " · " +
        (s.includes("受制")
          ? "Constrained. Take gradual steps and review cycles for roots."
          : s.includes("中等")
            ? "Moderate strength. Keep adjustments modest."
            : "Strong. Consider a longer-term direction.")
      );
    if (s.includes("起运约"))
      return (
        (s.includes("逆排") ? "Reverse" : "Forward") +
        " · Cycle starts " +
        (s.match(/[0-9]{4}-[0-9]+-[0-9]+/) || [""])[0] +
        " · Current age " +
        (s.match(/当前约 (\d+)/) || [])[1] +
        " · Select a cycle for years"
      );
    if (
      e.closest("#bazi-geju-desc") ||
      s.includes("月令初取") ||
      s.includes("日主禄位") ||
      s.includes("日主阳刃位")
    ) {
      let marker = p.selectedStem || DZ_CG[m.zhi][0];
      return (
        pat +
        " · " +
        word(p.chengBai) +
        " · " +
        word(marker) +
        " (" +
        word(getShiShen(g, marker)) +
        ") " +
        (chart.basePillars.some((a, i) => i !== 2 && a.gan === marker)
          ? "appears on a stem"
          : "is hidden in the month branch") +
        ". " +
        (s.includes("透干有根")
          ? "Visible with a root."
          : s.includes("救应")
            ? "Check hidden or distant support."
            : s.includes("虽透")
              ? "Check root clashes, seasonal control and binding."
              : s.includes("阳刃位")
                ? "The month is the Day Master’s Yang Blade."
                : s.includes("禄位")
                  ? "The month is the Day Master’s Lu."
                  : s.includes("特殊格")
                    ? "Special pattern takes precedence."
                    : s.includes("财星承接")
                      ? "Wealth receives Output. Check for Resource or Authority interference."
                      : "") +
        (s.includes("合而未化") ? " Combination without transformation." : "")
      );
    }
    if (!/^(神煞 ·|病 ·|刑冲合会害 ·|[子丑寅卯辰巳午未申酉戌亥]{2})/.test(s)) return v;
    const dict = {
      ...gloss48,
      "未见明显触发项，可复核": "Review ",
      "的影响。": ".",
      涉及用神本气的干支有: "Links to the useful element ",
      居最旺: " is strongest",
      忌神: "Adverse ",
      自刑: " self-penalty",
      三合: " trine ",
      三会: " meeting ",
      半合: " partial combination ",
      六合: " combination ",
      南方: "south ",
      北方: "north ",
      东方: "east ",
      西方: "west ",
      局: " group",
      合: " combination ",
      刑: " penalty",
      冲: " clash",
      害: " harm",
      破: " break",
      旺: " strong",
      弱: " weak",
      "、": ", ",
      "，": ", ",
    };
    let r = v || s;
    for (let k of Object.keys(dict)) if (r.includes(k)) r = r.replaceAll(k, dict[k]);
    return r
      .replace(/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥金木水火土]/g, (k) => " " + word(k))
      .replace(/ +/g, " ");
  }
  let en = false;
  function textNode(n) {
    const e = n.parentElement;
    if (
      !e ||
      e.closest(
        "#syn26 .hp-view,#board25,#ly-topic,#ly-note,#mh-board,#qm-result .qm-layout,#qm-asked,#qm-summary,#qm-stamp,#qm-leaders,#qm-basis",
      ) ||
      e.matches("#dream-list p") ||
      !han.test(n.data) ||
      e.closest(
        "style,script,noscript,textarea,datalist,#lang36,#choices,#directory,#dock,#brand,#draw,#todayTitle,#disclosure,.en36-note,[contenteditable],#dream-list blockquote span,#dream-list h3,.ai-answer[data-ai-generated]",
      ) ||
      (e.closest(".ai-answer") &&
        !e.closest(
          "#panel-chenggu,#panel-bazi,#panel-liuyao,#panel-meihua,#panel-qimen,#panel-hepan,#panel-huangli,#daily24",
        ))
    )
      return;
    const raw = n.data,
      core = raw.trim(),
      v =
        e.dataset.en38 ||
        (e.closest("#panel-bazi") && !e.closest("input,textarea,[contenteditable]")
          ? english48(core, e, translate(core, e))
          : translate(core, e));
    if (!v || v === core) return;
    if (e.matches("option:not([value])")) {
      implicit.add(e);
      e.value = e.value;
    }
    const translated = raw.replace(core, () => v);
    originals.set(n, { raw: raw, translated: translated });
    n.data = translated;
  }
  const attrNames = ["placeholder", "aria-label", "alt", "title"];
  function attrs(e) {
    if (e.matches("datalist option") && !attributes.has(e)) {
      const old = e.getAttribute("label"),
        hasCity = e.value.includes("·");
      const label = hasCity ? cityName(e.value) + (old ? " · " + old : "") : cityName(old || "");
      if (label && label !== old) {
        attributes.set(e, { label: [old, label] });
        e.setAttribute("label", label);
      }
    }
    for (const k of attrNames) {
      const s = e.getAttribute(k);
      if (!s || !han.test(s)) continue;
      const t = translate(s, e);
      if (!t || t === s) continue;
      if (!attributes.has(e)) attributes.set(e, {});
      attributes.get(e)[k] = [s, t];
      e.setAttribute(k, t);
    }
  }
  function walk(root) {
    if (!root.isConnected) return;
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    attrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n; (n = w.nextNode());) n.nodeType === 3 ? textNode(n) : attrs(n);
  }
  function restore() {
    document.querySelectorAll(".en36-note").forEach((x) => x.remove());
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      let a = originals.get(n);
      if (a && a.translated === n.data) n.data = a.raw;
      originals.delete(n);
      if (attributes.has(n)) {
        for (let [k, [s, t]] of Object.entries(attributes.get(n)))
          if (n.getAttribute(k) === t) {
            if (s === null) n.removeAttribute(k);
            else n.setAttribute(k, s);
          }
        attributes.delete(n);
      }
      if (implicit.has(n)) {
        n.removeAttribute("value");
        implicit.delete(n);
      }
    }
  }
  const $ = (selector) => document.querySelector(selector);
  function note(host, body, place = "afterend") {
    if (!host || !host.textContent.trim()) return;
    let id = "en36-" + (host.id || host.closest(".tab-panel")?.id || "info");
    let n = document.getElementById(id);
    if (!n) {
      n = document.createElement("aside");
      n.className = "en36-note";
      n.id = id;
      host.insertAdjacentElement(place, n);
    }
    let content =
      "English summary · " +
      body +
      (host.id === "huangli-detail" || host.id === "bazi-pillars"
        ? ""
        : " Extended commentary remains in Chinese.");
    if (n.textContent !== content) n.textContent = content;
  }
  function summaries() {
    const chart = window.BAZI_STATE;
    if ($("#bazi-pillars .pillar-box") && chart?.xy) {
      const { dayName: g, xy: x, geju: p } = chart;
      const pillars = chart.basePillars.map((a) => gz(a.gan + a.zhi)).join(" · ");
      note(
        $("#bazi-pillars"),
        pillars +
          ". Day Master " +
          word(g) +
          " (" +
          word(TG_WX[g]) +
          ") is " +
          word(x.strengthName).toLowerCase() +
          ". Useful element · " +
          word(x.yongShen) +
          ". Favorable · " +
          word(x.xiShen) +
          ". Unfavorable · " +
          word(x.jiShen) +
          ". Pattern · " +
          (gloss48[p.name] || word(p.name)) +
          " (" +
          word(p.chengBai) +
          ").",
      );
    }
    const cells = $("#ziwei-content .result-grid");
    if (cells) {
      const vals = Array.from(cells.querySelectorAll(".value"), (x) => x.textContent);
      const life = Array.from(document.querySelectorAll(".ziwei-chart>div")).find((x) =>
        x.firstElementChild?.textContent.includes("Life Palace"),
      );
      const names = life?.children[2]?.textContent
        .split(", ")
        .map((k) => {
          let zh = Object.keys(stars).find((z) => stars[z] === k);
          return meaning[zh] ? k + " (" + meaning[zh] + ")" : k;
        })
        .join(", ");
      note(
        cells,
        "Life and Body palaces · " +
          vals[2] +
          ". " +
          (names ? "Life Palace stars · " + names + ". " : "") +
          "Current decade · " +
          vals[3] +
          ".",
      );
    }
    for (const [selector, subject] of Object.entries({
      "#name-result": "Scores use Kangxi stroke counts and Five Grids.",
      "#zodiac-result": "A traditional weekly reading by sun sign.",
      "#hehun-result": "Scores reflect the relationship model.",
      "#dream-result": "The matches below are original passages with Chinese explanations.",
      "#mianxiang-result": "A traditional reading of facial features.",
      "#shouxiang-result": "A traditional reading of palm lines.",
      "#info-modal-body": "A daily lot from the traditional collection.",
    })) {
      if (selector === "#info-modal-body" && !$("#info-modal-title").textContent.includes("Daily lot"))
        continue;
      let host = $(selector);
      if (host && han.test(host.textContent)) note(host, subject, "afterbegin");
    }
  }
  const config = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: attrNames,
  };
  const observer = new MutationObserver((records) => {
    if (!en) return;
    observer.disconnect();
    try {
      let roots = new Set();
      for (const r of records) {
        if (r.type === "attributes") attrs(r.target);
        else if (r.type === "characterData") roots.add(r.target);
        else for (let n of r.addedNodes) roots.add(n);
      }
      for (let n of roots) if (!roots.has(n.parentElement)) walk(n);
      if (roots.size) summaries();
    } finally {
      observer.observe(document.body, config);
    }
  });
  function change(on) {
    en = on;
    observer.disconnect();
    html.lang = en ? "en" : "zh-CN";
    document.title = en ? "Xuan Xu · Chinese Almanac" : originalTitle;
    btn.textContent = en ? "中文" : "EN";
    btn.setAttribute("aria-label", en ? "切换到中文" : "Switch to English");
    btn.title = btn.getAttribute("aria-label");
    if (en) {
      walk(document.body);
      summaries();
      observer.observe(document.body, config);
    } else restore();
    window.HP43?.refresh();
    window.Day44?.refresh();
  }
  window.msmButton36 = (e) => {
    if (!en) return e.innerHTML;
    const clone = e.cloneNode(true),
      a = document.createTreeWalker(e, 4),
      b = document.createTreeWalker(clone, 4);
    for (let n; (n = a.nextNode());) b.nextNode().data = originals.get(n)?.raw ?? n.data;
    return clone.innerHTML;
  };
  window.msmConfirm36 = (s) =>
    confirm(en ? word(s).replace(/^确认删除「(.+)」？$/, (_, n) => "Delete “" + n + "”?") : s);
  window.topicTerms = { word: word, gz: gz };
  window.msmZh36 = (e) => {
    if (!en) return e.textContent;
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    let s = "";
    for (let n; (n = w.nextNode());) s += originals.get(n)?.raw ?? n.data;
    return s;
  };
  btn.onclick = () => {
    change(!en);
    try {
      localStorage.setItem(key, en ? "en" : "zh");
    } catch {}
  };
  let initial = false;
  try {
    initial = localStorage.getItem(key) === "en";
  } catch {}
  if (initial) change(true);
})();
