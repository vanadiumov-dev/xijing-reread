/* 工坊本地问答：直连本地检索接口，仅展示真实结果；双语 + 加载动效 + 翻面卡 */
(function () {
  "use strict";
  var API = "http://127.0.0.1:8000/api/v1/knowledge/search";
  var statusEl = document.getElementById("qa-status");
  var form = document.getElementById("qa-form");
  var input = document.getElementById("qa-input");
  var answerEl = document.getElementById("qa-answer");
  var askBtn = form ? form.querySelector("button[type=submit]") : null;
  var available = false;
  var lastStatusKey = "checking";

  /* ---------- 双语文案 ---------- */
  var L = {
    zh: {
      checking: "正在检查本地服务…",
      ready: "本地检索服务已就绪（12 份来源 / 35 个片段）。",
      connectedNoHit: "本地服务已连接，但本次未命中片段；可先翻上方示例卡。",
      offline: "现场问答区离线中——示例问答与数字戏台不受影响。",
      searching: "检索中…",
      noHit: "知识库未命中这个问题：如实回答“资料不足”，不编造。",
      noHitStatus: "服务在位；本次无命中（如实反馈，不是故障）。",
      okStatus: "服务就绪。",
      offlineRetry: "现场问答区离线中——稍后再试。",
      ask: "提问",
      ph: "例如：京剧武生的服饰有什么特点？",
      qPrefix: "问：",
      citeA: "本次检索到 ",
      citeB: " 条真实片段（每条都可回知识库核对）",
      fragA: "命中片段【", fragB: "】向量分 ", fragC: "：",
      flipHint: "翻面看依据"
    },
    en: {
      checking: "Checking the local service…",
      ready: "Local retrieval service ready (12 sources / 35 segments).",
      connectedNoHit: "Local service connected, but no segment hit this time; try the sample cards above.",
      offline: "Live Q&A is offline — the sample cards and digital stage are unaffected.",
      searching: "Searching…",
      noHit: "No match in the knowledge base: honest answer — “not enough data”, no fabrication.",
      noHitStatus: "Service up; no hit this time (honest feedback, not a failure).",
      okStatus: "Service ready.",
      offlineRetry: "Live Q&A is offline — try again later.",
      ask: "Ask",
      ph: "e.g. What distinguishes a wusheng's costume?",
      qPrefix: "Q: ",
      citeA: "Retrieved ",
      citeB: " real segments (each verifiable in the knowledge base)",
      fragA: "Hit segment [", fragB: "] vector ", fragC: ": ",
      flipHint: "Flip for sources"
    }
  };
  function lang() {
    return document.documentElement.getAttribute("lang-state") === "en" ? "en" : "zh";
  }
  function t(key) { return L[lang()][key] || L.zh[key] || ""; }

  function setStatus(key, tone, keepKey) {
    lastStatusKey = keepKey || key;
    statusEl.textContent = t(key);
    statusEl.style.color = tone || "";
  }
  function refreshLangUI() {
    if (input) { input.placeholder = t("ph"); }
    if (askBtn && !askBtn.classList.contains("loading")) {
      askBtn.textContent = t("ask");
    }
    setStatus(lastStatusKey);
  }

  /* ---------- 翻面卡 ---------- */
  document.querySelectorAll(".flip").forEach(function (card) {
    function flip() {
      card.classList.toggle("on");
      card.setAttribute("aria-pressed", card.classList.contains("on") ? "true" : "false");
      window.flash(t("flipHint"));
    }
    card.addEventListener("click", flip);
    card.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
    });
  });

  /* ---------- 探测本地检索服务 ---------- */
  function probe() {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ question: "京剧的行当有哪些分类？", topK: 1 })
    })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (data) {
        if (data && data.evidence && data.evidence.length) {
          available = true;
          setStatus("ready", "#265740");
        } else {
          setStatus("connectedNoHit");
        }
      })
      .catch(function () {
        setStatus("offline");
      });
  }

  /* ---------- 提问 ---------- */
  function render(q, evidence) {
    var box = document.createElement("div");
    box.className = "ok";
    var p = document.createElement("p");
    p.textContent = t("qPrefix") + q;
    p.style.fontWeight = "700";
    p.style.color = "var(--vermilion-2)";
    box.appendChild(p);
    evidence.forEach(function (e) {
      var li = document.createElement("p");
      li.textContent = t("fragA") + e.sourceId + " / " + e.sectionId + t("fragB") +
        (e.vectorScore ? Number(e.vectorScore).toFixed(3) : "-") + t("fragC") + (e.excerpt || "").slice(0, 90) + "…";
      li.style.fontSize = "13px";
      li.style.margin = "6px 0";
      box.appendChild(li);
    });
    var cites = document.createElement("p");
    cites.className = "cites";
    cites.textContent = t("citeA") + evidence.length + t("citeB");
    box.appendChild(cites);
    answerEl.replaceChildren(box);
  }

  function setLoading(on) {
    if (!askBtn) return;
    if (on) {
      askBtn.classList.add("loading");
      askBtn.innerHTML = '<span class="spin"></span>' + t("searching");
    } else {
      askBtn.classList.remove("loading");
      askBtn.textContent = t("ask");
    }
  }

  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = (input.value || "").trim();
      if (!q) { return; }
      answerEl.replaceChildren();
      var dots = document.createElement("div");
      dots.className = "dots-bounce";
      dots.setAttribute("role", "status");
      dots.innerHTML = "<i></i><i></i><i></i>";
      answerEl.appendChild(dots);
      setStatus("searching");
      setLoading(true);
      fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ question: q, topK: 3 })
      })
        .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
        .then(function (data) {
          setLoading(false);
          var evd = (data && data.evidence) || [];
          if (!evd.length) {
            answerEl.replaceChildren((function () {
              var d = document.createElement("div");
              d.className = "ok";
              d.textContent = t("noHit");
              return d;
            })());
            setStatus("noHitStatus");
          } else {
            render(q, evd);
            setStatus("okStatus", "#265740");
          }
        })
        .catch(function () {
          setLoading(false);
          setStatus("offlineRetry");
        });
    });
  }

  /* ---------- 语言切换联动 ---------- */
  document.addEventListener("langchange", refreshLangUI);
  refreshLangUI();
  probe();
})();
