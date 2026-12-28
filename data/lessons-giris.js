/* Bölmə 1: Giriş — Dərs 1–4 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "giris",
  title: "Giriş",
  order: 1,
  description: "Docker anlayışı, arxitekturası, quraşdırılması və kömək sistemi."
});

window.DockerGuide.lessons.push(
  {
    id: 1,
    slug: "ders-1",
    sectionId: "giris",
    sectionTitle: "Giriş",
    title: "Docker nədir",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker version", "docker info"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "Docker-in hansı problemi həll etdiyini sadə dildə izah edə biləcəksən.",
      "Container və Virtual Maşın (VM) arasındakı əsas fərqi anlayacaqsan.",
      "docker version və docker info komandaları ilə sistemi yoxlaya biləcəksən."
    ],
    explanation: [
      "Proqramlaşdırmada məşhur problem var: \"mənim kompüterimdə işləyir, amma serverdə işləmir\". Bunun səbəbi fərqli kitabxana versiyaları, əməliyyat sistemi ayarları və asılılıqlardır.",
      "Docker tətbiqi onun işləməsi üçün lazım olan bütün fayl, kitabxana və ayarlarla birlikdə təcrid olunmuş bir paketə (container) yığır. Həmin paket həm noutbukunda, həm də serverdə eyni cür işləyir.",
      "Virtual maşından (VM) fərqli olaraq container öz ayrıca əməliyyat sistemi nüvəsi (kernel) daşımır. O, host əməliyyat sisteminin nüvəsini paylaşır — ona görə saniyələr içində açılır və çox az yaddaş tutur."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Dəniz daşımaları və yük konteyneri",
      body: "Əvvəllər hər mal ayrıca kisə və qutuda daşınırdı. Standart dəmir konteyner gələndən sonra içində nə olmasından asılı olmayaraq eyni kranla gəmiyə, qatara və yük maşınına qoyuldu. Docker proqramlar üçün həmin standart konteynerdir."
    },
    visualSteps: [
      { label: "Kod + kitabxanalar + ayarlar", detail: "Tətbiqin bütün asılılıqları bir araya toplanır", state: "image" },
      { label: "Image paketi yaranır", detail: "Hər mühitə daşına bilən dəyişməz qəlib", state: "created" },
      { label: "Container işə düşür", detail: "Host kernelini paylaşaraq təcrid olunmuş mühitdə işləyir", state: "running" },
      { label: "Hər yerdə eyni nəticə", detail: "Laptop, test serveri və production eyni davranır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Virtual maşın hər dəfə tam əməliyyat sistemi işə salır; container isə host kernelini paylaşaraq yalnız tətbiqi və onun asılılıqlarını təcrid edir.",
    syntax: [
      { label: "version", code: "docker version [OPTIONS]" },
      { label: "info", code: "docker info [OPTIONS]" }
    ],
    flags: [
      { flag: "-f, --format", desc: "Çıxışı JSON və ya xüsusi Go şablonu ilə formatlayır.", example: "docker version --format '{{.Server.Version}}'" },
      { flag: "info --format", desc: "Sistem məlumatından yalnız lazım olan sahəni çıxarır.", example: "docker info --format '{{.ContainersRunning}}'" }
    ],
    examples: [
      {
        title: "1. Docker versiyasını yoxlamaq",
        description: "Client və Server hissələrinin versiyasını göstərir.",
        command: "docker version",
        output: "Client:\n Version: 27.x\nServer:\n Engine:\n  Version: 27.x",
        note: "Çıxışdakı versiya rəqəmləri sisteminə görə fərqlənəcək (nümunə format)."
      },
      {
        title: "2. Sistem haqqında ümumi məlumat almaq",
        description: "Container sayı, image sayı, storage driver və resursları göstərir.",
        command: "docker info",
        output: "Containers: 0\n Running: 0\nImages: 2\nStorage Driver: overlay2",
        note: "Docker daemon işləmirsə bu komanda bağlantı xətası verəcək."
      },
      {
        title: "3. Yalnız işləyən container sayını görmək",
        description: "Uzun çıxış əvəzinə konkret rəqəmi alır.",
        command: "docker info --format '{{.ContainersRunning}}'",
        output: "0",
        note: "Skriptlərdə və sürətli yoxlamalarda çox əlverişlidir."
      }
    ],
    mistakes: [
      {
        problem: "Cannot connect to the Docker daemon",
        solution: "Docker Desktop-un açıq olduğunu və ya Linux-da docker servisinin işlədiyini yoxla: sudo systemctl status docker."
      },
      {
        problem: "Container-i Virtual Maşın kimi tam OS sanmaq",
        solution: "Container yüngül proses təcrididir; daxilində systemd və ya tam masaüstü mühit işlətmək əvəzinə bir əsas servis işlətmək tövsiyə olunur."
      }
    ],
    task: {
      title: "Praktik tapşırıq: Container və VM fərqini izah et",
      prompt: "Öz sözünlə container və virtual maşın arasında 3 əsas fərqi (ölçü, başlama sürəti, kernel paylaşımı) qeyd et və sistemində docker info komandasını yoxla.",
      hint: "Hansı tam əməliyyat sistemi (Guest OS) daşıyır, hansı host kernelini paylaşır?",
      answer: "1) Container host kernelini paylaşır, VM ayrıca Guest OS və kernel işə salır.\n2) Container saniyələr (hətta millisaniyələr) içində başlayır, VM daha gec açılır.\n3) Container adətən MB ölçüsündə olur, VM isə GB ölçüsündə.\nKomanda: docker info"
    },
    summary: [
      "Docker tətbiqi və asılılıqlarını standart container paketinə yığır.",
      "Container host kernelini paylaşdığı üçün VM-dən sürətli və yüngüldür.",
      "docker version və docker info ilkin diaqnostika üçün əsas komandalardır."
    ]
  },
  {
    id: 2,
    slug: "ders-2",
    sectionId: "giris",
    sectionTitle: "Giriş",
    title: "Arxitektura",
    readTime: "6 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker version"],
    verifiedWith: "docs.docker.com (Architecture)",
    goals: [
      "Docker client, daemon (dockerd) və registry arasındakı axını izah edə biləcəksən.",
      "Komanda yazdığın terminalın arxada API ilə daemon-a necə qoşulduğunu biləcəksən.",
      "docker version çıxışında Client və Server hissələrini ayırd edə biləcəksən."
    ],
    explanation: [
      "Docker client-server arxitekturası ilə işləyir. Sənin terminalda yazdığın docker komandası sadəcə Docker Client proqramıdır.",
      "Client həmin komandanı REST API vasitəsilə Docker Daemon-a (dockerd) göndərir. Bütün əsl işi — image yükləmək, container yaratmaq, şəbəkə qurmaq — daemon görür.",
      "Docker Registry (məsələn, Docker Hub) isə image-lərin saxlandığı anbardır. Sən docker pull və ya docker run yazanda daemon əvvəlcə yerli diskdə yoxlayır, tapmasa registry-dən endirir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Restoran sifarişi",
      body: "Sən masada sifarişi ofisianta (Client) deyirsən. Ofisiant sifarişi mətbəxdəki baş aşpaza (Daemon) çatdırır. Ərzaq mətbəxdə yoxdursa, anbardan (Registry) gətirilir."
    },
    visualSteps: [
      { label: "Docker Client (CLI)", detail: "Terminalda docker run nginx yazılır", state: "image" },
      { label: "REST API / Unix socket", detail: "İstək dockerd servisinə ötürülür", state: "created" },
      { label: "Docker Daemon (dockerd)", detail: "Image yerli diskdə yoxlanılır və container hazırlanır", state: "created" },
      { label: "Registry (Docker Hub)", detail: "Image yoxdursa, internetdən endirilib daemon-a verilir", state: "running" }
    ],
    visualCaption: "Mətn izahı: Terminal (Client) birbaşa container yaratmır; sorğunu socket və ya TCP vasitəsilə Daemon-a göndərir. Daemon lazım olduqda Registry-dən image yükləyir.",
    syntax: [
      { label: "version", code: "docker version" },
      { label: "format", code: "docker version --format '{{.Client.Version}} / {{.Server.Version}}'" }
    ],
    flags: [
      { flag: "-f, --format", desc: "Client və ya Server sahələrini ayrıca çıxarır.", example: "docker version -f json" }
    ],
    examples: [
      {
        title: "1. Client və Server versiyasını birlikdə görmək",
        description: "Həm CLI, həm də daemon-un işlədiyini təsdiqləyir.",
        command: "docker version",
        output: "Client:\n Version: 27.x\n API version: 1.4x\nServer:\n Engine:\n  Version: 27.x",
        note: "Yalnız Client görünürsə, daemon işləmir və ya icazə çatmır."
      },
      {
        title: "2. Yalnız Server (Daemon) versiyasını almaq",
        description: "Go şablonu ilə tək sətrə endirir.",
        command: "docker version --format '{{.Server.Version}}'",
        output: "27.x",
        note: "Avtomatlaşdırma skriptlərində faydalıdır."
      },
      {
        title: "3. JSON formatında tam detal",
        description: "Bütün sahələri strukturlaşdırılmış formada göstərir.",
        command: "docker version --format json",
        output: "{\"Client\":{\"Version\":\"27.x\"},\"Server\":{\"Version\":\"27.x\"}}",
        note: "Çıxışı jq kimi alətlərlə oxumaq rahatdır."
      }
    ],
    mistakes: [
      {
        problem: "Client var, amma Server hissəsi xəta verir",
        solution: "Bu o deməkdir ki, CLI quraşdırılıb, amma dockerd arxa planda işləmir və ya istifadəçinin docker qrupuna icazəsi yoxdur."
      },
      {
        problem: "Registry ilə Daemon-u eyni şey hesab etmək",
        solution: "Daemon sənin host-undakı işçi mühərrikdir; Registry isə uzaq image anbarıdır (məsələn, Docker Hub, GHCR)."
      }
    ],
    task: {
      title: "Praktik tapşırıq: Client və Server versiyasını tap",
      prompt: "docker version --format ilə Client və Server versiyasını tək sətirdə çap edən komandanı yaz.",
      hint: "{{.Client.Version}} və {{.Server.Version}} ifadələrindən istifadə et.",
      answer: "docker version --format 'Client: {{.Client.Version}} | Server: {{.Server.Version}}'"
    },
    summary: [
      "Client (CLI) sorğunu REST API ilə Daemon-a göndərir.",
      "Daemon (dockerd) image, container, volume və network obyektlərini idarə edir.",
      "Registry (məs. Docker Hub) image-lərin saxlandığı və paylaşıldığı anbardır."
    ]
  },
  {
    id: 3,
    slug: "ders-3",
    sectionId: "giris",
    sectionTitle: "Giriş",
    title: "Quraşdırma",
    readTime: "7 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker version", "docker run hello-world"],
    verifiedWith: "docs.docker.com (Get Docker)",
    goals: [
      "Linux, Windows və macOS üçün düzgün quraşdırma yolunu seçə biləcəksən.",
      "Quraşdırmadan sonra docker run hello-world ilə ilk testi icra edə biləcəksən.",
      "Linux-da permission denied xətasının səbəbini anlayacaqsan."
    ],
    explanation: [
      "Linux-da Docker Engine birbaşa əməliyyat sisteminin kerneli üzərində işləyir və rəsmi repozitoriyadan quraşdırılması tövsiyə olunur.",
      "Windows və macOS istifadəçiləri üçün ən rahat yol Docker Desktop-dur: Windows-da WSL 2, macOS-da isə daxili yüngül Linux VM üzərində işləyir.",
      "Quraşdırmanın uğurlu olduğunu yoxlamaq üçün hello-world test image-ini işə salmaq kifayətdir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Yeni mətbəxdə çay dəmləmək",
      body: "Qazı və suyu çəkəndən sonra ilk olaraq bir çaydan su qaynadıb sistemin işlədiyini yoxlayırsan. docker run hello-world həmin ilk yoxlama addımıdır."
    },
    visualSteps: [
      { label: "Əməliyyat sistemini seç", detail: "Linux (Engine) | Windows (Desktop + WSL 2) | macOS (Desktop)", state: "image" },
      { label: "Rəsmi paketdən quraşdır", detail: "docs.docker.com/get-docker təlimatı ilə", state: "created" },
      { label: "Servisi başlat və versiyanı yoxla", detail: "docker version", state: "created" },
      { label: "Test container işə sal", detail: "docker run hello-world → Hello from Docker!", state: "running" }
    ],
    visualCaption: "Mətn izahı: Hər üç əməliyyat sistemində quraşdırma fərqli olsa da, quraşdırmadan sonra istifadə olunan docker komandaları tam eynidir.",
    syntax: [
      { label: "test", code: "docker run hello-world" },
      { label: "version", code: "docker version" }
    ],
    flags: [
      { flag: "--rm", desc: "hello-world yoxlamadan sonra avtomatik silinsin.", example: "docker run --rm hello-world" }
    ],
    examples: [
      {
        title: "1. İlk yoxlama: hello-world",
        description: "Client → Daemon → Registry → Container zəncirini bütöv sınayır.",
        command: "docker run hello-world",
        output: "Hello from Docker!\nThis message shows that your installation appears to be working correctly.",
        note: "İlk dəfə işə salanda image internetdən yükləndiyi üçün bir neçə saniyə çəkir."
      },
      {
        title: "2. Qalıq buraxmadan test etmək",
        description: "Test container-ini iş bitən kimi silir.",
        command: "docker run --rm hello-world",
        output: "Hello from Docker!",
        note: "docker ps -a siyahısında artıq exited hello-world qalmır."
      },
      {
        title: "3. Versiyanı təsdiqləmək",
        description: "Client və Server bağlantısını yoxlayır.",
        command: "docker version",
        output: "Client:\n Version: 27.x\nServer:\n Engine:\n  Version: 27.x",
        note: "Hər iki bölmə görünürsə quraşdırma hazırdır."
      }
    ],
    mistakes: [
      {
        problem: "Linux-da: permission denied while trying to connect to the Docker daemon socket",
        solution: "İstifadəçini docker qrupuna əlavə et (sudo usermod -aG docker $USER) və sonra sistemdən çıxıb yenidən daxil ol (və ya newgrp docker). Qeyd: docker qrupu root səviyyəli səlahiyyət verir."
      },
      {
        problem: "Windows-da WSL 2 açılmır",
        solution: "BIOS/UEFI-də Virtualization aktiv olduğunu yoxla və terminalda wsl --install icra et."
      }
    ],
    task: {
      title: "Praktik tapşırıq: hello-world işə sal",
      prompt: "docker run hello-world komandasını arxada qalıq container saxlamadan necə işə salarsan?",
      hint: "run komandasına avtomatik təmizləmə flag-ını əlavə et.",
      answer: "docker run --rm hello-world"
    },
    summary: [
      "Linux-da Docker Engine, Windows/macOS-da Docker Desktop istifadə olunur.",
      "docker run --rm hello-world quraşdırmanı tam zəncir üzrə yoxlayır.",
      "Linux-da docker qrupuna qoşulma təhlükəsizlik baxımından root səlahiyyətinə bərabərdir."
    ]
  },
  {
    id: 4,
    slug: "ders-4",
    sectionId: "giris",
    sectionTitle: "Giriş",
    title: "Kömək almaq",
    readTime: "5 dəq",
    difficulty: "Başlanğıc",
    commands: ["docker --help", "docker run --help"],
    verifiedWith: "docs.docker.com (CLI Reference)",
    goals: [
      "Flag əzbərləmədən terminalın özündə lazım olan seçimi tapa biləcəksən.",
      "docker --help ilə alt komanda yardımını (məs. docker run --help) fərqləndirəcəksən.",
      "grep ilə yüzlərlə flag içindən istədiyini saniyələr içində süzə biləcəksən."
    ],
    explanation: [
      "Docker-də yüzlərlə flag var və heç kim onların hamısını əzbər bilmir. Peşəkarlar da tez-tez --help ilə yoxlayır.",
      "İstənilən komandanın sonuna --help əlavə etdikdə həmin komandanın sintaksisi, qısa izahı və bütün flag-ları çıxır.",
      "Uzun siyahıda lazım olan sözü tez tapmaq üçün Linux/macOS-da grep istifadə edə bilərsən."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Telefonun axtarış qutusu",
      body: "Hər parametr menyusunu əzbər bilmək lazım deyil — sadəcə axtarışa \"yaddaş\" və ya \"bildiriş\" yazıb birbaşa həmin ayara keçirsən."
    },
    visualSteps: [
      { label: "docker --help", detail: "Bütün əsas və idarəetmə komandaları", state: "image" },
      { label: "docker container --help", detail: "container alt komandalarının siyahısı", state: "created" },
      { label: "docker run --help", detail: "run üçün bütün flag-lar", state: "created" },
      { label: "| grep memory", detail: "Yalnız yaddaşla bağlı flag-lar süzülür", state: "running" }
    ],
    visualCaption: "Mətn izahı: Docker CLI ağac strukturundadır; hər səviyyədə --help əlavə etməklə növbəti səviyyənin imkanlarını görə bilərsən.",
    syntax: [
      { label: "ümumi", code: "docker --help" },
      { label: "alt komanda", code: "docker COMMAND --help" }
    ],
    flags: [
      { flag: "--help", desc: "Həmin komanda və ya alt komanda üçün kömək mətni göstərir.", example: "docker run --help" }
    ],
    examples: [
      {
        title: "1. Ümumi komanda siyahısı",
        description: "Management və adi komandaları görmək üçün.",
        command: "docker --help",
        output: "Management Commands:\n  container   Manage containers\n  image       Manage images\n  network     Manage networks\n  volume      Manage volumes",
        note: "Müasir Docker-də komandalar obyektə görə qruplaşdırılıb."
      },
      {
        title: "2. Yalnız run flag-larına baxmaq",
        description: "Yeni container yaradarkən mövcud bütün seçimləri göstərir.",
        command: "docker run --help",
        output: "Usage:  docker run [OPTIONS] IMAGE [COMMAND] [ARG...]\n  -d, --detach    Run container in background\n  -p, --publish   Publish a container's port(s) to the host",
        note: "Çıxış uzun olduğu üçün terminalda yuxarı-aşağı sürüşə bilərsən."
      },
      {
        title: "3. Yaddaş limiti flag-ını süzmək",
        description: "Uzun siyahıdan yalnız memory sözü olan sətirləri çıxarır.",
        command: "docker run --help | grep -i memory",
        output: "  -m, --memory bytes   Memory limit\n      --memory-swap    Swap limit...",
        note: "Windows PowerShell-də grep əvəzinə Select-String memory istifadə olunur."
      }
    ],
    mistakes: [
      {
        problem: "Flag-ı əzbərləməyə çalışıb səhv yazmaq",
        solution: "Təxmin etməkdənsə docker <komanda> --help ilə 2 saniyəyə dəqiq yazılışını yoxla."
      },
      {
        problem: "docker --help run yazmaq",
        solution: "--help həmişə maraqlandığın alt komandadan sonra yazılmalıdır: docker run --help."
      }
    ],
    task: {
      title: "Praktik tapşırıq: run üçün yaddaş limiti flag-ını tap",
      prompt: "docker run --help çıxışından yaddaş (memory) limiti təyin edən flag-ı hansı komanda ilə taparsan?",
      hint: "Borudan (|) sonra grep -i memory əlavə et.",
      answer: "docker run --help | grep -i memory\n# Nəticə: -m, --memory bytes"
    },
    summary: [
      "--help hər komanda səviyyəsində işləyir: docker --help, docker image --help, docker run --help.",
      "Uzun siyahını Linux/macOS-da grep, PowerShell-də Select-String ilə süzmək olar."
    ]
  }
);
