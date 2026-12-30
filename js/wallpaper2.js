/* Guofeng Wallpaper assembled from approved mockup (wallpaper A): artwork
   cropped from the mockup into assets/wallpaper2/, layout follows the
   mockup, five-tab dock and AI banner are the existing site ones. Real
   logic: 立即生成 composites the chosen artwork + style filter + title /
   poem / date / seal overlay on a local canvas at the chosen size
   (phone 1080x1920, desktop 1920x1080, square 1080x1080), previews the
   generated PNG and 下载保存 downloads that exact file; each generation
   varies the crop. If the artwork cannot be exported (tainted canvas),
   it falls back to a fully procedural mountain composition at the same
   size. Favourites and the daily reminder toggle persist in
   localStorage. The explore page 国风壁纸 card opens this panel. */
(() => {
  if (document.getElementById("panel-wallpaper")) return;
  const A = "assets/wallpaper2/";
  const FAV_KEY = "xuanxu_wp2_favs";
  const REMIND_KEY = "xuanxu_wp2_remind";

  const STYLES = [
    ["ink", "水墨山水", "hero.webp", "水墨云山 · 晨光", "", "山水之间 · 栖心所见"],
    ["blank", "新中式留白", "gal-3.webp", "一枝松 · 留白", "brightness(1.05)", "留白处 · 见天地"],
    ["sunrise", "云海日出", "gal-2.webp", "金山湖光 · 日出", "saturate(1.12)", "云海翻金 · 日出东方"],
    ["crane", "松鹤延年", "gal-4.webp", "双鹤凌云", "", "松鹤延年 · 云程万里"],
    ["zen", "极简禅意", "gal-5.webp", "静湖归舟 · 禅意", "saturate(.55) brightness(1.06)", "静湖归舟 · 心安即归"],
    ["seasons", "四季山色", "gal-6.webp", "雪山月色", "", "雪山月色 · 四季安然"],
  ];
  const GALLERY = [
    ["gal-1.webp", "云山暮色", "ink"],
    ["gal-2.webp", "金山湖光", "sunrise"],
    ["gal-3.webp", "一枝松", "blank"],
    ["gal-4.webp", "双鹤凌云", "crane"],
    ["gal-5.webp", "静湖归舟", "zen"],
    ["gal-6.webp", "雪山月色", "seasons"],
  ];
  const SIZES = {
    phone: ["9:16", "竖屏 · 1080 × 1920", 1080, 1920],
    desktop: ["16:9", "横屏 · 1920 × 1080", 1920, 1080],
    square: ["1:1", "方图 · 1080 × 1080", 1080, 1080],
  };
  /* procedural fallback palettes per style: [skyTop, skyBottom, sun, ridges] */
  const PALETTES = {
    ink: ["#e8e2d0", "#f6efdd", "#d9b878", ["#9db3a4", "#6d8a76", "#40584a", "#26392f"]],
    blank: ["#f4efe2", "#fbf7ec", "#e3cf9f", ["#c3cfc0", "#93a892", "#5f7a64", "#3c5544"]],
    sunrise: ["#f3d9ae", "#f9ecd2", "#e08a3c", ["#c9a06a", "#a67c4e", "#6e5233", "#45331f"]],
    crane: ["#e6e8d8", "#f7f2df", "#d9b878", ["#a8b89a", "#7d9470", "#4e6a4c", "#2f4630"]],
    zen: ["#e9e6da", "#f8f4e8", "#cfc4a4", ["#b6bcb0", "#8b968a", "#5d6a5e", "#39463c"]],
    seasons: ["#dfe4e2", "#f2efe2", "#e8e0c4", ["#aebbb4", "#7e9188", "#4f665c", "#2e4038"]],
  };
  const ICONS = {
    ink: '<path d="M3 19 10 6l4.5 7L17 9l4 10Z"/><path d="M8.6 9.4 10 6l1.6 2.6-1.6 1-1.4-1.2Z"/>',
    blank: '<path d="M4 20h16M14 20c1-4 3-6 6-7M14 15c2 .4 4-.4 5-2M14 17.5c-1.6.2-3-.6-3.6-2"/>',
    sunrise: '<circle cx="12" cy="10" r="3.4"/><path d="M12 3.5v2M5 10H3M21 10h-2M6.2 5.2 7.6 6.6M17.8 5.2l-1.4 1.4M3 17.5c3-1.6 6-1.6 9 0s6 1.6 9 0M3 20.5c3-1.6 6-1.6 9 0s6 1.6 9 0"/>',
    crane: '<path d="M3 15c4-1 7-3.4 8.6-7L20 5l-3.4 4.6c.8 3.4-.8 6.8-4 8.4l-1.4 3M11.6 8C9.8 6.4 7 5.8 4.4 6.6M8 18.5c2.6.8 5.4.6 7.8-.6"/>',
    zen: '<path d="M5 5v14M5 12h9M14 5v7M8.5 16.5h7M12 16.5V20"/>',
    seasons: '<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  };
  const svg = (body, cls) =>
    '<svg' + (cls ? ' class="' + cls + '"' : "") + ' viewBox="0 0 24 24" aria-hidden="true">' + body + "</svg>";
  const heart = svg('<path d="M12 20.5C5 15.5 3 11.8 3 8.6 3 5.9 5 4 7.4 4c1.8 0 3.5 1 4.6 2.6C13.1 5 14.8 4 16.6 4 19 4 21 5.9 21 8.6c0 3.2-2 6.9-9 11.9Z"/>');

  /* ---- build panel ---- */
  const panel = document.createElement("section");
  panel.className = "tab-panel";
  panel.id = "panel-wallpaper";
  panel.setAttribute("aria-label", "国风壁纸（本地生成下载）");

  panel.innerHTML =
    '<header class="wp2-head">'
    + '<button type="button" class="wp2-back" aria-label="返回观澜">‹</button>'
    + '<img class="wp2-avatar" src="' + A + 'avatar.webp" alt="" width="102" height="102">'
    + '<div class="wp2-title"><h2>壁纸工坊<span class="wp2-sample wp2-real">本地生成</span></h2>'
    + "<small>WALLPAPER STUDIO</small><p>山水之间 · 栖心所见</p></div>"
    + '<button type="button" class="wp2-ai-pill" id="wp2-ai-pill">✦ AI 创作</button>'
    + '<button type="button" class="wp2-bell" id="wp2-bell" aria-label="每日一境提醒（本机开关）" aria-pressed="false">'
    + svg('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.6 3H4.4Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>')
    + "</button></header>"

    + '<section class="wp2-card"><div class="wp2-stage" id="wp2-stage" data-size="phone">'
    + '<img id="wp2-hero" src="' + A + 'hero.webp" alt="水墨云山 · 晨光" width="980" height="550">'
    + '<span class="wp2-badge"><span id="wp2-badge-text">预览</span> · <span id="wp2-ratio">9:16</span>'
    + svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>') + "</span>"
    + '<button type="button" class="wp2-full" id="wp2-full" aria-label="全屏预览当前壁纸">'
    + svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>') + "</button></div>"
    + '<div class="wp2-current"><h3>当前壁纸</h3><div class="wp2-meta">'
    + '<b id="wp2-name">水墨云山 · 晨光</b><small id="wp2-size-meta">' + SIZES.phone[1] + "</small></div>"
    + '<button type="button" class="wp2-act" id="wp2-fav" aria-pressed="false" aria-label="收藏当前壁纸">'
    + heart + "收藏</button>"
    + '<button type="button" class="wp2-act" id="wp2-share" aria-label="分享当前壁纸">'
    + svg('<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.3 10.8 6.9-4M8.3 13.2l6.9 4"/>')
    + "分享</button></div></section>"

    + '<div class="wp2-sec"><h3>选择风格<small>STYLE</small></h3>'
    + '<button type="button" data-goto="wp2-chips">全部 ›</button></div>'
    + '<div class="wp2-chips" id="wp2-chips" role="group" aria-label="壁纸风格">'
    + STYLES.map(([key, label], i) =>
      '<button type="button" class="wp2-chip" data-style="' + key + '" aria-pressed="'
      + (i === 0) + '">' + svg(ICONS[key]) + label + "</button>").join("")
    + "</div>"

    + '<div class="wp2-sec"><h3>壁纸尺寸<small>SIZE</small></h3>'
    + '<button type="button" data-goto="wp2-sizes">自定义 ›</button></div>'
    + '<div class="wp2-sizes" id="wp2-sizes" role="group" aria-label="壁纸尺寸">'
    + '<button type="button" class="wp2-size" data-size="phone" aria-pressed="true">'
    + svg('<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10.5 18.8h3"/>')
    + "<span><b>手机壁纸</b><small>9:16 · 1080×1920</small></span></button>"
    + '<button type="button" class="wp2-size" data-size="desktop" aria-pressed="false">'
    + svg('<rect x="2.5" y="5" width="19" height="13" rx="2"/><path d="M9 21h6M12 18v3"/>')
    + "<span><b>电脑桌面</b><small>16:9 · 1920×1080</small></span></button>"
    + '<button type="button" class="wp2-size" data-size="square" aria-pressed="false">'
    + svg('<rect x="4" y="4" width="16" height="16" rx="2.5"/>')
    + "<span><b>头像方图</b><small>1:1 · 1080×1080</small></span></button></div>"

    + '<div class="wp2-actions">'
    + '<button type="button" class="wp2-action wp2-gen" id="wp2-gen">'
    + svg('<path d="m5 4 14 14M19 4 5 18M5 4l-1-1M19 4l1-1M17.5 2.5v3M16 4h3M6.5 15.5v3M5 17h3"/>')
    + '<span><b id="wp2-gen-main">立即生成</b><small id="wp2-gen-sub">本地合成成图</small></span>'
    + '<span class="wp2-tag wp2-tag-real">PNG</span></button>'
    + '<button type="button" class="wp2-action wp2-dl" id="wp2-dl">'
    + svg('<path d="M12 3v11M7 10l5 5 5-5M4 19h16"/>')
    + "<span><b>下载保存</b><small>高清原图</small></span>"
    + '<span class="wp2-tag wp2-tag-real">PNG</span></button></div>'

    + '<button type="button" class="wp2-ai" id="wp2-ai">'
    + '<img src="assets/explore2/aibanner.webp" alt="AI 深度解读" width="947" height="180"></button>'

    + '<div class="wp2-sec"><h3>灵感图库<small>GALLERY</small></h3>'
    + '<button type="button" data-goto="wp2-gallery">查看全部 ›</button></div>'
    + '<div class="wp2-gallery" id="wp2-gallery">'
    + GALLERY.map(([img, name, style]) =>
      '<article class="wp2-item" role="button" tabindex="0" aria-pressed="false" '
      + 'data-img="' + img + '" data-name="' + name + '" data-style="' + style + '" '
      + 'aria-label="预览' + name + '"><div class="wp2-thumb">'
      + '<img src="' + A + img + '" alt="' + name + '" loading="lazy" width="323" height="160">'
      + '<button type="button" class="wp2-fav" data-fav="' + img
      + '" aria-pressed="false" aria-label="收藏' + name + '">'
      + heart + "</button></div><b>" + name + "</b><small>9:16</small></article>").join("")
    + "</div>"

    + '<img class="wp2-footer" src="' + A + 'footer.webp" alt="山水有清音 · 心静自成境 — 每日一境" width="1088" height="106">'
    + '<p class="wp2-note">* 本地 Canvas 合成生成：选风格与尺寸后点「立即生成」，'
    + "再「下载保存」PNG 原图（手机 1080×1920）；图片在本机生成，不上传。"
    + "再次生成会换一版构图</p>"
    + '<dialog class="wp2-dialog" id="wp2-dialog"><figure>'
    + '<img id="wp2-dialog-img" alt="当前壁纸全屏预览">'
    + '<figcaption><span id="wp2-dialog-name"></span>'
    + '<button type="button" id="wp2-dialog-close">关闭</button></figcaption></figure></dialog>'
    + '<output class="wp2-toast" id="wp2-toast" aria-live="polite"></output>';

  const more = document.getElementById("panel-more");
  if (more) more.before(panel);
  else document.querySelector(".main-container")?.append(panel);

  /* ---- state ---- */
  const $ = (id) => panel.querySelector("#" + id);
  const stage = $("wp2-stage"), hero = $("wp2-hero");
  let current = { img: "hero.webp", name: "水墨云山 · 晨光", style: "ink", filter: "" };
  let sizeKey = "phone";
  let generated = null; /* {key, blob, url, w, h} */
  let seed = 0;
  let toastTimer;
  function toast(msg) {
    const el = $("wp2-toast");
    el.textContent = msg;
    el.classList.add("wp2-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("wp2-show"), 2600);
  }
  const genKey = () => [current.img, current.style, sizeKey].join("|");
  function clearGenerated() {
    if (generated) {
      if (hero.src === generated.url) hero.src = A + current.img;
      URL.revokeObjectURL(generated.url);
    }
    generated = null;
    stage.classList.remove("wp2-generated");
    $("wp2-badge-text").textContent = "预览";
    $("wp2-size-meta").textContent = SIZES[sizeKey][1];
    $("wp2-gen-main").textContent = "立即生成";
    $("wp2-gen-sub").textContent = "本地合成成图";
  }
  function show(img, name, filter) {
    stage.classList.add("wp2-fading");
    setTimeout(() => {
      hero.src = A + img;
      hero.alt = name;
      hero.style.filter = filter || "";
      $("wp2-name").textContent = name;
      stage.classList.remove("wp2-fading");
    }, 160);
  }
  function markStyle(key) {
    panel.querySelectorAll(".wp2-chip").forEach((el) =>
      el.setAttribute("aria-pressed", String(el.dataset.style === key)));
  }
  function markItem(img) {
    panel.querySelectorAll(".wp2-item").forEach((el) =>
      el.setAttribute("aria-pressed", String(el.dataset.img === img)));
  }
  function setCurrent(img, name, styleKey) {
    const style = STYLES.find(([k]) => k === styleKey) || STYLES[0];
    current = { img, name, style: style[0], filter: style[4] };
    clearGenerated();
    markStyle(style[0]);
    markItem(img);
    show(img, name, style[4]);
    syncFavBtn();
  }

  panel.querySelectorAll(".wp2-chip").forEach((el) => {
    el.addEventListener("click", () => {
      const [, label, img, name] = STYLES.find(([k]) => k === el.dataset.style);
      setCurrent(img, name, el.dataset.style);
      toast("已切换风格：" + label + "，点「立即生成」成图");
    });
  });
  panel.querySelectorAll(".wp2-item").forEach((el) => {
    const pick = () => setCurrent(el.dataset.img, el.dataset.name, el.dataset.style);
    el.addEventListener("click", (e) => { if (!e.target.closest(".wp2-fav")) pick(); });
    el.addEventListener("keydown", (e) => {
      if (["Enter", " "].includes(e.key) && e.target === el) { e.preventDefault(); pick(); }
    });
  });
  panel.querySelectorAll(".wp2-size").forEach((el) => {
    el.addEventListener("click", () => {
      panel.querySelectorAll(".wp2-size").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === el)));
      sizeKey = el.dataset.size;
      stage.dataset.size = sizeKey;
      $("wp2-ratio").textContent = SIZES[sizeKey][0];
      clearGenerated();
      if (generated === null && hero.src.startsWith("blob:")) {
        hero.src = A + current.img;
        hero.style.filter = current.filter || "";
      }
      toast("已选尺寸：" + SIZES[sizeKey][1] + "，点「立即生成」成图");
    });
  });
  panel.querySelectorAll("[data-goto]").forEach((el) =>
    el.addEventListener("click", () => {
      $(el.dataset.goto)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }));

  /* ---- favourites (persisted) ---- */
  function readFavs() {
    try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]")); }
    catch (e) { return new Set(); }
  }
  function writeFavs(set) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...set])); } catch (e) { /* ignore */ }
  }
  function syncFavBtn() {
    const favs = readFavs();
    $("wp2-fav").setAttribute("aria-pressed", String(favs.has(current.img)));
    panel.querySelectorAll(".wp2-fav[data-fav]").forEach((el) =>
      el.setAttribute("aria-pressed", String(favs.has(el.dataset.fav))));
  }
  function toggleFav(img, name) {
    const favs = readFavs();
    const on = !favs.has(img);
    if (on) favs.add(img); else favs.delete(img);
    writeFavs(favs);
    syncFavBtn();
    toast(on ? "已收藏「" + name + "」（保存在本机）" : "已取消收藏「" + name + "」");
  }
  panel.querySelectorAll(".wp2-fav[data-fav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = el.closest(".wp2-item");
      toggleFav(el.dataset.fav, item ? item.dataset.name : current.name);
    });
  });
  $("wp2-fav").addEventListener("click", () => toggleFav(current.img, current.name));
  syncFavBtn();

  /* ---- canvas composition ---- */
  function profileLine() {
    try {
      const p = typeof loadProfile === "function" ? loadProfile() : null;
      if (!p || !p.year || typeof buildChartCore !== "function") return "";
      const core = buildChartCore({
        year: p.year, month: p.month, day: p.day,
        clock: p.unknown ? 12 : (p.clock ?? 12),
        minute: p.unknown ? 0 : (p.minute ?? 0),
        gender: p.gender || "male", useTrueSolar: !!p.useTrueSolar, longitude: p.lng,
      });
      return "日主" + core.dayPillar.gan + TG_WX[core.dayPillar.gan]
        + " · 喜" + core.xy.xiShen + "用" + core.xy.yongShen;
    } catch (e) { return ""; }
  }
  function dateLine() {
    const now = new Date();
    let gz = "";
    try {
      const lunar = Solar.fromDate(now).getLunar();
      gz = lunar.getYearInGanZhiExact() + "年 · "
        + lunar.getMonthInChinese() + "月" + lunar.getDayInChinese();
    } catch (e) { /* ignore */ }
    return now.getFullYear() + "." + String(now.getMonth() + 1).padStart(2, "0")
      + "." + String(now.getDate()).padStart(2, "0") + (gz ? " · " + gz : "");
  }
  const BRUSH = '"Brush","STKaiti","KaiTi",serif';
  const SERIF = '"Noto Serif SC","STKaiti","KaiTi",serif';

  function drawOverlay(ctx, W, H) {
    const style = STYLES.find(([k]) => k === current.style) || STYLES[0];
    const poem = style[5];
    const title = current.name.split(" · ")[0];
    const portrait = H >= W;
    /* soft bottom veil for text legibility */
    const veil = ctx.createLinearGradient(0, H * 0.62, 0, H);
    veil.addColorStop(0, "rgba(250,243,227,0)");
    veil.addColorStop(1, "rgba(250,243,227,.82)");
    ctx.fillStyle = veil;
    ctx.fillRect(0, H * 0.62, W, H * 0.38);
    /* double gold frame */
    ctx.strokeStyle = "rgba(168,132,60,.85)";
    ctx.lineWidth = Math.max(3, W * 0.004);
    ctx.strokeRect(W * 0.035, H * 0.022, W * 0.93, H * 0.956);
    ctx.strokeStyle = "rgba(168,132,60,.45)";
    ctx.lineWidth = Math.max(1.5, W * 0.0018);
    ctx.strokeRect(W * 0.048, H * 0.028, W * 0.904, H * 0.944);

    ctx.fillStyle = "#33240f";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (portrait) {
      /* vertical brush title, right column; poem beside it */
      const fs = Math.round(W * 0.098);
      ctx.font = fs + "px " + BRUSH;
      const x = W * 0.845, y0 = H * 0.13;
      [...title].forEach((ch, i) =>
        ctx.fillText(ch, x, y0 + i * fs * 1.18));
      const ps = Math.round(W * 0.04);
      ctx.font = ps + "px " + SERIF;
      ctx.fillStyle = "rgba(61,44,23,.88)";
      [...poem.replace(/\s/g, "")].forEach((ch, i) =>
        ctx.fillText(ch, W * 0.735, y0 + ps * 0.4 + i * ps * 1.5));
      /* seal under title */
      const sw = W * 0.082, sx = x - sw / 2;
      const sy = y0 + title.length * fs * 1.18 + sw * 0.35;
      ctx.fillStyle = "#a63a2a";
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sw * 1.5, sw * 0.12);
      ctx.fill();
      ctx.fillStyle = "#fff6ea";
      ctx.font = Math.round(sw * 0.52) + "px " + BRUSH;
      ctx.fillText("观", x, sy + sw * 0.42);
      ctx.fillText("澜", x, sy + sw * 1.08);
    } else {
      const fs = Math.round(H * 0.105);
      ctx.font = fs + "px " + BRUSH;
      ctx.textAlign = "left";
      ctx.fillText(title, W * 0.07, H * 0.78);
      ctx.font = Math.round(H * 0.038) + "px " + SERIF;
      ctx.fillStyle = "rgba(61,44,23,.9)";
      ctx.fillText(poem, W * 0.072, H * 0.865);
      const sw = H * 0.085, sx = W * 0.9, sy = H * 0.72;
      ctx.fillStyle = "#a63a2a";
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sw * 1.5, sw * 0.12);
      ctx.fill();
      ctx.fillStyle = "#fff6ea";
      ctx.textAlign = "center";
      ctx.font = Math.round(sw * 0.52) + "px " + BRUSH;
      ctx.fillText("观", sx + sw / 2, sy + sw * 0.42);
      ctx.fillText("澜", sx + sw / 2, sy + sw * 1.08);
    }
    /* footer: date + profile + brand */
    const fs2 = Math.round(Math.min(W, H) * 0.032);
    ctx.font = fs2 + "px " + SERIF;
    ctx.fillStyle = "rgba(61,44,23,.92)";
    ctx.textAlign = "left";
    const prof = profileLine();
    if (portrait && prof) {
      /* two lines so date/profile never collide with the brand */
      ctx.fillText(prof, W * 0.07, H * 0.912);
      ctx.fillText(dateLine(), W * 0.07, H * 0.945);
    } else {
      ctx.fillText(dateLine() + (prof ? "　" + prof : ""), W * 0.07, H * 0.945);
    }
    ctx.textAlign = "right";
    ctx.fillText("观澜阁 · 国风壁纸", W * 0.93, H * 0.945);
  }

  function drawProcedural(ctx, W, H, seedN) {
    const pal = PALETTES[current.style] || PALETTES.ink;
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, pal[0]);
    sky.addColorStop(1, pal[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    let s = (seedN * 2654435761 + 97) >>> 0;
    const rnd = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
    /* sun / moon disc */
    ctx.fillStyle = pal[2];
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(W * (0.3 + rnd() * 0.25), H * 0.24, Math.min(W, H) * 0.085, 0, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
    /* layered ridges with mist between */
    pal[3].forEach((color, layer) => {
      const baseY = H * (0.42 + layer * 0.14);
      const amp = H * (0.1 - layer * 0.012);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, H);
      const steps = 26;
      let y = baseY;
      for (let i = 0; i <= steps; i++) {
        const x = W * i / steps;
        y = baseY - Math.abs(Math.sin(i * 1.7 + layer * 2.3 + seedN)) * amp
          - rnd() * amp * 0.35;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
      const mist = ctx.createLinearGradient(0, baseY - amp, 0, baseY + amp * 0.6);
      mist.addColorStop(0, "rgba(250,246,235,0)");
      mist.addColorStop(0.55, "rgba(250,246,235,.5)");
      mist.addColorStop(1, "rgba(250,246,235,0)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, baseY - amp, W, amp * 1.6);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }
  const canvasBlob = (canvas) => new Promise((resolve, reject) => {
    try {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("empty"))), "image/png");
    } catch (e) { reject(e); }
  });

  async function compose(seedN) {
    const [, , W, H] = SIZES[sizeKey];
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    try { await document.fonts?.load('90px "Brush"'); } catch (e) { /* fallback fonts */ }
    let usedArtwork = false;
    try {
      const img = await loadImage(A + current.img);
      /* cover-crop; each seed shifts the focal point a little */
      const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
      const fx = 0.5 + (((seedN * 37) % 41) - 20) / 100; /* 0.30–0.70 */
      const fy = 0.5 + (((seedN * 53) % 31) - 15) / 100;
      ctx.save();
      if (current.filter) ctx.filter = current.filter;
      ctx.drawImage(img, (W - dw) * fx, (H - dh) * fy, dw, dh);
      ctx.restore();
      usedArtwork = true;
    } catch (e) { /* fall through to procedural */ }
    if (!usedArtwork) drawProcedural(ctx, W, H, seedN + 1);
    drawOverlay(ctx, W, H);
    try {
      return { blob: await canvasBlob(canvas), W, H };
    } catch (e) {
      /* tainted canvas (e.g. file:// artwork): recompose procedurally */
      ctx.clearRect(0, 0, W, H);
      drawProcedural(ctx, W, H, seedN + 1);
      drawOverlay(ctx, W, H);
      return { blob: await canvasBlob(canvas), W, H };
    }
  }

  let busy = false;
  async function generate() {
    if (busy) return generated;
    busy = true;
    const btn = $("wp2-gen");
    btn.classList.add("wp2-busy");
    $("wp2-gen-main").textContent = "生成中…";
    try {
      seed += 1;
      const { blob, W, H } = await compose(seed);
      if (generated) URL.revokeObjectURL(generated.url);
      generated = { key: genKey(), blob, url: URL.createObjectURL(blob), W, H };
      hero.src = generated.url;
      hero.alt = current.name + "（已生成 " + W + "×" + H + "）";
      hero.style.filter = "";
      stage.classList.add("wp2-generated");
      $("wp2-badge-text").textContent = "已生成";
      $("wp2-size-meta").textContent = W + " × " + H + " · PNG 已生成";
      $("wp2-gen-main").textContent = "再生成一版";
      $("wp2-gen-sub").textContent = "换一版构图";
      toast("已生成 " + W + "×" + H + "，点「下载保存」存图");
      return generated;
    } catch (e) {
      $("wp2-gen-main").textContent = "立即生成";
      toast("生成失败，请重试");
      return null;
    } finally {
      busy = false;
      btn.classList.remove("wp2-busy");
    }
  }
  async function ensureGenerated() {
    if (generated && generated.key === genKey()) return generated;
    return generate();
  }
  const fileName = (g) => "观澜阁壁纸-" + current.name.replace(/[\\/:*?"<>|\s·]/g, "")
    + "-" + g.W + "x" + g.H + ".png";

  $("wp2-gen").addEventListener("click", generate);
  $("wp2-dl").addEventListener("click", async () => {
    const g = await ensureGenerated();
    if (!g) return;
    const a = document.createElement("a");
    a.href = g.url;
    a.download = fileName(g);
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast("已保存 " + fileName(g));
  });
  $("wp2-share").addEventListener("click", async () => {
    const g = await ensureGenerated();
    if (!g) return;
    const file = new File([g.blob], fileName(g), { type: "image/png" });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: current.name });
      } else if (navigator.share) {
        await navigator.share({ title: current.name, text: "观澜阁国风壁纸 · " + current.name });
      } else {
        $("wp2-dl").click();
      }
    } catch (e) { /* user cancelled share sheet */ }
  });

  /* fullscreen preview */
  const dialog = $("wp2-dialog");
  $("wp2-full").addEventListener("click", () => {
    $("wp2-dialog-img").src = generated ? generated.url : hero.src;
    $("wp2-dialog-img").style.filter = generated ? "" : hero.style.filter;
    $("wp2-dialog-name").textContent = current.name
      + (generated ? " · " + generated.W + "×" + generated.H + " 已生成" : " · 预览");
    if (dialog.showModal) dialog.showModal();
  });
  $("wp2-dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  const bell = $("wp2-bell");
  const syncBell = () => {
    let on = false;
    try { on = localStorage.getItem(REMIND_KEY) === "1"; } catch (e) { /* ignore */ }
    bell.setAttribute("aria-pressed", String(on));
    return on;
  };
  syncBell();
  bell.addEventListener("click", () => {
    const on = !syncBell();
    try { localStorage.setItem(REMIND_KEY, on ? "1" : "0"); } catch (e) { /* ignore */ }
    syncBell();
    toast(on ? "已开启每日一境提醒（本机记录）" : "已关闭每日一境提醒");
  });

  const askAi = () => {
    if (window.openDepth) window.openDepth(
      "请从传统文化角度，聊聊国风山水壁纸的意境与配色，并按我的心境推荐一幅山水的构图与题字。"
      + "我正在看的风格是「" + current.name + "」，尺寸 " + SIZES[sizeKey][1]
      + "，壁纸已可在本机生成下载。");
    else toast("AI 问事暂不可用");
  };
  $("wp2-ai").addEventListener("click", askAi);
  $("wp2-ai-pill").addEventListener("click", askAi);
  panel.querySelector(".wp2-back").addEventListener("click", () => switchTab("more"));

  /* ---- explore page 国风壁纸 entry opens this panel ---- */
  window.openWallpaper2 = () => switchTab("wallpaper");
  const isEntry = (e) => {
    const el = e.target.closest?.("#directory .previews article");
    if (!el) return false;
    const alt = el.querySelector("img")?.alt;
    return alt === "国风壁纸" || alt === "Wallpapers";
  };
  document.addEventListener("click", (e) => {
    if (isEntry(e)) {
      e.preventDefault();
      e.stopPropagation();
      window.openWallpaper2();
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (isEntry(e) && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      window.openWallpaper2();
    }
  }, true);
})();
