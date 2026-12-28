/* Bölmə: Container — Nümunə dərs (Mərhələ 4: Dərs 10 tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "container",
  title: "Container",
  order: 3,
  description: "Container-lərin yaradılması, işə salınması, dayandırılması və idarə edilməsi."
});

window.DockerGuide.lessons.push({
  id: 10,
  slug: "ders-10",
  sectionId: "container",
  sectionTitle: "Container",
  title: "Yaratmaq və işə salmaq",
  readTime: "8 dəq",
  difficulty: "Başlanğıc",
  commands: ["docker run", "docker create", "docker start"],
  verifiedWith: "docs.docker.com (CLI Reference)",
  visualType: "run-lifecycle",
  goals: [
    "docker run, docker create və docker start komandalarının fərqini izah edə biləcəksən.",
    "-d, -p, --name, -it və --rm flag-larını düzgün seçib istifadə edə biləcəksən.",
    "Nginx veb serverini arxa planda 8080 portunda işə salıb yoxlaya biləcəksən."
  ],
  explanation: [
    "Docker-də image hazır qəlibdir, container isə o qəlibdən yaradılmış canlı işləyən nüsxədir. Bir image-dən eyni anda onlarla müstəqil container yaratmaq olar.",
    "docker run komandası əslində iki addımı birləşdirir: əvvəlcə docker create ilə container-i hazırlayır (created vəziyyəti), sonra isə docker start ilə onu dərhal işə salır (running vəziyyəti).",
    "Əgər container-in port, ad və ya mühit dəyişənlərini əvvəlcədən qurub daha sonra işə salmaq istəyirsənsə, docker create + docker start kombinasiyası uyğundur. Gündəlik işdə isə demək olar həmişə birbaşa docker run işlədilir."
  ],
  analogy: {
    title: "Həyatdan bənzətmə: Ev layihəsi və mənzil",
    body: "Image memarın çəkdiyi bina layihəsidir. docker create həmin layihəyə əsasən mənzili tikib açarı stolun üstünə qoyur, amma işıqları yandırmır. docker start isə içəri girib işığı yandırmaqdır. docker run hər iki işi bir toxunuşda görür."
  },
  visualSteps: [
    { label: "Image qəlibi hazırdır", detail: "nginx:alpine (yalnız oxunur layer-lər)", state: "image" },
    { label: "docker create", detail: "Yazılan (writable) qat əlavə olunur → status: created", state: "created" },
    { label: "docker start", detail: "Əsas proses başlayır, 80 portu dinlənir → status: running", state: "running" },
    { label: "docker run = create + start", detail: "İki mərhələ tək komanda ilə icra olunur", state: "running" }
  ],
  visualCaption: "Mətn izahı: Image qəlib olaraq yerində qalır. Container yaradıldıqda (created) ona nazik yazıla bilən qat əlavə olunur; işə düşdükdə (running) proses aktiv olur və -p 8080:80 ilə host portundan trafik qəbul edir.",
  syntax: [
    { label: "run", code: "docker run [OPTIONS] IMAGE [COMMAND] [ARG...]" },
    { label: "create", code: "docker create [OPTIONS] IMAGE [COMMAND] [ARG...]" },
    { label: "start", code: "docker start [OPTIONS] CONTAINER [CONTAINER...]" }
  ],
  flags: [
    { flag: "-d, --detach", desc: "Container-i arxa planda işə salır və container ID qaytarır.", example: "docker run -d nginx:alpine" },
    { flag: "-p, --publish", desc: "Host portunu container portuna yönləndirir (host:container).", example: "-p 8080:80" },
    { flag: "--name", desc: "Təsadüfi ad əvəzinə oxunaqlı ad təyin edir.", example: "--name web" },
    { flag: "-i, --interactive", desc: "STDIN axınını açıq saxlayır (daxilə yazmaq üçün).", example: "docker run -it alpine sh" },
    { flag: "-t, --tty", desc: "Virtual terminal (pseudo-TTY) ayırır; adətən -i ilə birlikdə yazılır.", example: "-it" },
    { flag: "--rm", desc: "Container dayandıqda özü avtomatik silinir (sınaq işləri üçün).", example: "docker run --rm alpine echo salam" },
    { flag: "-a, --attach", desc: "docker start zamanı STDOUT/STDERR çıxışını terminala qoşur.", example: "docker start -a web" }
  ],
  examples: [
    {
      title: "1. Nginx veb serverini arxa planda işə salmaq",
      description: "Host-un 8080 portunu container-in 80 portuna bağlayır və web adı verir.",
      command: "docker run -d --name web -p 8080:80 nginx:alpine",
      output: "7c9e2a4b1f0d8a3c5e6b9d2f1a4c7e8b0d3f5a2c9e1b4d7f8a0c3e5b2d9f1a4c",
      note: "Çıxışdakı uzun sətir container ID-dir (nümunə ID). Brauzerdə http://localhost:8080 ünvanında Nginx səhifəsi görünür."
    },
    {
      title: "2. Müvəqqəti interaktiv shell açmaq (--rm ilə)",
      description: "İçəridən çıxanda (exit) container diskdə yer tutmasın deyə avtomatik silinir.",
      command: "docker run -it --rm alpine sh",
      output: "/ # ls\nbin  dev  etc  home  lib  media  mnt  opt  proc  root  run  sbin  srv  sys  tmp  usr  var\n/ # exit",
      note: "Test və tez yoxlamalar üçün --rm flag-ı disk təmizliyini qoruyur."
    },
    {
      title: "3. Əvvəl create, sonra start etmək",
      description: "Hazırlıq və işə salma addımlarını ayrı-ayrı idarə etmək.",
      command: "docker create --name test-web -p 8081:80 nginx:alpine\ndocker start test-web",
      output: "4b1d9c2e8a7f...\ntest-web",
      note: "create sonrası container hələ işləmir (docker ps siyahısında görünmür, docker ps -a ilə görünür)."
    }
  ],
  mistakes: [
    {
      problem: "Port artıq məşğuldur (Bind for 0.0.0.0:8080 failed: port is already allocated)",
      solution: "Host-da 8080 portunu başqa container və ya proqram istifadə edir. Ya köhnə container-i dayandır, ya da host portunu dəyiş (məsələn, -p 8085:80)."
    },
    {
      problem: "Container adı artıq mövcuddur (Conflict. The container name \"/web\" is already in use)",
      solution: "Başqa --name seç və ya əvvəlki container-i yoxlayıb (docker ps -a) sil."
    },
    {
      problem: "-d və -it flag-larını eyni məqsədlə qarışdırmaq",
      solution: "Veb server kimi daimi servislərdə -d, əl ilə shell-ə girmək üçün isə -it istifadə et."
    },
    {
      problem: "docker run -p 80:8080 (tərsinə yazmaq)",
      solution: "Solda həmişə HOST portu, sağda isə CONTAINER portu olmalıdır: -p host:container."
    }
  ],
  task: {
    title: "Praktik tapşırıq: Nginx-i 8080 portunda aç",
    prompt: "nginx:alpine image-ini arxa planda işə sal, adını 'my-nginx' qoy və host kompüterin 8080 portunu container-in 80 portuna bağla. Sonra container-in işlədiyini hansı komanda ilə yoxlayarsan?",
    hint: "docker run komandasında -d, --name və -p flag-larını birləşdir. Siyahı üçün docker ps istifadə olunur.",
    answer: "docker run -d --name my-nginx -p 8080:80 nginx:alpine\ndocker ps"
  },
  summary: [
    "docker run = docker create + docker start.",
    "-d arxa planda işə salır; -it isə interaktiv terminal sessiyası açır.",
    "-p host:container qaydası ilə portu xaricə açır.",
    "--name oxunaqlı ad verir, --rm isə dayanandan sonra container-i avtomatik silir."
  ]
});

window.DockerGuide.lessons.push(
  {
    id: 11,
    slug: "ders-11",
    sectionId: "container",
    sectionTitle: "Container",
    title: "Dayandırmaq",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker stop", "docker restart", "docker kill"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker stop ilə docker kill arasındakı siqnal fərqini izah edə biləcəksən.",
      "-t (timeout) flag-ı ilə gözləmə müddətini idarə edəcəksən.",
      "docker restart ilə container-i təmiz yenidən başlada biləcəksən."
    ],
    explanation: [
      "docker stop əvvəlcə əsas prosesə SIGTERM siqnalı göndərir — yəni \"işlərini səliqəli bağla\" deyir. Gözləmə müddəti (defolt 10 saniyə) bitəndə hələ dayanmayıbsa SIGKILL göndərir.",
      "docker kill isə gözləmədən dərhal SIGKILL göndərir (defolt olaraq). Prosesin açıq faylları və ya yarımçıq tranzaksiyaları təmiz bağlanmaya bilər.",
      "docker restart əvvəlcə stop, sonra isə start edir — konfiqurasiya və ya donmuş prosesi yeniləmək üçün istifadə olunur."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Kompüteri söndürmək",
      body: "stop — menyudan \"Söndür\" seçməkdir (açıq sənədləri yadda saxlamağa vaxt verir). kill — elektrik ştepselini birbaşa çıxarmaqdır."
    },
    visualSteps: [
      { label: "docker stop web", detail: "Əsas prosesə SIGTERM göndərilir", state: "image" },
      { label: "Gözləmə (defolt 10 san)", detail: "Açıq bağlantılar və fayllar bağlanır", state: "created" },
      { label: "Cavab yoxdursa: SIGKILL", detail: "Proses məcburi dayandırılır → exited", state: "running" },
      { label: "docker kill web", detail: "Gözləməsiz birbaşa SIGKILL", state: "running" }
    ],
    visualCaption: "Mətn izahı: Həmişə əvvəl docker stop istifadə et; yalnız cavab verməyən donmuş container üçün docker kill işlədilir.",
    syntax: [
      { label: "stop", code: "docker stop [OPTIONS] CONTAINER [CONTAINER...]" },
      { label: "restart", code: "docker restart [OPTIONS] CONTAINER [CONTAINER...]" },
      { label: "kill", code: "docker kill [OPTIONS] CONTAINER [CONTAINER...]" }
    ],
    flags: [
      { flag: "-t, --timeout", desc: "stop/restart zamanı SIGKILL-dən əvvəl gözlənilən saniyə (defolt: 10, -1: sonsuz).", example: "docker stop -t 30 db" },
      { flag: "-s, --signal", desc: "Göndəriləcək siqnalı seçir (məs. SIGINT, SIGHUP).", example: "docker kill -s SIGHUP web" }
    ],
    examples: [
      { title: "1. Container-i nəzakətli dayandırmaq", description: "10 saniyəlik defolt gözləmə ilə SIGTERM göndərir.", command: "docker stop web", output: "web", note: "Verilənlər bazaları üçün -t 30 və ya -t 60 daha təhlükəsizdir." },
      { title: "2. Donmuş container-i dərhal kəsmək", description: "Gözləmədən SIGKILL göndərir.", command: "docker kill stuck-app", output: "stuck-app", note: "Açıq yazı əməliyyatları pozula bilər." },
      { title: "3. Konfiqurasiya yeniləmək üçün restart", description: "Servisi yenidən işə salır.", command: "docker restart -t 5 web", output: "web", note: "Stop + start ardıcıllığını icra edir." }
    ],
    mistakes: [
      { problem: "Verilənlər bazasına həmişə docker kill vurmaq", solution: "Məlumat bütövlüyü üçün həmişə docker stop -t 30 db işlət." },
      { problem: "SIGKILL-i proqramın özünün tuta biləcəyini düşünmək", solution: "Linux-da SIGKILL tutulmur və bloklanmır; yalnız SIGTERM təmiz bağlanmaya imkan verir." }
    ],
    task: {
      title: "Praktik tapşırıq: stop və kill fərqini yoxla",
      prompt: "Container-i 20 saniyə gözləmə ilə nəzakətli dayandıran və donmuş container-ə SIGHUP göndərən iki komanda yaz.",
      hint: "stop üçün -t, kill üçün -s flag-ından istifadə et.",
      answer: "docker stop -t 20 web\ndocker kill -s SIGHUP web"
    },
    summary: ["stop əvvəl SIGTERM, timeout bitəndə SIGKILL göndərir.", "kill dərhal SIGKILL göndərir.", "restart = stop + start."]
  },
  {
    id: 12,
    slug: "ders-12",
    sectionId: "container",
    sectionTitle: "Container",
    title: "Fasilə və gözləmə",
    readTime: "5 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker pause", "docker unpause", "docker wait"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "pause/unpause ilə prosesi öldürmədən dondurub açmağı bacaracaqsan.",
      "pause ilə stop arasındakı fərqi izah edəcəksən.",
      "docker wait ilə skriptlərdə container-in bitməsini gözləyəcəksən."
    ],
    explanation: [
      "docker pause Linux cgroups freezer mexanizmi ilə container-dəki bütün prosesləri müvəqqəti dondurur. Onlar RAM-da qalır, amma CPU istifadə etmir.",
      "docker unpause həmin prosesləri dərhal qaldığı yerdən davam etdirir.",
      "docker wait terminalı container dayanana qədər bloklayır və sonra onun exit code-unu (0 uğur, fərqli rəqəm xəta) çap edir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Videonu fasiləyə qoymaq",
      body: "pause videonu pultda dayandırmaqdır — kadr yaddaşda qalır, Play (unpause) basanda eyni saniyədən davam edir. stop isə pleyeri bağlamaqdır."
    },
    visualSteps: [
      { label: "running", detail: "Proseslər CPU-dan aktiv istifadə edir", state: "image" },
      { label: "docker pause", detail: "Proseslər RAM-da donur (CPU = 0%)", state: "created" },
      { label: "docker unpause", detail: "Eyni vəziyyətdən dərhal davam edir", state: "running" },
      { label: "docker wait", detail: "Bitməsini gözləyir və exit code qaytarır", state: "running" }
    ],
    visualCaption: "Mətn izahı: pause zamanı yaddaş boşalmır; unpause etdikdə proses yenidən başlamır, sadəcə davam edir.",
    syntax: [
      { label: "pause", code: "docker pause CONTAINER [CONTAINER...]" },
      { label: "unpause", code: "docker unpause CONTAINER [CONTAINER...]" },
      { label: "wait", code: "docker wait CONTAINER [CONTAINER...]" }
    ],
    flags: [
      { flag: "(flag yoxdur)", desc: "pause, unpause və wait əlavə flag qəbul etmir; yalnız container adı/ID verilir.", example: "docker pause web" }
    ],
    examples: [
      { title: "1. Container-i dondurmaq", description: "Bütün prosesləri cgroups freezer ilə saxlayır.", command: "docker pause web", output: "web", note: "docker ps STATUS sütununda (Paused) görünəcək." },
      { title: "2. Fasilədən çıxarmaq", description: "Prosesləri qaldığı yerdən davam etdirir.", command: "docker unpause web", output: "web", note: "Daxili RAM vəziyyəti itmir." },
      { title: "3. Bitməsini gözləyib çıxış kodunu almaq", description: "Avtomatlaşdırma skriptlərində faydalıdır.", command: "docker wait my-job", output: "0", note: "0 uğurlu bitiş deməkdir." }
    ],
    mistakes: [
      { problem: "Paused container-i silməyə çalışmaq", solution: "Əvvəl docker unpause, sonra docker stop və docker rm et." },
      { problem: "RAM boşaltmaq üçün pause istifadə etmək", solution: "pause yaddaşı boşaltmır, yalnız CPU-nu dondurur." }
    ],
    task: {
      title: "Praktik tapşırıq: Container-i dondurub aç",
      prompt: "web adlı container-i əvvəl dondur, STATUS-unu yoxla, sonra aç.",
      hint: "pause → ps → unpause ardıcıllığı.",
      answer: "docker pause web\ndocker ps\ndocker unpause web"
    },
    summary: ["pause prosesləri öldürmədən CPU-nu dondurur.", "unpause eyni nöqtədən davam etdirir.", "wait container bitənə qədər gözləyib exit code qaytarır."]
  },
  {
    id: 13,
    slug: "ders-13",
    sectionId: "container",
    sectionTitle: "Container",
    title: "İdarəetmə",
    readTime: "7 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker container ls", "docker rename", "docker update", "docker rm", "docker container prune"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "Bütün container-ləri (stopped daxil) siyahılaya və süzə biləcəksən.",
      "İşləyən container-in adını (rename) və resurs/restart ayarlarını (update) dəyişəcəksən.",
      "docker rm və container prune ilə təhlükəsiz təmizləmə aparacaqsan."
    ],
    explanation: [
      "docker container ls (alias: docker ps) yalnız işləyən container-ləri göstərir. Stopped və created olanları görmək üçün -a flag-ı əlavə olunur.",
      "docker rename adını dəyişir; docker update isə container-i yenidən yaratmadan yaddaş, CPU və ya --restart siyasətini yeniləyir.",
      "docker rm dayandırılmış container-i silir. docker container prune bütün stopped container-ləri bir dəfəyə təmizləyir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Ofis otaqlarını idarə etmək",
      body: "ps -a bütün otaqların siyahısıdır (açıq və bağlı). rename qapıdakı lövhəni dəyişmək, update kondisioner limitini tənzimləmək, prune isə boşalıb qalan köhnə otaqları yığışdırmaqdır."
    },
    visualSteps: [
      { label: "created → running", detail: "docker ps yalnız running göstərir", state: "image" },
      { label: "update / rename", detail: "Yenidən yaratmadan canlı ayar dəyişikliyi", state: "created" },
      { label: "exited (stopped)", detail: "docker ps -a ilə görünür", state: "created" },
      { label: "rm / prune", detail: "Dayanmış container-lər təmizlənir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Container silindikdə onun yazılan (writable) qatı itir; image və named volume yerində qalır.",
    syntax: [
      { label: "ls", code: "docker container ls [OPTIONS]" },
      { label: "rename", code: "docker rename CONTAINER NEW_NAME" },
      { label: "update", code: "docker update [OPTIONS] CONTAINER [CONTAINER...]" },
      { label: "rm", code: "docker rm [OPTIONS] CONTAINER [CONTAINER...]" },
      { label: "prune", code: "docker container prune [OPTIONS]" }
    ],
    flags: [
      { flag: "-a, --all", desc: "ls zamanı bütün (stopped daxil) container-ləri göstərir.", example: "docker ps -a" },
      { flag: "-q, --quiet", desc: "Yalnız container ID-lərini çap edir.", example: "docker ps -aq" },
      { flag: "--restart", desc: "update/run zamanı restart siyasəti (no, on-failure, always, unless-stopped).", example: "docker update --restart unless-stopped web" },
      { flag: "-f, --force", desc: "rm zamanı işləyən container-i də məcburi silir (SIGKILL).", example: "docker rm -f web" },
      { flag: "-v, --volumes", desc: "rm zamanı container-ə bağlı anonim volume-ları da silir.", example: "docker rm -v web" }
    ],
    examples: [
      { title: "1. Bütün container-lərə baxmaq", description: "Stopped və created olanlar daxil.", command: "docker ps -a", output: "CONTAINER ID   IMAGE          STATUS                     NAMES\n9f1a2b3c4d5e   nginx:alpine   Exited (0) 2 minutes ago   web", note: "STATUS sütunu exit kodunu göstərir." },
      { title: "2. Restart siyasətini canlı dəyişmək", description: "Server yenidən başlayanda avtomatik qalxması üçün.", command: "docker update --restart unless-stopped web", output: "web", note: "Container-i silib yenidən yaratmağa ehtiyac yoxdur." },
      { title: "3. Bütün stopped container-ləri silmək", description: "İstifadə olunmayan container qalıqlarını təmizləyir.", command: "docker container prune", output: "WARNING! This will remove all stopped containers.\nAre you sure you want to continue? [y/N]", note: "İşləyən container-lərə toxunmur." }
    ],
    mistakes: [
      { problem: "docker rm -f ilə daxilindəki vacib faylları itirmək", solution: "Əvvəl docker stop, vacib fayl varsa volume və ya docker cp istifadə et." },
      { problem: "unless-stopped ilə always fərqini bilməmək", solution: "unless-stopped əl ilə stop etdiyin container-i reboot-dan sonra özbaşına açmır." }
    ],
    task: {
      title: "Praktik tapşırıq: Restart policy dəyiş",
      prompt: "web adlı mövcud container-ə unless-stopped restart siyasətini tətbiq edən və adını prod-web edən iki komanda yaz.",
      hint: "update --restart və rename istifadə et.",
      answer: "docker update --restart unless-stopped web\ndocker rename web prod-web"
    },
    summary: ["ps -a bütün container-ləri göstərir.", "update canlı limit/restart dəyişir.", "rm və prune yalnız dayanmış container-ləri təhlükəsiz silir."]
  },
  {
    id: 14,
    slug: "ders-14",
    sectionId: "container",
    sectionTitle: "Container",
    title: "Fayl və dəyişiklik",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker cp", "docker diff", "docker commit"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker cp ilə host və container arasında fayl köçürə biləcəksən.",
      "docker diff ilə container-də dəyişən/əlavə olunan/silinən faylları görəcəksən.",
      "docker commit-in nə vaxt işlədildiyini və niyə Dockerfile-dan zəif olduğunu biləcəksən."
    ],
    explanation: [
      "docker cp host-dan container-ə və ya container-dən host-a fayl/qovluq kopyalayır (hətta container dayanmış olsa belə).",
      "docker diff əsas image ilə müqayisədə container-in yazılan qatında hansı faylların dəyişdiyini A (Added), C (Changed), D (Deleted) kimi göstərir.",
      "docker commit canlı container-dən yeni image yaradır. Lakin təkrar istehsal (reproducibility) üçün real layihələrdə Dockerfile istifadə olunmalıdır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Qaralama dəftər və rəsmi resept",
      body: "diff dəftərdə hansı sətirlərin dəyişdiyini göstərir. commit isə qaralamanın şəklini çəkməkdir — işləyir, amma sonra necə hazırlandığını başqası izləyə bilmir. Dockerfile rəsmi reseptdir."
    },
    visualSteps: [
      { label: "docker cp", detail: "host ↔ container fayl ötürülməsi", state: "image" },
      { label: "docker diff", detail: "A (əlavə), C (dəyişdi), D (silindi)", state: "created" },
      { label: "docker commit", detail: "Dəyişikliklər yeni image kimi yadda saxlanır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Tez diaqnostika üçün cp və diff əladır; daimi image qurmaq üçün commit yerinə Dockerfile yaz.",
    syntax: [
      { label: "cp", code: "docker cp SRC_PATH DEST_PATH" },
      { label: "diff", code: "docker diff CONTAINER" },
      { label: "commit", code: "docker commit [OPTIONS] CONTAINER [REPOSITORY[:TAG]]" }
    ],
    flags: [
      { flag: "-m, --message", desc: "commit üçün izah mesajı əlavə edir.", example: "docker commit -m 'konfiq yeniləndi' web my-web:1" },
      { flag: "-a, --author", desc: "commit müəllifini qeyd edir.", example: "docker commit -a 'Nadir' web my-web:1" },
      { flag: "-c, --change", desc: "Dockerfile instruksiyası əlavə edir.", example: "docker commit -c 'ENV MODE=prod' web my-web:1" }
    ],
    examples: [
      { title: "1. Host-dan container-ə fayl kopyalamaq", description: "HTML faylını Nginx qovluğuna köçürür.", command: "docker cp ./index.html web:/usr/share/nginx/html/index.html", output: "Successfully copied 2.05kB to web:/usr/share/nginx/html/index.html", note: "İstiqaməti tərsinə yazsan container-dən host-a kopyalayır." },
      { title: "2. Dəyişmiş faylları yoxlamaq", description: "A=Added, C=Changed, D=Deleted.", command: "docker diff web", output: "C /usr/share/nginx/html\nC /usr/share/nginx/html/index.html", note: "Təhlükəsizlik auditi üçün də faydalıdır." },
      { title: "3. Müvəqqəti snapshot yaratmaq", description: "Təcili sınaq üçün container-i image-ə çevirir.", command: "docker commit -m 'custom html' web my-nginx:snap", output: "sha256:...", note: "Real layihələrdə həmin dəyişikliyi Dockerfile-a köçür." }
    ],
    mistakes: [
      { problem: "Bütün production image-lərini docker commit ilə qurmaq", solution: "Tarixçə və təkrarlanabilirlik itir. Həmişə Git-də saxlanan Dockerfile yaz." },
      { problem: "docker cp zamanı container:yol iki nöqtəni unutmaq", solution: "Container tərəfində həmişə CONTAINER_ADI:/yol formatı olmalıdır." }
    ],
    task: {
      title: "Praktik tapşırıq: Fayl kopyala və dəyişikliyə bax",
      prompt: "Lokal ./app.conf faylını web container-inin /etc/app.conf yoluna kopyala və sonra dəyişikliklərə bax.",
      hint: "docker cp və docker diff ardıcıllığını istifadə et.",
      answer: "docker cp ./app.conf web:/etc/app.conf\ndocker diff web"
    },
    summary: ["cp host ↔ container fayl daşıyır.", "diff dəyişiklikləri A/C/D kimi göstərir.", "commit yalnız sınaq üçündür; istehsalda Dockerfile seç."]
  }
);
