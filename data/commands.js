/* Komanda arayışı — 18 kateqoriya (docs.docker.com CLI Reference əsasında) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.commandCategories = [
  { id: "container", label: "container" },
  { id: "image", label: "image" },
  { id: "buildx", label: "builder / buildx" },
  { id: "compose", label: "compose" },
  { id: "volume", label: "volume" },
  { id: "network", label: "network" },
  { id: "system", label: "system" },
  { id: "swarm", label: "swarm" },
  { id: "node", label: "node" },
  { id: "service", label: "service" },
  { id: "stack", label: "stack" },
  { id: "secret", label: "secret" },
  { id: "config", label: "config" },
  { id: "context", label: "context" },
  { id: "plugin", label: "plugin" },
  { id: "manifest", label: "manifest" },
  { id: "trust", label: "trust" },
  { id: "registry", label: "registry" }
];

(function () {
  var D = "https://docs.docker.com/reference/cli/docker/";
  function cmd(name, cat, desc, syntax, flags, example, lesson, opts) {
    opts = opts || {};
    return {
      id: name.replace(/\s+/g, "-"),
      name: "docker " + name,
      category: cat,
      desc: desc,
      syntax: "docker " + syntax,
      flags: flags || [],
      example: "docker " + example,
      lessonId: lesson || 1,
      aliases: opts.aliases || [],
      status: opts.status || "stable",
      destructive: !!opts.destructive,
      warning: opts.warning || "",
      docsUrl: D + (opts.url || name.replace(/\s+/g, "/") + "/")
    };
  }

  window.DockerGuide.commands = [
    /* 1. container */
    cmd("container run", "container", "Image-dən yeni container yaradıb dərhal işə salır.", "container run [OPTIONS] IMAGE [COMMAND]", ["-d", "-p host:container", "--name", "-it", "--rm", "-v", "-e", "--memory", "--cpus"], "run -d --name web -p 8080:80 nginx:alpine", 10, { aliases: ["docker run"] }),
    cmd("container create", "container", "Container-i yaradır, amma işə salmır (created vəziyyəti).", "container create [OPTIONS] IMAGE", ["--name", "-p", "-v", "-e"], "create --name web -p 8080:80 nginx:alpine", 10, { aliases: ["docker create"] }),
    cmd("container start", "container", "Dayandırılmış və ya created container-i işə salır.", "container start [OPTIONS] CONTAINER", ["-a", "-i"], "start web", 10, { aliases: ["docker start"] }),
    cmd("container stop", "container", "SIGTERM göndərib timeout sonrası SIGKILL ilə dayandırır.", "container stop [OPTIONS] CONTAINER", ["-t (default 10)", "-s"], "stop -t 20 web", 11, { aliases: ["docker stop"] }),
    cmd("container restart", "container", "Container-i dayandırıb yenidən işə salır.", "container restart [OPTIONS] CONTAINER", ["-t", "-s"], "restart web", 11, { aliases: ["docker restart"] }),
    cmd("container kill", "container", "Gözləmədən SIGKILL (defolt) siqnalı ilə dayandırır.", "container kill [OPTIONS] CONTAINER", ["-s"], "kill web", 11, { aliases: ["docker kill"], destructive: true, warning: "Prosesin açıq fayl/tranzaksiyaları təmiz bağlanmaya bilər." }),
    cmd("container pause", "container", "Bütün prosesləri cgroups freezer ilə dondurur.", "container pause CONTAINER", [], "pause web", 12, { aliases: ["docker pause"] }),
    cmd("container unpause", "container", "Dondurulmuş prosesləri davam etdirir.", "container unpause CONTAINER", [], "unpause web", 12, { aliases: ["docker unpause"] }),
    cmd("container wait", "container", "Container dayanana qədər gözləyib exit kodunu çap edir.", "container wait CONTAINER", [], "wait my-job", 12, { aliases: ["docker wait"] }),
    cmd("container ls", "container", "Container siyahısını göstərir (defolt yalnız işləyənlər).", "container ls [OPTIONS]", ["-a", "-q", "-f"], "ps -a", 13, { aliases: ["docker ps", "docker container list"] }),
    cmd("container rename", "container", "Container-in adını dəyişir.", "container rename CONTAINER NEW_NAME", [], "rename web prod-web", 13, { aliases: ["docker rename"] }),
    cmd("container update", "container", "Yenidən yaratmadan resurs limiti və restart siyasətini dəyişir.", "container update [OPTIONS] CONTAINER", ["--restart", "--memory", "--cpus"], "update --restart unless-stopped web", 13, { aliases: ["docker update"] }),
    cmd("container rm", "container", "Container-i silir (-f ilə işləyəni də məcburi silir).", "container rm [OPTIONS] CONTAINER", ["-f", "-v"], "rm web", 13, { aliases: ["docker rm"], destructive: true, warning: "Container-in yazılan qatındakı fayllar geri qaytarılmadan silinəcək." }),
    cmd("container prune", "container", "Bütün dayanmış (stopped) container-ləri silir.", "container prune [OPTIONS]", ["-f", "--filter"], "container prune", 13, { destructive: true, warning: "Bütün exited/created container-lər silinəcək." }),
    cmd("container logs", "container", "Container-in STDOUT/STDERR loglarını göstərir.", "container logs [OPTIONS] CONTAINER", ["-f", "--tail", "-t", "--since"], "logs -f --tail 20 web", 15, { aliases: ["docker logs"] }),
    cmd("container exec", "container", "İşləyən container-in içində yeni əmr/shell başladır.", "container exec [OPTIONS] CONTAINER COMMAND", ["-it", "-u", "-w", "-e"], "exec -it web sh", 16, { aliases: ["docker exec"] }),
    cmd("container attach", "container", "Əsas prosesin (PID 1) terminalına qoşulur.", "container attach [OPTIONS] CONTAINER", ["--no-stdin"], "attach web", 16, { aliases: ["docker attach"] }),
    cmd("container inspect", "container", "Container metadata-sını JSON formatında verir.", "container inspect [OPTIONS] CONTAINER", ["-f / --format"], "inspect -f '{{.State.OOMKilled}}' web", 17, { aliases: ["docker inspect"] }),
    cmd("container stats", "container", "Canlı CPU, RAM, I/O və PID göstəriciləri.", "container stats [OPTIONS] [CONTAINER...]", ["--no-stream", "-a", "--format"], "stats --no-stream", 17, { aliases: ["docker stats"] }),
    cmd("container top", "container", "Container daxilindəki prosesləri göstərir.", "container top CONTAINER [ps OPTIONS]", [], "top web", 17, { aliases: ["docker top"] }),
    cmd("container port", "container", "Port yönləndirmələrini göstərir.", "container port CONTAINER [PRIVATE_PORT]", [], "port web", 17, { aliases: ["docker port"] }),
    cmd("container cp", "container", "Host və container arasında fayl/qovluq kopyalayır.", "container cp SRC_PATH DEST_PATH", [], "cp ./index.html web:/usr/share/nginx/html/", 14, { aliases: ["docker cp"] }),
    cmd("container diff", "container", "Fayl sistemi dəyişikliklərini (A/C/D) göstərir.", "container diff CONTAINER", [], "diff web", 14, { aliases: ["docker diff"] }),
    cmd("container commit", "container", "Container-in cari vəziyyətindən yeni image yaradır.", "container commit [OPTIONS] CONTAINER [REPO[:TAG]]", ["-m", "-a", "-c"], "commit -m 'snap' web my-web:1", 14, { aliases: ["docker commit"] }),
    cmd("container export", "container", "Container fayl sistemini düz tar arxivinə çıxarır.", "container export [OPTIONS] CONTAINER", ["-o"], "export -o web.tar web", 8, { aliases: ["docker export"] }),

    /* 2. image */
    cmd("image ls", "image", "Yerli diskdəki image-ləri siyahılayır.", "image ls [OPTIONS]", ["-a", "-q", "-f dangling=true"], "image ls", 6, { aliases: ["docker images", "docker image list"] }),
    cmd("image pull", "image", "Registry-dən image yükləyir.", "image pull [OPTIONS] NAME[:TAG]", ["-a", "--platform", "-q"], "pull alpine:latest", 5, { aliases: ["docker pull"] }),
    cmd("image push", "image", "Yerli image-i registry-yə yükləyir.", "image push [OPTIONS] NAME[:TAG]", ["-a", "-q"], "push user/app:1.0", 7, { aliases: ["docker push"] }),
    cmd("image tag", "image", "Image-ə yeni ad/tag etiketi bağlayır.", "image tag SOURCE TARGET", [], "tag nginx:alpine user/web:1.0", 7, { aliases: ["docker tag"] }),
    cmd("image inspect", "image", "Image metadata-sını JSON kimi göstərir.", "image inspect [OPTIONS] IMAGE", ["-f / --format"], "image inspect alpine", 6),
    cmd("image history", "image", "Image layer-lərini və ölçülərini göstərir.", "image history [OPTIONS] IMAGE", ["--no-trunc", "-H", "-q"], "image history nginx:alpine", 6, { aliases: ["docker history"] }),
    cmd("image save", "image", "Image-i layer və tag-ları ilə tar arxivinə yazır.", "image save [OPTIONS] IMAGE", ["-o"], "save -o alpine.tar alpine", 8, { aliases: ["docker save"] }),
    cmd("image load", "image", "tar arxivindən image bərpa edir.", "image load [OPTIONS]", ["-i", "-q", "--platform"], "load -i alpine.tar", 8, { aliases: ["docker load"] }),
    cmd("image import", "image", "tar arxivindən tək layer-li yeni image yaradır.", "image import [OPTIONS] file|URL|- [REPO[:TAG]]", ["-c", "-m"], "import web.tar my-flat:1", 8, { aliases: ["docker import"] }),
    cmd("image build", "image", "Dockerfile-dan yeni image qurur.", "image build [OPTIONS] PATH", ["-t", "-f", "--no-cache", "--build-arg", "--target"], "build -t my-app:1 .", 21, { aliases: ["docker build"] }),
    cmd("image rm", "image", "Bir və ya daha çox image-i silir.", "image rm [OPTIONS] IMAGE", ["-f"], "image rm alpine:latest", 9, { aliases: ["docker rmi"], destructive: true, warning: "Paylaşılmayan layer-lər və tag silinəcək." }),
    cmd("image prune", "image", "İstifadəsiz (defolt yalnız dangling) image-ləri silir.", "image prune [OPTIONS]", ["-a", "-f", "--filter"], "image prune -a", 9, { destructive: true, warning: "-a ilə heç bir container-in işlətmədiyi bütün image-lər silinəcək." }),

    /* 3. builder / buildx */
    cmd("buildx build", "buildx", "BuildKit ilə tək və ya çoxplatformalı build icra edir.", "buildx build [OPTIONS] PATH", ["--platform", "--push", "--load", "-t", "-f"], "buildx build --platform linux/amd64,linux/arm64 -t user/app:1 --push .", 30, { status: "plugin" }),
    cmd("buildx create", "buildx", "Yeni buildx builder instance yaradır.", "buildx create [OPTIONS]", ["--name", "--use", "--driver"], "buildx create --name multi --use", 30, { status: "plugin" }),
    cmd("buildx ls", "buildx", "Mövcud buildx builder-ləri göstərir.", "buildx ls", [], "buildx ls", 30, { status: "plugin" }),
    cmd("buildx use", "buildx", "Aktiv builder-i dəyişir.", "buildx use NAME", [], "buildx use multi", 30, { status: "plugin" }),
    cmd("buildx bake", "buildx", "Fayl üzərindən çoxlu build hədəfini paralel qurur.", "buildx bake [OPTIONS] [TARGET...]", ["-f", "--push", "--print"], "buildx bake", 30, { status: "plugin" }),
    cmd("buildx imagetools inspect", "buildx", "Image manifest və platformalarını endirmədən yoxlayır.", "buildx imagetools inspect NAME", ["--raw"], "buildx imagetools inspect alpine:latest", 30, { status: "plugin" }),
    cmd("builder prune", "buildx", "Köhnə build cache-ini təmizləyir.", "builder prune [OPTIONS]", ["-a", "-f"], "builder prune", 21, { destructive: true, warning: "Build cache silinəcək (sonrakı build yavaşlaya bilər)." }),

    /* 4. compose */
    cmd("compose up", "compose", "compose.yaml servislərini yaradıb işə salır.", "compose up [OPTIONS]", ["-d", "--build", "--force-recreate"], "compose up -d", 27, { status: "plugin" }),
    cmd("compose down", "compose", "Servis container-lərini və şəbəkəni dayandırıb silir.", "compose down [OPTIONS]", ["-v (DATA SİLİR)", "--rmi"], "compose down", 27, { status: "plugin", destructive: true, warning: "-v flag-ı əlavə edilərsə named volume datası silinəcək." }),
    cmd("compose ps", "compose", "Cari Compose layihəsinin servislərini göstərir.", "compose ps [OPTIONS]", ["-a", "-q"], "compose ps", 27, { status: "plugin" }),
    cmd("compose config", "compose", "YAML faylını yoxlayıb yekun konfiqurasiyanı göstərir.", "compose config [OPTIONS]", ["--services", "--quiet"], "compose config", 27, { status: "plugin" }),
    cmd("compose logs", "compose", "Servislərin loglarını göstərir və izləyir.", "compose logs [OPTIONS] [SERVICE...]", ["-f", "--tail", "-t"], "compose logs -f --tail 30 api", 28, { status: "plugin" }),
    cmd("compose exec", "compose", "İşləyən servis container-ində əmr icra edir.", "compose exec [OPTIONS] SERVICE COMMAND", ["-u", "-w", "-T"], "compose exec web sh", 28, { status: "plugin" }),
    cmd("compose run", "compose", "Servis üzərindən birdəfəlik yeni container işlədir.", "compose run [OPTIONS] SERVICE [COMMAND]", ["--rm", "--no-deps"], "compose run --rm api npm test", 28, { status: "plugin" }),
    cmd("compose build", "compose", "Servis image-lərini build/yenidən build edir.", "compose build [OPTIONS] [SERVICE...]", ["--no-cache", "--pull"], "compose build api", 28, { status: "plugin" }),
    cmd("compose pull", "compose", "Servis image-lərini yeniləyib endirir.", "compose pull [SERVICE...]", [], "compose pull", 28, { status: "plugin" }),
    cmd("compose start", "compose", "Dayandırılmış Compose servislərini işə salır.", "compose start [SERVICE...]", [], "compose start", 28, { status: "plugin" }),
    cmd("compose stop", "compose", "İşləyən Compose servislərini dayandırır.", "compose stop [SERVICE...]", ["-t"], "compose stop", 28, { status: "plugin" }),
    cmd("compose restart", "compose", "Compose servislərini yenidən başladır.", "compose restart [SERVICE...]", ["-t"], "compose restart api", 28, { status: "plugin" }),
    cmd("compose watch", "compose", "Fayl dəyişikliyində avtomatik sync/rebuild edir.", "compose watch", [], "compose watch", 29, { status: "plugin" }),

    /* 5. volume */
    cmd("volume create", "volume", "Yeni named volume yaradır.", "volume create [OPTIONS] [VOLUME]", ["-d / --driver"], "volume create pgdata", 23),
    cmd("volume ls", "volume", "Bütün local volume-ları siyahılayır.", "volume ls [OPTIONS]", ["-q", "-f"], "volume ls", 23),
    cmd("volume inspect", "volume", "Volume mountpoint və metadata detallarını verir.", "volume inspect VOLUME", [], "volume inspect pgdata", 23),
    cmd("volume rm", "volume", "İstifadəsiz volume-u silir.", "volume rm [OPTIONS] VOLUME", ["-f"], "volume rm pgdata", 23, { destructive: true, warning: "Volume daxilindəki bütün məlumatlar geri qaytarılmadan silinəcək." }),
    cmd("volume prune", "volume", "İstifadəsiz anonim (və -a ilə named) volume-ları silir.", "volume prune [OPTIONS]", ["-a", "-f"], "volume prune", 23, { destructive: true, warning: "Silinən volume datası bərpa edilə bilməz." }),

    /* 6. network */
    cmd("network ls", "network", "Mövcud Docker şəbəkələrini siyahılayır.", "network ls [OPTIONS]", ["-q", "-f"], "network ls", 25),
    cmd("network create", "network", "Yeni user-defined şəbəkə yaradır.", "network create [OPTIONS] NETWORK", ["-d / --driver", "--subnet"], "network create app-net", 25),
    cmd("network inspect", "network", "Şəbəkə ayarları və qoşulmuş container-ləri göstərir.", "network inspect NETWORK", [], "network inspect app-net", 25),
    cmd("network connect", "network", "Container-i şəbəkəyə dinamik qoşur.", "network connect [OPTIONS] NETWORK CONTAINER", ["--alias"], "network connect app-net web", 26),
    cmd("network disconnect", "network", "Container-i şəbəkədən ayırır.", "network disconnect [OPTIONS] NETWORK CONTAINER", ["-f"], "network disconnect app-net web", 26),
    cmd("network rm", "network", "Boş xüsusi şəbəkəni silir.", "network rm NETWORK", [], "network rm app-net", 25, { destructive: true, warning: "Şəbəkə konfiqurasiyası silinəcək." }),
    cmd("network prune", "network", "İstifadəsiz xüsusi şəbəkələri silir.", "network prune [OPTIONS]", ["-f"], "network prune", 25, { destructive: true, warning: "Bütün istifadəsiz custom şəbəkələr silinəcək." }),

    /* 7. system */
    cmd("system df", "system", "Docker obyektlərinin disk istifadəsini göstərir.", "system df [OPTIONS]", ["-v"], "system df -v", 38),
    cmd("system info", "system", "Docker Engine haqqında ümumi sistem məlumatı.", "system info [OPTIONS]", ["-f"], "info", 1, { aliases: ["docker info"] }),
    cmd("system events", "system", "Daemon-dan canlı hadisələri yayımlayır.", "system events [OPTIONS]", ["--since", "--until", "-f / --filter"], "events --since 10m", 17, { aliases: ["docker events"] }),
    cmd("system prune", "system", "Dayanmış container, dangling image, network və build cache-i silir.", "system prune [OPTIONS]", ["-a", "--volumes", "-f"], "system prune", 38, { destructive: true, warning: "--volumes əlavə edilərsə istifadəsiz volume datası itəcək." }),

    /* 8. swarm */
    cmd("swarm init", "swarm", "Yeni Swarm cluster yaradıb bu node-u Manager edir.", "swarm init [OPTIONS]", ["--advertise-addr"], "swarm init", 33),
    cmd("swarm join", "swarm", "Node-u mövcud Swarm cluster-inə qoşur.", "swarm join --token TOKEN HOST:2377", ["--token"], "swarm join --token <TOKEN> 192.168.1.10:2377", 33),
    cmd("swarm leave", "swarm", "Node-u Swarm cluster-indən çıxarır.", "swarm leave [OPTIONS]", ["-f / --force"], "swarm leave --force", 33, { destructive: true, warning: "Son manager çıxarsa cluster ləğv olunacaq." }),

    /* 9. node */
    cmd("node ls", "node", "Swarm cluster node-larını siyahılayır (Manager).", "node ls [OPTIONS]", ["-q", "-f"], "node ls", 33),
    cmd("node inspect", "node", "Node haqqında detallı JSON məlumatı.", "node inspect NODE", ["--pretty"], "node inspect self", 33),
    cmd("node promote", "node", "Worker node-u Manager roluna yüksəldir.", "node promote NODE", [], "node promote worker1", 33),
    cmd("node demote", "node", "Manager node-u Worker roluna endirir.", "node demote NODE", [], "node demote mgr2", 33),
    cmd("node rm", "node", "Cluster-dən ayrılmış node-u silir.", "node rm [OPTIONS] NODE", ["-f"], "node rm worker1", 33, { destructive: true, warning: "Node Swarm siyahısından silinəcək." }),

    /* 10. service */
    cmd("service create", "service", "Swarm-da yeni replikalı servis yaradır.", "service create [OPTIONS] IMAGE", ["--name", "--replicas", "-p", "--secret", "--config"], "service create --name web --replicas 3 -p 8080:80 nginx:alpine", 34),
    cmd("service ls", "service", "Swarm servislərini göstərir.", "service ls", [], "service ls", 34),
    cmd("service ps", "service", "Servisin task/replikalarını göstərir.", "service ps SERVICE", [], "service ps web", 34),
    cmd("service scale", "service", "Servisin replika sayını canlı dəyişir.", "service scale SERVICE=REPLICAS", [], "service scale web=5", 34),
    cmd("service update", "service", "Servis image/konfiqini yeniləyir.", "service update [OPTIONS] SERVICE", ["--image", "--replicas"], "service update --image nginx:1.27-alpine web", 34),
    cmd("service logs", "service", "Servis replikalarının birləşmiş logları.", "service logs [OPTIONS] SERVICE", ["-f", "--tail"], "service logs -f web", 34),
    cmd("service rm", "service", "Swarm servisini silir.", "service rm SERVICE", [], "service rm web", 34, { destructive: true, warning: "Servisin bütün replikaları dayanıb silinəcək." }),

    /* 11. stack */
    cmd("stack deploy", "stack", "Compose faylı ilə Swarm stack yayımlayır.", "stack deploy -c FILE STACK", ["-c / --compose-file"], "stack deploy -c compose.yaml demo", 34),
    cmd("stack ls", "stack", "Aktiv Swarm stack-lərini siyahılayır.", "stack ls", [], "stack ls", 34),
    cmd("stack services", "stack", "Stack daxilindəki servisləri göstərir.", "stack services STACK", [], "stack services demo", 34),
    cmd("stack ps", "stack", "Stack task-larını göstərir.", "stack ps STACK", [], "stack ps demo", 34),
    cmd("stack rm", "stack", "Swarm stack-ini və servislərini silir.", "stack rm STACK", [], "stack rm demo", 34, { destructive: true, warning: "Stack daxilindəki bütün servislər silinəcək." }),

    /* 12. secret */
    cmd("secret create", "secret", "Swarm-da şifrəli secret yaradır.", "secret create SECRET FILE|-", [], "secret create db_pass ./pass.txt", 35),
    cmd("secret ls", "secret", "Mövcud Swarm secret-lərini göstərir.", "secret ls", [], "secret ls", 35),
    cmd("secret inspect", "secret", "Secret metadata-sını göstərir (dəyər gizli qalır).", "secret inspect SECRET", [], "secret inspect db_pass", 35),
    cmd("secret rm", "secret", "İstifadəsiz Swarm secret-ini silir.", "secret rm SECRET", [], "secret rm db_pass", 35, { destructive: true, warning: "Secret geri qaytarılmadan silinəcək." }),

    /* 13. config */
    cmd("config create", "config", "Swarm-da gizli olmayan config faylı yaradır.", "config create CONFIG FILE|-", [], "config create app_cfg ./app.conf", 35),
    cmd("config ls", "config", "Swarm config siyahısını göstərir.", "config ls", [], "config ls", 35),
    cmd("config inspect", "config", "Config metadata-sını göstərir.", "config inspect CONFIG", [], "config inspect app_cfg", 35),
    cmd("config rm", "config", "Swarm config faylını silir.", "config rm CONFIG", [], "config rm app_cfg", 35, { destructive: true, warning: "Config silinəcək." }),

    /* 14. context */
    cmd("context ls", "context", "Bütün Docker daemon endpoint-lərini göstərir.", "context ls", [], "context ls", 31),
    cmd("context show", "context", "Hazırda aktiv olan context adını çap edir.", "context show", [], "context show", 31),
    cmd("context create", "context", "Yeni lokal və ya uzaq (SSH) context yaradır.", "context create [OPTIONS] CONTEXT", ["--docker host=..."], "context create prod --docker host=ssh://admin@server", 31),
    cmd("context use", "context", "Aktiv Docker context-i dəyişir.", "context use CONTEXT", [], "context use default", 31),
    cmd("context rm", "context", "Context konfiqurasiyasını silir.", "context rm CONTEXT", [], "context rm prod", 31, { destructive: true, warning: "Context bağlantısı silinəcək." }),

    /* 15. plugin */
    cmd("plugin ls", "plugin", "Quraşdırılmış Docker Engine plugin-lərini göstərir.", "plugin ls", [], "plugin ls", 31),
    cmd("plugin install", "plugin", "Registry-dən plugin quraşdırır.", "plugin install PLUGIN", ["--grant-all-permissions"], "plugin install vieux/sshfs", 31),
    cmd("plugin rm", "plugin", "Deaktiv edilmiş plugin-i silir.", "plugin rm PLUGIN", ["-f"], "plugin rm vieux/sshfs", 31, { destructive: true, warning: "Plugin silinəcək." }),

    /* 16. manifest */
    cmd("manifest inspect", "manifest", "Çoxplatformalı image manifest siyahısını göstərir.", "manifest inspect [OPTIONS] MANIFEST", ["-v"], "manifest inspect alpine:latest", 31, { status: "experimental" }),
    cmd("manifest create", "manifest", "Bir neçə image-dən manifest list yaradır.", "manifest create MANIFEST_LIST MANIFEST...", [], "manifest create user/app:1 user/app:1-amd64 user/app:1-arm64", 31, { status: "experimental" }),
    cmd("manifest push", "manifest", "Yaradılmış manifest list-i registry-yə göndərir.", "manifest push MANIFEST_LIST", [], "manifest push user/app:1", 31, { status: "experimental" }),

    /* 17. trust */
    cmd("trust inspect", "trust", "Image imzalarını (Content Trust) yoxlayır.", "trust inspect IMAGE", ["--pretty"], "trust inspect alpine:latest", 31),
    cmd("trust sign", "trust", "Image tag-ını kriptoqrafik imzalayır.", "trust sign IMAGE:TAG", [], "trust sign user/app:1.0", 31),
    cmd("trust key generate", "trust", "İmza açar cütlüyü yaradır.", "trust key generate NAME", [], "trust key generate mykey", 31),

    /* 18. registry */
    cmd("login", "registry", "Docker Hub və ya özəl registry-yə daxil olur.", "login [OPTIONS] [SERVER]", ["-u", "--password-stdin"], "login -u user", 7),
    cmd("logout", "registry", "Registry sessiyasını və kredensialları silir.", "logout [SERVER]", [], "logout", 7),
    cmd("search", "registry", "Docker Hub-da image axtarır.", "search [OPTIONS] TERM", ["-f is-official=true", "--limit", "--no-trunc"], "search -f is-official=true nginx", 5),
    cmd("scout", "registry", "Image CVE zəifliklərini və SBOM-u analiz edir.", "scout {cves|quickview|recommendations} IMAGE", [], "scout quickview nginx:alpine", 32, { status: "plugin" }),
    cmd("init", "registry", "Layihə üçün Dockerfile və compose.yaml yaradır.", "init", [], "init", 32, { status: "plugin" }),
    cmd("debug", "registry", "Minimal container/image üçün troubleshooting shell açır.", "debug [OPTIONS] {CONTAINER|IMAGE}", [], "debug my-container", 32, { status: "plugin" })
  ];
})();
