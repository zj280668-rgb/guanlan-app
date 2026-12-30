(function () {
  "use strict";
  if (typeof Solar === "undefined" || typeof Lunar === "undefined") return;
  function gzObj(s) {
    return { gan: s.charAt(0), zhi: s.charAt(1) };
  }
  function eightCharOf(y, mo, d, h, mi) {
    var ec = Solar.fromYmdHms(y, mo, d, h, mi, 0).getLunar().getEightChar();
    ec.setSect(1);
    return ec;
  }
  window.solarToLunar = function (year, month, day) {
    var l = Solar.fromYmd(year, month, day).getLunar();
    var m = l.getMonth();
    return { lunarYear: l.getYear(), lunarMonth: Math.abs(m), lunarDay: l.getDay(), isLeap: m < 0 };
  };
  var JQ_ALIAS = { 冬至: "DONG_ZHI" };
  window.jieqiBeijing = function (year, n) {
    var name = JIEQI_NAMES[n];
    var table = Lunar.fromYmd(year, 6, 1).getJieQiTable();
    var s = [table[name], table[JQ_ALIAS[name]]].find(function (term) {
      return term && term.getYear() === Number(year);
    });
    if (!s) throw new Error("节气数据缺失: " + year + " " + name);
    return new Date(
      s.getYear(),
      s.getMonth() - 1,
      s.getDay(),
      s.getHour(),
      s.getMinute(),
      s.getSecond(),
    );
  };
  window.getDayPillar = function (year, month, day) {
    var diff = Math.round((Date.UTC(year, month - 1, day) - Date.UTC(1900, 0, 1)) / 864e5);
    return { gan: TIAN_GAN[((diff % 10) + 10) % 10], zhi: DI_ZHI[(((10 + diff) % 12) + 12) % 12] };
  };
  window.getYearPillarExact = function (year, month, day, hour, minute) {
    return gzObj(eightCharOf(year, month, day, hour == null ? 12 : hour, minute || 0).getYear());
  };
  window.getMonthPillarExact = function (year, month, day, hour, minute) {
    return gzObj(eightCharOf(year, month, day, hour == null ? 12 : hour, minute || 0).getMonth());
  };
  window.equationOfTime = function (year, month, day, hour, minute) {
    var d = Date.UTC(year, month - 1, day);
    var start = Date.UTC(year, 0, 1);
    var dayOfYear = Math.floor((d - start) / 864e5);
    var daysInYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
    var frac = ((hour == null ? 12 : hour) + (minute || 0) / 60) / 24;
    var gamma = ((2 * Math.PI) / daysInYear) * (dayOfYear + frac - 0.5);
    return (
      229.18 *
      (75e-6 +
        0.001868 * Math.cos(gamma) -
        0.032077 * Math.sin(gamma) -
        0.014615 * Math.cos(2 * gamma) -
        0.040849 * Math.sin(2 * gamma))
    );
  };
  function buildChartCore(input) {
    var y = input.year,
      mo = input.month,
      d = input.day;
    var clock = input.clock == null ? 12 : input.clock;
    var minute = input.minute || 0;
    var ecStd = eightCharOf(y, mo, d, clock, minute);
    var yearP = gzObj(ecStd.getYear());
    var monthP = gzObj(ecStd.getMonth());
    var dayP,
      hourP,
      solarClock = clock,
      solarMinute = minute,
      dayShift = 0;
    if (input.useTrueSolar && input.longitude != null && !isNaN(input.longitude)) {
      var offset = (input.longitude - 120) * 4 + window.equationOfTime(y, mo, d, clock, minute);
      var total = Math.round(clock * 60 + minute + offset);
      while (total < 0) {
        total += 1440;
        dayShift -= 1;
      }
      while (total >= 1440) {
        total -= 1440;
        dayShift += 1;
      }
      solarClock = Math.floor(total / 60);
      solarMinute = total % 60;
      var sd = new Date(Date.UTC(y, mo - 1, d + dayShift));
      var ecSolar = eightCharOf(
        sd.getUTCFullYear(),
        sd.getUTCMonth() + 1,
        sd.getUTCDate(),
        solarClock,
        solarMinute,
      );
      dayP = gzObj(ecSolar.getDay());
      hourP = gzObj(ecSolar.getTime());
    } else {
      dayP = gzObj(ecStd.getDay());
      hourP = gzObj(ecStd.getTime());
    }
    var pillars = [yearP, monthP, dayP, hourP];
    var energy = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
    pillars.forEach(function (p) {
      energy[TG_WX[p.gan]] += 100;
      var cg = DZ_CG[p.zhi] || [];
      var wts = cg.length === 1 ? [100] : cg.length === 2 ? [70, 30] : [60, 30, 10];
      cg.forEach(function (g, i) {
        energy[TG_WX[g]] += wts[i] || 0;
      });
    });
    var xy =
      typeof computeXiYong2 === "function" ? computeXiYong2(energy, dayP, monthP.zhi, pillars) : null;
    var yun = null;
    if (input.gender) {
      var yy = ecStd.getYun(input.gender === "male" ? 1 : 0, 2);
      yun = {
        forward: yy.isForward(),
        startYears: yy.getStartYear(),
        startMonths: yy.getStartMonth(),
        startDays: yy.getStartDay(),
        startHours: yy.getStartHour(),
        startSolar: yy.getStartSolar().toYmdHms(),
        daYun: yy
          .getDaYun()
          .filter(function (x) {
            return x.getGanZhi();
          })
          .map(function (x) {
            return { ganZhi: x.getGanZhi(), startYear: x.getStartYear(), endYear: x.getEndYear() };
          }),
      };
    }
    return {
      yearPillar: yearP,
      monthPillar: monthP,
      dayPillar: dayP,
      hourPillar: hourP,
      pillars: pillars,
      energy: energy,
      xy: xy,
      yun: yun,
      lunar: window.solarToLunar(y, mo, d),
      solarClock: solarClock,
      solarMinute: solarMinute,
      dayShift: dayShift,
    };
  }
  window.buildChartCore = buildChartCore;
  window.calculateDaYun = function (
    yearPillar,
    monthPillar,
    gender,
    birthYear,
    birthMonth,
    birthDay,
    context,
  ) {
    context = context || {};
    var clock = context.clock == null ? 12 : context.clock;
    var minute = context.minute || 0;
    var ec = eightCharOf(birthYear, birthMonth, birthDay, clock, minute);
    var yun = ec.getYun(gender === "male" ? 1 : 0, 2);
    var forward = yun.isForward();
    var startAge = yun.getStartYear();
    var startSolar = yun.getStartSolar();
    var count = Math.max(
      8,
      Math.floor(((context.throughYear || birthYear) - startSolar.getYear()) / 10) + 1,
    );
    var periods = yun
      .getDaYun(count + 1)
      .slice(1)
      .map(function (item, i) {
        var gz = item.getGanZhi();
        return {
          gan: gz.charAt(0),
          zhi: gz.charAt(1),
          startAge: startAge + i * 10,
          endAge: startAge + i * 10 + 9,
          startYear: item.getStartYear(),
          endYear: item.getEndYear(),
        };
      });
    var dayuns = periods.slice(0, 8);
    if (
      context.basePillars &&
      context.dayPillar &&
      context.xy &&
      typeof analyzeBaziDynamic === "function"
    ) {
      dayuns.forEach(function (dy) {
        dy.dynamic = analyzeBaziDynamic(
          context.basePillars,
          context.dayPillar,
          monthPillar.zhi,
          dy,
          null,
          context.xy,
        );
      });
    }
    return {
      forward: forward,
      startAge: startAge,
      startMonths: yun.getStartMonth(),
      startDays: yun.getStartDay(),
      startHours: yun.getStartHour(),
      startSolarText:
        startSolar.getYear() +
        "-" +
        String(startSolar.getMonth()).padStart(2, "0") +
        "-" +
        String(startSolar.getDay()).padStart(2, "0"),
      dayuns: dayuns,
      forYear: function (year) {
        return (
          periods.find(function (d) {
            return d.startYear <= year && year <= d.endYear;
          }) || null
        );
      },
    };
  };
  window.calcStartAge = function (year, month, day, forward, clock, minute, gender) {
    var ec = eightCharOf(year, month, day, clock == null ? 12 : clock, minute || 0);
    var yun = ec.getYun(gender === "female" ? 0 : 1, 2);
    return {
      years: yun.getStartYear(),
      months: yun.getStartMonth(),
      days: yun.getStartDay(),
      hours: yun.getStartHour(),
    };
  };
  window.computeUserChart = function () {
    var p = loadProfile();
    if (!p) return null;
    if (p.unknown) {
      var u = computePersonChart({
        ...p,
        clock: -1,
        minute: 0,
        minuteKnown: false,
        useTrueSolar: false,
      });
      return {
        p: p,
        dayP: u.dayPillar,
        yearP: u.yearPillar,
        monthP: u.monthPillar,
        hourP: null,
        xy: u.xiyong,
        lunar: solarToLunar(p.year, p.month, p.day),
      };
    }
    var core = buildChartCore({
      year: p.year,
      month: p.month,
      day: p.day,
      clock: p.clock != null ? p.clock : 12,
      minute: p.minute != null ? p.minute : 0,
      gender: p.gender,
      useTrueSolar: !!p.useTrueSolar,
      longitude: p.lng,
    });
    return {
      p: p,
      dayP: core.dayPillar,
      yearP: core.yearPillar,
      monthP: core.monthPillar,
      hourP: core.hourPillar,
      xy: core.xy,
      lunar: core.lunar,
    };
  };
  window.ziweiNayinElement = function (gan, zhi) {
    var ny = typeof LunarUtil !== "undefined" && LunarUtil.NAYIN ? LunarUtil.NAYIN[gan + zhi] : null;
    return ny ? ny.charAt(ny.length - 1) : "土";
  };
  window.ziweiBuildChart = function (lunar, hourIdx, gender, solarYmd) {
    var dateStr;
    if (solarYmd) {
      dateStr = solarYmd;
    } else {
      var m = lunar.isLeap ? -lunar.lunarMonth : lunar.lunarMonth;
      var s = Lunar.fromYmd(lunar.lunarYear, m, lunar.lunarDay).getSolar();
      dateStr = s.getYear() + "-" + s.getMonth() + "-" + s.getDay();
    }
    var a = iztro.astro.bySolar(dateStr, hourIdx, gender === "female" ? "女" : "男", true, "zh-CN");
    var stars = {},
      auxStars = {},
      palaceStems = {};
    for (var i = 0; i < 12; i++) {
      stars[i] = [];
      auxStars[i] = [];
    }
    var mingIdx = DI_ZHI.indexOf(a.earthlyBranchOfSoulPalace);
    var shenIdx = DI_ZHI.indexOf(a.earthlyBranchOfBodyPalace);
    var four = {},
      ziweiIdx = -1,
      tianfuIdx = -1,
      mingGan = "";
    a.palaces.forEach(function (pal) {
      var idx = DI_ZHI.indexOf(pal.earthlyBranch);
      palaceStems[idx] = pal.heavenlyStem;
      if (pal.name === "命宫") mingGan = pal.heavenlyStem;
      pal.majorStars.forEach(function (st) {
        stars[idx].push(st.name);
        if (st.name === "紫微") ziweiIdx = idx;
        if (st.name === "天府") tianfuIdx = idx;
        if (st.mutagen) four[st.mutagen] = st.name;
      });
      pal.minorStars.concat(pal.adjectiveStars).forEach(function (st) {
        if (auxStars[idx].indexOf(st.name) < 0) auxStars[idx].push(st.name);
        if (st.mutagen && !four[st.mutagen]) four[st.mutagen] = st.name;
      });
    });
    var juText = a.fiveElementsClass;
    var juEl = juText.charAt(0);
    var juNum = { 水: 2, 木: 3, 金: 4, 土: 5, 火: 6 }[juEl] || 5;
    var lunarYearPillar = getYearPillar(lunar.lunarYear);
    var currentYear = new Date().getFullYear();
    var currentYearPillar = getYearPillar(currentYear);
    var yinYang = TG_YY[lunarYearPillar.gan];
    var forward = (gender === "male" && yinYang === "阳") || (gender === "female" && yinYang === "阴");
    var age = currentYear - lunar.lunarYear + 1;
    var daXian = a.palaces
      .map(function (pal) {
        var idx = DI_ZHI.indexOf(pal.earthlyBranch);
        return {
          index: idx,
          palace: ZIWEI_PALACE_NAMES[(mingIdx - idx + 12) % 12],
          startAge: pal.decadal.range[0],
          endAge: pal.decadal.range[1],
        };
      })
      .sort(function (x, y2) {
        return x.startAge - y2.startAge;
      });
    var dxIndex = 0;
    daXian.forEach(function (d2, i2) {
      if (age >= d2.startAge && age <= d2.endAge) dxIndex = i2;
    });
    if (age > daXian[daXian.length - 1].endAge) dxIndex = daXian.length - 1;
    return {
      lunar: lunar,
      yearPillar: lunarYearPillar,
      mingIdx: mingIdx,
      shenIdx: shenIdx,
      mingGan: mingGan,
      juElement: juEl,
      juNum: juNum,
      wuxingJu: juText,
      ziweiIdx: ziweiIdx,
      tianfuIdx: tianfuIdx,
      stars: stars,
      age: age,
      currentYear: currentYear,
      currentYearPillar: currentYearPillar,
      annualIdx: DI_ZHI.indexOf(currentYearPillar.zhi),
      gender: gender,
      forward: forward,
      daXian: daXian,
      dxIndex: dxIndex,
      four: four,
      auxStars: auxStars,
      palaceStems: palaceStems,
      raw24: a.palaces,
      palaceStars: function (idx) {
        return stars[idx] || [];
      },
    };
  };
})();
