/* Bölmə 4: Müşahidə — Dərs 15–17 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "musahide",
  title: "Müşahidə",
  order: 4,
  description: "Container logları, daxilə qoşulma, performans göstəriciləri və canlı hadisələr."
});

window.DockerGuide.lessons.push(
  {
    id: 15,
    slug: "ders-15",
    sectionId: "musahide",
    sectionTitle: "Müşahidə",
    title: "Log",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker logs"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker logs ilə container-in STDOUT/STDERR çıxışını oxuya biləcəksən.",
      "-f, --tail, -t və --since flag-ları ilə böyük logları rahat süzəcəksən.",
      "Crash olmuş (exited) container-in də loglarına baxa biləcəksən."
    ],
    explanation: [
      "Arxa planda (-d) işləyən container-in çıxışını görmək üçün docker logs işlədilir. Bu komanda prosesin STDOUT və STDERR axınlarını göstərir.",
      "Canlı izləmə üçün -f (--follow), yalnız son N sətri görmək üçün isə --tail N yazılır.",
      "Container dayansa (exited) belə silinməyibsə, onun logları yerində qalır və xətanın səbəbini tapmaq üçün oxuna bilər."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Təyyarənin qara qutusu",
      body: "Servis dayansa belə, qara qutu (logs) axırıncı dəqiqələrdə nə baş verdiyini sətir-sətir saxlayır."
    },
    visualSteps: [
      { label: "STDOUT / STDERR axını", detail: "Tətbiq loqu konsola yazır", state: "image" },
      { label: "Logging driver (defolt json-file)", detail: "Sətirlər daemon tərəfindən saxlanır", state: "created" },
      { label: "docker logs -f --tail 20", detail: "Son 20 sətir + canlı yeni sətirlər", state: "running" }
    ],
    visualCaption: "Mətn izahı: Yaxşı konteynerləşdirilmiş tətbiq logları fayla deyil, birbaşa STDOUT/STDERR-ə yazır ki, docker logs onları tuta bilsin.",
    syntax: [{ label: "logs", code: "docker logs [OPTIONS] CONTAINER" }],
    flags: [
      { flag: "-f, --follow", desc: "Yeni gələn log sətirlərini canlı izləyir.", example: "docker logs -f web" },
      { flag: "--tail", desc: "Yalnız sondan N sətri göstərir.", example: "docker logs --tail 20 web" },
      { flag: "-t, --timestamps", desc: "Hər sətrin əvvəlinə vaxt möhürü əlavə edir.", example: "docker logs -t web" },
      { flag: "--since", desc: "Müəyyən vaxtdan sonrakı logları göstərir (məs. 10m, 2h).", example: "docker logs --since 15m api" }
    ],
    examples: [
      { title: "1. Son 20 sətri canlı izləmək", description: "Çoxlu köhnə loqu keçib dərhal yenilərə baxır.", command: "docker logs -f --tail 20 web", output: "2026/... GET / HTTP/1.1 200\n...", note: "İzləmədən çıxmaq üçün Ctrl+C bas (container dayanmır)." },
      { title: "2. Vaxt möhürlü son 30 dəqiqə", description: "Xəta zamanını dəqiq tapmaq üçün.", command: "docker logs -t --since 30m api", output: "2026-12-28T16:40:12Z Error: DB timeout", note: "Xətanın başlanma dəqiqəsini dərhal görmək olur." },
      { title: "3. Yalnız xətaları süzmək", description: "Standart grep ilə filter.", command: "docker logs api 2>&1 | grep -i error", output: "Error: DB timeout", note: "2>&1 STDERR axınını da grep-ə ötürür." }
    ],
    mistakes: [
      { problem: "docker logs -f zamanı Ctrl+C basanda container-in dayandığını düşünmək", solution: "Xeyr, Ctrl+C yalnız log izləməsini bağlayır; container işləməyə davam edir." },
      { problem: "Böyük serverdə logs limit qoymadan diskin dolması", solution: "Production-da daemon.json və ya compose logging ayarında max-size/max-file təyin et." }
    ],
    task: {
      title: "Praktik tapşırıq: Son 20 sətri izlə",
      prompt: "web container-inin son 20 log sətrini vaxt möhürü ilə canlı izləyən komandanı yaz.",
      hint: "-f, -t və --tail 20 flag-larını birləşdir.",
      answer: "docker logs -f -t --tail 20 web"
    },
    summary: ["logs STDOUT/STDERR çıxışını göstərir.", "-f canlı izləyir, --tail N son N sətri çıxarır.", "Ctrl+C log axınını dayandırır, container-i yox."]
  },
  {
    id: 16,
    slug: "ders-16",
    sectionId: "musahide",
    sectionTitle: "Müşahidə",
    title: "İçəri daxil olmaq",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker exec", "docker attach"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker exec -it ilə işləyən container-in içində shell aça biləcəksən.",
      "exec ilə attach arasındakı təhlükəli fərqi biləcəksən.",
      "-u və -w flag-ları ilə istifadəçi və iş qovluğunu seçə biləcəksən."
    ],
    explanation: [
      "docker exec işləyən container-in içində YENİ bir proses başladır (məsələn, sh və ya bash). Exit edəndə yalnız həmin yeni shell bağlanır, əsas servis işləməyə davam edir.",
      "docker attach isə mövcud əsas prosesin (PID 1) öz terminalına qoşulur. Orada Ctrl+C basmaq əsas servisi öldürə bilər!",
      "Ona görə gündəlik iş və diaqnostika üçün demək olar həmişə docker exec -it işlədilir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: İşləyən ofisə qonaq kimi girmək",
      body: "exec — otağa ikinci stul gətirib kənarda yoxlama aparmaqdır (çıxanda iş davam edir). attach — operatorun öz kreslosuna oturub klaviaturanı ələ almaqdır (səhv düymə servisi söndürür)."
    },
    visualSteps: [
      { label: "Container işləyir (PID 1)", detail: "Məs. nginx əsas proses kimi işləyir", state: "image" },
      { label: "docker exec -it web sh", detail: "Əlavə müstəqil shell prosesi açılır", state: "created" },
      { label: "exit", detail: "Yalnız shell bağlanır, nginx işləməyə davam edir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Debug və yoxlama üçün həmişə exec seç; attach yalnız PID 1 konsoluna birbaşa bağlılıq lazım olanda işlədilir.",
    syntax: [
      { label: "exec", code: "docker exec [OPTIONS] CONTAINER COMMAND [ARG...]" },
      { label: "attach", code: "docker attach [OPTIONS] CONTAINER" }
    ],
    flags: [
      { flag: "-i, --interactive", desc: "STDIN-i açıq saxlayır.", example: "docker exec -it web sh" },
      { flag: "-t, --tty", desc: "Pseudo-TTY (terminal) ayırır.", example: "-it" },
      { flag: "-u, --user", desc: "Konkret istifadəçi kimi icra edir (məs. root və ya 1000).", example: "docker exec -u 0 web id" },
      { flag: "-w, --workdir", desc: "Əmrin işləyəcəyi qovluğu seçir.", example: "docker exec -w /app api ls" },
      { flag: "-e, --env", desc: "Müvəqqəti mühit dəyişəni ötürür.", example: "docker exec -e DEBUG=1 api env" }
    ],
    examples: [
      { title: "1. Alpine əsaslı container-də shell açmaq", description: "Alpine-də bash yoxdur, sh istifadə olunur.", command: "docker exec -it web sh", output: "/ # ls /etc/nginx\nnginx.conf\n/ # exit", note: "exit yazanda web container-i işləməyə davam edir." },
      { title: "2. Daxilə girmədən tək komanda icra etmək", description: "Tez yoxlama üçün -it yazmaq belə lazım deyil.", command: "docker exec web nginx -t", output: "nginx: configuration file /etc/nginx/nginx.conf test is successful", note: "CI/CD və skriptlərdə çox rahatdır." },
      { title: "3. Müəyyən qovluqdan əmr işlətmək", description: "cd etmədən birbaşa hədəf qovluqda açılır.", command: "docker exec -w /usr/share/nginx/html web ls -la", output: "index.html", note: "Təmiz və oxunaqlı." }
    ],
    mistakes: [
      { problem: "Alpine container-də bash tapılmaması (exec failed: bash not found)", solution: "bash əvəzinə sh istifadə et: docker exec -it web sh." },
      { problem: "attach edib Ctrl+C ilə servisi söndürmək", solution: "attach-dən servisi dayandırmadan çıxmaq üçün Ctrl+P, Ctrl+Q istifadə olunur; ümumiyyətlə isə exec işlət." }
    ],
    task: {
      title: "Praktik tapşırıq: exec ilə shell aç",
      prompt: "web adlı alpine container-inə interaktiv sh shell-i ilə daxil olub /app qovluğunda başlayan komandanı yaz.",
      hint: "-it və -w /app flag-larını birləşdir.",
      answer: "docker exec -it -w /app web sh"
    },
    summary: ["exec əlavə proses açır — təhlükəsizdir.", "attach PID 1-ə qoşulur — Ctrl+C risklidir.", "Alpine image-lərində bash yerinə sh işlət."]
  },
  {
    id: 17,
    slug: "ders-17",
    sectionId: "musahide",
    sectionTitle: "Müşahidə",
    title: "Analiz",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["docker inspect", "docker stats", "docker top", "docker port", "docker events"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker inspect ilə container IP ünvanını, mount və env ayarlarını tapa biləcəksən.",
      "docker stats ilə CPU/RAM/Network yükünü canlı və ya tək anlıq (--no-stream) izləyəcəksən.",
      "docker top, docker port və docker events ilə diaqnostika apara biləcəksən."
    ],
    explanation: [
      "Container işləyərkən problem çıxanda 5 güclü müşahidə aləti köməyə gəlir: inspect (dərin JSON konfiq), stats (canlı CPU/RAM), top (daxili proseslər), port (port yönləndirmələri) və events (daemon hadisə axını).",
      "docker events real vaxtda start, stop, die, oom (out-of-memory) kimi kritik hadisələri göstərir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Avtomobilin diaqnostika cihazı",
      body: "stats sürət və temperatur göstəricisidir, top mühərrikdə işləyən hissələrdir, inspect texniki pasportdur, events isə xəbərdarlıq lampalarının tarixçəsidir."
    },
    visualSteps: [
      { label: "stats --no-stream", detail: "CPU %, RAM, Net I/O, PIDs anlıq görüntü", state: "image" },
      { label: "top & port", detail: "İşləyən proseslər və host:container portları", state: "created" },
      { label: "inspect", detail: "IP ünvanı, env, volume və network JSON", state: "created" },
      { label: "events", detail: "Canlı start/die/oom hadisələri", state: "running" }
    ],
    visualCaption: "Mətn izahı: Yavaşlama zamanı stats ilə başla, hansı prosesin yük verdiyini top ilə yoxla, konfiq səhvini inspect və events ilə tap.",
    syntax: [
      { label: "inspect", code: "docker inspect [OPTIONS] NAME|ID [NAME|ID...]" },
      { label: "stats", code: "docker stats [OPTIONS] [CONTAINER...]" },
      { label: "top", code: "docker top CONTAINER [ps OPTIONS]" },
      { label: "port", code: "docker port CONTAINER [PRIVATE_PORT[/PROTO]]" },
      { label: "events", code: "docker events [OPTIONS]" }
    ],
    flags: [
      { flag: "--no-stream", desc: "stats zamanı axını dayandırıb tək anlıq nəticə çıxarır.", example: "docker stats --no-stream" },
      { flag: "-f, --format", desc: "inspect/stats çıxışını şablonla qısaldır.", example: "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' web" },
      { flag: "--filter", desc: "events çıxışını container və ya hadisəyə görə süzür.", example: "docker events --filter event=die" },
      { flag: "--since", desc: "Müəyyən vaxtdan bəri olan events-ləri göstərir.", example: "docker events --since 10m" }
    ],
    examples: [
      { title: "1. Container-in daxili IP ünvanını tapmaq", description: "Uzun JSON içindən yalnız IP çıxarır.", command: "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}} {{end}}' web", output: "172.17.0.2", note: "İkinci şəbəkəyə qoşulubsa bütün IP-lər boşluqla çıxır." },
      { title: "2. Tək anlıq resurs görüntüsü", description: "Canlı ekran yeniləmədən CPU/RAM ölçüsünü verir.", command: "docker stats --no-stream", output: "CONTAINER ID   NAME   CPU %   MEM USAGE / LIMIT   MEM %\n9f1a2b3c4d5e   web    0.02%   4.2MiB / 7.7GiB     0.05%", note: "Terminal skriptləri üçün idealdır." },
      { title: "3. Port və prosesləri yoxlamaq", description: "Host port yönləndirməsi və daxili PID siyahısı.", command: "docker port web\ndocker top web", output: "80/tcp -> 0.0.0.0:8080\nUID  PID   CMD\nroot 1241  nginx: master process", note: "Port çakışmalarını tez təsdiqləyir." }
    ],
    mistakes: [
      { problem: "inspect çıxışında yüzlərlə sətri əl ilə axtarmaq", solution: "--format şablonu və ya | grep ilə birbaşa lazım olan sahəni al." },
      { problem: "stats komandasının dayanmaması", solution: "Ctrl+C ilə çıx və ya bir dəfəlik çıxış üçün --no-stream əlavə et." }
    ],
    task: {
      title: "Praktik tapşırıq: Container IP ünvanını tap",
      prompt: "web container-inin IP ünvanını və host port yönləndirməsini göstərən iki komandanı yaz.",
      hint: "inspect --format və port istifadə et.",
      answer: "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}} {{end}}' web\ndocker port web"
    },
    summary: ["inspect dərin metadata, stats canlı CPU/RAM göstərir.", "top daxili prosesləri, port yönləndirmələri, events isə hadisə axınını açır."]
  }
);
