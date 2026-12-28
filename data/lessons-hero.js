/* Bölmə 13: Production & DevOps Pro — Dərs 43–46 */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "devops-pro",
  title: "Production & DevOps Pro",
  order: 13,
  description: "CI/CD (GitHub Actions + GHCR), loglama və monitoring, rootless təhlükəsizlik və reverse proxy (HTTPS)."
});

window.DockerGuide.lessons.push(
  {
    id: 43,
    slug: "ders-43",
    sectionId: "devops-pro",
    sectionTitle: "Production & DevOps Pro",
    title: "CI/CD: GitHub Actions ilə Build & Push",
    readTime: "7 dəq",
    difficulty: "İrəli",
    commands: ["docker login", "docker build", "docker push"],
    verifiedWith: "docs.docker.com (CI/CD & GitHub Actions)",
    goals: [
      "Hər git push zamanı avtomatik Docker image build edib GHCR-ə yükləməyi öyrənəcəksən.",
      "GITHUB_TOKEN və SHA/latest tag strategiyasını tətbiq edəcəksən."
    ],
    explanation: [
      "Manual docker build və serverə daşımaq vaxt aparır və səhvlərə açıqdır. GitHub Actions ilə `.github/workflows/docker.yml` faylı yazırsan: hər `main` push-unda image avtomatik qurulur, yoxlanır və GitHub Container Registry (`ghcr.io`) anbarına göndərilir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Avtomatik zavod konveyeri",
      body: "Kodu push edirsən — konveyer (CI) özü paketləyir (build), möhürləyir (tag) və anbara (GHCR) yerləşdirir."
    },
    visualSteps: [
      { label: "git push origin main", detail: "GitHub Actions işə düşür", state: "image" },
      { label: "docker/build-push-action", detail: "BuildKit ilə image qurulur", state: "created" },
      { label: "ghcr.io/<user>/<repo>:sha", detail: "Registry-yə yüklənir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Parol əvəzinə daxili GITHUB_TOKEN və packages: write icazəsi istifadə olunur.",
    syntax: [
      { label: ".github/workflows/docker.yml", code: "permissions:\n  contents: read\n  packages: write\nsteps:\n  - uses: actions/checkout@v4\n  - uses: docker/login-action@v3\n    with:\n      registry: ghcr.io\n      username: ${{ github.actor }}\n      password: ${{ secrets.GITHUB_TOKEN }}\n  - uses: docker/build-push-action@v6\n    with:\n      push: true\n      tags: ghcr.io/${{ github.repository }}:latest" }
    ],
    flags: [
      { flag: "packages: write", desc: "Workflow-a GHCR-ə push icazəsi verir.", example: "permissions: { packages: write }" },
      { flag: "GITHUB_TOKEN", desc: "GitHub-ın avtomatik yaratdığı müvəqqəti açar.", example: "${{ secrets.GITHUB_TOKEN }}" },
      { flag: "latest + sha tag", desc: "Rollback üçün commit SHA tagı saxlamaq vacibdir.", example: "ghcr.io/app:a1b2c3d" }
    ],
    examples: [
      { title: "1. Lokal GHCR girişi", description: "Token ilə registry login.", command: "echo $CR_PAT | docker login ghcr.io -u USER --password-stdin", output: "Login Succeeded", note: "Parolu heç vaxt komandada açıq yazma." },
      { title: "2. Commit SHA ilə tag", description: "Hansı kodun işlədiyini dəqiq göstərir.", command: "docker tag my-app:local ghcr.io/user/my-app:$(git rev-parse --short HEAD)", output: "(tag yaradıldı)", note: "Problem çıxsa əvvəlki SHA-ya dərhal qayıda bilərsən." },
      { title: "3. Image-i serverdə çəkmək", description: "Production host-da yalnız pull + up edilir.", command: "docker compose pull && docker compose up -d", output: "Container my-app Started", note: "Serverdə build etmək RAM/CPU yeməz." }
    ],
    mistakes: [
      { problem: "Yalnız :latest tagından istifadə etmək", solution: "Rollback edə bilməzsən; həmişə versiya (v1.2.0) və ya commit SHA tagı da push et." }
    ],
    task: {
      title: "Praktik tapşırıq: Təhlükəsiz login",
      prompt: "Tokeni tarixçədə göstərmədən docker login etmək üçün hansı flag istifadə olunur?",
      hint: "--password-stdin",
      answer: "echo $CR_PAT | docker login ghcr.io -u USER --password-stdin"
    },
    summary: ["CI/CD ilə image-i GitHub Actions-da qur, serverdə yalnız pull et.", "Həmişə SHA və ya versiya tagı saxla."]
  },
  {
    id: 44,
    slug: "ders-44",
    sectionId: "devops-pro",
    sectionTitle: "Production & DevOps Pro",
    title: "Loglama, Rotation & Monitoring",
    readTime: "6 dəq",
    difficulty: "İrəli",
    commands: ["docker logs", "docker stats"],
    verifiedWith: "docs.docker.com (Logging drivers & json-file)",
    goals: [
      "Container loglarının server diskini doldurmasının qarşısını max-size / max-file ilə alacaqsan.",
      "STDOUT/STDERR qaydasını və əsas monitoring metrikalarını (CPU/RAM) izləyəcəksən."
    ],
    explanation: [
      "Production-da ən klassik qəzalardan biri: aylarla işləyən container-in `json-file` logları onlarla GB böyüyüb server diskini 100% doldurur. Compose-da `logging.options` ilə `max-size` və `max-file` qoymaq bunu birdəfəlik həll edir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Avtomatik dəftər dəyişmə",
      body: "max-size='10m' və max-file='3' o deməkdir ki, maksimum 3×10 MB = 30 MB log saxlanır, köhnəsi avtomatik yenisi ilə əvəz olunur."
    },
    visualSteps: [
      { label: "App → stdout / stderr", detail: "Docker log driver tutur", state: "image" },
      { label: "max-size: 10m, max-file: 3", detail: "Disk dolmasının qarşısı alınır", state: "created" },
      { label: "docker stats / cAdvisor", detail: "CPU, RAM və şəbəkə canlı izlənilir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Proqram logu fayla yox, stdout/stderr-ə yazmalı, Docker isə rotation idarə etməlidir.",
    syntax: [
      { label: "compose.yaml logging", code: "logging:\n  driver: json-file\n  options:\n    max-size: \"10m\"\n    max-file: \"3\"" }
    ],
    flags: [
      { flag: "max-size", desc: "Tək log faylının maksimum ölçüsü.", example: "\"10m\"" },
      { flag: "max-file", desc: "Saxlanılacaq maksimum log faylı sayı.", example: "\"3\"" },
      { flag: "--since 30m", desc: "Son 30 dəqiqənin loglarını göstərir.", example: "docker logs --since 30m api" }
    ],
    examples: [
      { title: "1. Log ölçüsünü limitləmək", description: "Server diskini qoruyur.", command: "docker run -d --log-opt max-size=10m --log-opt max-file=3 nginx:alpine", output: "(container ID)", note: "Təhlükəsiz production standartı." },
      { title: "2. Son xətaları zaman üzrə baxmaq", description: "Yalnız son 1 saatı filtr edir.", command: "docker logs --since 1h --tail 50 api", output: "(son 50 sətir)", note: "Köhnə minlərlə sətri yükləməz." },
      { title: "3. Bir dəfəlik resurs cədvəli", description: "Skript/cron üçün anlıq görüntü.", command: "docker stats --no-stream", output: "NAME   CPU %   MEM USAGE / LIMIT", note: "RAM sızmasını tez tutur." }
    ],
    mistakes: [
      { problem: "Production container-lərini log rotation olmadan buraxmaq", solution: "Hər servisdə max-size və max-file və ya /etc/docker/daemon.json defoltu təyin et." }
    ],
    task: {
      title: "Praktik tapşırıq: Log limiti",
      prompt: "Tək fayl 5 MB, maksimum 4 fayl saxlayan docker run log flag-larını yaz.",
      hint: "--log-opt max-size=5m --log-opt max-file=4",
      answer: "--log-opt max-size=5m --log-opt max-file=4"
    },
    summary: ["Production-da həmişə max-size və max-file təyin et.", "docker stats --no-stream sürətli sağlamlıq yoxlamasıdır."]
  },
  {
    id: 45,
    slug: "ders-45",
    sectionId: "devops-pro",
    sectionTitle: "Production & DevOps Pro",
    title: "Minimal Image & Supply-Chain Təhlükəsizliyi",
    readTime: "7 dəq",
    difficulty: "İrəli",
    commands: ["docker build", "docker scout"],
    verifiedWith: "docs.docker.com (Security best practices)",
    goals: [
      "Non-root istifadəçi, alpine/distroless image və read-only kök fayl sistemini birləşdirəcəksən.",
      "Image-i versiya + digest ilə bərkitməyin (pinning) vacibliyini anlayacaqsan."
    ],
    explanation: [
      "Container içində nə qədər az proqram varsa (`curl`, `bash`, paket meneceri yoxdursa), hücum sahəsi bir o qədər kiçikdir. Üstəlik container `root` deyil, adi istifadəçi (UID 1000+) ilə işləməlidir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Boş seyf otağı",
      body: "Otaqda əlavə alət (curl/bash) saxlamırsansa, oğru içəri girsə belə heç nə ilə davam edə bilməz."
    },
    visualSteps: [
      { label: "Stage 1: Build (SDK)", detail: "Mənbə kod burada compile olunur", state: "image" },
      { label: "Stage 2: Alpine / Distroless", detail: "Yalnız binary/dist qalır", state: "created" },
      { label: "USER app + --read-only", detail: "Non-root, minimum hüquqlu runtime", state: "running" }
    ],
    visualCaption: "Mətn izahı: Multi-stage + non-root + minimal base image production təhlükəsizliyinin üç dayağıdır.",
    syntax: [
      { label: "Dockerfile (non-root)", code: "FROM node:20-alpine\nRUN addgroup -S app && adduser -S app -G app\nWORKDIR /app\nCOPY --chown=app:app dist/ ./dist/\nUSER app\nCMD [\"node\", \"dist/server.js\"]" }
    ],
    flags: [
      { flag: "USER app", desc: "Root əvəzinə məhdud istifadəçi ilə işlədir.", example: "USER 10001" },
      { flag: "--chown=app:app", desc: "Faylları birbaşa non-root sahibliyində kopyalayır.", example: "COPY --chown=app:app . ." },
      { flag: "--cap-drop ALL", desc: "Bütün əlavə Linux kernel hüquqlarını alır.", example: "--cap-drop ALL" }
    ],
    examples: [
      { title: "1. Sərtləşdirilmiş container", description: "Non-root + read-only + cap-drop.", command: "docker run -d --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges my-app:1.0", output: "(container ID)", note: "Ən güclü təməl qoruma dəstidir." },
      { title: "2. Image digest ilə bərkitmə", description: "Dəyişməz (immutable) baza image seçir.", command: "FROM nginx:1.27-alpine@sha256:...", output: "(hər build eyni image ilə qurulur)", note: "Supply-chain dəyişikliklərindən qoruyur." },
      { title: "3. Kök hüququnu yoxlamaq", description: "Container içində aktiv UID-i göstərir.", command: "docker exec my-app id", output: "uid=100(app) gid=101(app)", note: "uid=0 çıxırsa hələ root-dur." }
    ],
    mistakes: [
      { problem: "Production Dockerfile-da USER yazmamaq", solution: "Defolt root istifadəçisidir; həmişə non-root USER əlavə et." }
    ],
    task: {
      title: "Praktik tapşırıq: İstifadəçi yoxlaması",
      prompt: "İşləyən api container-inin root (uid=0) olub-olmadığını yoxlayan komandanı yaz.",
      hint: "docker exec api id",
      answer: "docker exec api id"
    },
    summary: ["Non-root + minimal image + cap-drop ALL = güclü təhlükəsizlik."]
  },
  {
    id: 46,
    slug: "ders-46",
    sectionId: "devops-pro",
    sectionTitle: "Production & DevOps Pro",
    title: "Reverse Proxy (Caddy/Nginx) & Avtomatik HTTPS",
    readTime: "7 dəq",
    difficulty: "İrəli",
    commands: ["docker compose up"],
    verifiedWith: "docs.docker.com (Compose Networking)",
    goals: [
      "Serverdə yalnız 80 və 443 portlarını açıb bütün servisləri Reverse Proxy arxasında gizlətməyi öyrənəcəksən.",
      "Caddy ilə avtomatik Let's Encrypt HTTPS sertifikatı konfiqurasiyasını görəcəksən."
    ],
    explanation: [
      "Production serverdə `:3000`, `:8080`, `:5432` portlarını internetə açmaq olmaz. Yalnız Reverse Proxy (Caddy və ya Nginx) `80/443` portlarını qəbul edir, HTTPS şifrələməsini aparır və sorğunu daxili Docker şəbəkəsi ilə uyğun servisə yönləndirir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Binalarda vahid mühafizə qapısı",
      body: "Bütün qonaqlar əsas qapıdan (443 HTTPS) keçir və resepsion (Caddy/Nginx) onları lazımi otağa (`api:3000` və ya `web:80`) yönəldir."
    },
    visualSteps: [
      { label: "İstifadəçi → https://sayt.az", detail: "Yalnız 80 və 443 portları açıqdır", state: "image" },
      { label: "Caddy / Nginx Reverse Proxy", detail: "Avtomatik TLS/HTTPS sertifikatı", state: "created" },
      { label: "api:3000 / web:80 (daxili)", detail: "İnternetdən birbaşa əlçatmazdır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Caddyfile-də cəmi 3 sətir ilə avtomatik HTTPS və reverse_proxy qurulur.",
    syntax: [
      { label: "Caddyfile", code: "sayt.az {\n  reverse_proxy api:3000\n}" },
      { label: "compose.yaml", code: "services:\n  caddy:\n    image: caddy:2-alpine\n    ports: [\"80:80\", \"443:443\"]\n    volumes:\n      - ./Caddyfile:/etc/caddy/Caddyfile:ro\n      - caddy_data:/data" }
    ],
    flags: [
      { flag: "80:80 / 443:443", desc: "HTTP→HTTPS yönləndirməsi və TLS üçün standart portlar.", example: "ports: [\"80:80\", \"443:443\"]" },
      { flag: ":ro", desc: "Konfiq faylını container-ə yalnız oxumaq üçün verir.", example: "./Caddyfile:/etc/caddy/Caddyfile:ro" },
      { flag: "caddy_data:/data", desc: "TLS sertifikatlarını restart-dan sonra qoruyur.", example: "caddy_data:/data" }
    ],
    examples: [
      { title: "1. İki domeni ayrı servisə yönləndirmək", description: "Bir serverdə çox sayt saxlamaq.", command: "api.sayt.az {\n  reverse_proxy api:3000\n}\nsayt.az {\n  reverse_proxy web:80\n}", output: "(avtomatik HTTPS sertifikatı alınır)", note: "DNS A qeydi server IP-sinə baxmalıdır." },
      { title: "2. Caddy konfiqini reload etmək", description: "Downtime olmadan yeniləmə.", command: "docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile", output: "(xətasız yeniləndi)", note: "Container yenidən başlamır." },
      { title: "3. Daxili servisin gizliliyini yoxlamaq", description: "api servisində ports: bölməsi olmamalıdır.", command: "docker compose ps", output: "caddy  0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp", note: "api və db-də xarici port görünmür." }
    ],
    mistakes: [
      { problem: "caddy_data:/data volume-unu bağlamamaq", solution: "Hər restart-da yenidən sertifikat sorğusu gedər və Let's Encrypt rate limitinə düşərsən." }
    ],
    task: {
      title: "Praktik tapşırıq: Rate limit qoruması",
      prompt: "Caddy-də HTTPS sertifikatlarını restart-dan sonra qorumaq üçün hansı container yolu volume edilməlidir?",
      hint: "/data",
      answer: "caddy_data:/data"
    },
    summary: ["Xarici dünyaya yalnız 80/443 (Reverse Proxy) aç.", "Sertifikatlar üçün named volume (/data) qoş."]
  }
);
