/* Terminal Simulator — safe DOM (no eval, no innerHTML with user input) */
(function () {
  "use strict";
  var DG = window.DockerGuide = window.DockerGuide || {};

  var REGISTRY_IMAGES = [
    "alpine", "nginx", "ubuntu", "redis", "postgres", "mysql",
    "node", "python", "busybox", "hello-world", "debian", "httpd",
    "mongo", "rabbitmq"
  ];

  var KNOWN_CMDS = [
    "help", "clear", "reset",
    "docker pull", "docker images", "docker image ls",
    "docker run", "docker ps", "docker stop", "docker start", "docker restart",
    "docker rm", "docker rmi", "docker logs", "docker exec", "docker inspect",
    "docker build", "docker compose", "docker volume", "docker network"
  ];

  var DOCKER_SUBS = [
    "pull", "images", "image", "run", "ps", "stop", "start", "restart",
    "rm", "rmi", "logs", "exec", "inspect", "build", "compose", "volume", "network"
  ];

  function freshState() {
    return {
      images: ["alpine:latest", "nginx:alpine"],
      containers: [],
      volumes: [],
      networks: ["bridge", "host", "none"],
      compose: { project: "demo-app", active: false, services: ["web", "db"], volume: "demo_pgdata", network: "demo_default" },
      history: []
    };
  }

  var state = freshState();
  var histIdx = -1;

  function randId() {
    var chars = "0123456789abcdef";
    var out = "";
    for (var i = 0; i < 12; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function levenshtein(a, b) {
    var m = a.length, n = b.length;
    var dp = [];
    for (var i = 0; i <= m; i++) {
      dp[i] = [i];
      for (var j = 1; j <= n; j++) dp[i][j] = i === 0 ? j : 0;
    }
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var cost = a[r - 1] === b[c - 1] ? 0 : 1;
        dp[r][c] = Math.min(dp[r - 1][c] + 1, dp[r][c - 1] + 1, dp[r - 1][c - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function findCloseSuggestion(word, candidates) {
    var w = (word || "").toLowerCase();
    if (!w || w.length < 2) return null;
    var best = null;
    var bestDist = Infinity;
    candidates.forEach(function (cand) {
      var d = levenshtein(w, cand);
      if (d < bestDist) {
        bestDist = d;
        best = cand;
      }
    });
    /* Only suggest when genuinely close (max distance 2, or 1 for short words) */
    var maxAllowed = w.length <= 3 ? 1 : 2;
    return bestDist <= maxAllowed ? best : null;
  }

  function normalizeImage(raw) {
    var name = (raw || "").trim();
    if (!name) return "";
    return name.indexOf(":") === -1 ? name + ":latest" : name;
  }

  function imageRepoBase(fullName) {
    var noTag = fullName.split(":")[0];
    var parts = noTag.split("/");
    return parts[parts.length - 1].toLowerCase();
  }

  function isKnownRegistryImage(fullName) {
    var repo = imageRepoBase(fullName);
    return REGISTRY_IMAGES.indexOf(repo) !== -1;
  }

  function extractHostPort(portSpec) {
    if (!portSpec) return "";
    var p = String(portSpec).split("/")[0];
    var parts = p.split(":");
    if (parts.length === 2) return parts[0];
    if (parts.length === 3) return parts[1];
    return "";
  }

  function simulateExec(container, cmdParts, user, workdir) {
    if (!cmdParts.length) {
      return { lines: [{ cls: "err", text: "İstifadə: docker exec [OPTIONS] CONTAINER COMMAND [ARG...]" }] };
    }
    var bin = cmdParts[0];
    var rest = cmdParts.slice(1);
    var dir = workdir || "/";
    var who = user || "root";

    if (bin === "sh" || bin === "bash") {
      if (rest[0] === "-c" && rest.length > 1) {
        return simulateExec(container, rest.slice(1).join(" ").replace(/^['"]|['"]$/g, "").split(/\s+/), who, dir);
      }
      return { lines: [{ cls: "ok", text: "(simulyasiya: " + container.name + " daxilində " + bin + " sessiyası açıldı, dir=" + dir + ", user=" + who + ")" }] };
    }
    if (bin === "whoami") return { lines: [{ cls: "ok", text: who }] };
    if (bin === "pwd") return { lines: [{ cls: "ok", text: dir }] };
    if (bin === "id") return { lines: [{ cls: "ok", text: who === "root" ? "uid=0(root) gid=0(root)" : "uid=1000(" + who + ") gid=1000(" + who + ")" }] };
    if (bin === "ls") return { lines: [{ cls: "ok", text: "app  bin  etc  home  lib  tmp  usr  var" }] };
    if (bin === "uname") return { lines: [{ cls: "ok", text: "Linux " + container.id.slice(0, 12) + " x86_64 GNU/Linux" }] };
    if (bin === "echo") return { lines: [{ cls: "ok", text: rest.join(" ") }] };
    if (bin === "env") {
      return {
        lines: [
          { cls: "ok", text: "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin" },
          { cls: "ok", text: "HOSTNAME=" + container.id.slice(0, 12) },
          { cls: "ok", text: "HOME=" + (who === "root" ? "/root" : "/home/" + who) }
        ]
      };
    }
    if (bin === "nginx" && rest[0] === "-t") {
      if (container.image.indexOf("nginx") === -1) {
        return { lines: [{ cls: "err", text: "exec failed: 'nginx' tapılmadı (" + container.image + ")." }] };
      }
      return { lines: [{ cls: "ok", text: "nginx: configuration file /etc/nginx/nginx.conf test is successful" }] };
    }
    return { lines: [{ cls: "err", text: "Simulyator exec daxilində '" + bin + "' əmrini tanımır. Dəstəklənənlər: sh, bash, ls, pwd, whoami, id, echo, env, uname, nginx -t" }] };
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
          { cls: "", text: "  docker exec [-it] [-u user] [-w dir] <ad> <əmr>" },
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
      var closeTop = findCloseSuggestion(parts[0], ["docker", "help", "clear", "reset"]);
      var msg = "Naməlum komanda: '" + parts[0] + "'.";
      if (closeTop) msg += " Bəlkə bunu nəzərdə tuturdunuz: " + closeTop + "?";
      return { lines: [{ cls: "err", text: msg }] };
    }

    var sub = parts[1];
    var args = parts.slice(2);
    if (!sub) {
      return { lines: [{ cls: "err", text: "Alt komanda yazılmayıb. Siyahı üçün: help" }] };
    }

    if (sub === "images" || (sub === "image" && args[0] === "ls")) {
      var out = [{ cls: "", text: "REPOSITORY          TAG       SIZE" }];
      state.images.forEach(function (img) {
        var sp = img.split(":");
        out.push({ cls: "ok", text: sp[0].padEnd(20, " ") + (sp[1] || "latest").padEnd(10, " ") + "sim" });
      });
      return { lines: out };
    }

    if (sub === "pull") {
      var imgName = normalizeImage(args[0]);
      if (!imgName) return { lines: [{ cls: "err", text: "Image adı yazılmayıb. Nümunə: docker pull alpine" }] };
      if (state.images.indexOf(imgName) === -1 && !isKnownRegistryImage(imgName)) {
        return { lines: [{ cls: "err", text: "Xəta: '" + imgName + "' image-i tapılmadı (repository does not exist)." }] };
      }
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
      image = normalizeImage(image);
      if (state.images.indexOf(image) === -1 && !isKnownRegistryImage(image)) {
        return { lines: [{ cls: "err", text: "Xəta: '" + image + "' image-i tapılmadı (Unable to find image locally or in registry)." }] };
      }
      if (!name) name = "ctr-" + randId().slice(0, 4);
      if (state.containers.some(function (c) { return c.name === name; })) {
        return { lines: [{ cls: "err", text: "Xəta: '" + name + "' adlı container artıq mövcuddur. Başqa --name seçin." }] };
      }
      var hostPort = extractHostPort(port);
      if (hostPort) {
        var portOwner = state.containers.find(function (c) {
          return c.status === "running" && extractHostPort(c.port) === hostPort;
        });
        if (portOwner) {
          return { lines: [{ cls: "err", text: "Bind for 0.0.0.0:" + hostPort + " failed: port is already allocated (məşğuldur: " + portOwner.name + ")." }] };
        }
      }
      if (state.images.indexOf(image) === -1) state.images.push(image);
      var id = randId();
      state.containers.push({
        id: id,
        name: name,
        image: image,
        status: "running",
        port: port,
        logs: ["[" + name + "] Started from " + image + (port ? " on " + port : "")]
      });
      return { lines: [{ cls: "ok", text: id + " (" + name + " işə salındı)" }] };
    }

    if (sub === "exec") {
      var execUser = "";
      var execWorkdir = "";
      var idxTarget = -1;
      for (var e = 0; e < args.length; e++) {
        if ((args[e] === "-u" || args[e] === "--user") && args[e + 1]) { execUser = args[++e]; }
        else if ((args[e] === "-w" || args[e] === "--workdir") && args[e + 1]) { execWorkdir = args[++e]; }
        else if (args[e][0] === "-") { continue; }
        else { idxTarget = e; break; }
      }
      if (idxTarget === -1) {
        return { lines: [{ cls: "err", text: "İstifadə: docker exec [-it] [-u user] [-w dir] CONTAINER COMMAND" }] };
      }
      var targetName = args[idxTarget];
      var execTarget = state.containers.find(function (c) { return c.name === targetName || c.id.indexOf(targetName) === 0; });
      if (!execTarget) return { lines: [{ cls: "err", text: "Container tapılmadı: " + targetName }] };
      if (execTarget.status !== "running") {
        return { lines: [{ cls: "err", text: "Xəta: '" + execTarget.name + "' container-i işləmir. Əvvəl: docker start " + execTarget.name }] };
      }
      return simulateExec(execTarget, args.slice(idxTarget + 1), execUser, execWorkdir);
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
      var srPort = extractHostPort(srTarget.port);
      if (srPort) {
        var srOwner = state.containers.find(function (c) {
          return c !== srTarget && c.status === "running" && extractHostPort(c.port) === srPort;
        });
        if (srOwner) {
          return { lines: [{ cls: "err", text: "Bind for 0.0.0.0:" + srPort + " failed: port is already allocated (məşğuldur: " + srOwner.name + ")." }] };
        }
      }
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
      var targetImg = normalizeImage(args[0]);
      var ri = state.images.findIndex(function (im) { return im === targetImg; });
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

    if (sub === "restart") {
      var rt = state.containers.find(function (c) { return c.name === args[0] || c.id.indexOf(args[0]) === 0; });
      if (!rt) return { lines: [{ cls: "err", text: "Container tapılmadı: " + (args[0] || "") }] };
      rt.status = "Up (restarted)";
      rt.logs.push("Restarted at " + new Date().toISOString().slice(11, 19));
      return { lines: [{ cls: "ok", text: rt.name }] };
    }

    if (sub === "inspect") {
      var target = args[0] || "";
      var ic = state.containers.find(function (c) { return c.name === target || c.id.indexOf(target) === 0; });
      if (ic) {
        return { lines: [{ cls: "ok", text: JSON.stringify([{ Id: ic.id, Name: "/" + ic.name, Image: ic.image, State: ic.status, Port: ic.port || null }], null, 2) }] };
      }
      var imgNorm = normalizeImage(target);
      if (state.images.indexOf(imgNorm) !== -1) {
        return { lines: [{ cls: "ok", text: JSON.stringify([{ RepoTags: [imgNorm], Architecture: "amd64", Os: "linux" }], null, 2) }] };
      }
      return { lines: [{ cls: "err", text: "Obyekt tapılmadı: " + target }] };
    }

    if (sub === "build") {
      var tIdx = args.indexOf("-t");
      var tag = (tIdx !== -1 && args[tIdx + 1]) ? normalizeImage(args[tIdx + 1]) : "my-app:latest";
      if (state.images.indexOf(tag) === -1) state.images.push(tag);
      return { lines: [
        { cls: "", text: "[Simulyator] BuildKit addımları icra olunur..." },
        { cls: "", text: "=> [1/3] FROM base image" },
        { cls: "", text: "=> [2/3] COPY . /app" },
        { cls: "ok", text: "=> naming to docker.io/library/" + tag + " (tamamlandı)" }
      ] };
    }

    if (sub === "compose") {
      var cAct = args[0] || "ps";
      var cp = state.compose;
      if (cAct === "up") {
        if (state.images.indexOf("nginx:alpine") === -1) state.images.push("nginx:alpine");
        if (state.images.indexOf("postgres:16-alpine") === -1) state.images.push("postgres:16-alpine");
        if (state.volumes.indexOf(cp.volume) === -1) state.volumes.push(cp.volume);
        if (state.networks.indexOf(cp.network) === -1) state.networks.push(cp.network);
        ["web", "db"].forEach(function (svc) {
          var cname = cp.project + "-" + svc + "-1";
          var existing = state.containers.find(function (c) { return c.name === cname; });
          if (existing) { existing.status = "Up"; return; }
          state.containers.push({
            id: randId(),
            name: cname,
            image: svc === "web" ? "nginx:alpine" : "postgres:16-alpine",
            status: "Up",
            port: svc === "web" ? "8080:80" : "",
            volume: svc === "db" ? cp.volume : "",
            network: cp.network,
            composeProject: cp.project,
            logs: ["[" + svc + "] compose servisi başladı (" + cp.project + ")"]
          });
        });
        cp.active = true;
        return { lines: [
          { cls: "ok", text: "[+] Running 4/4 (" + cp.project + ")" },
          { cls: "", text: " ✔ Network " + cp.network + " Created" },
          { cls: "", text: " ✔ Volume " + cp.volume + " Created" },
          { cls: "ok", text: " ✔ Container " + cp.project + "-db-1 Started (daxili şəbəkə)" },
          { cls: "ok", text: " ✔ Container " + cp.project + "-web-1 Started (8080:80)" }
        ] };
      }
      if (cAct === "ps") {
        var cList = state.containers.filter(function (c) { return c.composeProject === cp.project; });
        return { lines: cList.length ? cList.map(function (c) { return { cls: "ok", text: c.name + "   " + c.image + "   " + c.status + (c.port ? "   " + c.port : "") }; }) : [{ cls: "", text: "(aktiv compose servisi yoxdur — docker compose up -d)" }] };
      }
      if (cAct === "logs") {
        var cLogs = state.containers.filter(function (c) { return c.composeProject === cp.project; });
        if (!cLogs.length) return { lines: [{ cls: "", text: "(compose loqu yoxdur)" }] };
        var outLines = [];
        cLogs.forEach(function (c) { c.logs.forEach(function (l) { outLines.push({ cls: "", text: c.name + " | " + l }); }); });
        return { lines: outLines };
      }
      if (cAct === "restart") {
        var cRst = state.containers.filter(function (c) { return c.composeProject === cp.project; });
        if (!cRst.length) return { lines: [{ cls: "err", text: "Restart ediləcək compose servisi yoxdur." }] };
        cRst.forEach(function (c) { c.status = "Up (restarted)"; });
        return { lines: [{ cls: "ok", text: cp.project + " servisləri yenidən başladıldı (" + cRst.length + ")." }] };
      }
      if (cAct === "config") {
        return { lines: [{ cls: "", text: "name: " + cp.project + "\nservices:\n  web: { image: nginx:alpine, ports: ['8080:80'], networks: ['" + cp.network + "'] }\n  db:  { image: postgres:16-alpine, volumes: ['" + cp.volume + ":/var/lib/postgresql/data'], networks: ['" + cp.network + "'] }" }] };
      }
      if (cAct === "down") {
        var dropVol = args.indexOf("-v") !== -1;
        state.containers = state.containers.filter(function (c) { return c.composeProject !== cp.project; });
        state.networks = state.networks.filter(function (n) { return n !== cp.network; });
        if (dropVol) state.volumes = state.volumes.filter(function (v) { return v !== cp.volume; });
        cp.active = false;
        return { lines: [{ cls: "ok", text: "[+] " + cp.project + " dayandırıldı və container-lər silindi" + (dropVol ? " (volume silindi)." : " (named volume '" + cp.volume + "' qorundu).") }] };
      }
      return { lines: [{ cls: "err", text: "İstifadə: docker compose up|ps|logs|restart|config|down [-v]" }] };
    }

    if (sub === "volume") {
      if (args[0] === "ls") return { lines: state.volumes.length ? state.volumes.map(function (v) { return { cls: "ok", text: "local   " + v }; }) : [{ cls: "", text: "(boş — docker volume create pgdata)" }] };
      if (args[0] === "create" && args[1]) {
        if (state.volumes.indexOf(args[1]) === -1) state.volumes.push(args[1]);
        return { lines: [{ cls: "ok", text: args[1] }] };
      }
      if (args[0] === "rm" && args[1]) {
        var volUsed = state.containers.find(function (c) { return c.volume === args[1]; });
        if (volUsed) return { lines: [{ cls: "err", text: "Xəta: '" + args[1] + "' volume-u istifadədədir (" + volUsed.name + ")." }] };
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

    var closeSub = findCloseSuggestion(sub, DOCKER_SUBS);
    var errMsg = "Simulyatorda dəstəklənməyən komanda: 'docker " + sub + "'.";
    if (closeSub) errMsg += " Bəlkə bunu nəzərdə tuturdunuz: docker " + closeSub + "?";
    return { lines: [{ cls: "err", text: errMsg }] };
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

    var termCard = document.createElement("div");
    termCard.className = "terminal-box stack";

    var output = document.createElement("div");
    output.setAttribute("aria-live", "polite");
    output.style.minHeight = "220px";
    output.style.maxHeight = "340px";
    output.style.overflowY = "auto";
    output.style.overflowX = "auto";
    output.style.whiteSpace = "pre-wrap";
    output.style.overflowWrap = "anywhere";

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
    ["docker ", "ps", "run ", "exec -it ", "-d ", "-p 8080:80 ", "--name web ", "help"].forEach(function (tok) {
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
    var inputEl = document.createElement("input");
    inputEl.type = "text";
    inputEl.className = "search-box__input";
    inputEl.style.paddingLeft = "12px";
    inputEl.style.flex = "1 1 180px";
    inputEl.style.minWidth = "0";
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

    var QUESTS = [
      { id: "d1", label: "Yeni image yüklə (docker pull redis)", test: function () { return state.history.some(function (c) { return /\bdocker\s+pull\b/.test(c); }); } },
      { id: "d2", label: "Container işə sal (docker run -d -p 8080:80 --name web nginx:alpine)", test: function () { return state.containers.length > 0; } },
      { id: "d3", label: "Aktiv container-lərə bax (docker ps)", test: function () { return state.history.some(function (c) { return /\bdocker\s+ps\b/.test(c); }); } },
      { id: "d4", label: "Container daxilinə gir (docker exec -it web sh)", test: function () { return state.history.some(function (c) { return /\bdocker\s+exec\b/.test(c); }); } },
      { id: "d5", label: "Qalıcı volume yarat (docker volume create pgdata)", test: function () { return state.volumes.length > 0; } },
      { id: "d6", label: "Öz şəbəkəni yarat (docker network create appnet)", test: function () { return state.networks.length > 3; } }
    ];
    var questDone = {};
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
        ["Containers", state.containers.map(function (c) { return c.name + " (" + c.status + (c.port ? ", " + c.port : "") + ")"; })],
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

      var qCount = 0;
      var qHead = document.createElement("div");
      qHead.className = "small";
      qHead.style.fontWeight = "700";
      qHead.style.marginTop = "8px";
      qHead.style.paddingTop = "8px";
      qHead.style.borderTop = "1px solid var(--border)";
      var qList = document.createElement("div");
      qList.className = "stack";
      qList.style.gap = "4px";
      QUESTS.forEach(function (q) {
        if (q.test()) questDone[q.id] = true;
        if (questDone[q.id]) qCount++;
        var it = document.createElement("div");
        it.className = "xs";
        it.style.color = questDone[q.id] ? "var(--success)" : "var(--text-muted)";
        it.textContent = (questDone[q.id] ? "✓ " : "○ ") + q.label;
        qList.appendChild(it);
      });
      qHead.textContent = "Praktik Tapşırıqlar (" + qCount + " / " + QUESTS.length + ")";
      stateCard.appendChild(qHead);
      stateCard.appendChild(qList);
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
        var hit = KNOWN_CMDS.find(function (k) { return k.indexOf(inputEl.value) === 0; });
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
