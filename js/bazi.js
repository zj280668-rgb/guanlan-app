function calculateBazi() {
  setBtnLoading("btn-bazi", true);
  setTimeout(function () {
    _doCalcBazi();
    setBtnLoading("btn-bazi", false);
  }, 300);
}
var BAZI_STATE = null;
function isValidYMD(y, m, d) {
  if (!y || !m || !d) return false;
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1) return false;
  return d <= new Date(y, m, 0).getDate();
}
function htmlEscape(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function baziPad2(n) {
  return String(Math.round(n)).padStart(2, "0");
}
function baziSignedMinute(v) {
  return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1);
}
function formatBaziJieqiMoment(dt) {
  if (!dt) return "";
  return (
    dt.getFullYear() +
    "-" +
    baziPad2(dt.getMonth() + 1) +
    "-" +
    baziPad2(dt.getDate()) +
    " " +
    baziPad2(dt.getHours()) +
    ":" +
    baziPad2(dt.getMinutes())
  );
}
function normalizeBaziTime(year, month, day, clock, minute, useTrueSolar, longitude) {
  var realClock = clock,
    realMin = minute,
    dayShift = 0;
  var lngOffset = 0,
    eotOffset = 0,
    offsetMin = 0;
  if (useTrueSolar) {
    lngOffset = (longitude - 120) * 4;
    eotOffset = equationOfTime(year, month, day, clock, minute);
    offsetMin = lngOffset + eotOffset;
    var totalMin = Math.round(clock * 60 + minute + offsetMin);
    while (totalMin < 0) {
      totalMin += 1440;
      dayShift -= 1;
    }
    while (totalMin >= 1440) {
      totalMin -= 1440;
      dayShift += 1;
    }
    realClock = Math.floor(totalMin / 60);
    realMin = totalMin % 60;
  }
  var birthDt = new Date(year, month - 1, day, realClock, realMin);
  if (dayShift) birthDt.setDate(birthDt.getDate() + dayShift);
  var hourIdx = clockToShichenIdx(realClock);
  var note = useTrueSolar
    ? "钟表 " +
      baziPad2(clock) +
      ":" +
      baziPad2(minute) +
      " ＋ 经度时差 " +
      baziSignedMinute(lngOffset) +
      " 分 ＋ 均时差 " +
      baziSignedMinute(eotOffset) +
      " 分 ＝ 真太阳时 " +
      baziPad2(realClock) +
      ":" +
      baziPad2(realMin) +
      "（" +
      SHICHEN_NAMES[hourIdx] +
      "时" +
      (clockToShichenIdx(clock) !== hourIdx ? "，时辰已变" : "") +
      "）"
    : "按钟表时间 " +
      baziPad2(clock) +
      ":" +
      baziPad2(minute) +
      "（" +
      shichenNameOf(clock) +
      "）计算，未启用真太阳时";
  return {
    useTrueSolar: !!useTrueSolar,
    longitude: longitude,
    clock: clock,
    minute: minute,
    realClock: realClock,
    realMin: realMin,
    dayShift: dayShift,
    birthDt: birthDt,
    hourIdx: hourIdx,
    lngOffset: lngOffset,
    eotOffset: eotOffset,
    offsetMin: offsetMin,
    note: note,
  };
}
function getSolarMonthInfo(dt) {
  var best = null,
    next = null;
  for (var yy = dt.getFullYear() - 1; yy <= dt.getFullYear() + 1; yy++) {
    for (var n = 0; n < 24; n += 2) {
      var jq = jieqiBeijing(yy, n);
      if (jq <= dt && (!best || jq > best.date)) best = { date: jq, n: n, name: JIEQI_NAMES[n] };
      if (jq > dt && (!next || jq < next.date)) next = { date: jq, n: n, name: JIEQI_NAMES[n] };
    }
  }
  var monthNum = best ? (best.n === 0 ? 12 : best.n / 2) : 1;
  return { monthNum: monthNum, start: best, next: next };
}
var NAME_CHAR_META = {
  张: { s: 11, wx: "火", m: "开展、张力、主动" },
  王: { s: 4, wx: "土", m: "秩序、统摄、稳固" },
  李: { s: 7, wx: "木", m: "生发、传承" },
  赵: { s: 14, wx: "火", m: "开拓、行动" },
  刘: { s: 15, wx: "金", m: "决断、规整" },
  陈: { s: 16, wx: "火", m: "陈列、积累" },
  杨: { s: 13, wx: "木", m: "舒展、向上" },
  黄: { s: 12, wx: "土", m: "厚重、承载" },
  周: { s: 8, wx: "金", m: "周全、秩序" },
  吴: { s: 7, wx: "木", m: "表达、流通" },
  徐: { s: 10, wx: "金", m: "舒缓、有序" },
  孙: { s: 10, wx: "金", m: "延续、传承" },
  胡: { s: 11, wx: "土", m: "包容、厚实" },
  朱: { s: 6, wx: "火", m: "光彩、显明" },
  高: { s: 10, wx: "木", m: "上升、目标" },
  林: { s: 8, wx: "木", m: "群木、生长" },
  何: { s: 7, wx: "木", m: "承接、应变" },
  郭: { s: 15, wx: "木", m: "边界、守护" },
  罗: { s: 20, wx: "火", m: "网罗、组织" },
  郑: { s: 19, wx: "火", m: "郑重、规范" },
  梁: { s: 11, wx: "木", m: "支撑、桥梁" },
  谢: { s: 17, wx: "金", m: "表达、礼序" },
  宋: { s: 7, wx: "金", m: "家宅、文气" },
  唐: { s: 10, wx: "火", m: "气象、传承" },
  许: { s: 11, wx: "木", m: "承诺、许可" },
  津: { s: 10, wx: "水", m: "渡口、水岸、润泽" },
  铭: { s: 14, wx: "金", m: "铭记、名望、规则" },
  鑫: { s: 24, wx: "金", m: "金气汇聚" },
  钰: { s: 13, wx: "金", m: "珍贵、坚韧" },
  锦: { s: 16, wx: "金", m: "华彩、资源" },
  锐: { s: 15, wx: "金", m: "锐气、决断" },
  锋: { s: 15, wx: "金", m: "锋芒、执行" },
  新: { s: 13, wx: "金", m: "更新、开端" },
  诚: { s: 14, wx: "金", m: "诚信、规则" },
  瑞: { s: 14, wx: "金", m: "祥瑞、成器" },
  睿: { s: 14, wx: "金", m: "洞察、智慧" },
  诗: { s: 13, wx: "金", m: "文气、表达" },
  书: { s: 10, wx: "金", m: "学识、文脉" },
  心: { s: 4, wx: "金", m: "心性、内在" },
  思: { s: 9, wx: "金", m: "思考、筹谋" },
  涵: { s: 12, wx: "水", m: "涵养、包容" },
  浩: { s: 11, wx: "水", m: "广阔、流动" },
  泽: { s: 17, wx: "水", m: "润泽、恩泽" },
  清: { s: 12, wx: "水", m: "清明、洁净" },
  沐: { s: 8, wx: "水", m: "润养、洗濯" },
  洋: { s: 10, wx: "水", m: "开阔、交流" },
  雨: { s: 8, wx: "水", m: "滋润、下达" },
  雪: { s: 11, wx: "水", m: "清冷、洁白" },
  汐: { s: 7, wx: "水", m: "潮汐、节律" },
  子: { s: 3, wx: "水", m: "开始、智慧" },
  文: { s: 4, wx: "水", m: "文采、秩序" },
  淼: { s: 12, wx: "水", m: "水势充足" },
  源: { s: 14, wx: "水", m: "源头、持续" },
  海: { s: 11, wx: "水", m: "容量、远行" },
  润: { s: 16, wx: "水", m: "滋养、温润" },
  森: { s: 12, wx: "木", m: "木气繁盛" },
  梓: { s: 11, wx: "木", m: "根基、成长" },
  楠: { s: 13, wx: "木", m: "坚实、成材" },
  桐: { s: 10, wx: "木", m: "文雅、舒展" },
  柏: { s: 9, wx: "木", m: "坚韧、常青" },
  彬: { s: 11, wx: "木", m: "文质相称" },
  荣: { s: 14, wx: "木", m: "荣发、显达" },
  芳: { s: 10, wx: "木", m: "芬芳、人缘" },
  芷: { s: 10, wx: "木", m: "清雅、草木" },
  若: { s: 11, wx: "木", m: "柔和、包容" },
  艺: { s: 21, wx: "木", m: "才艺、表达" },
  佳: { s: 8, wx: "木", m: "美好、协调" },
  欣: { s: 8, wx: "木", m: "欣然、生发" },
  琪: { s: 13, wx: "木", m: "美玉、才华" },
  雅: { s: 12, wx: "木", m: "雅正、品格" },
  明: { s: 8, wx: "火", m: "明亮、显达" },
  炎: { s: 8, wx: "火", m: "热力、行动" },
  煜: { s: 13, wx: "火", m: "照耀、才华" },
  烨: { s: 16, wx: "火", m: "光华、外显" },
  晨: { s: 11, wx: "火", m: "朝气、开始" },
  昕: { s: 8, wx: "火", m: "初日、希望" },
  晓: { s: 16, wx: "火", m: "明白、破晓" },
  智: { s: 12, wx: "火", m: "智慧、判断" },
  宁: { s: 14, wx: "火", m: "安定、内守" },
  婷: { s: 12, wx: "火", m: "秀美、仪态" },
  丽: { s: 19, wx: "火", m: "华美、显现" },
  乐: { s: 15, wx: "火", m: "愉悦、表达" },
  宇: { s: 6, wx: "土", m: "空间、承载" },
  安: { s: 6, wx: "土", m: "安定、居所" },
  怡: { s: 9, wx: "土", m: "和悦、稳定" },
  轩: { s: 10, wx: "土", m: "开阔、气度" },
  坤: { s: 8, wx: "土", m: "厚土、承载" },
  城: { s: 10, wx: "土", m: "边界、守成" },
  峰: { s: 10, wx: "土", m: "目标、支撑" },
  伟: { s: 11, wx: "土", m: "格局、承担" },
  玮: { s: 14, wx: "土", m: "珍重、厚实" },
  依: { s: 8, wx: "土", m: "依靠、亲和" },
  辰: { s: 7, wx: "土", m: "时序、土气" },
  益: { s: 10, wx: "土", m: "增益、积累" },
  一: { s: 1, wx: "土", m: "专一、始初" },
  二: { s: 2, wx: "土", m: "平衡、成双" },
  三: { s: 3, wx: "金", m: "多元、生发" },
  四: { s: 5, wx: "金", m: "四方、周全" },
  五: { s: 4, wx: "土", m: "中和、完备" },
  男: { s: 7, wx: "火", m: "担当、阳刚" },
  女: { s: 3, wx: "火", m: "柔和、灵秀" },
  杰: { s: 12, wx: "木", m: "才智、卓异" },
  俊: { s: 9, wx: "火", m: "俊秀、敏达" },
  宏: { s: 7, wx: "水", m: "宏阔、远大" },
  博: { s: 12, wx: "水", m: "广博、通达" },
  嘉: { s: 14, wx: "木", m: "美善、嘉誉" },
  雯: { s: 12, wx: "水", m: "云彩、文采" },
  颖: { s: 16, wx: "木", m: "聪颖、出众" },
  亦: { s: 6, wx: "土", m: "同样、从容" },
  豪: { s: 14, wx: "水", m: "豪迈、气魄" },
  翔: { s: 12, wx: "土", m: "飞翔、进取" },
  皓: { s: 12, wx: "木", m: "明亮、洁白" },
  斌: { s: 11, wx: "水", m: "文武兼备" },
  彦: { s: 9, wx: "木", m: "贤才、文雅" },
  维: { s: 14, wx: "土", m: "维系、思考" },
  凯: { s: 12, wx: "木", m: "胜利、凯旋" },
  逸: { s: 15, wx: "土", m: "安逸、超越" },
  宸: { s: 10, wx: "金", m: "深邃、尊贵" },
  玥: { s: 9, wx: "土", m: "神珠、珍贵" },
  瑶: { s: 15, wx: "火", m: "美玉、光华" },
  婉: { s: 11, wx: "土", m: "柔美、和顺" },
  露: { s: 20, wx: "水", m: "清润、显露" },
  菲: { s: 14, wx: "木", m: "芳香、繁盛" },
  薇: { s: 19, wx: "木", m: "坚韧、典雅" },
  妍: { s: 7, wx: "水", m: "美好、灵巧" },
  妤: { s: 7, wx: "水", m: "秀美、聪慧" },
  婕: { s: 11, wx: "木", m: "美好、敏捷" },
  柔: { s: 9, wx: "金", m: "温和、柔韧" },
  静: { s: 16, wx: "金", m: "安静、沉着" },
  然: { s: 12, wx: "金", m: "自然、明理" },
  昊: { s: 8, wx: "火", m: "广大、光明" },
  朗: { s: 11, wx: "火", m: "明朗、开阔" },
  瀚: { s: 20, wx: "水", m: "浩瀚、博大" },
  涛: { s: 18, wx: "水", m: "波涛、力量" },
  淳: { s: 12, wx: "水", m: "淳厚、质朴" },
  泓: { s: 9, wx: "水", m: "深广、清澈" },
  桦: { s: 16, wx: "木", m: "坚韧、挺拔" },
  楷: { s: 13, wx: "木", m: "典范、端正" },
  枫: { s: 13, wx: "木", m: "成熟、收获" },
  鹏: { s: 19, wx: "水", m: "远大、奋飞" },
  龙: { s: 16, wx: "火", m: "变化、尊贵" },
  瑞: { s: 14, wx: "金", m: "祥瑞、成器" },
  恒: { s: 10, wx: "水", m: "恒久、坚定" },
  毅: { s: 15, wx: "木", m: "坚毅、果断" },
  恩: { s: 10, wx: "土", m: "恩惠、感念" },
  昕: { s: 8, wx: "火", m: "初日、希望" },
  晨: { s: 11, wx: "火", m: "朝气、开始" },
  曦: { s: 20, wx: "火", m: "晨光、希望" },
  晴: { s: 12, wx: "火", m: "晴朗、明净" },
  沛: { s: 8, wx: "水", m: "充沛、丰盛" },
  涵: { s: 12, wx: "水", m: "涵养、包容" },
  清: { s: 12, wx: "水", m: "清明、洁净" },
  沫: { s: 9, wx: "水", m: "细润、灵动" },
  汐: { s: 7, wx: "水", m: "潮汐、节律" },
  茜: { s: 12, wx: "木", m: "茂盛、明丽" },
  萱: { s: 15, wx: "木", m: "忘忧、柔美" },
  芮: { s: 10, wx: "木", m: "草木初生" },
  菁: { s: 14, wx: "木", m: "华美、精英" },
  萌: { s: 14, wx: "木", m: "萌发、希望" },
  安: { s: 6, wx: "土", m: "安定、居所" },
  宁: { s: 14, wx: "火", m: "安宁、安定" },
  乐: { s: 15, wx: "火", m: "愉悦、和乐" },
  福: { s: 14, wx: "水", m: "福泽、吉庆" },
  顺: { s: 12, wx: "金", m: "顺遂、和顺" },
};
function nameNumberWx(n) {
  var last = n % 10;
  if (last === 1 || last === 2) return "木";
  if (last === 3 || last === 4) return "火";
  if (last === 5 || last === 6) return "土";
  if (last === 7 || last === 8) return "金";
  return "水";
}
function inferNameCharWx(ch) {
  if ("钅金刂辛酉".indexOf(ch) >= 0) return "金";
  if ("氵水雨冫子亥".indexOf(ch) >= 0) return "水";
  if ("木艹竹禾乙卯".indexOf(ch) >= 0) return "木";
  if ("火灬日光丙丁午".indexOf(ch) >= 0) return "火";
  if ("土山石田玉王辰戌丑未".indexOf(ch) >= 0) return "土";
  return WU_XING[ch.charCodeAt(0) % 5];
}
function _msmOrigGetNameCharInfo(ch) {
  if (NAME_CHAR_META[ch])
    return {
      ch: ch,
      strokes: NAME_CHAR_META[ch].s,
      wx: NAME_CHAR_META[ch].wx,
      meaning: NAME_CHAR_META[ch].m,
      source: "康熙常用字表",
      estimated: false,
      confidence: 1,
    };
  return null;
}
function calcNameFiveGrid(chars) {
  var infos = chars.map(getNameCharInfo);
  var strokes = infos.map(function (x) {
    return x.strokes;
  });
  var surname = strokes[0],
    given = strokes.slice(1),
    total = strokes.reduce(function (s, v) {
      return s + v;
    }, 0);
  var tian = surname + 1;
  var ren = surname + (given[0] || 1);
  var di =
    given.length <= 1
      ? (given[0] || 1) + 1
      : given.reduce(function (s, v) {
          return s + v;
        }, 0);
  var wai = total - ren + 1;
  var zong = total;
  return { infos: infos, tian: tian, ren: ren, di: di, wai: wai, zong: zong };
}
function nameNum81(n) {
  return ((n - 1) % 81) + 1;
}
function nameNumMeaning(n) {
  var good = {
    1: "万象开端",
    3: "进取成事",
    5: "福寿圆满",
    6: "安稳厚实",
    7: "刚毅果断",
    8: "坚忍发展",
    11: "旱苗逢雨",
    13: "才艺明达",
    15: "福寿圆满",
    16: "厚重得助",
    17: "刚柔兼备",
    18: "有志竟成",
    21: "明月中天",
    23: "旭日东升",
    24: "家门余庆",
    25: "资性英敏",
    29: "智谋卓越",
    31: "智勇得志",
    32: "贵人扶助",
    33: "旭日升天",
    35: "温和平安",
    37: "权威显达",
    39: "富贵荣华",
    41: "德高望重",
    45: "顺风扬帆",
    47: "开花结果",
    48: "德智兼备",
    52: "先见之明",
    63: "荣华富贵",
    65: "富贵长寿",
    67: "财路通达",
    73: "志高力微",
    81: "还原复始",
  };
  var watch = {
    2: "分离变动",
    4: "困顿待破",
    9: "大成大败",
    10: "终局空亡",
    12: "薄弱挫折",
    14: "孤立浮沉",
    19: "多难波折",
    20: "成败起伏",
    22: "秋草逢霜",
    26: "英雄波澜",
    27: "欲望无止",
    28: "离乱变动",
    34: "破家之数",
    36: "波澜重叠",
    40: "谨慎保守",
    44: "烦闷破败",
    46: "载宝沉舟",
    49: "吉凶互见",
    50: "一成一败",
    54: "多难不安",
    56: "历尽艰辛",
    59: "意志薄弱",
    60: "无谋失据",
    62: "基础虚弱",
    64: "骨肉分离",
    66: "内外不和",
    69: "坐立不安",
    70: "惨淡经营",
  };
  var k = nameNum81(n);
  if (good[k]) return { level: "good", text: good[k] };
  if (watch[k]) return { level: "watch", text: watch[k] };
  return { level: "mid", text: "平稳中性" };
}
function renderBaziNameBridge(name, ctx) {
  var wrap = document.getElementById("bazi-name-bridge-wrap");
  var box = document.getElementById("bazi-name-bridge");
  if (!wrap || !box) return null;
  name = (name || "").trim();
  var parsed = checkNameText(name);
  if (name && parsed.error) {
    wrap.style.display = "";
    box.textContent = parsed.error;
    return null;
  }
  var chars = parsed.chars;
  if (!name) {
    wrap.style.display = "none";
    box.innerHTML = "";
    return null;
  }
  wrap.style.display = "";
  var grid = calcNameFiveGrid(chars);
  var wxCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  grid.infos.forEach(function (info) {
    wxCount[info.wx] += 1;
  });
  var xy = ctx.xy,
    good = xy.wxGood || [xy.xiShen, xy.yongShen],
    avoid = xy.wxAvoid || [xy.jiShen, xy.chouShen];
  var xiHit = wxCount[xy.xiShen] || 0,
    yongHit = wxCount[xy.yongShen] || 0;
  var avoidHit = avoid.reduce(function (s, w) {
    return s + (wxCount[w] || 0);
  }, 0);
  var surnameAvoidHit = grid.infos[0] && avoid.indexOf(grid.infos[0].wx) >= 0 ? 1 : 0;
  var adjustedAvoidHit = Math.max(0, avoidHit - surnameAvoidHit * 0.65);
  var goodOtherHit =
    good.reduce(function (s, w) {
      return s + (wxCount[w] || 0);
    }, 0) -
    xiHit -
    yongHit;
  var bothHitBonus = xiHit > 0 && yongHit > 0 ? 7 : 0;
  var baziFit = Math.max(
    45,
    Math.min(
      98,
      74 +
        xiHit * 13 +
        yongHit * 11 +
        goodOtherHit * 5 +
        bothHitBonus -
        Math.min(adjustedAvoidHit, 2) * 3,
    ),
  );
  var nums = [grid.tian, grid.ren, grid.di, grid.wai, grid.zong];
  var meanings = nums.map(nameNumMeaning);
  var coreMeanings = [meanings[1], meanings[2], meanings[3], meanings[4]];
  var coreGoodNums = coreMeanings.filter(function (x) {
    return x.level === "good";
  }).length;
  var coreWatchNums = coreMeanings.filter(function (x) {
    return x.level === "watch";
  }).length;
  var tianWatch = meanings[0].level === "watch" ? 1 : 0;
  var fiveGridScore = Math.max(
    35,
    Math.min(98, 70 + coreGoodNums * 6 - coreWatchNums * 8 - tianWatch * 2),
  );
  var sancai = [nameNumberWx(grid.tian), nameNumberWx(grid.ren), nameNumberWx(grid.di)];
  var sancaiScore = 64;
  for (var i = 0; i < 2; i++) {
    if (wxSheng(sancai[i]) === sancai[i + 1]) sancaiScore += 16;
    else if (sancai[i] === sancai[i + 1]) sancaiScore += 10;
    else if (wxKe(sancai[i]) === sancai[i + 1]) sancaiScore -= 7;
    else sancaiScore += 3;
  }
  sancaiScore = Math.max(35, Math.min(98, sancaiScore));
  var knownRate = Math.round(
    (grid.infos.filter(function (x) {
      return !x.estimated;
    }).length /
      grid.infos.length) *
      100,
  );
  var clarityScore = Math.max(50, knownRate);
  var total = Math.round(baziFit * 0.42 + fiveGridScore * 0.28 + sancaiScore * 0.2 + clarityScore * 0.1);
  if (coreGoodNums >= 4 && sancaiScore >= 88 && (xiHit > 0 || yongHit > 0)) {
    total = Math.max(total, xiHit > 0 && yongHit > 0 ? 93 : 91);
  }
  var grade =
    total >= 90
      ? "上佳适配"
      : total >= 82
        ? "高度适配"
        : total >= 72
          ? "良好适配"
          : total >= 60
            ? "可用适配"
            : "需谨慎优化";
  var gradeColor = total >= 82 ? "#4a8a5a" : total >= 72 ? "var(--accent-gold)" : "var(--accent-red)";
  var charHtml = grid.infos
    .map(function (info) {
      return (
        '<div class="name-char-card"><div class="ch">' +
        htmlEscape(info.ch) +
        "</div>" +
        '<div class="meta">' +
        info.strokes +
        "画 · " +
        info.wx +
        " · " +
        info.source +
        "<br>" +
        htmlEscape(info.meaning) +
        "</div></div>"
      );
    })
    .join("");
  var wxLine = ["金", "木", "水", "火", "土"]
    .map(function (w) {
      return w + ":" + wxCount[w];
    })
    .join(" ");
  var gridRows = [
    ["天格", grid.tian, nameNumberWx(grid.tian), meanings[0]],
    ["人格", grid.ren, nameNumberWx(grid.ren), meanings[1]],
    ["地格", grid.di, nameNumberWx(grid.di), meanings[2]],
    ["外格", grid.wai, nameNumberWx(grid.wai), meanings[3]],
    ["总格", grid.zong, nameNumberWx(grid.zong), meanings[4]],
  ]
    .map(function (r) {
      var col =
        r[3].level === "good"
          ? "#4a8a5a"
          : r[3].level === "watch"
            ? "var(--accent-red)"
            : "var(--text-secondary)";
      return (
        '<div class="result-item"><div class="label">' +
        r[0] +
        '</div><div class="value">' +
        r[1] +
        "画 · " +
        r[2] +
        '<br><span style="font-size:12px;color:' +
        col +
        ';">' +
        r[3].text +
        "</span></div></div>"
      );
    })
    .join("");
  var advice = [];
  if (xiHit || yongHit)
    advice.push(
      "名字中含喜神/用神五行：喜神" +
        xy.xiShen +
        "命中 " +
        xiHit +
        " 字，用神" +
        xy.yongShen +
        "命中 " +
        yongHit +
        " 字，对命局有正向补益倾向。",
    );
  else
    advice.push(
      "名字未明显命中喜神/用神五行，若后续改名或取字，可优先考虑" +
        xy.xiShen +
        "、" +
        xy.yongShen +
        "属性。",
    );
  if (avoidHit > 0)
    advice.push(
      "名字中也含忌避五行 " +
        avoidHit +
        " 字，本模型按低权重提醒处理；若主要出现在姓氏，不作为核心扣分项。",
    );
  if (coreWatchNums > 0 || tianWatch > 0)
    advice.push(
      "五格中有 " +
        (coreWatchNums + tianWatch) +
        " 个需观察数理，其中天格多由姓氏决定，只作为提示项，不单独拉低整体结论。",
    );
  if (knownRate < 100)
    advice.push(
      "有部分汉字未收录在常用字表，本次按字形保守估算；若用于正式改名，建议补充康熙笔画表核验。",
    );
  advice.push("姓名互参只作为后天符号层分析，不改变四柱、大运和喜用神主结论。");
  box.innerHTML =
    '<div class="name-bridge-head">' +
    '<div class="name-bridge-score"><div class="num" style="color:' +
    gradeColor +
    ';">' +
    total +
    '</div><div class="label">' +
    grade +
    '</div><div class="name-bridge-note">名命协调度</div></div>' +
    '<div class="name-bridge-panel"><h4>' +
    htmlEscape(name) +
    " · 互参结论</h4>" +
    '<ul class="name-bridge-list">' +
    "<li>八字喜用：喜神" +
    xy.xiShen +
    "，用神" +
    xy.yongShen +
    "；姓名五行分布：" +
    wxLine +
    "。</li>" +
    "<li>命局适配 " +
    baziFit +
    " 分，三才流通 " +
    sancaiScore +
    " 分，五格数理 " +
    fiveGridScore +
    " 分，字表置信 " +
    knownRate +
    "%。</li>" +
    "</ul></div>" +
    "</div>" +
    '<div class="name-char-grid">' +
    charHtml +
    "</div>" +
    '<div class="result-grid" style="margin-top:10px;">' +
    gridRows +
    "</div>" +
    '<div class="name-bridge-panel" style="margin-top:10px;"><h4>现实化建议</h4><ul class="name-bridge-list">' +
    advice
      .map(function (t) {
        return "<li>" + t + "</li>";
      })
      .join("") +
    "</ul></div>";
  return { score: total, grade: grade, name: name };
}
function _doCalcBazi() {
  var _en = document.documentElement.lang === "en";
  if (!(window.M27 && M27.lunar && M27.lunar("bazi"))) {
    var _yRaw = document.getElementById("bazi-year").value.trim(),
      _y = parseInt(_yRaw, 10),
      _m = parseInt(document.getElementById("bazi-month").value, 10),
      _d = parseInt(document.getElementById("bazi-day").value, 10),
      _err = "";
    if (!_yRaw || isNaN(_y)) _err = _en ? "Please enter your birth year." : "请填写出生年份。";
    else if (_y < 1900 || _y > 2100)
      _err = _en ? "Birth year must be between 1900 and 2100." : "出生年份需在 1900–2100 年之间。";
    else if (!isValidYMD(_y, _m, _d))
      _err = _en
        ? "That date does not exist: " + _y + "-" + _m + "-" + _d + ". Please check it."
        : "日期不存在：" + _y + "年" + _m + "月没有" + _d + "日，请检查输入。";
    if (_err) {
      var _r = document.getElementById("bazi-result");
      if (_r) _r.classList.remove("show");
      showToast("⚠ " + _err);
      return;
    }
  }
  if (!M27.ready("bazi")) return;
  var unknown = M27.unknown("bazi");
  var baziName = document.getElementById("bazi-name")
    ? document.getElementById("bazi-name").value.trim()
    : "";
  var year = parseInt(document.getElementById("bazi-year").value);
  var month = parseInt(document.getElementById("bazi-month").value);
  var day = parseInt(document.getElementById("bazi-day").value);
  if (!isValidYMD(year, month, day)) {
    showToast("⚠ 日期无效：" + year + "年" + month + "月没有" + day + "日，请检查输入");
    return;
  }
  var clock = parseInt(document.getElementById("bazi-clock").value);
  if (isNaN(clock)) clock = 12;
  var minute = parseInt(document.getElementById("bazi-minute").value);
  if (isNaN(minute)) minute = 0;
  var gender = document.getElementById("bazi-gender").value;
  var lngText = document.getElementById("bazi-lng")
    ? document.getElementById("bazi-lng").value.trim()
    : "";
  var lng = lngText === "" ? null : parseFloat(lngText);
  if (lngText !== "" && (isNaN(lng) || lng < -180 || lng > 180)) {
    showToast("⚠ 出生地经度应在 -180 到 180 之间");
    return;
  }
  var useTrueSolar = !!(
    document.getElementById("bazi-use-true-solar") &&
    document.getElementById("bazi-use-true-solar").checked &&
    lng != null
  );
  if (unknown) {
    clock = 12;
    minute = 0;
    useTrueSolar = false;
  }
  renderProfileCard();
  var timeCtx = normalizeBaziTime(year, month, day, clock, minute, useTrueSolar, lng);
  var realClock = timeCtx.realClock,
    realMin = timeCtx.realMin,
    dayShift = timeCtx.dayShift;
  var hourIdx = timeCtx.hourIdx;
  var solarNote = unknown ? "时辰不详，按公历当日估算，不作真太阳时校正。" : timeCtx.note;
  if (!unknown) {
    solarNote += _en
      ? " The day pillar changes at 23:00 (the late Zi hour counts as the next day), which may differ from apps that change the day at midnight."
      : " 本站 23:00 换日（晚子时日柱按次日），与 0 点换日的软件可能不同。";
    var _ck = document.getElementById("bazi-use-true-solar");
    if (_ck && _ck.checked && lng == null)
      solarNote += _en
        ? " ⚠ True solar time is on but no birth city/longitude was entered, so no correction was applied and the hour pillar may differ from other apps."
        : " ⚠ 已勾选真太阳时但未填出生城市/经度，未作校正，时柱可能与别家不同；填上出生城市后更准。";
  }
  var birthDt = new Date(year, month - 1, day, clock, minute);
  var solarMonthInfo = getSolarMonthInfo(birthDt);
  var yearPillar = birthDt < jieqiBeijing(year, 2) ? getYearPillar(year - 1) : getYearPillar(year);
  var dayDate = new Date(year, month - 1, day);
  if (dayShift) dayDate.setDate(dayDate.getDate() + dayShift);
  if (realClock === 23) dayDate.setDate(dayDate.getDate() + 1);
  var dYear = dayDate.getFullYear(),
    dMonth = dayDate.getMonth() + 1,
    dDay = dayDate.getDate();
  var dayPillar = getDayPillar(dYear, dMonth, dDay);
  var lunar = solarToLunar(year, month, day);
  var monthPillar = getMonthPillar(yearPillar.gan, solarMonthInfo.monthNum);
  var hourPillar = unknown ? null : getHourPillar(dayPillar.gan, hourIdx);
  var dayGan = dayPillar.gan,
    dayWx = TG_WX[dayGan];
  var mingShenTai = unknown ? null : getBaziMingShenTai(yearPillar, monthPillar, hourPillar);
  var basePillars = [yearPillar, monthPillar, dayPillar];
  if (hourPillar) basePillars.push(hourPillar);
  var energy = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  var mainCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  var stemList = [];
  basePillars.forEach(function (p) {
    energy[TG_WX[p.gan]] += 100;
    mainCount[TG_WX[p.gan]] += 1;
    mainCount[DZ_WX[p.zhi]] += 1;
    stemList.push(p.gan);
    var cg = DZ_CG[p.zhi] || [];
    var wts = cg.length === 1 ? [100] : cg.length === 2 ? [70, 30] : [60, 30, 10];
    cg.forEach(function (g, i) {
      energy[TG_WX[g]] += wts[i] || 0;
      stemList.push(g);
    });
  });
  var xy = computeXiYong2(energy, dayPillar, monthPillar.zhi, basePillars);
  var xiyong = {
    xiShen: xy.xiShen,
    yongShen: xy.yongShen,
    strengthName: xy.strengthName,
    strengthScore: xy.score,
    wxGood: xy.wxGood,
    wxAvoid: xy.wxAvoid,
  };
  var wxNames = ["金", "木", "水", "火", "土"];
  var missing = [],
    weak = [];
  wxNames.forEach(function (wx) {
    var main = mainCount[wx] || 0;
    if ((energy[wx] || 0) === 0) missing.push(wx);
    else if (main <= 1 && (energy[wx] || 0) < 110) weak.push(wx);
  });
  var pillars = [
    { label: "年柱", p: yearPillar, sx: SHENG_XIAO[DI_ZHI.indexOf(yearPillar.zhi)] },
    { label: "月柱", p: monthPillar },
    { label: "日柱", p: dayPillar },
    { label: "时柱", p: hourPillar },
  ];
  if (unknown) pillars.pop();
  var pillarsHtml = "";
  pillars.forEach(function (item, i) {
    var ss = i === 2 ? "日主" : getShiShen(dayGan, item.p.gan);
    pillarsHtml +=
      '<div class="pillar-box" style="animation-delay:' +
      i * 0.15 +
      's;">' +
      '<div class="pillar-label">' +
      item.label +
      "</div>" +
      '<div class="pillar-gan">' +
      item.p.gan +
      "</div>" +
      '<div class="pillar-zhi">' +
      item.p.zhi +
      "</div>" +
      '<div class="pillar-wuxing">' +
      TG_WX[item.p.gan] +
      " · " +
      DZ_WX[item.p.zhi] +
      "</div>" +
      '<div class="pillar-wuxing" style="color:var(--accent-red);">' +
      ss +
      "</div>" +
      "</div>";
  });
  if (unknown)
    pillarsHtml +=
      '<div class="pillar-box"><div class="pillar-label">时柱</div><div class="missing27">不详</div></div>';
  document.getElementById("bazi-pillars").innerHTML = pillarsHtml;
  var lunarStr = getLunarDateStr(lunar);
  var baziStr =
    yearPillar.gan +
    yearPillar.zhi +
    " " +
    monthPillar.gan +
    monthPillar.zhi +
    " " +
    dayPillar.gan +
    dayPillar.zhi +
    (unknown ? " 时柱不详" : " " + hourPillar.gan + hourPillar.zhi);
  var monthBoundary =
    solarMonthInfo.start.name +
    "起，未到" +
    solarMonthInfo.next.name +
    "（" +
    formatBaziJieqiMoment(solarMonthInfo.next.date) +
    "）";
  document.getElementById("bazi-lunar").innerHTML =
    '<div class="result-grid" style="margin-top:10px;">' +
    '<div class="result-item"><div class="label">农历</div><div class="value">' +
    lunarStr +
    "</div></div>" +
    '<div class="result-item"><div class="label">生肖</div><div class="value">' +
    SHENG_XIAO[DI_ZHI.indexOf(yearPillar.zhi)] +
    "</div></div>" +
    '<div class="result-item"><div class="label">八字</div><div class="value" style="font-size:13px;">' +
    baziStr +
    "</div></div>" +
    '<div class="result-item"><div class="label">日主</div><div class="value">' +
    dayGan +
    "（" +
    dayWx +
    "·" +
    TG_YY[dayGan] +
    "）</div></div>" +
    '<div class="result-item"><div class="label">时间口径</div><div class="value" style="font-size:12px;line-height:1.7;">' +
    solarNote +
    "</div></div>" +
    '<div class="result-item"><div class="label">月令边界</div><div class="value" style="font-size:12px;line-height:1.7;">' +
    monthBoundary +
    "</div></div>" +
    (unknown
      ? ""
      : '<div class="result-item"><div class="label">命宫</div><div class="value">' +
        mingShenTai.mingGong.gan +
        mingShenTai.mingGong.zhi +
        "</div></div>" +
        '<div class="result-item"><div class="label">身宫</div><div class="value">' +
        mingShenTai.shenGong.zhi +
        "</div></div>" +
        '<div class="result-item"><div class="label">胎元</div><div class="value">' +
        mingShenTai.taiYuan.gan +
        mingShenTai.taiYuan.zhi +
        "</div></div>") +
    "</div>";
  var wxClassMap = { 金: "jin", 木: "mu", 水: "shui", 火: "huo", 土: "tu" };
  var ssCatName = { yin: "印星", bi: "比劫", shi: "食伤", cai: "财星", sha: "官星" };
  function wxCatOf(wx) {
    if (wx === dayWx) return "bi";
    if (wx === wxShengWo(dayWx)) return "yin";
    if (wx === wxSheng(dayWx)) return "shi";
    if (wx === wxKe(dayWx)) return "cai";
    return "sha";
  }
  var wxStemCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  stemList.forEach(function (g) {
    wxStemCount[TG_WX[g]] += 1;
  });
  var wxHtml = "";
  wxNames.forEach(function (wx) {
    var pct = Math.round((energy[wx] || 0) / (2 * basePillars.length));
    var cat = wxCatOf(wx);
    wxHtml +=
      '<div class="wx-row">' +
      '<div class="wx-ic ' +
      wxClassMap[wx] +
      '">' +
      wx +
      "</div>" +
      '<div class="wx-track"><div class="wx-bar ' +
      wxClassMap[wx] +
      '" style="width:' +
      Math.max(3, pct) +
      '%;"></div></div>' +
      '<div class="wx-pct">' +
      pct +
      "%</div>" +
      '<div class="wx-ss">' +
      wxStemCount[wx] +
      "个" +
      ssCatName[cat] +
      "</div>" +
      "</div>";
  });
  document.getElementById("bazi-wuxing").innerHTML = wxHtml;
  vRadarDraw(energy);
  var wxColor = { 金: "#947139", 木: "#396555", 水: "#315679", 火: "#893d45", 土: "#886549" };
  var wxStateColor = {
    旺: "var(--accent-red)",
    相: "var(--text-secondary)",
    休: "#886549",
    囚: "#396555",
    死: "#315679",
  };
  var wxStateOrder = ["旺", "相", "休", "囚", "死"];
  var wsHtml = "";
  if (xy.wangxiang) {
    var stateToWx = {};
    wxNames.forEach(function (w) {
      if (xy.wangxiang[w]) stateToWx[xy.wangxiang[w]] = w;
    });
    wsHtml =
      '<div class="wangxiang-row">' +
      wxStateOrder
        .map(function (st) {
          var w = stateToWx[st];
          if (!w) return "";
          return (
            '<div class="wx-state"><div class="ws-wx" style="color:' +
            wxColor[w] +
            ';">' +
            w +
            '</div><div class="ws-st" style="color:' +
            (wxStateColor[st] || "") +
            ';">' +
            st +
            "</div></div>"
          );
        })
        .join("") +
      "</div>";
  }
  var strengthHtml = "";
  if (xy.pro) {
    function signed(n) {
      return (n > 0 ? "+" : "") + Math.round(n);
    }
    var ps = xy.pro.parts || {};
    var strengthRows = [
      ["月令", ps.season || 0],
      ["通根", ps.root || 0],
      ["透干", ps.stem || 0],
      ["藏干", ps.hidden || 0],
      ["结构", ps.structure || 0],
    ]
      .map(function (r) {
        var col = r[1] > 0 ? "#4a8a5a" : r[1] < 0 ? "var(--accent-red)" : "var(--text-muted)";
        return (
          '<div class="strength-item"><div class="si-l">' +
          r[0] +
          '</div><div class="si-v" style="color:' +
          col +
          ';">' +
          signed(r[1]) +
          "</div></div>"
        );
      })
      .join("");
    strengthHtml =
      '<div class="strength-panel">' +
      '<div class="strength-head"><span class="strength-pill">' +
      xy.strengthName +
      '</span><span class="strength-score">专业旺衰分 ' +
      signed(xy.pro.score) +
      "</span></div>" +
      '<div class="strength-grid">' +
      strengthRows +
      "</div>" +
      (xy.pro.notes && xy.pro.notes.length
        ? '<div class="strength-notes">' +
          xy.pro.notes
            .map(function (t) {
              return "<span>" + t + "</span>";
            })
            .join("") +
          "</div>"
        : "") +
      "</div>";
  }
  document.getElementById("bazi-tongdang").innerHTML =
    '<div class="td-wrap">' +
    '<div class="td-bar-row">' +
    '<span class="td-label">同党</span>' +
    '<div class="td-bar"><div class="td-tong" style="width:' +
    xy.tongPct +
    '%;">' +
    xy.tongPct +
    "%</div>" +
    '<div class="td-yi" style="width:' +
    xy.yiPct +
    '%;">' +
    xy.yiPct +
    "%</div></div>" +
    '<span class="td-label r">异党</span>' +
    "</div>" +
    '<p style="text-align:center;font-size:12px;color:var(--text-muted);margin-top:8px;">同党（印+比劫）与异党（食伤+财+官杀）只看五行阵营；最终按月令、通根、透干、藏干和调候综合断为 <strong style="color:var(--accent-red);">' +
    xy.strengthName +
    "</strong></p>" +
    wsHtml +
    strengthHtml +
    "</div>";
  function xyCard(label, wx, subKey) {
    return (
      '<div class="xy-box"><div class="xy-l">' +
      label +
      "</div>" +
      '<div class="xy-v" style="color:' +
      wxColor[wx] +
      ';">' +
      wx +
      "</div>" +
      '<div class="xy-sub">' +
      XY_ROLE_SUB[subKey] +
      "</div></div>"
    );
  }
  document.getElementById("bazi-xiyong-panel").innerHTML =
    '<div class="xy-panel">' +
    xyCard("喜神", xy.xiShen, "xi") +
    xyCard("用神", xy.yongShen, "yong") +
    xyCard("忌神", xy.jiShen, "ji") +
    xyCard("仇神", xy.chouShen, "chou") +
    xyCard("闲神", xy.xianShen, "xian") +
    "</div>" +
    '<p style="text-align:center;color:var(--text-muted);font-size:12px;margin-top:8px;">五行缺：<span style="color:var(--accent-red);">' +
    (missing.length ? missing.join("、") : "无") +
    "</span> · 偏弱：" +
    (weak.length ? weak.join("、") : "无") +
    "</p>" +
    '<p style="text-align:center;font-size:12px;margin-top:6px;"><span class="tag ' +
    (xy.yongPower.level === "有力"
      ? "tag-green"
      : xy.yongPower.level === "无力"
        ? "tag-red"
        : "tag-gold") +
    '">用神' +
    xy.yongPower.level +
    "</span> " +
    '<span style="color:var(--text-secondary);">' +
    xy.yongPower.note +
    "</span></p>";
  var yi = YONGSHEN_INTRO[xy.yongShen] || { trait: "", daily: "" };
  var powerAdvice =
    xy.yongPower.level === "有力"
      ? "原局用神有力，以下趋吉建议可作为较明确的长期方向。"
      : xy.yongPower.level === "无力"
        ? "原局用神受制，以下建议只宜渐进辅助；遇其透干通根之岁运时效果才更明显。"
        : "原局用神力量中等，建议以长期、适度的方式补益，不宜过度。";
  document.getElementById("bazi-yongshen-intro").innerHTML =
    '<div class="ys-intro">' +
    '<p><span class="ys-title">用神介绍：</span>每个人五行力量常有偏盛或偏弱，<strong>用神（' +
    xy.yongShen +
    "）</strong>帮助最大，可助你保持平衡、激发优势。</p>" +
    "<p>" +
    yi.trait +
    "</p>" +
    "<p>" +
    yi.daily +
    "</p>" +
    '<p style="color:var(--accent-navy);font-size:12.5px;">' +
    powerAdvice +
    "</p>" +
    '<p style="color:var(--text-muted);font-size:12.5px;">喜神 <strong style="color:' +
    wxColor[xy.xiShen] +
    ';">' +
    xy.xiShen +
    '</strong> 为次要帮助；忌神 <strong style="color:' +
    wxColor[xy.jiShen] +
    ';">' +
    xy.jiShen +
    "</strong> 影响最坏，宜尽量回避。</p>" +
    "</div>";
  var nameBridge = renderBaziNameBridge(baziName, {
    xy: xy,
    dayPillar: dayPillar,
    monthPillar: monthPillar,
    energy: energy,
    mainCount: mainCount,
    missing: missing,
    weak: weak,
  });
  var geju = detectGeju(dayPillar, monthPillar, xy);
  renderGeju34(geju);
  var shishenHtml = '<div class="result-grid">';
  pillars.forEach(function (item, i) {
    var ss = i === 2 ? "日主" : getShiShen(dayGan, item.p.gan);
    var cg = (DZ_CG[item.p.zhi] || [])
      .map(function (g) {
        return g + getShiShen(dayGan, g);
      })
      .join(" ");
    shishenHtml +=
      '<div class="result-item"><div class="label">' +
      item.label +
      " · " +
      item.p.gan +
      item.p.zhi +
      '</div><div class="value">天干：' +
      ss +
      '<br><span style="font-size:11px;color:var(--text-muted);">支藏：' +
      cg +
      "</span></div></div>";
  });
  shishenHtml += "</div>";
  document.getElementById("bazi-shishen").innerHTML = shishenHtml;
  var shenshaByPillar = getPillarShenSha(basePillars);
  renderPillarShenSha(pillars, shenshaByPillar);
  var shenshaList = [];
  shenshaByPillar.forEach(function (list) {
    list.forEach(function (s) {
      shenshaList.push(s);
    });
  });
  var shenshaHtml = "";
  if (shenshaList.length === 0) {
    shenshaHtml = '<p style="text-align:center;color:var(--text-muted);">命局神煞不显，平淡是真。</p>';
  } else {
    shenshaHtml = '<div class="result-grid">';
    var seen = {};
    shenshaList.forEach(function (s) {
      var key = s.name + s.pillarIndex;
      if (seen[key]) return;
      seen[key] = true;
      var tagClass =
        s.kind === "good" || s.name.indexOf("贵人") >= 0
          ? "tag-green"
          : s.kind === "bad" || s.name === "空亡" || s.name === "羊刃"
            ? "tag-red"
            : "tag-gold";
      shenshaHtml +=
        '<div class="result-item"><div class="label"><span class="tag ' +
        tagClass +
        '">' +
        s.name +
        "</span></div>" +
        '<div class="value">' +
        pillars[s.pillarIndex].label +
        " · " +
        s.gan +
        s.zhi +
        '<br><span style="font-size:11px;color:var(--text-muted);">' +
        s.desc +
        "</span></div></div>";
    });
    shenshaHtml += "</div>";
  }
  document.getElementById("bazi-shensha").innerHTML = shenshaHtml;
  var nowYear = new Date().getFullYear();
  var dayunInfo = calculateDaYun(yearPillar, monthPillar, gender, year, month, day, {
    basePillars: basePillars,
    dayPillar: dayPillar,
    xy: xy,
    clock: clock,
    minute: minute,
    throughYear: nowYear + 9,
  });
  var currentAge = nowYear - year;
  var goodSet = {},
    avoidSet = {};
  (xy.wxGood || []).forEach(function (w) {
    goodSet[w] = true;
  });
  (xy.wxAvoid || []).forEach(function (w) {
    avoidSet[w] = true;
  });
  var startInfo =
    '<p style="font-size:13px;color:var(--text-muted);margin-bottom:8px;">' +
    (dayunInfo.forward ? "阳男阴女·顺排" : "阴男阳女·逆排") +
    " · 起运约 " +
    dayunInfo.startAge +
    " 岁" +
    (dayunInfo.startMonths ? " " + dayunInfo.startMonths + " 个月" : "") +
    (unknown
      ? "（三柱估算，交运日期待核）"
      : dayunInfo.startSolarText
        ? "（" + dayunInfo.startSolarText + " 交运）"
        : "") +
    " · 当前约 " +
    currentAge +
    " 岁（点击大运查看流年）</p>";
  var trackHtml = '<div class="dayun-track" tabindex="0" role="region" aria-label="大运排表">';
  dayunInfo.dayuns.forEach(function (dy, idx) {
    var inRange = dayunInfo.forYear(nowYear) === dy;
    var ganWx = TG_WX[dy.gan],
      zhiWx = DZ_WX[dy.zhi];
    var jx = dy.dynamic ? dy.dynamic.score : 50 + scoreGz(ganWx, zhiWx, goodSet, avoidSet) * 12;
    var col = jx >= 62 ? "#4a8a5a" : jx <= 42 ? "#b44a3a" : "var(--text-secondary)";
    var jxTx = jx >= 62 ? "吉" : jx <= 42 ? "凶" : "平";
    trackHtml +=
      '<div class="dayun-step' +
      (inRange ? " current" : "") +
      '" onclick="expandDayunLiunian(' +
      idx +
      ',this)">' +
      '<div class="dy-age">' +
      dy.startAge +
      "-" +
      dy.endAge +
      "岁</div>" +
      '<div class="dy-gz" style="color:' +
      col +
      ';">' +
      dy.gan +
      dy.zhi +
      "</div>" +
      '<div class="dy-yr">' +
      dy.startYear +
      "起</div>" +
      '<div class="dy-jx" style="color:' +
      col +
      ';">' +
      jxTx +
      " " +
      Math.round(jx) +
      "</div></div>";
  });
  trackHtml += '</div><div id="bazi-liunian-detail"></div>';
  document.getElementById("bazi-dayun").innerHTML = startInfo + trackHtml;
  var liunian = [];
  for (var ly = nowYear; ly < nowYear + 10; ly++) {
    var lp = getYearPillar(ly);
    var activeDy = dayunInfo.forYear(ly);
    var dyn = analyzeBaziDynamic(basePillars, dayPillar, monthPillar.zhi, activeDy, lp, xy);
    liunian.push({
      year: ly,
      gz: lp.gan + lp.zhi,
      score: dyn.score,
      ganWx: TG_WX[lp.gan],
      zhiWx: DZ_WX[lp.zhi],
      dynamic: dyn,
      dayun: activeDy && activeDy.gan + activeDy.zhi,
    });
  }
  drawDayunChart(liunian);
  var monthScores = BaziTopics.computeMonthScores(basePillars, xy, nowYear);
  BAZI_STATE = {
    name: baziName,
    year: year,
    month: month,
    day: day,
    unknown: unknown,
    clock: unknown ? null : clock,
    minute: unknown ? null : minute,
    gender: gender,
    lng: lng,
    useTrueSolar: useTrueSolar,
    solarNote: solarNote,
    solarMonthInfo: solarMonthInfo,
    yearPillar: yearPillar,
    monthPillar: monthPillar,
    dayPillar: dayPillar,
    hourPillar: hourPillar,
    baziStr: baziStr,
    lunarStr: lunarStr,
    xy: xy,
    geju: geju,
    dayunInfo: dayunInfo,
    basePillars: basePillars,
    mingShenTai: mingShenTai,
    liunian: liunian,
    shenshaByPillar: shenshaByPillar,
    goodSet: goodSet,
    avoidSet: avoidSet,
    currentAge: currentAge,
    dayName: dayGan,
    nameBridge: nameBridge,
  };
  M27.bazi(BAZI_STATE, energy);
  BaziTopics.render(BAZI_STATE, energy, monthScores);
  if (!unknown) M25.climate(BAZI_STATE);
  try {
    renderSixSteps(BAZI_STATE, energy);
  } catch (err) {
    console.error(err);
    document.getElementById("six-guide").textContent = "向导加载失败";
  }
  saveHistory("bazi", {
    name: baziName,
    year: year,
    month: month,
    day: day,
    unknown: unknown,
    clock: unknown ? null : clock,
    minute: unknown ? null : minute,
    gender: gender,
    city: document.getElementById("bazi-lng-city")?.value || "",
    lunarInput: M27.lunar("bazi"),
    lng: lng,
    useTrueSolar: useTrueSolar,
    summary:
      (baziName ? baziName + " · " : "") +
      baziStr +
      " · " +
      SHENG_XIAO[DI_ZHI.indexOf(yearPillar.zhi)] +
      " · " +
      dayGan +
      dayWx +
      " · " +
      xy.strengthName,
  });
  showResult("bazi-result");
  buildBaziAnchorNav();
  showToast("八字排盘完成！");
}
function scoreGz(ganWx, zhiWx, goodSet, avoidSet) {
  var s = 0;
  [ganWx, zhiWx].forEach(function (w) {
    if (goodSet[w]) s++;
    else if (avoidSet[w]) s--;
  });
  return s;
}
function wxRoleKey(dayWx, targetWx) {
  if (targetWx === wxShengWo(dayWx)) return "yin";
  if (targetWx === dayWx) return "bi";
  if (targetWx === wxSheng(dayWx)) return "shi";
  if (targetWx === wxKe(dayWx)) return "cai";
  if (targetWx === wxKeWo(dayWx)) return "sha";
  return "xian";
}
function uniqWx(arr) {
  var seen = {},
    out = [];
  arr.forEach(function (w) {
    if (w && !seen[w]) {
      seen[w] = true;
      out.push(w);
    }
  });
  return out;
}
function buildBaziEnergy(pillars, weights) {
  var energy = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  var mainCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  (pillars || []).forEach(function (p, idx) {
    if (!p) return;
    var wt = weights && weights[idx] != null ? weights[idx] : 1;
    var gw = TG_WX[p.gan],
      zw = DZ_WX[p.zhi];
    energy[gw] += 100 * wt;
    mainCount[gw] += 1;
    mainCount[zw] += 1;
    var cg = DZ_CG[p.zhi] || [];
    var wts = cg.length === 1 ? [100] : cg.length === 2 ? [70, 30] : [60, 30, 10];
    cg.forEach(function (g, i) {
      energy[TG_WX[g]] += (wts[i] || 0) * wt;
    });
  });
  return { energy: energy, mainCount: mainCount };
}
var CHANGSHENG_STAGES = [
  "长生",
  "沐浴",
  "冠带",
  "临官",
  "帝旺",
  "衰",
  "病",
  "死",
  "墓",
  "绝",
  "胎",
  "养",
];
var CHANGSHENG_START = { 木: "亥", 火: "寅", 土: "寅", 金: "巳", 水: "申" };
function getYongShenStage(wx, zhi) {
  var start = DI_ZHI.indexOf(CHANGSHENG_START[wx]),
    zi = DI_ZHI.indexOf(zhi);
  if (start < 0 || zi < 0) return { stage: "未知", rank: 0 };
  var idx = (zi - start + 12) % 12;
  return { stage: CHANGSHENG_STAGES[idx], rank: idx };
}
function assessYongShenPower(yongWx, dayPillar, pillars) {
  pillars = pillars || [];
  var visible = 0,
    roots = 0,
    rootBranches = [],
    control = 0;
  var controlWx = wxKeWo(yongWx);
  pillars.forEach(function (p, idx) {
    if (!p) return;
    if (idx !== 2 && TG_WX[p.gan] === yongWx) visible++;
    var cg = DZ_CG[p.zhi] || [];
    if (
      cg.some(function (g) {
        return TG_WX[g] === yongWx;
      })
    ) {
      roots++;
      rootBranches.push(p.zhi);
    }
    if (TG_WX[p.gan] === controlWx) control++;
    if (
      cg.some(function (g) {
        return TG_WX[g] === controlWx;
      })
    )
      control += 0.35;
  });
  var has冲 = false;
  for (var i = 0; i < rootBranches.length; i++)
    for (var j = 0; j < pillars.length; j++) {
      if (pillars[j] && LIU_CHONG[rootBranches[i]] === pillars[j].zhi) has冲 = true;
    }
  var level = "中等",
    note = "用神有根但未充分透干";
  if (visible > 0 && roots > 0 && control < 1.25 && !has冲) {
    level = "有力";
    note = "用神透干且通根，得地有力";
  } else if (control >= 1.25 || (has冲 && roots > 0)) {
    level = "无力";
    note = "用神受冲克或被制，发挥受限";
  } else if (!visible && roots > 0) {
    level = "中等";
    note = "用神仅藏于地支，力量中等";
  } else if (!visible && roots === 0) {
    level = "无力";
    note = "用神不透干且无根，力量不足";
  }
  return {
    level: level,
    note: note,
    visible: visible,
    roots: roots,
    controlled: control >= 1.25 || has冲,
  };
}
function getGanRole(dayGan, gan) {
  var ss = getShiShen(dayGan, gan);
  return (
    {
      正官: "官",
      七杀: "杀",
      正财: "财",
      偏财: "财",
      正印: "印",
      偏印: "枭",
      食神: "食",
      伤官: "伤",
      比肩: "比",
      劫财: "劫",
    }[ss] || ""
  );
}
function getDynamicInteractions(basePillars, dayun, liunian) {
  var natal = basePillars || [],
    events = [],
    favorable = 0,
    unfavorable = 0;
  var dy = dayun || {},
    ly = liunian || {};
  var injected = [dy, ly].filter(function (p) {
    return p && p.gan && p.zhi;
  });
  function stemControls(a, b) {
    var aw = TG_WX[a],
      bw = TG_WX[b];
    return wxKe(aw) === bw || wxKe(bw) === aw;
  }
  injected.forEach(function (p) {
    natal.forEach(function (n) {
      if (!n) return;
      var isBranchClash = LIU_CHONG[p.zhi] === n.zhi;
      var isStemControl = stemControls(p.gan, n.gan);
      if (isBranchClash && isStemControl) {
        events.push("天克地冲：" + p.gan + p.zhi + "冲克" + n.gan + n.zhi);
        unfavorable += 0.75;
      }
      if (isBranchClash) {
        events.push("地支冲原局" + n.zhi + "（" + p.zhi + n.zhi + "）");
        unfavorable += 1;
      }
      if (LIU_HE[p.zhi] === n.zhi) {
        events.push("地支合原局" + n.zhi + "（" + p.zhi + n.zhi + "）");
        favorable += 0.35;
      }
      if (isStemControl) {
        events.push("天干相克" + p.gan + n.gan);
        unfavorable += 0.45;
      }
    });
  });
  if (dy.gan && ly.gan && dy.gan === ly.gan && dy.zhi === ly.zhi) {
    events.push("岁运并临：" + dy.gan + dy.zhi);
    unfavorable += 0.35;
  }
  var all = natal.concat(injected),
    z = all.map(function (p) {
      return p.zhi;
    });
  Object.keys(SAN_HE_GROUP).forEach(function (wx) {
    var g = SAN_HE_GROUP[wx];
    if (
      g.every(function (x) {
        return z.indexOf(x) >= 0;
      })
    ) {
      events.push("三合" + wx + "局被引动");
      favorable += 0.8;
    }
  });
  Object.keys(SAN_HUI).forEach(function (wx) {
    var g = SAN_HUI[wx];
    if (
      g.every(function (x) {
        return z.indexOf(x) >= 0;
      })
    ) {
      events.push("三会" + wx + "方被引动");
      favorable += 0.8;
    }
  });
  return { events: uniqWx(events), favorable: favorable, unfavorable: unfavorable };
}
function analyzeBaziDynamic(basePillars, dayPillar, monthZhi, dayun, liunian, natalXy) {
  var p = (basePillars || []).slice(0, 4).concat([dayun, liunian]).filter(Boolean);
  var weights = (basePillars || [])
    .slice(0, 4)
    .filter(Boolean)
    .map(function () {
      return 1;
    });
  if (dayun) weights.push(0.85);
  if (liunian) weights.push(0.65);
  var built = buildBaziEnergy(p, weights);
  var xy = computeXiYong2(built.energy, dayPillar, monthZhi, p, {
    dynamic: true,
    natalSpecial: natalXy && natalXy.pro && natalXy.pro.special,
    preserveSpecial: true,
  });
  var natalScore = natalXy && natalXy.pro ? natalXy.pro.score : 0;
  var dyGain = Math.max(
    -18,
    Math.min(18, Math.round((Math.abs(natalScore) - Math.abs(xy.pro.score)) * 0.55)),
  );
  var inter = getDynamicInteractions(basePillars, dayun, liunian);
  var stage = getYongShenStage(natalXy && natalXy.yongShen, dayun && dayun.zhi);
  var stageBonus =
    {
      长生: 5,
      临官: 9,
      帝旺: 11,
      冠带: 3,
      沐浴: 1,
      衰: -2,
      病: -5,
      死: -7,
      墓: -4,
      绝: -9,
      胎: -1,
      养: 2,
    }[stage.stage] || 0;
  var baseGood = 0;
  [
    dayun && TG_WX[dayun.gan],
    dayun && DZ_WX[dayun.zhi],
    liunian && TG_WX[liunian.gan],
    liunian && DZ_WX[liunian.zhi],
  ].forEach(function (w) {
    if (!w) return;
    if (natalXy && w === natalXy.yongShen) baseGood += 12;
    else if (natalXy && w === natalXy.xiShen) baseGood += 7;
    else if (natalXy && w === natalXy.jiShen) baseGood -= 9;
    else if (natalXy && w === natalXy.chouShen) baseGood -= 12;
  });
  var score = Math.max(
    5,
    Math.min(
      100,
      50 +
        baseGood +
        dyGain +
        stageBonus +
        Math.round(inter.favorable * 5) -
        Math.round(inter.unfavorable * 8),
    ),
  );
  return {
    xy: xy,
    score: score,
    interactions: inter,
    yongStage: stage,
    strengthDelta: Math.round(xy.pro.score - natalScore),
    yongShift:
      natalXy && natalXy.yongShen !== xy.yongShen ? { from: natalXy.yongShen, to: xy.yongShen } : null,
  };
}
function getBaziMingShenTai(yearPillar, monthPillar, hourPillar) {
  var mIdx = DI_ZHI.indexOf(monthPillar.zhi),
    hIdx = DI_ZHI.indexOf(hourPillar.zhi);
  var mNum = ((mIdx - 2 + 12) % 12) + 1;
  var hNum = ((hIdx - 2 + 12) % 12) + 1;
  var mingNum = 26 - (mNum + hNum);
  while (mingNum > 12) mingNum -= 12;
  while (mingNum < 1) mingNum += 12;
  var shenNum = mNum + hNum;
  while (shenNum > 12) shenNum -= 12;
  var mingP = getMonthPillar(yearPillar.gan, mingNum);
  var shenZhi = DI_ZHI[(shenNum + 1) % 12];
  var tgIdx = (TIAN_GAN.indexOf(monthPillar.gan) + 1) % 10;
  var tzIdx = (DI_ZHI.indexOf(monthPillar.zhi) + 3) % 12;
  return {
    mingGong: { gan: mingP.gan, zhi: mingP.zhi, num: mingNum },
    shenGong: { zhi: shenZhi, num: shenNum },
    taiYuan: { gan: TIAN_GAN[tgIdx], zhi: DI_ZHI[tzIdx] },
  };
}
var SAN_HUI = {
  木: ["寅", "卯", "辰"],
  火: ["巳", "午", "未"],
  金: ["申", "酉", "戌"],
  水: ["亥", "子", "丑"],
};
var SAN_HE_GROUP = {
  水: ["申", "子", "辰"],
  火: ["寅", "午", "戌"],
  金: ["巳", "酉", "丑"],
  木: ["亥", "卯", "未"],
};
var GAN_HE_HUA = {
  甲: { p: "己", hua: "土" },
  己: { p: "甲", hua: "土" },
  乙: { p: "庚", hua: "金" },
  庚: { p: "乙", hua: "金" },
  丙: { p: "辛", hua: "水" },
  辛: { p: "丙", hua: "水" },
  丁: { p: "壬", hua: "木" },
  壬: { p: "丁", hua: "木" },
  戊: { p: "癸", hua: "火" },
  癸: { p: "戊", hua: "火" },
};
var ZHUAN_WANG_NAME = { 木: "曲直格", 火: "炎上格", 土: "稼穑格", 金: "从革格", 水: "润下格" };
function detectSpecialPattern(dayPillar, monthZhi, pillars, energy) {
  pillars = pillars || [];
  if (pillars.length < 4) return null;
  var dayWx = TG_WX[dayPillar.gan];
  var yin = wxShengWo(dayWx),
    bi = dayWx,
    shi = wxSheng(dayWx),
    cai = wxKe(dayWx),
    sha = wxKeWo(dayWx);
  var branches = pillars.map(function (p) {
    return p ? p.zhi : null;
  });
  var stems = pillars.map(function (p) {
    return p ? p.gan : null;
  });
  var totalE = 0;
  ["金", "木", "水", "火", "土"].forEach(function (w) {
    totalE += energy[w] || 0;
  });
  totalE = totalE || 1;
  function pct(w) {
    return (energy[w] || 0) / totalE;
  }
  var mMainWx = TG_WX[(DZ_CG[monthZhi] || [monthZhi])[0]] || DZ_WX[monthZhi];
  function stemHasRole(roleWx) {
    return stems.some(function (g, i) {
      return i !== 2 && g && TG_WX[g] === roleWx;
    });
  }
  function branchesOfWx(wx) {
    var fang = SAN_HUI[wx] || [],
      ju = SAN_HE_GROUP[wx] || [];
    return branches.filter(function (z) {
      return z && (DZ_WX[z] === wx || fang.indexOf(z) >= 0 || ju.indexOf(z) >= 0);
    }).length;
  }
  function hasFangOrJu(wx) {
    var fang = SAN_HUI[wx] || [],
      ju = SAN_HE_GROUP[wx] || [];
    function complete(group) {
      return (
        group.length === 3 &&
        group.every(function (z) {
          return branches.indexOf(z) >= 0;
        })
      );
    }
    return complete(fang) || complete(ju);
  }
  var dayHasRoot = branches.some(function (z) {
    return (DZ_CG[z] || []).some(function (g) {
      return TG_WX[g] === dayWx;
    });
  });
  var dayHasYin =
    stems.some(function (g, i) {
      return i !== 2 && g && TG_WX[g] === yin;
    }) ||
    branches.some(function (z) {
      return (DZ_CG[z] || []).some(function (g) {
        return TG_WX[g] === yin;
      });
    });
  var sameParty = pct(bi) + pct(yin);
  if (
    (mMainWx === bi || mMainWx === yin) &&
    hasFangOrJu(bi) &&
    sameParty >= 0.7 &&
    !stemHasRole(sha) &&
    pct(sha) < 0.1 &&
    pct(cai) < 0.15
  ) {
    return {
      type: "zhuanwang",
      name: ZHUAN_WANG_NAME[dayWx],
      yongWx: [bi, yin, shi],
      jiWx: [sha, cai],
      note: "专旺（一行得气），顺其旺势，喜比劫印绶与食伤秀气，最忌财官逆克。",
    };
  }
  var heInfo = GAN_HE_HUA[dayPillar.gan];
  if (heInfo) {
    var partnerIdx = -1;
    [1, 3].forEach(function (i) {
      if (stems[i] === heInfo.p) partnerIdx = i;
    });
    var huaWx = heInfo.hua;
    var kePartner = false;
    stems.forEach(function (g, i) {
      if (i !== 2 && g && wxKe(TG_WX[g]) === huaWx && TG_WX[g] !== dayWx) kePartner = true;
    });
    if (partnerIdx >= 0 && mMainWx === huaWx && pct(huaWx) >= 0.42 && !dayHasRoot && !kePartner) {
      var huaSheng = wxShengWo(huaWx),
        huaXie = wxSheng(huaWx);
      return {
        type: "huaqi",
        name: "化气格（化" + huaWx + "）",
        yongWx: [huaWx, huaSheng],
        jiWx: [wxKe(huaWx), wxKeWo(huaWx)],
        note:
          "日主与相邻之干相合、化神" + huaWx + "当令成局且日主无根，从化论命，喜生助化神，忌克破化神。",
      };
    }
  }
  var congThreshold = 0.55;
  if (!dayHasRoot && !dayHasYin && mMainWx !== bi && mMainWx !== yin) {
    var caiE = pct(cai),
      shaE = pct(sha),
      shiE = pct(shi);
    var maxYi = Math.max(caiE, shaE, shiE);
    if (caiE + shaE + shiE >= 0.78 && maxYi >= 0.3) {
      if (shaE === maxYi && shaE >= 0.34) {
        return {
          type: "congsha",
          name: "从杀格",
          yongWx: [sha, cai],
          jiWx: [bi, yin],
          note: "日主无根无印，官杀独旺，弃命从杀，喜财生官杀、忌比劫印绶帮身逆势。",
        };
      }
      if (caiE === maxYi && caiE >= congThreshold - 0.2) {
        return {
          type: "congcai",
          name: "从财格",
          yongWx: [cai, shi],
          jiWx: [bi, yin],
          note: "日主无根无印，财星独旺，弃命从财，喜食伤生财、忌比劫夺财与印星。",
        };
      }
      if (shiE === maxYi && shiE >= 0.34) {
        return {
          type: "conger",
          name: "从儿格",
          yongWx: [shi, cai],
          jiWx: [yin, sha],
          note: "日主无根无印，食伤独旺（从儿），喜财泄秀、忌印星夺食与官杀。",
        };
      }
    }
  }
  return null;
}
function analyzeBaziStrength(dayPillar, monthZhi, pillars, energy, ratio, analysisOptions) {
  var dayWx = TG_WX[dayPillar.gan];
  var yin = wxShengWo(dayWx),
    bi = dayWx,
    shi = wxSheng(dayWx),
    cai = wxKe(dayWx),
    sha = wxKeWo(dayWx);
  var parts = { season: 0, root: 0, stem: 0, hidden: 0, structure: 0 };
  var notes = [];
  pillars = pillars || [];
  energy = energy || {};
  var branchPos = [0.8, 1.4, 1.2, 1];
  var stemPos = [0.85, 1.2, 0, 0.95];
  var dryHotZhi = { 巳: 1, 午: 1, 未: 1, 戌: 1 };
  var coldWetZhi = { 亥: 1, 子: 1, 丑: 1 };
  var branches = pillars.map(function (p) {
    return p ? p.zhi : null;
  });
  var chonged = [],
    heBan = [];
  for (var initI = 0; initI < branches.length; initI++) {
    chonged[initI] = false;
    heBan[initI] = false;
  }
  for (var ia = 0; ia < branches.length; ia++) {
    for (var ib = 0; ib < branches.length; ib++) {
      if (ia === ib || !branches[ia] || !branches[ib]) continue;
      if (LIU_CHONG[branches[ia]] === branches[ib]) chonged[ia] = true;
      if (LIU_HE[branches[ia]] === branches[ib]) heBan[ia] = true;
    }
  }
  var sanHeWx = null,
    sanHeCount = 0;
  Object.keys(SAN_HE_GROUP).forEach(function (w) {
    var present = SAN_HE_GROUP[w].filter(function (z) {
      return branches.indexOf(z) >= 0;
    }).length;
    if (present >= 2 && present > sanHeCount) {
      sanHeCount = present;
      sanHeWx = w;
    }
  });
  var mHidden = DZ_CG[monthZhi] || [monthZhi];
  var mMain = mHidden[0] || monthZhi;
  var mRole = wxRoleKey(dayWx, TG_WX[mMain] || DZ_WX[monthZhi]);
  var seasonMain = { yin: 32, bi: 45, shi: -14, cai: -22, sha: -28, xian: 0 };
  var seasonHid = { yin: 7, bi: 10, shi: -4, cai: -6, sha: -8, xian: 0 };
  parts.season += seasonMain[mRole] || 0;
  mHidden.forEach(function (g, i) {
    if (i === 0) return;
    var role = wxRoleKey(dayWx, TG_WX[g]);
    parts.season += (seasonHid[role] || 0) * (i === 1 ? 0.5 : 0.28);
  });
  var deLing = mRole === "bi" || mRole === "yin";
  if (mRole === "bi") notes.push("日主当令，得月令之旺");
  else if (mRole === "yin") notes.push("月令印星生身");
  else if (mRole === "sha") notes.push("月令官杀克身，失令");
  else if (mRole === "cai") notes.push("月令财星耗身，失令");
  else if (mRole === "shi") notes.push("月令食伤泄身，失令");
  var rootScore = 0,
    exactRoot = 0,
    biVisible = 0,
    yinVisible = 0;
  var shaPressure = energy[sha] || 0;
  var dryHot = 0,
    coldWet = 0;
  var rootBaseByPos = [0, 0, 0, 0, 0, 0];
  pillars.forEach(function (p, idx) {
    if (!p) return;
    if (dryHotZhi[p.zhi]) dryHot++;
    if (coldWetZhi[p.zhi]) coldWet++;
    var cg = DZ_CG[p.zhi] || [];
    var posW = branchPos[idx] != null ? branchPos[idx] : idx === 4 ? 0.85 : idx === 5 ? 0.65 : 1;
    if (chonged[idx]) posW *= 0.45;
    else if (heBan[idx]) posW *= 0.75;
    cg.forEach(function (g, hi) {
      var qi = hi === 0 ? 10 : hi === 1 ? 5 : 2;
      var gWx = TG_WX[g];
      if (gWx === dayWx) {
        var isExact = g === dayPillar.gan;
        var base = qi * (isExact ? 1.4 : 1.15);
        rootScore += base * posW;
        rootBaseByPos[idx] += base;
        if (isExact) exactRoot += base * posW;
      } else if (gWx === yin) {
        rootScore += qi * 0.45 * posW;
      }
    });
  });
  if (sanHeWx && (sanHeWx === dayWx || sanHeWx === yin)) {
    rootScore += (sanHeWx === dayWx ? 14 : 8) * (sanHeCount >= 3 ? 1.3 : 1);
    notes.push(sanHeCount >= 3 ? "三合成局助身" : "半合助身");
  }
  parts.root = rootScore;
  var stemScore = { yin: 12, bi: 14, shi: -8, cai: -10, sha: -12, xian: 0 };
  pillars.forEach(function (p, idx) {
    if (!p || idx === 2) return;
    var g = p.gan;
    var sRole = wxRoleKey(dayWx, TG_WX[g]);
    var rooted = false;
    for (var k = 0; k < branches.length; k++) {
      if (!branches[k] || chonged[k]) continue;
      var cg2 = DZ_CG[branches[k]] || [];
      for (var m2 = 0; m2 < cg2.length; m2++) {
        if (TG_WX[cg2[m2]] === TG_WX[g]) {
          rooted = true;
          break;
        }
      }
      if (rooted) break;
    }
    var stemWeight = stemPos[idx] != null ? stemPos[idx] : idx === 4 ? 0.85 : idx === 5 ? 0.65 : 1;
    var floatFactor = rooted ? 1 : 0.4;
    parts.stem += (stemScore[sRole] || 0) * stemWeight * floatFactor;
    if (sRole === "bi" && rooted) biVisible += 1;
    if (sRole === "yin") yinVisible += 1;
  });
  var hiddenPos = [0.8, 1.3, 1.1, 0.9];
  var hiddenWt = [1, 0.5, 0.3];
  var hiddenScore = { yin: 5, bi: 6, shi: -2.5, cai: -3.5, sha: -4.5, xian: 0 };
  pillars.forEach(function (p, idx) {
    if (!p) return;
    (DZ_CG[p.zhi] || []).forEach(function (g, hi) {
      if (TG_WX[g] === dayWx) return;
      var role = wxRoleKey(dayWx, TG_WX[g]);
      parts.hidden += (hiddenScore[role] || 0) * (hiddenWt[hi] || 0.25) * (hiddenPos[idx] || 1);
    });
  });
  var hasRoot = rootScore >= 12;
  var hasStrongRoot = rootScore >= 24 || exactRoot >= 14;
  var hasYin = yinVisible > 0 || (energy[yin] || 0) >= 90;
  if (hasRoot) {
    parts.structure += hasStrongRoot ? 4 : 2;
    notes.push(hasStrongRoot ? "日主通根有力" : "日主通根");
  } else notes.push("日主无根");
  if (hasYin) {
    parts.structure += 2;
    notes.push("印星护身");
  }
  if (shaPressure >= 180 && hasYin) {
    notes.push("杀印相生，化杀为权");
  } else if (shaPressure >= 240 && !hasYin) {
    parts.structure -= 6;
    notes.push("官杀重而无印，压力大");
  }
  if (rootBaseByPos[1] > 0 && chonged[1]) notes.push("月令根遇冲，力有折损");
  if (dryHot >= 2 && coldWet === 0) {
    parts.structure -= 3;
    if (dayWx === "水" || dayWx === "木") notes.push("局燥，喜金水调候润通");
    else notes.push("火土偏燥，宜金水调候");
  } else if (coldWet >= 2 && dryHot === 0) {
    parts.structure -= 3;
    if (dayWx === "水" || dayWx === "木") notes.push("寒湿，喜火调候暖局");
    else notes.push("金水偏寒，宜火调候");
  }
  var score = parts.season + parts.root + parts.stem + parts.hidden + parts.structure;
  var special =
    analysisOptions && analysisOptions.dynamic && analysisOptions.preserveSpecial
      ? analysisOptions.natalSpecial || null
      : detectSpecialPattern(dayPillar, monthZhi, pillars, energy);
  var name;
  var pureFollow = !hasRoot && !hasYin && !deLing;
  if (special && special.type === "zhuanwang") {
    name = "从强格";
    notes.unshift(special.name + "，一行得气");
  } else if (special && special.type === "huaqi") {
    name = "从强格";
    notes.unshift(special.name);
  } else if (
    special &&
    (special.type === "congcai" || special.type === "congsha" || special.type === "conger")
  ) {
    name = "从弱格";
    notes.unshift(special.name);
  } else if (ratio > 0.8 && score > 42 && deLing && (mRole === "bi" || mRole === "yin")) {
    name = "从强格";
  } else if (ratio < 0.15 && score < -42 && pureFollow && exactRoot === 0) {
    name = "从弱格";
  } else if (score >= 26) name = "身强";
  else if (score >= 9) name = "中和偏强";
  else if (score > -9) name = "中和";
  else if (score > -26) name = hasRoot || hasYin ? "中和偏弱" : "身弱";
  else name = hasRoot || hasYin ? "身弱有根" : "身弱";
  if (!special && name !== "从强格" && name !== "从弱格") {
    if (mRole === "bi") {
      if (name === "中和" || name === "中和偏弱" || name === "身弱" || name === "身弱有根")
        name = "中和偏强";
    } else if (mRole === "yin") {
      if (name === "身弱" || name === "身弱有根") name = "中和偏弱";
    }
  }
  return {
    score: Math.round(score),
    parts: {
      season: Math.round(parts.season),
      root: Math.round(parts.root),
      stem: Math.round(parts.stem),
      hidden: Math.round(parts.hidden),
      structure: Math.round(parts.structure),
    },
    notes: uniqWx(notes).slice(0, 6),
    deLing: deLing,
    hasRoot: hasRoot,
    hasYin: hasYin,
    dryHot: dryHot,
    coldWet: coldWet,
    shaPressure: shaPressure,
    special: special,
    strengthName: name,
    dynamic: !!(analysisOptions && analysisOptions.dynamic),
    analyzedPillarCount: pillars.length,
  };
}
function computeXiYong2(energy, dayPillar, monthZhi, pillars, options) {
  var dayWx = TG_WX[dayPillar.gan];
  var yin = wxShengWo(dayWx),
    bi = dayWx,
    shi = wxSheng(dayWx),
    cai = wxKe(dayWx),
    sha = wxKeWo(dayWx);
  var tong = (energy[yin] || 0) + (energy[bi] || 0);
  var yi = (energy[shi] || 0) + (energy[cai] || 0) + (energy[sha] || 0);
  var total = tong + yi || 1;
  var ratio = tong / total;
  var tongPct = Math.round(ratio * 100),
    yiPct = 100 - tongPct;
  var wangxiang = null;
  if (monthZhi) {
    var mWx = DZ_WX[monthZhi];
    wangxiang = {};
    wangxiang[mWx] = "旺";
    wangxiang[wxSheng(mWx)] = "相";
    wangxiang[wxShengWo(mWx)] = "休";
    wangxiang[wxKeWo(mWx)] = "囚";
    wangxiang[wxKe(mWx)] = "死";
  }
  var pro = analyzeBaziStrength(dayPillar, monthZhi, pillars || [], energy, ratio, options || null);
  var name = pro.strengthName;
  var yongShen, xiShen, jiShen, chouShen, xianShen;
  var isStrongSide = name === "身强" || name === "中和偏强";
  if (name === "从强格") {
    yongShen = bi;
    xiShen = yin;
    jiShen = sha;
    chouShen = cai;
    xianShen = shi;
  } else if (name === "从弱格") {
    yongShen = cai;
    xiShen = sha;
    jiShen = yin;
    chouShen = bi;
    xianShen = shi;
  } else if (name === "中和偏弱" || name.indexOf("弱") >= 0) {
    yongShen = yin;
    xiShen = bi;
    jiShen = sha;
    chouShen = cai;
    xianShen = shi;
  } else if (isStrongSide) {
    yongShen = shi;
    xiShen = cai;
    jiShen = yin;
    chouShen = bi;
    xianShen = sha;
  } else {
    yongShen = shi;
    xiShen = cai;
    jiShen = yin;
    chouShen = bi;
    xianShen = sha;
  }
  if (!isStrongSide && name !== "从强格" && name !== "从弱格" && (pro.shaPressure || 0) >= 180) {
    yongShen = yin;
    xiShen = bi;
    jiShen = cai;
    chouShen = sha;
    xianShen = shi;
  }
  if (name !== "从强格" && name !== "从弱格") {
    if (pro.dryHot >= 2 && pro.coldWet === 0 && (dayWx === "水" || dayWx === "木")) {
      yongShen = yin;
      xiShen = bi;
      jiShen = sha;
      chouShen = cai;
      xianShen = shi;
    } else if (pro.coldWet >= 2 && pro.dryHot === 0) {
      yongShen = "火";
      xiShen = "木";
      jiShen = "水";
      chouShen = "金";
      xianShen = "土";
    }
  }
  if (pro.special && pro.special.yongWx && pro.special.yongWx.length) {
    var sp = pro.special;
    yongShen = sp.yongWx[0];
    xiShen = sp.yongWx[1] || sp.yongWx[0];
    jiShen = (sp.jiWx && sp.jiWx[0]) || jiShen;
    chouShen = (sp.jiWx && sp.jiWx[1]) || (sp.jiWx && sp.jiWx[0]) || chouShen;
    var used = {};
    [yongShen, xiShen, jiShen, chouShen].forEach(function (w) {
      used[w] = 1;
    });
    xianShen =
      ["金", "木", "水", "火", "土"].filter(function (w) {
        return !used[w];
      })[0] || xianShen;
  }
  var wxGood = uniqWx([yongShen, xiShen]);
  var wxAvoid = uniqWx([jiShen, chouShen]);
  var yongPower = assessYongShenPower(yongShen, dayPillar, pillars || []);
  return {
    strengthName: name,
    tongPct: tongPct,
    yiPct: yiPct,
    score: pro.score,
    yongShen: yongShen,
    xiShen: xiShen,
    jiShen: jiShen,
    chouShen: chouShen,
    xianShen: xianShen,
    wxGood: wxGood,
    wxAvoid: wxAvoid,
    wangxiang: wangxiang,
    pro: pro,
    yongPower: yongPower,
    pillars: pillars || [],
    dynamic: !!(options && options.dynamic),
  };
}
var XY_ROLE_SUB = {
  yong: "帮助最大",
  xi: "次要帮助",
  ji: "影响最坏",
  chou: "次坏影响",
  xian: "吉凶参半",
};
var YONGSHEN_INTRO = {
  金: {
    trait: "金象征果决、义气与坚毅，补足金能量，如同利刃破局、秩序立身。",
    daily: "日常可多接触金属、白色与素净之物，注重条理与规则，佩戴金银饰品助运。",
  },
  木: {
    trait: "木象征生发、仁厚与成长，补足木能量，如同春木向荣、生生不息。",
    daily: "日常可多亲近草木绿意、多读书进修，着青绿之色，居处宜通风见绿。",
  },
  水: {
    trait: "水象征智慧、灵动与包容，补足水能量，如同清泉滋润、随方就圆。",
    daily: "日常可多接触水属元素、保持沉思与安宁，着黑蓝之色，近水而居更佳。",
  },
  火: {
    trait: "火象征热情、光明与礼仪，补足火能量，如同烈日当空、温暖周遭。",
    daily: "日常可多晒太阳、保持热忱与积极，着红紫之色，多参与人群与表达。",
  },
  土: {
    trait: "土象征稳重、诚信与包纳，补足土能量，如同厚土载物、根基深稳。",
    daily: "日常可多接地气、踏实务实、注重信用，着黄棕之色，居处宜方正安稳。",
  },
};
/*! 格局 v3.4 · Adapted from Brhiza/mingyu
https://github.com/Brhiza/mingyu/tree/286ce222436d3f1986bb8705532a1efa275e97ff/src/systems/bazi
pattern, pattern-evidence, pattern-decision, pattern-paths, transformation, quzhi,
conger, extreme, strength and their shared tables. Browser adapter based on pillars
and natal-analysis. 月支本气为起点，采用标准取格，月刃显示为阳刃。
《子平真诠》论用神变化、论杂气如何取用。成破与特殊格为有限条件模型。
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
