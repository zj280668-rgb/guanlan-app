var AI_CFG_KEY = "xuanxu_ai_config",
  presets481 = {
    deepseek: ["https://api.deepseek.com", "deepseek-flash"],
    qwen: ["https://dashscope.aliyuncs.com/compatible-mode/v1", "qwen3-vl-plus"],
    glm: ["https://open.bigmodel.cn/api/paas/v4", "glm-4.6v-flash"],
    openai: ["https://api.openai.com/v1", "gpt-4o-mini"],
    anthropic: ["https://api.anthropic.com/v1", "claude-sonnet-4-6"],
  };
function id481(id) {
  return document.getElementById(id);
}
function lang481(z, e) {
  return document.documentElement.lang === "en" ? e : z;
}
let tabConfig=null;
function _aiDefaults() {
  if(tabConfig) return {...tabConfig};
  let c = {};
  try {
    c = JSON.parse(localStorage.getItem(AI_CFG_KEY)) || {};
  } catch {}
  const provider = c.provider === "anthropic" ? "anthropic" : "openai",
    p =
      provider === "anthropic"
        ? presets481.anthropic
        : c.apiKey
          ? ["https://dashscope.aliyuncs.com/compatible-mode/v1", "qwen-vl-max"]
          : presets481.deepseek;
  return { provider, apiKey: c.apiKey || "", baseUrl: c.baseUrl || p[0], model: c.model || p[1] };
}
function ready481(c) {
  try {
    const u = new URL(c.baseUrl);
    return !!(
      c.apiKey.trim() &&
      c.model.trim() &&
      !u.username &&
      !u.password &&
      !u.search &&
      !u.hash &&
      (u.protocol === "https:" ||
        (u.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname)))
    );
  } catch {
    return false;
  }
}
function mask481(force = false) {
  const k = id481("ai-apikey"),
    hide = force || k.type === "text";
  k.type = hide ? "password" : "text";
  const b = id481("show481");
  b.dataset.en38 = hide ? "Show" : "Hide";
  b.textContent = hide ? lang481("显示", "Show") : lang481("隐藏", "Hide");
}
function load481() {
  const c = _aiDefaults();
  id481("onceKey").checked=!!tabConfig||!c.apiKey;
  document.documentElement.toggleAttribute("data-ready481", ready481(c));

  id481("ai-provider").value = c.provider;
  id481("ai-apikey").value = c.apiKey;
  id481("ai-baseurl").value = c.baseUrl;
  id481("ai-model").value = c.model;
  mask481(true);
  id481("advanced481").open = id481("help481").open = false;
  id481("msg481").textContent = "";
  guide481();
}
function guide481() {
  const url = id481("ai-baseurl").value.trim().replace(/\/+$/, ""),
    model = id481("ai-model").value.trim();
  const k =
    ["deepseek", "qwen", "glm"].find(
      (x) =>
        url === presets481[x][0] &&
        model === presets481[x][1] &&
        id481("ai-provider").value === "openai",
    ) || "custom";
  document
    .querySelectorAll("#ai481 [data-pick]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.pick === k));
  document.querySelectorAll("#ai481 [data-guide]").forEach((g) => (g.hidden = g.dataset.guide !== k));
  id481("vision481").textContent=lang481("仅发送确认后的预览文字，面相与手相照片保留在本机。","Only confirmed text is sent. Images stay on this device.");
  id481("cost481").textContent =
    k === "glm"
      ? lang481(
          "此预设模型目前免费，使用额度以智谱为准。",
          "This model is currently free, subject to Zhipu limits.",
        )
      : k === "custom"
        ? lang481("请先向服务商确认费用和余额。", "Check pricing and credit with your provider.")
        : lang481(
            "付费 API 按量收费，请先充值或确认有免费额度。一次文字解读约 1–3 分钱，详见高级设置。",
            "Paid APIs bill by usage. Add credit or check your free quota first. A sample reading costs about ¥0.01–0.03. See Advanced settings.",
          );
}
function preset481(k = id481("ai-provider").value) {
  const [url, model] = presets481[k] || ["", ""];
  if (id481("ai-baseurl").value !== url) id481("ai-apikey").value = "";
  id481("ai-provider").value = k === "anthropic" ? "anthropic" : "openai";
  id481("ai-model").value = model;
  id481("ai-baseurl").value = url;
  mask481(true);
  id481("advanced481").open = ["custom", "anthropic", "openai"].includes(k);
  id481("msg481").textContent = "";
  guide481();
}
for (const name of ["ai-baseurl", "ai-model", "ai-apikey"])
  id481(name).addEventListener("input", () => {
    if (name === "ai-baseurl") {
      id481("ai-apikey").value = "";
      mask481(true);
    }
    id481("msg481").textContent = "";
    guide481();
  });
function openAISettings() {
  switchTab("mine");
  load481();
  const el = id481("ai481");
  el.open = true;
  requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
}
function form481() {
  const c = {
    provider: id481("ai-provider").value === "anthropic" ? "anthropic" : "openai",
    baseUrl: id481("ai-baseurl").value.trim().replace(/\/+$/, ""),
    apiKey: id481("ai-apikey").value.trim(),
    model: id481("ai-model").value.trim(),
  };
  if (ready481(c)) return c;
  if (!c.apiKey) {
    id481("msg481").textContent = lang481("请先粘贴密钥。", "Paste your key first.");
    return;
  }
  id481("advanced481").open = true;
  id481("msg481").textContent = lang481(
    "请填写密钥、模型和有效的 HTTPS 地址（本机可用 HTTP）。",
    "Enter a key, model and HTTPS URL (HTTP allowed on localhost).",
  );
}
function saveAIConfig(clear = false) {
  const c = clear ? {} : form481();
  if (!c) return;
  try {
    tabConfig=!clear && id481('onceKey').checked?c:null;
    if (clear || tabConfig) {
      localStorage.removeItem(AI_CFG_KEY);
    } else {
      localStorage.setItem(AI_CFG_KEY, JSON.stringify(c));
    }
    load481();
    id481("msg481").textContent = clear
      ? lang481("已清除", "Cleared")
      : tabConfig?lang481("已启用，刷新或关闭本页后清除。","For this page only."):lang481("已保存，所有 AI 模块共用。", "Saved for all AI features.");
  } catch {
    id481("msg481").textContent = lang481(
      "保存失败，请检查本地存储权限。",
      "Check browser storage permissions.",
    );
  }
}
async function test481() {
  const c = form481();
  if (!c) return;
  const b = id481("test481"),
    out = id481("msg481"),
    ctl = new AbortController(),
    t = setTimeout(() => ctl.abort(), 12000);
  b.disabled = true;
  out.textContent = lang481("正在测试…", "Testing…");
  try {
    const r = await openAICompletion(c, "", "OK", ctl.signal, 1);
    if (!r.ok) throw Error();
    const result = await r.json();
    if (typeof result?.choices?.[0]?.message?.content !== "string") throw Error();
    out.textContent = lang481("连接成功（文字请求）", "Connected (text request)");
  } catch {
    out.textContent = lang481(
      "连接失败，请先检查密钥是否完整、余额是否充足，再确认网络和模型是否可用。",
      "Connection failed. Check the key and balance, then the network and model.",
    );
  } finally {
    clearTimeout(t);
    b.disabled = false;
  }
}
function link481() {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "api481";
  b.textContent = "AI · ";
  b.onclick = openAISettings;
  return b;
}
load481();
addEventListener("storage", (e) => {
  if (!e.key || e.key === AI_CFG_KEY) load481();
});
document.querySelectorAll(".ai-gear").forEach((g) => g.parentElement.after(link481()));
id481("dream-ai").after(link481());
id481("ai481").addEventListener("toggle", function () {
  if (!this.open) mask481(true);
});
new MutationObserver(() => {
  if (!id481("panel-mine").classList.contains("active")) mask481(true);
}).observe(id481("panel-mine"), { attributes: true, attributeFilter: ["class"] });

new MutationObserver(() => {
  guide481();
  mask481(true);
  id481("msg481").textContent = "";
}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
async function openAICompletion(d, system, user, signal, max_tokens = 2000) {
  if(typeof user!=="string")throw new TypeError("Text only");
  const claude = d.provider === "anthropic",
    headers = { "content-type": "application/json" },
    messages = [];
  if (claude) {
    headers["anthropic-version"] = "2023-06-01";
    headers["x-api-key"] = d.apiKey;
    headers["anthropic-dangerous-direct-browser-access"] = "true";

  } else {
    headers.authorization = "Bearer " + d.apiKey;
    if (system) messages.push({ role: "system", content: system });
  }
  messages.push({ role: "user", content: user });
  const body = { model: d.model, max_tokens, messages };
  if (d.baseUrl === presets481.deepseek[0] && d.model === "deepseek-flash")
    body.thinking = { type: "disabled" };
  if (claude && system) body.system = system;
  const r = await fetch(d.baseUrl.replace(/\/+$/, "") + (claude ? "/messages" : "/chat/completions"), {
    method: "POST",
    signal,
    redirect: "error",
    headers,
    body: JSON.stringify(body),
  });
  if (!claude || !r.ok) return r;
  const data = await r.json();
  if (!Array.isArray(data.content)) throw Error();
  return {
    ok: true,
    json: async () => ({
      choices: [{ message: { content: data.content.map((x) => x.text || "").join("\n") } }],
    }),
  };
}
function extractJSON(text) {
  if (!text) return null;
  var t = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
  var s = t.indexOf("{"),
    e = t.lastIndexOf("}");
  if (s >= 0 && e > s) {
    try {
      return JSON.parse(t.slice(s, e + 1));
    } catch (err) {}
  }
  try {
    return JSON.parse(t);
  } catch (err) {
    return null;
  }
}
var FACE_SYS =
  "你是一位融贯《麻衣神相》《柳庄相法》与现代面部观察的资深面相师。" +
  "请基于用户提供的真实人像照片，逐项辨识可见特征后给出推断：" +
  "面型（金木水火土五形）、三停比例（额/中庭/下庭）、" +
  "五官（眉形、眼神与眼型、鼻梁与准头、唇形与口、耳形）、" +
  "气色与神态、十二宫（命宫/财帛/夫妻/田宅/迁移/官禄等择要）、" +
  "并据流年部位给出当前阶段运势与可落地的开运建议。" +
  "务必依据照片中实际能看到的特征下判断，不可套用与照片无关的模板；" +
  "若某部位被遮挡或看不清，明确说明并降低该项确定性。" +
  "语气专业而温和，承认相术属传统文化、非科学定论。" +
  "只输出 JSON，不要任何解释或围栏，结构如下：" +
  '{"overview":"面相总论(120字内,先点出最突出的面部特征再总括)",' +
  '"qise":"气色神态(结合照片光泽明暗冷暖)",' +
  '"santing":"三停与面型(说明你观察到的额中下庭比例与脸型归类)",' +
  '"wuguan":"五官详解(分眉/眼/鼻/口/耳逐一,每项先描述观察再断义)",' +
  '"gong":"十二宫要览(择3-5宫,结合对应部位特征)",' +
  '"liunian":"流年运势与开运建议(当前阶段+1-2条可执行建议)"}';
function _fmt(s) {
  return String(s == null ? "" : s).replace(/\n/g, "<br>");
}
function _aiBtnLoading(btn, on) {
  if (!btn) return;
  if (on) {
    btn.dataset._t = msmButton36(btn);
    btn.disabled = true;
    btn.innerHTML = "🤖 大师正在端详…";
    btn.classList.add("loading");
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset._t || btn.innerHTML;
    btn.classList.remove("loading");
  }
}
function _aiError(headId, boxId, err, fallbackFn) {
  var msg = /^HTTP [0-9]{3}$/.test(err?.message)
    ? err.message
    : lang481("请检查密钥、余额和网络。", "Check your key, balance and network.");
  document.getElementById(headId).innerHTML =
    '<div style="color:var(--accent-red);line-height:1.8;">⚠ ' +
    lang481(
      "AI 解读失败，请检查密钥、余额和网络。",
      "Reading failed. Check the key, balance and network. ",
    ) +
    (/^HTTP/.test(msg) ? _fmt(msg) : "") +
    "<br>" +
    "</div>" +
    '<button class="btn btn-secondary btn-sm" style="margin-top:10px;" onclick="openAISettings()"><svg class="v-icon" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><use href="#v-compass"/></svg> ' +
    lang481("检查 AI 设置", "Check AI settings") +
    "</button> " +
    (fallbackFn
      ? '<button class="btn btn-secondary btn-sm" style="margin-top:10px;" onclick="' +
        fallbackFn.name +
        '()">' +
        lang481("改用离线传统解读", "Use offline reading") +
        "</button>"
      : "");
  document.getElementById(boxId).classList.add("show");
}
var faceImage = null;
var faceImageReady = false;
function handleFacePhoto(event) {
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
      faceImage = img;
      faceImageReady = true;
      var preview = document.getElementById("face-preview");
      preview.src = e.target.result;
      document.getElementById("face-preview-wrap").classList.add("show");
      document.getElementById("mx-btn-row").style.display = "flex";
      document.getElementById("mianxiang-result").classList.remove("show");
      document.querySelector("#face-drop .upload-hint").textContent =
        "照片已就绪，点击下方按钮开始看面相";
      showToast("照片已上传");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = "";
}
function sampleFaceImage(img) {
  var cv = document.createElement("canvas");
  var size = 64;
  cv.width = size;
  cv.height = size;
  var cx = cv.getContext("2d");
  cx.drawImage(img, 0, 0, size, size);
  var data;
  try {
    data = cx.getImageData(0, 0, size, size).data;
  } catch (e) {
    return null;
  }
  var rSum = 0,
    gSum = 0,
    bSum = 0,
    n = 0,
    hash = 2166136261;
  for (var y = 8; y < 56; y++) {
    for (var x = 12; x < 52; x++) {
      var i = (y * size + x) * 4;
      var r = data[i],
        g = data[i + 1],
        b = data[i + 2];
      rSum += r;
      gSum += g;
      bSum += b;
      n++;
      hash ^= r + (g << 3) + (b << 6) + x * 7 + y * 13;
      hash = (hash * 16777619) >>> 0;
    }
  }
  var rAvg = rSum / n,
    gAvg = gSum / n,
    bAvg = bSum / n;
  var brightness = rAvg * 0.299 + gAvg * 0.587 + bAvg * 0.114;
  var warmth = (rAvg - bAvg) / 255;
  return {
    rAvg: rAvg,
    gAvg: gAvg,
    bAvg: bAvg,
    brightness: brightness,
    warmth: warmth,
    hash: hash >>> 0,
  };
}
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 1831565813) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}
