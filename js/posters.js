const MSMPoster = (() => {
  "use strict";
  /*! bubkoo/html-to-image v1.11.13 · 995728147e4459a58188af51b5fcc3f8a7010207
MIT License

Copyright (c) 2017-2025 W.Y.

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
*/ var raster30 = (() => {
    var M = Object.defineProperty;
    var N = Object.getOwnPropertyDescriptor;
    var tt = Object.getOwnPropertyNames;
    var et = Object.prototype.hasOwnProperty;
    var nt = (t, e) => {
        for (var r in e) M(t, r, { get: e[r], enumerable: !0 });
      },
      rt = (t, e, r, n) => {
        if ((e && typeof e == "object") || typeof e == "function")
          for (let s of tt(e))
            !et.call(t, s) &&
              s !== r &&
              M(t, s, { get: () => e[s], enumerable: !(n = N(e, s)) || n.enumerable });
        return t;
      };
    var st = (t) => rt(M({}, "__esModule", { value: !0 }), t);
    var Bt = {};
    nt(Bt, { toCanvas: () => Y });
    function $(t, e) {
      if (t.match(/^[a-z]+:\/\//i)) return t;
      if (t.match(/^\/\//)) return window.location.protocol + t;
      if (t.match(/^[a-z]+:/i)) return t;
      let r = document.implementation.createHTMLDocument(),
        n = r.createElement("base"),
        s = r.createElement("a");
      return (r.head.appendChild(n), r.body.appendChild(s), e && (n.href = e), (s.href = t), s.href);
    }
    var D = (() => {
      let t = 0,
        e = () => `0000${((Math.random() * 36 ** 4) << 0).toString(36)}`.slice(-4);
      return () => ((t += 1), `u${e()}${t}`);
    })();
    function m(t) {
      let e = [];
      for (let r = 0, n = t.length; r < n; r++) e.push(t[r]);
      return e;
    }
    var h = null;
    function x(t = {}) {
      return (
        h ||
        (t.includeStyleProperties
          ? ((h = t.includeStyleProperties), h)
          : ((h = m(window.getComputedStyle(document.documentElement))), h))
      );
    }
    function w(t, e) {
      let n = (t.ownerDocument.defaultView || window).getComputedStyle(t).getPropertyValue(e);
      return n ? parseFloat(n.replace("px", "")) : 0;
    }
    function it(t) {
      let e = w(t, "border-left-width"),
        r = w(t, "border-right-width");
      return t.clientWidth + e + r;
    }
    function ot(t) {
      let e = w(t, "border-top-width"),
        r = w(t, "border-bottom-width");
      return t.clientHeight + e + r;
    }
    function P(t, e = {}) {
      let r = e.width || it(t),
        n = e.height || ot(t);
      return { width: r, height: n };
    }
    function F() {
      let t, e;
      try {
        e = process;
      } catch {}
      let r = e && e.env ? e.env.devicePixelRatio : null;
      return (
        r && ((t = parseInt(r, 10)), Number.isNaN(t) && (t = 1)),
        t || window.devicePixelRatio || 1
      );
    }
    var u = 16384;
    function A(t) {
      (t.width > u || t.height > u) &&
        (t.width > u && t.height > u
          ? t.width > t.height
            ? ((t.height *= u / t.width), (t.width = u))
            : ((t.width *= u / t.height), (t.height = u))
          : t.width > u
            ? ((t.height *= u / t.width), (t.width = u))
            : ((t.width *= u / t.height), (t.height = u)));
    }
    function p(t) {
      return new Promise((e, r) => {
        let n = new Image();
        ((n.onload = () => {
          n.decode().then(() => {
            requestAnimationFrame(() => e(n));
          });
        }),
          (n.onerror = r),
          (n.crossOrigin = "anonymous"),
          (n.decoding = "async"),
          (n.src = t));
      });
    }
    async function at(t) {
      return Promise.resolve()
        .then(() => new XMLSerializer().serializeToString(t))
        .then(encodeURIComponent)
        .then((e) => `data:image/svg+xml;charset=utf-8,${e}`);
    }
    async function U(t, e, r) {
      let n = "http://www.w3.org/2000/svg",
        s = document.createElementNS(n, "svg"),
        i = document.createElementNS(n, "foreignObject");
      return (
        s.setAttribute("width", `${e}`),
        s.setAttribute("height", `${r}`),
        s.setAttribute("viewBox", `0 0 ${e} ${r}`),
        i.setAttribute("width", "100%"),
        i.setAttribute("height", "100%"),
        i.setAttribute("x", "0"),
        i.setAttribute("y", "0"),
        i.setAttribute("externalResourcesRequired", "true"),
        s.appendChild(i),
        i.appendChild(t),
        at(s)
      );
    }
    var c = (t, e) => {
      if (t instanceof e) return !0;
      let r = Object.getPrototypeOf(t);
      return r === null ? !1 : r.constructor.name === e.name || c(r, e);
    };
    function lt(t) {
      let e = t.getPropertyValue("content");
      return `${t.cssText} content: '${e.replace(/'|"/g, "")}';`;
    }
    function ct(t, e) {
      return x(e)
        .map((r) => {
          let n = t.getPropertyValue(r),
            s = t.getPropertyPriority(r);
          return `${r}: ${n}${s ? " !important" : ""};`;
        })
        .join(" ");
    }
    function ut(t, e, r, n) {
      let s = `.${t}:${e}`,
        i = r.cssText ? lt(r) : ct(r, n);
      return document.createTextNode(`${s}{${i}}`);
    }
    function k(t, e, r, n) {
      let s = window.getComputedStyle(t, r),
        i = s.getPropertyValue("content");
      if (i === "" || i === "none") return;
      let o = D();
      try {
        e.className = `${e.className} ${o}`;
      } catch {
        return;
      }
      let a = document.createElement("style");
      (a.appendChild(ut(o, r, s, n)), e.appendChild(a));
    }
    function V(t, e, r) {
      (k(t, e, ":before", r), k(t, e, ":after", r));
    }
    var v = "application/font-woff",
      B = "image/jpeg",
      mt = {
        woff: v,
        woff2: v,
        ttf: "application/font-truetype",
        eot: "application/vnd.ms-fontobject",
        png: "image/png",
        jpg: B,
        jpeg: B,
        gif: "image/gif",
        tiff: "image/tiff",
        svg: "image/svg+xml",
        webp: "image/webp",
      };
    function ft(t) {
      let e = /\.([^./]*?)$/g.exec(t);
      return e ? e[1] : "";
    }
    function d(t) {
      let e = ft(t).toLowerCase();
      return mt[e] || "";
    }
    function gt(t) {
      return t.split(/,/)[1];
    }
    function E(t) {
      return t.search(/^(data:)/) !== -1;
    }
    function C(t, e) {
      return `data:${e};base64,${t}`;
    }
    async function H(t, e, r) {
      let n = await fetch(t, e);
      if (n.status === 404) throw new Error(`Resource "${n.url}" not found`);
      let s = await n.blob();
      return new Promise((i, o) => {
        let a = new FileReader();
        ((a.onerror = o),
          (a.onloadend = () => {
            try {
              i(r({ res: n, result: a.result }));
            } catch (l) {
              o(l);
            }
          }),
          a.readAsDataURL(s));
      });
    }
    var R = {};
    function ht(t, e, r) {
      let n = t.replace(/\?.*/, "");
      return (
        r && (n = t),
        /ttf|otf|eot|woff2?/i.test(n) && (n = n.replace(/.*\//, "")),
        e ? `[${e}]${n}` : n
      );
    }
    async function y(t, e, r) {
      let n = ht(t, e, r.includeQueryParams);
      if (R[n] != null) return R[n];
      r.cacheBust && (t += (/\?/.test(t) ? "&" : "?") + new Date().getTime());
      let s;
      try {
        let i = await H(
          t,
          r.fetchRequestInit,
          ({ res: o, result: a }) => (e || (e = o.headers.get("Content-Type") || ""), gt(a)),
        );
        s = C(i, e);
      } catch (i) {
        s = r.imagePlaceholder || "";
        let o = `Failed to fetch resource: ${t}`;
        (i && (o = typeof i == "string" ? i : i.message), o && console.warn(o));
      }
      return ((R[n] = s), s);
    }
    async function pt(t) {
      let e = t.toDataURL();
      return e === "data:," ? t.cloneNode(!1) : p(e);
    }
    async function dt(t, e) {
      if (t.currentSrc) {
        let i = document.createElement("canvas"),
          o = i.getContext("2d");
        ((i.width = t.clientWidth),
          (i.height = t.clientHeight),
          o?.drawImage(t, 0, 0, i.width, i.height));
        let a = i.toDataURL();
        return p(a);
      }
      let r = t.poster,
        n = d(r),
        s = await y(r, n, e);
      return p(s);
    }
    async function yt(t, e) {
      try {
        if (t?.contentDocument?.body) return await S(t.contentDocument.body, e, !0);
      } catch {}
      return t.cloneNode(!1);
    }
    async function Tt(t, e) {
      return c(t, HTMLCanvasElement)
        ? pt(t)
        : c(t, HTMLVideoElement)
          ? dt(t, e)
          : c(t, HTMLIFrameElement)
            ? yt(t, e)
            : t.cloneNode(W(t));
    }
    var Et = (t) => t.tagName != null && t.tagName.toUpperCase() === "SLOT",
      W = (t) => t.tagName != null && t.tagName.toUpperCase() === "SVG";
    async function St(t, e, r) {
      if (W(e)) return e;
      let n = [];
      return (
        Et(t) && t.assignedNodes
          ? (n = m(t.assignedNodes()))
          : c(t, HTMLIFrameElement) && t.contentDocument?.body
            ? (n = m(t.contentDocument.body.childNodes))
            : (n = m((t.shadowRoot ?? t).childNodes)),
        n.length === 0 ||
          c(t, HTMLVideoElement) ||
          (await n.reduce(
            (s, i) =>
              s
                .then(() => S(i, r))
                .then((o) => {
                  o && e.appendChild(o);
                }),
            Promise.resolve(),
          )),
        e
      );
    }
    function wt(t, e, r) {
      let n = e.style;
      if (!n) return;
      let s = window.getComputedStyle(t);
      s.cssText
        ? ((n.cssText = s.cssText), (n.transformOrigin = s.transformOrigin))
        : x(r).forEach((i) => {
            let o = s.getPropertyValue(i);
            (i === "font-size" &&
              o.endsWith("px") &&
              (o = `${Math.floor(parseFloat(o.substring(0, o.length - 2))) - 0.1}px`),
              c(t, HTMLIFrameElement) && i === "display" && o === "inline" && (o = "block"),
              i === "d" && e.getAttribute("d") && (o = `path(${e.getAttribute("d")})`),
              n.setProperty(i, o, s.getPropertyPriority(i)));
          });
    }
    function xt(t, e) {
      (c(t, HTMLTextAreaElement) && (e.innerHTML = t.value),
        c(t, HTMLInputElement) && e.setAttribute("value", t.value));
    }
    function bt(t, e) {
      if (c(t, HTMLSelectElement)) {
        let n = Array.from(e.children).find((s) => t.value === s.getAttribute("value"));
        n && n.setAttribute("selected", "");
      }
    }
    function Lt(t, e, r) {
      return (c(e, Element) && (wt(t, e, r), V(t, e, r), xt(t, e), bt(t, e)), e);
    }
    async function Mt(t, e) {
      let r = t.querySelectorAll ? t.querySelectorAll("use") : [];
      if (r.length === 0) return t;
      let n = {};
      for (let i = 0; i < r.length; i++) {
        let a = r[i].getAttribute("xlink:href");
        if (a) {
          let l = t.querySelector(a),
            f = document.querySelector(a);
          !l && f && !n[a] && (n[a] = await S(f, e, !0));
        }
      }
      let s = Object.values(n);
      if (s.length) {
        let i = "http://www.w3.org/1999/xhtml",
          o = document.createElementNS(i, "svg");
        (o.setAttribute("xmlns", i),
          (o.style.position = "absolute"),
          (o.style.width = "0"),
          (o.style.height = "0"),
          (o.style.overflow = "hidden"),
          (o.style.display = "none"));
        let a = document.createElementNS(i, "defs");
        o.appendChild(a);
        for (let l = 0; l < s.length; l++) a.appendChild(s[l]);
        t.appendChild(o);
      }
      return t;
    }
    async function S(t, e, r) {
      return !r && e.filter && !e.filter(t)
        ? null
        : Promise.resolve(t)
            .then((n) => Tt(n, e))
            .then((n) => St(t, n, e))
            .then((n) => Lt(t, n, e))
            .then((n) => Mt(n, e));
    }
    var q = /url\((['"]?)([^'"]+?)\1\)/g,
      Pt = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,
      Rt = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
    function Ct(t) {
      let e = t.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
      return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`, "g");
    }
    function Ht(t) {
      let e = [];
      return (t.replace(q, (r, n, s) => (e.push(s), r)), e.filter((r) => !E(r)));
    }
    async function Ot(t, e, r, n, s) {
      try {
        let i = r ? $(e, r) : e,
          o = d(e),
          a;
        if (s) {
          let l = await s(i);
          a = C(l, o);
        } else a = await y(i, o, n);
        return t.replace(Ct(e), `$1${a}$3`);
      } catch {}
      return t;
    }
    function It(t, { preferredFontFormat: e }) {
      return e
        ? t.replace(Rt, (r) => {
            for (;;) {
              let [n, , s] = Pt.exec(r) || [];
              if (!s) return "";
              if (s === e) return `src: ${n};`;
            }
          })
        : t;
    }
    function O(t) {
      return t.search(q) !== -1;
    }
    async function b(t, e, r) {
      if (!O(t)) return t;
      let n = It(t, r);
      return Ht(n).reduce((i, o) => i.then((a) => Ot(a, o, e, r)), Promise.resolve(n));
    }
    async function T(t, e, r) {
      let n = e.style?.getPropertyValue(t);
      if (n) {
        let s = await b(n, null, r);
        return (e.style.setProperty(t, s, e.style.getPropertyPriority(t)), !0);
      }
      return !1;
    }
    async function $t(t, e) {
      ((await T("background", t, e)) || (await T("background-image", t, e)),
        (await T("mask", t, e)) ||
          (await T("-webkit-mask", t, e)) ||
          (await T("mask-image", t, e)) ||
          (await T("-webkit-mask-image", t, e)));
    }
    async function Dt(t, e) {
      let r = c(t, HTMLImageElement);
      if (!(r && !E(t.src)) && !(c(t, SVGImageElement) && !E(t.href.baseVal))) return;
      let n = r ? t.src : t.href.baseVal,
        s = await y(n, d(n), e);
      await new Promise((i, o) => {
        ((t.onload = i),
          (t.onerror = e.onImageErrorHandler
            ? (...l) => {
                try {
                  i(e.onImageErrorHandler(...l));
                } catch (f) {
                  o(f);
                }
              }
            : o));
        let a = t;
        (a.decode && (a.decode = i),
          a.loading === "lazy" && (a.loading = "eager"),
          r ? ((t.srcset = ""), (t.src = s)) : (t.href.baseVal = s));
      });
    }
    async function Ft(t, e) {
      let n = m(t.childNodes).map((s) => I(s, e));
      await Promise.all(n).then(() => t);
    }
    async function I(t, e) {
      c(t, Element) && (await $t(t, e), await Dt(t, e), await Ft(t, e));
    }
    function G(t, e) {
      let { style: r } = t;
      (e.backgroundColor && (r.backgroundColor = e.backgroundColor),
        e.width && (r.width = `${e.width}px`),
        e.height && (r.height = `${e.height}px`));
      let n = e.style;
      return (
        n != null &&
          Object.keys(n).forEach((s) => {
            r[s] = n[s];
          }),
        t
      );
    }
    var j = {};
    async function _(t) {
      let e = j[t];
      if (e != null) return e;
      let n = await (await fetch(t)).text();
      return ((e = { url: t, cssText: n }), (j[t] = e), e);
    }
    async function z(t, e) {
      let r = t.cssText,
        n = /url\(["']?([^"')]+)["']?\)/g,
        i = (r.match(/url\([^)]+\)/g) || []).map(async (o) => {
          let a = o.replace(n, "$1");
          return (
            a.startsWith("https://") || (a = new URL(a, t.url).href),
            H(a, e.fetchRequestInit, ({ result: l }) => ((r = r.replace(o, `url(${l})`)), [o, l]))
          );
        });
      return Promise.all(i).then(() => r);
    }
    function X(t) {
      if (t == null) return [];
      let e = [],
        r = /(\/\*[\s\S]*?\*\/)/gi,
        n = t.replace(r, ""),
        s = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
      for (;;) {
        let l = s.exec(n);
        if (l === null) break;
        e.push(l[0]);
      }
      n = n.replace(s, "");
      let i = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,
        o =
          "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",
        a = new RegExp(o, "gi");
      for (;;) {
        let l = i.exec(n);
        if (l === null) {
          if (((l = a.exec(n)), l === null)) break;
          i.lastIndex = a.lastIndex;
        } else a.lastIndex = i.lastIndex;
        e.push(l[0]);
      }
      return e;
    }
    async function At(t, e) {
      let r = [],
        n = [];
      return (
        t.forEach((s) => {
          if ("cssRules" in s)
            try {
              m(s.cssRules || []).forEach((i, o) => {
                if (i.type === CSSRule.IMPORT_RULE) {
                  let a = o + 1,
                    l = i.href,
                    f = _(l)
                      .then((g) => z(g, e))
                      .then((g) =>
                        X(g).forEach((L) => {
                          try {
                            s.insertRule(L, L.startsWith("@import") ? (a += 1) : s.cssRules.length);
                          } catch (Z) {
                            console.error("Error inserting rule from remote css", { rule: L, error: Z });
                          }
                        }),
                      )
                      .catch((g) => {
                        console.error("Error loading remote css", g.toString());
                      });
                  n.push(f);
                }
              });
            } catch (i) {
              let o = t.find((a) => a.href == null) || document.styleSheets[0];
              (s.href != null &&
                n.push(
                  _(s.href)
                    .then((a) => z(a, e))
                    .then((a) =>
                      X(a).forEach((l) => {
                        o.insertRule(l, o.cssRules.length);
                      }),
                    )
                    .catch((a) => {
                      console.error("Error loading remote stylesheet", a);
                    }),
                ),
                console.error("Error inlining remote css file", i));
            }
        }),
        Promise.all(n).then(
          () => (
            t.forEach((s) => {
              if ("cssRules" in s)
                try {
                  m(s.cssRules || []).forEach((i) => {
                    r.push(i);
                  });
                } catch (i) {
                  console.error(`Error while reading CSS rules from ${s.href}`, i);
                }
            }),
            r
          ),
        )
      );
    }
    function Ut(t) {
      return t
        .filter((e) => e.type === CSSRule.FONT_FACE_RULE)
        .filter((e) => O(e.style.getPropertyValue("src")));
    }
    async function kt(t, e) {
      if (t.ownerDocument == null) throw new Error("Provided element is not within a Document");
      let r = m(t.ownerDocument.styleSheets),
        n = await At(r, e);
      return Ut(n);
    }
    function J(t) {
      return t.trim().replace(/["']/g, "");
    }
    function Vt(t) {
      let e = new Set();
      function r(n) {
        ((n.style.fontFamily || getComputedStyle(n).fontFamily).split(",").forEach((i) => {
          e.add(J(i));
        }),
          Array.from(n.children).forEach((i) => {
            i instanceof HTMLElement && r(i);
          }));
      }
      return (r(t), e);
    }
    async function K(t, e) {
      let r = await kt(t, e),
        n = Vt(t);
      return (
        await Promise.all(
          r
            .filter((i) => n.has(J(i.style.fontFamily)))
            .map((i) => {
              let o = i.parentStyleSheet ? i.parentStyleSheet.href : null;
              return b(i.cssText, o, e);
            }),
        )
      ).join(`\n`);
    }
    async function Q(t, e) {
      let r = e.fontEmbedCSS != null ? e.fontEmbedCSS : e.skipFonts ? null : await K(t, e);
      if (r) {
        let n = document.createElement("style"),
          s = document.createTextNode(r);
        (n.appendChild(s), t.firstChild ? t.insertBefore(n, t.firstChild) : t.appendChild(n));
      }
    }
    async function vt(t, e = {}) {
      let { width: r, height: n } = P(t, e),
        s = await S(t, e, !0);
      return (await Q(s, e), await I(s, e), G(s, e), await U(s, r, n));
    }
    async function Y(t, e = {}) {
      let { width: r, height: n } = P(t, e),
        s = await vt(t, e),
        i = await p(s),
        o = document.createElement("canvas"),
        a = o.getContext("2d"),
        l = e.pixelRatio || F(),
        f = e.canvasWidth || r,
        g = e.canvasHeight || n;
      return (
        (o.width = f * l),
        (o.height = g * l),
        e.skipAutoScale || A(o),
        (o.style.width = `${f}`),
        (o.style.height = `${g}`),
        e.backgroundColor && ((a.fillStyle = e.backgroundColor), a.fillRect(0, 0, o.width, o.height)),
        a.drawImage(i, 0, 0, o.width, o.height),
        o
      );
    }
    return st(Bt);
  })();

  let loading;
  async function paper(canvas,style) {
    const dark=style===1;
    if (!window.posterArt) {
      loading ||= new Promise((resolve,reject)=>{
        const tag=document.createElement("script");
        tag.onload=resolve; tag.onerror=reject;
        tag.src="assets/poster-art.js"; document.head.append(tag);
      });
      await loading;
    }
    const bg=new Image();
    bg.src=posterArt[dark?"ink":style===2?"teal":"parchment"];
    await bg.decode();
    const w=canvas.width,h=canvas.height,ctx=canvas.getContext("2d");
    ctx.save();
    ctx.globalCompositeOperation="destination-over";
    ctx.strokeStyle=dark?"#dabc80":"#b7925a";
    ctx.lineWidth=3;ctx.strokeRect(31,31,w-62,h-62);
    ctx.fillStyle=dark?"#10151dbc":style===2?"#fffdf7ad":"#fffdf6d2";
    ctx.fillRect(0,0,w,h);
    if(style!==3){
      const scale=Math.max(w/bg.width,h/bg.height);
      ctx.drawImage(bg,(w-bg.width*scale)/2,0,bg.width*scale,bg.height*scale);
    }
    ctx.fillStyle=dark?"#121212":"#fffcf4";ctx.fillRect(0,0,w,h);
    ctx.restore();
    if(/^https?:$/.test(location.protocol)&&!["localhost","127.0.0.1","[::1]"].includes(location.hostname)){
      const qr=await GuanlanQR.toCanvas(location.origin+location.pathname,{width:178});
      ctx.drawImage(qr,(w-178)/2,h-303);
    }
  }
  const dialog = document.getElementById("poster30"),
    img = dialog.querySelector("img"),
    link = dialog.querySelector("a"),
    status = dialog.querySelector("[role=status]");
  const svg =
    '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="14.5" cy="7.5" r="1.7"/><path d="m4 16 5-6 6 7 2-3 3 3M7 19h10"/></svg>';
  const day = (d = new Date()) =>
    [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((v) => String(v).padStart(2, "0")).join("-");
  const texts = (parent, query) =>
    Array.from(parent.querySelectorAll(query), (x) => x.textContent.trim());
  let ticket = 0;
  function clear() {
    ticket++;
    img.hidden = link.hidden = true;
    img.removeAttribute("src");
    link.removeAttribute("href");
    status.textContent = "";
  }
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.addEventListener("close", () => {
    if (!dialog.open) clear();
  });
  dialog.onclick = (e) => {
    const r = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      dialog.close();
  };
  function add(host, title, date, paint, first = false) {
    host.querySelector(".p30-btn")?.remove();
    const btn = document.createElement("button");
    btn.className = "action27 p30-btn";
    btn.type = "button";
    btn.innerHTML = svg + "生成海报";
    btn.onclick = () => {
      const spec = typeof title === "function" ? title() : { title: title, date: date, paint: paint };
      return preview(spec.title, spec.date, spec.paint, spec.en);
    };
    if (first) host.prepend(btn);
    else if (host.classList.contains("copy27")) host.firstElementChild.after(btn);
    else host.append(btn);
  }
  function div(parent, text, css = "") {
    const node = document.createElement("div");
    node.style.cssText = "box-sizing:border-box;min-width:0;overflow-wrap:anywhere;" + css;
    node.textContent = text;
    parent.append(node);
    return node;
  }
  async function preview(title, date, paint, enBone = false) {

    const picker=document.getElementById("printStyle"),privacy=document.getElementById("noIdentity");
    const style=Number(picker.value),hide=privacy.checked;
    picker.onchange=privacy.onchange=()=>preview(title,date,paint,enBone);
    clear();
    const current = ticket;
    status.textContent = "正在生成海报…";
    if(!dialog.open)dialog.showModal();
    const stage = div(
      document.body,
      "",
      "position:fixed;left:-5000px;top:0;pointer-events:none;width:540px",
    );
    stage.setAttribute("aria-hidden", "true");
    try {
      const theme = document.body.dataset.theme,
        dark = style===1,
        cool = style===2;
      const red = dark ? "#f3aa83" : "#a5382a",
        ink = dark ? "#f5e7cd" : "#1e3436",
        muted = dark ? "#d2bea0" : "#695942",
        rule = "1px solid " + (dark ? "#887554" : "#bea77d"),
        song = '"KaiTi","STKaiti","Kaiti SC","Songti SC","SimSun",serif';
      const page = div(
        stage,
        "",
        'width:540px;padding:44px 49px 30px;text-align:center;font:20px/1.55 "Microsoft YaHei","PingFang SC",sans-serif;letter-spacing:0;color:' +
          ink +
          ";background:transparent;-webkit-text-size-adjust:none;text-size-adjust:none",
      );
      const script = (size, color = ink) =>
        "font:bold " + size + "px/1.23 " + song + ";color:" + color + ";";
      div(
        page,
        enBone ? "Chinese Divination" : "观澜阁",
        script(23, red) + "letter-spacing:5px;padding-left:5px",
      );
      div(
        page,
        title,
        enBone
          ? script(39) + "padding:14px 0 6px"
          : script(51) + "letter-spacing:8px;padding:14px 0 6px 8px",
      );
      div(page, hide?"":date, "font-size:19px;letter-spacing:1px;color:" + muted);
      const body = div(
        page,
        "",
        "display:flex;flex-direction:column;justify-content:space-evenly;gap:16px;min-height:362px;margin-top:23px;padding:17px 0;border-top:" +
          rule +
          ";border-bottom:" +
          rule,
      );
      const caption = (s) => div(body, s, "font-size:20px;color:" + muted),
        main = (s, size = 36) => div(body, s, script(size, red) + "letter-spacing:2px"),
        grid = (items, count, fn) => {
          const g = div(
            body,
            "",
            "display:grid;grid-template-columns:repeat(" + count + ",minmax(0,1fr));row-gap:12px",
          );
          items.forEach((v, i) =>
            fn(div(g, "", "padding:3px 4px;" + (i % count ? "border-left:" + rule : "")), v, i),
          );
        },
        label = (to, v) => div(to, v, "font-size:18px;color:" + muted),
        cols = (items) =>
          grid(items, items.length, (cell, [name, value]) => {
            label(cell, name);
            div(cell, value, script(String(value).length >= 4 ? 23 : 29) + "margin-top:5px");
          }),
        list = (items) => {
          const g = div(body, "");
          items.forEach(([name, value]) => {
            const row = div(
              g,
              "",
              "display:flex;align-items:center;text-align:left;gap:14px;margin:6px 0",
            );
            div(row, name, "flex:0 0 108px;text-align:right;color:" + red);
            div(row, value, "flex:1");
          });
        };
      paint({
        body: body,
        red: red,
        muted: muted,
        ink: ink,
        rule: rule,
        script: script,
        caption: caption,
        main: main,
        grid: grid,
        cols: cols,
        list: list,
        label: label,
      });
      div(
        page,
        enBone ? "For cultural interest only" : "仅供民俗文化交流与娱乐参考",
        "margin-top:173px;font-size:16px;letter-spacing:3px;color:" + muted,
      );

      if(hide){
        const terms=[...document.querySelectorAll('input[id$="-name"],input[id$="-city"],#name-input,#hp26 input[name$="name"],#hp26 input[name$="city"]')].map(i=>i.value.trim()).filter(Boolean);
        const visitor=loadProfile();
        if(visitor)terms.push(visitor.name,visitor.city);
        const walker=document.createTreeWalker(page,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
          const node=walker.currentNode;
          for(const v of terms.filter(Boolean)) node.data=node.data.replaceAll(v,"••");
          node.data=node.data.replace(/(?:19|20)\d\d[-年/.]\d{1,2}[-月/.]\d{1,2}日?/g,"•••");
        }
      }
      if(style===6)page.style.paddingTop="185px";
      if(style===4)page.style.paddingTop="86px";
      const raw=Math.ceil(page.getBoundingClientRect().height);
      const height=style===5?720:style===6?1170:style===4?960:raw;
      if(raw>height){page.style.transformOrigin='top center';page.style.transform='scale('+(height/raw)+')'}
      else page.style.minHeight=height+"px";
      const canvas = await raster30.toCanvas(page, {
        width: 540,
        height: height,
        pixelRatio: 2,
        skipFonts: true,
      });
      if (!dialog.open || ticket !== current) return;
      await paper(canvas, style);if(ticket!==current)return;
      const png = canvas.toDataURL("image/png");
      if (!png.startsWith("data:image/png;base64,")) throw Error();
      img.alt = title + (enBone ? " poster, " : "海报，") + (hide?"":date);
      img.src = png;
      await img.decode();
      if (!dialog.open || ticket !== current) return;
      link.download =
        (enBone ? "Chinese-Divination-" : "观澜阁-") + title + "-" + (hide?"":date.slice(0,10)) + ".png";
      link.href = png;
      status.textContent = "";
      img.hidden = link.hidden = false;
    } catch {
      if (ticket === current) status.textContent = "海报生成失败，请关闭后重试。";
    } finally {
      stage.remove();
    }
  }
  function zi(host, c, date, root) {
    add(host, () => c.deep38.poster(date));
  }
  function fortune(host, d, u, score, num, dir, gui, color, time, core) {
    add(
      host,
      "每日运势",
      day(d) + (u ? " · 三柱估算" : ""),
      ({ caption: caption, main: main, cols: cols, list: list }) => {
        main(score + " 分", 54);
        cols([
          ["幸运数字", num],
          ["幸运方位", dir],
          ["贵人方位", gui],
        ]);
        list([
          ["幸运颜色", color],
          ["最强时刻", time],
        ]);
        caption(core);
      },
      true,
    );
  }
  function daily(host, d) {
    const [head, summary] = Array.from(host.childNodes)
      .filter((x) => x.nodeName !== "BR")
      .map((x) => x.textContent);
    const calendar = document.getElementById("tb-gz").textContent;
    const yi = document.getElementById("tb-yi").textContent,
      ji = document.getElementById("tb-ji").textContent;
    add(host, "每日运势", day(d), ({ main: main, caption: caption, list: list }) => {
      main(head, head.length > 16 ? 23 : 30);
      caption(summary);
      caption(calendar);
      list([
        ["宜", yi],
        ["忌", ji],
      ]);
    });
  }
  return { zi: zi, fortune: fortune, daily: daily, add: add };
})();
