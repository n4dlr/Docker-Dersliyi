/* Bölmə 12: Yekun layihələr — Dərs 40–42 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "layiheler",
  title: "Yekun layihələr",
  order: 12,
  description: "Öyrəndiklərini real mini layihələrlə birləşdir: statik sayt, Node.js+DB, PHP+Nginx+MySQL."
});

window.DockerGuide.lessons.push(
  {
    id: 40,
    slug: "ders-40",
    sectionId: "layiheler",
    sectionTitle: "Yekun layihələr",
    title: "Statik sayt",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker build", "docker run -p"],
    verifiedWith: "docs.docker.com (CLI & Dockerfile)",
    goals: [
      "HTML/CSS/JS statik saytı öz Docker image-inə paketləyə biləcəksən.",
      "Container-i 8080 portunda yayımlayıb brauzerdə yoxlaya biləcəksən."
    ],
    explanation: [
      "İlk yekun layihədə sadə bir statik sayt (index.html, style.css) götürüb yüngül nginx:alpine image-inə yerləşdiririk. Bu image-i istənilən serverə aparıb tək komanda ilə yayımlamaq olar."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Vitrin qutusunu bağlayıb qoymaq",
      body: "Saytın bütün fayllarını şüşə vitrin (image) içinə düzürsən, qırağa çıxış qapısı (-p 8080:80) qoyursan və istifadəçilər dərhal baxır."
    },
    visualSteps: [
      { label: "site/index.html + Dockerfile", detail: "Layihə qovluğu hazırlanır", state: "image" },
      { label: "docker build -t my-site:1.0 .", detail: "Yüngül Nginx image qurulur", state: "created" },
      { label: "docker run -d -p 8080:80 my-site:1.0", detail: "http://localhost:8080 ünvanında açılır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Tək servisli statik sayt üçün Dockerfile + docker build + docker run -p kifayətdir.",
    syntax: [
      { label: "Dockerfile", code: "FROM nginx:alpine\nCOPY ./site /usr/share/nginx/html" },
      { label: "build & run", code: "docker build -t my-site:1.0 .\ndocker run -d --name my-site -p 8080:80 --restart unless-stopped my-site:1.0" }
    ],
    flags: [
      { flag: "-t", desc: "Yaradılan image-ə ad və tag verir.", example: "-t my-site:1.0" },
      { flag: "-p", desc: "Host 8080 portunu container 80 portuna bağlayır.", example: "-p 8080:80" }
    ],
    examples: [
      { title: "1. .dockerignore yaratmaq", description: "Lazımsız faylları çıxarır.", command: ".git\nREADME.md\n*.log", output: "(build context təmiz qalır)", note: "Yüngül və sürətli build." },
      { title: "2. Image-i build edib işə salmaq", description: "Saytı lokal 8080 portunda yayımlayır.", command: "docker build -t my-site:1.0 .\ndocker run -d --name my-site -p 8080:80 my-site:1.0", output: "(container ID)", note: "Brauzerdə http://localhost:8080 aç." },
      { title: "3. Curl və logs ilə yoxlamaq", description: "HTTP 200 cavabını təsdiqləyir.", command: "docker ps\ndocker logs --tail 10 my-site", output: "Up ... 0.0.0.0:8080->80/tcp", note: "İşi bitəndə: docker stop my-site && docker rm my-site." }
    ],
    mistakes: [
      { problem: "index.html faylını alt qovluğa düşürərək 403/404 almaq", solution: "COPY ./site /usr/share/nginx/html zamanı index.html birbaşa html/ kökündə olmalıdır." }
    ],
    task: {
      title: "Praktik tapşırıq: Saytı Nginx ilə yayımla",
      prompt: "my-portfolio:1.0 image-ini build edib host-un 8090 portunda arxa planda işə salan komandaları yaz.",
      hint: "build -t my-portfolio:1.0 . və run -d -p 8090:80.",
      answer: "docker build -t my-portfolio:1.0 .\ndocker run -d --name portfolio -p 8090:80 --restart unless-stopped my-portfolio:1.0"
    },
    summary: ["Statik sayt üçün nginx:alpine ən yüngül seçimdir.", "build -t → run -d -p 8080:80 → yoxla."]
  },
  {
    id: 41,
    slug: "ders-41",
    sectionId: "layiheler",
    sectionTitle: "Yekun layihələr",
    title: "Node.js API + database",
    readTime: "8 dəq",
    difficulty: "Orta",
    commands: ["docker compose up"],
    verifiedWith: "docs.docker.com (Compose Specification)",
    goals: [
      "İki servisli (Node.js API + PostgreSQL) layihəni compose.yaml ilə qaldıracaqsan.",
      "Named volume sayəsində restart-dan sonra datanın qorunduğunu təsdiqləyəcəksən.",
      "Healthcheck ilə API-nin yalnız DB hazır olanda başlamasını təmin edəcəksən."
    ],
    explanation: [
      "Bu layihədə backend API container-i PostgreSQL database-inə Compose-un daxili DNS adı (db:5432) ilə qoşulur. Database portu xarici internetə açılmır, yalnız daxili şəbəkədə qalır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Bank kassiri və arxa anbar",
      body: "Müştəri yalnız kassirlə (API :3000) danışır. Anbar (PostgreSQL) yalnız kassirin əli çatan daxili qapıdadır."
    },
    visualSteps: [
      { label: "db (postgres:16-alpine)", detail: "Named volume pgdata + healthcheck", state: "image" },
      { label: "db → healthy", detail: "pg_isready uğurlu cavab verir", state: "created" },
      { label: "api (node:20-alpine)", detail: "DB_HOST=db ilə qoşulur, host :3000", state: "running" }
    ],
    visualCaption: "Mətn izahı: docker compose down → docker compose up -d etdikdə belə pgdata volume-u sayəsində bütün məlumatlar qalır.",
    syntax: [
      { label: "compose.yaml", code: "services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_PASSWORD: secret\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s\n      retries: 5\n  api:\n    build: .\n    ports:\n      - \"3000:3000\"\n    environment:\n      DB_HOST: db\n    depends_on:\n      db:\n        condition: service_healthy\nvolumes:\n  pgdata:" }
    ],
    flags: [
      { flag: "--build", desc: "API image-ini yenidən qurub qaldırır.", example: "docker compose up -d --build" }
    ],
    examples: [
      { title: "1. Layihəni qaldırmaq", description: "DB healthy olanda API açılır.", command: "docker compose up -d --build", output: "✔ Container app-db-1   Healthy\n✔ Container app-api-1  Started", note: "İki servis avtomatik eyni şəbəkədədir." },
      { title: "2. Restart sonrası datanın qaldığını yoxlamaq", description: "-v yazmadan down et.", command: "docker compose down\ndocker compose up -d\ndocker volume ls", output: "local   app_pgdata", note: "Volume yerində qaldığı üçün data itməyib." },
      { title: "3. Loglarla bağlantını təsdiqləmək", description: "Yalnız API loguna baxır.", command: "docker compose logs --tail 20 api", output: "api-1 | Server listening on port 3000", note: "Xəta olsa dərhal burada görünür." }
    ],
    mistakes: [
      { problem: "API içində DB_HOST=localhost yazmaq", solution: "Container daxilində localhost özüdür! Compose servis adı olan DB_HOST=db yaz." }
    ],
    task: {
      title: "Praktik tapşırıq: Data restart-dan sonra qalsın",
      prompt: "Layihəni datanı İTİRMƏDƏN dayandırıb yenidən qaldıran iki komanda yaz.",
      hint: "docker compose down (-v OLMADAN) və up -d.",
      answer: "docker compose down\ndocker compose up -d"
    },
    summary: ["API db-yə servis adı (DB_HOST=db) ilə qoşulur.", "Named volume datanı restart-dan qoruyur.", "healthcheck + service_healthy ilk start xətasını önləyir."]
  },
  {
    id: 42,
    slug: "ders-42",
    sectionId: "layiheler",
    sectionTitle: "Yekun layihələr",
    title: "PHP + Nginx + MySQL",
    readTime: "8 dəq",
    difficulty: "Orta",
    commands: ["docker compose up", "docker compose logs", "docker compose exec"],
    verifiedWith: "docs.docker.com (Compose Specification)",
    goals: [
      "Üç servisli (Nginx → PHP-FPM → MySQL) klassik veb stack-i qura biləcəksən.",
      "Servislər arasında FastCGI (php:9000) və MySQL (db:3306) əlaqəsini anlayacaqsan.",
      "compose logs və exec ilə bütöv stack-i debug edə biləcəksən."
    ],
    explanation: [
      "Klassik PHP layihəsində Nginx yalnız statik faylları və HTTP sorğularını qəbul edir, .php fayllarını isə FastCGI protokolu ilə php:9000 servisinə ötürür. PHP isə məlumatları db:3306 (MySQL) servisində saxlayır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Üç mərhələli ofis",
      body: "Resepşn (Nginx) sorğunu qəbul edir, mütəxəssisə (PHP-FPM) verir, mütəxəssis isə arxiv şkafından (MySQL) cavabı gətirir."
    },
    visualSteps: [
      { label: "Nginx (:8080 → :80)", detail: "HTTP qəbul edir, PHP sorğusunu php:9000-ə göndərir", state: "image" },
      { label: "PHP-FPM (:9000)", detail: "PHP kodunu icra edir, db:3306-ya qoşulur", state: "created" },
      { label: "MySQL (:3306 + volume)", detail: "Form məlumatlarını qalıcı saxlayır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Yalnız Nginx portu (8080:80) host-a açılır; PHP (9000) və MySQL (3306) daxili şəbəkədə təhlükəsiz qalır.",
    syntax: [
      { label: "stack", code: "docker compose up -d\ndocker compose logs -f nginx php db\ndocker compose exec db mysql -u root -p" }
    ],
    flags: [
      { flag: "exec db", desc: "MySQL konsolunu birbaşa açır.", example: "docker compose exec db mysql -u root -p" },
      { flag: "logs php", desc: "PHP xətalarını görmək üçün.", example: "docker compose logs --tail 30 php" }
    ],
    examples: [
      { title: "1. Üç servisli stack-i qaldırmaq", description: "Nginx, PHP-FPM və MySQL birlikdə.", command: "docker compose up -d", output: "✔ Container stack-db-1     Started\n✔ Container stack-php-1    Started\n✔ Container stack-nginx-1  Started", note: "Tək şəbəkədə hamısı bir-birini adla görür." },
      { title: "2. Form məlumatlarını MySQL-də yoxlamaq", description: "Database içinə daxil olub cədvəli oxumaq.", command: "docker compose exec db mysql -u root -p -e 'SHOW DATABASES;'", output: "Database\napp_db\ninformation_schema", note: "Parol daxil edildikdə nəticə görünür." },
      { title: "3. Nginx və PHP loglarını birlikdə izləmək", description: "502 Bad Gateway kimi xətaları dərhal tutur.", command: "docker compose logs -f --tail 20 nginx php", output: "nginx-1 | ... GET /form.php 200", note: "502 olarsa adətən fastcgi_pass php:9000 adı səhv yazılıb." }
    ],
    mistakes: [
      { problem: "Nginx konfiqində fastcgi_pass 127.0.0.1:9000 yazmaq", solution: "PHP ayrı container olduğu üçün fastcgi_pass php:9000 yazılmalıdır." },
      { problem: "PHP-FPM image-ində pdo_mysql genişlənməsinin olmaması", solution: "Dockerfile-da RUN docker-php-ext-install pdo_mysql əlavə et." }
    ],
    task: {
      title: "Praktik tapşırıq: Formu database-ə bağla",
      prompt: "PHP formunda MySQL host adı nə olmalıdır və 502 xətası çıxanda ilk hansı iki servisin loguna baxarsan?",
      hint: "Servis adı (db) və logs nginx php.",
      answer: "MySQL host adı: db (port 3306).\nYoxlama: docker compose logs -f --tail 30 nginx php"
    },
    summary: ["Nginx HTTP qəbul edir, PHP-FPM icra edir, MySQL saxlayır.", "Host-a yalnız Nginx portu açılır.", "502 xətalarında fastcgi_pass php:9000 və compose logs yoxla."]
  }
);
