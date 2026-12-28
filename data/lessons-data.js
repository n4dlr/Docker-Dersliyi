/* Bölmə 6: Data — Dərs 23–24 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "data",
  title: "Data",
  order: 6,
  description: "Volume, bind mount və tmpfs ilə qalıcı məlumatların idarə edilməsi."
});

window.DockerGuide.lessons.push(
  {
    id: 23,
    slug: "ders-23",
    sectionId: "data",
    sectionTitle: "Data",
    title: "Volume",
    readTime: "7 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker volume create", "docker volume ls", "docker volume inspect", "docker volume rm", "docker volume prune"],
    verifiedWith: "docs.docker.com (Volumes & CLI Reference)",
    goals: [
      "Container silindikdə belə datanın niyə qalıcı olduğunu izah edə biləcəksən.",
      "Named volume yaradıb database container-inə qoşa biləcəksən.",
      "volume ls, inspect, rm və prune komandalarını təhlükəsiz işlədəcəksən."
    ],
    explanation: [
      "Container-in daxili yazılan qatı müvəqqətidir: container silinən kimi (docker rm) bütün dəyişikliklər itir.",
      "Docker Volume — Docker-in özü tərəfindən idarə olunan qalıcı saxlama obyektidir. Verilənlər bazaları (PostgreSQL, MySQL, MongoDB) üçün ən tövsiyə olunan üsul named volume-dur.",
      "Container silinsə və ya yenilənsə belə named volume yerində qalır; yeni container eyni volume ilə qoşularaq köhnə datanı dərhal oxuyur."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Çıxarıla bilən xarici SSD",
      body: "Container noutbukdur, volume isə USB SSD-dir. Noutbuku yeniləyib dəyişəndə SSD-dəki fayllar itmir — sadəcə yeni noutbuka taxırsan."
    },
    visualSteps: [
      { label: "docker volume create pgdata", detail: "Qalıcı data qutusu yaradılır", state: "image" },
      { label: "Container qoşulur", detail: "-v pgdata:/var/lib/postgresql/data", state: "created" },
      { label: "Container silinir (rm)", detail: "Container yox olur, pgdata yerində qalır", state: "created" },
      { label: "Yeni container qoşulur", detail: "Eyni pgdata ilə bütün cədvəllər geri gəlir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Named volume-un ömrü container-dən asılı deyil; yalnız docker volume rm və ya prune ilə silinir.",
    syntax: [
      { label: "create", code: "docker volume create [OPTIONS] [VOLUME]" },
      { label: "ls", code: "docker volume ls [OPTIONS]" },
      { label: "inspect", code: "docker volume inspect [OPTIONS] VOLUME [VOLUME...]" },
      { label: "rm", code: "docker volume rm [OPTIONS] VOLUME [VOLUME...]" },
      { label: "prune", code: "docker volume prune [OPTIONS]" }
    ],
    flags: [
      { flag: "-v", desc: "Volume-u container yoluna bağlayır (ad:container_yolu).", example: "-v pgdata:/var/lib/postgresql/data" },
      { flag: "-f, --force", desc: "prune zamanı təsdiq soruşmadan silir (təhlükəli!).", example: "docker volume prune -f" },
      { flag: "-a, --all", desc: "prune zamanı istifadəsiz named volume-ları da silir.", example: "docker volume prune -a" }
    ],
    examples: [
      { title: "1. Volume yaradıb PostgreSQL-ə qoşmaq", description: "Database məlumatları pgdata volume-unda saxlanır.", command: "docker volume create pgdata\ndocker run -d --name db -e POSTGRES_PASSWORD=secret -v pgdata:/var/lib/postgresql/data postgres:16-alpine", output: "pgdata\n(container ID)", note: "db container-ini silib yenisini qoşsan data itməyəcək." },
      { title: "2. Volume siyahısı və disk yeri", description: "Mountpoint yolunu inspect ilə görmək.", command: "docker volume ls\ndocker volume inspect pgdata", output: "DRIVER    VOLUME NAME\nlocal     pgdata", note: "Linux-da adətən /var/lib/docker/volumes/pgdata/_data altında yerləşir." },
      { title: "3. İstifadəsiz volume-ları təmizləmək (diqqət!)", description: "Silinən data geri qayıtmır.", command: "docker volume prune", output: "WARNING! This will remove anonymous local volumes not used by at least one container.\nAre you sure you want to continue? [y/N]", note: "Müasir Docker defolt olaraq yalnız anonim volume-ları silir; named volume üçün -a tələb olunur." }
    ],
    mistakes: [
      { problem: "Database container-ini volume olmadan işlətmək", solution: "Container yenilənəndə və ya silinəndə bütün cədvəllər itəcək. Həmişə named volume qoş." },
      { problem: "docker volume prune -a əmrini ehtiyatsız icra etmək", solution: "Dayanmış (silinmiş) layihələrin named volume-larını da geri qaytarılmadan silə bilər." }
    ],
    task: {
      title: "Praktik tapşırıq: Database datasını saxla",
      prompt: "mysql-data adlı named volume yaradıb mysql:8 image-inin /var/lib/mysql qovluğuna qoşan komandaları yaz.",
      hint: "docker volume create mysql-data və run -v mysql-data:/var/lib/mysql.",
      answer: "docker volume create mysql-data\ndocker run -d --name db -e MYSQL_ROOT_PASSWORD=secret -v mysql-data:/var/lib/mysql mysql:8"
    },
    summary: ["Volume container-dən müstəqil qalıcı datadır.", "Database üçün həmişə named volume seç.", "volume prune -a işlətməzdən əvvəl hansı datanın itəcəyini yoxla."]
  },
  {
    id: 24,
    slug: "ders-24",
    sectionId: "data",
    sectionTitle: "Data",
    title: "Bind mount və tmpfs",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker run --mount", "docker run -v", "--tmpfs"],
    verifiedWith: "docs.docker.com (Bind mounts & tmpfs)",
    goals: [
      "Volume, bind mount və tmpfs arasındakı fərqi dəqiq seçə biləcəksən.",
      "Lokal kod qovluğunu canlı inkişaf (hot reload) üçün bind mount edə biləcəksən.",
      "--mount sintaksisinin -v-dən niyə daha aydın olduğunu anlayacaqsan."
    ],
    explanation: [
      "Docker-də üç saxlama növü var: Volume (Docker idarə edir, database üçün ideal), Bind mount (host-un konkret qovluğunu qoşur, lokal coding üçün ideal) və tmpfs (yalnız RAM-da yaşayır, diskə yazılmır, müvəqqəti secret/keş üçün).",
      "--mount sintaksisi daha açıq və oxunaqlıdır; məsələn host qovluğu yoxdursa xəta verir (-v isə səssizcə boş qovluq yarada bilir)."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Üç saxlama yeri",
      body: "Volume — bank seyfi (təhlükəsiz, Docker idarə edir). Bind mount — stolun üstündəki qovluq (sən dəyişirsən, container dərhal görür). tmpfs — qaralama lövhəsi (iş bitəndə silinir, RAM-da qalır)."
    },
    visualSteps: [
      { label: "Volume", detail: "Docker disk sahəsi (/var/lib/docker/volumes)", state: "image" },
      { label: "Bind mount", detail: "Host qovluğu ↔ container (məs. $(pwd):/app)", state: "created" },
      { label: "tmpfs", detail: "Yalnız RAM yaddaşı (diskə yazılmır)", state: "running" }
    ],
    visualCaption: "Mətn izahı: İstehsalat database-i üçün volume, lokal kod redaktəsi üçün bind mount, həssas müvəqqəti fayllar üçün tmpfs seçilir.",
    syntax: [
      { label: "mount (bind)", code: "docker run --mount type=bind,source=$(pwd),target=/app IMAGE" },
      { label: "-v (bind)", code: "docker run -v $(pwd):/app IMAGE" },
      { label: "tmpfs", code: "docker run --tmpfs /tmp:rw,size=64m IMAGE" }
    ],
    flags: [
      { flag: "--mount", desc: "Açıq key=value mount sintaksisi (type=bind|volume|tmpfs).", example: "--mount type=bind,src=$(pwd),dst=/app,readonly" },
      { flag: "-v, --volume", desc: "Qısa mount sintaksisi (mənbə:hədəf[:ro]).", example: "-v $(pwd):/usr/share/nginx/html:ro" },
      { flag: "--tmpfs", desc: "RAM üzərində müvəqqəti fayl sistemi yaradır.", example: "--tmpfs /run/cache:size=32m" }
    ],
    examples: [
      { title: "1. Lokal HTML qovluğunu Nginx-ə bind mount etmək", description: "Faylı dəyişən kimi brauzerdə yenilənir (:ro ilə yalnız oxuma).", command: "docker run -d --name dev-web -p 8080:80 -v $(pwd)/site:/usr/share/nginx/html:ro nginx:alpine", output: "(container ID)", note: "PowerShell-də $(pwd) yerinə ${PWD} yazılır." },
      { title: "2. --mount ilə daha aydın yazılış", description: "Səhv yolu dərhal bildirir.", command: "docker run -d --name dev-web-2 -p 8081:80 --mount type=bind,src=$(pwd)/site,dst=/usr/share/nginx/html,readonly nginx:alpine", output: "(container ID)", note: "Qovluq mövcud deyilsə xəta verir." },
      { title: "3. RAM üzərində tmpfs istifadə etmək", description: "Container dayananda RAM-dakı məlumat tam itir.", command: "docker run --rm --tmpfs /cache:size=64m alpine sh -c 'df -h /cache'", output: "tmpfs   64.0M   0   64.0M   0% /cache", note: "Diskə heç nə yazılmır." }
    ],
    mistakes: [
      { problem: "Bind mount zamanı nisbi yol (./site) işlətmək", solution: "-v və --mount zamanı tam (mütləq) yol lazımdır: $(pwd)/site." },
      { problem: "Container içindəki faylları yalnız oxumaq lazım olanda yazma icazəsi vermək", solution: "Sonuna :ro (və ya ,readonly) əlavə et." }
    ],
    task: {
      title: "Praktik tapşırıq: Kodu bind mount et",
      prompt: "Cari qovluqdakı ./src fayllarını node:20-alpine container-inin /app qovluğuna yalnız oxuma rejimində (--mount ilə) qoş.",
      hint: "type=bind,src=$(pwd)/src,dst=/app,readonly.",
      answer: "docker run -it --rm --mount type=bind,src=$(pwd)/src,dst=/app,readonly node:20-alpine sh"
    },
    summary: ["Volume = qalıcı Docker datası.", "Bind mount = host qovluğu ilə canlı sinxronizasiya.", "tmpfs = yalnız RAM-da müvəqqəti sahə."]
  }
);
