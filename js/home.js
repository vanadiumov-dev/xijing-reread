/* 首页交互：观众类型测试 + 术语弹注 */
(function () {
  "use strict";
  var result = document.getElementById("pw-result");
  var goBtn = document.getElementById("pw-go");
  var opts = document.getElementById("pw-opts");

  if (opts) {
    opts.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        opts.querySelectorAll("button").forEach(function (x) { x.classList.remove("picked"); });
        b.classList.add("picked");
        var isEn = document.documentElement.getAttribute("lang-state") === "en";
        result.textContent = isEn ? b.getAttribute("data-msg-en") : b.getAttribute("data-msg-zh");
        result.classList.add("fade-swap");
        goBtn.hidden = false;
        goBtn.setAttribute("href", b.getAttribute("data-go"));
      });
    });
  }
})();
