/* Bölmə 8: Compose — Dərs 27–29 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "compose",
  title: "Compose",
  order: 8,
  description: "compose.yaml ilə çox-servisli tətbiqləri bir komanda ilə qurmaq və idarə etmək."
});

window.DockerGuide.lessons.push(
  {
    id: 27,
    slug: "ders-27",
    sectionId: "compose",
    sectionTitle: "Compose",
    title: "İlk compose.yaml",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["docker compose up", "docker compose down", "docker compose ps", "docker compose config"],
    verifiedWith: "docs.docker.com (Compose CLI)",
    goals: [
      "Uzun docker run zəncirləri əvəzinə tək compose.yaml faylı yaza biləcəksən.",
      "docker compose up -d, ps, config və down komandalarını istifadə edəcəksən.",
      "Compose-un avtomatik şəbəkə yaratdığını və servis adlarının DNS olduğunu biləcəksən."
    ],
    explanation: [
      "Real layihədə nadir hallarda tək container olur — adətən veb server, backend API, database və cache birlikdə işləyir. Onları hər dəfə əl ilə docker run ilə qaldırmaq xətaya açıqdır.",
      "Docker Compose bütün servisləri, portları, volume-ları və şəbəkələri tək compose.yaml faylında təsvir etməyə imkan verir.",
      "docker compose up -d bütün sistemi qaldırır, docker compose down isə container-ləri və yaratdığı şəbəkəni təmiz dayandırıb silir (volume-lara defolt toxunmur)."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Orkestr not vərəqi",
      body: "Hər musiqiçiyə (container) ayrı-ayrı təlimat vermək əvəzinə dirijor (Compose) hamı üçün tək not vərəqini (compose.yaml) oxuyur."
    },
    visualSteps: [
      { label: "compose.yaml oxunur", detail: "docker compose config ilə sintaksis yoxlanılır", state: "image" },
      { label: "Avtomatik şəbəkə və volume", detail: "Layihə üçün xüsusi bridge DNS yaranır", state: "created" },
      { label: "Servislər qalxır", detail: "web + db birlikdə running vəziyyətində", state: "running" }
    ],
    visualCaption: "Mətn izahı: Compose-da hər servis öz adı ilə digər servislərə DNS üzərindən çata bilir (məsələn, db:5432).",
    syntax: [
      { label: "up", code: "docker compose up -d" },
      { label: "down", code: "docker compose down [OPTIONS]" },
      { label: "ps", code: "docker compose ps" },
      { label: "config", code: "docker compose config" }
    ],
    flags: [
      { flag: "-d, --detach", desc: "Servisləri arxa planda qaldırır.", example: "docker compose up -d" },
      { flag: "--build", desc: "Qaldırmazdan əvvəl image-ləri yenidən build edir.", example: "docker compose up -d --build" },
      { flag: "-v, --volumes", desc: "down zamanı named volume-ları da silir (diqqət: data itir!).", example: "docker compose down -v" }
    ],
    examples: [
      { title: "1. Web + Database compose.yaml", description: "Nginx və PostgreSQL birlikdə.", command: "services:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_PASSWORD: secret\n    volumes:\n      - db_data:/var/lib/postgresql/data\nvolumes:\n  db_data:", output: "(compose.yaml faylı kimi saxla)", note: "Müasir Compose-da üst səviyyə version: sətrinə ehtiyac yoxdur." },
      { title: "2. Sintaksisi yoxlayıb qaldırmaq", description: "config faylı təsdiqləyir, up -d işə salır.", command: "docker compose config\ndocker compose up -d", output: "[+] Running 3/3\n ✔ Network app_default  Created\n ✔ Container app-db-1   Started\n ✔ Container app-web-1  Started", note: "docker compose ps ilə statusa bax." },
      { title: "3. Sistemi təmiz endirmək", description: "Container və şəbəkəni silir; db_data volume-u saxlayır.", command: "docker compose down", output: "[+] Running 3/3\n ✔ Container app-web-1  Removed\n ✔ Container app-db-1   Removed\n ✔ Network app_default  Removed", note: "-v əlavə etsən db_data da silinər!" }
    ],
    mistakes: [
      { problem: "YAML girintilərində (indentation) Tab istifadə etmək", solution: "YAML yalnız boşluq (2 space) qəbul edir; docker compose config səhvi dərhal göstərir." },
      { problem: "docker compose down -v yazıb database datasını itirmək", solution: "Adi yenidən başlatma üçün yalnız down istifadə et." }
    ],
    task: {
      title: "Praktik tapşırıq: Web + database qaldır",
      prompt: "compose.yaml faylını yoxlayıb arxa planda işə salan və sonra statusunu göstərən 3 komandanı yaz.",
      hint: "config, up -d, ps.",
      answer: "docker compose config\ndocker compose up -d\ndocker compose ps"
    },
    summary: ["compose.yaml çox-servisli layihənin mərkəzi faylıdır.", "docker compose (boşluqlu) müasir V2 sintaksisidir.", "down volume-ları saxlayır; down -v isə silir."]
  },
  {
    id: 28,
    slug: "ders-28",
    sectionId: "compose",
    sectionTitle: "Compose",
    title: "İdarə",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker compose logs", "docker compose exec", "docker compose run", "docker compose build", "docker compose pull", "docker compose start", "docker compose stop", "docker compose restart"],
    verifiedWith: "docs.docker.com (Compose CLI)",
    goals: [
      "Tək servisin loglarına baxa və içinə daxil ola biləcəksən.",
      "compose exec ilə compose run arasındakı fərqi anlayacaqsan.",
      "Layihəni silmədən servisləri stop/start/restart edə biləcəksən."
    ],
    explanation: [
      "Compose-da bütün gündəlik idarəetmə əmrləri container ID-si əzbərləmədən birbaşa SERVİS ADI ilə işləyir: docker compose logs -f web, docker compose exec db psql.",
      "exec işləyən servisə qoşulur; run isə birdəfəlik yeni müvəqqəti container qaldırır (məsələn, database migration və ya test icra etmək üçün)."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Ağıllı ev idarə paneli",
      body: "Hər otağın lampasını ayrıca axtarmaq əvəzinə paneldə \"mətbəx\" (db) və ya \"zal\" (web) yazıb dərhal yandırıb söndürürsən."
    },
    visualSteps: [
      { label: "logs -f web", detail: "Yalnız seçilmiş servisin axını", state: "image" },
      { label: "exec / run", detail: "İşləyən servisə giriş və ya birdəfəlik task", state: "created" },
      { label: "build / pull / restart", detail: "Tək servisi yeniləmək", state: "running" }
    ],
    visualCaption: "Mətn izahı: Compose əmrlərinin sonuna servis adını yazmadıqda bütün servislərə tətbiq olunur.",
    syntax: [
      { label: "logs", code: "docker compose logs -f [SERVICE...]" },
      { label: "exec", code: "docker compose exec SERVICE COMMAND" },
      { label: "run", code: "docker compose run --rm SERVICE COMMAND" }
    ],
    flags: [
      { flag: "-f, --follow", desc: "Compose loglarını canlı izləyir.", example: "docker compose logs -f api" },
      { flag: "--tail", desc: "Son N sətri göstərir.", example: "docker compose logs --tail 50 api" },
      { flag: "--rm", desc: "compose run bitən kimi müvəqqəti container-i silir.", example: "docker compose run --rm api npm test" }
    ],
    examples: [
      { title: "1. Tək servisin loguna baxmaq", description: "Bütün log qarışmadan yalnız db göstərilir.", command: "docker compose logs -f --tail 30 db", output: "db-1 | database system is ready to accept connections", note: "Ctrl+C izləməni bağlayır." },
      { title: "2. İşləyən servisə qoşulmaq", description: "Container adını bilmək lazım deyil.", command: "docker compose exec web sh", output: "/ # exit", note: "Defolt olaraq -it davranışını özü tətbiq edir." },
      { title: "3. Birdəfəlik test və ya migration", description: "İş bitəndə silinir.", command: "docker compose run --rm api npm test", output: "All tests passed!", note: "Daimi api container-inə toxunmur." }
    ],
    mistakes: [
      { problem: "docker compose əmrini compose.yaml olmayan qovluqdan işlətmək", solution: "Faylın olduğu qovluğa keç və ya -f /yol/compose.yaml göstər." },
      { problem: "docker compose logs-da servis adını unutmaq", solution: "Çox servisdə loglar qarışmasın deyə sonda servis adını yaz." }
    ],
    task: {
      title: "Praktik tapşırıq: Bir servisin log-una bax",
      prompt: "Compose layihəsində yalnız api servisinin son 25 log sətrini canlı izləyən komandanı yaz.",
      hint: "docker compose logs -f --tail 25 api.",
      answer: "docker compose logs -f --tail 25 api"
    },
    summary: ["Compose əmrləri servis adı ilə işləyir.", "exec işləyən servisdə, run yeni müvəqqəti container-də işləyir.", "build/pull/restart yalnız seçilmiş servisə tətbiq edilə bilər."]
  },
  {
    id: 29,
    slug: "ders-29",
    sectionId: "compose",
    sectionTitle: "Compose",
    title: "İrəli səviyyə",
    readTime: "7 dəq",
    difficulty: "İrəli",
    commands: ["depends_on", "healthcheck", "profiles", "secrets", "docker compose watch"],
    verifiedWith: "docs.docker.com (Compose Specification)",
    goals: [
      "depends_on ilə condition: service_healthy birləşməsini qurmağı bacaracaqsan.",
      "profiles ilə dev/test servislərini eyni faylda ayıracaqsan.",
      "secrets və compose watch imkanlarını tanıyacaqsan."
    ],
    explanation: [
      "Sadə depends_on yalnız container-in START olmasını gözləyir — database-in sorğu qəbul etməyə hazır olmasını gözləmir. Həll: healthcheck + condition: service_healthy.",
      "profiles müəyyən servisləri (məs. debug, adminer) yalnız --profile debug veriləndə işə salır.",
      "secrets parolları env dəyişəni əvəzinə /run/secrets/<ad> faylı kimi təhlükəsiz ötürür. compose watch isə fayl dəyişəndə avtomatik sync və ya rebuild edir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Hava limanı uçuş zənciri",
      body: "depends_on — təyyarənin mühərrikini işə salmaqdır; service_healthy isə dispetçerin \"uçuşa icazə var\" (yaşıl işıq) siqnalıdır."
    },
    visualSteps: [
      { label: "db başlayır", detail: "healthcheck pg_isready yoxlayır", state: "image" },
      { label: "db → healthy", detail: "Artıq bağlantı qəbul etməyə hazırdır", state: "created" },
      { label: "api başlayır", detail: "condition: service_healthy ödəndiyi üçün xəta vermir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Yalnız service_healthy şərti ilə api servisi database hazır olmamış qoşulmağa çalışıb crash olmur.",
    syntax: [
      { label: "healthcheck", code: "depends_on:\n  db:\n    condition: service_healthy" },
      { label: "profile", code: "docker compose --profile debug up -d" },
      { label: "watch", code: "docker compose watch" }
    ],
    flags: [
      { flag: "depends_on", desc: "Servis başlama sırasını və sağlamlıq şərtini müəyyən edir.", example: "condition: service_healthy" },
      { flag: "profiles", desc: "Servisləri şərti qruplara ayırır.", example: "profiles: [\"debug\"]" },
      { flag: "secrets", desc: "Gizli faylları /run/secrets/ altına mount edir.", example: "secrets: [db_password]" },
      { flag: "compose watch", desc: "Fayl dəyişikliyində canlı sync/rebuild edir.", example: "docker compose watch" }
    ],
    examples: [
      { title: "1. Sağlamlıq şərti ilə PostgreSQL + API", description: "API yalnız db hazır olanda başlayır.", command: "services:\n  db:\n    image: postgres:16-alpine\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\n  api:\n    image: my-api:1\n    depends_on:\n      db:\n        condition: service_healthy", output: "✔ Container app-db-1   Healthy\n✔ Container app-api-1  Started", note: "İlk start-dakı 'connection refused' xətasını kökündən həll edir." },
      { title: "2. Secrets ilə parol ötürmək", description: "Parol compose.yaml içində açıq yazılmır.", command: "secrets:\n  db_password:\n    file: ./db_password.txt", output: "Container içində: /run/secrets/db_password", note: "db_password.txt faylını .gitignore-a əlavə et." },
      { title: "3. Profile ilə əlavə alət qaldırmaq", description: "Adminer yalnız lazım olanda işləyir.", command: "docker compose --profile tools up -d", output: "(yalnız tools profilindəki əlavə servislər açılır)", note: "Production mühitini təmiz saxlayır." }
    ],
    mistakes: [
      { problem: "Sadə depends_on yazıb database hazır olacağını gözləmək", solution: "Həmişə healthcheck + condition: service_healthy istifadə et." },
      { problem: "Secret faylını Git-ə commit etmək", solution: "Secret fayllarını mütləq .gitignore-a əlavə et." }
    ],
    task: {
      title: "Praktik tapşırıq: Sağlamlıq şərti əlavə et",
      prompt: "api servisinin db servisinin healthy olmasını gözləməsi üçün depends_on blokunu yaz.",
      hint: "condition: service_healthy.",
      answer: "depends_on:\n  db:\n    condition: service_healthy"
    },
    summary: ["healthcheck + service_healthy etibarlı başlanğıc sırası verir.", "profiles optional servisləri ayırır.", "secrets parolları təhlükəsiz fayl kimi ötürür."]
  }
);
