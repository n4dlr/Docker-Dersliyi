/* Bölmə 2: Image — Dərs 5–9 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "image",
  title: "Image",
  order: 2,
  description: "Image axtarışı, yükləmə, layer analizi, tag/push, daşıma və təmizləmə."
});

window.DockerGuide.lessons.push(
  {
    id: 5,
    slug: "ders-5",
    sectionId: "image",
    sectionTitle: "Image",
    title: "Axtarış və yükləmə",
    readTime: "7 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker search", "docker pull"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker search ilə Docker Hub-da rəsmi və etibarlı image tapa biləcəksən.",
      "docker pull ilə konkret tag və ya versiya yükləyə biləcəksən.",
      "Layer-lərin niyə paylaşıldığını və paralel yükləndiyini anlayacaqsan."
    ],
    explanation: [
      "Docker image bir neçə dəyişməz qatdan (layer) ibarətdir. Bir neçə image eyni əsas qatı paylaşırsa, Docker həmin qatı yalnız bir dəfə yükləyir və diskə qənaət edir.",
      "docker search Docker Hub-da image axtarır. Rəsmi (is-official=true) image-lərə üstünlük vermək təhlükəsizlik baxımından vacibdir.",
      "Tag göstərmədikdə Docker avtomatik :latest istifadə edir. Amma real layihələrdə dəyişməz versiya tag-ı (məsələn, alpine:3.20) yazmaq daha etibarlıdır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Qat-qat tort",
      body: "Tortun biskvit qatı, krem qatı və bəzək qatı ayrıdır. İki fərqli tort eyni biskvitdən istifadə edirsə, aşpaz həmin biskviti ikinci dəfə bişirmir."
    },
    visualSteps: [
      { label: "Registry-yə sorğu", detail: "docker pull nginx:alpine manifesti alır", state: "image" },
      { label: "Layer 1 yüklənir", detail: "Əsas fayl sistemi (məs. alpine base)", state: "created" },
      { label: "Layer 2–3 yüklənir", detail: "Kitabxanalar və nginx binarı", state: "created" },
      { label: "Digest təsdiqlənir", detail: "Bütün layer-lər yerli cache-də birləşdirilir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Image tək böyük fayl deyil, bir-birinin üzərində dayanan layer-lər yığınıdır. Artıq mövcud olan layer təkrar endirilmir.",
    syntax: [
      { label: "search", code: "docker search [OPTIONS] TERM" },
      { label: "pull", code: "docker pull [OPTIONS] NAME[:TAG|@DIGEST]" }
    ],
    flags: [
      { flag: "-f, --filter", desc: "search nəticələrini süzür (məs. is-official=true, stars=10).", example: "docker search -f is-official=true nginx" },
      { flag: "--limit", desc: "Qaytarılan nəticələrin maksimum sayını təyin edir.", example: "docker search --limit 5 python" },
      { flag: "--platform", desc: "Çoxplatformalı image-dən konkret arxitekturanı yükləyir.", example: "docker pull --platform linux/amd64 alpine" },
      { flag: "-q, --quiet", desc: "Yükləmə zolağını gizlədib yalnız nəticəni çap edir.", example: "docker pull -q alpine" }
    ],
    examples: [
      {
        title: "1. Rəsmi nginx image-lərini axtarmaq",
        description: "Yalnız rəsmi image-ləri filtrə salır.",
        command: "docker search --filter is-official=true --limit 5 nginx",
        output: "NAME    DESCRIPTION                                     STARS   OFFICIAL\nnginx   Official build of Nginx.                        20000+  [OK]",
        note: "OFFICIAL sütununda [OK] olması image-in rəsmi olduğunu bildirir."
      },
      {
        title: "2. Yüngül alpine image-ini yükləmək",
        description: "Tag yazılmadıqda latest tag-ı yüklənir.",
        command: "docker pull alpine",
        output: "Using default tag: latest\nlatest: Pulling from library/alpine\nDigest: sha256:...\nStatus: Downloaded newer image for alpine:latest",
        note: "Alpine kiçik ölçülü olduğu üçün sınaq və öyrənmə üçün idealdır."
      },
      {
        title: "3. Konkret versiya ilə yükləmək",
        description: "Production mühitində proqnozlaşdırılan davranış üçün versiya yazılır.",
        command: "docker pull --quiet nginx:alpine",
        output: "docker.io/library/nginx:alpine",
        note: "-q flag-ı CI/CD loglarını təmiz saxlayır."
      }
    ],
    mistakes: [
      {
        problem: "Həmişə :latest tag-ına güvənmək",
        solution: "latest zamanla dəyişir və yeniləmədən sonra gözlənilməz xəta yarada bilər. Konkret versiya tag-ı istifadə et."
      },
      {
        problem: "Tanınmayan müəllifdən image yükləmək",
        solution: "Mümkün olduqca rəsmi (is-official=true) və ya təsdiqlənmiş publisher image-lərini seç."
      }
    ],
    task: {
      title: "Praktik tapşırıq: alpine image-i yüklə",
      prompt: "Docker Hub-da rəsmi alpine image-ini axtar, sonra isə onu yerli sisteminə yüklə.",
      hint: "Əvvəl docker search -f is-official=true alpine, sonra docker pull alpine.",
      answer: "docker search -f is-official=true alpine\ndocker pull alpine"
    },
    summary: [
      "docker search image axtarır, is-official=true filtri təhlükəsizliyi artırır.",
      "docker pull image-i layer-lər şəklində yükləyir və cache edir.",
      "Real işdə :latest əvəzinə konkret versiya tag-ı seç."
    ]
  },
  {
    id: 6,
    slug: "ders-6",
    sectionId: "image",
    sectionTitle: "Image",
    title: "Siyahı və detal",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker image ls", "docker image inspect", "docker image history"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "Yerli diskdəki bütün image-ləri siyahılaya və süzə biləcəksən.",
      "docker image inspect ilə image-in metadata (OS, env, entrypoint) detallarına baxacaqsan.",
      "docker image history ilə ən böyük layer-i tapmağı bacaracaqsan."
    ],
    explanation: [
      "Yüklədiyin image-lər yerli diskdə saxlanır. docker image ls (qısa alias: docker images) onların adını, tag-ını, ID-sini və ölçüsünü göstərir.",
      "Bir image-in içində hansı port, mühit dəyişəni və ya başlanğıc komandasının olduğunu bilmək üçün docker image inspect işlədilir.",
      "Image niyə böyükdür sualına cavab vermək üçün isə docker image history hər layer-in yaratdığı əmri və ölçüsünü sətrlə göstərir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Telefonun yaddaş siyahısı",
      body: "image ls bütün tətbiqlərin siyahısıdır. image inspect bir tətbiqin icazələri və versiyasıdır. image history isə həmin tətbiqin içində hansı fayl qatının neçə MB tutduğunu göstərir."
    },
    visualSteps: [
      { label: "docker image ls", detail: "REPOSITORY | TAG | IMAGE ID | SIZE", state: "image" },
      { label: "docker image history", detail: "Hər layer-in ölçüsü və əmri", state: "created" },
      { label: "docker image inspect", detail: "Tam JSON konfiqurasiya məlumatı", state: "running" }
    ],
    visualCaption: "Mətn izahı: Image-in ümumi ölçüsünü ls göstərir; hansı layer-in yer tutduğunu history, texniki konfiqurasiyanı isə inspect açır.",
    syntax: [
      { label: "ls", code: "docker image ls [OPTIONS] [REPOSITORY[:TAG]]" },
      { label: "inspect", code: "docker image inspect [OPTIONS] IMAGE [IMAGE...]" },
      { label: "history", code: "docker image history [OPTIONS] IMAGE" }
    ],
    flags: [
      { flag: "-q, --quiet", desc: "Yalnız image ID-lərini göstərir.", example: "docker image ls -q" },
      { flag: "-f, --filter", desc: "Dangling (adsız) image-ləri süzür.", example: "docker image ls -f dangling=true" },
      { flag: "--no-trunc", desc: "Uzun əmrləri və ID-ləri kəsmədən tam göstərir.", example: "docker image history --no-trunc nginx:alpine" },
      { flag: "-H, --human", desc: "Ölçü və tarixi oxunaqlı formatda göstərir (defolt: true).", example: "docker image history -H alpine" }
    ],
    examples: [
      {
        title: "1. Yerli image-lərə baxmaq",
        description: "Bütün saxlanılan image-lərin qısa cədvəli.",
        command: "docker image ls",
        output: "REPOSITORY   TAG      IMAGE ID       CREATED       SIZE\nnginx        alpine   a1b2c3d4e5f6   2 weeks ago   47MB\nalpine       latest   f6e5d4c3b2a1   2 weeks ago   7.8MB",
        note: "Ölçülər versiyaya və arxitekturaya görə dəyişə bilər (nümunə)."
      },
      {
        title: "2. Layer tarixçəsini görmək",
        description: "Hansı addımın neçə MB artırdığını müəyyənləşdirir.",
        command: "docker image history --no-trunc nginx:alpine",
        output: "IMAGE      CREATED       CREATED BY                 SIZE\na1b2...    2 weeks ago   CMD [\"nginx\" \"-g\" ...]     0B\n<missing>  2 weeks ago   RUN apk add --no-cache...  39MB",
        note: "0B olan sətirlər adətən yalnız metadata (ENV, CMD, LABEL) dəyişir."
      },
      {
        title: "3. Image arxitekturasını yoxlamaq",
        description: "JSON çıxışından yalnız Os və Architecture sahəsini çıxarır.",
        command: "docker image inspect --format '{{.Os}}/{{.Architecture}}' alpine",
        output: "linux/amd64",
        note: "Apple Silicon (M1–M4) cihazlarda adətən linux/arm64 görünür."
      }
    ],
    mistakes: [
      {
        problem: "dangling (<none>) image-lərin nə olduğunu anlamamaq",
        solution: "Bunlar köhnə build-dən qalan tagsız layer-lərdir; docker image ls -f dangling=true ilə görüb təmizləmək olar."
      },
      {
        problem: "image history çıxışında <missing> yazılarını xəta sanmaq",
        solution: "Xəta deyil — müasir Docker/BuildKit-də aralıq layer-lərin ayrıca ID saxlamamasından yaranan normal qeyddir."
      }
    ],
    task: {
      title: "Praktik tapşırıq: Ən böyük layer-i tap",
      prompt: "nginx:alpine image-ində ən böyük layer-in hansı əmrdən yarandığını kəsilmədən tam görmək üçün hansı komandanı işlədərsən?",
      hint: "image history komandasına --no-trunc flag-ını əlavə et.",
      answer: "docker image history --no-trunc nginx:alpine"
    },
    summary: [
      "docker image ls (alias: docker images) yerli image siyahısını göstərir.",
      "docker image history layer ölçülərini və yaradan əmrləri açır.",
      "docker image inspect JSON konfiqurasiyasını təqdim edir."
    ]
  },
  {
    id: 7,
    slug: "ders-7",
    sectionId: "image",
    sectionTitle: "Image",
    title: "Tag və push",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["docker tag", "docker login", "docker push", "docker logout"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker tag ilə mövcud image-ə yeni ad/versiya (alias) verə biləcəksən.",
      "docker login və --password-stdin ilə təhlükəsiz giriş qaydalarını biləcəksən.",
      "Image-i registry-yə yükləyib (push) sonra logout etməyi bacaracaqsan."
    ],
    explanation: [
      "Image-i Docker Hub-a və ya özəl registry-yə yükləmək üçün onun adı istifadəçi/repozitoriya formatında olmalıdır: məsələn, istifadeci/saytim:1.0.",
      "docker tag image-i kopyalamır və diskdə əlavə yer tutmur — sadəcə eyni image ID-yə yeni etiket (işarəçi) bağlayır.",
      "docker push üçün əvvəlcə docker login lazımdır. İş bitdikdə, xüsusən paylaşılan serverlərdə docker logout etmək təhlükəsizlik qaydasıdır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Fayla ikinci qısa yol yaratmaq",
      body: "Eyni qutuya iki etiket yapışdırmaq kimidir: içindəki mal bir dənədir, amma həm \"son\", həm də \"v1.0\" adı ilə çağırıla bilir."
    },
    visualSteps: [
      { label: "docker tag", detail: "my-app:latest → user/my-app:1.0 (eyni ID)", state: "image" },
      { label: "docker login", detail: "Registry üçün token/parol təsdiqlənir", state: "created" },
      { label: "docker push", detail: "Yalnız registry-də olmayan layer-lər göndərilir", state: "running" },
      { label: "docker logout", detail: "Saxlanılmış giriş məlumatı silinir", state: "running" }
    ],
    visualCaption: "Mətn izahı: tag yeni nüsxə yaratmır; push yalnız fərqli layer-ləri yükləyir; logout lokal sessiyanı bağlayır.",
    syntax: [
      { label: "tag", code: "docker tag SOURCE_IMAGE[:TAG] TARGET_IMAGE[:TAG]" },
      { label: "login", code: "docker login [OPTIONS] [SERVER]" },
      { label: "push", code: "docker push [OPTIONS] NAME[:TAG]" },
      { label: "logout", code: "docker logout [SERVER]" }
    ],
    flags: [
      { flag: "-u, --username", desc: "Registry istifadəçi adını göstərir.", example: "docker login -u nadir" },
      { flag: "--password-stdin", desc: "Parol/tokeni terminal tarixçəsinə düşmədən STDIN-dən oxuyur.", example: "echo $TOKEN | docker login -u nadir --password-stdin" },
      { flag: "-a, --all-tags", desc: "Həmin repozitoriyadakı bütün tag-ları push edir.", example: "docker push -a nadir/app" }
    ],
    examples: [
      {
        title: "1. Öz tag-ını yaratmaq",
        description: "Mövcud nginx:alpine image-inə yeni versiya etiketi verir.",
        command: "docker tag nginx:alpine istifadeci/demo-web:1.0",
        output: "(uğurlu olanda heç bir çıxış vermir; docker image ls ilə yoxla)",
        note: "Hər iki sətirdə IMAGE ID eyni olacaq."
      },
      {
        title: "2. Təhlükəsiz login",
        description: "Parolu komanda sətrinə açıq yazmamaq üçün --password-stdin işlədilir.",
        command: "docker login -u istifadeci",
        output: "Password: \nLogin Succeeded",
        note: "Məlumatlar ~/.docker/config.json faylında və ya OS keychain-də saxlanır."
      },
      {
        title: "3. Image göndərib çıxış etmək",
        description: "Tag edilmiş image-i registry-yə yükləyir və sessiyanı bağlayır.",
        command: "docker push istifadeci/demo-web:1.0\ndocker logout",
        output: "1.0: digest: sha256:... size: ...\nRemoving login credentials for https://index.docker.io/v1/",
        note: "Özəl server üçün push/login/logout zamanı server domenini əlavə et."
      }
    ],
    mistakes: [
      {
        problem: "docker login -p <parol> ilə parolu shell tarixçəsinə yazmaq",
        solution: "Həmişə interaktiv docker login və ya --password-stdin istifadə et."
      },
      {
        problem: "requested access to the resource is denied",
        solution: "Image adının qarşısında öz istifadəçi/təşkilat adının (namespace) olduğundan və login etdiyindən əmin ol."
      }
    ],
    task: {
      title: "Praktik tapşırıq: Öz tag-ını yarat",
      prompt: "alpine:latest image-ini istifadeci/my-alpine:v1 kimi etiketləyən komandanı yaz.",
      hint: "docker tag mənbə hədəf ardıcıllığını izləyir.",
      answer: "docker tag alpine:latest istifadeci/my-alpine:v1"
    },
    summary: [
      "docker tag diskdə əlavə yer tutmadan yeni etiket yaradır.",
      "docker login üçün --password-stdin və ya interaktiv giriş təhlükəsizdir.",
      "docker push göndərmə işini görür, docker logout saxlanmış sessiyanı silir."
    ]
  },
  {
    id: 8,
    slug: "ders-8",
    sectionId: "image",
    sectionTitle: "Image",
    title: "Daşıma",
    readTime: "7 dəq",
    difficulty: "Orta",
    commands: ["docker save", "docker load", "docker export", "docker import"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "İnternetsiz (offline) mühitə image daşımaq üçün save və load istifadə edə biləcəksən.",
      "save/load ilə export/import arasındakı fundamental fərqi izah edə biləcəksən.",
      "Arxiv fayllarını tar kimi yoxlayıb idarə edə biləcəksən."
    ],
    explanation: [
      "Bəzən serverdə internet olmur və image-i fayl kimi aparmaq lazım gəlir. Bunun üçün iki fərqli komanda cütlüyü var.",
      "docker save + docker load IMAGE üzərində işləyir: bütün layer-ləri, tag-ları və tarixçəni qoruyur.",
      "docker export + docker import isə CONTAINER fayl sistemi üzərində işləyir: tarixçə və metadata-nı atır, hər şeyi tək düz (flat) layer halında çıxarır."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Layihə faylı və hazır PDF",
      body: "save bütün PSD qatlarını saxlamaqdır (load ilə geri açanda hər qat yerində olur). export isə son görüntünü tək PNG-yə düzləşdirməkdir (import edəndə tarixçə olmur)."
    },
    visualSteps: [
      { label: "IMAGE → save → .tar", detail: "Bütün layer-lər, tag və history qorunur", state: "image" },
      { label: ".tar → load → IMAGE", detail: "Eyni image başqa host-da bərpa olunur", state: "created" },
      { label: "CONTAINER → export → .tar", detail: "Yalnız düz fayl sistemi (tarixçəsiz)", state: "created" },
      { label: ".tar → import → IMAGE", detail: "Tək layer-li yeni image yaranır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Image daşımaq üçün həmişə save/load cütlüyü seçilir; export/import yalnız container fayl sistemini tək qatlı snapshot kimi çıxarmaq üçündür.",
    syntax: [
      { label: "save", code: "docker save -o FILE.tar IMAGE [IMAGE...]" },
      { label: "load", code: "docker load -i FILE.tar" },
      { label: "export", code: "docker export -o FILE.tar CONTAINER" },
      { label: "import", code: "docker import [OPTIONS] FILE.tar [REPOSITORY[:TAG]]" }
    ],
    flags: [
      { flag: "-o, --output", desc: "save və export zamanı çıxışı fayla yazır (STDOUT əvəzinə).", example: "docker save -o alpine.tar alpine" },
      { flag: "-i, --input", desc: "load zamanı arxivi fayldan oxuyur.", example: "docker load -i alpine.tar" },
      { flag: "-c, --change", desc: "import zamanı Dockerfile instruksiyası tətbiq edir.", example: "docker import -c 'CMD [\"sh\"]' app.tar my-app:1" }
    ],
    examples: [
      {
        title: "1. Image-i arxiv faylına yazmaq (save)",
        description: "Bütün layer və tag-ları saxlayır.",
        command: "docker save -o alpine-latest.tar alpine:latest",
        output: "(alpine-latest.tar faylı yaradılır)",
        note: "Bir neçə image-i eyni arxivə də salmaq olar."
      },
      {
        title: "2. Arxivdən image bərpa etmək (load)",
        description: "Offline serverdə arxivdən image-i geri yükləyir.",
        command: "docker load -i alpine-latest.tar",
        output: "Loaded image: alpine:latest",
        note: "Müasir Docker sıxılmış (.tar.gz, .zst) arxivləri də dəstəkləyir."
      },
      {
        title: "3. Container fayl sistemini ixrac etmək (export)",
        description: "Tək layer-li snapshot çıxarır.",
        command: "docker export -o web-fs.tar web\ndocker import web-fs.tar web-flat:1",
        output: "sha256:...",
        note: "export olunmuş faylda CMD/ENTRYPOINT və layer tarixçəsi qalmır."
      }
    ],
    mistakes: [
      {
        problem: "save ilə export-u qarışdırmaq",
        solution: "Image-i olduğu kimi daşımaq istəyirsənsə save/load; container-in fayl sistemini düzləşdirib çıxarmaq istəyirsənsə export/import."
      },
      {
        problem: "-o yazmadan STDOUT-a binary axıdıb terminalı pozmaq",
        solution: "save və export zamanı həmişə -o fayl.tar istifadə et (və ya > fayl.tar yönləndir)."
      }
    ],
    task: {
      title: "Praktik tapşırıq: save ilə export fərqini izah et",
      prompt: "Hansı komanda image-in layer tarixçəsini və tag-larını qoruyur, hansı isə container-i tək layer-li düz arxivə çevirir?",
      hint: "Obyekt növünə (image vs container) diqqət et.",
      answer: "save (və load) image üzərində işləyir — bütün layer-ləri, tag-ları və metadata-nı qoruyur. export (və import) container üzərində işləyir — tarixçəni atıb tək düz fayl sistemi arxivi yaradır."
    },
    summary: [
      "Offline image daşıması: docker save -o ... və docker load -i ...",
      "Düz container snapshot-u: docker export -o ... və docker import ..."
    ]
  },
  {
    id: 9,
    slug: "ders-9",
    sectionId: "image",
    sectionTitle: "Image",
    title: "Silmə",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker rmi", "docker image rm", "docker image prune"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "Tək image-i təhlükəsiz silməyi (docker image rm / rmi) bacaracaqsan.",
      "docker image prune və -a flag-ı arasındakı fərqi (dangling vs bütün istifadəsiz) biləcəksən.",
      "İstifadə olunan image-in niyə silinmədiyini anlayacaqsan."
    ],
    explanation: [
      "Vaxt keçdikcə köhnə və tagsız image-lər diskdə gigabaytlarla yer tutur. docker image rm (qısa alias: docker rmi) göstərilən image-i silir.",
      "Əgər həmin image-dən yaradılmış container (hətta stopped/exited olsa belə) varsa, Docker təhlükəsizlik üçün image-i silməyə icazə vermir.",
      "docker image prune kütləvi təmizləmə alətidir: defolt olaraq yalnız dangling (tagsız) image-ləri silir; -a flag-ı əlavə edildikdə isə heç bir container-in istifadə etmədiyi bütün image-ləri silir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Köhnə qəlibləri yığışdırmaq",
      body: "Anbarda heç kimə lazım olmayan etiketsiz qəlibləri təmizləmək təhlükəsizdir (prune). Amma hələ istehsalda olan (container bağlı) qəlibi sındırmaq olmaz."
    },
    visualSteps: [
      { label: "İstifadə yoxlanılır", detail: "Bu image-ə bağlı container varmı?", state: "image" },
      { label: "Bağlı container yoxdursa", detail: "Tag və paylaşılmayan layer-lər silinir", state: "created" },
      { label: "Paylaşılan layer qalır", detail: "Başqa image istifadə edirsə toxunulmur", state: "running" }
    ],
    visualCaption: "Mətn izahı: Image silindikdə yalnız başqa heç bir image-in istifadə etmədiyi layer-lər diskdən həqiqətən təmizlənir.",
    syntax: [
      { label: "rm", code: "docker image rm [OPTIONS] IMAGE [IMAGE...]" },
      { label: "prune", code: "docker image prune [OPTIONS]" }
    ],
    flags: [
      { flag: "-a, --all", desc: "prune zamanı təkcə dangling deyil, istifadəsiz bütün image-ləri silir.", example: "docker image prune -a" },
      { flag: "-f, --force", desc: "Təsdiq soruşmadan silir (diqqətli ol!).", example: "docker image prune -f" },
      { flag: "--filter", desc: "Yaşa və ya label-a görə süzür (məs. until=24h).", example: "docker image prune -a --filter until=24h" }
    ],
    examples: [
      {
        title: "1. Konkret image-i silmək",
        description: "Tag və ya image ID ilə silmə.",
        command: "docker image rm alpine:latest",
        output: "Untagged: alpine:latest\nDeleted: sha256:...",
        note: "Başqa tag varsa əvvəl Untagged yazılır, layer silinmir."
      },
      {
        title: "2. Yalnız dangling (<none>) image-ləri təmizləmək",
        description: "Ən təhlükəsiz təmizləmə üsuludur.",
        command: "docker image prune",
        output: "WARNING! This will remove all dangling images.\nAre you sure you want to continue? [y/N]",
        note: "y yazmazdan əvvəl hansı tip obyektlərin silinəcəyini oxu."
      },
      {
        title: "3. İstifadəsiz bütün image-ləri silmək (təhlükəli)",
        description: "Container-i olmayan bütün image-ləri silir — sonra yenidən yükləmək lazım gələ bilər.",
        command: "docker image prune -a",
        output: "WARNING! This will remove all images without at least one container associated to them.\nAre you sure you want to continue? [y/N]",
        note: "Disk boşaltmaq üçün effektivdir, amma offline mühitdə ehtiyatlı ol."
      }
    ],
    mistakes: [
      {
        problem: "image is being used by stopped container",
        solution: "Əvvəl həmin container-i docker ps -a ilə tapıb docker rm ilə sil, sonra image-i sil."
      },
      {
        problem: "prune -af əmrini düşünmədən production-da işlətmək",
        solution: "Əvvəlcə təsdiq sualını saxla (-f yazma) və ya docker image ls ilə siyahıya bax."
      }
    ],
    task: {
      title: "Praktik tapşırıq: İstifadəsiz image-ləri təmizlə",
      prompt: "Yalnız dangling image-ləri silən təhlükəsiz komandanı və bütün istifadəsiz image-ləri silən komandanı ayrı-ayrı yaz.",
      hint: "İkinci komandaya -a flag-ı əlavə olunur.",
      answer: "# Yalnız dangling (tagsız):\ndocker image prune\n\n# Bütün istifadəsiz image-lər:\ndocker image prune -a"
    },
    summary: [
      "docker image rm (alias: docker rmi) tək image silir.",
      "Bağlı container (hətta stopped olsa belə) varsa image silinmir.",
      "docker image prune defolt olaraq yalnız dangling, -a ilə bütün istifadəsiz image-ləri silir."
    ]
  }
);
