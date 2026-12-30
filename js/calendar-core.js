var LUNAR_INFO = [
  19416, 19168, 42352, 21717, 53856, 55632, 91476, 22176, 39632, 21970, 19168, 42422, 42192, 53840,
  119381, 46400, 54944, 44450, 38320, 84343, 18800, 42160, 46261, 27216, 27968, 109396, 11104, 38256,
  21234, 18800, 25958, 54432, 59984, 28309, 23248, 11104, 100067, 37600, 116951, 51536, 54432, 120998,
  46416, 22176, 107956, 9680, 37584, 53938, 43344, 46423, 27808, 46416, 86869, 19872, 42416, 83315,
  21168, 43432, 59728, 27296, 44710, 43856, 19296, 43748, 42352, 21088, 62051, 55632, 23383, 22176,
  38608, 19925, 19152, 42192, 54484, 53840, 54616, 46400, 46752, 103846, 38320, 18864, 43380, 42160,
  45690, 27216, 27968, 44870, 43872, 38256, 19189, 18800, 25776, 29859, 59984, 27480, 21952, 43872,
  38613, 37600, 51552, 55636, 54432, 55888, 30034, 22176, 43959, 9680, 37584, 51893, 43344, 46240, 47780,
  44368, 21977, 19360, 42416, 86390, 21168, 43312, 31060, 27296, 44368, 23378, 19296, 42726, 42208,
  53856, 60005, 54576, 23200, 30371, 38608, 19195, 19152, 42192, 118966, 53840, 54560, 56645, 46496,
  22224, 21938, 18864, 42359, 42160, 43600, 111189, 27936, 44448, 84835, 37744, 18936, 18800, 25776,
  92326, 59984, 27296, 108228, 43744, 37600, 53987, 51552, 54615, 54432, 55888, 23893, 22176, 42704,
  21972, 21200, 43448, 43344, 46240, 46758, 44368, 21920, 43940, 42416, 21168, 45683, 26928, 29495,
  27296, 44368, 84821, 19296, 42352, 21732, 53600, 59752, 54560, 55968, 92838, 22224, 19168, 43476,
  42192, 53584, 62034,
];
function lunarYearDays(y) {
  var sum = 348;
  for (var i = 32768; i > 8; i >>= 1) sum += LUNAR_INFO[y - 1900] & i ? 1 : 0;
  return sum + leapMonthDaysOf(y);
}
function leapMonthOf(y) {
  return LUNAR_INFO[y - 1900] & 15;
}
function leapMonthDaysOf(y) {
  if (leapMonthOf(y)) return LUNAR_INFO[y - 1900] & 65536 ? 30 : 29;
  return 0;
}
function monthDaysOf(y, m) {
  return LUNAR_INFO[y - 1900] & (65536 >> m) ? 30 : 29;
}
var LUNAR_MONTH_NAMES = [
  "",
  "正月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "十一月",
  "十二月",
];
var LUNAR_DAY_NAMES = [
  "",
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "廿一",
  "廿二",
  "廿三",
  "廿四",
  "廿五",
  "廿六",
  "廿七",
  "廿八",
  "廿九",
  "三十",
];
function getLunarDateStr(lunar) {
  var prefix = lunar.isLeap ? "闰" : "";
  return prefix + LUNAR_MONTH_NAMES[lunar.lunarMonth] + LUNAR_DAY_NAMES[lunar.lunarDay];
}
var JIEQI_NAMES = [
  "小寒",
  "大寒",
  "立春",
  "雨水",
  "惊蛰",
  "春分",
  "清明",
  "谷雨",
  "立夏",
  "小满",
  "芒种",
  "夏至",
  "小暑",
  "大暑",
  "立秋",
  "处暑",
  "白露",
  "秋分",
  "寒露",
  "霜降",
  "立冬",
  "小雪",
  "大雪",
  "冬至",
];
var _jieqiCache = {};
function deltaTSeconds(decimalYear) {
  var y = Number(decimalYear),
    t;
  if (y < 1920) {
    t = y - 1900;
    return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t * t * t - 197e-6 * t * t * t * t;
  }
  if (y < 1941) {
    t = y - 1920;
    return 21.2 + 0.84493 * t - 0.0761 * t * t + 0.0020936 * t * t * t;
  }
  if (y < 1961) {
    t = y - 1950;
    return 29.07 + 0.407 * t - (t * t) / 233 + (t * t * t) / 2547;
  }
  if (y < 1986) {
    t = y - 1975;
    return 45.45 + 1.067 * t - (t * t) / 260 - (t * t * t) / 718;
  }
  if (y < 2005) {
    t = y - 2e3;
    return (
      63.86 +
      0.3345 * t -
      0.060374 * t * t +
      0.0017275 * t * t * t +
      651814e-9 * t * t * t * t +
      2373599e-11 * t * t * t * t * t
    );
  }
  if (y < 2050) {
    t = y - 2e3;
    return 62.92 + 0.32217 * t + 0.005589 * t * t;
  }
  t = (y - 1820) / 100;
  return -20 + 32 * t * t - 0.5628 * (2150 - y);
}
function getNextJieqi(date) {
  var y = date.getFullYear();
  for (var yy = y; yy <= y + 1; yy++) {
    for (var n = 0; n < 24; n++) {
      var jqDate = jieqiBeijing(yy, n);
      if (jqDate > date) return { name: JIEQI_NAMES[n], date: jqDate };
    }
  }
  return { name: JIEQI_NAMES[0], date: jieqiBeijing(y + 1, 0) };
}
function jieqiOnDateExact(y, m, d) {
  for (var n = 0; n < 24; n++) {
    var jq = jieqiBeijing(y, n);
    if (jq.getFullYear() === y && jq.getMonth() + 1 === m && jq.getDate() === d) return JIEQI_NAMES[n];
  }
  return null;
}
function getSolarMonthNum(dt) {
  var best = null;
  for (var yy = dt.getFullYear() - 1; yy <= dt.getFullYear(); yy++) {
    for (var n = 0; n < 24; n += 2) {
      var jq = jieqiBeijing(yy, n);
      if (jq <= dt && (!best || jq > best.date)) best = { date: jq, n: n };
    }
  }
  if (!best) return 1;
  return best.n === 0 ? 12 : best.n / 2;
}
function getYearPillar(year) {
  var offset = (year - 4) % 60;
  if (offset < 0) offset += 60;
  return { gan: TIAN_GAN[offset % 10], zhi: DI_ZHI[offset % 12] };
}
function getMonthPillar(yearGan, monthNum) {
  var zhiIndex = (monthNum + 1) % 12;
  var ganStartMap = { 甲: 2, 己: 2, 乙: 4, 庚: 4, 丙: 6, 辛: 6, 丁: 8, 壬: 8, 戊: 0, 癸: 0 };
  var ganStart = ganStartMap[yearGan] || 0;
  var ganIndex = (ganStart + monthNum - 1) % 10;
  return { gan: TIAN_GAN[ganIndex], zhi: DI_ZHI[zhiIndex] };
}
function getHourPillar(dayGan, hourIndex) {
  var zhiIndex = hourIndex % 12;
  var ganStartMap = { 甲: 0, 己: 0, 乙: 2, 庚: 2, 丙: 4, 辛: 4, 丁: 6, 壬: 6, 戊: 8, 癸: 8 };
  var ganStart = ganStartMap[dayGan] || 0;
  var ganIndex = (ganStart + hourIndex) % 10;
  return { gan: TIAN_GAN[ganIndex], zhi: DI_ZHI[zhiIndex] };
}
function getShiShen(dayGan, targetGan) {
  var dayWx = TG_WX[dayGan],
    targetWx = TG_WX[targetGan];
  if (!dayWx || !targetWx) return "";
  var sameYY = TG_YY[dayGan] === TG_YY[targetGan];
  if (targetWx === dayWx) return sameYY ? "比肩" : "劫财";
  if (wxSheng(dayWx) === targetWx) return sameYY ? "食神" : "伤官";
  if (wxKe(dayWx) === targetWx) return sameYY ? "偏财" : "正财";
  if (wxKe(targetWx) === dayWx) return sameYY ? "七杀" : "正官";
  if (wxSheng(targetWx) === dayWx) return sameYY ? "偏印" : "正印";
  return "";
}
var WX_KEWO = { 木: "金", 火: "水", 土: "木", 金: "火", 水: "土" };
function wxKeWo(wx) {
  return WX_KEWO[wx] || "";
}
function calcDayStrength(dayPillar, monthPillar, wxCount) {
  var dayWx = TG_WX[dayPillar.gan];
  var monthWx = DZ_WX[monthPillar.zhi];
  var yin = wxShengWo(dayWx);
  var bi = dayWx;
  var shi = wxSheng(dayWx);
  var cai = wxKe(dayWx);
  var sha = wxKeWo(dayWx);
  var score = 0;
  if (monthWx === bi) score += 3;
  else if (monthWx === yin) score += 2;
  else if (monthWx === shi) score -= 2;
  else if (monthWx === cai) score -= 2;
  else if (monthWx === sha) score -= 3;
  var support = (wxCount[bi] || 0) + (wxCount[yin] || 0);
  var weaken = (wxCount[shi] || 0) + (wxCount[cai] || 0) + (wxCount[sha] || 0);
  score += support - weaken;
  var name;
  if (score >= 4) name = "身强";
  else if (score >= 1) name = "中和偏强";
  else if (score >= -2) name = "中和偏弱";
  else name = "身弱";
  return { name: name, score: score };
}
function getXiYongShen(wxCount, dayPillar, monthPillar) {
  if (!dayPillar) {
    var wxs = ["金", "木", "水", "火", "土"];
    var minWx = wxs[0],
      maxWx = wxs[0];
    var minCount = wxCount[minWx] || 0,
      maxCount = wxCount[maxWx] || 0;
    for (var i = 1; i < wxs.length; i++) {
      var cnt = wxCount[wxs[i]] || 0;
      if (cnt < minCount) {
        minCount = cnt;
        minWx = wxs[i];
      }
      if (cnt > maxCount) {
        maxCount = cnt;
        maxWx = wxs[i];
      }
    }
    return {
      xiShen: wxShengWo(minWx),
      yongShen: wxKe(maxWx) || wxSheng(wxShengWo(minWx)),
      weak: minWx,
      strong: maxWx,
      strengthName: "中和",
      wxGood: [],
      wxAvoid: [],
    };
  }
  var strength = calcDayStrength(dayPillar, monthPillar, wxCount);
  var dayWx = TG_WX[dayPillar.gan];
  var yin = wxShengWo(dayWx),
    bi = dayWx;
  var shi = wxSheng(dayWx),
    cai = wxKe(dayWx),
    sha = wxKeWo(dayWx);
  var xiShen, yongShen, wxGood, wxAvoid;
  if (strength.name === "身强") {
    xiShen = cai;
    yongShen = sha;
    wxGood = [cai, sha, shi];
    wxAvoid = [yin, bi];
  } else if (strength.name === "中和偏强") {
    xiShen = cai;
    yongShen = shi;
    wxGood = [cai, shi, sha];
    wxAvoid = [yin];
  } else if (strength.name === "中和偏弱") {
    xiShen = yin;
    yongShen = bi;
    wxGood = [yin, bi];
    wxAvoid = [sha, cai];
  } else {
    xiShen = yin;
    yongShen = bi;
    wxGood = [yin, bi];
    wxAvoid = [shi, cai, sha];
  }
  return {
    xiShen: xiShen,
    yongShen: yongShen,
    strengthName: strength.name,
    strengthScore: strength.score,
    wxGood: wxGood,
    wxAvoid: wxAvoid,
  };
}
function getShenSha(dayGan, dayZhi, yearZhi, allZhis, monthZhi, allGans) {
  var result = [];
  allZhis = allZhis || [];
  allGans = allGans || [];
  function add(name, zhi, desc, kind) {
    if (zhi && allZhis.indexOf(zhi) >= 0)
      result.push({ name: name, zhi: zhi, desc: desc, kind: kind || "neutral" });
  }
  var ty = TIAN_YI[dayGan] || [];
  ty.forEach(function (z) {
    add("天乙贵人", z, "逢凶化吉，遇难呈祥", "good");
  });
  var wc = WEN_CHANG[dayGan];
  add("文昌贵人", wc, "学业聪慧，文思敏捷", "good");
  var th = TAO_HUA[yearZhi] || TAO_HUA[dayZhi];
  add("桃花（咸池）", th, "异性缘佳，魅力出众", "good");
  var ym = YI_MA[yearZhi] || YI_MA[dayZhi];
  add("驿马", ym, "主奔波变动，多走动", "neutral");
  var hg = HUA_GAI[yearZhi] || HUA_GAI[dayZhi];
  add("华盖", hg, "喜好艺术宗教，多孤独", "neutral");
  var dayGanIdx = TIAN_GAN.indexOf(dayGan);
  var dayZhiIdx = DI_ZHI.indexOf(dayZhi);
  var xunFirstZhiIdx = (dayZhiIdx - dayGanIdx + 12) % 12;
  var xunFirstZhi = DI_ZHI[xunFirstZhiIdx];
  var xunFirstKey = "甲" + xunFirstZhi;
  var kongwang = XUN_KONG[xunFirstKey] || [];
  kongwang.forEach(function (z) {
    add("空亡", z, "相关六亲缘薄，需注意", "bad");
  });
  var tianDeMap = {
    寅: "丁",
    卯: "申",
    辰: "壬",
    巳: "辛",
    午: "亥",
    未: "甲",
    申: "癸",
    酉: "寅",
    戌: "丙",
    亥: "乙",
    子: "巳",
    丑: "庚",
  };
  var yueDeMap = {
    寅: "丙",
    卯: "甲",
    辰: "壬",
    巳: "庚",
    午: "丙",
    未: "甲",
    申: "壬",
    酉: "庚",
    戌: "丙",
    亥: "甲",
    子: "壬",
    丑: "庚",
  };
  var tianYiZhi = monthZhi ? DI_ZHI[(DI_ZHI.indexOf(monthZhi) + 11) % 12] : null;
  var td = tianDeMap[monthZhi],
    yd = yueDeMap[monthZhi];
  if (td && (allGans.indexOf(td) >= 0 || allZhis.indexOf(td) >= 0))
    result.push({ name: "天德贵人", zhi: td, desc: "月德护持，逢凶化吉", kind: "good" });
  if (yd && allGans.indexOf(yd) >= 0)
    result.push({ name: "月德贵人", zhi: yd, desc: "月令慈厚，减灾解厄", kind: "good" });
  add("天医", tianYiZhi, "主医药、康复与照护", "good");
  return result;
}
function jieqiDateOf(year, idx) {
  return jieqiBeijing(year, idx);
}
var HEXAGRAM_NAMES = {
  111111: "乾为天",
  "000000": "坤为地",
  100010: "水雷屯",
  "010001": "山水蒙",
  111010: "水天需",
  "010111": "天水讼",
  "010000": "地水师",
  "000010": "水地比",
  111011: "风天小畜",
  110111: "天泽履",
  111e3: "地天泰",
  "000111": "天地否",
  101111: "天火同人",
  111101: "火天大有",
  "001000": "地山谦",
  "000100": "雷地豫",
  100110: "泽雷随",
  "011001": "山风蛊",
  11e4: "地泽临",
  "000011": "风地观",
  100101: "火雷噬嗑",
  101001: "山火贲",
  "000001": "山地剥",
  1e5: "地雷复",
  100111: "天雷无妄",
  111001: "山天大畜",
  100001: "山雷颐",
  "011110": "泽风大过",
  "010010": "坎为水",
  101101: "离为火",
  "001110": "泽山咸",
  "011100": "雷风恒",
  "001111": "天山遁",
  111100: "雷天大壮",
  "000101": "火地晋",
  101e3: "地火明夷",
  101011: "风火家人",
  110101: "火泽睽",
  "001010": "水山蹇",
  "010100": "雷水解",
  110001: "山泽损",
  100011: "风雷益",
  111110: "泽天夬",
  "011111": "天风姤",
  "000110": "泽地萃",
  "011000": "地风升",
  "010110": "泽水困",
  "011010": "水风井",
  101110: "泽火革",
  "011101": "火风鼎",
  100100: "震为雷",
  "001001": "艮为山",
  "001011": "风山渐",
  110100: "雷泽归妹",
  101100: "雷火丰",
  "001101": "火山旅",
  "011011": "巽为风",
  110110: "兑为泽",
  "010011": "风水涣",
  110010: "水泽节",
  110011: "风泽中孚",
  "001100": "雷山小过",
  101010: "水火既济",
  "010101": "火水未济",
};
var HEXAGRAM_GUACI = {
  乾为天: "元亨利贞。天行健，君子以自强不息。大吉之象，万事亨通，宜积极进取。",
  坤为地: "元亨，利牝马之贞。地势坤，君子以厚德载物。宜柔顺守成，以静制动。",
  水雷屯: "屯，刚柔始交而难生。万物始生，万事开头难，宜耐心经营。",
  山水蒙: "蒙，亨。匪我求童蒙，童蒙求我。启蒙之象，宜虚心求教。",
  水天需: "需，险在前也，刚健而不陷。宜等待时机，静观其变。",
  天水讼: "讼，有孚窒惕，中吉终凶。宜和解不宜争讼。",
  地水师: "师，众也。贞，丈人吉。统兵领众之象，宜有组织有纪律。",
  水地比: "比，吉也。比辅也，下顺从也。亲附之象，宜广结善缘。",
  风天小畜: "小畜，密云不雨。小有积蓄但尚未大成，宜耐心积累。",
  天泽履: "履虎尾，不咥人，亨。谨慎行事，有惊无险。",
  地天泰: "小往大来，吉亨。天地交泰，万事顺遂，否极泰来。大吉。",
  天地否: "否之匪人，不利君子贞。闭塞不通，宜守不宜攻。",
  天火同人: "同人于野，亨。利涉大川。志同道合，合作共赢。",
  火天大有: "大有，元亨。五谷丰登之象，大获丰收。",
  地山谦: "谦，亨。满招损，谦受益。谦虚待人，终得善果。",
  雷地豫: "豫，利建侯行师。悦乐之象，顺势而为。",
  泽雷随: "随，元亨利贞。随时而动，随机应变。",
  山风蛊: "蛊，元亨。利涉大川。除旧布新，改革之象。",
  地泽临: "临，元亨利贞。亲临督导，把握时机。",
  风地观: "观，盥而不荐，有孚颙若。观察形势，审时度势。",
  火雷噬嗑: "噬嗑，亨。利用狱。咬合之象，宜果断处理障碍。",
  山火贲: "贲，亨。文饰之象，注重外在形象与内在修养。",
  山地剥: "剥，不利有攸往。剥落之象，宜退守待时。",
  地雷复: "复，亨。一阳来复，转机在即。",
  天雷无妄: "无妄，元亨利贞。顺其自然，不可妄为。",
  山天大畜: "大畜，利贞。厚积薄发，积蓄力量。",
  山雷颐: "颐，贞吉。养正之道，自食其力。",
  泽风大过: "大过，栋桡。过犹不及，宜守中庸。",
  坎为水: "习坎，有孚，维心亨。重重险阻，宜持正心以渡难关。",
  离为火: "离，利贞，亨。依附光明，柔顺中正。",
  泽山咸: "咸，亨，利贞。感应之象，心有灵犀。",
  雷风恒: "恒，亨，无咎，利贞。持之以恒，长久之道。",
  天山遁: "遁，亨。退避之象，以退为进。",
  雷天大壮: "大壮，利贞。强盛之象，宜守正持重。",
  火地晋: "晋，朝阳东升，步步高升，前程似锦。",
  地火明夷: "明夷，利艰贞。光明被掩，宜韬光养晦。",
  风火家人: "家人，利女贞。家庭和睦，家和万事兴。",
  火泽睽: "睽，小事吉。乖离之象，求同存异。",
  水山蹇: "蹇，利西南，利见大人。艰难险阻，宜求贵人相助。",
  雷水解: "解，利西南。解脱之象，拨云见日。",
  山泽损: "损，有孚，元吉。损己利人，吃亏是福。",
  风雷益: "益，利有攸往。增益之象，利于进取。",
  泽天夬: "夬，扬于王庭。决断之象，当断则断。",
  天风姤: "姤，女壮，勿用取女。邂逅之象，需审慎对待。",
  泽地萃: "萃，亨。群英荟萃，集思广益。",
  地风升: "升，元亨。旭日东升，前途光明。",
  泽水困: "困，亨。处困之时，守正待援，君子以致命遂志。",
  水风井: "井，改邑不改井。井养而不穷，养德之象，循理而行。",
  泽火革: "革，已日乃孚。变革之象，顺天应人，破旧立新。",
  火风鼎: "鼎，元吉，亨。鼎新之象，去故取新，大吉大利。",
  震为雷: "震，亨。雷声大作，先恐惧后笑言哑哑，警惕中得吉。",
  艮为山: "艮，止也。时止则止，时行则行。守静以养志。",
  风山渐: "渐，女归吉。循序渐进，欲速则不达。",
  雷泽归妹: "归妹，征凶。婚嫁之象，宜顺势而为。",
  雷火丰: "丰，亨。如日中天，盛极当思衰。",
  火山旅: "旅，小亨。行旅之象，随遇而安。",
  巽为风: "巽，小亨。柔顺谦逊，如风入物。",
  兑为泽: "兑，亨，利贞。喜悦之象，以和为贵。",
  风水涣: "涣，亨。涣散之象，重新凝聚。",
  水泽节: "节，亨。节制之象，适可而止。",
  风泽中孚: "中孚，豚鱼吉。诚信之象，金石为开。",
  雷山小过: "小过，亨。可小事不可大事。",
  水火既济: "既济，初吉终乱。事已成，居安思危。",
  火水未济: "未济，亨。事未成，再接再厉。",
};
function getHexagramKey(yangArr) {
  return yangArr
    .map(function (y) {
      return y ? "1" : "0";
    })
    .join("");
}
