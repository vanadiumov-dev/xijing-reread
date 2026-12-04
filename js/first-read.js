/* 三分钟入门交互（全新编写：双语数据 + 进度点 + 切换动画 + 盖章反馈） */
(function () {
  "use strict";

  var CUTS = {
    percussion: {
      zh: { title: "锣鼓：舞台的提示音",
        plain: "京剧的打击乐（武场）先替舞台建立速度和气势。人物出场前的锣鼓在告诉你“谁要来了”，节奏变化提示“重点在变”。",
        ev: "锣鼓与动作、场面转换、人物出场配合使用。",
        src: "依据：中国非遗网京剧条目（ihchina-jingju / accompaniment）",
        hint: "进剧场时听到这段，别急着翻手机——那是戏开场前给你的邀请。",
        q: "开场锣鼓最值得先听什么？",
        opts: ["节奏怎样建立气势", "音量是否始终一样", "演员说了多少字"],
        why: "先抓节奏的快慢和强弱，更容易理解舞台正在蓄势还是转折。" },
      en: { title: "Percussion: the stage's notification",
        plain: "The percussion section (wuchang) sets tempo and energy before anything else. Pre-entrance percussion tells you someone is coming; tempo shifts mark turning points.",
        ev: "Percussion coordinates with action, scene changes and entrances.",
        src: "Source: China ICH Network, Peking Opera entry (ihchina-jingju / accompaniment)",
        hint: "In the theater, don't reach for your phone when this plays — it's the show inviting you in.",
        q: "What's the best thing to listen for in the opening percussion?",
        opts: ["How rhythm builds momentum", "Whether volume stays constant", "How many words are spoken"],
        why: "Tempo and dynamics tell you whether the stage is gathering or turning." },
      image: "images/stage-full.png",
      cap: { zh: "古戏台数字场景：锣鼓响起前，舞台已经就位", en: "Digital stage: set before the percussion begins" },
      ok: 0
    },
    vocal: {
      zh: { title: "唱腔：声音先于字面",
        plain: "同一句唱，声音放慢、加重或突然收住都是情绪线索。京剧用西皮、二簧组织旋律——二簧舒缓凝重，西皮明快起伏。",
        ev: "西皮与二簧是京剧主要声腔。",
        src: "依据：中国非遗网京剧条目（ihchina-jingju / music）",
        hint: "听不出词？先听轻重缓急，情绪的轮廓比字面先到。",
        q: "第一次听唱段，最容易抓住的情绪线索是什么？",
        opts: ["轻重缓急", "服装价格", "舞台面积"],
        why: "轻重、速度和停顿是无需先懂唱词也能感受到的线索。" },
      en: { title: "Vocal style: sound before words",
        plain: "The same line, slowed, weighted or abruptly cut, carries emotion. Peking Opera uses xipi and erhuang melodies — erhuang relaxed and grave, xipi bright and rolling.",
        ev: "Xipi and erhuang are the main vocal systems.",
        src: "Source: China ICH Network (ihchina-jingju / music)",
        hint: "Can't catch the words? Dynamics arrive before meaning.",
        q: "What's the easiest emotional cue in a first listen?",
        opts: ["Dynamics and tempo", "Costume price", "Stage size"],
        why: "Dynamics and pauses are felt before lyrics are understood." },
      image: "images/stage-duliniang.png",
      cap: { zh: "杜丽娘数字造型：唱段的情绪先看身段与神态", en: "Du Liniang figure: emotion shows in bearing first" },
      ok: 0
    },
    figure: {
      zh: { title: "人物：没开口已经在说话",
        plain: "人物怎么站、怎么走、眼神看哪、身上穿的什么——手眼身法步已经在交代身份与状态。妆扮是人物的说明书：蟒袍=正式，靠=征战，褶子=日常。",
        ev: "服装与人物身份相关；蟒袍用于帝后高官正式场合。",
        src: "依据：国家京剧院服装问答（cnpoc-costume / mang）",
        hint: "下次看戏，人物一出场先做三问：什么谱式？什么主色？穿的什么？",
        q: "人物还没开口时，可以先看什么？",
        opts: ["站姿、眼神与装束", "网页地址", "视频文件名"],
        why: "身段、眼神与妆扮已经在建立人物状态。" },
      en: { title: "Figure: speaking before speech",
        plain: "How a figure stands, walks, where the gaze goes, what is worn — stance and costume already state identity. Costume is a spec sheet: python robe = formal, armor = battle, everyday robe = daily.",
        ev: "Costume maps to identity; python robes are for formal state occasions.",
        src: "Source: National Peking Opera Co. costume Q&A (cnpoc-costume / mang)",
        hint: "Next time, ask three questions at every entrance: what pattern? what dominant color? what garment?",
        q: "Before a character speaks, what can you read?",
        opts: ["Posture, gaze and costume", "The URL", "Filename"],
        why: "Bearing and costume already build character state." },
      image: "images/stage-zhouyu.png",
      cap: { zh: "周瑜数字造型：装束与站姿先行交代人物", en: "Zhou Yu figure: costume and stance speak first" },
      ok: 0
    },
    motion: {
      zh: { title: "动静：停下来是给你看",
        plain: "一套快动作后突然停住，那一停叫亮相——把人物的方向、力量、神态集中呈现给你。快与停的交替是舞台的视觉重音。",
        ev: "亮相在节奏节点突出造型、目光和力量方向。",
        src: "依据：福建省文旅厅行当问答（fujian-roles / system）",
        hint: "动的时候感受能量，停的时候看清人物——这就是看武戏的顺序。",
        q: "快速动作之后的停顿有什么作用？",
        opts: ["集中呈现人物状态", "说明视频卡住", "让演员忘记动作"],
        why: "静态亮相形成视觉重音，帮你看清人物。" },
      en: { title: "Motion & stillness: pauses are for you",
        plain: "After a fast sequence, the sudden stop — the liangxiang pose — concentrates direction, power and expression for you. Fast/still alternation is the stage's visual accent.",
        ev: "Poses highlight silhouette, gaze and force direction at rhythm nodes.",
        src: "Source: Fujian Culture & Tourism Q&A (fujian-roles / system)",
        hint: "Feel the energy in motion, see the figure in stillness — that's how to watch combat scenes.",
        q: "What does the pause after fast motion do?",
        opts: ["Concentrates the character's state", "Means the video froze", "The actor forgot the move"],
        why: "The still pose is a visual accent that clarifies the figure." },
      image: "images/stage-muguiying.png",
      cap: { zh: "刀马旦的亮相：靠旗、帅盔与身段的方向感", en: "Daomadan pose: flags, helmet and bearing" },
      ok: 0
    }
  };

  var ORDER = ["percussion", "vocal", "figure", "motion"];
  var current = "percussion";
  var lang = document.documentElement.getAttribute("lang-state") === "en" ? "en" : "zh";

  var els = {
    title: document.getElementById("cut-title"),
    plain: document.getElementById("cut-plain"),
    evText: document.getElementById("cut-ev-text"),
    src: document.getElementById("cut-src"),
    image: document.getElementById("cut-image"),
    cap: document.getElementById("cut-cap-text") || document.getElementById("cut-cap"),
    hint: document.getElementById("cut-hint"),
    q: document.getElementById("quiz-q"),
    opts: document.getElementById("quiz-opts"),
    result: document.getElementById("quiz-result"),
    dots: document.querySelectorAll("#cut-dots i")
  };

  function t(cut) { return CUTS[cut][lang]; }

  function render(key, animate) {
    var c = CUTS[key]; if (!c) return;
    current = key;
    var d = t(key);
    els.title.textContent = d.title;
    els.plain.textContent = d.plain;
    els.evText.textContent = d.ev + " ";
    els.src.textContent = d.src;
    els.image.src = c.image;
    els.image.alt = d.title;
    els.cap.textContent = lang === "en" ? c.cap.en : c.cap.zh;
    els.hint.textContent = d.hint;
    els.q.textContent = d.q;
    els.result.textContent = "";
    els.opts.innerHTML = "";
    d.opts.forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.addEventListener("click", function () {
        var right = i === c.ok;
        els.opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        b.classList.add(right ? "right" : "wrong");
        if (!right) { els.opts.children[c.ok].classList.add("right"); }
        var stamp = document.createElement("span");
        stamp.className = "stamp-pop";
        stamp.textContent = right ? "✓" : "↺";
        b.appendChild(stamp);
        els.result.textContent = (right ? (lang === "en" ? "Correct — " : "对，") : (lang === "en" ? "Not quite — " : "不全是——")) + d.why;
      });
      els.opts.appendChild(b);
    });
    ORDER.forEach(function (k, idx) {
      if (els.dots[idx]) { els.dots[idx].classList.toggle("on", k === key); }
    });
    document.querySelectorAll(".cut-card").forEach(function (card) {
      card.classList.toggle("on", card.getAttribute("data-cut") === key);
    });
    if (animate) {
      var body = document.querySelector(".read-body");
      var fig = document.querySelector(".read-visual");
      if (body) { body.classList.remove("fade-swap"); void body.offsetWidth; body.classList.add("fade-swap"); }
      if (fig) { fig.classList.remove("fade-swap"); void fig.offsetWidth; fig.classList.add("fade-swap"); }
    }
  }

  document.querySelectorAll(".cut-card").forEach(function (card) {
    card.addEventListener("click", function () { render(card.getAttribute("data-cut"), true); });
  });

  document.addEventListener("langchange", function (e) {
    lang = e.detail.lang === "en" ? "en" : "zh";
    render(current, true);
  });

  render("percussion", false);
})();
