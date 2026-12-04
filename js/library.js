/* 剧目手册交互：剧目胶囊切换 + 看点清单勾选 + 看毕印章（双语） */
(function () {
  "use strict";

  function lang() {
    return document.documentElement.getAttribute("lang-state") === "en" ? "en" : "zh";
  }

  /* 读取元素内当前语言的文本（zh-only / en-only 结构） */
  function visibleText(el) {
    if (!el) return "";
    var spans = el.querySelectorAll(".zh-only,.en-only");
    if (!spans.length) return el.textContent.trim();
    var out = [];
    spans.forEach(function (s) {
      var isZh = s.classList.contains("zh-only");
      if ((lang() === "zh") === isZh) out.push(s.textContent.trim());
    });
    return out.join(" ");
  }

  /* 剧目快速切换（顶部胶囊） */
  var tabs = document.querySelectorAll(".play-tab");
  var cards = document.querySelectorAll(".play-card");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
      t.classList.add("on");
      t.setAttribute("aria-pressed", "true");
      var id = t.getAttribute("data-play");
      cards.forEach(function (c) {
        if (c.id === id) {
          c.hidden = false;
          c.classList.remove("fade-swap");
          void c.offsetWidth;
          c.classList.add("fade-swap");
        } else { c.hidden = true; }
      });
      window.flash(visibleText(t) + " ✓");
    });
  });

  /* 看点清单：勾选 + 进度 + 集齐盖章 */
  var lists = document.querySelectorAll(".watch-list");
  lists.forEach(function (ul) {
    var items = ul.querySelectorAll("li");
    items.forEach(function (li) {
      li.setAttribute("role", "checkbox");
      li.setAttribute("aria-checked", "false");
      li.setAttribute("tabindex", "0");
      function refresh() {
        var done = ul.querySelectorAll("li.done").length;
        var bar = ul.parentElement.querySelector(".watch-bar");
        if (bar) {
          bar.style.width = (done / items.length * 100) + "%";
          bar.parentElement.setAttribute("data-done", done + "/" + items.length);
        }
        return done;
      }
      function toggle() {
        li.classList.toggle("done");
        li.setAttribute("aria-checked", li.classList.contains("done") ? "true" : "false");
        var done = refresh();
        if (done === items.length) {
          var seal = ul.closest(".play-card").querySelector(".read-seal");
          if (seal && !seal.classList.contains("shown")) {
            seal.classList.add("shown");
            window.flash(visibleText(ul.closest(".play-card").querySelector(".play-head h2")) + " 🎫");
          }
        }
      }
      li.addEventListener("click", toggle);
      li.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } });
      li.addEventListener("animationend", function () { refresh(); });
    });
    /* 初始进度显示 0/n */
    (function () {
      var bar = ul.parentElement.querySelector(".watch-bar");
      var items = ul.querySelectorAll("li");
      if (bar) { bar.parentElement.setAttribute("data-done", "0/" + items.length); }
    })();
  });
})();
