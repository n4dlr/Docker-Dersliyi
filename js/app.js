/* Main application bootstrap — Mərhələ 6: Tam interaktiv dərslik */
(function () {
  "use strict";

  var DG = window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };
  var root = document.documentElement;
  var main = document.getElementById("main-content");
  var header = document.getElementById("app-header");
  var themeBtn = document.getElementById("btn-theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var themeIcon = document.getElementById("theme-icon");
  var focusBtn = document.getElementById("btn-focus-mode");
  var progressFill = document.getElementById("reading-progress-fill");
  var toastRegion = document.getElementById("toast-region");
  var backdrop = document.getElementById("backdrop");
  var tocSheet = document.getElementById("toc-sheet");
  var tocSheetLinks = document.getElementById("toc-sheet-links");
  var searchModal = document.getElementById("search-modal");
  var resetModal = document.getElementById("reset-modal");
  var shortcutsModal = document.getElementById("shortcuts-modal");
  var activeOverlay = null;
  var lastFocused = null;
  var selectedRefCmdId = null;
  var currentLessonId = null;

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function iconSvg(id, small) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", small ? "icon icon-sm" : "icon");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#" + id);
    svg.appendChild(use);
    return svg;
  }

  function showToast(msg, type) {
    var t = el("div", { class: "toast " + (type === "error" ? "toast--error" : "toast--success"), role: "status" }, msg);
    toastRegion.appendChild(t);
    window.setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3000);
  }

  function copyText(text, btn) {
    function markCopied() {
      showToast("Komanda kopyalandı", "success");
      if (btn) {
        var orig = btn.getAttribute("data-orig-label") || "Kopyala";
        btn.setAttribute("data-orig-label", orig);
        btn.classList.add("is-copied");
        btn.textContent = "Kopyalandı ✓";
        window.setTimeout(function () {
          btn.classList.remove("is-copied");
          btn.textContent = "";
          btn.appendChild(iconSvg("i-copy", true));
          btn.appendChild(document.createTextNode(orig));
        }, 1500);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied, function () {
        showToast("Kopyalama alınmadı — mətni əl ilə seçin", "error");
      });
    } else {
      showToast("Brauzer kopyalamanı blokladı", "error");
    }
    if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e) { /* ignore */ } }
  }

  function buildCodeBlock(lang, codeText, dangerNote) {
    var block = el("div", { class: "code-block" + (dangerNote ? " code-block--danger" : "") });
    var head = el("div", { class: "code-block__head" });
    head.appendChild(el("span", { class: "code-block__lang" }, lang));
    var actions = el("div", { class: "row-wrap" });

    var wrapBtn = el("button", { type: "button", class: "btn btn--ghost btn--sm" }, "Sətri bük");
    wrapBtn.addEventListener("click", function () {
      var on = block.classList.toggle("is-wrapped");
      wrapBtn.textContent = on ? "Sətri aç" : "Sətri bük";
    });
    var copyBtn = el("button", { type: "button", class: "btn btn--ghost btn--sm" });
    copyBtn.appendChild(iconSvg("i-copy", true));
    copyBtn.appendChild(document.createTextNode("Kopyala"));
    copyBtn.addEventListener("click", function () { copyText(codeText, copyBtn); });
    actions.appendChild(wrapBtn);
    actions.appendChild(copyBtn);
    if (lang === "bash" && /^docker\s+/m.test(codeText)) {
      var tryBtn = el("a", { href: "#terminal", class: "btn btn--ghost btn--sm" }, "Sına →");
      actions.appendChild(tryBtn);
    }
    head.appendChild(actions);
    block.appendChild(head);

    if (dangerNote) {
      var warn = el("div", { class: "code-block__warn" });
      warn.appendChild(iconSvg("i-alert", true));
      warn.appendChild(document.createTextNode(dangerNote));
      block.appendChild(warn);
    }
    var pre = el("pre", { class: "code-block__pre" });
    pre.appendChild(el("code", null, codeText));
    block.appendChild(pre);
    return block;
  }

  /* ---- Theme ---- */
  function applyTheme(theme) {
    var safe = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", safe);
    var use = themeIcon.querySelector("use");
    if (safe === "dark") {
      themeLabel.textContent = "İşıqlı";
      if (use) use.setAttribute("href", "#i-sun");
    } else {
      themeLabel.textContent = "Tünd";
      if (use) use.setAttribute("href", "#i-moon");
    }
  }
  var savedTheme = DG.progress.getTheme();
  if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) applyTheme("light");
  else applyTheme("dark");
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    DG.progress.setTheme(next);
  });

  /* ---- Focus mode ---- */
  focusBtn.addEventListener("click", function () {
    var on = document.body.classList.toggle("is-focus-mode");
    focusBtn.setAttribute("aria-pressed", on ? "true" : "false");
    focusBtn.textContent = on ? "Panelləri aç" : "Fokus";
  });

  /* ---- Overlays ---- */
  function openOverlay(node, onReady) {
    if (activeOverlay && activeOverlay !== node) closeOverlay();
    lastFocused = document.activeElement;
    activeOverlay = node;
    backdrop.hidden = false;
    node.hidden = false;
    window.requestAnimationFrame(function () {
      backdrop.classList.add("is-open");
      node.classList.add("is-open");
      if (typeof onReady === "function") onReady();
      else {
        var first = node.querySelector("input, button, a");
        if (first) first.focus();
      }
    });
  }
  function closeOverlay() {
    if (!activeOverlay) return;
    var node = activeOverlay;
    activeOverlay = null;
    backdrop.classList.remove("is-open");
    node.classList.remove("is-open");
    window.setTimeout(function () {
      node.hidden = true;
      backdrop.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }, 200);
  }

  var palette = DG.search ? DG.search.mountPalette({
    onClose: closeOverlay,
    onCopy: copyText,
    onSelectCommand: function (c) { selectedRefCmdId = c.id; }
  }) : null;

  function openSearchPalette() {
    openOverlay(searchModal, function () {
      if (palette) { palette.render(); palette.focus(); }
    });
  }

  document.getElementById("btn-open-toc-sheet").addEventListener("click", function () { openOverlay(tocSheet); });
  document.getElementById("btn-open-search").addEventListener("click", openSearchPalette);
  document.getElementById("btn-bottom-search").addEventListener("click", openSearchPalette);
  backdrop.addEventListener("click", closeOverlay);
  document.querySelectorAll("[data-close-overlay]").forEach(function (b) { b.addEventListener("click", closeOverlay); });
  document.getElementById("btn-confirm-reset").addEventListener("click", function () {
    DG.progress.resetAll();
    closeOverlay();
    showToast("İrəliləyiş sıfırlandı", "success");
    dispatch();
  });

  /* ---- Global keyboard shortcuts ---- */
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchPalette();
      return;
    }
    if (e.key === "Escape" && activeOverlay) {
      closeOverlay();
      return;
    }
    var tag = (e.target && e.target.tagName) || "";
    var isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);
    if (isTyping || activeOverlay) return;

    if (e.key === "/") { e.preventDefault(); openSearchPalette(); }
    else if (e.key === "t") { window.location.hash = "#terminal"; }
    else if (e.key === "?") { openOverlay(shortcutsModal); }
    else if (e.key === "[" && currentLessonId && currentLessonId > 1) {
      window.location.hash = "#ders-" + (currentLessonId - 1);
    } else if (e.key === "]" && currentLessonId && currentLessonId < DG.lessons.length) {
      window.location.hash = "#ders-" + (currentLessonId + 1);
    }
  });

  /* ---- Header scroll hide & reading progress ---- */
  var lastY = window.scrollY;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    if (y > 90 && y > lastY + 4 && !activeOverlay) header.classList.add("is-hidden");
    else if (y < lastY - 4 || y <= 40) header.classList.remove("is-hidden");
    lastY = y;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    progressFill.style.width = (docH > 0 ? Math.min(100, (y / docH) * 100) : 0) + "%";
  }, { passive: true });

  /* ---- Populate default sheet menu ---- */
  function fillDefaultMenu() {
    tocSheetLinks.textContent = "";
    [
      ["Ana səhifə", "#home"],
      ["Dərslər (1–42)", "#ders-" + DG.progress.getLastLesson()],
      ["Komanda arayışı (18 kateqoriya)", "#arayis"],
      ["Terminal simulyatoru", "#terminal"],
      ["İrəliləyişim", "#irelileyis"],
      ["Dizayn sistemi", "#komponentler"]
    ].forEach(function (pair) {
      var a = el("a", { href: pair[1], class: "btn btn--secondary btn--block" }, pair[0]);
      a.addEventListener("click", closeOverlay);
      tocSheetLinks.appendChild(a);
    });
    var tBtn = el("button", { type: "button", class: "btn btn--ghost btn--block" }, root.getAttribute("data-theme") === "dark" ? "Tema: İşıqlı rejimə keç" : "Tema: Tünd rejimə keç");
    tBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      DG.progress.setTheme(next);
      tBtn.textContent = next === "dark" ? "Tema: İşıqlı rejimə keç" : "Tema: Tünd rejimə keç";
    });
    tocSheetLinks.appendChild(tBtn);
  }

  /* ---- Update mobile bottom nav active highlight ---- */
  function setActiveBottomNav(name) {
    document.querySelectorAll(".bottom-nav__item[data-nav]").forEach(function (item) {
      item.classList.toggle("is-active", item.getAttribute("data-nav") === name);
    });
  }

  /* ---- VIEW 1: Home (#home) ---- */
  function renderHome() {
    currentLessonId = null;
    main.textContent = "";
    fillDefaultMenu();
    setActiveBottomNav("home");
    document.title = "Docker İnteraktiv Dərsliyi — Sıfırdan öyrən";

    var totalLessons = DG.lessons.length;
    var doneCount = DG.progress.getCompletedCount();
    var pct = totalLessons ? Math.round((doneCount / totalLessons) * 100) : 0;
    var lastId = DG.progress.getLastLesson();
    var lastLesson = DG.lessons.find(function (l) { return l.id === lastId; }) || DG.lessons[0];

    var hero = el("section", { class: "section-block card hero-interactive" });
    var hGrid = el("div", { class: "grid grid--2", style: "align-items:center;" });
    var hLeft = el("div", { class: "stack" });
    hLeft.appendChild(el("span", { class: "badge badge--accent" }, "Azərbaycan dilində · 42 dərs · 210 test sualı"));
    hLeft.appendChild(el("h1", null, "Docker-i sıfırdan öyrən"));
    hLeft.appendChild(el("p", { class: "muted", style: "margin:0;" }, "Qısa və aydın dərslər, 18 kateqoriyalı CLI arayışı, vizual addımlar və təhlükəsiz terminal simulyatoru — birbaşa file:// ilə işləyir."));
    var ctaRow = el("div", { class: "row-wrap" });
    var ctaText = doneCount > 0 && lastLesson
      ? "Davam et: Dərs " + lastLesson.id + " (" + lastLesson.title + ")"
      : "Öyrənməyə başla (Dərs 1)";
    ctaRow.appendChild(el("a", { href: "#ders-" + (doneCount > 0 && lastLesson ? lastLesson.id : 1), class: "btn btn--primary" }, ctaText));
    ctaRow.appendChild(el("a", { href: "#arayis", class: "btn btn--secondary" }, "Komanda arayışı"));
    ctaRow.appendChild(el("a", { href: "#terminal", class: "btn btn--ghost" }, "Terminal"));
    hLeft.appendChild(ctaRow);

    var hRight = el("div", { style: "text-align:center;" });
    hRight.appendChild(el("img", { src: "assets/whale.svg", alt: "Konteyner daşıyan stilizə olunmuş balina dalğalar üzərində üzür", class: "hero-whale" }));
    hRight.appendChild(el("p", { class: "xs muted", style: "margin:8px auto 0;" }, "Orijinal SVG illüstrasiya. prefers-reduced-motion rejimində statik qalır."));

    hGrid.appendChild(hLeft);
    hGrid.appendChild(hRight);
    hero.appendChild(hGrid);
    main.appendChild(hero);

    if (DG.progress.isCorrupted()) {
      var cw = el("div", { class: "callout callout--warning section-block" });
      cw.appendChild(iconSvg("i-alert", false));
      var cb = el("div");
      cb.appendChild(el("div", { class: "callout__title" }, "Yadda saxlanan data oxunmadı"));
      cb.appendChild(el("p", { class: "callout__body" }, "Pozulmuş localStorage datası saytı dayandırmadı. İstəsəniz İrəliləyiş səhifəsindən sıfırlaya bilərsiniz."));
      cw.appendChild(cb);
      main.appendChild(cw);
    }

    /* Progress summary card */
    var pCard = el("section", { class: "section-block card" });
    var pRow = el("div", { class: "row-wrap", style: "justify-content:space-between; margin-bottom:8px;" });
    pRow.appendChild(el("strong", null, doneCount > 0 ? "Ümumi irəliləyiş: " + doneCount + " / " + totalLessons + " dərs (" + pct + "%)" : "İlk dərsdən başla — hələ irəliləyiş yoxdur"));
    pRow.appendChild(el("a", { href: "#irelileyis", class: "small" }, "Ətraflı →"));
    pCard.appendChild(pRow);
    var bar = el("div", { class: "progress-bar" });
    var fill = el("div", { class: "progress-bar__fill" });
    fill.style.width = pct + "%";
    bar.appendChild(fill);
    pCard.appendChild(bar);
    main.appendChild(pCard);

    /* 12 Section cards with interactive filter */
    var secHead = el("div", { class: "section-head" });
    secHead.appendChild(el("h2", null, "Yol xəritəsi — 12 bölmə"));
    secHead.appendChild(el("span", { class: "xs muted" }, "Qısayol: Ctrl+K axtarış · ? bütün qısayollar"));
    main.appendChild(secHead);

    var filterBar = el("div", { class: "chip-bar", style: "margin-bottom:16px;" });
    var grid = el("div", { class: "grid grid--2 grid--3 grid--4" });
    var activeFilter = "all";
    var filterDefs = [
      ["all", "Hamısı (12)"],
      ["start", "Təməl (Giriş–Container)"],
      ["build", "Dockerfile / Data / Network"],
      ["pro", "Compose / Swarm / Layihələr"]
    ];
    function matchFilter(sec) {
      if (activeFilter === "all") return true;
      if (activeFilter === "start") return sec.order >= 1 && sec.order <= 4;
      if (activeFilter === "build") return sec.order >= 5 && sec.order <= 7;
      if (activeFilter === "pro") return sec.order >= 8;
      return true;
    }
    function renderRoadmap() {
      filterBar.textContent = "";
      filterDefs.forEach(function (fd) {
        var b = el("button", { type: "button", class: "chip" + (activeFilter === fd[0] ? " is-active" : "") }, fd[1]);
        b.addEventListener("click", function () { activeFilter = fd[0]; renderRoadmap(); });
        filterBar.appendChild(b);
      });
      grid.textContent = "";
      DG.sections.slice().sort(function (a, b) { return a.order - b.order; }).filter(matchFilter).forEach(function (sec) {
        var list = DG.lessons.filter(function (l) { return l.sectionId === sec.id; }).sort(function (a, b) { return a.id - b.id; });
        var secDone = list.filter(function (l) { return DG.progress.isLessonDone(l.id); }).length;
        var card = el("article", { class: "lesson-card" + (secDone === list.length && list.length ? " is-done" : "") });
        var meta = el("div", { class: "lesson-card__meta" });
        meta.appendChild(el("span", null, "Bölmə " + sec.order));
        meta.appendChild(el("span", { class: "badge " + (secDone === list.length && list.length ? "badge--success" : "badge--neutral") }, secDone + " / " + list.length));
        card.appendChild(meta);
        card.appendChild(el("h3", { style: "margin:0;" }, sec.title));
        card.appendChild(el("p", { class: "small muted", style: "margin:0;" }, sec.description));
        if (list.length) {
          var sBar = el("div", { class: "progress-bar", style: "height:6px;" });
          var sFill = el("div", { class: "progress-bar__fill" });
          sFill.style.width = Math.round((secDone / list.length) * 100) + "%";
          sBar.appendChild(sFill);
          card.appendChild(sBar);
          card.appendChild(el("a", { href: "#ders-" + list[0].id, class: "btn btn--secondary btn--sm" }, "Bölməni aç →"));
        }
        grid.appendChild(card);
      });
    }
    main.appendChild(filterBar);
    main.appendChild(grid);
    renderRoadmap();
  }

  /* ---- VIEW 2: Lesson (#ders-N) ---- */
  function renderLesson(lessonId) {
    var lesson = DG.lessons.find(function (l) { return l.id === lessonId; });
    main.textContent = "";
    tocSheetLinks.textContent = "";
    setActiveBottomNav("lesson");

    if (!lesson) {
      currentLessonId = null;
      var nf = el("section", { class: "card stack" });
      nf.appendChild(el("h1", null, "Dərs tapılmadı"));
      nf.appendChild(el("p", { class: "muted" }, "Dərs nömrəsi 1–42 aralığında olmalıdır."));
      nf.appendChild(el("a", { href: "#ders-1", class: "btn btn--primary" }, "Dərs 1-i aç"));
      main.appendChild(nf);
      return;
    }

    currentLessonId = lesson.id;
    DG.progress.setLastLesson(lesson.id);
    document.title = "Dərs " + lesson.id + ": " + lesson.title + " — Docker İnteraktiv Dərsliyi";
    var shell = el("div", { class: "lesson-shell" });

    var sidebar = el("aside", { class: "lesson-sidebar", "aria-label": "Dərs siyahısı" });
    DG.sections.slice().sort(function (a, b) { return a.order - b.order; }).forEach(function (sec) {
      var secLessons = DG.lessons.filter(function (l) { return l.sectionId === sec.id; }).sort(function (a, b) { return a.id - b.id; });
      if (!secLessons.length) return;
      var det = el("details", { style: "margin-bottom:8px;" });
      if (sec.id === lesson.sectionId) det.setAttribute("open", "");
      det.appendChild(el("summary", { class: "lesson-toc__title", style: "cursor:pointer;" }, sec.title + " (" + secLessons.length + ")"));
      secLessons.forEach(function (item) {
        var link = el("a", { href: "#ders-" + item.id, class: "lesson-sidebar__link" + (item.id === lesson.id ? " is-active" : "") });
        link.appendChild(el("span", null, item.id + ". " + item.title));
        if (DG.progress.isLessonDone(item.id)) link.appendChild(el("span", { class: "badge badge--success" }, "✓"));
        det.appendChild(link);
      });
      sidebar.appendChild(det);
    });
    shell.appendChild(sidebar);

    var article = el("article", { class: "lesson-main" });
    var tocItems = [
      ["s-meqsed", "Məqsədlər"], ["s-izah", "Sadə izah"], ["s-vizual", "Vizual sxem"],
      ["s-sintaksis", "Sintaksis"], ["s-flaglar", "Flag cədvəli"], ["s-numuneler", "Nümunələr"],
      ["s-sehvler", "Səhvlər"], ["s-tapsiriq", "Tapşırıq"], ["s-test", "Mini test"], ["s-yekun", "Yekun"]
    ];

    var headSec = el("header", { class: "lesson-section" });
    var meta = el("div", { class: "row-wrap", style: "margin-bottom:8px;" });
    meta.appendChild(el("span", { class: "badge badge--primary" }, "Dərs " + lesson.id + " / " + DG.lessons.length));
    meta.appendChild(el("span", { class: "badge badge--neutral" }, lesson.sectionTitle));
    meta.appendChild(el("span", { class: "badge badge--accent" }, lesson.readTime + " · " + lesson.difficulty));
    headSec.appendChild(meta);
    headSec.appendChild(el("h1", null, lesson.title));
    article.appendChild(headSec);

    var gSec = el("section", { class: "lesson-section card", id: "s-meqsed" });
    gSec.appendChild(el("h2", null, "Bu dərsdən sonra nə edə biləcəksən"));
    var gList = el("ul", { class: "small", style: "margin:0; padding-left:20px;" });
    lesson.goals.forEach(function (g) { gList.appendChild(el("li", { style: "margin-bottom:6px;" }, g)); });
    gSec.appendChild(gList);
    article.appendChild(gSec);

    var eSec = el("section", { class: "lesson-section", id: "s-izah" });
    eSec.appendChild(el("h2", null, "Sadə izah"));
    lesson.explanation.forEach(function (p) { eSec.appendChild(el("p", null, p)); });
    var analogy = el("div", { class: "callout callout--tip" });
    analogy.appendChild(iconSvg("i-tip", false));
    var aBody = el("div");
    aBody.appendChild(el("div", { class: "callout__title" }, lesson.analogy.title));
    aBody.appendChild(el("p", { class: "callout__body" }, lesson.analogy.body));
    analogy.appendChild(aBody);
    eSec.appendChild(analogy);
    article.appendChild(eSec);

    var vSec = el("section", { class: "lesson-section", id: "s-vizual" });
    vSec.appendChild(el("h2", null, "Vizual sxem"));
    var player = el("div", { class: "anim-player" });
    var sceneCfg = DG.animations.DIAGRAM_CONFIGS && DG.animations.DIAGRAM_CONFIGS[lesson.id];
    if (lesson.id === 5 && DG.animations.createPullDiagramPlayer) {
      var pullHost = el("div");
      player.appendChild(pullHost);
      player.appendChild(el("p", { class: "xs muted", style: "margin:12px 0 0;" }, lesson.visualCaption));
      vSec.appendChild(player);
      article.appendChild(vSec);
      DG.animations.createPullDiagramPlayer(pullHost);
    } else if (sceneCfg && DG.animations.createSceneDiagramPlayer) {
      var sceneHost = el("div");
      player.appendChild(sceneHost);
      player.appendChild(el("p", { class: "xs muted", style: "margin:12px 0 0;" }, lesson.visualCaption));
      vSec.appendChild(player);
      article.appendChild(vSec);
      DG.animations.createSceneDiagramPlayer(sceneHost, sceneCfg);
    } else {
      var pHead = el("div", { class: "row-wrap", style: "justify-content:space-between; margin-bottom:8px;" });
      pHead.appendChild(el("strong", { class: "small" }, lesson.title));
      pHead.appendChild(el("span", { class: "xs muted", "data-anim-label": "" }, ""));
      player.appendChild(pHead);
      var stage = el("div", { class: "anim-stage" });
      var stepsWrap = el("div", { class: "lifecycle-steps" });
      lesson.visualSteps.forEach(function (st, i) {
        var stepEl = el("div", { class: "lifecycle-step", "data-anim-step": String(i) });
        stepEl.appendChild(el("strong", { class: "small mono" }, (i + 1) + ". " + st.label));
        stepEl.appendChild(el("span", { class: "xs muted" }, st.detail));
        stepsWrap.appendChild(stepEl);
      });
      stage.appendChild(stepsWrap);
      player.appendChild(stage);
      var controls = el("div", { class: "row-wrap" });
      controls.appendChild(el("button", { type: "button", class: "btn btn--primary btn--sm", "data-anim-play": "" }, "Başlat"));
      controls.appendChild(el("button", { type: "button", class: "btn btn--secondary btn--sm", "data-anim-next": "" }, "Addım"));
      controls.appendChild(el("button", { type: "button", class: "btn btn--ghost btn--sm", "data-anim-reset": "" }, "Sıfırla"));
      player.appendChild(controls);
      player.appendChild(el("p", { class: "xs muted", style: "margin:12px 0 0;" }, lesson.visualCaption));
      vSec.appendChild(player);
      article.appendChild(vSec);
      DG.animations.createStepPlayer(player, lesson.visualSteps);
    }

    var sySec = el("section", { class: "lesson-section stack", id: "s-sintaksis" });
    sySec.appendChild(el("h2", null, "Komandanın sintaksisi"));
    lesson.syntax.forEach(function (s) { sySec.appendChild(buildCodeBlock("syntax · " + s.label, s.code)); });
    article.appendChild(sySec);

    var fSec = el("section", { class: "lesson-section", id: "s-flaglar" });
    fSec.appendChild(el("h2", null, "Flag cədvəli"));
    var fCard = el("div", { class: "card flag-table-wrap" });
    var table = el("table", { class: "flag-table" });
    var thead = el("thead"); var hr = el("tr");
    ["Flag", "Mənası", "Nümunə"].forEach(function (h) { hr.appendChild(el("th", null, h)); });
    thead.appendChild(hr);
    var tbody = el("tbody");
    lesson.flags.forEach(function (f) {
      var tr = el("tr");
      var td1 = el("td", { "data-label": "Flag" }); td1.appendChild(el("code", null, f.flag));
      var td2 = el("td", { "data-label": "Mənası" }, f.desc);
      var td3 = el("td", { "data-label": "Nümunə" }); td3.appendChild(el("code", null, f.example));
      tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3); tbody.appendChild(tr);
    });
    table.appendChild(thead); table.appendChild(tbody); fCard.appendChild(table); fSec.appendChild(fCard);
    article.appendChild(fSec);

    var exSec = el("section", { class: "lesson-section stack", id: "s-numuneler" });
    exSec.appendChild(el("h2", null, "Nümunələr və gözlənilən çıxış"));
    lesson.examples.forEach(function (ex) {
      var card = el("div", { class: "card stack" });
      card.appendChild(el("h3", { style: "margin:0;" }, ex.title));
      card.appendChild(el("p", { class: "small muted", style: "margin:0;" }, ex.description));
      card.appendChild(buildCodeBlock("bash", ex.command));
      card.appendChild(buildCodeBlock("çıxış", ex.output));
      card.appendChild(el("p", { class: "xs muted", style: "margin:0;" }, ex.note));
      exSec.appendChild(card);
    });
    article.appendChild(exSec);

    var mSec = el("section", { class: "lesson-section stack", id: "s-sehvler" });
    mSec.appendChild(el("h2", null, "Tez-tez edilən səhvlər və həlli"));
    lesson.mistakes.forEach(function (m) {
      var c = el("div", { class: "callout callout--warning" });
      c.appendChild(iconSvg("i-alert", false));
      var b = el("div");
      b.appendChild(el("div", { class: "callout__title" }, m.problem));
      b.appendChild(el("p", { class: "callout__body" }, "Həlli: " + m.solution));
      c.appendChild(b); mSec.appendChild(c);
    });
    article.appendChild(mSec);

    var tSec = el("section", { class: "lesson-section", id: "s-tapsiriq" });
    tSec.appendChild(el("h2", null, lesson.task.title));
    var tCard = el("div", { class: "card stack" });
    tCard.appendChild(el("p", { style: "margin:0;" }, lesson.task.prompt));
    var hintBox = el("div", { class: "callout callout--note", hidden: "" });
    hintBox.appendChild(el("p", { class: "callout__body" }, lesson.task.hint));
    var ansBox = el("div", { hidden: "" });
    ansBox.appendChild(buildCodeBlock("cavab", lesson.task.answer));
    var tBtns = el("div", { class: "row-wrap" });
    var hBtn = el("button", { type: "button", class: "btn btn--secondary btn--sm" }, "İpucunu göstər");
    hBtn.addEventListener("click", function () { hintBox.hidden = !hintBox.hidden; hBtn.textContent = hintBox.hidden ? "İpucunu göstər" : "İpucunu gizlət"; });
    var aBtn = el("button", { type: "button", class: "btn btn--ghost btn--sm" }, "Cavabı göstər");
    aBtn.addEventListener("click", function () { ansBox.hidden = !ansBox.hidden; aBtn.textContent = ansBox.hidden ? "Cavabı göstər" : "Cavabı gizlət"; });
    var dBtn = el("button", { type: "button", class: "btn btn--primary btn--sm" }, DG.progress.isTaskDone(lesson.id) ? "Tamamlandı ✓" : "Tapşırığı işarələ");
    dBtn.addEventListener("click", function () {
      var next = !DG.progress.isTaskDone(lesson.id);
      DG.progress.setTaskDone(lesson.id, next);
      dBtn.textContent = next ? "Tamamlandı ✓" : "Tapşırığı işarələ";
      showToast(next ? "Tapşırıq işarələndi" : "İşarə götürüldü", "success");
    });
    tBtns.appendChild(hBtn); tBtns.appendChild(aBtn); tBtns.appendChild(dBtn);
    tCard.appendChild(tBtns); tCard.appendChild(hintBox); tCard.appendChild(ansBox);
    tSec.appendChild(tCard); article.appendChild(tSec);

    var qSec = el("section", { class: "lesson-section", id: "s-test" });
    qSec.appendChild(el("h2", null, "Mini test (5 sual)"));
    var qMount = el("div"); qSec.appendChild(qMount); article.appendChild(qSec);
    DG.quiz.mountQuiz(qMount, lesson.id, DG.quizzes[lesson.id] || [], function (score, total) {
      if (score >= 3) DG.progress.setLessonDone(lesson.id, true);
      showToast("Test nəticəsi: " + score + "/" + total, "success");
    });

    var sumSec = el("section", { class: "lesson-section card", id: "s-yekun" });
    sumSec.appendChild(el("h2", null, "Qısa yekun"));
    var sl = el("ul", { class: "small", style: "margin:0; padding-left:20px;" });
    lesson.summary.forEach(function (s) { sl.appendChild(el("li", { style: "margin-bottom:6px;" }, s)); });
    sumSec.appendChild(sl); article.appendChild(sumSec);

    var ordered = DG.lessons.slice().sort(function (a, b) { return a.id - b.id; });
    var curPos = ordered.findIndex(function (l) { return l.id === lesson.id; });
    var prev = curPos > 0 ? ordered[curPos - 1] : null;
    var next = curPos < ordered.length - 1 ? ordered[curPos + 1] : null;
    var navB = el("div", { class: "lesson-nav-bottom" });
    navB.appendChild(prev ? el("a", { href: "#ders-" + prev.id, class: "btn btn--secondary btn--block" }, "← Əvvəlki: " + prev.title) : el("a", { href: "#home", class: "btn btn--secondary btn--block" }, "← Ana səhifə"));
    navB.appendChild(next ? el("a", { href: "#ders-" + next.id, class: "btn btn--primary btn--block" }, "Növbəti: " + next.title + " →") : el("a", { href: "#irelileyis", class: "btn btn--primary btn--block" }, "İrəliləyişə bax →"));
    article.appendChild(navB);
    shell.appendChild(article);

    var toc = el("aside", { class: "lesson-toc", "aria-label": "Bu səhifədə" });
    toc.appendChild(el("div", { class: "lesson-toc__title" }, "Bu səhifədə"));
    var tocUl = el("ul", { class: "lesson-toc__list" });
    var tocLinks = [];
    tocItems.forEach(function (pair, i) {
      var li = el("li");
      var a = el("a", { href: "#" + pair[0], class: "lesson-toc__link" + (i === 0 ? " is-active" : ""), "data-toc-target": pair[0] }, pair[1]);
      a.addEventListener("click", function (ev) { ev.preventDefault(); var t = document.getElementById(pair[0]); if (t) t.scrollIntoView({ behavior: "smooth" }); });
      li.appendChild(a); tocUl.appendChild(li); tocLinks.push(a);

      var mBtn = el("button", { type: "button", class: "btn btn--secondary btn--block" }, pair[1]);
      mBtn.addEventListener("click", function () { closeOverlay(); var t = document.getElementById(pair[0]); if (t) window.setTimeout(function () { t.scrollIntoView({ behavior: "smooth" }); }, 140); });
      tocSheetLinks.appendChild(mBtn);
    });
    toc.appendChild(tocUl); shell.appendChild(toc);
    main.appendChild(shell);

    DG.router.setupScrollSpy(tocLinks, tocItems.map(function (p) { return document.getElementById(p[0]); }).filter(Boolean));
    window.scrollTo(0, 0);
  }

  /* ---- VIEW 3: Command Reference (#arayis) ---- */
  function renderReference() {
    currentLessonId = null;
    main.textContent = "";
    fillDefaultMenu();
    setActiveBottomNav("");
    document.title = "Komanda arayışı — Docker İnteraktiv Dərsliyi";

    var activeCat = "all";
    var query = "";

    var head = el("div", { class: "section-head" });
    head.appendChild(el("h1", { style: "margin:0;" }, "Komanda arayışı"));
    head.appendChild(el("span", { class: "xs muted" }, DG.commands.length + " komanda · 18 kateqoriya"));
    main.appendChild(head);

    var searchWrap = el("div", { class: "search-box section-block", style: "margin-bottom:12px;" });
    searchWrap.appendChild(iconSvg("i-search", false));
    var sInput = el("input", { type: "search", class: "search-box__input", placeholder: "Komanda və ya alias yaz (məs: ps, rm, buildx, compose)..." });
    searchWrap.firstChild.classList.add("search-box__icon");
    searchWrap.appendChild(sInput);
    main.appendChild(searchWrap);

    var chipBar = el("div", { class: "chip-bar", style: "margin-bottom:16px;" });
    main.appendChild(chipBar);

    var layout = el("div", { class: "grid grid--2", style: "align-items:start;" });
    var listEl = el("div", { class: "stack" });
    var detailEl = el("div", { class: "card stack", style: "position:sticky; top:calc(var(--header-h) + 16px);" });
    layout.appendChild(listEl);
    layout.appendChild(detailEl);
    main.appendChild(layout);

    function renderDetail(c) {
      detailEl.textContent = "";
      if (!c) {
        detailEl.appendChild(el("p", { class: "muted", style: "margin:0;" }, "Soldan komanda seçin."));
        return;
      }
      var badges = el("div", { class: "row-wrap" });
      badges.appendChild(el("span", { class: "badge badge--primary" }, c.category));
      if (c.status !== "stable") badges.appendChild(el("span", { class: "badge badge--warning" }, c.status));
      if (c.destructive) badges.appendChild(el("span", { class: "badge badge--danger" }, "Silən əməliyyat"));
      detailEl.appendChild(badges);
      detailEl.appendChild(el("h2", { style: "margin:0;" }, c.name));
      detailEl.appendChild(el("p", { class: "small", style: "margin:0;" }, c.desc));
      if (c.aliases && c.aliases.length) {
        detailEl.appendChild(el("div", { class: "xs muted" }, "Alias: " + c.aliases.join(", ")));
      }
      if (c.destructive && c.warning) {
        var w = el("div", { class: "callout callout--danger" });
        w.appendChild(el("p", { class: "callout__body" }, c.warning));
        detailEl.appendChild(w);
      }
      detailEl.appendChild(buildCodeBlock("sintaksis", c.syntax));
      detailEl.appendChild(buildCodeBlock("nümunə", c.example));
      if (c.flags && c.flags.length) {
        detailEl.appendChild(el("div", { class: "xs muted" }, "Əsas flag-lar: " + c.flags.join(", ")));
      }
      var links = el("div", { class: "row-wrap" });
      links.appendChild(el("a", { href: "#ders-" + c.lessonId, class: "btn btn--secondary btn--sm" }, "Əlaqəli dərs (#" + c.lessonId + ")"));
      links.appendChild(el("a", { href: c.docsUrl, target: "_blank", rel: "noopener noreferrer", class: "btn btn--ghost btn--sm" }, "docs.docker.com ↗"));
      detailEl.appendChild(links);
    }

    function renderChips() {
      chipBar.textContent = "";
      var allBtn = el("button", { type: "button", class: "chip" + (activeCat === "all" ? " is-active" : "") }, "Hamısı (" + DG.commands.length + ")");
      allBtn.addEventListener("click", function () { activeCat = "all"; renderChips(); renderList(); });
      chipBar.appendChild(allBtn);
      DG.commandCategories.forEach(function (cat) {
        var count = DG.commands.filter(function (c) { return c.category === cat.id; }).length;
        var b = el("button", { type: "button", class: "chip" + (activeCat === cat.id ? " is-active" : "") }, cat.label + " (" + count + ")");
        b.addEventListener("click", function () { activeCat = cat.id; renderChips(); renderList(); });
        chipBar.appendChild(b);
      });
    }

    function renderList() {
      listEl.textContent = "";
      var q = query.trim().toLowerCase();
      var filtered = DG.commands.filter(function (c) {
        if (activeCat !== "all" && c.category !== activeCat) return false;
        if (!q) return true;
        return c.name.toLowerCase().indexOf(q) !== -1 ||
          c.desc.toLowerCase().indexOf(q) !== -1 ||
          (c.aliases || []).some(function (a) { return a.toLowerCase().indexOf(q) !== -1; });
      });
      if (!filtered.length) {
        listEl.appendChild(el("p", { class: "muted small" }, "Nəticə tapılmadı. Oxşar: docker run, docker ps, docker pull."));
        renderDetail(null);
        return;
      }
      var sel = filtered.find(function (c) { return c.id === selectedRefCmdId; }) || filtered[0];
      selectedRefCmdId = sel.id;
      filtered.forEach(function (c) {
        var card = el("div", { class: "card", style: "padding:12px; cursor:pointer;" + (c.id === sel.id ? " border-color:var(--primary);" : "") });
        var top = el("div", { class: "row-wrap", style: "justify-content:space-between;" });
        top.appendChild(el("strong", { class: "mono small" }, c.name));
        var badges = el("div", { class: "row-wrap" });
        if (c.destructive) badges.appendChild(el("span", { class: "badge badge--danger" }, "Silən"));
        if (c.status === "plugin") badges.appendChild(el("span", { class: "badge badge--warning" }, "plugin"));
        if (c.status === "experimental") badges.appendChild(el("span", { class: "badge badge--warning" }, "eksperimental"));
        top.appendChild(badges);
        card.appendChild(top);
        card.appendChild(el("div", { class: "xs muted", style: "margin-top:4px;" }, c.desc));
        card.addEventListener("click", function () { selectedRefCmdId = c.id; renderList(); });
        listEl.appendChild(card);
      });
      renderDetail(sel);
    }

    sInput.addEventListener("input", function () { query = sInput.value; renderList(); });
    renderChips();
    renderList();
  }

  /* ---- VIEW 4: Terminal (#terminal) ---- */
  function renderTerminalView() {
    currentLessonId = null;
    main.textContent = "";
    fillDefaultMenu();
    setActiveBottomNav("terminal");
    document.title = "Terminal simulyatoru — Docker İnteraktiv Dərsliyi";
    var head = el("div", { class: "section-head" });
    head.appendChild(el("h1", { style: "margin:0;" }, "Terminal simulyatoru"));
    head.appendChild(el("span", { class: "xs muted" }, "Real Docker icra etmir"));
    main.appendChild(head);
    var host = el("div");
    main.appendChild(host);
    DG.terminal.mountTerminal(host);
  }

  /* ---- VIEW 5: Progress (#irelileyis) ---- */
  function renderProgressView() {
    currentLessonId = null;
    main.textContent = "";
    fillDefaultMenu();
    setActiveBottomNav("");
    document.title = "İrəliləyişim — Docker İnteraktiv Dərsliyi";

    var total = DG.lessons.length;
    var done = DG.progress.getCompletedCount();
    var pct = total ? Math.round((done / total) * 100) : 0;
    var scores = DG.progress.getAllQuizScores();
    var weak = [];
    Object.keys(scores).forEach(function (id) {
      var s = scores[id];
      if (s && s.score < 3) weak.push({ id: Number(id), score: s.score, total: s.total });
    });

    var head = el("div", { class: "section-head" });
    head.appendChild(el("h1", { style: "margin:0;" }, "İrəliləyişim"));
    var rstBtn = el("button", { type: "button", class: "btn btn--danger btn--sm" }, "İrəliləyişi sıfırla");
    rstBtn.addEventListener("click", function () { openOverlay(resetModal); });
    head.appendChild(rstBtn);
    main.appendChild(head);

    var summary = el("div", { class: "card row-wrap section-block", style: "gap:24px;" });
    var ring = el("div", { class: "progress-ring", role: "progressbar", "aria-valuenow": String(pct), "aria-valuemin": "0", "aria-valuemax": "100" });
    var rSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    rSvg.setAttribute("viewBox", "0 0 100 100");
    var cBg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cBg.setAttribute("cx", "50"); cBg.setAttribute("cy", "50"); cBg.setAttribute("r", "42"); cBg.setAttribute("fill", "none"); cBg.setAttribute("stroke", "var(--surface-2)"); cBg.setAttribute("stroke-width", "10");
    var cFg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cFg.setAttribute("cx", "50"); cFg.setAttribute("cy", "50"); cFg.setAttribute("r", "42"); cFg.setAttribute("fill", "none"); cFg.setAttribute("stroke", "var(--primary)"); cFg.setAttribute("stroke-width", "10");
    cFg.setAttribute("stroke-dasharray", "264"); cFg.setAttribute("stroke-dashoffset", String(Math.round(264 - (264 * pct / 100))));
    rSvg.appendChild(cBg); rSvg.appendChild(cFg);
    ring.appendChild(rSvg);
    ring.appendChild(el("span", { class: "progress-ring__label" }, pct + "%"));
    summary.appendChild(ring);

    var st = el("div", { class: "stack", style: "gap:6px;" });
    st.appendChild(el("strong", null, done + " / " + total + " dərs tamamlanıb"));
    st.appendChild(el("span", { class: "small muted" }, "Tamamlanan tapşırıqlar: " + DG.progress.getTasksDoneCount()));
    st.appendChild(el("span", { class: "small muted" }, "Test verilən dərslər: " + Object.keys(scores).length));
    summary.appendChild(st);
    main.appendChild(summary);

    if (weak.length) {
      var wSec = el("section", { class: "card stack section-block" });
      wSec.appendChild(el("h2", { style: "margin:0;" }, "Təkrar tövsiyə olunan mövzular"));
      weak.forEach(function (w) {
        var l = DG.lessons.find(function (x) { return x.id === w.id; });
        wSec.appendChild(el("a", { href: "#ders-" + w.id, class: "btn btn--secondary btn--sm" }, "Dərs " + w.id + ": " + (l ? l.title : "") + " (" + w.score + "/" + w.total + ") →"));
      });
      main.appendChild(wSec);
    }

    if (done === 0 && !Object.keys(scores).length) {
      var empty = el("div", { class: "card stack" });
      empty.appendChild(el("p", { class: "muted", style: "margin:0;" }, "Hələ nəticə yoxdur. İlk dərsdən başla!"));
      empty.appendChild(el("a", { href: "#ders-1", class: "btn btn--primary" }, "Dərs 1-ə keç"));
      main.appendChild(empty);
    }
  }

  /* ---- VIEW 6: Design System (#komponentler) ---- */
  function renderComponentsView() {
    currentLessonId = null;
    main.textContent = "";
    fillDefaultMenu();
    setActiveBottomNav("");
    document.title = "Dizayn Sistemi — Docker İnteraktiv Dərsliyi";
    var card = el("section", { class: "card stack" });
    card.appendChild(el("span", { class: "badge badge--accent" }, "Dizayn Sistemi"));
    card.appendChild(el("h1", null, "Rəng tokenləri və kontrast"));
    var grid = el("div", { class: "swatch-grid" });
    var cs = getComputedStyle(root);
    [
      ["--bg", "Səhifə fonu"], ["--surface", "Kart"], ["--surface-2", "İkinci səviyyə"], ["--border", "Sərhəd"],
      ["--text", "Əsas mətn"], ["--text-muted", "Köməkçi mətn"], ["--primary", "Link / düymə"], ["--accent", "Vurğu"],
      ["--success", "Uğur"], ["--warning", "Xəbərdarlıq"], ["--danger", "Silən / təhlükə"], ["--terminal-bg", "Terminal"]
    ].forEach(function (pair) {
      var val = cs.getPropertyValue(pair[0]).trim();
      var sw = el("div", { class: "swatch" });
      var c = el("div", { class: "swatch__color" }); c.style.backgroundColor = val;
      var info = el("div", { class: "swatch__info" });
      info.appendChild(el("div", { style: "font-weight:700;" }, pair[1]));
      info.appendChild(el("code", null, pair[0] + ": " + val));
      sw.appendChild(c); sw.appendChild(info); grid.appendChild(sw);
    });
    card.appendChild(grid);
    card.appendChild(el("a", { href: "#home", class: "btn btn--primary" }, "Ana səhifəyə qayıt"));
    main.appendChild(card);
  }

  function dispatch() {
    var r = DG.router.parseRoute();
    if (r.name === "home") renderHome();
    else if (r.name === "lesson") renderLesson(r.id);
    else if (r.name === "reference") renderReference();
    else if (r.name === "terminal") renderTerminalView();
    else if (r.name === "progress") renderProgressView();
    else if (r.name === "components") renderComponentsView();
    else renderHome();
  }

  window.addEventListener("hashchange", dispatch);
  dispatch();
})();
