/* Interactive animation players with IntersectionObserver & tab visibility pause */
(function () {
  "use strict";
  window.DockerGuide = window.DockerGuide || {};

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var activePlayers = [];

  function createStepPlayer(container, steps, opts) {
    if (!container || !steps || !steps.length) return null;
    var index = 0;
    var timer = null;
    var speedMs = (opts && opts.speedMs) || 1400;
    var offscreen = false;

    var items = Array.prototype.slice.call(container.querySelectorAll("[data-anim-step]"));
    var label = container.querySelector("[data-anim-label]");
    var playBtn = container.querySelector("[data-anim-play]");
    var stepBtn = container.querySelector("[data-anim-next]");
    var resetBtn = container.querySelector("[data-anim-reset]");
    var speedSel = container.querySelector("[data-anim-speed]");

    function render() {
      items.forEach(function (el, i) {
        el.classList.toggle("is-active", i <= index);
        el.classList.toggle("is-current", i === index);
      });
      if (label) {
        label.textContent = "Addım " + (index + 1) + " / " + steps.length + " — " + steps[index].label;
      }
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (playBtn) playBtn.textContent = "Başlat";
    }

    function start() {
      if (timer || prefersReduced || offscreen || document.hidden) return;
      if (playBtn) playBtn.textContent = "Fasilə";
      timer = window.setInterval(function () {
        index = (index + 1) % steps.length;
        render();
      }, speedMs);
    }

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (timer) stop();
        else {
          if (prefersReduced) {
            index = (index + 1) % steps.length;
            render();
            return;
          }
          start();
        }
      });
    }
    if (stepBtn) {
      stepBtn.addEventListener("click", function () {
        stop();
        index = (index + 1) % steps.length;
        render();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        stop();
        index = 0;
        render();
      });
    }
    if (speedSel) {
      speedSel.addEventListener("change", function () {
        speedMs = Number(speedSel.value) || 1400;
        if (timer) {
          stop();
          start();
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          offscreen = !entry.isIntersecting;
          if (offscreen && timer) stop();
        });
      }, { threshold: 0.1 });
      obs.observe(container);
    }

    var controller = { stop: stop, render: render };
    activePlayers.push(controller);
    render();
    return controller;
  }

  function createPullDiagramPlayer(container) {
    if (!container) return null;
    var layerData = [
      { id: "a2c4f8e1", name: "alpine-base", size: "3.4 MB" },
      { id: "7b91d03c", name: "openssl-libs", size: "8.1 MB" },
      { id: "e5f21a94", name: "nginx-bin", size: "6.2 MB" },
      { id: "1d8c6b07", name: "config-meta", size: "0.1 MB" }
    ];
    var step = 0; /* 0..4 (0 = manifest ready, 1..4 = layer downloaded) */
    var maxStep = layerData.length;
    var timer = null;
    var offscreen = false;

    container.textContent = "";

    var head = document.createElement("div");
    head.className = "row-wrap";
    head.style.justifyContent = "space-between";
    head.style.marginBottom = "10px";
    var title = document.createElement("strong");
    title.className = "small";
    title.textContent = "docker pull nginx:alpine — layer axını (nümunə)";
    var stepLabel = document.createElement("span");
    stepLabel.className = "xs muted";
    head.appendChild(title);
    head.appendChild(stepLabel);
    container.appendChild(head);

    var stage = document.createElement("div");
    stage.className = "anim-stage";

    var diag = document.createElement("div");
    diag.className = "pull-diagram";

    /* Left: Registry */
    var reg = document.createElement("div");
    reg.className = "pull-node";
    var regT = document.createElement("div");
    regT.className = "pull-node__title";
    regT.textContent = "Registry (Docker Hub)";
    reg.appendChild(regT);
    var regList = document.createElement("div");
    regList.className = "pull-layers";
    var regItems = layerData.map(function (ld) {
      var row = document.createElement("div");
      row.className = "pull-layer";
      var name = document.createElement("span");
      name.textContent = ld.id + " · " + ld.name;
      var st = document.createElement("span");
      st.className = "pull-layer__status";
      st.textContent = ld.size;
      row.appendChild(name);
      row.appendChild(st);
      regList.appendChild(row);
      return { row: row, st: st };
    });
    reg.appendChild(regList);

    /* Center: Transfer pipe with SVG + progress bar */
    var pipe = document.createElement("div");
    pipe.className = "pull-pipe";
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 120 40");
    svg.setAttribute("class", "pull-packet-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Layer paketinin registry-dən lokal cache-ə ötürülməsi");
    var track = document.createElementNS("http://www.w3.org/2000/svg", "line");
    track.setAttribute("x1", "10"); track.setAttribute("y1", "20");
    track.setAttribute("x2", "110"); track.setAttribute("y2", "20");
    track.setAttribute("stroke", "#355478"); track.setAttribute("stroke-width", "4");
    track.setAttribute("stroke-dasharray", "6 5");
    svg.appendChild(track);
    var pkt = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    pkt.setAttribute("x", "8"); pkt.setAttribute("y", "10");
    pkt.setAttribute("width", "22"); pkt.setAttribute("height", "20");
    pkt.setAttribute("rx", "4"); pkt.setAttribute("fill", "#22D3C5");
    pkt.setAttribute("class", "pull-packet");
    svg.appendChild(pkt);
    pipe.appendChild(svg);

    var pBar = document.createElement("div");
    pBar.className = "pull-progress";
    var pFill = document.createElement("div");
    pFill.className = "pull-progress__fill";
    pBar.appendChild(pFill);
    pipe.appendChild(pBar);

    var pctTxt = document.createElement("span");
    pctTxt.className = "xs mono";
    pctTxt.style.color = "#C3D4E8";
    pipe.appendChild(pctTxt);

    /* Right: Local Image Cache */
    var loc = document.createElement("div");
    loc.className = "pull-node";
    var locT = document.createElement("div");
    locT.className = "pull-node__title";
    locT.style.color = "#6EE7B7";
    locT.textContent = "Lokal Cache (Host)";
    loc.appendChild(locT);
    var locList = document.createElement("div");
    locList.className = "pull-layers";
    var locItems = layerData.map(function (ld) {
      var row = document.createElement("div");
      row.className = "pull-layer";
      var name = document.createElement("span");
      name.textContent = ld.id + " · " + ld.name;
      var st = document.createElement("span");
      st.className = "pull-layer__status";
      st.textContent = "Gözləyir";
      row.appendChild(name);
      row.appendChild(st);
      locList.appendChild(row);
      return { row: row, st: st };
    });
    loc.appendChild(locList);

    diag.appendChild(reg);
    diag.appendChild(pipe);
    diag.appendChild(loc);
    stage.appendChild(diag);
    container.appendChild(stage);

    /* Controls */
    var controls = document.createElement("div");
    controls.className = "row-wrap";
    var playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "btn btn--primary btn--sm";
    playBtn.textContent = "Başlat";
    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn btn--secondary btn--sm";
    nextBtn.textContent = "Addım";
    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn--ghost btn--sm";
    resetBtn.textContent = "Sıfırla";
    controls.appendChild(playBtn);
    controls.appendChild(nextBtn);
    controls.appendChild(resetBtn);
    container.appendChild(controls);

    function render() {
      var pct = Math.round((step / maxStep) * 100);
      pFill.style.width = pct + "%";
      pctTxt.textContent = pct + "%";
      pkt.style.transform = "translateX(" + Math.round((step / maxStep) * 82) + "px)";
      if (step === 0) {
        stepLabel.textContent = "Hazırdır — manifest oxunub (0 / " + maxStep + ")";
      } else if (step < maxStep) {
        stepLabel.textContent = "Endirilir: " + layerData[step - 1].id + " (" + step + " / " + maxStep + ")";
      } else {
        stepLabel.textContent = "Tamamlandı: nginx:alpine hazırdır (" + maxStep + " / " + maxStep + ")";
      }

      layerData.forEach(function (ld, i) {
        var isDone = i < step;
        var isCurrent = i === step - 1 && step < maxStep;
        regItems[i].row.classList.toggle("is-done", isDone);
        regItems[i].row.classList.toggle("is-downloading", isCurrent);
        regItems[i].st.textContent = isDone ? "Göndərildi" : (isCurrent ? "Axır..." : ld.size);

        locItems[i].row.classList.toggle("is-done", isDone && !isCurrent);
        locItems[i].row.classList.toggle("is-downloading", isCurrent);
        locItems[i].st.textContent = isCurrent ? "Yüklənir" : (isDone ? "Hazırdır ✓" : "Gözləyir");
      });
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      playBtn.textContent = "Başlat";
    }

    function start() {
      if (timer || offscreen || document.hidden) return;
      if (prefersReduced) {
        step = maxStep;
        render();
        return;
      }
      if (step >= maxStep) step = 0;
      playBtn.textContent = "Fasilə";
      timer = window.setInterval(function () {
        if (step < maxStep) {
          step++;
          render();
        } else {
          stop();
        }
      }, 900);
    }

    playBtn.addEventListener("click", function () {
      if (timer) stop();
      else start();
    });
    nextBtn.addEventListener("click", function () {
      stop();
      step = step < maxStep ? step + 1 : 0;
      render();
    });
    resetBtn.addEventListener("click", function () {
      stop();
      step = 0;
      render();
    });

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          offscreen = !entry.isIntersecting;
          if (offscreen && timer) stop();
        });
      }, { threshold: 0.1 });
      obs.observe(container);
    }

    /* Respect reduced-motion: show completed static stack immediately */
    if (prefersReduced) step = maxStep;
    render();
    var controller = { stop: stop, render: render };
    activePlayers.push(controller);
    return controller;
  }

  /* Generic reusable interactive card-scene player for run/stop/rm, port, volume, network, compose, swarm */
  function createSceneDiagramPlayer(container, config) {
    if (!container || !config || !config.frames || !config.frames.length) return null;
    var step = 0;
    var maxStep = config.frames.length - 1;
    var timer = null;
    var offscreen = false;

    container.textContent = "";

    var head = document.createElement("div");
    head.className = "row-wrap";
    head.style.justifyContent = "space-between";
    head.style.marginBottom = "10px";
    var title = document.createElement("strong");
    title.className = "small";
    title.textContent = config.title;
    var label = document.createElement("span");
    label.className = "xs muted";
    head.appendChild(title);
    head.appendChild(label);
    container.appendChild(head);

    var stage = document.createElement("div");
    stage.className = "anim-stage";
    var scene = document.createElement("div");
    scene.className = "dg-scene " + (config.cols === 2 ? "dg-scene--2" : "dg-scene--3");
    stage.appendChild(scene);

    var progress = document.createElement("div");
    progress.className = "pull-progress";
    progress.style.marginTop = "12px";
    var fill = document.createElement("div");
    fill.className = "pull-progress__fill";
    progress.appendChild(fill);
    stage.appendChild(progress);
    container.appendChild(stage);

    var controls = document.createElement("div");
    controls.className = "row-wrap";
    var playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "btn btn--primary btn--sm";
    playBtn.textContent = "Başlat";
    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn btn--secondary btn--sm";
    nextBtn.textContent = "Addım";
    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn--ghost btn--sm";
    resetBtn.textContent = "Sıfırla";
    controls.appendChild(playBtn);
    controls.appendChild(nextBtn);
    controls.appendChild(resetBtn);
    container.appendChild(controls);

    function render() {
      var frame = config.frames[step];
      label.textContent = "Addım " + (step + 1) + " / " + config.frames.length + " — " + frame.caption;
      fill.style.width = Math.round(((step + 1) / config.frames.length) * 100) + "%";
      scene.textContent = "";
      frame.boxes.forEach(function (b) {
        var box = document.createElement("div");
        box.className = "dg-box" + (b.state ? " is-" + b.state : "") + (b.pulse ? " is-pulse" : "");
        var bh = document.createElement("div");
        bh.className = "dg-box__head";
        bh.textContent = b.title;
        var bb = document.createElement("div");
        bb.className = "dg-box__body";
        bb.textContent = b.body;
        var bs = document.createElement("span");
        bs.className = "dg-box__status";
        var dot = document.createElement("span");
        dot.className = "dg-dot";
        dot.setAttribute("aria-hidden", "true");
        bs.appendChild(dot);
        bs.appendChild(document.createTextNode(b.status));
        box.appendChild(bh);
        box.appendChild(bb);
        box.appendChild(bs);
        scene.appendChild(box);
      });
    }

    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
      playBtn.textContent = "Başlat";
    }

    function start() {
      if (timer || offscreen || document.hidden) return;
      if (prefersReduced) { step = maxStep; render(); return; }
      if (step >= maxStep) step = 0;
      playBtn.textContent = "Fasilə";
      timer = window.setInterval(function () {
        if (step < maxStep) { step++; render(); }
        else stop();
      }, 1250);
    }

    playBtn.addEventListener("click", function () { if (timer) stop(); else start(); });
    nextBtn.addEventListener("click", function () { stop(); step = step < maxStep ? step + 1 : 0; render(); });
    resetBtn.addEventListener("click", function () { stop(); step = 0; render(); });

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          offscreen = !entry.isIntersecting;
          if (offscreen && timer) stop();
        });
      }, { threshold: 0.1 });
      obs.observe(container);
    }

    if (prefersReduced) step = maxStep;
    render();
    var controller = { stop: stop, render: render };
    activePlayers.push(controller);
    return controller;
  }

  var DIAGRAM_CONFIGS = {
    10: {
      title: "docker run — qəlibdən canlı container-ə",
      cols: 3,
      frames: [
        { caption: "Image qəlibi hazırdır", boxes: [
          { title: "Image", body: "nginx:alpine (yalnız oxunur layer-lər)", status: "Hazırdır", state: "active" },
          { title: "Container", body: "Hələ yaradılmayıb", status: "Gözləyir" },
          { title: "Host Port", body: "localhost:8080 bağlı deyil", status: "Bağlıdır" }
        ]},
        { caption: "docker create icra olunur", boxes: [
          { title: "Image", body: "nginx:alpine yerində qalır", status: "Qəlib", state: "ok" },
          { title: "Container: web", body: "Yazılan (writable) qat əlavə edildi", status: "created", state: "warn", pulse: true },
          { title: "Host Port", body: "8080 → 80 təyin olundu", status: "Hazır" }
        ]},
        { caption: "docker start → running", boxes: [
          { title: "Image", body: "nginx:alpine dəyişmədi", status: "Qəlib", state: "ok" },
          { title: "Container: web", body: "nginx əsas prosesi aktivdir", status: "running", state: "ok", pulse: true },
          { title: "Host Port", body: "http://localhost:8080 cavab verir", status: "Açıqdır ✓", state: "ok" }
        ]}
      ]
    },
    11: {
      title: "docker stop vs kill — siqnal axını",
      cols: 3,
      frames: [
        { caption: "Container işləyir", boxes: [
          { title: "CLI", body: "docker stop -t 10 web", status: "Hazır", state: "active" },
          { title: "Proses (PID 1)", body: "Sorğular qəbul edilir", status: "running", state: "ok", pulse: true },
          { title: "Data / Bağlantı", body: "Açıq sessiyalar var", status: "Aktiv", state: "ok" }
        ]},
        { caption: "SIGTERM göndərildi", boxes: [
          { title: "CLI", body: "10 saniyə gözləyir...", status: "SIGTERM", state: "warn" },
          { title: "Proses (PID 1)", body: "Təmiz bağlanma aparır", status: "Stopping", state: "warn", pulse: true },
          { title: "Data / Bağlantı", body: "Fayllar yadda saxlanır", status: "Yekunlaşır", state: "warn" }
        ]},
        { caption: "Timeout bitdi → SIGKILL (exited)", boxes: [
          { title: "CLI", body: "web dayandırıldı", status: "Tamamlandı", state: "ok" },
          { title: "Proses (PID 1)", body: "Dayandı (exit 0 / 137)", status: "exited", state: "danger" },
          { title: "Image", body: "nginx:alpine toxunulmadı", status: "Qalır ✓", state: "ok" }
        ]}
      ]
    },
    23: {
      title: "docker volume — container silinir, data qalır",
      cols: 3,
      frames: [
        { caption: "Container v1 + pgdata volume", boxes: [
          { title: "Container v1", body: "postgres:16-alpine (db-1)", status: "running", state: "ok", pulse: true },
          { title: "Volume: pgdata", body: "users (125 sətir), orders (48 sətir)", status: "Qoşulub", state: "active" },
          { title: "Container v2", body: "Hələ yoxdur", status: "Gözləyir" }
        ]},
        { caption: "Container v1 silinir (docker rm -f db-1)", boxes: [
          { title: "Container v1", body: "Yazılan qatı ilə birlikdə silindi", status: "Silindi", state: "danger" },
          { title: "Volume: pgdata", body: "users (125 sətir), orders (48 sətir)", status: "Qorunur ✓", state: "ok", pulse: true },
          { title: "Container v2", body: "Yeniləmə üçün hazırlanır", status: "Hazırlanır", state: "warn" }
        ]},
        { caption: "Yeni container eyni volume ilə qoşulur", boxes: [
          { title: "Container v1", body: "Artıq yoxdur", status: "Silindi" },
          { title: "Volume: pgdata", body: "Eyni 125 + 48 sətir oxunur", status: "Qoşulub ✓", state: "ok" },
          { title: "Container v2", body: "postgres:16-alpine (db-2)", status: "running ✓", state: "ok", pulse: true }
        ]}
      ]
    },
    25: {
      title: "docker network — şəbəkə təcridi",
      cols: 3,
      frames: [
        { caption: "Eyni user-defined bridge: app-net", boxes: [
          { title: "web (app-net)", body: "http://api:3000 çağırır", status: "Göndərir", state: "active", pulse: true },
          { title: "api (app-net)", body: "DNS: 'api' → 172.18.0.3", status: "İcazə var ✓", state: "ok" },
          { title: "other (isolated)", body: "Fərqli şəbəkə (172.19.0.2)", status: "Təcrid edilib" }
        ]},
        { caption: "Fərqli şəbəkəyə paket bloklanır", boxes: [
          { title: "web (app-net)", body: "http://other:3000 sınayır", status: "Sorğu", state: "warn" },
          { title: "api (app-net)", body: "app-net daxilində əlçatandır", status: "OK ✓", state: "ok" },
          { title: "other (isolated)", body: "Başqa şəbəkədədir", status: "Bloklandı ✕", state: "danger", pulse: true }
        ]}
      ]
    },
    26: {
      title: "Port mapping (-p 8080:80) — paket axını",
      cols: 3,
      frames: [
        { caption: "Brauzer host portuna müraciət edir", boxes: [
          { title: "Brauzer (Host)", body: "GET http://localhost:8080", status: "Sorğu", state: "active", pulse: true },
          { title: "Port yönləndirmə", body: "-p 8080:80 (host → container)", status: "Gözləyir" },
          { title: "Container: web", body: "nginx :80 portunu dinləyir", status: "Hazır", state: "ok" }
        ]},
        { caption: "Docker NAT paketi 80-ə yönəldir", boxes: [
          { title: "Brauzer (Host)", body: "8080 portundan cavab gözləyir", status: "Gözləyir", state: "active" },
          { title: "Port yönləndirmə", body: "0.0.0.0:8080 → 172.17.0.2:80", status: "Ötürülür", state: "warn", pulse: true },
          { title: "Container: web", body: "nginx :80 sorğunu alır", status: "Emal edir", state: "active" }
        ]},
        { caption: "HTTP 200 OK geri qayıdır", boxes: [
          { title: "Brauzer (Host)", body: "HTTP 200 OK — səhifə açıldı", status: "Uğurlu ✓", state: "ok" },
          { title: "Port yönləndirmə", body: "8080 ↔ 80 bağlantısı aktivdir", status: "Aktiv ✓", state: "ok" },
          { title: "Container: web", body: "Cavab göndərildi", status: "running ✓", state: "ok" }
        ]}
      ]
    },
    27: {
      title: "docker compose up — asılılıq sırası",
      cols: 3,
      frames: [
        { caption: "1. db servisi başlayır", boxes: [
          { title: "db (postgres)", body: "healthcheck: pg_isready", status: "starting", state: "warn", pulse: true },
          { title: "api (node)", body: "depends_on: db (healthy)", status: "Gözləyir" },
          { title: "web (nginx)", body: "ports: 8080:80", status: "Gözləyir" }
        ]},
        { caption: "2. db healthy oldu → api qalxır", boxes: [
          { title: "db (postgres)", body: "pg_isready uğurlu!", status: "healthy ✓", state: "ok" },
          { title: "api (node)", body: "DB_HOST=db qoşuldu", status: "starting", state: "active", pulse: true },
          { title: "web (nginx)", body: "api-nin açılmasını gözləyir", status: "Gözləyir" }
        ]},
        { caption: "3. Bütün stack hazırdır", boxes: [
          { title: "db (postgres)", body: "Named volume: pgdata", status: "healthy ✓", state: "ok" },
          { title: "api (node)", body: "Port :3000 (daxili)", status: "running ✓", state: "ok" },
          { title: "web (nginx)", body: "http://localhost:8080", status: "running ✓", state: "ok", pulse: true }
        ]}
      ]
    },
    34: {
      title: "Docker Swarm — 3 replika və avtomatik bərpa",
      cols: 3,
      frames: [
        { caption: "3 replika 3 node-a paylanıb", boxes: [
          { title: "Node 1 (Manager)", body: "web.1 running", status: "Healthy ✓", state: "ok" },
          { title: "Node 2 (Worker)", body: "web.2 running", status: "Healthy ✓", state: "ok" },
          { title: "Node 3 (Worker)", body: "web.3 running", status: "Healthy ✓", state: "ok" }
        ]},
        { caption: "Node 2 sıradan çıxdı!", boxes: [
          { title: "Node 1 (Manager)", body: "web.1 running (itkini görür)", status: "Planlayır", state: "warn", pulse: true },
          { title: "Node 2 (Worker)", body: "Əlaqə kəsildi (web.2 düşdü)", status: "Down ✕", state: "danger" },
          { title: "Node 3 (Worker)", body: "web.3 running", status: "Healthy ✓", state: "ok" }
        ]},
        { caption: "Manager web.2-ni Node 3-ə köçürdü", boxes: [
          { title: "Node 1 (Manager)", body: "web.1 running", status: "Healthy ✓", state: "ok" },
          { title: "Node 2 (Worker)", body: "Oflayn", status: "Down", state: "danger" },
          { title: "Node 3 (Worker)", body: "web.3 + web.2 (yenidən açıldı)", status: "3/3 replika ✓", state: "ok", pulse: true }
        ]}
      ]
    }
  };

  /* Share diagrams with closely related lessons */
  DIAGRAM_CONFIGS[13] = DIAGRAM_CONFIGS[10];
  DIAGRAM_CONFIGS[24] = DIAGRAM_CONFIGS[23];
  DIAGRAM_CONFIGS[29] = DIAGRAM_CONFIGS[27];
  DIAGRAM_CONFIGS[33] = DIAGRAM_CONFIGS[34];
  DIAGRAM_CONFIGS[41] = DIAGRAM_CONFIGS[27];
  DIAGRAM_CONFIGS[42] = DIAGRAM_CONFIGS[27];

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      activePlayers.forEach(function (p) { p.stop(); });
    }
  });

  window.DockerGuide.animations = {
    createStepPlayer: createStepPlayer,
    createPullDiagramPlayer: createPullDiagramPlayer,
    createSceneDiagramPlayer: createSceneDiagramPlayer,
    DIAGRAM_CONFIGS: DIAGRAM_CONFIGS
  };
})();
