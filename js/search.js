/* Global Search & Command Palette (Ctrl+K / Cmd+K / '/') — safe DOM */
(function () {
  "use strict";
  var DG = window.DockerGuide = window.DockerGuide || {};
  var RECENT_KEY = "docker-guide-recent-search";

  function readRecent() {
    try {
      var arr = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      return Array.isArray(arr) ? arr.slice(0, 5) : [];
    } catch (e) { return []; }
  }
  function pushRecent(q) {
    if (!q) return;
    var list = readRecent().filter(function (x) { return x !== q; });
    list.unshift(q);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5))); } catch (e) { /* ignore */ }
  }

  function matchScore(hay, needle) {
    var h = hay.toLowerCase();
    var n = needle.toLowerCase();
    if (h === n) return 100;
    if (h.indexOf(n) === 0) return 80;
    if (h.indexOf(n) !== -1) return 50;
    return 0;
  }

  function searchAll(query) {
    var q = (query || "").trim().toLowerCase();
    if (!q) return { commands: [], lessons: [] };

    var cmds = (DG.commands || []).map(function (c) {
      var best = Math.max(
        matchScore(c.name, q),
        matchScore(c.desc, q),
        (c.aliases || []).reduce(function (m, a) { return Math.max(m, matchScore(a, q)); }, 0)
      );
      return { item: c, score: best };
    }).filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 8)
      .map(function (x) { return x.item; });

    var lessons = (DG.lessons || []).map(function (l) {
      var best = Math.max(
        matchScore(l.title, q),
        matchScore(l.sectionTitle, q),
        matchScore((l.commands || []).join(" "), q)
      );
      return { item: l, score: best };
    }).filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 5)
      .map(function (x) { return x.item; });

    return { commands: cmds, lessons: lessons };
  }

  function mountPalette(opts) {
    var modal = document.getElementById("search-modal");
    var input = document.getElementById("search-modal-input");
    var resultsEl = document.getElementById("search-modal-results");
    if (!modal || !input || !resultsEl) return null;

    var selectedIdx = 0;
    var items = [];

    function render() {
      resultsEl.textContent = "";
      items = [];
      var q = input.value.trim();

      if (!q) {
        var recent = readRecent();
        if (recent.length) {
          var rh = document.createElement("div");
          rh.className = "xs muted";
          rh.style.marginBottom = "6px";
          rh.textContent = "Son axtarışlar";
          resultsEl.appendChild(rh);
          var rRow = document.createElement("div");
          rRow.className = "row-wrap";
          rRow.style.marginBottom = "12px";
          recent.forEach(function (term) {
            var chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chip";
            chip.textContent = term;
            chip.addEventListener("click", function () { input.value = term; render(); input.focus(); });
            rRow.appendChild(chip);
          });
          resultsEl.appendChild(rRow);
        }
        var ph = document.createElement("div");
        ph.className = "xs muted";
        ph.style.marginBottom = "6px";
        ph.textContent = "Populyar komandalar";
        resultsEl.appendChild(ph);
        var pRow = document.createElement("div");
        pRow.className = "row-wrap";
        ["run", "ps", "pull", "logs", "compose up", "rm"].forEach(function (p) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "chip";
          b.textContent = p;
          b.addEventListener("click", function () { input.value = p; render(); input.focus(); });
          pRow.appendChild(b);
        });
        resultsEl.appendChild(pRow);
        return;
      }

      var res = searchAll(q);
      if (!res.commands.length && !res.lessons.length) {
        var empty = document.createElement("p");
        empty.className = "small muted";
        empty.textContent = "Nəticə tapılmadı. Oxşar təkliflər: run, pull, ps, logs, volume, compose.";
        resultsEl.appendChild(empty);
        return;
      }

      res.commands.forEach(function (c) {
        var row = document.createElement("div");
        row.className = "row-wrap";
        row.style.justifyContent = "space-between";
        row.style.padding = "8px 10px";
        row.style.borderRadius = "8px";
        row.style.border = "1px solid var(--border)";
        row.style.marginBottom = "6px";
        row.style.background = "var(--surface-2)";

        var left = document.createElement("button");
        left.type = "button";
        left.className = "btn btn--ghost btn--sm";
        left.style.textAlign = "left";
        left.style.flex = "1";
        left.style.justifyContent = "flex-start";
        left.textContent = c.name + " — " + c.desc;
        left.addEventListener("click", function () {
          pushRecent(q);
          if (opts.onClose) opts.onClose();
          window.location.hash = "#arayis";
          if (opts.onSelectCommand) opts.onSelectCommand(c);
        });

        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn--primary btn--sm";
        copyBtn.textContent = "Kopyala";
        copyBtn.addEventListener("click", function () {
          pushRecent(q);
          if (opts.onCopy) opts.onCopy(c.example);
        });

        row.appendChild(left);
        row.appendChild(copyBtn);
        resultsEl.appendChild(row);
        items.push(left);
      });

      res.lessons.forEach(function (l) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn--secondary btn--block btn--sm";
        btn.style.justifyContent = "flex-start";
        btn.style.marginBottom = "6px";
        btn.textContent = "Dərs " + l.id + ": " + l.title + " (" + l.sectionTitle + ")";
        btn.addEventListener("click", function () {
          pushRecent(q);
          if (opts.onClose) opts.onClose();
          window.location.hash = "#ders-" + l.id;
        });
        resultsEl.appendChild(btn);
        items.push(btn);
      });
      selectedIdx = 0;
    }

    input.addEventListener("input", render);
    input.addEventListener("keydown", function (e) {
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = Math.min(items.length - 1, selectedIdx + 1);
        items[selectedIdx].focus();
      } else if (e.key === "Enter" && items[selectedIdx]) {
        e.preventDefault();
        items[selectedIdx].click();
      }
    });

    return { render: render, focus: function () { input.focus(); input.select(); } };
  }

  DG.search = {
    searchAll: searchAll,
    mountPalette: mountPalette
  };
})();
