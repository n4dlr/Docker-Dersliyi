/* Bölmə 9: Alətlər — Dərs 30–32 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "aletler",
  title: "Alətlər",
  order: 9,
  description: "Buildx çoxplatformalı build, context, plugin, manifest, trust, scout, init və debug."
});

window.DockerGuide.lessons.push(
  {
    id: 30,
    slug: "ders-30",
    sectionId: "aletler",
    sectionTitle: "Alətlər",
    title: "Buildx",
    readTime: "6 dəq",
    difficulty: "İrəli",
    commands: ["docker buildx create", "docker buildx ls", "docker buildx use", "docker buildx build", "docker buildx bake", "docker buildx imagetools"],
    verifiedWith: "docs.docker.com (Buildx CLI)",
    goals: [
      "amd64 (Intel/AMD) və arm64 (Apple Silicon, AWS Graviton) fərqini izah edə biləcəksən.",
      "Buildx builder yaradıb çoxplatformalı image build edə biləcəksən.",
      "imagetools inspect ilə image manifest siyahısına baxacaqsan."
    ],
    explanation: [
      "Bugünkü serverlər həm linux/amd64, həm də linux/arm64 arxitekturasında işləyir. Tək platformalı image başqa CPU-da ya yavaş emulyasiya olunur, ya da ümumiyyətlə açılmır.",
      "Docker Buildx BuildKit mühərrikinin bütün imkanlarını açır: çoxplatformalı build, paralel bake və uzaq manifest yoxlaması (imagetools)."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Həm sağ, həm sol sükanlı avtomobil",
      body: "Eyni image adı altında həm amd64, həm arm64 versiyası göndərilir. Hər ölkə/server özünə uyğun olanını avtomatik götürür."
    },
    visualSteps: [
      { label: "buildx create --use", detail: "Çoxplatformalı builder hazırlanır", state: "image" },
      { label: "--platform linux/amd64,linux/arm64", detail: "Hər iki CPU üçün paralel build", state: "created" },
      { label: "--push", detail: "Vahid manifest siyahısı registry-yə yüklənir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Çoxplatformalı build nəticəsi lokal Docker-ə birbaşa yüklənməyə bilər; adətən --push ilə registry-yə göndərilir.",
    syntax: [
      { label: "create", code: "docker buildx create --name mybuilder --use" },
      { label: "build", code: "docker buildx build --platform linux/amd64,linux/arm64 -t user/app:1 --push ." },
      { label: "imagetools", code: "docker buildx imagetools inspect alpine:latest" }
    ],
    flags: [
      { flag: "--platform", desc: "Hədəf arxitekturaları vergüllə sadalayır.", example: "--platform linux/amd64,linux/arm64" },
      { flag: "--push", desc: "Build bitən kimi manifest siyahısını registry-yə göndərir.", example: "--push" },
      { flag: "--use", desc: "Yaradılan builder-i aktiv (defolt) edir.", example: "docker buildx create --use" }
    ],
    examples: [
      { title: "1. Builder yaratmaq və siyahıya baxmaq", description: "Aktiv builder ulduz (*) ilə işarələnir.", command: "docker buildx create --name multi --use\ndocker buildx ls", output: "NAME/NODE  DRIVER/ENDPOINT   STATUS\nmulti*     docker-container  running", note: "Qeyri-defolt docker-container driver-i çoxplatformalı build-i dəstəkləyir." },
      { title: "2. Çoxplatformalı build və push", description: "Həm Intel/AMD, həm ARM üçün vahid tag.", command: "docker buildx build --platform linux/amd64,linux/arm64 -t istifadeci/app:1.0 --push .", output: "(hər iki platforma build edilib push olunur)", note: "Əvvəl docker login edilməlidir." },
      { title: "3. Image-in dəstəklədiyi platformaları yoxlamaq", description: "Image-i yükləmədən manifestə baxır.", command: "docker buildx imagetools inspect alpine:latest", output: "Platform: linux/amd64\nPlatform: linux/arm64/v8", note: "Rəsmi image-lərin çoxu çoxplatformalıdır." }
    ],
    mistakes: [
      { problem: "Defolt builder-lə çoxplatformalı --push etməyə çalışıb xəta almaq", solution: "Əvvəl docker buildx create --name multi --use ilə docker-container driver-li builder yarat." },
      { problem: "Çoxplatformalı build-də --load yazmaq", solution: "--load yalnız tək platformanı lokal Docker-ə yükləyə bilir; çoxplatforma üçün --push lazımdır." }
    ],
    task: {
      title: "Praktik tapşırıq: amd64 və arm64 anlayışını izah et",
      prompt: "linux/amd64 və linux/arm64 nədir və alpine:latest image-inin hansı platformaları dəstəklədiyini hansı komanda ilə yoxlayarsan?",
      hint: "CPU arxitekturaları və docker buildx imagetools inspect.",
      answer: "amd64 (x86_64) klassik Intel/AMD prosessorlardır; arm64 (aarch64) Apple Silicon (M1–M4), Raspberry Pi və ARM serverlərdir.\nKomanda: docker buildx imagetools inspect alpine:latest"
    },
    summary: ["Buildx BuildKit ilə çoxplatformalı build imkanı verir.", "imagetools inspect image-i endirmədən platformalarını göstərir."]
  },
  {
    id: 31,
    slug: "ders-31",
    sectionId: "aletler",
    sectionTitle: "Alətlər",
    title: "Context və plugin",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker context", "docker plugin", "docker manifest", "docker trust"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker context ilə tək terminaldan həm lokal, həm uzaq SSH serveri idarə etməyi biləcəksən.",
      "plugin, manifest və trust komandalarının məqsədini izah edə biləcəksən."
    ],
    explanation: [
      "docker context sənin lokal CLI-nın hansı Docker daemon-a (endpoint) qoşulacağını dəyişməyə imkan verir — məsələn, defolt lokal mühitdən SSH ilə uzaq serverə keçmək.",
      "docker plugin xarici volume/network/log driver-lərini idarə edir. docker manifest çoxplatformalı image siyahılarını yoxlayır (Buildx imagetools daha müasir alternativdir). docker trust isə image imzalama (Docker Content Trust) üçündür."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Bir pult, çox televizor",
      body: "Eyni Docker terminalı (pult) ilə context dəyişərək evdəki lokal noutbuku və ya ofisdəki uzaq serveri idarə edirsən."
    },
    visualSteps: [
      { label: "context ls", detail: "Lokal və uzaq endpoint-lər siyahısı", state: "image" },
      { label: "context create --docker host=ssh://...", detail: "Uzaq server qeydiyyatı", state: "created" },
      { label: "context use prod", detail: "Bütün docker əmrləri prod-da icra olunur", state: "running" }
    ],
    visualCaption: "Mətn izahı: Context dəyişəndən sonra unutma! Qırmızı və ya diqqətli ol — docker ps və rm artıq həmin uzaq serverdə işləyəcək.",
    syntax: [
      { label: "context", code: "docker context ls\ndocker context use CONTEXT" },
      { label: "plugin", code: "docker plugin ls" },
      { label: "manifest", code: "docker manifest inspect IMAGE" }
    ],
    flags: [
      { flag: "--docker host=...", desc: "Yeni context üçün endpoint (unix:// və ya ssh://) göstərir.", example: "docker context create prod --docker host=ssh://user@server" }
    ],
    examples: [
      { title: "1. Aktiv context-lərə baxmaq", description: "Hansı daemon-a qoşulu olduğunu göstərir.", command: "docker context ls", output: "NAME      DESCRIPTION                               DOCKER ENDPOINT\ndefault * Current DOCKER_HOST based configuration   unix:///var/run/docker.sock", note: "Ulduz (*) cari aktiv context-i bildirir." },
      { title: "2. SSH üzərindən uzaq server context-i", description: "SSH açarı varsa parolsuz idarəetmə.", command: "docker context create prod --docker host=ssh://admin@203.0.113.10\ndocker context use prod", output: "prod\nCurrent context is now \"prod\"", note: "Geri qayıtmaq üçün: docker context use default." },
      { title: "3. Quraşdırılmış plugin-lərə baxmaq", description: "Engine plugin siyahısı.", command: "docker plugin ls", output: "ID   NAME   DESCRIPTION   ENABLED", note: "Defolt boş ola bilər." }
    ],
    mistakes: [
      { problem: "prod context-ində qalıb lokal sınaq silmə əmri icra etmək", solution: "Həmişə docker context show ilə hansı serverdə olduğunu yoxla və iş bitəndə default-a qayıt." }
    ],
    task: {
      title: "Praktik tapşırıq: Context siyahısına bax",
      prompt: "Bütün mövcud Docker context-lərini və hazırda aktiv olan tək context adını göstərən iki komandanı yaz.",
      hint: "docker context ls və docker context show.",
      answer: "docker context ls\ndocker context show"
    },
    summary: ["context bir client-dən çox host idarə edir.", "İş bitdikdə docker context use default etməyi unutma.", "plugin/manifest/trust xüsusi inteqrasiya və imza alətləridir."]
  },
  {
    id: 32,
    slug: "ders-32",
    sectionId: "aletler",
    sectionTitle: "Alətlər",
    title: "Scout və yeni alətlər",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker scout", "docker init", "docker debug"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "docker scout ilə image zəifliklərini (CVE) skan etməyin məqsədini biləcəksən.",
      "docker init ilə layihə üçün ilkin Dockerfile və compose.yaml yaradacaqsan.",
      "docker debug-un distroless/minimal image-lərdə necə kömək etdiyini anlayacaqsan."
    ],
    explanation: [
      "docs.docker.com rəsmi sənədlərinə əsasən müasir Docker Desktop/CLI ekosistemində üç faydalı alət var:",
      "docker scout — image-dəki məlum təhlükəsizlik zəifliklərini (CVE), SBOM-u və daha təhlükəsiz baza image tövsiyələrini göstərir.",
      "docker init — layihə qovluğunda dili (Go, Node, Python, Rust, Java, PHP, .NET) tanıyıb hazır Dockerfile, compose.yaml və .dockerignore yaradır.",
      "docker debug — içində shell/alət olmayan minimal container və ya image-ə müvəqqəti diaqnostika alətləri ilə qoşulur."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Texniki baxış, şablon və usta çantası",
      body: "scout təhlükəsizlik yoxlamasıdır, init hazır başlanğıc layihə şablonudur, debug isə bağlı qutuya öz usta alət çantanla daxil olmaqdır."
    },
    visualSteps: [
      { label: "docker init", detail: "Layihə üçün Dockerfile + compose.yaml yaranır", state: "image" },
      { label: "docker scout cves", detail: "Kritik/yüksək CVE zəiflikləri hesabatı", state: "created" },
      { label: "docker debug", detail: "Minimal image-də müvəqqəti troubleshooting shell", state: "running" }
    ],
    visualCaption: "Mətn izahı: Bu alətlər Docker Desktop plugin kimi gəlir; yalnız Docker Engine olan Linux serverlərdə ayrıca quraşdırılma və ya hesab tələb edə bilər.",
    syntax: [
      { label: "scout", code: "docker scout cves IMAGE\ndocker scout quickview IMAGE" },
      { label: "init", code: "docker init" },
      { label: "debug", code: "docker debug [OPTIONS] {CONTAINER|IMAGE}" }
    ],
    flags: [
      { flag: "scout cves", desc: "Image-dəki zəiflikləri (CVE) siyahılayır.", example: "docker scout cves nginx:alpine" },
      { flag: "scout quickview", desc: "Zəifliklərin qısa ümumi icmalını verir.", example: "docker scout quickview alpine:latest" },
      { flag: "scout recommendations", desc: "Daha təhlükəsiz base image yeniləmələrini təklif edir.", example: "docker scout recommendations node:18" }
    ],
    examples: [
      { title: "1. Image zəifliklərini tez yoxlamaq", description: "Kritik/yüksək CVE saylarını göstərir.", command: "docker scout quickview nginx:alpine", output: "(CRITICAL / HIGH / MEDIUM / LOW sayları)", note: "Docker Hub hesabı ilə login tələb oluna bilər." },
      { title: "2. Layihəyə Docker faylları əlavə etmək", description: "İnteraktiv suallarla Dockerfile və compose.yaml yaradır.", command: "docker init", output: "Welcome to the Docker Init CLI!\nWhat application platform does your project use?", note: "Yaradılan faylları işlətməzdən əvvəl gözdən keçir." },
      { title: "3. Minimal container-ə alət çantası ilə girmək", description: "sh/curl olmayan image-də belə debug edir.", command: "docker debug my-minimal-container", output: "(yüngül troubleshooting shell açılır)", note: "Qeyd: docker debug Docker Desktop/abunəlik şərtlərindən asılı ola bilər." }
    ],
    mistakes: [
      { problem: "scout/init/debug alətlərinin hər minimal Docker Engine-də defolt olduğunu güman etmək", solution: "Onlar plugin/Desktop alətləridir; mövcudluğu docker scout --help və docs.docker.com üzrə yoxla." }
    ],
    task: {
      title: "Praktik tapşırıq: Rəsmi sənəddən mövcudluğu yoxla",
      prompt: "Öz sistemində docker scout, docker init və docker debug komandalarının quraşdırılıb-quraşdırılmadığını hansı əmrlərlə yoxlayarsan?",
      hint: "Hər birinə --help əlavə et.",
      answer: "docker scout --help\ndocker init --help\ndocker debug --help"
    },
    summary: ["scout CVE zəiflik analizi və base image tövsiyəsi verir.", "init hazır Dockerfile/compose.yaml yaradır.", "debug minimal container-lərdə diaqnostika shell-i açır."]
  }
);
