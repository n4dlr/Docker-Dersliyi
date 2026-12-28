/* Terminal Simulator — safe DOM (no eval, no innerHTML with user input) */
(function () {
  "use strict";
  var DG = window.DockerGuide = window.DockerGuide || {};

  function freshState() {
    return {
      images: ["alpine:latest", "nginx:alpine"],
      containers: [],
      volumes: [],
      networks: ["bridge", "host", "none"],
      history: []
    };
  }

  var state = freshState();
  var histIdx = -1;
  var known = ["help", "clear", "reset", "docker pull", "docker images", "docker image ls", "docker run", "docker ps", "docker stop", "docker start", "docker rm", "docker rmi", "docker logs", "docker volume", "docker network"];

  function randId() {
    var chars = "0123456789abcdef";
    var out = "";
    for (var i = 0; i < 12; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function suggest(raw) {
    var q = raw.toLowerCase();
    var hit = known.find(function (k) { return k.indexOf(q.split(" ")[0]) !== -1 || q.indexOf(k.split(" ")[0]) !== -1; });
    return hit || "help";
  }

  function execCommand(rawInput) {
    var input = (rawInput || "").trim();
    if (!input) return { lines: [] };
    state.history.push(input);
    histIdx = state.history.length;

    if (input === "clear") return { clear: true, lines: [] };
    if (input === "reset") {
      state = freshState();
      return { lines: [{ cls: "ok", text: "Simulyator ilkin vəziyyətə qaytarıldı (alpine:latest, nginx:alpine)." }] };
    }
    if (input === "help") {
      return {
        lines: [
          { cls: "ok", text: "Dəstəklənən simulyasiya komandaları:" },
          { cls: "", text: "  docker pull <image> | docker images | docker ps [-a]" },
          { cls: "", text: "  docker run [-d] [--name ad] [-p 8080:80] <image>" },
          { cls: "", text: "  docker stop <ad> | docker start <ad> | docker logs <ad>" },
          { cls: "", text: "  docker rm [-f] <ad> | docker rmi <image>" },
          { cls: "", text: "  docker volume create|ls|rm <ad>" },
          { cls: "", text: "  docker network create|ls|rm <ad>" },
          { cls: "", text: "  help | clear | reset" }
        ]
      };
    }

    var parts = input.split(/\s+/);
    if (parts[0] !== "docker") {
      return { lines: [{ cls: "err", text: "Naməlum komanda: '" + parts[0] + "'. Təklif: " + suggest(input) }] };
    }
    var sub = parts[1];
    var args = parts.slice(2);

    if (sub === "images" || (sub === "image" && args[0] === "ls")) {
      var out = [{ cls: "", text: "REPOSITORY          TAG       SIZE" }];
      state.images.forEach(function (img) {
        var sp = img.split(":");
        out.push({ cls: "ok", text: sp[0].padEnd(20, " ") + (sp[1] || "latest").padEnd(10, " ") + "sim" });
      });
      return { lines: out };
    }

    if (sub === "pull") {
      var imgName = args[0];
      if (!imgName) return { lines: [{ cls: "err", text: "Image adı yazılmayıb. Nümunə: docker pull alpine" }] };
      if (imgName.indexOf(":") === -1) imgName += ":latest";
      if (state.images.indexOf(imgName) === -1) state.images.push(imgName);
      return { lines: [{ cls: "ok", text: imgName + " yükləndi (simulyasiya)." }] };
    }

    if (sub === "run") {
      var name = "";
      var port = "";
      var image = "";
      for (var i = 0; i < args.length; i++) {
        if (args[i] === "--name" && args[i + 1]) { name = args[++i]; }
        else if (args[i] === "-p" && args[i + 1]) { port = args[++i]; }
        else if (args[i][0] === "-") { continue; }
        else { image = args[i]; break; }
      }
      if (!image) return { lines: [{ cls: "err", text: "Image göstərilməyib. Nümunə: docker run -d --name web -p 8080:80 nginx:alpine" }] };
      if (image.indexOf(":") === -1) image += ":latest";
      if (state.images.indexOf(image) === -1) state.images.push(image);
      if (!name) name = "ctr-" + randId().slice(0, 4);
      if (state.containers.some(function (c) { return c.name === name; })) {
        return { lines: [{ cls: "err", text: "Xəta: '" + name + "' adlı container artıq mövcuddur. Başqa --name seçin." }] };
      }
      var id = randId();
      state.containers.push({ id: id, name: name, image: image, status: "running", port: port, logs: ["[" + name + "] Started from " + image + (port ? " on " + port : "")] });
      return { lines: [{ cls: "ok", text: id + " (" + name + " işə salındı)" }] };
    }

    if (sub === "ps") {
      var showAll = args.indexOf("-a") !== -1;
      var list = showAll ? state.containers : state.containers.filter(function (c) { return c.status === "running"; });
      if (!list.length) return { lines: [{ cls: "", text: "Container yoxdur. Nümunə: docker run -d --name web -p 8080:80 nginx:alpine" }] };
      var lines = [{ cls: "", text: "ID            NAME      IMAGE           STATUS    PORT" }];
      list.forEach(function (c) {
        lines.push({ cls: c.status === "running" ? "ok" : "", text: c.id.slice(0, 12) + "  " + c.name.padEnd(10, " ") + c.image.padEnd(16, " ") + c.status.padEnd(10, " ") + (c.port || "-") });
      });
      return { lines: lines };
    }

    if (sub === "stop") {
      var stTarget = state.containers.find(function (c) { return c.name === args[0] || c.id.indexOf(args[0]) === 0; });
      if (!stTarget) return { lines: [{ cls: "err", text: "Container tapılmadı: " + (args[0] || "") }] };
      stTarget.status = "exited";
      stTarget.logs.push("[" + stTarget.name + "] SIGTERM alındı → dayandırıldı");
      return { lines: [{ cls: "ok", text: stTarget.name }] };
    }

    if (sub === "start") {
      var srTarget = state.containers.find(function (c) { return c.name === args[0] || c.id.indexOf(args[0]) === 0; });
      if (!srTarget) return { lines: [{ cls: "err", text: "Container tapılmadı: " + (args[0] || "") }] };
      srTarget.status = "running";
      srTarget.logs.push("[" + srTarget.name + "] Yenidən işə salındı");
      return { lines: [{ cls: "ok", text: srTarget.name }] };
    }

    if (sub === "rm") {
      var force = args.indexOf("-f") !== -1;
      var rmName = args.find(function (a) { return a[0] !== "-"; });
      var idx = state.containers.findIndex(function (c) { return c.name === rmName || c.id.indexOf(rmName) === 0; });
      if (idx === -1) return { lines: [{ cls: "err", text: "Container tapılmadı: " + (rmName || "") }] };
      if (state.containers[idx].status === "running" && !force) {
        return { lines: [{ cls: "err", text: "Xəta: '" + state.containers[idx].name + "' hazırda işləyir. Əvvəl stop edin və ya -f istifadə edin." }] };
      }
      var removed = state.containers.splice(idx, 1)[0];
      return { lines: [{ cls: "ok", text: removed.name + " silindi." }] };
    }

    if (sub === "rmi") {
      var ri = state.images.findIndex(function (im) { return im === args[0] || im === args[0] + ":latest"; });
      if (ri === -1) return { lines: [{ cls: "err", text: "Image tapılmadı: " + (args[0] || "") }] };
      var inUse = state.containers.some(function (c) { return c.image === state.images[ri]; });
      if (inUse) return { lines: [{ cls: "err", text: "Xəta: Bu image container tərəfindən istifadə olunur. Əvvəl container-i silin." }] };
      return { lines: [{ cls: "ok", text: "Deleted: " + state.images.splice(ri, 1)[0] }] };
    }

    if (sub === "logs") {
      var lt = state.containers.find(function (c) { return c.name === args[0] || c.id.indexOf(args[0]) === 0; });
      if (!lt) return { lines: [{ cls: "err", text: "Container tapılmadı: " + (args[0] || "") }] };
      return { lines: lt.logs.map(function (l) { return { cls: "", text: l }; }) };
    }

    if (sub === "volume") {
      if (args[0] === "ls") return { lines: state.volumes.length ? state.volumes.map(function (v) { return { cls: "ok", text: "local   " + v }; }) : [{ cls: "", text: "(boş — docker volume create pgdata)" }] };
      if (args[0] === "create" && args[1]) {
        if (state.volumes.indexOf(args[1]) === -1) state.volumes.push(args[1]);
        return { lines: [{ cls: "ok", text: args[1] }] };
      }
      if (args[0] === "rm" && args[1]) {
        var vi = state.volumes.indexOf(args[1]);
        if (vi === -1) return { lines: [{ cls: "err", text: "Volume tapılmadı: " + args[1] }] };
        state.volumes.splice(vi, 1);
        return { lines: [{ cls: "ok", text: args[1] + " silindi." }] };
      }
      return { lines: [{ cls: "err", text: "İstifadə: docker volume create|ls|rm <ad>" }] };
    }

    if (sub === "network") {
      if (args[0] === "ls") return { lines: state.networks.map(function (n) { return { cls: "ok", text: n }; }) };
      if (args[0] === "create" && args[1]) {
        if (state.networks.indexOf(args[1]) === -1) state.networks.push(args[1]);
        return { lines: [{ cls: "ok", text: args[1] + " şəbəkəsi yaradıldı." }] };
      }
      if (args[0] === "rm" && args[1]) {
        if (["bridge", "host", "none"].indexOf(args[1]) !== -1) return { lines: [{ cls: "err", text: "Defolt şəbəkə silinə bilməz." }] };
        var ni = state.networks.indexOf(args[1]);
        if (ni === -1) return { lines: [{ cls: "err", text: "Şəbəkə tapılmadı: " + args[1] }] };
        state.networks.splice(ni, 1);
        return { lines: [{ cls: "ok", text: args[1] + " silindi." }] };
      }
      return { lines: [{ cls: "err", text: "İstifadə: docker network create|ls|rm <ad>" }] };
    }

    return { lines: [{ cls: "err", text: "Simulyatorda dəstəklənməyən komanda: '" + input + "'. Təklif: " + suggest(input) }] };
  }

  function mountTerminal(host) {
    if (!host) return;
    host.textContent = "";

    var notice = document.createElement("div");
    notice.className = "callout callout--note";
    notice.style.marginBottom = "16px";
    var nt = document.createElement("p");
    nt.className = "callout__body";
    nt.textContent = "Bu interaktiv simulyatordur — real Docker komandası icra etmir. 'help' yazıb dəstəklənən komandaları görün.";
    notice.appendChild(nt);
    host.appendChild(notice);

    var layout = document.createElement("div");
    layout.className = "grid grid--2";
    layout.style.alignItems = "start";

    /* Left: Terminal */
    var termCard = document.createElement("div");
    termCard.className = "terminal-box stack";

    var output = document.createElement("div");
    output.setAttribute("aria-live", "polite");
    output.style.minHeight = "220px";
    output.style.maxHeight = "340px";
    output.style.overflowY = "auto";
    output.style.whiteSpace = "pre-wrap";

    function appendLine(text, cls) {
      var d = document.createElement("div");
      if (cls === "cmd") d.className = "terminal-line--cmd";
      if (cls === "ok") d.className = "terminal-line--ok";
      if (cls === "err") d.className = "terminal-line--err";
      d.textContent = text;
      output.appendChild(d);
      output.scrollTop = output.scrollHeight;
    }

    appendLine("Docker İnteraktiv Simulyator hazırdır. 'help' yazın.", "ok");

    var quickRow = document.createElement("div");
    quickRow.className = "chip-bar";
    ["docker ", "ps", "run ", "-d ", "-p 8080:80 ", "--name web ", "help"].forEach(function (tok) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = tok.trim();
      b.addEventListener("click", function () {
        inputEl.value += tok;
        inputEl.focus();
      });
      quickRow.appendChild(b);
    });

    var form = document.createElement("form");
    form.className = "row-wrap";
    form.style.flexWrap = "nowrap";
    var inputEl = document.createElement("input");
    inputEl.type = "text";
    inputEl.className = "search-box__input";
    inputEl.style.paddingLeft = "12px";
    inputEl.placeholder = "docker run -d --name web -p 8080:80 nginx:alpine";
    inputEl.setAttribute("aria-label", "Terminal komanda sahəsi");
    var runBtn = document.createElement("button");
    runBtn.type = "submit";
    runBtn.className = "btn btn--primary btn--sm";
    runBtn.textContent = "İcra et";
    form.appendChild(inputEl);
    form.appendChild(runBtn);

    termCard.appendChild(output);
    termCard.appendChild(quickRow);
    termCard.appendChild(form);

    /* Right: Live state panel */
    var stateCard = document.createElement("div");
    stateCard.className = "card stack";
    function renderState() {
      stateCard.textContent = "";
      var h = document.createElement("h3");
      h.style.margin = "0";
      h.textContent = "Canlı vəziyyət paneli";
      stateCard.appendChild(h);
      [
        ["Images", state.images],
        ["Containers", state.containers.map(function (c) { return c.name + " (" + c.status + ")"; })],
        ["Volumes", state.volumes],
        ["Networks", state.networks]
      ].forEach(function (pair) {
        var box = document.createElement("div");
        var lbl = document.createElement("div");
        lbl.className = "xs muted";
        lbl.style.fontWeight = "700";
        lbl.textContent = pair[0] + " (" + pair[1].length + ")";
        var val = document.createElement("div");
        val.className = "small mono";
        val.textContent = pair[1].length ? pair[1].join(", ") : "(boş)";
        box.appendChild(lbl);
        box.appendChild(val);
        stateCard.appendChild(box);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = inputEl.value;
      inputEl.value = "";
      appendLine("$ " + val, "cmd");
      var res = execCommand(val);
      if (res.clear) output.textContent = "";
      res.lines.forEach(function (ln) { appendLine(ln.text, ln.cls); });
      renderState();
    });

    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && state.history.length) {
        e.preventDefault();
        histIdx = Math.max(0, histIdx - 1);
        inputEl.value = state.history[histIdx] || "";
      } else if (e.key === "ArrowDown" && state.history.length) {
        e.preventDefault();
        histIdx = Math.min(state.history.length, histIdx + 1);
        inputEl.value = state.history[histIdx] || "";
      } else if (e.key === "Tab") {
        e.preventDefault();
        var hit = known.find(function (k) { return k.indexOf(inputEl.value) === 0; });
        if (hit) inputEl.value = hit + " ";
      }
    });

    renderState();
    layout.appendChild(termCard);
    layout.appendChild(stateCard);
    host.appendChild(layout);
  }

  DG.terminal = {
    execCommand: execCommand,
    mountTerminal: mountTerminal
  };
})();
