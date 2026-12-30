var ZODIAC_PROFILES = {
  白羊座: {
    emoji: "♈",
    dateRange: "3/21 - 4/19",
    element: "火象",
    ruler: "火星",
    symbol: "公羊",
    quality: "基本宫",
    traits: "热情、勇敢、直率、冲动、行动派、富有冒险精神",
    strengths: "积极主动 · 领导力强 · 真诚坦率 · 不畏挑战",
    weaknesses: "急躁冲动 · 缺乏耐心 · 自我中心 · 三分钟热度",
    bestMatch: "狮子座、射手座",
    worstMatch: "巨蟹座、摩羯座",
    luckyStone: "红宝石、钻石",
    luckyDay: "周二",
    motto: "我即先锋",
  },
  金牛座: {
    emoji: "♉",
    dateRange: "4/20 - 5/20",
    element: "土象",
    ruler: "金星",
    symbol: "公牛",
    quality: "固定宫",
    traits: "稳重、务实、固执、享受、耐心、追求物质安全",
    strengths: "踏实可靠 · 忠诚专一 · 审美出众 · 财运稳健",
    weaknesses: "顽固保守 · 占有欲强 · 适应力弱 · 过于物质",
    bestMatch: "处女座、摩羯座",
    worstMatch: "狮子座、天蝎座",
    luckyStone: "祖母绿、玫瑰石英",
    luckyDay: "周五",
    motto: "我拥有故我在",
  },
  双子座: {
    emoji: "♊",
    dateRange: "5/21 - 6/21",
    element: "风象",
    ruler: "水星",
    symbol: "双子",
    quality: "变动宫",
    traits: "聪明、机智、善变、好奇、社交达人、思维敏捷",
    strengths: "反应快 · 多才多艺 · 沟通力强 · 适应性佳",
    weaknesses: "三心二意 · 缺乏深度 · 情绪多变 · 难以专注",
    bestMatch: "天秤座、水瓶座",
    worstMatch: "处女座、双鱼座",
    luckyStone: "玛瑙、黄水晶",
    luckyDay: "周三",
    motto: "我思故我变",
  },
  巨蟹座: {
    emoji: "♋",
    dateRange: "6/22 - 7/22",
    element: "水象",
    ruler: "月亮",
    symbol: "螃蟹",
    quality: "基本宫",
    traits: "温柔、敏感、顾家、念旧、富同情心、保护欲强",
    strengths: "感情细腻 · 重视家庭 · 直觉敏锐 · 关怀他人",
    weaknesses: "情绪化 · 过度敏感 · 优柔寡断 · 过度防御",
    bestMatch: "天蝎座、双鱼座",
    worstMatch: "白羊座、天秤座",
    luckyStone: "月光石、珍珠",
    luckyDay: "周一",
    motto: "我感受故我存在",
  },
  狮子座: {
    emoji: "♌",
    dateRange: "7/23 - 8/22",
    element: "火象",
    ruler: "太阳",
    symbol: "狮子",
    quality: "固定宫",
    traits: "自信、慷慨、骄傲、热情、戏剧化、天生王者气场",
    strengths: "领导才能 · 大方慷慨 · 创造力强 · 忠诚正直",
    weaknesses: "自负傲慢 · 喜欢炫耀 · 难以低头 · 任性专制",
    bestMatch: "白羊座、射手座",
    worstMatch: "金牛座、天蝎座",
    luckyStone: "红宝石、琥珀",
    luckyDay: "周日",
    motto: "我闪耀故我王",
  },
  处女座: {
    emoji: "♍",
    dateRange: "8/23 - 9/22",
    element: "土象",
    ruler: "水星",
    symbol: "处女",
    quality: "变动宫",
    traits: "细致、完美、分析、谦虚、实用、追求秩序",
    strengths: "细心严谨 · 分析力强 · 责任心重 · 务实可靠",
    weaknesses: "吹毛求疵 · 过度焦虑 · 苛求完美 · 难以表达",
    bestMatch: "金牛座、摩羯座",
    worstMatch: "双子座、射手座",
    luckyStone: "蓝宝石、橄榄石",
    luckyDay: "周三",
    motto: "我分析故我明",
  },
  天秤座: {
    emoji: "♎",
    dateRange: "9/23 - 10/23",
    element: "风象",
    ruler: "金星",
    symbol: "天秤",
    quality: "基本宫",
    traits: "优雅、公正、社交、犹豫、和谐、追求美感",
    strengths: "公平公正 · 优雅迷人 · 善于协调 · 审美高雅",
    weaknesses: "优柔寡断 · 害怕冲突 · 过度讨好 · 表里不一",
    bestMatch: "双子座、水瓶座",
    worstMatch: "巨蟹座、摩羯座",
    luckyStone: "蛋白石、青金石",
    luckyDay: "周五",
    motto: "我平衡故我美",
  },
  天蝎座: {
    emoji: "♏",
    dateRange: "10/24 - 11/22",
    element: "水象",
    ruler: "冥王星",
    symbol: "蝎子",
    quality: "固定宫",
    traits: "神秘、深情、专注、占有、洞察力、强烈意志",
    strengths: "专注深刻 · 直觉敏锐 · 忠诚专一 · 意志坚强",
    weaknesses: "多疑嫉妒 · 报复心强 · 极端固执 · 难以信任",
    bestMatch: "巨蟹座、双鱼座",
    worstMatch: "金牛座、狮子座",
    luckyStone: "托帕石、黑曜石",
    luckyDay: "周二",
    motto: "我深入故我得",
  },
  射手座: {
    emoji: "♐",
    dateRange: "11/23 - 12/21",
    element: "火象",
    ruler: "木星",
    symbol: "弓箭手",
    quality: "变动宫",
    traits: "乐观、自由、坦率、冒险、哲学思维、热爱探索",
    strengths: "乐观开朗 · 视野开阔 · 真诚坦率 · 充满活力",
    weaknesses: "过于直白 · 不负责任 · 缺乏耐心 · 喜欢承诺",
    bestMatch: "白羊座、狮子座",
    worstMatch: "处女座、双鱼座",
    luckyStone: "绿松石、紫水晶",
    luckyDay: "周四",
    motto: "我自由故我达",
  },
  摩羯座: {
    emoji: "♑",
    dateRange: "12/22 - 1/19",
    element: "土象",
    ruler: "土星",
    symbol: "山羊",
    quality: "基本宫",
    traits: "坚毅、自律、野心、务实、责任感、传统价值观",
    strengths: "目标明确 · 坚韧不拔 · 有责任感 · 善于规划",
    weaknesses: "过于严肃 · 固执保守 · 工作狂 · 缺乏浪漫",
    bestMatch: "金牛座、处女座",
    worstMatch: "白羊座、天秤座",
    luckyStone: "石榴石、黑玛瑙",
    luckyDay: "周六",
    motto: "我攀登故我达",
  },
  水瓶座: {
    emoji: "♒",
    dateRange: "1/20 - 2/18",
    element: "风象",
    ruler: "天王星",
    symbol: "持水者",
    quality: "固定宫",
    traits: "独立、创新、博爱、理性、特立独行、超前思维",
    strengths: "思想前卫 · 创造力强 · 客观理性 · 博爱无私",
    weaknesses: "疏离冷漠 · 反复无常 · 难以亲近 · 过于理想",
    bestMatch: "双子座、天秤座",
    worstMatch: "金牛座、天蝎座",
    luckyStone: "紫水晶、海蓝宝",
    luckyDay: "周六",
    motto: "我创新故我异",
  },
  双鱼座: {
    emoji: "♓",
    dateRange: "2/19 - 3/20",
    element: "水象",
    ruler: "海王星",
    symbol: "双鱼",
    quality: "变动宫",
    traits: "浪漫、敏感、富同情、直觉强、梦幻、艺术气质",
    strengths: "富有想象 · 同理心强 · 艺术天赋 · 心地善良",
    weaknesses: "逃避现实 · 优柔寡断 · 过度感性 · 容易受伤",
    bestMatch: "巨蟹座、天蝎座",
    worstMatch: "双子座、射手座",
    luckyStone: "海蓝宝、月光石",
    luckyDay: "周四",
    motto: "我感悟故我灵",
  },
};
var ZODIAC_DATES = [
  ["摩羯座", 12, 22, 1, 19],
  ["水瓶座", 1, 20, 2, 18],
  ["双鱼座", 2, 19, 3, 20],
  ["白羊座", 3, 21, 4, 19],
  ["金牛座", 4, 20, 5, 20],
  ["双子座", 5, 21, 6, 21],
  ["巨蟹座", 6, 22, 7, 22],
  ["狮子座", 7, 23, 8, 22],
  ["处女座", 8, 23, 9, 22],
  ["天秤座", 9, 23, 10, 23],
  ["天蝎座", 10, 24, 11, 22],
  ["射手座", 11, 23, 12, 21],
];
function getZodiacSign(month, day) {
  for (var i = 0; i < ZODIAC_DATES.length; i++) {
    var z = ZODIAC_DATES[i];
    if ((month === z[1] && day >= z[2]) || (month === z[3] && day <= z[4])) {
      return ZODIAC_PROFILES[z[0]] && Object.assign({ name: z[0] }, ZODIAC_PROFILES[z[0]]);
    }
  }
  return Object.assign({ name: "摩羯座" }, ZODIAC_PROFILES["摩羯座"]);
}
function getZodiacFortune() {
  var month = parseInt(document.getElementById("zodiac-month").value, 10);
  var day = parseInt(document.getElementById("zodiac-day").value, 10);
  var _zdays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (!month || !day) {
    var _ze = document.getElementById("zodiac-result");
    if (_ze) _ze.classList.remove("show");
    showToast(
      document.documentElement.lang === "en"
        ? "⚠ Please choose your birth month and day."
        : "⚠ 请选择出生月日。",
    );
    return;
  }
  if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= _zdays[month - 1])) {
    var _zr = document.getElementById("zodiac-result");
    if (_zr) _zr.classList.remove("show");
    showToast(
      document.documentElement.lang === "en"
        ? "⚠ That date does not exist. Please check the month and day."
        : "⚠ 日期不存在：" + month + "月没有" + day + "日，请检查输入。",
    );
    return;
  }
  var sign = getZodiacSign(month, day);
  var now = new Date();
  var weekNum = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 1).getTime()) / 6048e5);
  var seed = month * 100 + day + weekNum * 7;
  var rand = function (n) {
    return ((seed * 9301 + 49297) % 233280) % n;
  };
  var loveTexts = [
    "本周爱情运势旺盛，单身者在社交场合容易遇到心仪对象；恋爱中的伴侣感情升温，适合策划一次浪漫约会。",
    "感情进入沉淀期，需要更多沟通和理解。避免因小事争吵，多倾听对方的感受会让关系更稳固。",
    "桃花运强劲，但需理性分辨真情与假意。已有伴侣者注意把握分寸，避免给第三者可乘之机。",
    "感情平稳温馨，家庭氛围和谐。本周适合与家人共度时光，加深彼此情感联结。",
    "情感面临考验，过去的问题可能再次浮现。建议主动沟通、坦诚相待，方能化解隔阂。",
  ];
  var careerTexts = [
    "事业运势明显上升，工作中的努力获得认可，有望接到重要项目或得到晋升机会。把握当下良机。",
    "工作中需注意细节，避免因小疏忽影响整体进度。多与同事协作，集思广益能事半功倍。",
    "团队合作氛围良好，跨部门协作顺畅。本周适合推进需要团队配合的项目，事半功倍。",
    "事业面临重要选择或转折，建议深入分析利弊，多咨询前辈意见后再做决定，切勿冲动。",
    "工作节奏加快，压力略大但富有成就感。注意劳逸结合，保持良好工作状态。",
  ];
  var wealthTexts = [
    "财运良好，正财收入稳定增长，可尝试稳健型投资理财。偏财方面有小幅意外收入。",
    "财运一般，需控制日常消费支出，避免冲动购物。做好预算规划，量入为出最重要。",
    "有意外之财的迹象，可能来自副业或他人馈赠。但需谨慎对待，避免因贪小利陷入风险。",
    "财运稳中有升，之前的投资有望获得合理回报。本周适合见好就收，落袋为安。",
    "财务上需谨慎，避免大额支出和高风险投资。建议增加储蓄比例，为未来做准备。",
  ];
  var healthTexts = [
    "健康状态良好，精力充沛，适合进行户外运动和有氧锻炼。保持规律作息能让你状态更佳。",
    "注意肩颈腰背的保养，避免长时间久坐和低头看手机。每小时起身活动一下身体。",
    "免疫力稍有下降，需注意饮食均衡和保暖，多补充维生素 C 和优质蛋白质。",
    "整体健康状况不错，保持充足睡眠和良好心态即是最好养生方式。可尝试冥想或瑜伽。",
    "注意眼睛和肝脏的保健，减少熬夜，多看绿色植物。饮食以清淡为主，少油少盐。",
  ];
  var monthlyTrend = [];
  for (var w = 0; w < 4; w++) {
    var s = rand(5) + w;
    monthlyTrend.push(["★★★★★", "★★★★☆", "★★★☆☆", "★★☆☆☆", "★★★★☆", "★★★★★", "★★★☆☆"][s % 7]);
  }
  var colors = [
    "藏青",
    "米黄",
    "金色",
    "翠绿",
    "淡紫",
    "暖橙",
    "银灰",
    "砖红",
    "天蓝",
    "象牙白",
    "玫红",
    "深棕",
  ];
  var nums = [3, 7, 9, 15, 21, 28, 36, 42, 6, 12, 18, 24];
  var directions = ["正东", "东南", "正南", "西南", "正西", "西北", "正北", "东北"];
  var advice = [
    "保持积极心态，机遇就在不经意间出现。",
    "本周宜静不宜动，沉淀自己为下次飞跃做准备。",
    "多与朋友交流，集思广益会有意外收获。",
    "专注当下，做好眼前事，积累的力量不可小觑。",
    "勇于尝试新事物，跳出舒适圈才能成长。",
  ];
  var elementColor = { 火象: "#d96050", 土象: "#a08050", 风象: "#6a9ac8", 水象: "#5a8aaa" }[
    sign.element
  ];
  var html =
    '<div style="text-align:center;margin:12px 0 18px;">' +
    '<div style="font-size:60px;">' +
    sign.emoji +
    "</div>" +
    "<div style=\"font-size:28px;color:var(--accent-red);letter-spacing:6px;font-family:'Ma Shan Zheng',KaiTi,serif;\">" +
    sign.name +
    "</div>" +
    '<div style="color:var(--text-muted);font-size:13px;margin-top:6px;letter-spacing:2px;">' +
    sign.dateRange +
    " （阳历）</div>" +
    '<div style="font-size:14px;color:' +
    elementColor +
    ';margin-top:6px;letter-spacing:2px;">「 ' +
    sign.motto +
    " 」</div>" +
    "</div>" +
    '<h4 style="text-align:center;letter-spacing:3px;color:var(--accent-navy);margin-bottom:10px;"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-star"/></svg> 星座档案</h4>' +
    '<div class="result-grid">' +
    '<div class="result-item"><div class="label">元素属性</div><div class="value" style="color:' +
    elementColor +
    ';">' +
    sign.element +
    "</div></div>" +
    '<div class="result-item"><div class="label">守护星</div><div class="value">' +
    sign.ruler +
    "</div></div>" +
    '<div class="result-item"><div class="label">象征符号</div><div class="value">' +
    sign.symbol +
    "</div></div>" +
    '<div class="result-item"><div class="label">宫位类型</div><div class="value">' +
    sign.quality +
    "</div></div>" +
    "</div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:3px;color:var(--accent-red);margin-bottom:10px;"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-person"/></svg> 性格特征</h4>' +
    '<p style="line-height:2;text-indent:2em;font-size:14px;">' +
    sign.traits +
    "。</p>" +
    '<div class="result-grid" style="margin-top:10px;">' +
    '<div class="result-item"><div class="label" style="color:#4a8a5a;">✅ 优点</div><div class="value" style="font-size:13px;line-height:1.7;">' +
    sign.strengths +
    "</div></div>" +
    '<div class="result-item"><div class="label" style="color:#b44a3a;">⚠ 缺点</div><div class="value" style="font-size:13px;line-height:1.7;">' +
    sign.weaknesses +
    "</div></div>" +
    "</div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:3px;color:var(--accent-red);margin-bottom:10px;"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-calendar"/></svg> 本周运势详解</h4>' +
    '<div class="result-item" style="margin-bottom:10px;"><div class="label">💕 爱情运势</div>' +
    '<div class="value" style="line-height:1.9;margin-top:6px;">' +
    loveTexts[rand(5)] +
    "</div></div>" +
    '<div class="result-item" style="margin-bottom:10px;"><div class="label">💼 事业运势</div>' +
    '<div class="value" style="line-height:1.9;margin-top:6px;">' +
    careerTexts[rand(5)] +
    "</div></div>" +
    '<div class="result-item" style="margin-bottom:10px;"><div class="label">💰 财运运势</div>' +
    '<div class="value" style="line-height:1.9;margin-top:6px;">' +
    wealthTexts[rand(5)] +
    "</div></div>" +
    '<div class="result-item" style="margin-bottom:10px;"><div class="label">🏥 健康运势</div>' +
    '<div class="value" style="line-height:1.9;margin-top:6px;">' +
    healthTexts[rand(5)] +
    "</div></div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:3px;color:var(--accent-navy);margin-bottom:10px;"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-chart"/></svg> 本月四周走势</h4>' +
    '<div class="result-grid">' +
    monthlyTrend
      .map(function (s, i) {
        return (
          '<div class="result-item" style="text-align:center;"><div class="label">第 ' +
          (i + 1) +
          " 周</div>" +
          '<div class="value" style="letter-spacing:2px;color:var(--accent-gold);">' +
          s +
          "</div></div>"
        );
      })
      .join("") +
    "</div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:3px;color:var(--accent-red);margin-bottom:10px;"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-heart"/></svg> 星座配对</h4>' +
    '<div class="result-grid">' +
    '<div class="result-item"><div class="label" style="color:#4a8a5a;">💚 最佳配对</div><div class="value">' +
    sign.bestMatch +
    "</div></div>" +
    '<div class="result-item"><div class="label" style="color:#b44a3a;">💔 最差配对</div><div class="value">' +
    sign.worstMatch +
    "</div></div>" +
    "</div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:3px;color:var(--accent-gold);margin-bottom:10px;"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-herb"/></svg> 本周幸运信息</h4>' +
    '<div class="result-grid">' +
    '<div class="result-item"><div class="label">🎨 幸运颜色</div><div class="value">' +
    colors[rand(colors.length)] +
    "</div></div>" +
    '<div class="result-item"><div class="label">🔢 幸运数字</div><div class="value">' +
    nums[rand(nums.length)] +
    "</div></div>" +
    '<div class="result-item"><div class="label">🧭 幸运方位</div><div class="value">' +
    directions[rand(directions.length)] +
    "</div></div>" +
    '<div class="result-item"><div class="label">📅 幸运日</div><div class="value">' +
    sign.luckyDay +
    "</div></div>" +
    '<div class="result-item"><div class="label">💎 幸运宝石</div><div class="value">' +
    sign.luckyStone +
    "</div></div>" +
    '<div class="result-item"><div class="label">⭐ 综合运势</div><div class="value" style="letter-spacing:2px;color:var(--accent-red);">' +
    ["★★★★★", "★★★★☆", "★★★☆☆"][rand(3)] +
    "</div></div>" +
    "</div>" +
    '<div class="ink-stroke"></div>' +
    '<div style="padding:14px;background:linear-gradient(135deg,rgba(201,164,75,0.12),rgba(139,42,42,0.06));border-radius:6px;text-align:center;letter-spacing:1px;line-height:1.8;">' +
    '<strong style="color:var(--accent-red);">💡 本周箴言：</strong>' +
    advice[rand(advice.length)] +
    "</div>" +
    '<p style="text-align:center;color:var(--text-muted);font-size:12px;margin-top:10px;">※ 星座运势仅供娱乐参考。</p>';
  document.getElementById("zodiac-content").innerHTML = html;
  saveHistory("zodiac", { summary: sign.emoji + " " + sign.name + " · 本周运势" });
  showResult("zodiac-result");
}
function getJianXing(monthNum, dayZhi) {
  var jianxingNames = ["建", "除", "满", "平", "定", "执", "破", "危", "成", "收", "开", "闭"];
  var huangdao = [false, true, false, false, true, true, false, true, true, false, true, false];
  var monthJianZhi = (monthNum + 1) % 12;
  var dayZhiIdx = DI_ZHI.indexOf(dayZhi);
  var idx = (dayZhiIdx - monthJianZhi + 12) % 12;
  return { name: jianxingNames[idx], isHuangdao: huangdao[idx] };
}
var JIANXING_YIJI = {
  建: {
    yi: ["祭祀", "祈福", "出行", "求嗣", "会亲友", "上官赴任"],
    ji: ["动土", "破土", "安葬", "嫁娶", "开市", "入宅"],
  },
  除: {
    yi: ["祭祀", "解除", "扫舍", "求医", "断蚁", "沐浴"],
    ji: ["嫁娶", "入宅", "安葬", "开市", "栽种"],
  },
  满: {
    yi: ["祭祀", "祈福", "纳财", "开仓", "纳畜", "栽种"],
    ji: ["嫁娶", "安葬", "服药", "移徙", "出行"],
  },
  平: { yi: ["祭祀", "修饰垣墙", "平治道涂"], ji: ["嫁娶", "安葬", "动土", "栽种", "开市"] },
  定: { yi: ["祭祀", "祈福", "安床", "入学", "订盟", "纳采"], ji: ["词讼", "出行", "移徙", "开渠"] },
  执: { yi: ["祭祀", "捕捉", "畋猎", "结网"], ji: ["开仓", "出货财", "动土", "出行", "嫁娶"] },
  破: { yi: ["祭祀", "求医", "破屋"], ji: ["嫁娶", "开市", "动土", "安葬", "入宅", "出行", "签约"] },
  危: { yi: ["祭祀", "安床", "捕捉"], ji: ["登山", "行船", "出行", "嫁娶", "安葬"] },
  成: {
    yi: ["祭祀", "祈福", "嫁娶", "入宅", "开市", "动土", "上梁", "出行", "栽种"],
    ji: ["词讼", "安葬"],
  },
  收: { yi: ["祭祀", "嫁娶", "入学", "纳财", "捕捉"], ji: ["出行", "安葬", "开仓", "栽种"] },
  开: {
    yi: ["祭祀", "祈福", "嫁娶", "入宅", "开市", "上梁", "入学", "出行"],
    ji: ["安葬", "伐木", "破土"],
  },
  闭: { yi: ["祭祀", "修筑堤防", "塞穴"], ji: ["嫁娶", "开市", "动土", "开渠", "栽种", "安葬"] },
};
var PENGZU_TG = {
  甲: { key: "开仓", text: "甲不开仓财物耗散" },
  乙: { key: "栽种", text: "乙不栽植千株不长" },
  丙: { key: "修灶", text: "丙不修灶必见灾殃" },
  丁: { key: "剃头", text: "丁不剃头头必生疮" },
  戊: { key: "受田", text: "戊不受田田主不祥" },
  己: { key: "破券", text: "己不破券二比并亡" },
  庚: { key: "经络", text: "庚不经络织机虚张" },
  辛: { key: "合酱", text: "辛不合酱主人不尝" },
  壬: { key: "汲水", text: "壬不汲水更难提防" },
  癸: { key: "词讼", text: "癸不词讼理弱敌强" },
};
var PENGZU_DZ = {
  子: { key: "问卜", text: "子不问卜自惹祸殃" },
  丑: { key: "冠带", text: "丑不冠带主不还乡" },
  寅: { key: "祭祀", text: "寅不祭祀神鬼不尝" },
  卯: { key: "穿井", text: "卯不穿井水泉不香" },
  辰: { key: "哭泣", text: "辰不哭泣必主重丧" },
  巳: { key: "出行", text: "巳不远行财物伏藏" },
  午: { key: "苫盖", text: "午不苫盖屋主更张" },
  未: { key: "服药", text: "未不服药毒气入肠" },
  申: { key: "安床", text: "申不安床鬼祟入房" },
  酉: { key: "会客", text: "酉不会客醉坐颠狂" },
  戌: { key: "吃犬", text: "戌不吃犬作怪上床" },
  亥: { key: "嫁娶", text: "亥不嫁娶不利新郎" },
};
function getShaFang(dayZhi) {
  if ("申子辰".indexOf(dayZhi) >= 0) return "南";
  if ("巳酉丑".indexOf(dayZhi) >= 0) return "东";
  if ("寅午戌".indexOf(dayZhi) >= 0) return "北";
  return "西";
}
function getConflictPillar(dayGan, dayZhi) {
  var ganIdx = (TIAN_GAN.indexOf(dayGan) + 4) % 10;
  var zhiIdx = (DI_ZHI.indexOf(dayZhi) + 6) % 12;
  return { gan: TIAN_GAN[ganIdx], zhi: DI_ZHI[zhiIdx] };
}
function loadHuangli(d) {
  Day44.load(d);
}
function loadHuangliFromInput() {
  Day44.fromInput();
}
function checkTravelFitness() {
  var by = parseInt(document.getElementById("hl-birth-year").value) || 0;
  var bm = parseInt(document.getElementById("hl-birth-month").value) || 0;
  var bd = parseInt(document.getElementById("hl-birth-day").value) || 0;
  if (!by || !bm || !bd) {
    showToast("请填写完整的出生日期！");
    return;
  }
  var userYearPillar = getYearPillarExact(by, bm, bd);
  var userDayPillar = getDayPillar(by, bm, bd);
  var userSx = SHENG_XIAO[DI_ZHI.indexOf(userYearPillar.zhi)];
  var userDayWx = TG_WX[userDayPillar.gan];
  var now = new Date();
  var todayDayPillar = getDayPillar(now.getFullYear(), now.getMonth() + 1, now.getDate());
  var todayZhi = todayDayPillar.zhi,
    todayGan = todayDayPillar.gan;
  var todayDayWx = TG_WX[todayGan];
  var conflictZhi = LIU_CHONG[todayZhi];
  var score = 50,
    reasons = [],
    warnings = [];
  if (userYearPillar.zhi === conflictZhi) {
    score -= 30;
    warnings.push("⚠ 今日冲您的生肖「" + userSx + "」，建议减少外出。");
  } else if (userDayPillar.zhi === conflictZhi) {
    score -= 20;
    warnings.push("⚠ 今日冲您的日柱「" + userDayPillar.zhi + "」。");
  }
  if (wxSheng(todayDayWx) === userDayWx) {
    score += 15;
    reasons.push("✅ 今日五行「" + todayDayWx + "」生您的日主「" + userDayWx + "」。");
  } else if (wxKe(todayDayWx) === userDayWx) {
    score -= 15;
    warnings.push("⚠ 今日五行「" + todayDayWx + "」克您的日主「" + userDayWx + "」。");
  } else if (todayDayWx === userDayWx) {
    score += 10;
    reasons.push("✅ 今日五行与您的日主同气。");
  }
  if (LIU_HE[userDayPillar.zhi] === todayZhi) {
    score += 20;
    reasons.push("✅ 您的日支与今日地支六合，出行大吉。");
  } else if (userDayPillar.zhi === todayZhi) {
    score += 8;
    reasons.push("您的日支与今日地支相同，出行尚可。");
  }
  var rating, ratingColor, advice;
  if (score >= 75) {
    rating = "★★★ 大吉";
    ratingColor = "#4a8a5a";
    advice = "今日出行运势极佳！";
  } else if (score >= 60) {
    rating = "★★☆ 适宜";
    ratingColor = "#6a9ac8";
    advice = "今日出行运势良好。";
  } else if (score >= 45) {
    rating = "★☆☆ 一般";
    ratingColor = "#a08050";
    advice = "今日出行运势平平。";
  } else if (score >= 30) {
    rating = "⚠ 慎重";
    ratingColor = "#b44a3a";
    advice = "今日出行运势欠佳，建议减少外出。";
  } else {
    rating = "⛔ 不宜";
    ratingColor = "#c03030";
    advice = "强烈建议不要外出远行。";
  }
  var html =
    '<div style="text-align:center;margin:8px 0;">' +
    '<div style="font-size:28px;color:' +
    ratingColor +
    ';letter-spacing:3px;font-weight:bold;">' +
    rating +
    "</div>" +
    '<p style="margin-top:8px;line-height:1.8;">' +
    advice +
    "</p></div>" +
    '<div class="result-grid">' +
    '<div class="result-item"><div class="label">🐲 您的生肖</div><div class="value">' +
    userSx +
    "</div></div>" +
    '<div class="result-item"><div class="label">📅 今日冲煞</div><div class="value" style="color:#b44a3a;">冲' +
    (SHENG_XIAO[DI_ZHI.indexOf(conflictZhi)] || "?") +
    "</div></div>" +
    '<div class="result-item"><div class="label">🔥 日主五行</div><div class="value">' +
    userDayWx +
    "</div></div>" +
    '<div class="result-item"><div class="label">📊 综合评分</div><div class="value">' +
    score +
    "分</div></div>" +
    "</div>";
  if (reasons.length)
    html +=
      '<div style="margin-top:10px;padding:10px;background:rgba(74,138,90,0.1);border-radius:4px;">' +
      reasons
        .map(function (r) {
          return '<p style="font-size:13px;line-height:1.8;">' + r + "</p>";
        })
        .join("") +
      "</div>";
  if (warnings.length)
    html +=
      '<div style="margin-top:6px;padding:10px;background:rgba(180,74,58,0.1);border-radius:4px;">' +
      warnings
        .map(function (w) {
          return '<p style="font-size:13px;line-height:1.8;color:#b44a3a;">' + w + "</p>";
        })
        .join("") +
      "</div>";
  document.getElementById("hl-travel-content").innerHTML = html;
  showResult("hl-travel-result");
}
