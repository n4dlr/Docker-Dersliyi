/* Bölmə 5: Dockerfile — Dərs 18–22 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "dockerfile",
  title: "Dockerfile",
  order: 5,
  description: "Öz image-ini yazmaq, konfiqurasiya, healthcheck, cache və multi-stage build."
});

window.DockerGuide.lessons.push(
  {
    id: 18,
    slug: "ders-18",
    sectionId: "dockerfile",
    sectionTitle: "Dockerfile",
    title: "Əsas instruksiyalar",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["FROM", "RUN", "COPY", "ADD", "WORKDIR", "CMD"],
    verifiedWith: "docs.docker.com (Dockerfile Reference)",
    goals: [
      "FROM, WORKDIR, COPY, RUN və CMD instruksiyalarının sırasını və işini biləcəksən.",
      "COPY ilə ADD arasındakı fərqi izah edə biləcəksən.",
      "Statik sayt üçün ilk işlək Dockerfile yaza biləcəksən."
    ],
    explanation: [
      "Dockerfile — Docker image-ini addım-addım qurmaq üçün mətn reseptidir. Hər instruksiya image-də yeni bir layer yaradır.",
      "FROM əsas image-i seçir, WORKDIR sonrakı komandalar üçün iş qovluğunu təyin edir, COPY lokal faylları köçürür, RUN build zamanı əmr icra edir, CMD isə container işə düşəndə çalışacaq defolt əmri göstərir.",
      "Fayl köçürərkən həmişə COPY seç; ADD yalnız lokal tar arxivini avtomatik açmaq kimi xüsusi hallarda lazımdır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Aşpazın resept vərəqi",
      body: "Hər sətir mətbəxdəki növbəti addımdır: hazır xəmiri götür (FROM), stolun üstünü seç (WORKDIR), ərzağı qoy (COPY), sobada bişir (RUN) və süfrəyə ver (CMD)."
    },
    visualSteps: [
      { label: "FROM nginx:alpine", detail: "Əsas layer seçilir", state: "image" },
      { label: "WORKDIR /usr/share/nginx/html", detail: "İş qovluğu təyin olunur", state: "created" },
      { label: "COPY index.html .", detail: "Sayt faylı yeni layer-ə yazılır", state: "created" },
      { label: "CMD [\"nginx\", \"-g\", \"daemon off;\"]", detail: "Container başlayanda icra edilir", state: "running" }
    ],
    visualCaption: "Mətn izahı: RUN build zamanı işləyir və nəticəni image layer-inə yazır; CMD isə yalnız container başladıqda çalışır.",
    syntax: [
      { label: "Dockerfile", code: "FROM nginx:alpine\nWORKDIR /usr/share/nginx/html\nCOPY ./index.html ./index.html" }
    ],
    flags: [
      { flag: "FROM", desc: "Başlanğıc (base) image-i göstərir.", example: "FROM alpine:3.20" },
      { flag: "WORKDIR", desc: "Sonrakı RUN/COPY/CMD üçün qovluq seçir (yoxdursa yaradır).", example: "WORKDIR /app" },
      { flag: "COPY", desc: "Host-dan image-ə fayl/qovluq kopyalayır (tövsiyə olunan).", example: "COPY package.json ./" },
      { flag: "ADD", desc: "COPY kimidir, amma lokal tar arxivini açır və URL dəstəkləyir.", example: "ADD app.tar.gz /app/" },
      { flag: "RUN", desc: "Image qurular-kən (build time) əmr icra edir.", example: "RUN apk add --no-cache curl" },
      { flag: "CMD", desc: "Container start olunanda defolt əmri işə salır.", example: "CMD [\"node\", \"server.js\"]" }
    ],
    examples: [
      { title: "1. Statik sayt üçün Dockerfile", description: "Ən sadə Nginx statik sayt image-i.", command: "FROM nginx:alpine\nCOPY ./site /usr/share/nginx/html", output: "(docker build -t my-site:1 . ilə qurulur)", note: "nginx:alpine artıq öz CMD-sinə malikdir." },
      { title: "2. Node.js tətbiqi üçün nümunə", description: "WORKDIR və exec-form CMD nümunəsi.", command: "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD [\"node\", \"index.js\"]", output: "(docker build -t my-api:1 .)", note: "Exec-form [\"node\", \"index.js\"] siqnalları (SIGTERM) düzgün ötürür." },
      { title: "3. Image-i build etmək", description: "Cari qovluqdakı (.) Dockerfile-ı oxuyur.", command: "docker build -t my-site:1 .", output: "Successfully built / tagged my-site:1", note: "Son nöqtə (.) build context deməkdir." }
    ],
    mistakes: [
      { problem: "CMD əvəzinə RUN ilə veb server başlatmaq", solution: "RUN build zamanı işləyir və bitməlidir; servisi CMD (və ya ENTRYPOINT) ilə başlat." },
      { problem: "Hər fayl üçün ADD işlətmək", solution: "Gözlənilməz arxiv açılmasına yol verməmək üçün standart olaraq COPY işlət." }
    ],
    task: {
      title: "Praktik tapşırıq: Statik sayt image-i yarat",
      prompt: "nginx:alpine əsaslı, cari ./html qovluğunu /usr/share/nginx/html içinə kopyalayan Dockerfile yaz və my-web:1 kimi build et.",
      hint: "FROM və COPY yaz, sonra docker build -t my-web:1 .",
      answer: "# Dockerfile\nFROM nginx:alpine\nCOPY ./html /usr/share/nginx/html\n\n# Build komandası\ndocker build -t my-web:1 ."
    },
    summary: ["FROM baza seçir, WORKDIR qovluğu, COPY faylı, RUN build əmrini, CMD start əmrini təyin edir.", "Fayl üçün həmişə COPY-yə üstünlük ver."]
  },
  {
    id: 19,
    slug: "ders-19",
    sectionId: "dockerfile",
    sectionTitle: "Dockerfile",
    title: "Konfiqurasiya",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["ENV", "ARG", "EXPOSE", "LABEL", "USER", "VOLUME"],
    verifiedWith: "docs.docker.com (Dockerfile Reference)",
    goals: [
      "ARG (build zamanı) ilə ENV (runtime zamanı) fərqini izah edə biləcəksən.",
      "USER ilə container-i root olmayan istifadəçi ilə işlədəcəksən.",
      "EXPOSE, LABEL və VOLUME instruksiyalarının real mənasını biləcəksən."
    ],
    explanation: [
      "ARG yalnız docker build zamanı mövcuddur (--build-arg ilə ötürülür). ENV isə həm build, həm də container işləyərkən mövcud qalır.",
      "EXPOSE portu faktiki açmır — sadəcə hansı portun dinlənildiyini sənədləşdirir. Portu xaricə açmaq üçün yenə docker run -p lazımdır.",
      "Təhlükəsizlik üçün container-in root kimi işləməsi risklidir; USER ilə adi istifadəçiyə keçmək ən vacib praktikalardandır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Ev tikintisi və yaşayış",
      body: "ARG tikinti zamanı işlədilən qəlib ölçüsüdür. ENV isə mənzildə qalan daimi istilik sistemidir. USER — binaya müdir açarı (root) yox, adi mənzil açarı ilə girməkdir."
    },
    visualSteps: [
      { label: "ARG", detail: "Yalnız build mərhələsində yaşayır", state: "image" },
      { label: "ENV / LABEL", detail: "Image metadata və runtime dəyişənləri", state: "created" },
      { label: "EXPOSE", detail: "Sənədləşdirmə portu (xaricə açmır)", state: "created" },
      { label: "USER appuser", detail: "Təhlükəsiz qeyri-root icra", state: "running" }
    ],
    visualCaption: "Mətn izahı: Parol və secret-ləri heç vaxt ARG və ya ENV ilə Dockerfile içinə yazma — onlar image tarixçəsində görünə bilər.",
    syntax: [
      { label: "Dockerfile", code: "ARG NODE_VER=20\nENV NODE_ENV=production\nEXPOSE 3000\nUSER node" }
    ],
    flags: [
      { flag: "ARG", desc: "Yalnız build zamanı dəyişən təyin edir.", example: "ARG APP_VERSION=1.0" },
      { flag: "ENV", desc: "Container runtime zamanı mühit dəyişəni təyin edir.", example: "ENV PORT=3000" },
      { flag: "EXPOSE", desc: "Container-in hansı portu dinlədiyini sənədləşdirir.", example: "EXPOSE 8080" },
      { flag: "LABEL", desc: "Key=value metadata etiketi əlavə edir.", example: "LABEL org.opencontainers.image.title=\"API\"" },
      { flag: "USER", desc: "Sonrakı RUN/CMD üçün istifadəçi təyin edir.", example: "USER appuser" },
      { flag: "VOLUME", desc: "Qalıcı mount nöqtəsini qeyd edir.", example: "VOLUME /data" }
    ],
    examples: [
      { title: "1. Root olmayan istifadəçi yaratmaq", description: "Alpine-də adduser ilə qeyri-root istifadəçi.", command: "FROM alpine:3.20\nRUN adduser -D appuser\nUSER appuser\nCMD [\"whoami\"]", output: "appuser", note: "Container hücum halında belə root səlahiyyəti vermir." },
      { title: "2. ARG ilə build zamanı versiya ötürmək", description: "--build-arg ilə dəyişdirilə bilir.", command: "docker build --build-arg APP_VER=2.1 -t my-app:2.1 .", output: "Successfully tagged my-app:2.1", note: "ARG dəyəri runtime-da avtomatik olmur." },
      { title: "3. EXPOSE + real port mapping", description: "EXPOSE özü host-a port açmır.", command: "docker run -d -p 3000:3000 my-api:1", output: "(container ID)", note: "-p olmadan host brauzerindən giriş olmaz." }
    ],
    mistakes: [
      { problem: "API key və parolu ENV/ARG ilə Dockerfile-a yazmaq", solution: "Secret-lər docker secret, compose secrets və ya runtime env faylı ilə ötürülməlidir." },
      { problem: "EXPOSE 8080 yazıb -p yazmadan localhost:8080 açılacağını gözləmək", solution: "EXPOSE yalnız sənəddir; portu dərc etmək üçün -p 8080:8080 lazımdır." }
    ],
    task: {
      title: "Praktik tapşırıq: root olmayan istifadəçi əlavə et",
      prompt: "alpine:3.20 image-ində webuser adlı adi istifadəçi yaradıb USER ilə ona keçən Dockerfile parçasını yaz.",
      hint: "RUN adduser -D webuser və USER webuser.",
      answer: "FROM alpine:3.20\nRUN adduser -D webuser\nUSER webuser\nCMD [\"id\"]"
    },
    summary: ["ARG = build vaxtı, ENV = runtime vaxtı.", "EXPOSE portu açmır, sənədləşdirir.", "USER ilə root olmayan istifadəçi işlətmək təhlükəsizliyi ciddi artırır."]
  },
  {
    id: 20,
    slug: "ders-20",
    sectionId: "dockerfile",
    sectionTitle: "Dockerfile",
    title: "Başlanğıc davranışı",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["ENTRYPOINT", "CMD", "SHELL", "STOPSIGNAL", "HEALTHCHECK", "ONBUILD"],
    verifiedWith: "docs.docker.com (Dockerfile Reference)",
    goals: [
      "ENTRYPOINT və CMD birlikdə necə işlədiyini dəqiq anlayacaqsan.",
      "HEALTHCHECK ilə servisin həqiqətən hazır olduğunu yoxlaya biləcəksən.",
      "STOPSIGNAL, SHELL və ONBUILD instruksiyalarının təyinatını biləcəksən."
    ],
    explanation: [
      "ENTRYPOINT container-in dəyişməz əsas əmrini müəyyən edir; CMD isə ona ötürülən defolt arqumentləri verir. docker run zamanı sonda yeni arqument yazsan CMD əvəzlənir, ENTRYPOINT yerində qalır.",
      "HEALTHCHECK Docker-ə container-in yalnız \"işləyirmi\" (process alive) yox, həm də \"cavab verirmi\" (healthy) sualını yoxlamağa imkan verir.",
      "STOPSIGNAL docker stop zamanı göndəriləcək siqnalı (məs. Nginx üçün SIGQUIT) dəyişir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Qəhvə aparatı",
      body: "ENTRYPOINT aparatın öz işidir (qəhvə süzmək). CMD isə defolt seçimdir (americano). Sən düymədən \"espresso\" yazsan yalnız parametr dəyişir. HEALTHCHECK aparatın \"hazır\" yaşıl işığıdır."
    },
    visualSteps: [
      { label: "ENTRYPOINT [\"app\"]", detail: "Əsas dəyişməz icra faylı", state: "image" },
      { label: "CMD [\"--port\", \"8080\"]", detail: "Defolt arqumentlər", state: "created" },
      { label: "HEALTHCHECK", detail: "Müntəzəm sağlamlıq yoxlaması → healthy", state: "running" }
    ],
    visualCaption: "Mətn izahı: Exec-form ([\"cmd\", \"arg\"]) shell-siz birbaşa PID 1 kimi çalışır və SIGTERM siqnalını itirmir.",
    syntax: [
      { label: "HEALTHCHECK", code: "HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD curl -f http://localhost/ || exit 1" }
    ],
    flags: [
      { flag: "ENTRYPOINT", desc: "Dəyişməz əsas əmri təyin edir.", example: "ENTRYPOINT [\"python\", \"app.py\"]" },
      { flag: "CMD", desc: "Defolt əmr və ya ENTRYPOINT üçün defolt arqument.", example: "CMD [\"--help\"]" },
      { flag: "HEALTHCHECK", desc: "Container sağlamlığını yoxlayır (0=healthy, 1=unhealthy).", example: "HEALTHCHECK CMD wget -qO- http://localhost/ || exit 1" },
      { flag: "STOPSIGNAL", desc: "stop üçün defolt siqnalı dəyişir.", example: "STOPSIGNAL SIGQUIT" },
      { flag: "SHELL", desc: "Shell-form RUN üçün defolt shell-i dəyişir.", example: "SHELL [\"/bin/bash\", \"-o\", \"pipefail\", \"-c\"]" },
      { flag: "ONBUILD", desc: "Bu image başqa Dockerfile-da FROM kimi işlədiləndə çalışır.", example: "ONBUILD COPY . /app" }
    ],
    examples: [
      { title: "1. ENTRYPOINT + CMD birləşməsi", description: "CLI aləti kimi davranan image.", command: "FROM alpine:3.20\nENTRYPOINT [\"echo\"]\nCMD [\"salam\"]", output: "docker run my-echo        → salam\ndocker run my-echo dunya  → dunya", note: "Sonda yazılan dunya yalnız CMD-ni əvəz etdi." },
      { title: "2. Nginx üçün healthcheck", description: "localhost:80 cavab verməzsə unhealthy olur.", command: "HEALTHCHECK --interval=15s --timeout=3s --retries=3 \\\n  CMD wget -qO- http://localhost/ > /dev/null || exit 1", output: "STATUS: Up 20 seconds (healthy)", note: "docker ps STATUS sütununda görünür." },
      { title: "3. Exec-form ilə siqnal təhlükəsizliyi", description: "Shell vasitəçisi olmadan çalışır.", command: "CMD [\"nginx\", \"-g\", \"daemon off;\"]", output: "(SIGTERM birbaşa nginx-ə çatır)", note: "Shell-form (CMD nginx ...) SIGTERM-i bəzən udur." }
    ],
    mistakes: [
      { problem: "HEALTHCHECK-də curl istifadə edib image-də curl olmadığını unutmaq", solution: "Alpine image-lərində adətən wget olur və ya curl-u quraşdırmaq lazımdır." },
      { problem: "ONBUILD-i gizli və gözlənilməz şəkildə istifadə etmək", solution: "Alt image yazanların çaşmaması üçün yalnız açıq sənədləşdirilmiş base image-lərdə işlət." }
    ],
    task: {
      title: "Praktik tapşırıq: healthcheck yaz",
      prompt: "Hər 10 saniyədə http://localhost:8080/health ünvanını wget ilə yoxlayan HEALTHCHECK sətrini yaz.",
      hint: "--interval=10s və CMD wget -qO- ... || exit 1.",
      answer: "HEALTHCHECK --interval=10s --timeout=3s --retries=3 \\\n  CMD wget -qO- http://localhost:8080/health > /dev/null || exit 1"
    },
    summary: ["ENTRYPOINT əsas əmrdir, CMD defolt arqument.", "HEALTHCHECK healthy/unhealthy vəziyyətini bildirir.", "Həmişə exec-form JSON massivindən istifadə et."]
  },
  {
    id: 21,
    slug: "ders-21",
    sectionId: "dockerfile",
    sectionTitle: "Dockerfile",
    title: "Build və cache",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["docker build", ".dockerignore", "docker builder prune"],
    verifiedWith: "docs.docker.com (Build Cache)",
    goals: [
      "Layer cache mexanizmini (cache hit vs cache miss) anlayacaqsan.",
      ".dockerignore faylı ilə build context-i kiçildib təhlükəsizləşdirəcəksən.",
      "docker builder prune ilə köhnə build cache-i təmizləyəcəksən."
    ],
    explanation: [
      "Docker build zamanı hər sətrin nəticəsini cache-də saxlayır. Əgər bir sətir və onun giriş faylları dəyişməyibsə, Docker həmin addımı yenidən icra etmir (CACHED).",
      "Lakin bir sətir dəyişən kimi ondan SONRAKI bütün sətirlərin cache-i pozulur. Buna görə az dəyişən əmrləri (asılılıqlar: package.json, requirements.txt) əvvələ, tez-tez dəyişən mənbə kodunu isə sona qoy!",
      ".dockerignore faylı node_modules, .git, .env kimi artıq və gizli faylların build context-ə göndərilməsinin qarşısını alır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Çoxmərtəbəli bina tikmək",
      body: "10-cu mərtəbənin divarını dəyişəndə təməl yerində qalır (cache hit). Amma təməli dəyişsən üstündəki bütün mərtəbələri yenidən tikməlisən (cache miss)."
    },
    visualSteps: [
      { label: "1. COPY package.json ./", detail: "Dəyişməyib → CACHE HIT", state: "image" },
      { label: "2. RUN npm ci", detail: "Dəyişməyib → CACHE HIT (saniyələrə qənaət)", state: "created" },
      { label: "3. COPY . .", detail: "Kod dəyişib → CACHE MISS (yalnız bu addım)", state: "running" }
    ],
    visualCaption: "Mətn izahı: COPY . . əmrini npm ci-dən əvvələ qoysan, tək bir vergül dəyişəndə bütün paketlər yenidən yüklənir.",
    syntax: [
      { label: "build", code: "docker build [OPTIONS] PATH" },
      { label: "builder prune", code: "docker builder prune [OPTIONS]" }
    ],
    flags: [
      { flag: "-t, --tag", desc: "Yaranan image-ə ad və tag verir.", example: "docker build -t my-app:1.0 ." },
      { flag: "-f, --file", desc: "Fərqli adlı Dockerfile göstərir.", example: "docker build -f Dockerfile.prod -t app:prod ." },
      { flag: "--no-cache", desc: "Cache istifadə etmədən sıfırdan qurur.", example: "docker build --no-cache -t app:1 ." }
    ],
    examples: [
      { title: "1. Optimal .dockerignore faylı", description: "Lazımsız və gizli faylları kənarda saxlayır.", command: "node_modules\n.git\n.env\n*.log\ndist", output: "(build context ölçüsü dəfələrlə azalır)", note: ".env faylının image içinə düşməsinin qarşısını alır." },
      { title: "2. Sürətli cache-li build", description: "Asılılıqlar əvvəl, kod sonra.", command: "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .", output: "=> CACHED [3/5] COPY package*.json ./\n=> CACHED [4/5] RUN npm ci", note: "Təkrar build saniyələr çəkir." },
      { title: "3. Build cache təmizləmək", description: "Disk boşaltmaq üçün köhnə cache-i silir.", command: "docker builder prune", output: "WARNING! This will remove all dangling build cache.", note: "İstifadə olunan image-lərə toxunmur." }
    ],
    mistakes: [
      { problem: "COPY . . yazdıqdan sonra RUN npm install yazmaq", solution: "Əvvəl yalnız package*.json kopyala, install et, sonra COPY . . yaz." },
      { problem: ".dockerignore faylını unutmaq", solution: "node_modules və .git build-i ləngidir, .env isə təhlükəsizlik sızmasına səbəb ola bilər." }
    ],
    task: {
      title: "Praktik tapşırıq: Sıranı dəyişib build-i sürətləndir",
      prompt: "FROM python:3.12-slim → WORKDIR /app → COPY . . → RUN pip install -r requirements.txt ardıcıllığını cache dostu formaya sal.",
      hint: "Əvvəl yalnız requirements.txt kopyala və pip install et.",
      answer: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . ."
    },
    summary: ["Az dəyişən addımlar əvvələ, tez dəyişən kod sona qoyulur.", ".dockerignore build sürətini və təhlükəsizliyini artırır.", "docker builder prune köhnə build cache-ini təmizləyir."]
  },
  {
    id: 22,
    slug: "ders-22",
    sectionId: "dockerfile",
    sectionTitle: "Dockerfile",
    title: "Multi-stage",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["FROM ... AS", "COPY --from"],
    verifiedWith: "docs.docker.com (Multi-stage builds)",
    goals: [
      "Multi-stage build ilə image ölçüsünü dəfələrlə kiçiltməyi bacaracaqsan.",
      "Build alətlərini (SDK, compiler) son production image-də saxlamamağın faydasını biləcəksən.",
      "FROM ... AS və COPY --from sintaksisini sərbəst yazacaqsan."
    ],
    explanation: [
      "Tətbiqi compile/build etmək üçün böyük SDK və alətlər lazımdır (məsələn, Node, Go, Maven). Amma tətbiqi İŞLƏTMƏK üçün yalnız yekun binar və ya statik dist qovluğu kifayətdir.",
      "Multi-stage build eyni Dockerfile-da bir neçə FROM mərhələsi yazmağa imkan verir: birinci mərhələdə (builder) qurursan, ikinci yüngül mərhələdə isə COPY --from=builder ilə yalnız hazır nəticəni götürürsən."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Tikinti meydançası və hazır açar",
      body: "Bina tikəndə kran, betonqarışdıran və taxta qəliblər lazımdır. Bina hazır olanda onları yaşayış otağında saxlamırsan — yalnız hazır ev qalır."
    },
    visualSteps: [
      { label: "Mərhələ 1: AS builder", detail: "SDK + mənbə kodu + compile (~400 MB)", state: "image" },
      { label: "COPY --from=builder", detail: "Yalnız hazır binar/dist faylı köçürülür", state: "created" },
      { label: "Mərhələ 2: Son image", detail: "Yüngül runtime (məs. ~15–45 MB, az hücum səthi)", state: "running" }
    ],
    visualCaption: "Mətn izahı: Multi-stage həm image ölçüsünü kəskin azaldır, həm də son image-dən compiler/SDK çıxardığı üçün təhlükəsizliyi artırır.",
    syntax: [
      { label: "multi-stage", code: "FROM node:20-alpine AS builder\n...\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html" }
    ],
    flags: [
      { flag: "AS <ad>", desc: "Build mərhələsinə ad verir.", example: "FROM golang:1.22-alpine AS builder" },
      { flag: "COPY --from=<mərhələ>", desc: "Əvvəlki mərhələdən (və ya başqa image-dən) fayl köçürür.", example: "COPY --from=builder /out/app /app" },
      { flag: "--target", desc: "docker build zamanı konkret mərhələdə dayanır.", example: "docker build --target builder -t app:dev ." }
    ],
    examples: [
      { title: "1. React/Vite statik sayt (Node → Nginx)", description: "Build Node-da, yayım yüngül Nginx-də.", command: "FROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html", output: "(son image-də node və node_modules olmur)", note: "Təxmini ölçü fərqi: ~350MB → ~45MB (layihədən asılıdır)." },
      { title: "2. Go tətbiqi üçün minimal image", description: "Compile olunmuş tək binar.", command: "FROM golang:1.22-alpine AS builder\nWORKDIR /src\nCOPY . .\nRUN go build -o /out/server .\n\nFROM alpine:3.20\nCOPY --from=builder /out/server /server\nCMD [\"/server\"]", output: "(Go compiler son image-ə daxil olmur)", note: "Daha kiçik, daha təhlükəsiz və daha tez yüklənir." },
      { title: "3. Yalnız builder mərhələsini qurmaq", description: "Test/debug üçün aralıq mərhələni hədəfləmək.", command: "docker build --target builder -t my-app:builder .", output: "Successfully tagged my-app:builder", note: "CI testləri üçün əlverişlidir." }
    ],
    mistakes: [
      { problem: "Son mərhələdə yenə böyük SDK image-ini saxlamaq", solution: "Yekun FROM sətirində minimal runtime (alpine, slim, nginx:alpine) seç." },
      { problem: "COPY --from yolunun yanlış olması", solution: "Builder mərhələsində nəticənin haraya yazıldığını (WORKDIR nəzərə alınmaqla) dəqiq yoxla." }
    ],
    task: {
      title: "Praktik tapşırıq: Image ölçüsünü azalt",
      prompt: "Builder mərhələsində /app/build qovluğunu hazırlayan tətbiq üçün nginx:alpine son mərhələsini yaz.",
      hint: "FROM nginx:alpine və COPY --from=builder.",
      answer: "FROM nginx:alpine\nCOPY --from=builder /app/build /usr/share/nginx/html"
    },
    summary: ["FROM ... AS mərhələni adlandırır.", "COPY --from=builder yalnız hazır faylları son image-ə keçirir.", "Nəticə: kiçik ölçü, sürətli deploy və daha az zəiflik."]
  }
);
