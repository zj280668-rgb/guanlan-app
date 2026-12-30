var EXPORT_MAP = {
  chenggu: { id: "chenggu-result", title: "称骨算命" },
  bazi: { id: "bazi-result", title: "生辰八字命盘" },
  liuyao: { id: "liuyao-result", title: "六爻摇卦" },
  ziwei: { id: "ziwei-result", title: "紫微运势" },
  name: { id: "name-result", title: "姓名五格" },
  zodiac: { id: "zodiac-result", title: "星座运势" },
  hehun: { id: "hehun-result", title: "八字合婚" },
  mianxiang: { id: "mianxiang-result", title: "面相分析" },
  shouxiang: { id: "shouxiang-result", title: "手相分析" },
  huangli: { id: "__huangli__", title: "每日老黄历" },
};
Object.assign(EXPORT_MAP, {
  hepan: { id: "syn26", title: "双人合盘" },
  qimen: { id: "qm-result", title: "奇门遁甲" },
  meihua: { id: "mh24", title: "梅花易数" },
  dream: { id: "dream-result", title: "周公解梦" },
});
function _getActiveTabName() {
  return document.querySelector(".tab-panel.active")?.id.slice(6);
}
function hasResult(cfg) {
  if (!cfg) return false;
  if (cfg.id === "__huangli__") return !!_collectHuangliHtml();
  const box = document.getElementById(cfg.id);
  if (cfg.id === "syn26" && !box?.querySelector(".copy27")) return false;
  return (
    !!box &&
    !box.hidden &&
    (box.matches(".result-box") ? box.classList.contains("show") : box.children.length > 0) &&
    !!box.textContent.trim()
  );
}
function _printStyles() {
  return (
    "" +
    ":root{--bg-primary:#f5f0e8;--bg-card:#fffcf5;--text-primary:#3b2a1a;--text-secondary:#6b5a4a;" +
    "--text-muted:#9b8a7a;--accent-red:#8b2a2a;--accent-red-light:#c44a3a;--accent-gold:#c9a44b;" +
    "--accent-gold-light:#e8d49b;--accent-navy:#2a3a5c;--accent-navy-light:#4a5a8c;--border-color:#d4c5a0;" +
    "--jade-green:#5a8a6a;--ink-dark:#1a1008;--paper:#faf5e8;}" +
    "*{box-sizing:border-box;margin:0;padding:0;}" +
    'body{font-family:"Noto Serif SC","STSong","SimSun","宋体",serif;color:var(--text-primary);' +
    "background:#fff;line-height:1.75;padding:28px 30px;font-size:14px;}" +
    ".pdf-head{text-align:center;border-bottom:2px solid var(--accent-gold);padding-bottom:12px;margin-bottom:18px;}" +
    '.pdf-head .t1{font-size:24px;color:var(--accent-red);letter-spacing:6px;font-family:"KaiTi","Ma Shan Zheng",serif;}' +
    ".pdf-head .t2{font-size:15px;color:var(--accent-navy);letter-spacing:3px;margin-top:6px;}" +
    ".pdf-head .t3{font-size:12px;color:var(--text-muted);margin-top:4px;}" +
    "h3{color:var(--accent-red);font-size:16px;letter-spacing:2px;margin:16px 0 8px;border-left:4px solid var(--accent-gold);padding-left:8px;}" +
    "h4{color:var(--accent-navy);font-size:14px;letter-spacing:1px;margin:12px 0 6px;}" +
    "p{margin-bottom:7px;}" +
    "ul{margin:4px 0 8px 1.6em;}li{margin-bottom:4px;}" +
    ".ink-stroke{height:1px;background:linear-gradient(90deg,transparent,var(--border-color),transparent);margin:12px 0;border:none;}" +
    ".result-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:6px 0;}" +
    ".result-item{padding:9px;background:#faf6ec;border:1px solid var(--border-color);border-radius:4px;}" +
    ".result-item .label{font-size:12px;color:var(--text-muted);letter-spacing:1px;}" +
    ".result-item .value{font-size:14px;color:var(--text-primary);margin-top:3px;}" +
    ".pillar-display{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:12px 0;}" +
    ".pillar-box{text-align:center;min-width:64px;padding:10px 8px;background:#f6edd6;border:1px solid var(--border-color);border-radius:6px;opacity:1 !important;transform:none !important;}" +
    ".pillar-box .pillar-label{font-size:12px;color:var(--text-muted);}" +
    '.pillar-box .pillar-gan,.pillar-box .pillar-zhi{font-size:24px;font-weight:bold;font-family:"KaiTi",serif;}' +
    ".pillar-box .pillar-gan{color:var(--accent-red);}.pillar-box .pillar-zhi{color:var(--accent-navy);}" +
    ".pillar-box .pillar-wuxing{font-size:11px;color:var(--text-muted);margin-top:3px;}" +
    ".pillar-shensha-board{margin:8px auto 16px;border-top:1px solid var(--border-color);border-bottom:1px solid var(--border-color);}" +
    ".pillar-shensha-heading{text-align:center;color:var(--accent-red);font-size:14px;letter-spacing:3px;padding:8px;border-bottom:1px dashed var(--border-color);}" +
    ".pillar-shensha-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));}" +
    ".pillar-shensha-col{min-width:0;text-align:center;padding:8px 5px;}.pillar-shensha-col+.pillar-shensha-col{border-left:1px solid var(--border-color);}" +
    ".pillar-shensha-label{font-size:11px;color:var(--text-muted);margin-bottom:5px;}.pillar-shensha-list{display:flex;flex-direction:column;align-items:center;gap:3px;}" +
    ".pillar-shensha-tag{display:inline-block;max-width:100%;padding:2px 5px;border-radius:4px;font-size:10px;line-height:1.35;overflow-wrap:anywhere;}" +
    ".pillar-shensha-tag.good{color:#2a6a3a;background:#e5f0e7}.pillar-shensha-tag.bad{color:#8b2a2a;background:#f3e2de}.pillar-shensha-tag.neutral{color:#7a5a1a;background:#f3e8cc}.pillar-shensha-empty{color:var(--text-muted);font-size:10px;}" +
    ".wuxing-bars{margin:10px 0;}" +
    ".wuxing-bar{display:flex;align-items:center;gap:8px;margin-bottom:6px;}" +
    ".wuxing-bar .wx-name{width:20px;font-weight:bold;}" +
    ".wuxing-bar .wx-fill{height:14px;border-radius:7px;background:var(--accent-gold);}" +
    ".wx-jin{background:#c9a44b;}.wx-mu{background:#4a8a5a;}.wx-shui{background:#3a6a98;}.wx-huo{background:#b44a3a;}.wx-tu{background:#a08050;}" +
    ".wuxing-bar .wx-count{font-size:12px;color:var(--text-muted);}" +
    ".tag{display:inline-block;padding:2px 10px;border-radius:10px;font-size:12px;margin:2px;border:1px solid var(--border-color);}" +
    ".tag-gold{background:#f3e6c4;color:#7a5a1a;}.tag-red{background:#f3d8d2;color:#8b2a2a;}.tag-green{background:#d8ecdc;color:#2a6a3a;}" +
    ".hehun-bar{display:flex;align-items:center;gap:8px;margin-bottom:6px;}" +
    ".hehun-bar .label{width:72px;font-size:13px;}" +
    ".hehun-bar .progress{flex:1;height:12px;background:#eee3cc;border-radius:6px;overflow:hidden;}" +
    ".hehun-bar .fill{height:100%;}" +
    ".hehun-bar .score{width:34px;text-align:right;font-size:13px;}" +
    ".hehun-total{text-align:center;margin:10px 0;}" +
    ".hehun-total .big{font-size:40px;font-weight:bold;}.hehun-total .verdict{font-size:16px;letter-spacing:2px;}" +
    ".hehun-couple{display:flex;justify-content:space-around;align-items:center;gap:10px;flex-wrap:wrap;text-align:center;}" +
    ".hl-summary{display:flex;gap:12px;margin:10px 0;}" +
    ".hl-summary>div{flex:1;padding:10px;border:1px solid var(--border-color);border-radius:6px;text-align:center;}" +
    ".hl-summary-big{font-size:22px;font-weight:bold;}" +
    ".huangli-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:6px 0;}" +
    ".huangli-item{padding:9px;background:#faf6ec;border:1px solid var(--border-color);border-radius:4px;}" +
    ".huangli-item .hl-label{font-size:12px;color:var(--text-muted);}" +
    ".huangli-item .hl-value{font-size:14px;margin-top:3px;}" +
    ".shichen-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;}" +
    ".hl-auspicious{color:#3a7a4a;}.hl-inauspicious{color:#a83a2a;}" +
    ".jieqi-banner{text-align:center;color:var(--text-secondary);font-size:13px;margin-bottom:10px;}" +
    ".pdf-foot{text-align:center;color:var(--text-muted);font-size:12px;margin-top:22px;padding-top:10px;border-top:1px solid var(--border-color);}" +
    ".anchor-nav,button,canvas,.month-q-wrap{display:none !important;}" +
    "@page{margin:14mm;}"
  );
}
function _collectHuangliHtml() {
  var ids = [
    "jieqi-banner",
    "hl-summary",
    "huangli-content",
    "huangli-shichen",
    "huangli-clothing",
    "huangli-detail",
  ];
  var parts = [];
  ids.forEach(function (id) {
    var el = document.getElementById(id);
    if (el && el.innerHTML.trim()) {
      el = el.cloneNode(true);
      el.querySelectorAll(".copy27").forEach((n) => n.remove());
      el.querySelectorAll("details").forEach((n) => (n.open = true));
      var cls = el.className ? ' class="' + el.className + '"' : "";
      parts.push("<div" + cls + ">" + el.innerHTML + "</div>");
    }
  });
  return parts.join('<div class="ink-stroke"></div>');
}
function exportActiveResult() {
  var tab = _getActiveTabName();
  var cfg = EXPORT_MAP[tab];
  if (!cfg) {
    showToast("当前页面暂不支持导出");
    return;
  }
  var contentHtml = "";
  if (cfg.id === "__huangli__") {
    contentHtml = _collectHuangliHtml();
    if (!contentHtml) {
      loadHuangli();
      contentHtml = _collectHuangliHtml();
    }
  } else {
    var box = document.getElementById(cfg.id);
    if (!hasResult(cfg)) {
      showToast("请先完成测算，再导出结果");
      return;
    }
    const clone = box.cloneNode(true);
    if (box.id === "bazi-result")
      clone.querySelectorAll(".bzFoot,.bzSummary,.bzCurve").forEach((node) => node.remove());
    // Interactive palace buttons contain the actual chart, so print them as static cells.
    clone.querySelectorAll(".qm-cell,.qm-link").forEach((button) => {
      const cell = document.createElement(button.matches(".qm-cell") ? "div" : "span");
      cell.className = button.className;
      cell.append(...button.childNodes);
      button.replaceWith(cell);
    });
    clone.querySelectorAll('button[data-term]').forEach(el=>el.replaceWith(el.textContent));
    clone.querySelectorAll('details').forEach(el=>el.open=true);
    clone
      .querySelectorAll(".tools46,.api481,button,input,select,textarea,.ai-controls,.ai-gear,script")
      .forEach((n) => n.remove());
    contentHtml = clone.innerHTML;
  }
  if (!contentHtml || !contentHtml.trim()) {
    showToast("暂无可导出的结果");
    return;
  }
  var now = new Date();
  var dateStr = now.getFullYear() + " 年 " + (now.getMonth() + 1) + " 月 " + now.getDate() + " 日";
  var doc =
    '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>观澜阁 · " +
    cfg.title +
    "</title><style>" +
    _printStyles() +
    ".qm-board{display:grid;grid-template-columns:repeat(3,1fr);break-inside:avoid}.qm-cell{padding:8px;border:1px solid #89775c}.qm-cell>*{display:block}" +
    "details{display:block} .copy27,.tools46,.ai-controls,.p30-btn,input,select{display:none!important} body *{color:#312c24!important;overflow-wrap:anywhere} .res-pane{display:block!important}" +
    "</style></head><body>" +
    '<div class="pdf-head"><div class="t1">观澜阁</div>' +
    '<div class="t2">' +
    cfg.title +
    '</div><div class="t3">导出日期：' +
    dateStr +
    "</div></div>" +
    contentHtml +
    '<div class="pdf-foot">民俗文化体验，仅供娱乐参考。人生由自己书写。</div>' +
    "</body></html>";
  var old = document.getElementById("__print_frame__");
  if (old && old.parentNode) old.parentNode.removeChild(old);
  var iframe = document.createElement("iframe");
  iframe.id = "__print_frame__";
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.style.opacity = "0";
  document.body.appendChild(iframe);
  var idoc = iframe.contentWindow.document;
  idoc.open();
  idoc.write(doc);
  idoc.close();
  idoc.querySelectorAll("details").forEach((x) => (x.open = true));
  idoc.querySelectorAll(".api481").forEach((x) => x.remove());
  var done = false;
  function fire() {
    if (done) return;
    done = true;
    if (!iframe.isConnected) return;
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } catch (err) {
      showToast("导出受限，请用浏览器菜单的「打印」保存为 PDF");
    }
    setTimeout(function () {
      if (iframe && iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }, 1500);
  }
  iframe.onload = function () {
    setTimeout(fire, 350);
  };
  setTimeout(fire, 800);
  showToast("正在生成 PDF…在打印窗口选择「另存为 PDF」");
}
