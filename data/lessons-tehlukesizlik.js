/* Bölmə 11: Təhlükəsizlik və sistem — Dərs 36–39 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "tehlukesizlik",
  title: "Təhlükəsizlik və sistem",
  order: 11,
  description: "Container təhlükəsizliyi, resurs limitləri, disk təmizləmə və problem həlli."
});

window.DockerGuide.lessons.push(
  {
    id: 36,
    slug: "ders-36",
    sectionId: "tehlukesizlik",
    sectionTitle: "Təhlükəsizlik və sistem",
    title: "Təhlükəsiz container",
    readTime: "7 dəq",
    difficulty: "İrəli",
    commands: ["docker run --user", "--read-only", "--cap-drop", "--security-opt"],
    verifiedWith: "docs.docker.com (Engine Security)",
    goals: [
      "Ən az səlahiyyət (least privilege) prinsipini Docker-də tətbiq edəcəksən.",
      "--user, --read-only, --cap-drop ALL və no-new-privileges flag-larını birləşdirəcəksən.",
      "Niyə --privileged flag-ından qaçmaq lazım olduğunu biləcəksən."
    ],
    explanation: [
      "Təhlükəsizlik qat-qat qurulur (defense in depth). Container-də tətbiqə yalnız işi üçün lazım olan minimum icazəni ver.",
      "--user root səlahiyyətini alır; --read-only fayl sistemini dəyişilməz edir; --cap-drop ALL bütün Linux capability-lərini söndürür; --security-opt=no-new-privileges:true prosesin sonradan səlahiyyət yüksəltməsini bloklayır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Qat-qat qorunan otaq",
      body: "Əvvəl qapı kilidi (--user), sonra şkafların bağlı olması (--read-only), sonra alətlərin götürülməsi (--cap-drop ALL). Bir qat keçilsə belə digəri qoruyur."
    },
    visualSteps: [
      { label: "--user 1000:1000", detail: "Qeyri-root istifadəçi icrası", state: "image" },
      { label: "--read-only + --tmpfs /tmp", detail: "Zərərli fayl yazılması bloklanır", state: "created" },
      { label: "--cap-drop ALL", detail: "Linux kernel səlahiyyətləri minimuma enir", state: "created" },
      { label: "no-new-privileges:true", detail: "Səlahiyyət yüksəldilməsi qadağandır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Hər bir flag ayrı qoruyucu qat əlavə edir; birlikdə hücum təsirini kəskin azaldırlar.",
    syntax: [
      { label: "hardened run", code: "docker run --user 1000:1000 --read-only --tmpfs /tmp --cap-drop ALL --security-opt=no-new-privileges:true IMAGE" }
    ],
    flags: [
      { flag: "--user", desc: "Prosesi konkret UID:GID kimi işə salır.", example: "--user 1000:1000" },
      { flag: "--read-only", desc: "Container root fayl sistemini yalnız oxunur edir.", example: "--read-only" },
      { flag: "--cap-drop", desc: "Linux kernel capability-lərini ləğv edir.", example: "--cap-drop ALL" },
      { flag: "--cap-add", desc: "Lazım olan tək capability-ni geri əlavə edir.", example: "--cap-add NET_BIND_SERVICE" },
      { flag: "--security-opt", desc: "no-new-privileges, seccomp və AppArmor ayarları.", example: "--security-opt=no-new-privileges:true" }
    ],
    examples: [
      { title: "1. Read-only sınaq container-i", description: "Fayl yazmağa çalışanda xəta verir.", command: "docker run --rm --read-only alpine touch /test.txt", output: "touch: /test.txt: Read-only file system", note: "Müvəqqəti fayl lazımdırsa --tmpfs /tmp əlavə et." },
      { title: "2. Sərtləşdirilmiş (hardened) icra", description: "Dörd qoruma qatı birlikdə.", command: "docker run --rm --user 1000:1000 --read-only --tmpfs /tmp --cap-drop ALL --security-opt=no-new-privileges:true alpine id", output: "uid=1000 gid=1000 groups=1000", note: "Real production container-lər üçün güclü şablon." },
      { title: "3. Yalnız lazım olan capability-ni açmaq", description: "Hamısını bağlayıb birini seçmək.", command: "docker run -d --cap-drop ALL --cap-add NET_BIND_SERVICE my-web:1", output: "(container ID)", note: "80/443 portunu bağlamaq üçün yalnız bu icazə yetərlidir." }
    ],
    mistakes: [
      { problem: "İcazə xətası çıxanda dərhal --privileged əlavə etmək", solution: "--privileged host-a tam root çıxışı verir! Həmişə konkret minimum icazəni (--cap-add) seç." }
    ],
    task: {
      title: "Praktik tapşırıq: Read-only container işə sal",
      prompt: "alpine container-ini --read-only, --cap-drop ALL və yazılan /tmp tmpfs ilə işə salan komandanı yaz.",
      hint: "--read-only --tmpfs /tmp --cap-drop ALL.",
      answer: "docker run --rm --read-only --tmpfs /tmp --cap-drop ALL --security-opt=no-new-privileges:true alpine sh -c 'echo ok > /tmp/a && cat /tmp/a'"
    },
    summary: ["--user, --read-only, --cap-drop ALL və no-new-privileges əsas qoruyucu qatlardır.", "--privileged flag-ından mümkün qədər qaç."]
  },
  {
    id: 37,
    slug: "ders-37",
    sectionId: "tehlukesizlik",
    sectionTitle: "Təhlükəsizlik və sistem",
    title: "Resurs limitləri",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker run --memory", "--cpus", "--pids-limit"],
    verifiedWith: "docs.docker.com (Resource constraints)",
    goals: [
      "Tək bir container-in bütün server RAM/CPU resurslarını yeməsinin qarşısını alacaqsan.",
      "--memory, --cpus və --pids-limit flag-larını düzgün təyin edəcəksən.",
      "OOM (exit code 137) hadisəsinin səbəbini anlayacaqsan."
    ],
    explanation: [
      "Defolt olaraq container host-un bütün RAM və CPU-sundan istifadə edə bilər. Bir tətbiqdə memory leak olsa, bütün server dona bilər.",
      "--memory yaddaş limitini, --cpus prosessor nüvəsi payını, --pids-limit isə fork-bomb hücumlarına qarşı maksimum proses sayını məhdudlaşdırır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Elektrik avtomatı",
      body: "Bir otaqda qısaqapanma olanda bütün binanın işığı sönməsin deyə hər mənzilə ayrıca limitli avtomat (--memory, --cpus) qoyulur."
    },
    visualSteps: [
      { label: "--memory 256m", detail: "RAM həddi; aşarsa OOM kill (exit 137)", state: "image" },
      { label: "--cpus 1.0", detail: "Maksimum 1 CPU nüvəsi gücü", state: "created" },
      { label: "--pids-limit 100", detail: "Maksimum 100 proses/thread", state: "running" }
    ],
    visualCaption: "Mətn izahı: Container yaddaş limitini aşdıqda Linux kernel OOM Killer onu exit code 137 ilə dayandırır.",
    syntax: [
      { label: "limits", code: "docker run -d --memory 256m --cpus 0.5 --pids-limit 100 IMAGE" }
    ],
    flags: [
      { flag: "-m, --memory", desc: "RAM limiti (məs. 256m, 1g).", example: "--memory 256m" },
      { flag: "--cpus", desc: "İstifadə oluna bilən maksimum CPU payı.", example: "--cpus 1.5" },
      { flag: "--pids-limit", desc: "Maksimum proses sayı (fork-bomb qorunması).", example: "--pids-limit 64" }
    ],
    examples: [
      { title: "1. 256 MB yaddaş və 0.5 CPU limiti", description: "Kiçik veb servis üçün balanslı limit.", command: "docker run -d --name api --memory 256m --cpus 0.5 --pids-limit 100 nginx:alpine", output: "(container ID)", note: "docker stats api ilə limitləri canlı görə bilərsən." },
      { title: "2. Limitləri canlı yoxlamaq", description: "MEM USAGE / LIMIT sütununda 256MiB görünür.", command: "docker stats --no-stream api", output: "NAME  CPU %  MEM USAGE / LIMIT\napi   0.01%  4.2MiB / 256MiB", note: "Container-in limit daxilində işlədiyini təsdiqləyir." },
      { title: "3. OOMKilled statusunu inspect ilə yoxlamaq", description: "Exit code 137-nin səbəbini təsdiqləyir.", command: "docker inspect -f '{{.State.OOMKilled}}' api", output: "false", note: "true olarsa yaddaş limiti yetərli olmayıb." }
    ],
    mistakes: [
      { problem: "Production serverdə limit qoymamaq", solution: "Hər servisə real ölçmə əsasında --memory və --cpus təyin et." },
      { problem: "137 exit kodunun yalnız manual kill olduğunu sanmaq", solution: "Exit 137 həm docker kill, həm də OOM Killer nəticəsində yaranır — State.OOMKilled ilə dəqiqləşdir." }
    ],
    task: {
      title: "Praktik tapşırıq: 256 MB limit qoy",
      prompt: "nginx:alpine container-ini 256 MB RAM, 1 CPU və 100 PID limiti ilə arxa planda işə sal.",
      hint: "--memory 256m --cpus 1 --pids-limit 100.",
      answer: "docker run -d --name limited-web --memory 256m --cpus 1 --pids-limit 100 nginx:alpine"
    },
    summary: ["--memory RAM, --cpus prosessor, --pids-limit proses limitidir.", "OOM zamanı container exit 137 ilə dayanır."]
  },
  {
    id: 38,
    slug: "ders-38",
    sectionId: "tehlukesizlik",
    sectionTitle: "Təhlükəsizlik və sistem",
    title: "Təmizləmə",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker system df", "docker system prune"],
    verifiedWith: "docs.docker.com (system df & prune)",
    goals: [
      "Silməzdən əvvəl disk yerini docker system df ilə ölçməyi bacaracaqsan.",
      "docker system prune və -a / --volumes flag-larının risklərini biləcəksən."
    ],
    explanation: [
      "Disk dolduqda ilk addım silmək yox, ÖLÇMƏK-dir. docker system df image, container, volume və build cache-in neçə MB/GB tutduğunu və nə qədərinin geri qazanıla biləcəyini (RECLAIMABLE) göstərir.",
      "docker system prune dayanmış container-ləri, istifadəsiz şəbəkələri, dangling image-ləri və build cache-i təmizləyir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Evdə təmizlikdən əvvəl inventar",
      body: "system df hansı şkafda nə qədər yer tutulduğunu göstərən siyahıdır. system prune isə yalnız lazımsız qutuları atmaqdır."
    },
    visualSteps: [
      { label: "docker system df -v", detail: "Hansı obyektin nə qədər yer tutduğu görünür", state: "image" },
      { label: "docker system prune", detail: "Təhlükəsiz təmizləmə (təsdiq soruşur)", state: "created" },
      { label: "Boşalmış disk sahəsi", detail: "RECLAIMABLE hissəsi geri qazanılır", state: "running" }
    ],
    visualCaption: "Mətn izahı: --volumes flag-ı əlavə olunmadığı müddətdə named volume-lardakı database datası qorunur.",
    syntax: [
      { label: "df", code: "docker system df [-v]" },
      { label: "prune", code: "docker system prune [OPTIONS]" }
    ],
    flags: [
      { flag: "-v, --verbose", desc: "df zamanı hər image/volume üzrə detallı ölçü verir.", example: "docker system df -v" },
      { flag: "-a, --all", desc: "İstifadəsiz bütün image-ləri (təkcə dangling deyil) silir.", example: "docker system prune -a" },
      { flag: "--volumes", desc: "İstifadəsiz volume-ları da silir (DATA İTƏ BİLƏR!).", example: "docker system prune --volumes" },
      { flag: "-f, --force", desc: "Təsdiq soruşmadan silir.", example: "docker system prune -f" }
    ],
    examples: [
      { title: "1. Silməzdən əvvəl disk hesabatı", description: "RECLAIMABLE sütununa diqqət et.", command: "docker system df", output: "TYPE            TOTAL   ACTIVE   SIZE      RECLAIMABLE\nImages          12      3        2.4GB     1.8GB (75%)\nContainers      5       2        12MB      8MB\nLocal Volumes   4       2        640MB     320MB\nBuild Cache     28      0        1.1GB     1.1GB", note: "Nümunə rəqəmlər." },
      { title: "2. Detallı obyekt ölçüləri", description: "Ən böyük image və volume-ları tapmaq.", command: "docker system df -v", output: "(hər bir image/container/volume siyahısı)", note: "Siləcəyin konkret obyekti seçməyə kömək edir." },
      { title: "3. Təhlükəsiz təmizlik", description: "Volume-lara toxunmur, təsdiq gözləyir.", command: "docker system prune", output: "WARNING! This will remove:\n  - all stopped containers\n  - all networks not used by at least one container\n  - all dangling images\n  - all dangling build cache\nAre you sure you want to continue? [y/N]", note: "Siyahını oxuyub sonra y yaz." }
    ],
    mistakes: [
      { problem: "docker system prune -af --volumes komandasını yoxlamadan işlətmək", solution: "Dayanmış layihələrin database volume-ları birdəfəlik silinəcək!" }
    ],
    task: {
      title: "Praktik tapşırıq: Silməzdən əvvəl yeri hesabla",
      prompt: "Diskdəki Docker obyektlərinin detallı ölçüsünü göstərən və sonra volume-lara toxunmadan təhlükəsiz təmizləyən iki komanda yaz.",
      hint: "system df -v və system prune.",
      answer: "docker system df -v\ndocker system prune"
    },
    summary: ["Həmişə əvvəl docker system df ilə ölç.", "system prune defolt olaraq named volume-ları saxlayır.", "--volumes və -f flag-ları ilə çox diqqətli ol."]
  },
  {
    id: 39,
    slug: "ders-39",
    sectionId: "tehlukesizlik",
    sectionTitle: "Təhlükəsizlik və sistem",
    title: "Problem həlli",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["docker ps -a", "docker logs", "docker inspect", "docker events"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "Container işə düşməyəndə sistemli 4 addımlı diaqnostika ardıcıllığını tətbiq edəcəksən.",
      "Exit kodlarını (0, 1, 126, 127, 137, 143) tanıyıb səbəbini tapacaqsan."
    ],
    explanation: [
      "Container açılıb dərhal bağlanırsa təsadüfi yoxlama etmə. Bu 4 addımı izlə:",
      "1) docker ps -a ilə STATUS və exit koduna bax. 2) docker logs <ad> ilə tətbiqin son xəta mesajını oxu. 3) docker inspect <ad> ilə State.Error, OOMKilled, port və env-i yoxla. 4) Lazımsa docker events --since 10m ilə daemon hadisələrinə bax."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Həkim müayinəsi",
      body: "Əvvəl nəbzə baxırsan (ps -a), sonra şikayəti dinləyirsən (logs), sonra analiz nəticələrinə (inspect) və tarixçəyə (events)."
    },
    visualSteps: [
      { label: "1. docker ps -a", detail: "Exited (1) / (127) / (137) kodunu tap", state: "image" },
      { label: "2. docker logs <ad>", detail: "Tətbiqin yazdığı real xəta sətri", state: "created" },
      { label: "3. docker inspect <ad>", detail: "OOMKilled, Cmd, Mounts, Env yoxlaması", state: "created" },
      { label: "4. docker events", detail: "Daemon səviyyəli start/die/oom axını", state: "running" }
    ],
    visualCaption: "Mətn izahı: Exit 127 = əmr tapılmadı, 126 = icra icazəsi yoxdur, 137 = SIGKILL/OOM, 143 = SIGTERM.",
    syntax: [
      { label: "checklist", code: "docker ps -a\ndocker logs --tail 50 NAME\ndocker inspect NAME\ndocker events --since 10m" }
    ],
    flags: [
      { flag: "Exit 1", desc: "Tətbiq daxili xəta (məs. səhv konfiq, DB bağlantısı yoxdur).", example: "docker logs app" },
      { flag: "Exit 127", desc: "Komanda/fayl container içində tapılmadı.", example: "docker inspect -f '{{.Config.Cmd}}' app" },
      { flag: "Exit 137", desc: "SIGKILL (manual kill və ya OOM Killer).", example: "docker inspect -f '{{.State.OOMKilled}}' app" },
      { flag: "Exit 143", desc: "SIGTERM ilə normal dayandırıldı.", example: "docker events --filter event=die" }
    ],
    examples: [
      { title: "1. Qəsdən sındırılmış container-i diaqnoz etmək", description: "Səhv nginx komandası ilə Exit 127 yaranır.", command: "docker run --name broken nginx:alpine nginx-yoxdur\ndocker ps -a\ndocker logs broken", output: "docker: Error response from daemon: ... exec: \"nginx-yoxdur\": executable file not found", note: "Təmizlə: docker rm broken." },
      { title: "2. OOMKilled yoxlaması", description: "Exit 137 səbəbini ayırd edir.", command: "docker inspect -f '{{.State.ExitCode}} OOM={{.State.OOMKilled}}' broken", output: "127 OOM=false", note: "Bir sətirdə dəqiq diaqnoz." },
      { title: "3. Son die hadisələrini izləmək", description: "Crash dövrünü (restart loop) tez tutur.", command: "docker events --since 5m --filter event=die", output: "2026-... container die ... (exitCode=1, name=api)", note: "Təkrarlanan exit kodunu dərhal göstərir." }
    ],
    mistakes: [
      { problem: "Logs oxumadan container-i silib yenidən yaratmaq", solution: "Həmişə əvvəl docker logs və docker inspect ilə səbəbi öyrən." }
    ],
    task: {
      title: "Praktik tapşırıq: Qəsdən sındırılmış container-i düzəlt",
      prompt: "broken container-i Exited (137) statusundadır. Hansı komanda ilə bunun OOMKilled olub-olmadığını yoxlayarsan?",
      hint: "docker inspect -f '{{.State.OOMKilled}}' broken.",
      answer: "docker logs --tail 50 broken\ndocker inspect -f 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' broken"
    },
    summary: ["4 addım: ps -a → logs → inspect → events.", "Exit 127 = əmr yoxdur, 137 = SIGKILL/OOM, 143 = SIGTERM."]
  }
);
