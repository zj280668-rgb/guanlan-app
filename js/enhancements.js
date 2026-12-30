/* ============================================================
   XUANXU_ENHANCE v2.2 (2026-12-14)
   新增：全国城市经度选择器 / 原局刑冲合会害关系图 / 姓名五格增强
   数据来源与许可：
   - 城市名录与经度：public-wheels/china-cities（MIT，数据原出 heweather
     城市列表），行政区划口径参考 modood/Administrative-divisions-of-China
     （MIT）；安阳经度按常用市中心值校正为 114.39°E，内黄为县级补充项。
     城市名与经度为事实数据。
   - 关系图：Apache ECharts 5.6.0 common 版内联（Apache-2.0，
     https://echarts.apache.org ），无 ECharts 时自动降级为文字清单。
   - 康熙笔画/五行：shunshi-kangxi-core 0.1.1 基础字集 6346 字（MIT，
     © Shunshi.AI；《康熙字典》原文为公有领域）。五格/三才算法为本程序
     按传统姓名学规则自行实现，未复制 peiss/chinese-name-score 代码。
   ============================================================ */
var XUANXU_VERSION = "v4.8.1 · 2026-12-24";
var CITY_LNG_DATA = {
  北京: [["北京", 116.41]],
  天津: [["天津", 117.19]],
  河北: [
    ["保定", 115.48],
    ["唐山", 118.18],
    ["廊坊", 116.7],
    ["张家口", 114.88],
    ["承德", 117.94],
    ["沧州", 116.86],
    ["石家庄", 114.5],
    ["秦皇岛", 119.59],
    ["衡水", 115.67],
    ["邢台", 114.56],
    ["邯郸", 114.49],
  ],
  山西: [
    ["临汾", 111.52],
    ["吕梁", 111.13],
    ["大同", 113.3],
    ["太原", 112.55],
    ["忻州", 112.73],
    ["晋中", 112.74],
    ["晋城", 112.85],
    ["朔州", 112.43],
    ["运城", 111],
    ["长治", 113.11],
    ["阳泉", 113.58],
  ],
  内蒙古: [
    ["乌兰察布", 113.11],
    ["乌海", 106.83],
    ["兴安盟", 122.07],
    ["包头", 109.84],
    ["呼伦贝尔", 119.76],
    ["呼和浩特", 111.67],
    ["巴彦淖尔", 107.42],
    ["赤峰", 118.96],
    ["通辽", 122.26],
    ["鄂尔多斯", 109.99],
    ["锡林郭勒", 116.09],
    ["阿拉善盟", 105.71],
  ],
  辽宁: [
    ["丹东", 124.38],
    ["大连", 121.62],
    ["抚顺", 124.1],
    ["朝阳", 120.45],
    ["本溪", 123.77],
    ["沈阳", 123.43],
    ["盘锦", 122.07],
    ["营口", 122.24],
    ["葫芦岛", 120.86],
    ["辽阳", 123.18],
    ["铁岭", 123.73],
    ["锦州", 121.14],
    ["阜新", 121.74],
    ["鞍山", 123],
  ],
  吉林: [
    ["吉林", 126.55],
    ["四平", 124.37],
    ["延边", 129.51],
    ["松原", 124.82],
    ["白城", 122.84],
    ["白山", 126.43],
    ["辽源", 125.15],
    ["通化", 125.94],
    ["长春", 125.32],
  ],
  黑龙江: [
    ["七台河", 131.02],
    ["伊春", 128.9],
    ["佳木斯", 130.36],
    ["双鸭山", 131.16],
    ["哈尔滨", 126.64],
    ["大兴安岭", 124.71],
    ["大庆", 125.11],
    ["牡丹江", 129.62],
    ["绥化", 126.99],
    ["鸡西", 130.98],
    ["鹤岗", 130.28],
    ["黑河", 127.5],
    ["齐齐哈尔", 123.96],
  ],
  上海: [["上海", 121.47]],
  江苏: [
    ["南京", 118.77],
    ["南通", 120.86],
    ["宿迁", 118.28],
    ["常州", 119.95],
    ["徐州", 117.18],
    ["扬州", 119.42],
    ["无锡", 120.3],
    ["泰州", 119.92],
    ["淮安", 119.02],
    ["盐城", 120.14],
    ["苏州", 120.62],
    ["连云港", 119.18],
    ["镇江", 119.45],
  ],
  浙江: [
    ["丽水", 119.92],
    ["台州", 121.43],
    ["嘉兴", 120.75],
    ["宁波", 121.55],
    ["杭州", 120.15],
    ["温州", 120.67],
    ["湖州", 120.1],
    ["绍兴", 120.58],
    ["舟山", 122.11],
    ["衢州", 118.87],
    ["金华", 119.65],
  ],
  安徽: [
    ["亳州", 115.78],
    ["六安", 116.51],
    ["合肥", 117.28],
    ["安庆", 117.04],
    ["宣城", 118.76],
    ["宿州", 116.98],
    ["池州", 117.49],
    ["淮北", 116.79],
    ["淮南", 117.02],
    ["滁州", 118.32],
    ["芜湖", 118.38],
    ["蚌埠", 117.36],
    ["铜陵", 117.82],
    ["阜阳", 115.82],
    ["马鞍山", 118.51],
    ["黄山", 118.32],
  ],
  福建: [
    ["三明", 117.64],
    ["南平", 118.18],
    ["厦门", 118.11],
    ["宁德", 119.53],
    ["泉州", 118.59],
    ["漳州", 117.66],
    ["福州", 119.31],
    ["莆田", 119.01],
    ["钓鱼岛", 123.46],
    ["龙岩", 117.03],
  ],
  江西: [
    ["上饶", 117.97],
    ["九江", 115.99],
    ["南昌", 115.89],
    ["吉安", 114.99],
    ["宜春", 114.39],
    ["抚州", 116.36],
    ["新余", 114.93],
    ["景德镇", 117.21],
    ["萍乡", 113.85],
    ["赣州", 114.94],
    ["鹰潭", 117.03],
  ],
  山东: [
    ["东营", 118.51],
    ["临沂", 118.33],
    ["威海", 122.12],
    ["德州", 116.31],
    ["日照", 119.46],
    ["枣庄", 117.56],
    ["泰安", 117.13],
    ["济南", 117],
    ["济宁", 116.59],
    ["淄博", 118.05],
    ["滨州", 118.02],
    ["潍坊", 119.11],
    ["烟台", 121.39],
    ["聊城", 115.98],
    ["莱芜", 117.68],
    ["菏泽", 115.47],
    ["青岛", 120.36],
  ],
  河南: [
    ["三门峡", 111.19],
    ["信阳", 114.08],
    ["内黄", 114.9],
    ["南阳", 112.54],
    ["周口", 114.65],
    ["商丘", 115.65],
    ["安阳", 114.39],
    ["平顶山", 113.31],
    ["开封", 114.34],
    ["新乡", 113.81],
    ["洛阳", 112.43],
    ["济源", 112.59],
    ["漯河", 114.03],
    ["濮阳", 115.04],
    ["焦作", 113.24],
    ["许昌", 113.83],
    ["郑州", 113.67],
    ["驻马店", 114.02],
    ["鹤壁", 114.3],
  ],
  湖北: [
    ["仙桃", 113.45],
    ["十堰", 110.79],
    ["咸宁", 114.33],
    ["天门", 113.17],
    ["孝感", 113.93],
    ["宜昌", 111.29],
    ["恩施", 109.49],
    ["武汉", 114.3],
    ["潜江", 112.9],
    ["神农架", 110.67],
    ["荆州", 112.24],
    ["荆门", 112.2],
    ["襄阳", 112.14],
    ["鄂州", 114.89],
    ["随州", 113.37],
    ["黄冈", 114.88],
    ["黄石", 115.08],
  ],
  湖南: [
    ["娄底", 112.01],
    ["岳阳", 113.13],
    ["常德", 111.69],
    ["张家界", 110.48],
    ["怀化", 109.98],
    ["株洲", 113.15],
    ["永州", 111.61],
    ["湘潭", 112.94],
    ["湘西", 109.74],
    ["益阳", 112.36],
    ["衡阳", 112.61],
    ["邵阳", 111.47],
    ["郴州", 113.03],
    ["长沙", 112.98],
  ],
  广东: [
    ["东莞", 113.75],
    ["中山", 113.38],
    ["云浮", 112.04],
    ["佛山", 113.12],
    ["广州", 113.28],
    ["惠州", 114.41],
    ["揭阳", 116.36],
    ["梅州", 116.12],
    ["汕头", 116.71],
    ["汕尾", 115.36],
    ["江门", 113.09],
    ["河源", 114.7],
    ["深圳", 114.09],
    ["清远", 113.05],
    ["湛江", 110.36],
    ["潮州", 116.63],
    ["珠海", 113.55],
    ["肇庆", 112.47],
    ["茂名", 110.92],
    ["阳江", 111.98],
    ["韶关", 113.59],
  ],
  广西: [
    ["北海", 109.12],
    ["南宁", 108.32],
    ["崇左", 107.35],
    ["来宾", 109.23],
    ["柳州", 109.41],
    ["桂林", 110.3],
    ["梧州", 111.3],
    ["河池", 108.06],
    ["玉林", 110.15],
    ["百色", 106.62],
    ["贵港", 109.6],
    ["贺州", 111.55],
    ["钦州", 108.62],
    ["防城港", 108.35],
  ],
  海南: [
    ["万宁", 110.39],
    ["三亚", 109.51],
    ["三沙", 112.35],
    ["东方", 108.65],
    ["临高", 109.69],
    ["乐东", 109.18],
    ["五指山", 109.52],
    ["保亭", 109.7],
    ["儋州", 109.58],
    ["定安", 110.35],
    ["屯昌", 110.1],
    ["文昌", 110.75],
    ["昌江", 109.05],
    ["海口", 110.33],
    ["澄迈", 110.01],
    ["琼中", 109.84],
    ["琼海", 110.47],
    ["白沙", 109.45],
    ["陵水", 110.04],
  ],
  重庆: [["重庆", 108.17]],
  四川: [
    ["乐山", 103.76],
    ["内江", 105.07],
    ["凉山", 102.26],
    ["南充", 106.08],
    ["宜宾", 104.63],
    ["巴中", 106.75],
    ["广元", 105.83],
    ["广安", 106.63],
    ["德阳", 104.4],
    ["成都", 104.07],
    ["攀枝花", 101.72],
    ["泸州", 105.44],
    ["甘孜", 101.96],
    ["眉山", 103.83],
    ["绵阳", 104.74],
    ["自贡", 104.77],
    ["资阳", 104.64],
    ["达州", 107.5],
    ["遂宁", 105.57],
    ["阿坝", 102.22],
    ["雅安", 103],
  ],
  贵州: [
    ["六盘水", 104.85],
    ["安顺", 105.93],
    ["毕节", 105.29],
    ["贵阳", 106.71],
    ["遵义", 106.94],
    ["铜仁", 109.19],
    ["黔东南", 107.98],
    ["黔南", 107.52],
    ["黔西南", 104.9],
  ],
  云南: [
    ["临沧", 100.09],
    ["丽江", 100.23],
    ["保山", 99.17],
    ["大理", 100.23],
    ["德宏", 98.58],
    ["怒江", 98.85],
    ["文山", 104.24],
    ["昆明", 102.71],
    ["昭通", 103.72],
    ["普洱", 100.97],
    ["曲靖", 103.8],
    ["楚雄", 101.55],
    ["玉溪", 102.54],
    ["红河", 103.38],
    ["西双版纳", 100.8],
    ["迪庆", 99.71],
  ],
  西藏: [
    ["山南", 91.77],
    ["拉萨", 91.13],
    ["日喀则", 88.89],
    ["昌都", 97.18],
    ["林芝", 94.36],
    ["那曲", 92.06],
    ["阿里", 80.11],
  ],
  陕西: [
    ["咸阳", 108.71],
    ["商洛", 109.94],
    ["安康", 109.03],
    ["宝鸡", 107.14],
    ["延安", 109.49],
    ["杨凌", 108.07],
    ["榆林", 109.74],
    ["汉中", 107.03],
    ["渭南", 109.5],
    ["西安", 108.95],
    ["铜川", 108.98],
  ],
  甘肃: [
    ["临夏", 103.21],
    ["兰州", 103.82],
    ["嘉峪关", 98.28],
    ["天水", 105.72],
    ["定西", 104.63],
    ["平凉", 106.68],
    ["庆阳", 107.64],
    ["张掖", 100.46],
    ["武威", 102.63],
    ["甘南", 102.91],
    ["白银", 104.17],
    ["酒泉", 98.51],
    ["金昌", 102.19],
    ["陇南", 104.93],
  ],
  青海: [
    ["果洛", 100.24],
    ["海东", 102.1],
    ["海北", 100.9],
    ["海南", 100.62],
    ["海西", 95.36],
    ["玉树", 97.01],
    ["西宁", 101.78],
    ["黄南", 102.02],
  ],
  宁夏: [
    ["中卫", 105.19],
    ["吴忠", 106.2],
    ["固原", 106.29],
    ["石嘴山", 106.38],
    ["银川", 106.28],
  ],
  新疆: [
    ["乌鲁木齐", 87.62],
    ["五家渠", 87.53],
    ["伊犁", 81.32],
    ["克州", 76.18],
    ["克拉玛依", 84.87],
    ["博尔塔拉", 82.07],
    ["吐鲁番", 89.18],
    ["和田", 79.93],
    ["哈密", 93.51],
    ["喀什", 75.99],
    ["图木舒克", 79.08],
    ["塔城", 82.98],
    ["巴音郭楞", 86.15],
    ["昌吉", 87.3],
    ["石河子", 86.04],
    ["铁门关", 85.5],
    ["阿克苏", 80.27],
    ["阿勒泰", 88.14],
    ["阿拉尔", 81.29],
  ],
  台湾: [
    ["台中", 120.67],
    ["台北", 121.52],
    ["高雄", 120.28],
  ],
  香港: [["香港", 114.18]],
  澳门: [["澳门", 113.54]],
};
var CITY_LNG_COUNT = 0;
var CITY_LNG_INDEX = {};
(function () {
  Object.keys(CITY_LNG_DATA).forEach(function (prov) {
    CITY_LNG_DATA[prov].forEach(function (c) {
      CITY_LNG_COUNT++;
      CITY_LNG_INDEX[prov + "·" + c[0]] = c[1];
      if (!(c[0] in CITY_LNG_INDEX)) CITY_LNG_INDEX[c[0]] = c[1];
    });
  });
})();
function cityLongitude(name) {
  if (!name) return null;
  name = String(name).trim();
  if (name in CITY_LNG_INDEX) return CITY_LNG_INDEX[name];
  var bare = name.replace(/(市|地区|自治州|盟)$/, "");
  return bare in CITY_LNG_INDEX ? CITY_LNG_INDEX[bare] : null;
}
function msmInitCityPickers() {
  if (
    typeof document === "undefined" ||
    !document.getElementById ||
    !document.createElement ||
    !document.body
  )
    return;
  if (!document.getElementById("msm-city-list")) {
    var dl = document.createElement("datalist");
    dl.id = "msm-city-list";
    var html = "";
    Object.keys(CITY_LNG_DATA).forEach(function (prov) {
      CITY_LNG_DATA[prov].forEach(function (c) {
        html += '<option value="' + prov + "·" + c[0] + '" label="' + c[1].toFixed(2) + '°E"></option>';
      });
    });
    dl.innerHTML = html;
    document.body.appendChild(dl);
  }
  ["bazi-lng", "ziwei-lng", "hh-a-lng", "hh-b-lng"].forEach(function (id) {
    var lngEl = document.getElementById(id);
    if (!lngEl || document.getElementById(id + "-city")) return;
    var wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;gap:6px;align-items:center;margin-top:6px;";
    wrap.innerHTML =
      '<input type="text" id="' +
      id +
      '-city" list="msm-city-list" ' +
      'placeholder="搜出生城市（全国' +
      CITY_LNG_COUNT +
      '城）" autocomplete="off" ' +
      'style="flex:1;min-width:0;">' +
      '<span id="' +
      id +
      '-city-note" style="font-size:11px;color:var(--text-muted);white-space:nowrap;"></span>';
    lngEl.parentNode.insertBefore(wrap, lngEl.nextSibling);
    var cityEl = wrap.querySelector("input");
    var noteEl = wrap.querySelector("span");
    function applyCity() {
      var lng = cityLongitude(cityEl.value);
      if (lng == null) {
        noteEl.textContent = cityEl.value ? "未找到，可手填经度" : "";
        return;
      }
      lngEl.value = lng;
      var diff = Math.round((lng - 120) * 4 * 10) / 10;
      noteEl.textContent = lng.toFixed(2) + "°E · 经度时差 " + (diff >= 0 ? "+" : "") + diff + " 分";
      lngEl.dispatchEvent(new Event("change", { bubbles: true }));
      lngEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    cityEl.addEventListener("change", applyCity);
    cityEl.addEventListener("input", applyCity);
  });
  ["hh-a", "hh-b"].forEach(function (prefix) {
    var ck = document.getElementById(prefix + "-true-solar");
    var minEl = document.getElementById(prefix + "-minute");
    if (ck && minEl && minEl.value !== "") {
      ck.disabled = false;
      ck.checked = true;
    }
    if (minEl && !minEl.dataset.msmSolarDefault) {
      minEl.dataset.msmSolarDefault = "1";
      minEl.addEventListener("change", function () {
        var c = document.getElementById(prefix + "-true-solar");
        if (c && minEl.value !== "") {
          c.disabled = false;
          c.checked = true;
        }
      });
    }
  });
}
var XUANXU_GAN_HE = { 甲己: "土", 乙庚: "金", 丙辛: "水", 丁壬: "木", 戊癸: "火" };
var XUANXU_GAN_CHONG = ["甲庚", "乙辛", "丙壬", "丁癸"];
var XUANXU_ZHI_LIUHE = { 子丑: "土", 寅亥: "木", 卯戌: "火", 辰酉: "金", 巳申: "水", 午未: "土" };
var XUANXU_ZHI_CHONG = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"];
var XUANXU_ZHI_HAI = ["子未", "丑午", "寅巳", "卯辰", "申亥", "酉戌"];
var XUANXU_ZHI_PO = ["子酉", "卯午", "辰丑", "未戌", "寅亥", "巳申"];
var XUANXU_SANHE = [
  { zhi: ["申", "子", "辰"], wx: "水", wang: "子" },
  { zhi: ["亥", "卯", "未"], wx: "木", wang: "卯" },
  { zhi: ["寅", "午", "戌"], wx: "火", wang: "午" },
  { zhi: ["巳", "酉", "丑"], wx: "金", wang: "酉" },
];
var XUANXU_SANHUI = [
  { zhi: ["寅", "卯", "辰"], wx: "木", name: "东方木" },
  { zhi: ["巳", "午", "未"], wx: "火", name: "南方火" },
  { zhi: ["申", "酉", "戌"], wx: "金", name: "西方金" },
  { zhi: ["亥", "子", "丑"], wx: "水", name: "北方水" },
];
var XUANXU_XING_GROUPS = [
  ["寅", "巳", "申"],
  ["丑", "戌", "未"],
];
var XUANXU_ZI_XING = ["辰", "午", "酉", "亥"];
function msmPairKey(a, b) {
  return a < b ? a + b : b + a;
}
function msmInPairs(list, a, b) {
  return list.some(function (p) {
    return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a);
  });
}
function renderSixSteps(c, energy) {
  const box = document.getElementById("six-guide"),
    P = c.basePillars,
    x = c.xy,
    r = x.pro,
    D = c.dayunInfo,
    g = P[2].gan,
    m = P[1].zhi,
    main = (p) => DZ_CG[p.zhi][0],
    season = TG_WX[main(P[1])],
    god = (t) => getShiShen(g, t),
    join = (a) => [...new Set(a)].join("、") || "无",
    edges = detectPillarRelations(P),
    labels = (a) => join(a.map((e) => e.label)),
    order = Object.keys(energy).sort((a, b) => energy[b] - energy[a]),
    extreme = (i) => join(order.filter((w) => energy[w] === energy[order[i]])),
    climate =
      r.dryHot >= 2 && !r.coldWet
        ? "偏燥热"
        : r.coldWet >= 2 && !r.dryHot
          ? "偏寒湿"
          : "寒燥未明显偏向一端",
    counts = {},
    bad = edges.filter((e) => ["chong", "xing", "hai"].includes(e.kind)),
    good = edges.filter((e) => ["he", "hui"].includes(e.kind)),
    touched = (e) =>
      [e.a, e.b].some((i) => (i < 4 ? TG_WX[P[i].gan] : DZ_WX[P[i - 4].zhi]) === x.yongShen),
    issues = [],
    cures = ["按" + x.strengthName + "取用，先看" + x.yongShen + "，再看" + x.xiShen + "能否相助。"];
  P.forEach((p, i) =>
    (i === 2 ? [] : [p.gan])
      .concat(DZ_CG[p.zhi])
      .forEach((t) => (counts[god(t)] = (counts[god(t)] || 0) + 1)),
  );
  if (season === x.jiShen) issues.push("忌神" + season + "当令");
  if (energy[x.jiShen] === energy[order[0]]) issues.push("忌神" + x.jiShen + "居最旺");
  if (energy[x.yongShen] === energy[order[4]]) issues.push("用神" + x.yongShen + "居最弱");
  if (bad.length) issues.push("刑冲害见" + labels(bad));
  if (bad.some(touched)) issues.push("涉及用神本气的干支有" + labels(bad.filter(touched)));
  const overlap = good.filter((h) =>
    bad.some((b) => b.kind === "chong" && [h.a, h.b].some((i) => i === b.a || i === b.b)),
  );
  if (overlap.length) cures.push("复核" + labels(overlap) + "能否缓冲，合不一定解冲。");
  const pair = (p, others) =>
    join(
      others.flatMap((q) => {
        const a = p.gan,
          b = q.gan,
          u = p.zhi,
          v = q.zhi;
        return [
          (XUANXU_GAN_HE[a + b] || XUANXU_GAN_HE[b + a]) && a + b + "合",
          msmInPairs(XUANXU_GAN_CHONG, a, b) && a + b + "冲",
          (XUANXU_ZHI_LIUHE[u + v] || XUANXU_ZHI_LIUHE[v + u]) && u + v + "六合",
          msmInPairs(XUANXU_ZHI_CHONG, u, v) && u + v + "冲",
        ].filter(Boolean);
      }),
    );
  const now = c.liunian[0].year,
    luck = D.forYear,
    row = (p, title, on, extra = "") =>
      '<div class="six-row' +
      (on ? " six-now" : "") +
      '"><b>' +
      (on ? "当前 · " : "") +
      title +
      " " +
      p.gan +
      p.zhi +
      " · " +
      god(p.gan) +
      " / " +
      god(main(p)) +
      "</b><br>与原局冲合 · " +
      pair(p, P) +
      extra +
      "</div>",
    roles = "用神 " + x.yongShen + " · 喜神 " + x.xiShen + " · 忌神 " + x.jiShen,
    steps = [
      [
        "看气势",
        [
          order.map((w) => w + " " + Number((energy[w] / (P.length * 2)).toFixed(2)) + "%").join("　"),
          "月令" + m + "，" + season + "当令。燥热支 " + r.dryHot + "，寒湿支 " + r.coldWet + "。",
          "全局" + extreme(0) + "最旺，" + extreme(4) + "最弱，" + climate + "。",
        ],
        "月令与全局最旺的五行一致吗？",
      ],
      [
        "分强弱",
        [
          "命主 " + g + TG_WX[g] + " · " + x.strengthName,
          "得令 · " +
            (r.deLing ? "月令生扶" : "月令不生扶") +
            "　得地 · " +
            (r.hasRoot ? "通根" : "根气不足"),
          "得势 · 同党 " +
            x.tongPct +
            "% / 异党 " +
            x.yiPct +
            "%（" +
            (x.tongPct > x.yiPct ? "生扶占优" : x.tongPct < x.yiPct ? "克泄耗占优" : "相当") +
            "）",
          roles,
        ],
        "令、地、势中，哪一项最能解释旺衰结论？",
      ],
      [
        "找病药",
        [
          "规则提示，供复核",
          "病 · " +
            (issues.join("；") ||
              "未见明显触发项，可复核" + extreme(0) + "旺、" + extreme(4) + "弱的影响。"),
          "药 · " + cures.join(""),
        ],
        "用神有根或有生扶吗？哪些关系会影响它？",
      ],
      [
        "论原局",
        [
          "十神（除日干，含藏干）· " +
            Object.entries(counts)
              .map(([k, v]) => k + "×" + v)
              .join("　"),
          "格局 · " + c.geju.name + " · " + c.geju.chengBai + "。" + c.geju.desc,
          "刑冲合会害 · " + labels(edges),
          "神煞 · " + join(c.shenshaByPillar.flat().map((s) => s.name)),
        ],
        "哪一组干支关系最影响格局？",
      ],
      [
        "察大运",
        [
          "约 " +
            D.startAge +
            " 岁 " +
            (D.startMonths || 0) +
            " 个月起运 · 十神按干 / 支本气排列" +
            (!luck(now)
              ? " · 本年未起运"
              : D.dayuns.includes(luck(now))
                ? ""
                : " · 本年大运 " + luck(now).gan + luck(now).zhi + "（在所列八步之后）"),
          D.dayuns.map((d) => row(d, d.startYear + "–" + (d.startYear + 9), luck(now) === d)).join(""),
        ],
        "哪步大运补足喜用，又引动了哪一柱？",
      ],
      [
        "找流年",
        [
          "十神按干 / 支本气排列，按交运年份匹配大运。",
          c.liunian
            .slice(0, 6)
            .map((l) => {
              const p = getYearPillar(l.year),
                d = luck(l.year);
              return row(
                p,
                l.year + "年",
                l.year === now,
                d ? "<br>与大运" + d.gan + d.zhi + "冲合 · " + pair(p, [d]) : "<br>未起运，仅看流年",
              );
            })
            .join(""),
        ],
        "哪些年份同时引动原局与大运？",
      ],
    ];
  const key =
    "xuanxu_six_" +
    JSON.stringify([c.year, c.month, c.day, c.clock, c.minute, c.gender, c.lng, c.useTrueSolar]);
  box.innerHTML =
    '<div class="ink-stroke"></div><h3>六步看盘 · <span></span></h3><div class="six-grid">' +
    steps
      .map(
        ([title, data, hint], i) =>
          "<details " +
          (i ? "" : "open") +
          "><summary>" +
          [
            '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-mount"/></svg>',
            '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-scale"/></svg>',
            '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-herb"/></svg>',
            '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-scroll"/></svg>',
            '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-tower"/></svg>',
            '<svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-compass"/></svg>',
          ][i] +
          "第" +
          (i + 1) +
          "步　" +
          title +
          "</summary>" +
          data.map((t) => "<div>" + t + "</div>").join("") +
          "<p>" +
          hint +
          '</p><textarea rows="3" aria-label="' +
          title +
          '笔记" placeholder="写下本步判断…"></textarea></details>',
      )
      .join("") +
    '</div><button type="button" class="btn">导出看盘笔记</button> <small role="status"></small><textarea hidden readonly rows="8" aria-label="手动复制笔记"></textarea>';
  const fields = [...box.querySelectorAll("details textarea")],
    msg = box.querySelector("small"),
    fallback = box.querySelector("textarea[readonly]"),
    values = () => fields.map((t) => t.value),
    progress = () =>
      (box.querySelector("span").textContent = "已记 " + values().filter((v) => v.trim()).length + "/6");
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    fields.forEach((t, i) => (t.value = saved[i] || ""));
  } catch {
    msg.textContent = "无法读取本地笔记";
  }
  progress();
  fields.forEach(
    (t) =>
      (t.oninput = () => {
        progress();
        fallback.hidden = true;
        try {
          localStorage.setItem(key, JSON.stringify(values()));
          msg.textContent = "已保存到本机";
        } catch {
          msg.textContent = "保存失败，请导出笔记";
        }
      }),
  );
  box.querySelector("button").onclick = async () => {
    const content = [
      "六步看盘",
      c.year +
        "-" +
        baziPad2(c.month) +
        "-" +
        baziPad2(c.day) +
        " " +
        M27.time(c) +
        " " +
        (c.gender === "male" ? "男" : "女") +
        " " +
        (c.lng == null ? "未填经度" : c.lng + "°") +
        " " +
        (c.unknown ? "未作时刻校正" : c.useTrueSolar ? "真太阳时" : "钟表时"),
      c.baziStr + " · 命主 " + g,
      x.strengthName + " · " + roles,
      ...steps.map(([title], i) => i + 1 + " " + title + "\n" + fields[i].value),
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(content);
      fallback.hidden = true;
      msg.textContent = "已复制笔记";
    } catch {
      fallback.hidden = false;
      fallback.value = content;
      fallback.select();
      msg.textContent = "请手动复制下方笔记";
    }
  };
}
function detectPillarRelations(pillars) {
  var edges = [];
  var gans = pillars.map(function (p) {
    return p.gan;
  });
  var zhis = pillars.map(function (p) {
    return p.zhi;
  });
  var i, j;
  for (i = 0; i < pillars.length; i++)
    for (j = i + 1; j < pillars.length; j++) {
      var gk = msmPairKey(gans[i], gans[j]);
      var gk2 = gans[i] + gans[j],
        gk3 = gans[j] + gans[i];
      var heWx = XUANXU_GAN_HE[gk2] || XUANXU_GAN_HE[gk3];
      if (heWx && gans[i] !== gans[j]) {
        edges.push({ a: i, b: j, type: "天干五合", label: gans[i] + gans[j] + "合" + heWx, kind: "he" });
      } else if (msmInPairs(XUANXU_GAN_CHONG, gans[i], gans[j])) {
        edges.push({ a: i, b: j, type: "天干相冲", label: gans[i] + gans[j] + "冲", kind: "chong" });
      }
    }
  var inFullSanhe = {};
  XUANXU_SANHE.forEach(function (g) {
    var pos = g.zhi.map(function (z) {
      return zhis.indexOf(z);
    });
    if (
      pos.every(function (p) {
        return p >= 0;
      })
    ) {
      g.zhi.forEach(function (z) {
        inFullSanhe[z] = true;
      });
      for (var k = 0; k < 3; k++) {
        edges.push({
          a: 4 + pos[k],
          b: 4 + pos[(k + 1) % 3],
          type: "地支三合",
          label: g.zhi.join("") + "三合" + g.wx + "局",
          kind: "he",
        });
      }
    }
  });
  XUANXU_SANHUI.forEach(function (g) {
    var pos = g.zhi.map(function (z) {
      return zhis.indexOf(z);
    });
    if (
      pos.every(function (p) {
        return p >= 0;
      })
    ) {
      for (var k = 0; k < 3; k++) {
        edges.push({
          a: 4 + pos[k],
          b: 4 + pos[(k + 1) % 3],
          type: "地支三会",
          label: g.zhi.join("") + "三会" + g.name,
          kind: "hui",
        });
      }
    }
  });
  for (i = 0; i < pillars.length; i++)
    for (j = i + 1; j < pillars.length; j++) {
      var za = zhis[i],
        zb = zhis[j];
      if (za === zb) {
        if (XUANXU_ZI_XING.indexOf(za) >= 0) {
          edges.push({ a: 4 + i, b: 4 + j, type: "自刑", label: za + zb + "自刑", kind: "xing" });
        }
        continue;
      }
      var liuheWx = XUANXU_ZHI_LIUHE[za + zb] || XUANXU_ZHI_LIUHE[zb + za];
      if (liuheWx)
        edges.push({
          a: 4 + i,
          b: 4 + j,
          type: "地支六合",
          label: za + zb + "六合" + liuheWx,
          kind: "he",
        });
      if (msmInPairs(XUANXU_ZHI_CHONG, za, zb))
        edges.push({ a: 4 + i, b: 4 + j, type: "地支六冲", label: za + zb + "冲", kind: "chong" });
      if (msmInPairs(XUANXU_ZHI_HAI, za, zb))
        edges.push({ a: 4 + i, b: 4 + j, type: "地支相害", label: za + zb + "害", kind: "hai" });
      if (msmInPairs(XUANXU_ZHI_PO, za, zb))
        edges.push({ a: 4 + i, b: 4 + j, type: "地支相破", label: za + zb + "破", kind: "po" });
      XUANXU_SANHE.forEach(function (g) {
        if (
          g.zhi.indexOf(za) >= 0 &&
          g.zhi.indexOf(zb) >= 0 &&
          (za === g.wang || zb === g.wang) &&
          !inFullSanhe[za]
        ) {
          edges.push({
            a: 4 + i,
            b: 4 + j,
            type: "地支半合",
            label: za + zb + "半合" + g.wx,
            kind: "he",
          });
        }
      });
      var xing =
        XUANXU_XING_GROUPS.some(function (g) {
          return g.indexOf(za) >= 0 && g.indexOf(zb) >= 0;
        }) || msmInPairs(["子卯"], za, zb);
      if (xing)
        edges.push({ a: 4 + i, b: 4 + j, type: "地支相刑", label: za + zb + "刑", kind: "xing" });
    }
  return edges;
}
var XUANXU_REL_COLORS, vEnergy, vRadar;
function vPainter(chart) {
  const zr = chart.getZr(),
    g = echarts.graphic;
  if (chart.vLayer) zr.remove(chart.vLayer);
  const group = (chart.vLayer = new g.Group());
  zr.add(group);
  function add(type, shape, style) {
    group.add(new g[type]({ shape: shape, style: style }));
  }
  function label([x, y], text, fill, font = "bold 15px KaiTi,serif", backgroundColor) {
    add(
      "Text",
      {},
      {
        x: x,
        y: y,
        text: text,
        font: font,
        fill: fill,
        align: "center",
        verticalAlign: "middle",
        backgroundColor: backgroundColor,
        padding: 2,
      },
    );
  }
  return { add: add, label: label };
}
function vRadarDraw(e) {
  vEnergy = e;
  requestAnimationFrame(function () {
    const el = document.getElementById("v-radar");
    if (!el.clientWidth || !window.echarts) return;
    const n = document.body.dataset.theme === "ink",
      gold = n ? "#C9A45C" : "#C2A15C",
      blue = n ? "#91c1e3" : "#3E5C76",
      names = Array.from("木火土金水"),
      values = names.map((k) => e[k] / (Object.values(e).reduce((a, b) => a + b, 0) / 100)),
      max = Math.max(25, Math.ceil(Math.max(...values) / 5) * 5);
    if (!vRadar) vRadar = echarts.init(el, null, { renderer: "svg" });
    vRadar.resize();
    const { add: add, label: label } = vPainter(vRadar),
      cx = vRadar.getWidth() / 2,
      cy = 132,
      r = Math.min(96, cx - 28),
      point = (i, s) => [cx + s * Math.sin(i * Math.PI * 0.4), cy - s * Math.cos(i * Math.PI * 0.4)],
      line = { stroke: gold, opacity: 0.68, fill: null };
    for (let j = 1; j <= 5; j++)
      add("Polygon", { points: names.map((_, i) => point(i, (j * r) / 5)) }, line);
    names.forEach((k, i) => {
      add("Polyline", { points: [[cx, cy], point(i, r)] }, line);
      label(point(i, r + 19), k, n ? "#f7dfac" : "#2B2118", "bold 19px KaiTi,serif");
    });
    const points = values.map((v, i) => point(i, (r * v) / max));
    add("Polygon", { points: points }, { stroke: blue, lineWidth: 2, fill: blue, fillOpacity: 0.33 });
    points.forEach(([cx, cy]) => add("Circle", { cx: cx, cy: cy, r: 4 }, { fill: blue }));
  });
}
function vRelation(chart, nodes, edges, night) {
  chart.resize();
  const { add: add, label: label } = vPainter(chart),
    w = chart.getWidth(),
    paper = night ? "#10141F" : "#F5EFE3",
    pos = (i) => [(w * ((i % 4) + 0.5)) / (nodes.length / 2), i < 4 ? 78 : 180],
    seen = {};
  edges.forEach((e) => {
    let [x1, y1] = pos(e.a),
      [x2, y2] = pos(e.b),
      key = [e.a, e.b].sort().join(),
      count = seen[key] || 0;
    seen[key] = count + 1;
    let bend = (count % 2 ? -1 : 1) * (e.a < 4 ? -1 : 1) * (30 + Math.abs(e.a - e.b) * 8),
      stroke = XUANXU_REL_COLORS[e.kind],
      mid = (x1 + x2) / 2;
    add(
      "BezierCurve",
      { x1: x1, y1: y1, x2: x2, y2: y2, cpx1: mid, cpy1: y1 + 2 * bend },
      { stroke: stroke, lineWidth: 1.6, fill: null },
    );
    label([mid, y1 + bend], e.type.replace(/天干|地支/g, ""), stroke, "12px serif", paper);
  });
  nodes.forEach((node, i) => {
    i = Number(node.id[1]) + (node.id[0] === "z" ? 4 : 0);
    let [cx, cy] = pos(i);
    add("Circle", { cx: cx, cy: cy, r: 23 }, { fill: node.itemStyle.color });
    label([cx, cy], node.name.slice(-1), node.label.color, "bold 23px KaiTi,serif");
    label(
      [cx, cy + (i < 4 ? 33 : -33)],
      node.name.slice(0, 2),
      night ? "#d4cec3" : "#685540",
      "12px serif",
    );
  });
}
new MutationObserver(function () {
  if (vEnergy) {
    vRadarDraw(vEnergy);
    renderRelationGraph();
  }
}).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
new ResizeObserver(function () {
  if (vEnergy && document.getElementById("v-radar").clientWidth) {
    vRadarDraw(vEnergy);
    if (window.__msmRelChart) renderRelationGraph();
  }
}).observe(document.getElementById("v-radar"));
function renderRelationGraph() {
  var night = document.body.dataset.theme === "ink";
  XUANXU_REL_COLORS = night
    ? { he: "#89c6a1", hui: "#90b9e7", chong: "#f58e7c", xing: "#c8a4da", hai: "#efb179", po: "#b6bec8" }
    : {
        he: "#457357",
        hui: "#3e5c76",
        chong: "#b03a2e",
        xing: "#785184",
        hai: "#995222",
        po: "#68635e",
      };
  var box = document.getElementById("bazi-relations");
  if (!box || typeof BAZI_STATE === "undefined" || !BAZI_STATE) return;
  var pillars = [
    BAZI_STATE.yearPillar,
    BAZI_STATE.monthPillar,
    BAZI_STATE.dayPillar,
    BAZI_STATE.hourPillar,
  ].filter(Boolean);
  var edges = detectPillarRelations(pillars);
  var labels = ["年", "月", "日", "时"];
  var seen = {},
    listHtml = "";
  edges.forEach(function (e) {
    if (seen[e.label]) return;
    seen[e.label] = 1;
    listHtml +=
      '<span style="display:inline-block;margin:2px 4px;padding:2px 10px;border-radius:10px;' +
      "border:1px solid " +
      XUANXU_REL_COLORS[e.kind] +
      ";color:" +
      XUANXU_REL_COLORS[e.kind] +
      ';font-size:12px;">' +
      e.label +
      "</span>";
  });
  if (!edges.length)
    listHtml =
      '<span style="color:var(--text-muted);font-size:13px;">原局各柱之间无明显刑冲合会害</span>';
  box.innerHTML =
    '<div id="bazi-relations-chart" style="width:100%;height:260px;"></div>' +
    '<div style="text-align:center;line-height:2;">' +
    listHtml +
    "</div>" +
    '<p style="text-align:center;color:var(--text-muted);font-size:11px;margin-top:4px;">绿=合 · 蓝=会 · 红=冲 · 紫=刑 · 橙=害 · 灰=破；合化是否成立还需看月令与透干，此图只示关系存在。</p>';
  var chartEl = document.getElementById("bazi-relations-chart");
  if (typeof echarts === "undefined" || !chartEl) {
    chartEl.style.display = "none";
    return;
  }
  try {
    if (window.__msmRelChart) window.__msmRelChart.dispose();
    var chart = echarts.init(chartEl);
    window.__msmRelChart = chart;
    var nodes = [];
    pillars.forEach(function (p, idx) {
      nodes.push({
        id: "g" + idx,
        name: labels[idx] + "干 " + p.gan,
        x: idx * 100,
        y: 0,
        symbolSize: 44,
        itemStyle: { color: night ? "#C9A45C" : "#94502f" },
        label: { show: true, color: night ? "#10141F" : "#fff", fontSize: 13 },
      });
      nodes.push({
        id: "z" + idx,
        name: labels[idx] + "支 " + p.zhi,
        x: idx * 100,
        y: 110,
        symbolSize: 44,
        itemStyle: { color: night ? "#9dbad4" : "#3E5C76" },
        label: { show: true, color: night ? "#10141F" : "#fff", fontSize: 13 },
      });
    });
    vRelation(chart, nodes, edges, night);
  } catch (err) {
    chartEl.style.display = "none";
  }
}
var XUANXU_KANGXI_CHARS =
  "一丁七万丈三上下丌不与丐丑专且丕世丘丙业丛东丝丞丢两严丧丨个丫中丰串临丶丸丹主丽丿乃久乇么义之乌乍乎乏乐乔乖乘乙乜九乞也习书乩买乱乳乾了予争事二亍于亏云互亓五井亘亚些亟亡亢交亥亦产亨亩享京亭亮亲亳亵人亿什仁仂仃仄仅仆仇仉今介仍从仑仓仔仕他仗付仙仝仞仟仡代令以仪们仰仲仳仵件价任份仿企伉伊伍伎伏伐休众优会伛伞伟传伤伥伦伧伫伯估伲伴伶伸伺似伽佃但位低住佐佑体何佗佘余佚佛作佝佞佟佣佥佩佬佯佰佳佴佶佻佼佾使侃侄侈侉例侍侏侑侔侗供依侠侣侥侦侧侨侩侪侬侮侯侵便促俄俅俊俎俏俐俑俗俘俚俜保俞俟信俣俦俨俩俪俭修俯俱俳俸俺俾倌倍倏倒倔倘候倚倜借倡倥倦倨倩倪倬倭倮债倾偃假偈偌偎偏偕做停健偬偶偷偻偾偿傀傅傈傍傥傧储傩催傲傺傻像僖僚僦僧僬僭僮僵僻儆儇儋儒儡儿兀允元兄充兆先光克免兑兔兕兖党兜兢入全八公六兮兰共关兴兵其具典兹养兼兽冀冁内冈冉再冒冕冗写军农冠冢冤冥冬冯冰冱冲决况冶冷冻冼冽净凄准凇凉凋凌减凑凛凝几凡凤凫凭凯凰凳凶凸凹出击函凿刀刁刃分切刈刊刍刎刑划刖列刘则刚创初删判刨利别刭刮到刳制刷券刹刺刻刽刿剀剂剃削剌前剐剑剔剖剜剞剡剥剧剩剪副割剽劁劂劈劐劓力劝办功加务劢劣动助努劫劬劭励劲劳劾势勃勇勉勋勐勒勖勘募勤勰勺勾勿匀包匈匍匏匐匕化北匙匝匠匡匣匦匪匮匹区医匾匿十千卅升午卉半华协卑卒卓单卖南博卜卞卟占卡卢卣卤卦卧卫卮卯印危即却卵卷卸卺卿厂厄厅历厉压厌厍厕厘厚厝原厢厣厥厦厨厩厮厶去县参又叉及友双反发叔取受变叙叛叟叠口古句另叨叩只叫召叭叮可台叱史右叵叶号司叹叽吁吃各吆合吉吊同名后吏吐向吒吓吕吗君吝吞吟吠吡吣否吧吨吩含听吭吮启吱吲吴吵吸吹吻吼吾呀呃呆呈呋呐呒呓呕呖呗员呙呛呜呢呤呦周呱呲味呵呶呷呸呻呼命咀咂咄咆咋和咎咏咐咔咙咛咣咤咦咧咨咩咪咫咬咭咯咱咳咴咸咻咽咿哀品哂哄哆哇哈哉哌响哑哒哓哔哕哗哙哜哝哥哦哧哨哩哪哭哮哲哳哺哼哽哿唁唆唇唉唏唐唑唠唤唪唬售唯唰唱唳唷唼唾唿啁啃啄商啉啊啐啕啖啜啡啧啬啭啮啸啻啼啾喀喁喂喃善喇喈喉喊喋喏喑喔喘喙喜喝喟喧喷喽喾嗄嗅嗉嗌嗍嗑嗒嗓嗔嗖嗜嗝嗟嗡嗣嗤嗫嗳嗷嗽嗾嘀嘁嘈嘉嘌嘎嘏嘘嘟嘤嘬嘭嘱嘲嘴嘶嘹嘻嘿噌噍噎噔噜噢噤器噩噪噫噬噱噶嚅嚆嚎嚣嚯嚼囊囗囚四囝回囟因囡团囤囫园困囱围囵囹固国图囿圃圄圆圈圉圊圜土圣在圩圪圬圭圯地圳圹场圻圾址坂均坊坌坍坎坏坐坑块坚坛坜坝坞坟坠坡坤坦坨坩坪坫坭坯坳坶坷坻坼垂垄垆型垌垒垓垛垠垡垢垣垤垦垧垩垫垭垲垸埂埃埋城埏埒埘埙埚埝域埠埤埭埯埴埸培基埽堀堂堆堇堋堑堕堙堞堠堡堤堪堰堵塌塍塑塔塘塞塥塾墀墁境墅墉墒墓墙增墟墨墩墼壁壅壑壕壤士壬壮声壳壶壹处备复夏夔夕外夙多夜够夤夥大天太夫夭央夯失头夷夸夹夺奁奂奄奇奈奉奋奎奏契奔奕奖套奘奚奠奢奥女奴奸她好妁如妃妄妆妇妈妊妍妒妓妖妗妙妞妣妤妥妨妩妪妮妯妲妹妻妾姆姊始姐姑姒姓委姗姘姚姜姝姣姥姨姬姹姻姿威娃娄娅娆娇娈娉娌娑娓娘娜娟娠娣娥娩娱娲娴娶娼婀婆婉婊婕婚婢婧婪婴婵婶婷婺婿媒媚媛媪媲媳媵媸媾嫁嫂嫉嫌嫔嫖嫘嫜嫠嫡嫣嫦嫩嫫嫱嬉嬖嬗嬲嬷孀子孑孔孕字存孙孚孛孜孝孟孢季孤孥学孩孪孬孰孱孳孵孺孽宁它宄宅宇守安宋完宏宓宕宗官宙定宛宜宝实宠审客宣室宥宦宪宫宰害宴宵家宸容宽宾宿寂寄寅密寇富寐寒寓寝寞察寡寤寥寨寮寰寸对寺寻导寿封射将尉尊小少尔尖尘尜尝尢尤尥尧尬就尸尹尺尻尼尽尾尿局屁层居屈屉届屋屎屏屐屑展屙属屠屡屣履屦屯山屹屿岁岂岈岌岍岐岑岔岖岗岘岚岛岢岣岩岫岬岭岱岳岵岷岸岽岿峄峋峒峙峡峤峥峦峨峪峭峰峻崂崃崆崇崎崔崖崛崞崤崦崧崩崭崴崽崾嵇嵋嵌嵘嵛嵝嵩嵫嵬嵯嵴嶂嶙嶝嶷巍巛川州巡巢工左巧巨巩巫差己已巳巴巷巽巾币市布帅帆师希帏帐帑帔帕帖帘帙帚帛帜帝带帧席帮帱帷常帻帼帽幂幄幅幌幔幕幞幡幢干平年幸幺幻幼幽广庀庄庆庇床庋序庐庑库应底庖店庙庚府庞废庠庥度座庭庳庵庶康庸庹庾廉廊廑廒廓廖廛廨廪延廷建廿开弁异弃弄弈弊弋式弑弓引弗弘弛弟张弥弦弧弩弭弯弱弹强弼彀归当录彖彗彘彝形彤彦彩彪彬彭彰影彳彷役彻彼往征徂径待徇很徉徊律後徐徒徕得徘徙徜御徨循徭微徵德徼徽心必忆忉忌忍忏忐忑忒忖志忘忙忝忠忡忤忧忪快忭忮忱念忸忻忽忾忿怀态怂怃怄怅怆怊怍怎怏怒怔怕怖怙怛怜思怠怡急怦性怨怩怪怫怯怵总怼怿恁恂恃恋恍恐恒恕恙恚恝恢恣恤恧恨恩恪恫恬恭息恰恳恶恸恺恻恼恽恿悃悄悉悌悍悒悔悖悚悛悝悟悠患悦您悫悬悭悯悱悲悴悸悻悼情惆惊惋惑惕惘惚惜惝惟惠惧惨惩惫惬惭惮惯惰想惴惶惹惺愀愁愆愈愉愍愎意愕愚感愠愤愦愧愫愿慈慊慌慑慕慝慢慧慨慰慵慷憋憎憔憝憧憨憩憬憷憾懂懈懊懋懑懒懦懵懿戆戈戊戋戌戍戎戏成我戒戕或戗战戚戛戟戡戢戤截戬戮戳戴户戽戾房所扁扃扇扈扉手才扎扑扒打扔托扛扣扦执扩扪扫扬扭扮扯扰扳扶批扼找承技抄抉把抑抒抓投抖抗折抚抛抟抠抡抢护报抨披抬抱抵抹抻押抽抿拂拄担拆拇拈拉拊拌拍拎拐拒拓拔拖拗拘拙拚招拜拟拢拣拥拦拧拨择括拭拮拯拱拳拴拶拷拼拽拾拿持挂指挈按挎挑挖挚挛挝挞挟挠挡挢挣挤挥挨挪挫振挲挹挺挽捂捃捅捆捉捋捌捍捎捏捐捕捞损捡换捣捧捩捭据捱捶捷捺捻掀掂掇授掉掊掌掎掏掐排掖掘掠探掣接控推掩措掬掳掴掷掸掺掼掾揄揆揉揍揎描提插揖揞揠握揣揩揪揭揲援揶揽搀搂搅搋搌搏搐搓搔搛搜搞搠搡搦搪搬搭搴携摄摅摆摇摈摊摒摔摘摞摧摩摭摸摹摺撄撅撇撑撒撕撖撙撞撤撩撬播撮撰撷撸撺撼擀擂擅操擎擐擒擗擘擞擢擤擦攀攉攒攘攥攫攮支攴收攸改攻放政故效敉敌敏救敕敖敛敝敞敢散敦敫敬数敲敷文斋斌斐斑斓斗料斛斜斟斡斤斥斧斩斫断斯新方於施旁旃旄旅旆旋旌旎族旒旖旗无日旦旧旨早旬旭旮旰旱时旷旺昀昂昃昆昊昌明昏易昔昕昙昝星映春昧昨昭是昱昴昵昶昼显晁晃晋晌晏晒晓晔晕晖晗晚晟晡晤晦晨普景晰晴晶晷智晾暂暄暇暌暑暖暗暝暧暨暮暴暹暾曙曛曜曝曦曩曰曲曳更曷曹曼曾替最月有朊朋服朐朔朕朗望朝期朦木未末本札术朱朴朵机朽杀杂权杆杈杉杌李杏材村杓杖杜杞束杠条来杨杩杪杭杯杰杲杳杵杷杼松板极构枇枉枋析枕林枘枚果枝枞枢枣枥枨枪枫枭枯枰枳枵架枷枸柁柃柄柏柑柒染柔柘柙柚柜柝柞柠柢查柩柬柯柰柱柳柴柽柿栀栅标栈栉栊栋栌栎栏树栓栖栗栝校栩株栲栳样核根格栽栾桀桁桂桃桄桅框案桉桊桌桎桐桑桓桔桕桠桡桢档桤桥桦桧桨桩桫桴桶桷梁梃梅梆梏梓梗梢梦梧梨梭梯械梳梵检棂棉棋棍棒棕棘棚棠棣森棰棱棵棹棺棼椁椅椋植椎椐椒椟椠椤椭椰椴椹椽椿楂楔楗楚楝楞楠楣楦楫楮楱楷楸楹楼榄榆榇榈榍榔榕榘榛榜榧榨榫榭榱榴榷榻槁槊槌槎槐槛槟槠槭槲槽槿樊樗樘樟模樨横樯樱樵樽樾橄橇橐橘橙橛橡橥橹橼檀檄檎檐檑檗檠檩檫檬欠次欢欣欤欧欲欷欹欺款歃歆歇歉歌歙止正此步武歧歪歹死歼殁殂殃殄殆殇殉殊残殍殒殓殖殚殛殡殪殳殴段殷殿毁毂毅毋母每毒毓比毕毖毗毙毛毡毫毯毳毵毹毽氅氆氇氍氏氐民氓气氛氤氲水永氽汀汁求汇汉汊汐汔汕汗汛汜汝汞江池汤汨汩汪汰汲汴汶汹汽汾沁沂沃沅沆沈沉沌沏沐沓沔沙沛沟没沣沤沥沦沧沪沫沭沮沱沲河沸油治沼沽沾沿泄泅泉泊泌泐泓泔法泖泗泛泞泠泡波泣泥注泪泫泮泯泰泱泳泵泶泷泸泺泻泼泽泾洁洄洇洋洌洎洒洗洙洚洛洞津洧洪洫洮洱洲洳洵洹活洼洽派流浃浅浆浇浈浊测浍济浏浑浒浓浔浙浚浜浞浠浣浦浩浪浮浯浴海浸浼涂涅消涉涌涎涑涓涔涕涛涝涞涟涠涡涣涤润涨涩涪涫涮涯液涵涸涿淀淄淅淆淇淋淌淑淖淘淙淝淞淠淡淤淦淫淬淮深淳混淹添淼渊渌渍渎渐渑渔渖渗渚渝渠渡渣渤渥温渫渭港渲渴游渺湃湄湍湎湓湔湖湘湛湟湫湮湾湿溃溅溏源溘溜溟溢溥溧溪溯溱溲溴溶溷溺溻溽滁滂滇滋滏滑滓滔滕滗滚滞滠满滢滤滥滦滨滩滴滹漂漆漉漏漓演漕漠漤漩漪漫漭漯漱漳漶漾潆潇潋潍潘潜潞潢潦潭潮潲潴潸潺潼澄澈澉澌澍澎澜澡澧澳澶澹激濂濉濑濒濞濠濡濮濯瀑瀚瀛瀣瀵瀹灌灏灞火灭灯灰灵灶灸灼灾灿炀炅炉炊炎炒炔炕炖炙炜炫炬炭炮炯炱炳炷点炼炽烁烂烃烈烊烘烙烛烟烦烧烫烬热烯烷烹烽焉焊焕焘焙焚焦焯焰焱然煊煌煎煜煞煤煦照煨煺煽熄熊熏熙熟熠熨熬熹燃燎燔燕燠燥燧燮燹爆爝爨爪爬爰爱爵父爷爸爹爻爽爿片版牌牍牒牖牙牛牝牟牡牢牦牧物牮牯牲牵特牺牾牿犀犁犄犊犍犏犒犬犯犰犴状犷犹狁狂狃狄狈狍狎狐狒狗狙狞狠狡狨狩独狭狮狯狰狱狲狳狴狷狸狺狻狼猃猊猎猓猕猖猗猛猜猝猡猢猥猩猪猫猬献猱猴猷猸猾猿獍獐獒獗獠獬獭獯獾率玉王玎玑玖玛玟玢玩玫玮环现玲玳玷玺玻珀珂珈珉珊珍珏珑珙珞珠珥珧珩班珲球琅理琉琊琏琐琚琛琢琥琦琨琪琬琮琰琳琴琵琶琼瑁瑕瑗瑙瑚瑛瑜瑞瑟瑭瑰瑶瑷瑾璀璁璃璇璋璎璐璜璞璧璨璩璺瓒瓜瓞瓠瓢瓣瓤瓦瓮瓯瓴瓶瓷瓿甄甍甏甑甓甘甚甜生甥用甫甬甯田由甲申电男甸町画甾畀畅畈畋界畎畏畔留畚畛畜略畦番畲畴畸畹畿疃疆疋疏疑疔疖疗疙疚疝疟疠疡疣疤疥疫疮疯疰疱疲疳疴疵疸疹疼疽疾痂痃痄病症痈痉痊痍痒痔痕痘痛痞痢痣痤痦痨痪痫痰痱痴痹痼痿瘀瘁瘃瘅瘊瘌瘐瘕瘗瘘瘙瘛瘟瘠瘢瘤瘥瘦瘪瘫瘭瘰瘳瘴瘵瘸瘼瘾瘿癀癃癔癖癜癞癣癫癯癸登白百皂的皆皇皈皋皎皑皓皖皙皤皮皱皲皴皿盂盅盆盈益盍盎盏盐监盒盔盖盗盘盛盟盥目盯盱盲直相盹盼盾省眄眇眈眉看眙眚真眠眢眦眨眩眭眯眵眶眷眸眺眼着睁睃睇睐睑睚睛睡睢督睥睦睨睫睬睹睽睾睿瞀瞌瞍瞎瞑瞒瞟瞠瞥瞧瞩瞪瞬瞰瞳瞵瞻瞽瞿矍矗矛矜矢矣知矧矩矫矬短矮石矶矸矾矿砀码砂砉砌砍砑砒砖砗砚砝砟砣砥砦砧砩砬砭砰破砺砻砾础硅硇硌硎硐硕硖硗硝硪硫硬确硷硼碇碉碌碍碎碑碓碛碜碟碡碣碥碧碱碾磁磅磉磊磋磐磔磕磨磬磲磴磷磺礓礞礤礴示礼社祀祁祆祈祉祓祖祗祚祛祜祝神祟祠祢祥祧票祭祯祷祸祺禀禁禄禅禊福禚禧禳禹禺离禽禾秀私秃秆秉秋种科秒秕秘租秣秤秦秧秩秫秭积称秸移秽稀稂稃稆程稍税稔稗稚稞稠稣稳稷稹稻稼稽稿穆穑穗穰穴究穷穸穹空穿窀突窃窄窆窈窍窑窒窕窖窗窘窜窝窟窠窥窦窨窬窭窳窿立竖站竞竟章竣童竦竭端竹竺竽竿笃笄笆笈笊笋笏笑笔笕笙笛笞笠笤笥符笨笪笫第笮笱笳笺笼笾筅筇等筋筌筏筐筑筒答策筘筚筛筝筠筢筮筱筲筵筹签箅箍箐箔箕算箜箝管箢箦箧箨箩箪箫箬箭箱箴箸篁篆篇篌篑篓篙篚篝篡篥篦篪篮篱篷篼篾簇簋簌簏簟簦簧簪簸簿籁籍米籴类籼籽粉粒粕粗粘粜粝粞粟粢粤粥粪粮粱粲粳粹粼粽精糁糅糇糈糊糕糖糗糙糜糟糠糨糯糸系紊素索紧紫累絮絷綦綮縻繁繇纂纛纠纡红纣纤纥约级纨纩纪纫纬纭纯纰纱纲纳纵纶纷纸纹纺纽纾线绀绁绂练组绅细织终绉绊绋绌绍绎经绐绑绒结绕绗绘给绚绛络绝绞统绠绡绢绣绥继绨绩绫续绮绯绰绲绳维绵绶绷绸绺绻综绽绾绿缀缁缂缃缄缅缆缇缈缉缋缌缍缎缏缑缒缓缔缕编缗缘缙缚缛缜缝缟缠缡缢缣缤缥缦缧缨缩缪缫缬缭缮缯缰缱缲缳缴缵缶缸缺罂罄罅罐网罔罕罗罘罚罟罡罢罨罩罪置罱署罴罹罾羁羊羌美羔羚羝羞羟羡群羧羯羲羸羹羼羽羿翁翅翊翌翎翔翕翘翟翠翡翥翦翩翮翰翳翻翼耀老考耄者耆耋而耍耐耒耔耕耖耗耘耙耜耠耦耧耨耩耱耳耵耶耷耸耻耽耿聂聃聆聊聋职聍聒联聘聚聩聪聱聿肃肄肆肇肉肋肌肓肖肘肚肛肜肝肠股肢肤肥肩肪肫肭肮肯肱育肴肷肺肾肿胀胁胂胃胄胆背胍胎胖胗胙胚胛胜胝胞胡胤胥胧胪胫胭胯胰胱胲胳胴胶胸胺胼能脂脆脉脊脍脏脐脑脓脔脖脘脚脞脬脯脱脶脸脾腆腈腊腋腌腐腑腓腔腕腠腥腧腩腭腮腰腱腴腹腻腼腽腾腿膀膂膈膊膏膑膘膛膜膝膣膦膨膪膳膺膻臀臁臂臃臆臊臣臧自臬臭至致臻臼臾舀舁舂舅舆舌舍舐舒舔舛舜舞舟舡舣舨航舫般舭舰舳舴舵舶舷舸船舻艄艇艋艏艘艚艟艨艮良艰色艳艴艺艽艾艿节芄芈芊芋芍芎芏芑芒芗芘芙芜芝芟芡芤芥芦芨芩芪芫芬芭芮芯芰花芳芴芷芸芹芽芾苁苄苇苈苋苌苍苎苏苑苒苓苔苕苗苘苛苜苞苟苠苡苣苤若苦苫苯英苴苷苹苻茁茂范茄茅茆茇茈茉茌茎茏茑茔茕茗茚茛茜茧茨茫茬茭茯茱茳茴茵茶茸茹茺茼荀荃荆荇草荏荐荑荒荔荚荛荜荞荟荠荡荣荤荥荦荧荨荩荪荫荭药荷荸荻荼荽莅莆莉莎莒莓莘莛莜莞莠莨莩莪莫莱莲莳莴莶获莸莹莺莽菀菁菅菇菊菌菏菔菖菘菜菝菟菠菡菥菩菪菰菱菲菸菹菽萁萃萄萆萋萌萍萎萏萑萝萤营萦萧萨萱萸萼落葆葑著葙葚葛葜葡董葩葫葬葭葱葳葵葶葸葺蒂蒇蒉蒋蒌蒗蒙蒜蒡蒯蒲蒴蒸蒹蒺蒽蒿蓁蓄蓉蓊蓍蓐蓑蓓蓝蓟蓠蓣蓥蓦蓬蓰蓼蓿蔌蔑蔓蔗蔚蔟蔡蔫蔬蔷蔹蔺蔼蔽蕃蕈蕉蕊蕖蕙蕞蕤蕨蕲蕴蕹蕺蕻蕾薄薅薇薏薛薜薤薨薪薮薯薰薷薹藁藉藏藐藓藕藜藤藩藻藿蘅蘖蘧蘩蘸蘼虎虏虐虑虔虚虞虢虫虬虮虱虹虺虻虼虽虾虿蚀蚁蚂蚊蚋蚌蚍蚓蚕蚜蚝蚣蚤蚧蚨蚩蚪蚬蚯蚰蚱蚴蚵蚶蚺蛀蛄蛆蛇蛉蛊蛋蛎蛏蛐蛑蛔蛘蛙蛛蛞蛟蛤蛩蛭蛮蛰蛱蛲蛳蛴蛸蛹蛾蜀蜂蜃蜇蜈蜉蜊蜍蜒蜓蜕蜗蜘蜚蜜蜞蜡蜢蜣蜥蜩蜮蜱蜴蜷蜻蜾蜿蝇蝈蝉蝌蝎蝓蝗蝙蝠蝣蝤蝥蝮蝰蝴蝶蝼蝾螂螃螅螈螋融螓螗螟螫螬螭螯螳螵螺螽蟀蟆蟊蟋蟒蟓蟛蟠蟥蟪蟮蟹蟾蠃蠊蠓蠕蠖蠛蠡蠢蠲蠹蠼血衄衅行衍衔街衙衡衢衣补表衩衫衬衮衰衲衷衽衾衿袁袂袄袅袈袋袍袒袖袜袢袤被袭袱袷袼裁裂装裆裎裒裔裕裘裙裟裣裨裰裱裳裴裸裹裼裾褊褐褒褓褙褚褛褡褥褪褫褰褴褶襁襄襞襟襦襻西要覃覆见观规觅视觇览觉觊觋觌觎觏觐角觖觚觜觞解觥触觫觯觳言訇訾詈詹誉誊誓謇謦警譬计订讣认讥讦讧讨让讪讫训议讯记讲讳讴讵讶讷许讹论讼讽设访诀证诂诃评诅识诈诉诊诋诌词诎诏译诒诓诔试诖诗诘诙诚诛诜话诞诟诠诡询诣诤该详诧诨诩诫诬语诮误诰诱诲诳说诵诶请诸诹诺读诼诽课诿谀谁谂调谄谅谆谇谈谊谋谌谍谎谏谐谑谒谓谔谕谖谗谘谙谚谛谜谝谟谠谡谢谣谤谥谦谧谨谩谪谬谭谮谯谰谱谲谳谴谵谶谷豁豆豇豉豌豕豚象豢豪豫豳豸豹豺貂貅貉貊貌貔貘贝贞负贡财责贤败货质贩贪贫贬购贮贯贰贱贲贳贴贵贶贷贸费贺贻贼贽贾贿赀赁赂赃资赅赆赇赈赉赊赋赌赎赏赐赓赔赕赖赘赙赚赛赜赝赞赠赡赢赣赤赦赧赫赭走赳赴赵赶起趁趄超越趋趑趔趟趣趱足趵趸趺趼趾趿跃跄跆跋跌跎跏跑跖跗跚跛距跞跟跣跤跨跪跫跬路跳践跷跸跹跻跽踅踉踊踌踏踔踝踞踟踢踣踩踪踬踯踱踵踹踺踽蹀蹁蹂蹄蹇蹈蹉蹊蹋蹑蹒蹙蹩蹬蹭蹯蹰蹲蹴蹶蹼躁躅躇躏躐躔躜躞身躬躯躲軎车轧轨轩轫转轭轮软轰轲轳轴轵轶轸轹轺轻轼载轾轿辁辂较辄辅辆辇辈辉辊辋辍辎辏辐辑输辔辕辖辗辘辙辚辛辜辞辟辣辨辩辫辰辱边辽达迁迂迄迅过迈迎运近迓返迕还这进远违连迟迢迤迥迦迨迩迪迫迭迮述迳迷迸迹追退送适逃逄逅逆选逊逋逍透逐逑递途逖逗通逛逝逞速造逡逢逦逭逮逯逵逶逸逻逼逾遁遂遄遇遍遏遐遑遒道遗遘遛遢遣遥遨遭遮遴遵遽避邀邂邃邈邋邑邓邕邗邙邛邝邡邢那邦邪邬邮邯邰邱邳邴邵邶邸邹邺邻邾郁郄郅郇郊郏郐郑郓郗郛郜郝郡郢郦郧部郫郭郯郴郸都郾鄂鄄鄙鄞鄢鄣鄯鄱鄹酃酆酉酊酋酌配酎酏酐酒酗酝酡酢酣酤酥酩酪酬酮酱酲酴酵酶酷酸酹酽酾酿醅醇醉醋醍醐醑醒醛醢醪醭醮醯醴醵醺采釉释里重野量金釜鉴銎銮鋈錾鍪鎏鏊鏖鐾鑫钆针钉钊钋钌钎钏钐钒钓钗钜钝钞钟钠钡钢钣钤钥钦钧钨钩钫钭钮钯钰钱钲钳钴钶钸钹钺钻钾钿铀铁铂铃铄铅铆铈铉铊铋铌铍铎铑铒铗铙铛铜铝铠铡铢铣铤铧铨铩铪铫铬铭铮铰铲铳铴银铷铸铹铺链铿销锁锄锅锇锈锉锊锋锌锐锑锒锓锔锕锖锗错锚锛锞锟锡锢锣锤锥锦锩锬锭键锯锱锲锴锵锶锷锸锹锺锻锼锾镀镂镆镇镉镊镌镏镐镑镒镔镖镗镘镙镛镜镝镞镟镡镣镤镦镧镪镫镬镭镯镰镳镶长门闩闪闫闭问闯闰闱闲闳间闵闶闷闸闹闺闻闼闽闾阀阁阂阃阄阅阆阈阉阊阋阌阍阎阏阐阑阒阔阕阖阗阙阚阜队阡阢阪阮阱防阳阴阵阶阻阼阽阿陀陂附际陆陇陈陉陋陌降限陔陕陛陟陡院除陧陨险陪陬陲陴陵陶陷隅隆隈隋隍随隐隔隗隘隙障隧隰隳隶隹隼隽难雀雁雄雅集雇雉雌雍雎雏雒雕雠雨雩雪雯雳零雷雹雾需霁霄霆震霈霉霍霎霏霓霖霜霞霪霭霰露霸霹霾青靓靖静靛非靠靡面靥革靳靴靶靼鞅鞋鞍鞑鞔鞘鞠鞣鞫鞭鞯鞲鞴韦韧韩韪韫韬韭音韵韶页顶顷顸项顺须顼顽顾顿颀颁颂颃预颅领颇颈颉颊颌颍颏颐频颔颖颗题颚颛额颞颟颠颡颢颤颦颧风飑飒飓飕飘飙飞食飧飨餍餐餮饔饕饥饧饨饩饪饫饬饭饯饰饱饲饴饵饶饷饺饼饽饿馁馄馅馆馈馊馋馏馐馑馒馔首馗馘香馥馨马驭驮驯驰驱驳驴驵驶驷驸驹驺驻驼驽驾驿骀骁骂骄骅骆骇骈骊骋验骏骐骑骒骓骖骗骘骚骛骜骝骞骟骠骡骢骣骤骥骧骨骰骱骶骷骸骺骼髀髁髂髅髋髌髑髓高髟髡髦髫髭髯髹髻鬃鬈鬓鬟鬣鬯鬲鬻鬼魁魂魃魄魅魇魈魉魍魏魑魔鱼鲁鲂鲈鲋鲍鲎鲐鲑鲒鲔鲕鲚鲛鲜鲟鲠鲡鲢鲣鲤鲥鲦鲧鲨鲩鲫鲭鲮鲰鲱鲲鲳鲵鲷鲸鲻鲽鳃鳄鳅鳆鳇鳌鳍鳎鳏鳐鳓鳔鳖鳗鳜鳝鳞鳟鳢鸟鸠鸡鸢鸣鸥鸦鸨鸩鸪鸫鸬鸭鸯鸱鸲鸳鸵鸶鸷鸸鸹鸺鸽鸾鸿鹁鹂鹃鹄鹅鹆鹇鹈鹉鹊鹌鹎鹏鹑鹕鹗鹘鹚鹜鹞鹣鹤鹦鹧鹨鹩鹪鹫鹬鹭鹰鹳鹾鹿麂麇麈麋麒麓麝麟麦麴麸麻麽麾黄黉黍黎黏黑黔默黛黜黝黟黠黢黥黧黩黪黯黹黻黼黾鼋鼍鼎鼐鼓鼗鼙鼠鼢鼬鼯鼷鼹鼻鼽鼾齐齑齿龀龃龄龅龆龇龈龉龊龋龌龙龚龛龟龠";
var XUANXU_KANGXI_STROKES =
  "122f333334e4hb55555di8c668kc1a34i7h1345j1233ed4a555fc8a12233ba6cd8b2488233hc4444687834666b7a8899gah2f44444de44444b8a5555555555555fa66666f66666666666bhddcbddaac77777777777777777n7777777777dd8888888888888888888888899ebbefgf999999999999999999999gmalfaaaaaaaaaaaaaaaaaaaaaaaaaaddbbbbbbbbbbdbbdehccccmgilddddeeeeeeeefffffgh834456666777889kbe262444n6jf7888cfajgm48569b4f9d9daa5c6688977a88ccaaaaaddfgc3edgcbe6555h8r2234445a66e66f9ac7777779888888888ffcg9999bfaaaaaafbbbcdeefgg2jg55bf6b77777h9c8d999gcbbbddf3444569bb245b5667bae4bibb2344455e8888cf9ch4555g7b88f5566797888bf4pgfhe9c99aacjcdfce25gb2344i4c888n99am35555555555555555fd5ff66666666666666h7d777777777g77m77b777777777777777fmejaa9dd88888888888888888888888ajh9699999999999fk999999999998mbgfegfghgaaaaaaaaaaaaaaaaaaaaafcbbbbbbbbbb8bbbbbbbbbbbedllfccccccccccccccccccccccgekddddddddddddddddlgeeeeeeeeeeefkffoffffffffffiggggggggghhhlhlm35566666e77d77cb88be9aadbbbg3d66666666ic777c77777j77dbgjodff888888888888888jj99i9999999g8bebdaaaaaaaddcebbbbbbbbbbbbbbbefccccccccdddddddeeeeeeeehffffggghhk347hcccbcfan35668bee34444555g6d7ee98888g99999faaaccd3566666667bd777777777777fe88888888888888899j9999999999bbffmaaaaaaaaaaaacfbbbbbbbbbbbhficcccccddddddddddheeeeeeeeegfgghhk334566a777788888g9mabcddhke55666677788888888kejf99999gaaaaaaaafebbbbbbcccceeeeeeefg3e6cge9abbc34e6e9e346c7c94455e7777f88b8999aaablceefh436hda777777ebaca88888h8h888bkg999afbmaaaaafbbbbbbbbbbbbecccccchceddddceffhl3367b3555f7a33349c3f5596a7cb8888j888f9bcahhbbeecgccdeeiff35683459f5df7777jfah888f88jf999aabbbbbbcddeeeefgg7794c5cc79f36c345567bh8889mafbcdidg9bci779bbbcef377f8888a9999999aabbbbbbccddffgh45h677l77777778888f888888888e8kefgfce9999999999g999999999999hihaaanaaaaaaaaaaaaaaaaaaahcfedddbbbbbbbbbbbbbbbbbekfgccccccccncccccccccmfjgdfgfdddddddddddddddddeggeeeeeemffffffffgggggggg9hhhhhikikms458666h77788egbbcdddeefii4888899abc44bg6667777bjccd888j88888888888888888g9ffcelc999999999999h9999999999999999999ikdhlighaaaaaaaaaaaaaacaaaaaafnhhbghgcidbbbbbbbbbbbbbbbbbbbbgehdeccchccccgcccccccccccccccccccccchfjgffddddddddddddddddddddplfoeeeeeeeeeeeeeeeemmjjeinfffffffffflggggggggggggggjjmhhhhhhhhhhjiiijknlnoq446777889aafbbbbhcccccddfef4hbccl4abbde458b9icd489aaaaabbbbdeec45i6666677aj888888888888g999999999999bnaaaaanggddbbbbbbbccccccccfddddddehgffggiiijkl46679abccc467879aabbcci45555b6g6g6bim77777777777777b8de888c88888i8de8888888888ffckcedb999999999999999999i99i999999999h8b9fcjkckjlgacaaaaaaafaaaanaaaaaaaaacaaaaaaacgdhegghffbbbbbbbbbbbbebbbbbbbhsccccccccccccccccfccccccjfngddddddddddddddddddddfpdkjeeeeeeeeeeeeeeeeeeeiikfffffffffgghlggggggggggkjjhhhjhhhhii46m8ifbbcccdddeeg456788946l89999faacbehcgdig4f9addhf4478d4b99i4hbccfddggjm4558a8ae456666df77777777777d8888888a888888888888h888e8mfkcef9999999999999999999999999i999999c9999999hkkjjghbgaaaaaaaaaaaaaaaaaaaaaaeaaabcfgdhdhijdfhgbbbbbbbbbbbbbbbdbbbdbbbbbigcfgddegfgcccccccchcccccccccccccccccccccccccccfjfhfjfdddddddedddddddddddddddddddqigjeeeeeeeeeeeeeeeeeeeeeeeeeeegffmfjjirinffffffffffifffffffffkkliggggggggkggggggggglhhhhhhhhkkiiiiijkkkllmpp4eg6o7777hd8k88888g8d99999999hdgjlbaaaahddggifbbbbbbdicccccccddddddddddeeeedffffggggghhhhijmt489di4d8a4b448cjdf446677f88999bakbbcbcjdde46678jd8888bg99999iaaaahbehceebbbbbbbhcjclcccccndddggfkddddeefffgghkimb547h8f9999eicaaajaaaaeaa9lbbbbbbbecccccgfddddddddddddddkeeeeeeeeefffiggggjgmhhhiiijo5abgjm5igabbdeghhi59b5c577c5555d777c88e99999aaaaabbc7jddfhj5ce7kh888fie9999feaaaabaaaaaaaaaakncbbbbbccccccchehddjddddddheeeefgffffffffjogggggggmmhhiiilmok9c5678999abfccdh5fec58999aaadoebbgcfcdg578889999999999aaaaaaaabbbbbbbbfdccdiddddddddddeeeeeffffggghhqhhhhhiiiko595789ahccd5h8kkef999999gccaaaaaaaaaaaklkibbbbbechccccfoddddjdddggeeeeecfffffffffgghhhhijkm5i888999aaaaaaaaaajbbbbejeddddheefhm99jd5777c89e999aaaaaaaaagebbicccccccdddddgjffffffgihm57f888999maaaifbbcccieddgkeegfh5fajbbcccee6899gaaaacaacdbbbbbbbbbbbbbbemocccccccfcccchgeddddddkjeeeeeeeeeehfmpiifffffffffihgggggggkphhhhhhhiiiijjmk6mj89abbbbplccccchidddeeeehfiffggghhhhik67aaaebbcheehhhkp8999n99a9l99faaaaeaheaaaaaafbcbfbbbibgbbbbjdbdccicjcccccccdddidkdheleeeejeeeheeeeeeeeeffffrfffifefffgffhfffgggghglhggkhhhnhhhliiimkjjjp69akhhoe99kafbbgeeeeffkhip689abbbdcddfhjjl69aabbbccieeefffgghiik66aaac69969aaaaabcfhggm6899haaaibbbmikchdeihh6ddde6889999999faahaaaa7aaaaagaefecbbbjbbbbbbbbcbbbbbkmdccccccchccccccccjnkfjpddfddddfjeeelefeeeeeffffofffffiggkggggggkhhhhhiiiijjjjjjjj6e6aa69g68aabdh68ace6ce69jaaaaakbbbbbbbmddefghik67h6obl888f969999999jaaiaaaaamaaaaaaaaaaaaaaaaahafmdegbmbbbbbbibbbbbbbbbbbbbbbmbbbfbbbbbbbdnhddccccjccccccccccccccccecccjcccdihijkiefeeeikghfldddddgdddddddhddddddehgfjiifleeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeepghgijfffffffffffffffffhffffffiihhggggggggggggggggggggkjpjilhhhhhhhhhhhhhjnmmiiiiiiiiiimmjjjjjjjjjjjjjlkkkkekkknllllmmmnnnpp8c9facdfi8i89999hfjfjgaaaaaoakaaaaaadbbbbbbbbbbbbnbljcccccccccccphdigkddddddddddddddfeeeeleeeeeeeeeeejhifjfffffffffffhkggggggggghhhhhhhhhhhhiiiiiiijjjjkkklllnoq6ap69ecdgo6d999mbaaaaaaaajdbbbbblbbbmcccccdjdddddddjeeeeeeeeeffffffhgggggkhhhjjkp69ci7pbbccmkhemghi7bcciddkejh79ccdlhehikk999ejaaaoaaakaahgicbbbbfbgbbbjccccjcccchccckcdddddddedddedddddfdddgdeeeeeeeeeeeefgfgmffffgfffffffffggghgghgggggogggghgirhhhhghhiiiijjjokjrlko7h7abf7bcdegh7aacdddehi799aabfbbfbbbchcbcfccccccccccdiddcddlddleefefgmfffffgihhhhmjjkko7bceg799eeacccchddffq7akbbbblhcccccciccccmdddddddddfjinleeeglffffffffimmggggggggghhhhhpiijjjjmjjjjkkkrmmqo7aida789aaibfblcnccccmcedddjdddeeffffffffggggmhhhijj7cddeglk7amjgjaaagkbgbbbbkefhgeiccccclccccceddddddiddddjheeeeeheeeeeeeeeeeqffffffqggggggggggggjhhhhhiiijjkkkkklm7jaaaambbbbbhfcccccccchkjddedddekjgeeeeeeqhfffffjggggiiiijjlop799aaaaaabhcccccddddieeeeeeerqoffffgggghhijjjkkl7ckd9bc8amerfjhijjlo9aaaaabbbbbbdcckcfgccpccidccccdgdddddddrdddlddnddddddddleefklefiheefkeieeeegejekeemkfjjfifhfkfffffffffgghgggggggrgggggghgghhjhhhhhhihhjjiiqliiiimjjjjjjjjjkkkkpkkmlllnp889abbbichccccccdfeelefeeefrffgggiggggkhhhhiiik8hbbcccchgfhdddddddjgogfeeeeeffffffhilggggggghhhhhlmiiiijlmnh8adjbcccccddddiegn8bbcodddjemffffnggggghhjokkllm8fdgg8fj9n9dddeeffmgghiiiqjj9chijj99je9bbccccddlddddddpeegfgffffggghiiiirkjjlmor9eehjkl99cmngimmlidjddddheeeeflfffggghhhljqjkkkl9bh9ikacdddleqfffffkffffnfmgmmgggthnhiiiiljkkjlkkklllmorraeeffgggiijlponnaadefffggiionpaamaeefffohiiillbffrggoghhhhphhniummilmiiikjjjjjjjjjjkkrkkknllllmmnmnnnnobdieemfffgjrggggggnmhhhhuhiuiiiiniijjjjjkkllklllsmmnnnnnntlbdgghjjlnbjfbefcpcfhcgghhhiijkkrnlcgjdhpdfdeldhiknmeghenfhkkkkklmmoogmmgh";
var XUANXU_KANGXI_WX =
  "4302300212413002013131000310544330354303531321330203110421142012331343030412211334012112402221331220400330120311033040332030013341213241102211441222042004300300211230041334330431304420233412333131314000313304231413130110342020113013402322000031331021224212133321300111003330141132210313103201232320304000031011013103030441243031300013110321301112211304101032302202131342322203242323024130313221222012120401200302400002000300000003200303010000001003000300000000002000003121122330311031320242423401123121202220220231112121421002031222203323221201343214012221312110433341003204113101501104014022000202031113313132313004242031131321332204201321331220223223301041000011412323544324114134020213120221232023421331043022031101320444201342022430222113133033113022111024030322204003103231301403302013010311443031123343022210231100401310051340304400310121240402031030431413311104521012123351012043332415433113421411014404444444434444444444044144444444444444444443044444444444444444444444444444444444444444414444444444043434014444444144424144444020010402231010342413332442034113324132243121330140433132002302202313122223211303203230310040241012410404434214232433103211341012421221140034022342013110102233334032022042021140002202221102233001201331340404223010341300010042200240104120014212221020243132030330203400033311443113043033221231131452123103502134440144441044443444444314424444404444414204440414444444444414144444404444445000013111304132231202020243324333020330020400122323212201232324415012110341432320234000032401431131413023431112413123051422333222323031211333234231021234324324331322323503302001233253100243100330032233044012003221122304400000430422330341203102000343253312342113232413310114030344110311220111420301122201130013233200421002003430322010100224111421101001023221441201302210212412332410404410012020031011111333233202102200022303111312032202222130103240033132231302222323204322030213222331323410232131410231510110212003010041330333233101243032133410133210012301232331400330330000131241333310101313301501000230444401113443031032000101003323123033232033020225432320200331203130213001215203001102133352411231223213412010311010202223333001101313002402323200103412331300133101441033021303300302030321403033343334232331202103313330110342312203333333410130200114322133320121121111111122111113111111101331111111111111111111111111110111110111111111112201111111101313111110111111111111111111111110311111114111111111111111111111113111111111311111111111111111111111111111111111111111101111111111111111111111111111111111111111111111111111111131111111111111111110214440511001114300221320120333000024303124043432112220322222202300010231032212442432232222222222222222222222222222222222322222222222222222222222222222222222222222222222322222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222242222222222222222222222222232222222222222222222222322222222222222222222222222222222222222222222222222222222222122222222222222222232343333333333333333332333333233333333333332333323433333333303333030333332220333333343333033004443242330222203411224322211043141031012112132144123221221102100010101042334030125204200324032413142241343323220143112521240233332211203331303322213334301032111403112212413240013134300333432240100132222444320201205103004240341033334023231142320334200131342013131103334211020221103031310020111443233233043203432144003131113002123002323030024113423303113220312111311122010243424243442113202223423132302232140024300423112410003314100323110011021012223210101333113021043011034044443204444444444440444444444444444444443144444444444440442444404444441143444440300101320101230002032030212130023224130200412031222022333133014013253003341004101111012221101104340231134101031113201133131130001311111111111011111111111311111111111111111111111111111111121111111131111111111111111111111111111111111121123303132003300342232020300001431310201132000010300100231314230141311041052133320222001223000000220031320112210110111010213330123104202031033333110233212053223333224120021331122234030230010121121141142323201021313302301412133010101032041401434414020122242033133130033310221121331233430333033333011201041010133111041010132212434114412033204332132002100241033141412131042300241013332310223332313442220330031031021233025121223203320040332440003123331434010005030020042222213032010303200002431042114101211111111111111111111111311111111111111111111111121111111111111111111121111111111411111112111121111111112111111111111121121311111111111111111111111112111111111111111121111112111111111111111121111111111112110111113111111111111111221111111111111111111111111111111111111111111111111111111112111111111111111111111221111112233312323115122102001223224042101203014045200110313331223401120423130104102034530433302223200312110131101101224122443303204041325034323303202022120103320124013123022014414224001033011454413230322202110303304021032323133312222235303013313210204121112003110301113130130032113334301012232011133022131124143123020233122000033001004130101300044111043100241411414210030003302144003030031203111304100034132223003201212333003231000113104530224232000222222321001223232210101253113242403223330011103023300123332100103331003130133111104133300323210340523312420213101110433312031234333213320030330113203030130202132030320303301201135001403133213303333100411323233221333300024133330002322240233042312441424233443034113332100522333033311002033130333103000232334243203301214213113303403301212023431220120322442312202304302032111342210113422131335112443020320310204120430210230010012103101221032501232103123403343020000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000040000000000000320052023421121203423200221143140022113312023012304411244310034324333303210102034304020023304320104114230023301101211130410303222233222022222222222222102222000052121411123344321101212240244314400312200431312121332111221422113101020013212221032200250343133001020522431212213201100301230012202130312300021033311302123223310111302304431023050031013121121131200121233001012230111122221133132232322134143110213313531221030210131330112142313522210303421424423133433143033101322311110340422221104312433311131403110311032522224103341230441103002022243331320244012120333132331131331314";
var XUANXU_WX_BY_IDX = ["金", "木", "水", "火", "土"];
function kangxiCharInfo(ch) {
  var idx = XUANXU_KANGXI_CHARS.indexOf(ch);
  if (idx < 0) return null;
  var wxIdx = parseInt(XUANXU_KANGXI_WX[idx], 10);
  return {
    strokes: parseInt(XUANXU_KANGXI_STROKES[idx], 36),
    wx: wxIdx < 5 ? XUANXU_WX_BY_IDX[wxIdx] : null,
  };
}
function getNameCharInfo(ch) {
  var common = _msmOrigGetNameCharInfo(ch);
  if (common) return common;
  var kx = kangxiCharInfo(ch);
  if (kx) {
    return {
      ch: ch,
      strokes: kx.strokes,
      wx: kx.wx || inferNameCharWx(ch),
      meaning: "康熙笔画 " + kx.strokes + " 画",
      source: "康熙字典字表",
      estimated: false,
      confidence: 0.95,
    };
  }
  return null;
}
function checkNameText(name) {
  var chars = Array.from(name);
  var missing = chars.filter(function (ch) {
    return !/^\p{Script=Han}$/u.test(ch) || !getNameCharInfo(ch);
  });
  if (missing.length) {
    var list = Array.from(new Set(missing))
      .map(function (ch) {
        return /\s/u.test(ch) ? "空格" : ch;
      })
      .join("、");
    return { error: "字库未收录或不支持“" + list + "”，请核对姓名，未计算姓名评分。" };
  }
  if (chars.length < 2 || chars.length > 10) return { error: "请输入完整姓名（2 至 10 个汉字）。" };
  return { chars: chars };
}
var XUANXU_COMPOUND_SURNAMES =
  "欧阳 司马 诸葛 上官 夏侯 东方 皇甫 尉迟 公羊 澹台 公冶 宗政 濮阳 淳于 单于 太叔 申屠 公孙 仲孙 轩辕 令狐 钟离 宇文 长孙 慕容 鲜于 闾丘 司徒 司空 亓官 司寇 仉督 子车 颛孙 端木 巫马 公西 漆雕 乐正 壤驷 公良 拓拔 夹谷 宰父 谷梁 晋楚 闫法 汝鄢 涂钦 段干 百里 东郭 南门 呼延 归海 羊舌 微生 岳帅 缑亢 况后 有琴 梁丘 左丘 东门 西门 商牟 佘佴 伯赏 南宫 墨哈 谯笪 年爱 阳佟 第五 言福 司空 司寇".split(
    " ",
  );
function splitSurname(chars) {
  if (chars.length >= 3 && XUANXU_COMPOUND_SURNAMES.indexOf(chars[0] + chars[1]) >= 0) return 2;
  return 1;
}
function calcNameFiveGrid(chars) {
  var infos = chars.map(getNameCharInfo);
  var strokes = infos.map(function (x) {
    return x.strokes;
  });
  var surnameLen = splitSurname(chars);
  var surname = strokes.slice(0, surnameLen);
  var given = strokes.slice(surnameLen);
  var total = strokes.reduce(function (s, v) {
    return s + v;
  }, 0);
  var tian = surnameLen === 2 ? surname[0] + surname[1] : surname[0] + 1;
  var ren = surname[surnameLen - 1] + (given[0] || 1);
  var di =
    given.length <= 1
      ? (given[0] || 1) + 1
      : given.reduce(function (s, v) {
          return s + v;
        }, 0);
  var wai = tian + di - ren;
  var zong = total;
  var grids = [
    { name: "天格", num: tian },
    { name: "人格", num: ren },
    { name: "地格", num: di },
    { name: "外格", num: wai },
    { name: "总格", num: zong },
  ].map(function (g) {
    var mean = typeof nameNumMeaning === "function" ? nameNumMeaning(g.num) : { level: "mid", text: "" };
    return { name: g.name, num: g.num, wx: nameNumberWx(g.num), level: mean.level, text: mean.text };
  });
  var sancai = [nameNumberWx(tian), nameNumberWx(ren), nameNumberWx(di)];
  return {
    infos: infos,
    surnameLen: surnameLen,
    tian: tian,
    ren: ren,
    di: di,
    wai: wai,
    zong: zong,
    grids: grids,
    sancai: sancai,
  };
}
function sancaiRelation(a, b) {
  if (a === b) return { text: a + b + "比和", score: 8 };
  if (wxSheng(a) === b) return { text: a + "生" + b, score: 16 };
  if (wxSheng(b) === a) return { text: b + "生" + a + "（逆生）", score: 4 };
  if (wxKe(a) === b) return { text: a + "克" + b, score: -12 };
  if (wxKe(b) === a) return { text: b + "克" + a + "（逆克）", score: -6 };
  return { text: a + b + "无直接生克", score: 0 };
}
function scoreName() {
  var name = document.getElementById("name-input").value.trim();
  var parsed = checkNameText(name);
  var feedback = document.getElementById("name-feedback");
  feedback.textContent = parsed.error || "";
  if (parsed.error) {
    document.getElementById("name-result").classList.remove("show");
    document.getElementById("name-score-circle").textContent = "";
    document.getElementById("name-detail").replaceChildren();
    return;
  }
  var chineseChars = parsed.chars;
  var year = parseInt(document.getElementById("name-year").value) || 0;
  var grid = calcNameFiveGrid(chineseChars);
  var wxNameCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  grid.infos.forEach(function (info) {
    if (wxNameCount[info.wx] != null) wxNameCount[info.wx]++;
  });
  var core = grid.grids.slice(1);
  var goodNums = core.filter(function (g) {
    return g.level === "good";
  }).length;
  var watchNums = core.filter(function (g) {
    return g.level === "watch";
  }).length;
  var rel1 = sancaiRelation(grid.sancai[0], grid.sancai[1]);
  var rel2 = sancaiRelation(grid.sancai[1], grid.sancai[2]);
  var sancaiScore = Math.max(0, Math.min(24, 8 + rel1.score / 2 + rel2.score / 2));
  var wxKeys = Object.keys(wxNameCount).filter(function (k) {
    return wxNameCount[k] > 0;
  });
  var wxBalance = wxKeys.length === 1 ? 3 : wxKeys.length === 2 ? 8 : wxKeys.length === 3 ? 13 : 10;
  var xiShen = "",
    yongShen = "",
    suggestion = "",
    baziBonus = 0;
  if (year >= 1900 && year <= 2100) {
    var yp = getYearPillar(year);
    var dayWx = TG_WX[yp.gan];
    xiShen = wxShengWo(dayWx);
    yongShen = wxKe(dayWx) || wxSheng(xiShen);
    baziBonus = Math.min(18, (wxNameCount[xiShen] || 0) * 5 + (wxNameCount[yongShen] || 0) * 3);
    suggestion = "按出生年干粗估喜" + xiShen + "用" + yongShen + "（精确喜用请用八字模块全盘）。";
  }
  var totalScore = Math.round(
    Math.max(20, Math.min(95, 38 + goodNums * 6 - watchNums * 7 + sancaiScore + wxBalance + baziBonus)),
  );
  var grade, gradeColor, gradeDesc;
  if (totalScore >= 88) {
    grade = "大吉";
    gradeColor = "#c9a44b";
    gradeDesc = "五格三才搭配极佳。";
  } else if (totalScore >= 75) {
    grade = "吉";
    gradeColor = "#4a8a5a";
    gradeDesc = "五格三才搭配良好。";
  } else if (totalScore >= 62) {
    grade = "中吉";
    gradeColor = "#6a9ac8";
    gradeDesc = "搭配尚可，可进一步优化。";
  } else if (totalScore >= 48) {
    grade = "小吉";
    gradeColor = "#a08050";
    gradeDesc = "基本协调。";
  } else if (totalScore >= 35) {
    grade = "平";
    gradeColor = "#b44a3a";
    gradeDesc = "协调度一般。";
  } else {
    grade = "欠佳";
    gradeColor = "#c03030";
    gradeDesc = "搭配不佳，建议结合八字调整。";
  }
  document.getElementById("name-score-circle").innerHTML = totalScore;
  document.getElementById("name-score-circle").style.color = gradeColor;
  var levelText = { good: "吉", mid: "平", watch: "慎" };
  var levelColor = { good: "#4a8a5a", mid: "#a08050", watch: "#b44a3a" };
  var detailHtml =
    '<div style="text-align:center;margin:8px 0;">' +
    '<span class="tag tag-red" style="font-size:16px;padding:4px 16px;">' +
    grade +
    "</span>" +
    '<p style="margin-top:8px;color:' +
    gradeColor +
    ';">' +
    gradeDesc +
    "</p></div>" +
    '<div class="ink-stroke"></div>' +
    '<h4 style="text-align:center;letter-spacing:2px;color:var(--accent-navy);">三才五格（康熙笔画）</h4>' +
    '<p style="text-align:center;color:var(--text-muted);font-size:12px;">' +
    grid.infos
      .map(function (info, i) {
        return (
          info.ch +
          " " +
          info.strokes +
          "画·" +
          info.wx +
          (info.estimated ? "（估算）" : "") +
          (i === grid.surnameLen - 1 && chineseChars.length > grid.surnameLen ? " ｜" : "")
        );
      })
      .join("　") +
    "</p>" +
    '<div class="result-grid">' +
    grid.grids
      .map(function (g) {
        return (
          '<div class="result-item"><div class="label">' +
          g.name +
          "</div>" +
          '<div class="value">' +
          g.num +
          "画 · " +
          g.wx +
          "</div>" +
          '<div style="font-size:12px;color:' +
          levelColor[g.level] +
          ';">' +
          levelText[g.level] +
          " · " +
          g.text +
          "</div></div>"
        );
      })
      .join("") +
    '<div class="result-item"><div class="label">三才配置</div>' +
    '<div class="value">' +
    grid.sancai.join("") +
    "</div>" +
    '<div style="font-size:12px;color:var(--text-secondary);">' +
    rel1.text +
    "，" +
    rel2.text +
    "</div></div>" +
    "</div>" +
    '<p style="margin-top:10px;text-align:center;color:var(--text-secondary);font-size:13px;line-height:1.9;">' +
    "天格主祖上与先天，人格主一生运势核心，地格主前运与根基，外格主社交助力，总格主后运总成。<br>" +
    "三才" +
    grid.sancai.join("") +
    "：" +
    rel1.text +
    "、" +
    rel2.text +
    (rel1.score + rel2.score >= 16
      ? "，生扶有情，根基稳固。"
      : rel1.score + rel2.score <= -12
        ? "，克战明显，宜以喜用五行之字调和。"
        : "，生克参半，平稳中求进。") +
    "</p>";
  if (suggestion) {
    detailHtml +=
      '<p style="margin-top:8px;text-align:center;color:var(--text-secondary);font-size:13px;">' +
      suggestion +
      "姓名含 " +
      (wxNameCount[xiShen] || 0) +
      " 个喜神字、" +
      (wxNameCount[yongShen] || 0) +
      " 个用神字。</p>";
  }
  document.getElementById("name-detail").innerHTML = detailHtml;
  if (typeof saveHistory === "function") {
    saveHistory("name", {
      name: name,
      year: year,
      summary: name + " · " + totalScore + "分 · " + grade,
    });
  }
  showResult("name-result");
  showToast("姓名评分：" + totalScore + "分 (" + grade + ")");
}
function msmInitEnhance() {
  msmInitCityPickers();
  var footer = document.querySelector ? document.querySelector(".footer") : null;
  if (footer && !document.getElementById("msm-version")) {
    var v = document.createElement("span");
    v.id = "msm-version";
    v.className = "disclaimer";
    v.textContent = "观澜阁 " + XUANXU_VERSION + " · 历法 lunar-javascript · 紫微 iztro · 图表 ECharts";
    footer.appendChild(v);
  }
  if (typeof _doCalcBazi === "function" && !_doCalcBazi.__msmWrapped) {
    var orig = _doCalcBazi;
    var wrapped = function () {
      orig();
      try {
        renderRelationGraph();
      } catch (e) {}
    };
    wrapped.__msmWrapped = true;
    _doCalcBazi = wrapped;
  }
}
if (typeof document !== "undefined" && document.addEventListener) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", msmInitEnhance);
  else msmInitEnhance();
}
