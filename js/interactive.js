/* ============================================================
   戏境重读 · 全局交互脚本（全新编写）
   i18n 切换 / 涟漪 / 滚动浮现 / 页面过渡 / 提示条
   ============================================================ */
(function () {
  "use strict";

  /* ---------- i18n ---------- */
  var I18N = {
    zh: {
      nav_home: "首页", nav_first: "三分钟入门", nav_lib: "剧目手册",
      nav_ch: "京剧六章", nav_ws: "问答工坊",
      brand_sub: "看懂第一场京剧",
      tab_bawang: "一出 · 霸王别姬", tab_muguiying: "二出 · 穆桂英挂帅", tab_sanchakou: "三出 · 三岔口",
      qa_ask: "提问",
      hint: "点击右上角 EN 可切换英文版 / Click EN for English version"
    },
    en: {
      nav_home: "Home", nav_first: "3-Min Start", nav_lib: "Play Guide",
      nav_ch: "Six Chapters", nav_ws: "Q&A Studio",
      brand_sub: "Understand your first Peking Opera",
      tab_bawang: "I · Farewell My Concubine", tab_muguiying: "II · Mu Guiying Takes Command", tab_sanchakou: "III · At the Crossroads",
      qa_ask: "Ask",
      hint: "Click 中 to switch back to Chinese"
    }
  };

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "zh-CN");
    document.documentElement.setAttribute("lang-state", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var dict = I18N[lang];
      if (dict && dict[key]) { el.textContent = dict[key]; }
    });
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("reread-lang", lang); } catch (e) {}
    var flash = document.querySelector(".flash");
    if (flash) {
      flash.textContent = lang === "en" ? "English mode · 点击“中”可切回中文" : "中文模式 · Click EN for English";
      flash.classList.add("show");
      setTimeout(function () { flash.classList.remove("show"); }, 1900);
    }
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function buildLangToggle() {
    var nav = document.querySelector(".site-top nav ul") || document.querySelector(".site-top-inner");
    if (!nav || document.querySelector(".lang-toggle")) return;
    var li = document.createElement("li");
    li.className = "lang-li";
    li.style.marginLeft = "10px";
    li.innerHTML = '<div class="lang-toggle" role="group" aria-label="Language / 语言">' +
      '<button type="button" data-lang="zh">中</button>' +
      '<button type="button" data-lang="en">EN</button></div>';
    nav.appendChild(li);
    li.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------- 涟漪 ---------- */
  function addRipple(e) {
    var t = e.currentTarget;
    var r = t.getBoundingClientRect();
    var d = Math.max(r.width, r.height) * 0.42;
    var s = document.createElement("span");
    s.className = "ripple";
    s.style.width = s.style.height = d + "px";
    s.style.left = (e.clientX - r.left - d / 2) + "px";
    s.style.top = (e.clientY - r.top - d / 2) + "px";
    t.appendChild(s);
    setTimeout(function () { s.remove(); }, 600);
  }

  /* ---------- 滚动浮现 ---------- */
  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 通用提示条 ---------- */
  function ensureFlash() {
    if (document.querySelector(".flash")) return;
    var f = document.createElement("div");
    f.className = "flash";
    document.body.appendChild(f);
  }

  window.flash = function (text) {
    ensureFlash();
    var f = document.querySelector(".flash");
    f.textContent = text;
    f.classList.add("show");
    setTimeout(function () { f.classList.remove("show"); }, 1800);
  };

  /* ---------- 离场链接过渡 ---------- */
  function setupLinkFade() {
    document.querySelectorAll('a[href$=".html"]').forEach(function (a) {
      if (a.target === "_blank") return;
      a.addEventListener("click", function (e) {
        var href = a.getAttribute("href");
        if (!href || href.startsWith("#") || href.startsWith("http")) return;
        e.preventDefault();
        document.body.style.transition = "opacity .18s";
        document.body.style.opacity = "0.25";
        setTimeout(function () { window.location.href = href; }, 180);
      });
    });
  }

  /* ---------- init ---------- */
  function init() {
    document.body.classList.add("page-anim");
    buildLangToggle();
    setupReveal();
    setupLinkFade();
    document.querySelectorAll(".btn,.cut-card,.route-card,.quiz-opts button,.agent-steps li,.play-tab,.play-card a").forEach(function (el) {
      el.addEventListener("click", addRipple);
    });
    var saved = "zh";
    try { saved = localStorage.getItem("reread-lang") || "zh"; } catch (e) {}
    applyLang(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }

  window.RereadI18n = { applyLang: applyLang, I18N: I18N };
})();
