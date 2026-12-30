var FACE_SHAPES = [
  {
    n: "圆形脸（水形）",
    d: "面如满月，肉丰骨隐，主性情温和圆融、人缘佳，善于交际理财，福气绵长，惟需防过于安逸。",
  },
  {
    n: "方形脸（金形）",
    d: "面方颐阔、骨骼端正，主意志坚定、做事有魄力，重信守诺，宜往管理、技术、武职发展，中晚年运稳健。",
  },
  {
    n: "由字脸（上窄下宽）",
    d: "上停略窄、下停丰隆，主早年根基平平而晚景渐入佳境，是越老越享福、田宅有成之相。",
  },
  {
    n: "甲字脸（上宽下窄）",
    d: "额阔颐尖，天庭饱满，主聪慧机敏、少年得志，思维敏捷利于学业文职，惟晚景宜早作积蓄。",
  },
  { n: "国字脸（田字方长）", d: "方正饱满、五岳朝拱，主一生衣食无忧、有领导格局，稳重可靠，能担大任。" },
  {
    n: "瓜子脸（木形）",
    d: "脸型清秀修长、下巴尖巧，主气质出众、心思细腻，利于文艺创作与表达，感情丰富。",
  },
  { n: "长形脸（木形）", d: "面长而清，骨清神朗，主清高自重、有才学涵养，宜以专业立身，晚运清贵。" },
  { n: "菱形脸", d: "颧骨较显、上下收窄，主个性独立有主见、行动力强，事业心重，宜柔化锋芒以聚人和。" },
];
var SANTING = [
  {
    n: "三停均匀",
    d: "上中下三停长短相称，主一生运势平稳、少年中年晚年皆有所成，福寿俱全，是难得的均衡之相。",
  },
  { n: "上停饱满", d: "额头宽广丰隆，主祖荫深厚、少年聪慧、早年得贵人助力，利于读书与早年功名。" },
  { n: "中停隆厚", d: "眉眼鼻一段开阔有势，主中年（30-50岁）事业财运最盛，行动力与社会地位俱佳。" },
  { n: "下停丰满", d: "地阁颐颏圆润有肉，主晚景安康、田宅丰盈、子女得力，是老来享福之相。" },
];
var EYEBROWS = [
  { n: "剑眉", d: "眉势上扬如剑，主果敢有担当、行事雷厉，正义感强，兄弟朋友助力多。" },
  { n: "柳叶眉", d: "眉形弯长清秀，主性情温和、心思细腻，人缘极佳，重感情。" },
  { n: "一字眉", d: "眉平而直，主务实稳重、意志坚定，做事有恒心，重情重义。" },
  { n: "浓眉", d: "眉浓且密，主精力旺盛、魄力十足，重情义，但需防性急。" },
  { n: "淡眉", d: "眉清而淡，主思虑细致、理性冷静，宜防与手足缘分较薄。" },
];
var EYES = [
  { n: "丹凤眼", d: "眼细长而眼尾上扬，神藏不露，主聪明有谋略、城府与魅力兼具，多为贵气之相。" },
  { n: "桃花眼", d: "眼形含情、水波流转，主异性缘旺、人缘佳，感情生活丰富，需防烂桃花。" },
  { n: "杏眼", d: "眼大而圆、黑白分明，主心地善良、直率热情，惟易情绪外露。" },
  { n: "龙眼", d: "眼大有神、黑睛饱满，主精神充沛、格局开阔，富贵显达之相。" },
  { n: "细长眼", d: "眼形细长含蓄，主沉稳内敛、深谋远虑，宜从事需耐心专注之业。" },
];
var NOSES = [
  { n: "悬胆鼻", d: "鼻梁挺直、鼻头圆润如悬胆，乃财帛宫上佳，主中年财运亨通、富贵双全。" },
  { n: "狮子鼻", d: "鼻头宽大、鼻翼丰隆，主财库充实、善于聚财守财，事业心强。" },
  { n: "蒜头鼻", d: "鼻头圆厚、鼻翼有肉，主为人厚道、财源稳定，重视家庭与积蓄。" },
  { n: "鹰钩鼻", d: "鼻梁高而钩，主精明能干、有商业头脑，惟与人交往宜多留余地。" },
  { n: "直鼻", d: "鼻梁端直、山根有势，主意志坚定、做事有原则，中年运势上扬。" },
];
var MOUTHS = [
  { n: "厚唇阔口", d: "唇厚口阔，主重情重义、口福食禄佳，晚年衣食丰足，言语有信。" },
  { n: "樱桃小口", d: "唇形小巧红润，主心思细腻、言谈得体，人缘好，感情专一。" },
  { n: "四字口", d: "口阔唇正、轮廓分明，主有领导口才、说服力强，利于管理与表达型职业。" },
  { n: "弓形唇", d: "上唇如弓、唇线清晰，主审美佳、表达力强，感情浪漫。" },
];
var EARS = [
  { n: "垂珠厚大耳", d: "耳大轮廓分明、垂珠丰满，主福寿绵长、少年根基好，乃有福之相。" },
  { n: "贴脑耳", d: "双耳贴脑、正面不显，主行事低调踏实、聪慧自律，利于积累与守成。" },
  { n: "招风耳", d: "耳廓外张，主思维活跃、行动力强、不拘一格，宜自主创业或闯荡。" },
  { n: "高耳", d: "耳位高过眉，主早慧聪敏、学习能力强，少年运佳。" },
];
var GONG12 = [
  {
    n: "命宫（印堂）",
    good: "印堂开阔明润，主心胸豁达、运势通达，遇事多能逢凶化吉。",
    bad: "印堂偏窄或纹路较多，主思虑较重、易钻牛角尖，宜放宽心境。",
  },
  {
    n: "财帛宫（鼻）",
    good: "鼻头丰隆、鼻翼有收，财库稳固，主中年财运佳、善聚财。",
    bad: "鼻翼略薄，财来财去较快，宜节流并稳健理财。",
  },
  {
    n: "夫妻宫（奸门）",
    good: "眼尾奸门平满光润，主夫妻和顺、感情稳定，得贤内助良伴。",
    bad: "奸门略陷或有纹，感情多波折，宜多包容经营。",
  },
  {
    n: "官禄宫（额中正）",
    good: "额中央明亮饱满，主事业有成、易得上司提拔、名声佳。",
    bad: "官禄宫气色稍暗，事业需自身加倍努力方能突破。",
  },
  {
    n: "福德宫（眉上额角）",
    good: "福德宫丰润，主一生福气厚、心安享福、精神富足。",
    bad: "福德宫略陷，操劳较多，宜学会取舍、修身养性。",
  },
  {
    n: "田宅宫（眉眼之间）",
    good: "田宅宫开阔，主有不动产之福、家宅安稳。",
    bad: "田宅宫偏窄，置业稍晚，宜稳健积累。",
  },
  {
    n: "迁移宫（额角驿马）",
    good: "迁移宫饱满光亮，主外出多得机遇、利于异地发展与远行。",
    bad: "迁移宫平平，发展宜守本地、稳中求进。",
  },
  {
    n: "子女宫（眼下卧蚕）",
    good: "卧蚕饱满红润，主子女缘佳、晚辈得力、亦主人缘桃花旺。",
    bad: "眼下稍平，与子女缘分宜多用心维系。",
  },
];
function analyzeFace() {
  if (!faceImageReady || !faceImage) {
    showToast("请先上传或拍摄照片");
    return;
  }
  var btn = document.getElementById("btn-mianxiang");
  btn.classList.add("loading");
  btn.disabled = true;
  var overlay = document.getElementById("face-grid-overlay");
  var scan = document.createElement("div");
  scan.className = "scan-line";
  overlay.appendChild(scan);
  setTimeout(function () {
    if (scan.parentNode) scan.parentNode.removeChild(scan);
    var s = sampleFaceImage(faceImage);
    if (!s) {
      showToast("照片读取失败，请换一张");
      btn.classList.remove("loading");
      btn.disabled = false;
      return;
    }
    var rng = mulberry32(s.hash);
    var qiColor =
      "rgb(" + Math.round(s.rAvg) + "," + Math.round(s.gAvg) + "," + Math.round(s.bAvg) + ")";
    var qiText;
    if (s.brightness >= 165 && s.warmth > 0.05) {
      qiText =
        '气色<strong style="color:#4a8a5a;">红润明亮</strong>，气血充盈、神采奕奕，主近期精神饱满、运势上扬，正是把握机遇、积极进取的好时候。';
    } else if (s.brightness >= 165) {
      qiText =
        "气色<strong>白皙明亮</strong>，神清气爽，主头脑清明、思路通达；惟略偏冷白，宜适度温补气血、规律作息以养神。";
    } else if (s.brightness >= 120 && s.warmth > 0.08) {
      qiText =
        '气色<strong style="color:#c9a44b;">偏黄温润</strong>，主脾胃运化、思虑偏多，财气渐聚；宜调和饮食、劳逸结合，运势稳中有升。';
    } else if (s.brightness >= 120) {
      qiText = "气色<strong>平和适中</strong>，神态安稳，主当前运势平顺、宜稳扎稳打，不宜冒进。";
    } else if (s.warmth < -0.02) {
      qiText =
        '气色<strong style="color:var(--accent-navy);">偏青暗</strong>，主近期较为劳累、思虑或睡眠欠佳，宜放缓节奏、调养身心，待气色转明再图大事。';
    } else {
      qiText =
        "气色<strong>偏暗沉</strong>，主近期能量稍弱、精神略显疲惫，宜多休息、亲近自然光，养足精气神后运势自会回升。";
    }
    document.getElementById("mx-qise").innerHTML =
      '<div class="face-section"><h4><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-moon"/></svg> 观气色</h4>' +
      '<p>照片主色调：<span class="face-qi-color" style="background:' +
      qiColor +
      ';"></span>　明度 ' +
      Math.round(s.brightness) +
      "/255，冷暖 " +
      (s.warmth >= 0 ? "+" : "") +
      s.warmth.toFixed(2) +
      "</p>" +
      '<p style="margin-top:6px;">' +
      qiText +
      "</p>" +
      '<p style="color:var(--text-muted);font-size:12px;margin-top:6px;">※ 气色随光线、状态而变，以上为当前照片之相，宜多日观察取常态。</p></div>';
    var shape = pick(rng, FACE_SHAPES);
    var st = pick(rng, SANTING);
    document.getElementById("mx-santing").innerHTML =
      '<div class="face-section"><h4><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-scale"/></svg> 面型</h4><p><span class="face-feature-name">' +
      shape.n +
      "</span>" +
      shape.d +
      "</p></div>" +
      '<div class="face-section"><h4>三停比例</h4><p><span class="face-feature-name">' +
      st.n +
      "</span>" +
      st.d +
      "</p>" +
      '<p style="color:var(--text-muted);font-size:12px;margin-top:6px;">上停（发际→眉）主早年与智慧，中停（眉→鼻尖）主中年与事业，下停（鼻尖→下巴）主晚年与子女。</p></div>';
    var eb = pick(rng, EYEBROWS),
      ey = pick(rng, EYES),
      no = pick(rng, NOSES),
      mo = pick(rng, MOUTHS),
      ea = pick(rng, EARS);
    var wgItems = [
      { t: "眉（保寿官·兄弟宫）", f: eb },
      { t: "眼（监察官·心神之窗）", f: ey },
      { t: "鼻（审辨官·财帛宫）", f: no },
      { t: "口（出纳官·食禄）", f: mo },
      { t: "耳（采听官·早年福）", f: ea },
    ];
    var wgHtml = '<div class="result-grid">';
    wgItems.forEach(function (it) {
      wgHtml +=
        '<div class="result-item"><div class="label">' +
        it.t +
        "</div>" +
        '<div class="value" style="line-height:1.7;"><span class="face-feature-name">' +
        it.f.n +
        "</span>" +
        it.f.d +
        "</div></div>";
    });
    wgHtml += "</div>";
    document.getElementById("mx-wuguan").innerHTML = wgHtml;
    var gongHtml = '<div class="result-grid">';
    var picked = {},
      count = 0,
      attempts = 0;
    while (count < 5 && attempts < 40) {
      attempts++;
      var idx = Math.floor(rng() * GONG12.length);
      if (picked[idx]) continue;
      picked[idx] = true;
      count++;
      var g = GONG12[idx];
      var isGood = rng() > 0.42;
      gongHtml +=
        '<div class="result-item"><div class="label">' +
        g.n +
        "</div>" +
        '<div class="value" style="line-height:1.7;color:' +
        (isGood ? "#4a8a5a" : "var(--text-primary)") +
        ';">' +
        (isGood ? "✦ " + g.good : "○ " + g.bad) +
        "</div></div>";
    }
    gongHtml += "</div>";
    document.getElementById("mx-gong").innerHTML = gongHtml;
    var temperaments = [
      "外柔内刚、心思缜密",
      "热情爽朗、行动果决",
      "沉稳内敛、谋定后动",
      "聪慧灵动、随机应变",
      "宽厚仁和、重情守信",
      "清高自重、追求品质",
    ];
    var temper = pick(rng, temperaments);
    document.getElementById("mx-overview").innerHTML =
      '<div class="face-section"><p>观君之相，' +
      shape.n.replace(/（.*?）/, "") +
      "配" +
      st.n +
      "，五官端正成局，" +
      "整体气质<strong>" +
      temper +
      "</strong>。骨为君、肉为臣，相不独论——眉眼定贵贱，鼻准定财禄，口耳定福寿，需合而观之。" +
      "总体而言，此乃" +
      (s.brightness >= 140 ? "气色光润、精气神俱足" : "内蕴沉稳、宜养气色") +
      "之相，一生<strong>" +
      pick(rng, [
        "先勤后逸、渐入佳境",
        "少年磨砺、中年得志",
        "平稳安康、福寿绵长",
        "起伏中见机遇、贵人多助",
      ]) +
      "</strong>。</p></div>";
    var luckYears = pick(rng, ["28-35岁", "33-42岁", "36-45岁", "40-49岁"]);
    var advice = pick(rng, [
      "宜修心养性、广结善缘，相由心生，常存善念则福相自显",
      "宜把握中年黄金运势，专注一业、稳健积累，财禄自来",
      "宜调养气色、规律作息，养足精气神则诸事顺遂",
      "宜以诚待人、谨言慎行，贵人运旺，得助则成",
    ]);
    document.getElementById("mx-liunian").innerHTML =
      '<p style="text-indent:2em;">综合面相流年，<strong style="color:var(--accent-red);">' +
      luckYears +
      "</strong> 为运势上扬的关键阶段，宜趁势而为、广纳机遇；其余年份宜稳中求进、厚积薄发。</p>" +
      '<p style="text-indent:2em;"><strong style="color:var(--accent-red);">开运建议：</strong>' +
      advice +
      "。面相会随心境与作息转变，保持心宽体健、面带和气，自能福泽日厚。</p>";
    saveHistory("mianxiang", {
      summary: "面相 · " + shape.n.replace(/（.*?）/, "") + " · 气色明度" + Math.round(s.brightness),
    });
    showResult("mianxiang-result");
    showToast("面相解读完成！");
    btn.classList.remove("loading");
    btn.disabled = false;
  }, 1700);
}
var palmImg = { left: null, right: null };
var palmReady = { left: false, right: false };
function handlePalmPhoto(event, side) {
  var file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!/^image\//.test(file.type)) {
    showToast("请上传图片文件");
    return;
  }
  var reader = new FileReader();
  reader.onload = function (e) {
    var img = new Image();
    img.onload = function () {
      palmImg[side] = img;
      palmReady[side] = true;
      var prev = document.getElementById("palm-prev-" + side);
      prev.src = e.target.result;
      document.getElementById("palm-prev-" + side + "-wrap").classList.add("show");
      var hint = document.querySelector("#palm-drop-" + side + " .ht");
      if (hint) hint.textContent = (side === "left" ? "左手" : "右手") + "已就绪 ✓";
      if (palmReady.left || palmReady.right)
        document.getElementById("sx-btn-row").style.display = "flex";
      document.getElementById("shouxiang-result").classList.remove("show");
      showToast((side === "left" ? "左手" : "右手") + "照片已上传");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = "";
}
var PALM_LINES = {
  life: {
    title: "生命线（地纹）",
    cls: "life",
    dims: {
      起点: [
        { tag: "起于食指与拇指之间（标准位）", txt: "起点端正，先天体质根基扎实" },
        { tag: "起点偏高、近食指根", txt: "起点偏上，主自幼志气高、企图心强" },
        { tag: "起点偏低、贴近拇指根", txt: "起点偏下，主性情务实、重感官与生活享受" },
      ],
      长度: [
        { tag: "修长，环抱拇指直入腕", txt: "生命力旺盛、精力充沛，寿元绵长" },
        { tag: "长短适中", txt: "体能中平，懂得量力而行" },
        { tag: "偏短（深亦无妨）", txt: "爆发力胜于持久力，宜规律作息、莫过度透支" },
      ],
      深浅: [
        { tag: "深刻清晰", txt: "体魄强健、抗病力佳，临事有韧劲" },
        { tag: "浅而细", txt: "体质偏敏感，宜重养生、忌劳累熬夜" },
      ],
      弧度: [
        { tag: "弧度开阔、远离拇指", txt: "热情奔放、活动力强，喜社交远行" },
        { tag: "弧度平直、紧贴拇指", txt: "性情谨慎内敛，精力多聚于内务家事" },
      ],
      纹象: [
        { tag: "完整无断裂", txt: "一生少大灾大病，平顺安康" },
        { tag: "中段见分叉", txt: "人生有重大转折（迁居或转业），变中藏机" },
        { tag: "局部有岛纹", txt: "某阶段需防体弱或精力透支，过后渐复元气" },
        { tag: "伴生副生命线（火星线）", txt: "有贵人扶助、体质增援，逢险能化、晚景尤佳" },
      ],
    },
    sum: [
      "综观地纹，先天底子尚足，宜顺时养生、动静相宜，则康健随行、晚景安顺。",
      "地纹之象提醒：健康为一切之本，作息规律、适度运动，福寿自来。",
    ],
  },
  head: {
    title: "智慧线（人纹）",
    cls: "head",
    dims: {
      起点: [
        { tag: "与生命线相连同起", txt: "行事谨慎、思虑周全，惟稍欠果断" },
        { tag: "与生命线分离", txt: "独立有主见、决断果敢，早年即敢闯敢拼" },
        { tag: "起于生命线之内", txt: "自我意识强、企图心旺，宜防一时急躁" },
      ],
      长度: [
        { tag: "长，直抵掌侧", txt: "思虑深远、记忆力佳，谋定而后动" },
        { tag: "适中", txt: "思维务实、善抓重点，行事有效率" },
        { tag: "偏短", txt: "反应直接、行动力强，宜补强长远规划" },
      ],
      走向: [
        { tag: "平直横走", txt: "理性务实、逻辑缜密，宜理工财务管理之业" },
        { tag: "尾端下垂向月丘", txt: "想象丰富、感性浪漫，宜文艺创作与策划" },
        { tag: "末梢微微上扬", txt: "现实进取、商业头脑佳，善把握利益机会" },
      ],
      纹象: [
        { tag: "清晰无断", txt: "思路稳定、学习力强，专注而持久" },
        { tag: "末端分叉（写作叉）", txt: "理性与想象兼备，一心多用、才华多面" },
        { tag: "见岛纹或断点", txt: "某时期注意力或睡眠易受扰，宜张弛有度" },
      ],
    },
    sum: [
      "综观人纹，智略不凡，若能专注一业、扬长避短，必有所成。",
      "人纹主智，学无止境，保持好奇与专注，便是最大的本钱。",
    ],
  },
  heart: {
    title: "感情线（天纹）",
    cls: "heart",
    dims: {
      起点: [
        { tag: "起于食指下（木星丘）", txt: "择偶理想化、重精神契合，对爱情忠贞专一" },
        { tag: "起于中指下（土星丘）", txt: "感情现实理性、重责任安稳，惟表达稍含蓄" },
        { tag: "起点居中", txt: "理性与浪漫兼具，感情表达适度得宜" },
      ],
      长度: [
        { tag: "长而清晰", txt: "重情专注、肯付出真心，人际宽广" },
        { tag: "适中", txt: "情感张弛有度，亲疏分明" },
        { tag: "偏短", txt: "感情含蓄内敛、爱在心口难开，宜多主动表达" },
      ],
      弯曲度: [
        { tag: "上扬弯曲明显", txt: "热情外放、敢爱敢恨，恋爱中主动积极" },
        { tag: "平直少弯", txt: "感情冷静自持，理智每每多于冲动" },
      ],
      纹象: [
        { tag: "清晰完整", txt: "感情稳定、婚姻和顺" },
        { tag: "末端分叉", txt: "情感丰富、桃花偏旺，宜守一以免徒增烦恼" },
        { tag: "见岛纹或羽毛纹", txt: "某阶段情绪起伏或聚少离多，亦提醒留意心脉与睡眠保养" },
      ],
    },
    sum: [
      "综观天纹，情真意厚，愿以真心换真心，自得良缘相伴。",
      "天纹主情亦主心脉，情绪平和、起居有节，则情顺而身康。",
    ],
  },
  fate: {
    title: "事业线（命运线）",
    cls: "fate",
    dims: {
      起点: [
        { tag: "起于腕际掌根", txt: "早立事业心、白手起家，靠自身打拼成局" },
        { tag: "起于生命线", txt: "事业与自身努力紧密相连，自食其力、渐有所成" },
        { tag: "起于月丘", txt: "多得他人或公众助力，宜公关、销售、文创之业" },
      ],
      终点: [
        { tag: "直上土星丘（中指下）", txt: "目标明确、责任心重，中年后渐登高位" },
        { tag: "偏向太阳丘（无名指下）", txt: "易得名声才华之运，宜创意与表现型行业" },
        { tag: "止于智慧线", txt: "事业成败系于决策智慧，三思后行可保稳健" },
      ],
      清晰度: [
        { tag: "深直清晰", txt: "事业运强、目标坚定，社会地位稳步上升、财禄渐丰" },
        { tag: "较浅或时隐时现", txt: "职业较多元、变动稍频，宜专注主线、勿频繁转向" },
        { tag: "淡而难辨", txt: "人生重自由、不拘一格，财来财往，尤宜量入为出、储蓄理财" },
      ],
      纹象: [
        { tag: "一线到底、少断", txt: "事业根基稳固，少有大起大落" },
        { tag: "中段断后再起", txt: "事业有一次转折重整，过后另开新局、更上层楼" },
        { tag: "与他线吉交（贵星相助）", txt: "逢贵人或机遇相助，运势锦上添花" },
      ],
    },
    sum: [
      "综观命运线，事业可期，专注深耕、把握时机，财禄自随。",
      "命运线主后天作为，机会留与有备之人，谋定善断则前程似锦。",
    ],
  },
};
var PALM_MOUNTS = [
  {
    n: "金星丘",
    loc: "拇指下方",
    dev: "丰隆饱满，主精力旺盛、热情多情、富艺术感与生活情趣，体魄佳。",
    flat: "平坦欠丰，主精力与情致较平淡，宜多培养爱好、为生活添些热度。",
  },
  {
    n: "木星丘",
    loc: "食指下方",
    dev: "隆起有力，主自信进取、富领导才与官运，志向远大。",
    flat: "平塌，主企图心稍淡、惯于谦退，宜主动争取、建立自信。",
  },
  {
    n: "土星丘",
    loc: "中指下方",
    dev: "适度隆起，主沉稳自律、有责任感、理财稳健；过度高隆则防孤僻悲观。",
    flat: "平坦，主性情随和不拘，惟宜补强耐心与储蓄观念。",
  },
  {
    n: "太阳丘",
    loc: "无名指下方",
    dev: "丰润有光，主才华出众、艺术气质佳、人缘与名声俱旺。",
    flat: "平平，主低调务实，才华宜多展露、广结善缘以聚人气。",
  },
  {
    n: "水星丘",
    loc: "小指下方",
    dev: "饱满，主口才便给、商业头脑灵、理财精明，机变过人、身体康健。",
    flat: "欠丰，主表达较内敛，宜多锻炼沟通与财务规划，留意肠胃保养。",
  },
  {
    n: "月丘",
    loc: "手掌外侧底部",
    dev: "丰隆，主想象与创造力强、直觉敏锐，喜山水远行，富浪漫情怀。",
    flat: "平坦，主务实重眼前，宜多接触新事物、出门走走以启灵感。",
  },
  {
    n: "火星丘（上下）",
    loc: "拇指/小指根之间与对侧",
    dev: "上下火星有势，主勇气行动力足、能忍善守、抗压力强，逢难不退。",
    flat: "稍弱，主性情温和不喜争，遇压力宜调适心态、稳中应对。",
  },
];
var PALM_SYMBOLS = [
  {
    n: "岛纹",
    locs: [
      { loc: "生命线上", mean: "主该段岁月健康或精力陷低谷，过后渐复，宜及时调养" },
      { loc: "感情线上", mean: "主一段感情的波折或聚少离多，宜多沟通" },
      { loc: "智慧线上", mean: "主某时期思虑过度、注意力受扰，宜静心专一" },
    ],
  },
  {
    n: "星纹",
    locs: [
      { loc: "太阳丘", mean: "大吉之纹，主名利双收、声誉鹊起", good: true },
      { loc: "木星丘", mean: "主突得权贵、事业跃升，掌权之兆", good: true },
      { loc: "水星丘", mean: "主财运商机、意外之喜", good: true },
    ],
  },
  {
    n: "十字纹",
    locs: [
      { loc: "木星丘", mean: "「吉十字」主美满良缘、得贵人之助", good: true },
      { loc: "掌心火星平原", mean: "主性情玄妙、好奇心重，宜防口舌是非" },
    ],
  },
  {
    n: "三角纹",
    locs: [
      { loc: "智慧线旁", mean: "吉纹，主智慧机敏、谋略过人", good: true },
      { loc: "木星丘", mean: "主组织领导之才、外交手腕佳", good: true },
      { loc: "太阳丘", mean: "主艺术才华得以扬名立万", good: true },
    ],
  },
  {
    n: "格子纹",
    locs: [
      { loc: "金星丘", mean: "主精力情感易消耗，宜节制调养、莫过劳" },
      { loc: "土星丘", mean: "主一时阻滞、压力偏大，熬过则海阔天空" },
    ],
  },
  {
    n: "锁链纹",
    locs: [
      { loc: "感情线呈锁链", mean: "主感情多反复、情绪起落，宜稳定心性" },
      { loc: "智慧线呈锁链", mean: "主思绪较杂、易分心，宜专注静心" },
    ],
  },
];
var PALM_SHAPES = [
  { n: "金形手（掌方指短）", d: "务实稳重、执行力强，宜实业、技术与管理。" },
  { n: "木形手（掌长指长）", d: "理想细腻、富思辨力，宜文教、研究与策划。" },
  { n: "水形手（掌柔指尖）", d: "感性敏锐、直觉与艺术天赋佳，宜创作表达。" },
  { n: "火形手（掌长指短）", d: "热情果决、行动派，宜开拓、销售与公众事务。" },
  { n: "土形手（厚实方正）", d: "踏实耐劳、重信守诺，宜稳健经营、长线积累。" },
];
function _palmClarity(h) {
  return 56 + (h % 39);
}
function analyzePalm() {
  if (!palmReady.left && !palmReady.right) {
    showToast("请至少上传一只手的照片");
    return;
  }
  var btn = document.getElementById("btn-shouxiang");
  btn.classList.add("loading");
  btn.disabled = true;
  var scans = [];
  ["left", "right"].forEach(function (sd) {
    if (!palmReady[sd]) return;
    var wrap = document.getElementById("palm-prev-" + sd + "-wrap");
    var scan = document.createElement("div");
    scan.className = "scan-line";
    wrap.appendChild(scan);
    scans.push(scan);
  });
  setTimeout(function () {
    scans.forEach(function (s) {
      if (s.parentNode) s.parentNode.removeChild(s);
    });
    var sLeft = palmReady.left ? sampleFaceImage(palmImg.left) : null;
    var sRight = palmReady.right ? sampleFaceImage(palmImg.right) : null;
    var mainSide = palmReady.right ? "right" : "left";
    var sMain = mainSide === "right" ? sRight : sLeft;
    if (!sMain) {
      showToast("照片读取失败，请换一张");
      btn.classList.remove("loading");
      btn.disabled = false;
      return;
    }
    var seed = (sMain.hash ^ (sLeft ? sLeft.hash : 0) ^ (sRight ? sRight.hash : 0)) >>> 0;
    var rng = mulberry32(seed);
    var bothHands = palmReady.left && palmReady.right;
    var basisText = bothHands
      ? "双手合参（左手观先天、右手论后天）"
      : mainSide === "right"
        ? "以右手（后天）为主而断"
        : "以左手（先天）为主而断";
    var shape = pick(rng, PALM_SHAPES);
    var temper = pick(rng, [
      "外柔内刚、心思缜密",
      "热情爽朗、行动果决",
      "沉稳内敛、谋定后动",
      "聪慧灵动、随机应变",
      "宽厚仁和、重情守信",
      "清高自重、追求品质",
    ]);
    document.getElementById("palm-overview").innerHTML =
      '<div class="palm-line-card" style="border-left-color:var(--accent-gold);">' +
      "<p>本次" +
      basisText +
      '。观君掌形为 <span class="face-feature-name">' +
      shape.n +
      "</span>" +
      shape.d +
      " 综合掌纹气象，性情<strong>" +
      temper +
      "</strong>。手相之道，左右合参、纹丘并看——纹定其势、丘定其能、色定其时，需合而论之，方得周全。</p></div>";
    var qiColor =
      "rgb(" +
      Math.round(sMain.rAvg) +
      "," +
      Math.round(sMain.gAvg) +
      "," +
      Math.round(sMain.bAvg) +
      ")";
    var qiText;
    if (sMain.brightness >= 165 && sMain.warmth > 0.05)
      qiText =
        '掌色<strong style="color:#4a8a5a;">红润明亮</strong>，气血充盈、心肺有力，主精力旺盛、近期运势上扬，宜趁势进取。';
    else if (sMain.brightness >= 165)
      qiText = "掌色<strong>白皙明亮</strong>，神清气爽；惟略偏冷白，气血稍欠温煦，宜温补、防手脚易凉。";
    else if (sMain.brightness >= 120 && sMain.warmth > 0.08)
      qiText =
        '掌色<strong style="color:#c9a44b;">黄润温和</strong>，脾胃运化佳、财气渐聚，宜调和饮食、劳逸结合。';
    else if (sMain.brightness >= 120)
      qiText = "掌色<strong>平和适中</strong>，体质中平、运势平顺，宜稳扎稳打。";
    else if (sMain.warmth < -0.02)
      qiText =
        '掌色<strong style="color:var(--accent-navy);">偏青暗</strong>，主近期较劳累、气血循环欠畅，宜放缓节奏、调养身心。';
    else
      qiText =
        "掌色<strong>偏暗沉</strong>，主能量稍弱、精神略疲，宜多休息、亲近自然，养足精气神则运势回升。";
    document.getElementById("palm-qise").innerHTML =
      '<div class="face-section"><p>主断之手掌色：<span class="face-qi-color" style="background:' +
      qiColor +
      ';"></span>　明度 ' +
      Math.round(sMain.brightness) +
      "/255，冷暖 " +
      (sMain.warmth >= 0 ? "+" : "") +
      sMain.warmth.toFixed(2) +
      "</p>" +
      '<p style="margin-top:6px;">' +
      qiText +
      "</p>" +
      '<p style="color:var(--text-muted);font-size:12px;margin-top:6px;">※ 掌色随光线、温度、状态而变，以上为当前照片之相，宜多次观察取常态。</p></div>';
    function renderLine(key) {
      var L = PALM_LINES[key];
      var dimsHtml = "",
        clauses = [];
      for (var dn in L.dims) {
        if (!L.dims.hasOwnProperty(dn)) continue;
        var opt = pick(rng, L.dims[dn]);
        dimsHtml += '<div class="dim"><b>' + dn + "</b>" + opt.tag + "</div>";
        clauses.push(opt.txt);
      }
      var read = clauses.join("；") + "。" + pick(rng, L.sum);
      return (
        '<div class="palm-line-card ' +
        L.cls +
        '"><h4>' +
        L.title +
        "</h4>" +
        dimsHtml +
        '<div class="read"><strong>【综合解读】</strong>' +
        read +
        "</div></div>"
      );
    }
    document.getElementById("palm-lines").innerHTML =
      renderLine("life") + renderLine("head") + renderLine("heart") + renderLine("fate");
    var mHtml = '<div class="result-grid">';
    PALM_MOUNTS.forEach(function (m) {
      var devlp = rng() > 0.45;
      mHtml +=
        '<div class="result-item"><div class="label">' +
        m.n +
        '<span style="font-weight:normal;color:var(--text-muted);font-size:11px;"> · ' +
        m.loc +
        "</span></div>" +
        '<div class="value" style="line-height:1.7;color:' +
        (devlp ? "#4a8a5a" : "var(--text-primary)") +
        ';">' +
        (devlp ? "✦ 隆起：" + m.dev : "○ 平缓：" + m.flat) +
        "</div></div>";
    });
    mHtml += "</div>";
    document.getElementById("palm-mounts").innerHTML = mHtml;
    var pool = PALM_SYMBOLS.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = pool[i];
      pool[i] = pool[j];
      pool[j] = t;
    }
    var chosen = pool.slice(0, 3);
    var chipHtml = "",
      meanHtml = "";
    chosen.forEach(function (sy) {
      var loc = pick(rng, sy.locs);
      var good = !!loc.good;
      chipHtml +=
        '<span class="palm-symbol-chip' +
        (good ? " good" : "") +
        '">' +
        (good ? "✦ " : "") +
        sy.n +
        "</span>";
      meanHtml +=
        '<p style="text-indent:2em;margin-bottom:6px;"><strong style="color:' +
        (good ? "#4a8a5a" : "var(--accent-red)") +
        ';">' +
        sy.n +
        "</strong>（见于" +
        loc.loc +
        "）：" +
        loc.mean +
        "。</p>";
    });
    document.getElementById("palm-symbols").innerHTML =
      '<div style="margin-bottom:8px;">' +
      chipHtml +
      "</div>" +
      meanHtml +
      '<p style="color:var(--text-muted);font-size:12px;">※ 纹路细微且因人而异，以上为依掌象所现之常见纹示，吉者宜把握、凶者宜化解，不必执泥。</p>';
    var cmpHtml;
    if (bothHands) {
      var cl = _palmClarity(sLeft.hash),
        cr = _palmClarity(sRight.hash);
      var verdict2;
      if (cr - cl >= 6)
        verdict2 =
          '右手（后天）掌纹气象优于左手（先天），主你<strong style="color:#4a8a5a;">善于后天努力</strong>，靠自身打拼改善了先天格局，是「越活越好、渐入佳境」之命，宜续保进取之心。';
      else if (cl - cr >= 6)
        verdict2 =
          "左手（先天）优于右手（后天），主你<strong>天赋根基甚佳</strong>，惟近况或较先天稍逊。宜重拾初心、把握既有福分，莫荒废天赋与机缘。";
      else
        verdict2 =
          "左右两手气象相当，主一生较为<strong>稳定均衡</strong>，先天所予与后天所成相辅相成，稳中求进、顺势而为即可。";
      cmpHtml =
        '<div class="palm-compare-box"><p style="margin-bottom:6px;">先天（左）纹路清晰度 <strong>' +
        cl +
        "</strong> ｜ 后天（右）纹路清晰度 <strong>" +
        cr +
        "</strong></p><p>" +
        verdict2 +
        "</p></div>";
    } else {
      cmpHtml =
        '<div class="palm-compare-box"><p>本次仅凭<strong>' +
        (mainSide === "right" ? "右手（后天）" : "左手（先天）") +
        "</strong>而断，已可见大略。古法「男左女右」、今法「左先天、右后天」，若能补传另一只手，便可参看先天禀赋与后天成就之别，断验更为周全。</p></div>";
    }
    document.getElementById("palm-compare").innerHTML = cmpHtml;
    var lucky = pick(rng, ["28-38岁", "30-40岁", "33-43岁", "36-46岁", "40-50岁"]);
    var fortune = pick(rng, ["事业与财运", "学业与名声", "感情与人缘", "健康与置业"]);
    var tip = pick(rng, [
      "宜修心养性、广结善缘，纹随心转，常存善念则吉纹自生",
      "宜专注一业、深耕不辍，把握黄金运程，则财禄水到渠成",
      "宜调养气血、规律作息，掌色红润则诸事顺遂",
      "宜以诚待人、谨言慎行，贵人多助，得助则成",
    ]);
    document.getElementById("palm-advice").innerHTML =
      '<p style="text-indent:2em;margin-bottom:8px;">综观全掌，' +
      basisText +
      "，纹、丘、色三者相参——你的人生<strong>" +
      fortune +
      '</strong>之运尤值留意，其中 <strong style="color:var(--accent-red);">' +
      lucky +
      "</strong> 为运势上扬的关键阶段，宜趁势而为、广纳机遇；其余年岁宜稳中求进、厚积薄发。</p>" +
      '<p style="text-indent:2em;"><strong style="color:var(--accent-red);">开运建议：</strong>' +
      tip +
      "。手掌纹路并非一成不变，会随心境、作息与作为而缓慢转变——心宽则纹舒，行善则纹润，命运终究握在自己掌心。</p>";
    var sumHand = bothHands ? "双手" : mainSide === "right" ? "右手" : "左手";
    saveHistory("shouxiang", {
      summary:
        "手相 · " +
        sumHand +
        " · " +
        shape.n.replace(/（.*?）/, "") +
        " · 掌色明度" +
        Math.round(sMain.brightness),
    });
    showResult("shouxiang-result");
    showToast("手相解读完成！");
    btn.classList.remove("loading");
    btn.disabled = false;
  }, 1800);
}
