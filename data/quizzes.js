/* Mini testlər — Dərs 1–10 (hər dərsdə 5 sual, izah ilə) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.quizzes[1] = [
  { q: "Docker container virtual maşından (VM) əsasən nə ilə fərqlənir?", options: ["Ayrıca BIOS işlədir", "Host kernelini paylaşır", "Yalnız Windows-da işləyir", "Həmişə GB ölçüsündə olur"], answer: 1, explanation: "Container ayrıca Guest OS daşımır, host əməliyyat sisteminin kernelini paylaşır." },
  { q: "Docker hansı məşhur problemi həll etmək üçün yaradılıb?", options: ["İnternet sürətini artırmaq", "Mənim kompüterimdə işləyir, serverdə işləmir", "Monitor rənglərini kalibrasiya etmək", "PDF faylları sıxmaq"], answer: 1, explanation: "Tətbiq və asılılıqlar eyni qutuda daşındığı üçün mühit fərqindən yaranan xətalar aradan qalxır." },
  { q: "Docker versiyasını (Client və Server) yoxlayan komanda hansıdır?", options: ["docker check", "docker version", "docker status", "docker about"], answer: 1, explanation: "docker version həm CLI (Client), həm də Engine (Server) versiyasını göstərir." },
  { q: "İşləyən container sayını və storage driver-i göstərən komanda hansıdır?", options: ["docker info", "docker list", "docker env", "docker cpu"], answer: 0, explanation: "docker info Docker mühiti haqqında ümumi sistem hesabatı verir." },
  { q: "Container-lərin açılma sürəti niyə VM-dən qat-qat yüksəkdir?", options: ["Şəbəkəsiz işlədiyi üçün", "Tam əməliyyat sistemi yükləmədiyi üçün", "Yalnız RAM-da saxlandığı üçün", "İnternetdən asılı olmadığı üçün"], answer: 1, explanation: "Host kerneli artıq işlədiyindən yalnız tətbiq prosesi başlayır." }
];

window.DockerGuide.quizzes[2] = [
  { q: "Terminalda yazdığımız docker komandası arxitekturada hansı hissədir?", options: ["Daemon", "Registry", "Client", "Kernel"], answer: 2, explanation: "CLI proqramı Docker Client-dir və istəkləri API ilə Daemon-a göndərir." },
  { q: "Image yükləmək və container yaratmaq işini faktiki olaraq hansı komponent görür?", options: ["Docker Daemon (dockerd)", "Brauzer", "Docker Hub veb saytı", "Terminal pəncərəsi"], answer: 0, explanation: "dockerd arxa planda işləyərək bütün Docker obyektlərini idarə edir." },
  { q: "Image-lərin saxlandığı və paylaşıldığı uzaq anbar necə adlanır?", options: ["Daemon", "Registry", "Socket", "Volume"], answer: 1, explanation: "Docker Hub və GHCR kimi anbarlar Registry adlanır." },
  { q: "docker version çıxışında yalnız Client görünüb Server xəta verirsə nə baş verib?", options: ["İnternet yoxdur", "Daemon işləmir və ya icazə çatmır", "Disk dolub", "Tag səhvdir"], answer: 1, explanation: "Client API vasitəsilə dockerd-yə qoşula bilmir." },
  { q: "Client Daemon ilə əsasən hansı mexanizm vasitəsilə danışır?", options: ["FTP", "REST API (Unix socket / TCP)", "SMTP", "Bluetooth"], answer: 1, explanation: "Docker Client sorğularını REST API üzərindən göndərir." }
];

window.DockerGuide.quizzes[3] = [
  { q: "Quraşdırmadan sonra Docker-in işlədiyini yoxlamaq üçün rəsmi test image hansıdır?", options: ["test-os", "hello-world", "docker-ok", "ping-app"], answer: 1, explanation: "docker run hello-world Client → Daemon → Registry → Container zəncirini yoxlayır." },
  { q: "hello-world yoxlamasından sonra geridə stopped container qalmaması üçün hansı flag yazılır?", options: ["--rm", "-d", "-it", "--name"], answer: 0, explanation: "--rm container bitən kimi onu avtomatik silir." },
  { q: "Windows-da Docker Desktop adətən hansı backend üzərində işləyir?", options: ["DOSBox", "WSL 2", "BIOS", "DirectX"], answer: 1, explanation: "Müasir Docker Desktop Windows-da WSL 2 (Windows Subsystem for Linux) istifadə edir." },
  { q: "Linux-da istifadəçini docker qrupuna əlavə edəndən sonra dəyişiklik nə vaxt qüvvəyə minir?", options: ["Dərhal qeyd etmədən", "Çıxıb yenidən daxil olanda (və ya newgrp)", "Yalnız OS yenilənəndə", "Heç vaxt"], answer: 1, explanation: "Yeni qrup üzvlüyü yeni sessiyada tətbiq olunur." },
  { q: "Linux-da docker qrupuna üzvlük təhlükəsizlik baxımından nəyə bərabərdir?", options: ["Yalnız oxuma icazəsi", "Qonaq istifadəçi", "root səviyyəli səlahiyyət", "İcazəsiz rejim"], answer: 2, explanation: "docker socket-ə çıxış host fayl sisteminə root səviyyəsində təsir edə bilər." }
];

window.DockerGuide.quizzes[4] = [
  { q: "docker run komandasının bütün flag-larını terminalda necə görmək olar?", options: ["docker --help run", "docker run --help", "docker info run", "docker search run"], answer: 1, explanation: "--help maraqlandığın alt komandadan sonra yazılır." },
  { q: "Linux/macOS-da docker run --help çıxışında memory sözünü süzmək üçün nə əlavə edilir?", options: ["| grep -i memory", "--find memory", "| open memory", "-m ?"], answer: 0, explanation: "Borudan (|) sonra grep -i böyük/kiçik hərfə baxmadan uyğun sətirləri göstərir." },
  { q: "Windows PowerShell-də grep əvəzinə hansı cmdlet işlədilir?", options: ["Dir", "Select-String", "Format-List", "Echo"], answer: 1, explanation: "PowerShell-də mətn süzmək üçün Select-String istifadə olunur." },
  { q: "Docker CLI-də komandaların ümumi siyahısını hansı komanda verir?", options: ["docker --help", "docker all", "docker tree", "docker map"], answer: 0, explanation: "docker --help bütün əsas və management komandalarını siyahılayır." },
  { q: "docker run --help içində yaddaş limiti flag-ı hansıdır?", options: ["-p, --publish", "-d, --detach", "-m, --memory", "-q, --quiet"], answer: 2, explanation: "-m / --memory container-in istifadə edə biləcəyi RAM limitini təyin edir." }
];

window.DockerGuide.quizzes[5] = [
  { q: "docker pull alpine yazanda tag göstərmədiyimiz üçün hansı tag yüklənir?", options: [":stable", ":latest", ":main", ":v1"], answer: 1, explanation: "Tag göstərilmədikdə defolt olaraq :latest istifadə olunur." },
  { q: "docker search zamanı yalnız rəsmi image-ləri görmək üçün hansı filtr uyğundur?", options: ["--filter is-official=true", "--official-only", "--verified", "--safe"], answer: 0, explanation: "is-official=true filtri Docker Hub-dakı rəsmi image-ləri ayırır." },
  { q: "İki fərqli image eyni əsas layer-i paylaşırsa Docker nə edir?", options: ["İki dəfə yükləyir", "Yalnız bir dəfə yükləyib paylaşır", "Xəta verir", "Birini silir"], answer: 1, explanation: "Layer-lər məzmununa görə paylaşıldığı üçün disk və internet trafikinə qənaət olunur." },
  { q: "Production mühitində niyə :latest əvəzinə konkret versiya tag-ı seçilir?", options: ["Daha rənglidir", "Dəyişməz və proqnozlaşdırılan davranış üçün", "Daha az port işlədir", "Login tələb etmir"], answer: 1, explanation: ":latest zamanla yenilənib gözlənilməz fərqlər yarada bilər." },
  { q: "Çoxplatformalı image-dən konkret arxitekturanı yükləmək üçün hansı flag işlədilir?", options: ["--arch", "--platform", "--cpu", "--os-only"], answer: 1, explanation: "Məsələn: docker pull --platform linux/amd64 alpine." }
];

window.DockerGuide.quizzes[6] = [
  { q: "Hansı komanda image-in hər layer-inin əmrini və ölçüsünü göstərir?", options: ["docker image ls", "docker image history", "docker image tag", "docker image pull"], answer: 1, explanation: "docker image history qat-qat ölçüləri və yaradan komandaları çıxarır." },
  { q: "docker image ls komandasının qısa alias-ı hansıdır?", options: ["docker list", "docker images", "docker imgs", "docker ls"], answer: 1, explanation: "docker images birbaşa docker image ls-in qısa formasıdır." },
  { q: "docker image history çıxışında uzun əmrlərin kəsilməməsi üçün hansı flag yazılır?", options: ["--full", "--no-trunc", "--expand", "--all"], answer: 1, explanation: "--no-trunc uzun ID və CREATED BY sətirlərini tam göstərir." },
  { q: "Adsız (<none>) dangling image-ləri siyahılamaq üçün filtr hansıdır?", options: ["-f dangling=true", "-f empty=true", "-f old=true", "-f dead=true"], answer: 0, explanation: "dangling=true etiketini itirmiş və istifadəsiz layer-ləri süzür." },
  { q: "Image-in OS/Architecture məlumatını görmək üçün ən uyğun komanda hansıdır?", options: ["docker image rm", "docker image inspect", "docker image push", "docker image prune"], answer: 1, explanation: "inspect JSON metadata qaytarır və --format ilə sahələri çıxara bilir." }
];

window.DockerGuide.quizzes[7] = [
  { q: "docker tag əmri diskdə image-in tam ikinci nüsxəsini yaradırmı?", options: ["Bəli, ikiqat yer tutur", "Xeyr, eyni image ID-yə yeni etiket bağlayır", "Yalnız Linux-da bəli", "Yalnız push-dan sonra"], answer: 1, explanation: "tag sadəcə pointer/etiket yaradır, əlavə yer tutmur." },
  { q: "CI/CD və terminalda parolu tarixçəyə salmadan login olmaq üçün hansı flag işlədilir?", options: ["--password-stdin", "--pass-open", "--save-pass", "--quiet"], answer: 0, explanation: "--password-stdin parolu standart girişdən təhlükəsiz oxuyur." },
  { q: "docker push etməzdən əvvəl hansı addım adətən tələb olunur?", options: ["docker stop", "docker login", "docker export", "docker prune"], answer: 1, explanation: "Özəl və ya öz Docker Hub repozitoriyana yazmaq üçün autentifikasiya lazımdır." },
  { q: "Paylaşılan serverdə iş bitəndən sonra giriş məlumatını silmək üçün hansı komanda işlədilir?", options: ["docker exit", "docker logout", "docker clear", "docker lock"], answer: 1, explanation: "docker logout saxlanılmış registry kredensiallarını silir." },
  { q: "docker push zamanı -a (--all-tags) flag-ı nə edir?", options: ["Bütün serverləri yeniləyir", "Repozitoriyadakı bütün tag-ları göndərir", "Bütün container-ləri dayandırır", "Avtomatik silir"], answer: 1, explanation: "-a bir repozitoriyaya aid bütün tag-ları birlikdə yükləyir." }
];

window.DockerGuide.quizzes[8] = [
  { q: "Offline serverə image-i bütün layer-ləri və tag-ları ilə daşımaq üçün hansı cütlük işlədilir?", options: ["export / import", "save / load", "copy / paste", "push / pull"], answer: 1, explanation: "docker save və docker load image tarixçəsini və tag-larını tam qoruyur." },
  { q: "docker export nə üzərində işləyir?", options: ["Image", "Container fayl sistemi", "Volume", "Network"], answer: 1, explanation: "export container fayl sistemini tək düz tar arxivi kimi çıxarır." },
  { q: "docker save və docker export zamanı çıxışı fayla yazmaq üçün hansı flag işlədilir?", options: ["-o, --output", "-f, --file", "-w, --write", "-s, --save"], answer: 0, explanation: "-o fayl.tar yazmasan binary çıxış STDOUT-a gedər." },
  { q: "docker load zamanı arxivi fayldan oxumaq üçün hansı flag istifadə olunur?", options: ["-i, --input", "-r, --read", "-l, --load", "-d, --dir"], answer: 0, explanation: "Məsələn: docker load -i alpine.tar." },
  { q: "import olunmuş arxivdə Dockerfile instruksiyası (məs. CMD) tətbiq etmək üçün hansı flag var?", options: ["-c, --change", "-m, --make", "-t, --tag", "-x, --exec"], answer: 0, explanation: "-c (--change) yeni tək layer-li image-ə CMD, ENV, WORKDIR əlavə edə bilər." }
];

window.DockerGuide.quizzes[9] = [
  { q: "docker image rm komandasının qısa alias-ı hansıdır?", options: ["docker rm", "docker rmi", "docker del", "docker erase"], answer: 1, explanation: "docker rmi image silir; docker rm isə container silir." },
  { q: "Defolt docker image prune (flag-sız) hansı image-ləri silir?", options: ["Bütün image-ləri", "Yalnız dangling (tagsız) image-ləri", "Yalnız alpine image-lərini", "Yalnız 1 GB-dan böyükləri"], answer: 1, explanation: "Defolt prune təhlükəsizdir — yalnız adsız/dangling image-ləri təmizləyir." },
  { q: "docker image prune -a hansı əlavə effekti yaradır?", options: ["Heç nə dəyişmir", "Container-i olmayan bütün istifadəsiz image-ləri silir", "Volume-ları silir", "Şəbəkələri silir"], answer: 1, explanation: "-a (--all) tag-ı olsa belə istifadəsiz bütün image-ləri silir." },
  { q: "Stopped (exited) container bir image-dən istifadə edirsə həmin image silinirmi?", options: ["Bəli, həmişə", "Xeyr, əvvəl container silinməlidir", "Yalnız Windows-da", "Yalnız reboot-dan sonra"], answer: 1, explanation: "Docker təhlükəsizlik üçün istifadə olunan image-in silinməsini bloklayır." },
  { q: "Hansı flag təsdiq sualını [y/N] ötürüb birbaşa silir?", options: ["-q", "-f (--force)", "-d", "-v"], answer: 1, explanation: "-f təsdiq gözləmədən icra etdiyi üçün diqqətli istifadə edilməlidir." }
];

window.DockerGuide.quizzes[10] = [
  {
    q: "docker run komandası əslində hansı iki komandanın birləşməsidir?",
    options: [
      "docker pull və docker stop",
      "docker create və docker start",
      "docker build və docker push",
      "docker init və docker exec"
    ],
    answer: 1,
    explanation: "docker run əvvəlcə docker create ilə container-i yaradır (created), sonra docker start ilə işə salır (running)."
  },
  {
    q: "docker run -d -p 8080:80 nginx:alpine komandasında 8080 hansı portdur?",
    options: [
      "Container-in daxili portu",
      "Docker Hub registry portu",
      "Host kompüterdəki port",
      "Image layer nömrəsi"
    ],
    answer: 2,
    explanation: "-p flag-ında format həmişə host:container kimidir. Ona görə 8080 host portudur, 80 isə container-in daxili portudur."
  },
  {
    q: "Container-i arxa planda (terminalı bloklamadan) işə salmaq üçün hansı flag istifadə olunur?",
    options: [
      "-d (--detach)",
      "-i (--interactive)",
      "--rm",
      "--name"
    ],
    answer: 0,
    explanation: "-d (--detach) container-i arxa planda işlədir və container ID-ni qaytarır."
  },
  {
    q: "Sınaq məqsədli container dayanan kimi avtomatik silinsin deyə hansı flag əlavə edilir?",
    options: [
      "-a",
      "-t",
      "--name",
      "--rm"
    ],
    answer: 3,
    explanation: "--rm container exited vəziyyətinə düşən kimi onu avtomatik təmizləyir və diskdə artıq yer qalmır."
  },
  {
    q: "docker create ilə yaradılmış, amma hələ start edilməmiş container hansı vəziyyətdə olur?",
    options: [
      "running",
      "paused",
      "created",
      "deleted"
    ],
    answer: 2,
    explanation: "docker create container-i yalnız hazırlayır və created vəziyyətində saxlayır; işə salmaq üçün docker start lazımdır."
  }
];

window.DockerGuide.quizzes[11] = [
  { q: "docker stop əvvəlcə əsas prosesə hansı siqnalı göndərir?", options: ["SIGKILL", "SIGTERM", "SIGSTOP", "SIGHUP"], answer: 1, explanation: "stop nəzakətli dayanma üçün SIGTERM göndərir; timeout bitəndə SIGKILL." },
  { q: "docker stop zamanı defolt gözləmə müddəti (timeout) neçə saniyədir?", options: ["3", "10", "30", "60"], answer: 1, explanation: "Defolt -t/--timeout dəyəri 10 saniyədir." },
  { q: "docker kill defolt olaraq hansı siqnalı göndərir?", options: ["SIGTERM", "SIGINT", "SIGKILL", "SIGUSR1"], answer: 2, explanation: "kill gözləmədən dərhal SIGKILL göndərir." },
  { q: "docker stop zamanı gözləməni 30 saniyə etmək üçün hansı flag yazılır?", options: ["-w 30", "-t 30", "-s 30", "-d 30"], answer: 1, explanation: "-t 30 (--timeout 30) SIGKILL-dən əvvəl 30 saniyə gözləyir." },
  { q: "docker restart hansı iki əməliyyatın ardıcıllığıdır?", options: ["kill + rm", "stop + start", "pause + unpause", "pull + run"], answer: 1, explanation: "restart əvvəl stop, sonra start edir." }
];

window.DockerGuide.quizzes[12] = [
  { q: "docker pause zamanı container prosesləri nə olur?", options: ["Silinir", "RAM-da qalıb CPU-dan dondurulur", "Diskə zip edilir", "Restart olunur"], answer: 1, explanation: "cgroups freezer prosesləri yaddaşda saxlayıb CPU icrasını dondurur." },
  { q: "Dondurulmuş container-i davam etdirən komanda hansıdır?", options: ["docker resume", "docker unpause", "docker wake", "docker play"], answer: 1, explanation: "docker unpause prosesləri eyni nöqtədən davam etdirir." },
  { q: "docker wait komandası nəyi çap edir?", options: ["IP ünvanını", "Logları", "Container-in exit kodunu", "Image ölçüsünü"], answer: 2, explanation: "wait container bitənə qədər bloklanır və sonra exit code qaytarır." },
  { q: "docker wait çıxışı 0 olarsa bu nə deməkdir?", options: ["Xəta baş verdi", "Proses uğurla bitdi", "Container paused-dir", "Port bağlıdır"], answer: 1, explanation: "Unix/Linux-da 0 exit kodu uğurlu bitişi bildirir." },
  { q: "RAM boşaltmaq üçün docker pause uyğundurmu?", options: ["Bəli", "Xeyr, RAM boşaltmır", "Yalnız alpine-da", "Yalnız -f ilə"], answer: 1, explanation: "pause yalnız CPU-nu dondurur; RAM-ı boşaltmaq üçün stop lazımdır." }
];

window.DockerGuide.quizzes[13] = [
  { q: "Dayanmış (stopped) container-ləri də görmək üçün hansı flag yazılır?", options: ["docker ps -a", "docker ps -d", "docker ps -r", "docker ps -x"], answer: 0, explanation: "-a (--all) bütün vəziyyətlərdəki container-ləri göstərir." },
  { q: "Container-i silib yaratmadan restart siyasətini dəyişən komanda hansıdır?", options: ["docker edit", "docker update", "docker change", "docker patch"], answer: 1, explanation: "docker update --restart unless-stopped web." },
  { q: "İşləyən container-i məcburi silən flag hansıdır?", options: ["-r", "-f (--force)", "-q", "-a"], answer: 1, explanation: "docker rm -f işləyən container-ə SIGKILL vurub silir." },
  { q: "docker container prune hansı container-ləri silir?", options: ["Bütün işləyənləri", "Yalnız dayanmış (stopped) container-ləri", "Yalnız adları olmayanları", "Heç birini"], answer: 1, explanation: "İşləyən container-lərə toxunmur." },
  { q: "Container-in adını dəyişən komanda hansıdır?", options: ["docker mv", "docker rename", "docker tag", "docker alias"], answer: 1, explanation: "docker rename köhnə_ad yeni_ad." }
];

window.DockerGuide.quizzes[14] = [
  { q: "docker diff çıxışında 'A', 'C', 'D' hərfləri nəyi bildirir?", options: ["All, Clear, Done", "Added, Changed, Deleted", "App, Config, Data", "Archive, Copy, Drop"], answer: 1, explanation: "A=Added, C=Changed, D=Deleted." },
  { q: "Host ilə container arasında fayl kopyalamaq üçün hansı komanda işlədilir?", options: ["docker copy", "docker cp", "docker scp", "docker mv"], answer: 1, explanation: "docker cp ./file web:/path." },
  { q: "docker commit nə edir?", options: ["Git-ə push edir", "Container-dən yeni image yaradır", "Logları silir", "Volume yaradır"], answer: 1, explanation: "Container-in cari qatını yeni image kimi yadda saxlayır." },
  { q: "Real layihələrdə niyə commit yerinə Dockerfile seçilir?", options: ["Dockerfile daha sürətli silinir", "Təkrarlanabilirlik və versiya nəzarəti üçün", "commit ödənişlidir", "Dockerfile yalnız Windows-dadır"], answer: 1, explanation: "Dockerfile Git-də saxlanır və hər dəfə eyni image-i yaradır." },
  { q: "docker cp zamanı container yolunu necə göstəririk?", options: ["web/yol", "web:/yol", "web->/yol", "web@/yol"], answer: 1, explanation: "CONTAINER_ADI:/yol iki nöqtə ilə ayrılır." }
];

window.DockerGuide.quizzes[15] = [
  { q: "docker logs komandası hansı çıxış axınlarını göstərir?", options: ["Yalnız faylları", "STDOUT və STDERR", "Yalnız kernel loglarını", "Brauzer konsolunu"], answer: 1, explanation: "Container prosesinin STDOUT/STDERR çıxışı docker logs ilə oxunur." },
  { q: "Yeni gələn log sətirlərini canlı izləmək üçün hansı flag yazılır?", options: ["-l", "-f (--follow)", "-w", "-c"], answer: 1, explanation: "docker logs -f web." },
  { q: "Yalnız son 20 log sətrini göstərən seçim hansıdır?", options: ["--last 20", "--tail 20", "--end 20", "--lines 20"], answer: 1, explanation: "--tail 20 sondan 20 sətir çıxarır." },
  { q: "docker logs -f zamanı Ctrl+C basanda nə baş verir?", options: ["Container dayanır", "Yalnız log izləməsi bağlanır", "Image silinir", "Loglar təmizlənir"], answer: 1, explanation: "Container arxa planda işləməyə davam edir." },
  { q: "Log sətirlərinin əvvəlinə vaxt möhürü əlavə edən flag hansıdır?", options: ["-t (--timestamps)", "-d", "-v", "-u"], answer: 0, explanation: "-t ISO vaxt möhürü əlavə edir." }
];

window.DockerGuide.quizzes[16] = [
  { q: "İşləyən container-in içində yeni shell açmaq üçün hansı komanda təhlükəsizdir?", options: ["docker attach", "docker exec -it", "docker run -it", "docker login"], answer: 1, explanation: "exec əlavə proses açır; çıxanda əsas servis dayanmır." },
  { q: "docker attach niyə risklidir?", options: ["İnternet yeyir", "PID 1-ə qoşulduğu üçün Ctrl+C servisi dayandıra bilər", "Yalnız root üçün işləyir", "Image-i silir"], answer: 1, explanation: "attach əsas prosesin terminalına qoşulur." },
  { q: "Alpine əsaslı container-də adətən hansı shell mövcuddur?", options: ["bash", "sh", "powershell", "zsh"], answer: 1, explanation: "Alpine yüngül olduğu üçün defolt olaraq sh daşıyır." },
  { q: "docker exec zamanı konkret istifadəçi kimi əmr icra edən flag hansıdır?", options: ["-w", "-u (--user)", "-e", "-t"], answer: 1, explanation: "Məsələn: docker exec -u 0 web id." },
  { q: "docker exec zamanı iş qovluğunu seçən flag hansıdır?", options: ["-d", "-w (--workdir)", "-p", "-m"], answer: 1, explanation: "Məsələn: docker exec -w /app api ls." }
];

window.DockerGuide.quizzes[17] = [
  { q: "Container-in IP ünvanı və env ayarlarını JSON formatında hansı komanda verir?", options: ["docker top", "docker inspect", "docker port", "docker wait"], answer: 1, explanation: "docker inspect obyektin tam JSON metadata-sını qaytarır." },
  { q: "docker stats çıxışını axın olmadan tək anlıq görmək üçün hansı flag yazılır?", options: ["--once", "--no-stream", "--single", "--snap"], answer: 1, explanation: "--no-stream bir dəfə ölçüb çıxır." },
  { q: "Container-in daxilində işləyən prosesləri hansı komanda göstərir?", options: ["docker top", "docker ps", "docker info", "docker diff"], answer: 0, explanation: "docker top ps kimi daxili proses siyahısını göstərir." },
  { q: "Host port yönləndirmələrini yoxlayan komanda hansıdır?", options: ["docker net", "docker port", "docker map", "docker bind"], answer: 1, explanation: "docker port web → 80/tcp -> 0.0.0.0:8080." },
  { q: "Daemon-dan canlı start/die/oom hadisələrini izləyən komanda hansıdır?", options: ["docker logs", "docker events", "docker history", "docker trace"], answer: 1, explanation: "docker events real vaxtda sistem hadisələrini yayımlayır." }
];

window.DockerGuide.quizzes[18] = [
  { q: "Dockerfile-da başlanğıc image-i hansı instruksiya təyin edir?", options: ["BASE", "FROM", "START", "USE"], answer: 1, explanation: "Hər Dockerfile mərhələsi FROM ilə başlayır." },
  { q: "Lokal faylları image-ə köçürərkən hansı instruksiya tövsiyə olunur?", options: ["COPY", "ADD", "MOVE", "GET"], answer: 0, explanation: "COPY daha sadə və proqnozlaşdırılandır; ADD tar arxivlərini özbaşına aça bilər." },
  { q: "RUN ilə CMD arasındakı əsas fərq nədir?", options: ["Fərq yoxdur", "RUN build zamanı, CMD container start zamanı işləyir", "CMD build zamanı işləyir", "RUN yalnız Linux üçündür"], answer: 1, explanation: "RUN image layer yaradır; CMD runtime başlanğıc əmrini təyin edir." },
  { q: "Sonrakı instruksiyalar üçün iş qovluğunu təyin edən açar söz hansıdır?", options: ["CD", "DIR", "WORKDIR", "PATH"], answer: 2, explanation: "WORKDIR yoxdursa qovluğu avtomatik yaradır." },
  { q: "docker build -t my-site:1 . əmrində sondakı nöqtə (.) nədir?", options: ["Gizli fayl", "Build context (cari qovluq)", "Tag versiyası", "Şərh"], answer: 1, explanation: "Nöqtə daemon-a göndərilən build context qovluğunu bildirir." }
];

window.DockerGuide.quizzes[19] = [
  { q: "ARG ilə ENV arasındakı əsas fərq nədir?", options: ["Fərq yoxdur", "ARG yalnız build zamanı, ENV runtime zamanı da mövcuddur", "ENV yalnız build zamanı var", "ARG şifrələnir"], answer: 1, explanation: "ARG --build-arg ilə build-də istifadə olunur." },
  { q: "EXPOSE 8080 instruksiyası portu host kompüterdə avtomatik açırmı?", options: ["Bəli", "Xeyr, yalnız sənədləşdirir (-p lazımdır)", "Yalnız TCP üçün bəli", "Yalnız Mac-da"], answer: 1, explanation: "Host-a port açmaq üçün docker run -p 8080:8080 lazımdır." },
  { q: "Təhlükəsizlik üçün container-in root əvəzinə adi istifadəçi ilə işləməsini nə təmin edir?", options: ["OWNER", "USER", "SAFE", "ROLE"], answer: 1, explanation: "USER appuser sonrakı əmrləri qeyri-root icra edir." },
  { q: "Image-ə key=value metadata (məs. müəllif, versiya) əlavə edən instruksiya hansıdır?", options: ["META", "TAG", "LABEL", "INFO"], answer: 2, explanation: "LABEL metadata etiketləri əlavə edir." },
  { q: "Parol və API açarlarını Dockerfile-da ENV ilə yazmaq doğrudurmu?", options: ["Bəli, təhlükəsizdir", "Xeyr, image tarixçəsində görünür", "Yalnız qısa açarlar olar", "Bəli, uppercase olanda"], answer: 1, explanation: "Gizli məlumatlar runtime secret mexanizmi ilə ötürülməlidir." }
];

window.DockerGuide.quizzes[20] = [
  { q: "docker run zamanı sona əlavə arqument yazanda nə əvəzlənir?", options: ["ENTRYPOINT", "CMD", "FROM", "WORKDIR"], answer: 1, explanation: "CMD defolt arqument kimi əvəzlənir, ENTRYPOINT yerində qalır." },
  { q: "HEALTHCHECK əmri 0 exit kodu qaytardıqda status nə olur?", options: ["unhealthy", "healthy", "stopped", "starting"], answer: 1, explanation: "0 = healthy, 1 = unhealthy." },
  { q: "SIGTERM siqnalını düzgün qəbul etmək üçün CMD/ENTRYPOINT hansı formada yazılmalıdır?", options: ["Shell-form", "Exec-form ([\"cmd\", \"arg\"])", "Comment-form", "Env-form"], answer: 1, explanation: "Exec-form əlavə shell yaratmadan birbaşa PID 1 olur." },
  { q: "docker stop zamanı göndərilən defolt siqnalı Dockerfile-da hansı instruksiya dəyişir?", options: ["STOPSIGNAL", "KILLSIGNAL", "EXIT", "SHUTDOWN"], answer: 0, explanation: "Məsələn, Nginx üçün STOPSIGNAL SIGQUIT." },
  { q: "ONBUILD instruksiyası nə vaxt işləyir?", options: ["Container start olanda", "Bu image başqa Dockerfile-da FROM kimi işlədiləndə", "docker ps yazanda", "Heç vaxt"], answer: 1, explanation: "Alt image qurularkən tetikləyici kimi çalışır." }
];

window.DockerGuide.quizzes[21] = [
  { q: "Dockerfile-da bir sətrin cache-i pozulanda nə baş verir?", options: ["Yalnız həmin sətir yenilənir", "Həmin sətir və ondan sonrakı bütün sətirlər yenidən qurulur", "Heç nə dəyişmir", "Build ləğv olunur"], answer: 1, explanation: "Ona görə az dəyişən addımlar əvvələ qoyulur." },
  { q: ".dockerignore faylının məqsədi nədir?", options: ["Container-i silmək", "Lazımsız və gizli faylları build context-dən çıxarmaq", "Portları bloklamaq", "Logları bağlamaq"], answer: 1, explanation: "node_modules, .git və .env kənarda saxlanılır." },
  { q: "Node.js layihəsində hansı sıra cache üçün daha sürətlidir?", options: ["COPY . . → RUN npm ci", "COPY package*.json ./ → RUN npm ci → COPY . .", "RUN npm ci → COPY package.json", "Fərq etmir"], answer: 1, explanation: "Kod dəyişəndə npm ci yenidən işləməyəcək." },
  { q: "Cache istifadə etmədən sıfırdan build edən flag hansıdır?", options: ["--fresh", "--no-cache", "--clean", "--reset"], answer: 1, explanation: "docker build --no-cache -t app:1 ." },
  { q: "Köhnə build cache-ini təmizləyən komanda hansıdır?", options: ["docker builder prune", "docker cache rm", "docker clear", "docker rm cache"], answer: 0, explanation: "docker builder prune istifadəsiz build cache-i silir." }
];

window.DockerGuide.quizzes[22] = [
  { q: "Multi-stage build-in əsas üstünlüyü nədir?", options: ["Image ölçüsünü kiçildir və SDK/compiler-i kənarda saxlayır", "İnternetsiz işləyir", "Compose-u əvəz edir", "Port açmır"], answer: 0, explanation: "Yalnız yekun binar/dist faylları son image-ə düşür." },
  { q: "Build mərhələsinə ad vermək üçün hansı açar söz işlədilir?", options: ["NAME", "AS", "STAGE", "LABEL"], answer: 1, explanation: "Məsələn: FROM node:20-alpine AS builder." },
  { q: "Əvvəlki mərhələdən hazır faylı son image-ə köçürən sintaksis hansıdır?", options: ["COPY --stage=builder", "COPY --from=builder", "ADD --from=builder", "MOVE --from=builder"], answer: 1, explanation: "COPY --from=builder /app/dist /usr/share/nginx/html." },
  { q: "Yalnız konkret mərhələni (məs. builder) build etmək üçün hansı flag yazılır?", options: ["--stage", "--target", "--only", "--step"], answer: 1, explanation: "docker build --target builder -t app:builder ." },
  { q: "Multi-stage son image-də niyə compiler və dev alətləri olmur?", options: ["Sürətli silindiyi üçün", "Yeni FROM mərhələsində yalnız nəticə kopyalandığı üçün", "ZIP edildiyi üçün", "Gizlədildiyi üçün"], answer: 1, explanation: "Yalnız COPY --from ilə seçilən fayllar keçir." }
];

window.DockerGuide.quizzes[23] = [
  { q: "Container silindikdə onun daxilindəki yazılan qat (writable layer) nə olur?", options: ["Avtomatik backup edilir", "İtir (silinir)", "Volume-a çevrilir", "Image-ə yazılır"], answer: 1, explanation: "Qalıcı data üçün named volume və ya bind mount lazımdır." },
  { q: "Database məlumatlarını saxlamaq üçün ən tövsiyə olunan üsul hansıdır?", options: ["Named volume", "tmpfs", "docker cp", "Container layer"], answer: 0, explanation: "Named volume Docker tərəfindən idarə olunur və container silinsə də qalır." },
  { q: "Named volume yaratmaq üçün hansı komanda işlədilir?", options: ["docker vol new", "docker volume create", "docker make volume", "docker storage add"], answer: 1, explanation: "docker volume create pgdata." },
  { q: "docker volume prune -a nəyi silir?", options: ["Yalnız işləyən volume-ları", "İstifadəsiz bütün volume-ları (named daxil)", "Yalnız image-ləri", "Heç nəyi"], answer: 1, explanation: "-a istifadəsiz named volume-ları da geri qaytarılmadan silir." },
  { q: "Volume-un diskdəki mountpoint yolunu hansı komanda göstərir?", options: ["docker volume inspect", "docker volume ls", "docker volume path", "docker volume info"], answer: 0, explanation: "inspect JSON daxilində Mountpoint yolunu verir." }
];

window.DockerGuide.quizzes[24] = [
  { q: "Yalnız RAM yaddaşında işləyən və diskə heç nə yazmayan saxlama növü hansıdır?", options: ["Named volume", "Bind mount", "tmpfs", "Image layer"], answer: 2, explanation: "tmpfs müvəqqəti və sürətli RAM fayl sistemidir." },
  { q: "Lokal kod redaktəsi (host faylı → container) üçün hansı mount uyğundur?", options: ["Bind mount", "tmpfs", "docker save", "docker export"], answer: 0, explanation: "Bind mount host qovluğunu canlı şəkildə container-ə bağlayır." },
  { q: "--mount sintaksisinin -v-dən əsas üstünlüyü nədir?", options: ["Daha qısadır", "Açıqdır və mövcud olmayan host qovluğunda xəta verir", "Yalnız root üçün işləyir", "Şəbəkə yaradır"], answer: 1, explanation: "--mount daha etibarlı və oxunaqlıdır." },
  { q: "Mount-u yalnız oxuma (read-only) rejimində qoşmaq üçün nə yazılır?", options: [":rw", ":ro (və ya ,readonly)", ":lock", ":safe"], answer: 1, explanation: "Məsələn: -v $(pwd)/site:/usr/share/nginx/html:ro." },
  { q: "Host yolu kimi ./site yerinə niyə $(pwd)/site (tam yol) yazılır?", options: ["Daha gözəldir", "Docker mütləq (absolute) host yolu tələb edir", "Yalnız Mac-da", "Sürət artır"], answer: 1, explanation: "Nisbi yollar -v zamanı volume adı kimi səhv oxuna bilər." }
];

window.DockerGuide.quizzes[25] = [
  { q: "Container-də şəbəkəni tamamilə söndürən driver hansıdır?", options: ["bridge", "host", "none", "overlay"], answer: 2, explanation: "none driver-i ilə yalnız loopback interfeysi qalır." },
  { q: "Hansı şəbəkə növündə container birbaşa host-un IP və portlarını paylaşır?", options: ["bridge", "host", "none", "macvlan"], answer: 1, explanation: "host rejimində port izolyasiyası ləğv olunur." },
  { q: "Defolt bridge əvəzinə öz yaratdığın bridge şəbəkəsinin əsas üstünlüyü nədir?", options: ["Avtomatik daxili DNS (adla əlaqə)", "İnternet sürəti 10x", "RAM az işlədir", "Port lazım olmur"], answer: 0, explanation: "User-defined bridge container adlarını IP-yə çevirir." },
  { q: "Yeni bridge şəbəkəsi yaratmaq üçün komanda hansıdır?", options: ["docker net add", "docker network create", "docker make net", "docker bridge new"], answer: 1, explanation: "docker network create -d bridge app-net." },
  { q: "docker network prune defolt bridge/host/none şəbəkələrini silirmi?", options: ["Bəli", "Xeyr, yalnız istifadəsiz xüsusi şəbəkələri silir", "Yalnız host-u silir", "Yalnız -f ilə"], answer: 1, explanation: "Defolt şəbəkələrə toxunmur." }
];

window.DockerGuide.quizzes[26] = [
  { q: "Eyni user-defined bridge şəbəkəsində iki container bir-birini necə tapır?", options: ["Yalnız host IP ilə", "Container adı (DNS) ilə", "MAC ünvanla", "docker cp ilə"], answer: 1, explanation: "Daxili Docker DNS container adlarını avtomatik həll edir." },
  { q: "İşləyən container-i yenidən yaratmadan başqa şəbəkəyə qoşan komanda hansıdır?", options: ["docker network connect", "docker network attach", "docker net join", "docker link"], answer: 0, explanation: "docker network connect mynet web." },
  { q: "Container-i şəbəkədən ayıran komanda hansıdır?", options: ["docker network drop", "docker network disconnect", "docker network unlink", "docker stop"], answer: 1, explanation: "disconnect container-i dayandırmadan şəbəkədən ayırır." },
  { q: "Eyni şəbəkədəki web və db container-lərinin bir-biri ilə danışması üçün -p lazımdırmı?", options: ["Bəli, həmişə", "Xeyr, -p yalnız host/xarici giriş üçündür", "Yalnız UDP üçün", "Yalnız root-da"], answer: 1, explanation: "Daxili şəbəkədə container-lər bütün portlarda birbaşa danışır." },
  { q: "docker network connect zamanı əlavə DNS adı vermək üçün hansı flag yazılır?", options: ["--name", "--alias", "--dns", "--host"], answer: 1, explanation: "--alias cache mynet redis1." }
];

window.DockerGuide.quizzes[27] = [
  { q: "compose.yaml faylını yoxlayıb son birləşmiş konfiqurasiyanı göstərən komanda hansıdır?", options: ["docker compose lint", "docker compose config", "docker compose check", "docker compose test"], answer: 1, explanation: "config YAML sintaksisini və dəyişənləri yoxlayır." },
  { q: "Compose servislərini arxa planda qaldıran komanda hansıdır?", options: ["docker compose start -d", "docker compose up -d", "docker compose run", "docker compose go"], answer: 1, explanation: "up -d yaradıb arxa planda işə salır." },
  { q: "Adi docker compose down komandası named volume-ları silirmi?", options: ["Bəli, həmişə", "Xeyr, silmək üçün -v lazımdır", "Yalnız db volume-unu", "Yalnız 2-ci dəfə"], answer: 1, explanation: "down -v datanı da sildiyi üçün diqqət tələb edir." },
  { q: "YAML fayllarında girinti (indentation) üçün nə işlədilməlidir?", options: ["Tab", "Boşluq (adətən 2 space)", "Nöqtə", "Vergül"], answer: 1, explanation: "YAML Tab simvolunu qəbul etmir." },
  { q: "Compose layihəsindəki servislərin statusunu hansı komanda göstərir?", options: ["docker compose ls", "docker compose ps", "docker compose status", "docker compose show"], answer: 1, explanation: "ps cari layihənin container-lərini göstərir." }
];

window.DockerGuide.quizzes[28] = [
  { q: "Compose-da yalnız api servisinin logunu canlı izləmək üçün hansı komanda yazılır?", options: ["docker compose logs -f api", "docker logs api", "docker compose tail api", "docker api logs"], answer: 0, explanation: "Compose əmrləri birbaşa servis adı ilə işləyir." },
  { q: "docker compose exec ilə docker compose run fərqi nədir?", options: ["Fərq yoxdur", "exec işləyən servisə girir, run birdəfəlik yeni container açır", "run daha sürətlidir", "exec image silir"], answer: 1, explanation: "Test və migration üçün docker compose run --rm uyğundur." },
  { q: "docker compose run bitən kimi müvəqqəti container-i silən flag hansıdır?", options: ["--clean", "--rm", "-d", "-f"], answer: 1, explanation: "--rm qalıq saxlamır." },
  { q: "Compose faylı başqa qovluqdadırsa hansı flag ilə göstərilir?", options: ["-f", "-p", "-d", "-c"], answer: 0, explanation: "docker compose -f /path/compose.yaml up -d." },
  { q: "Compose-da tək servisi yenidən build etmək üçün hansı əmr işlədilir?", options: ["docker compose build api", "docker compose make api", "docker compose rebuild", "docker compose pull api"], answer: 0, explanation: "Sonda servis adını yazmaq kifayətdir." }
];

window.DockerGuide.quizzes[29] = [
  { q: "API servisinin DB hazır olmadan başlamaması üçün depends_on ilə nə birləşdirilir?", options: ["restart: always", "condition: service_healthy + healthcheck", "profiles", "volumes"], answer: 1, explanation: "healthcheck DB-nin sorğu qəbul etdiyini təsdiqləyir." },
  { q: "Compose secrets container daxilində adətən harada mount olunur?", options: ["/etc/env", "/run/secrets/<ad>", "/tmp/pass", "/root/keys"], answer: 1, explanation: "Həssas məlumatlar /run/secrets/ altında fayl kimi verilir." },
  { q: "Optional debug/adminer servislərini defolt olaraq qaldırmamaq üçün nə istifadə olunur?", options: ["profiles", "networks", "labels", "args"], answer: 0, explanation: "--profile debug verilmədikdə işləmir." },
  { q: "Kod dəyişəndə avtomatik sync/rebuild edən Compose komandası hansıdır?", options: ["docker compose watch", "docker compose live", "docker compose auto", "docker compose sync"], answer: 0, explanation: "compose watch inkişaf zamanı iş axınını sürətləndirir." },
  { q: "Secret faylını (məs. db_password.txt) Git-ə əlavə etmək olarmı?", options: ["Bəli", "Xeyr, .gitignore-a salınmalıdır", "Yalnız public repoya", "Yalnız compose-da"], answer: 1, explanation: "Parollar versiya nəzarətində saxlanmamalıdır." }
];

window.DockerGuide.quizzes[30] = [
  { q: "Apple Silicon (M1–M4) və AWS Graviton serverləri hansı arxitekturadır?", options: ["linux/amd64", "linux/arm64", "i386", "mips"], answer: 1, explanation: "ARM64 prosessorları linux/arm64 platformasını işlədir." },
  { q: "Buildx-də çoxplatformalı build üçün hansı flag istifadə olunur?", options: ["--arch", "--platform", "--cpu", "--multi"], answer: 1, explanation: "--platform linux/amd64,linux/arm64." },
  { q: "Image-i yükləmədən onun dəstəklədiyi platformaları yoxlayan komanda hansıdır?", options: ["docker buildx imagetools inspect", "docker ps -a", "docker image history", "docker pull -q"], answer: 0, explanation: "imagetools inspect manifest siyahısını göstərir." },
  { q: "Çoxplatformalı build nəticəsini birbaşa registry-yə göndərən flag hansıdır?", options: ["--load", "--push", "--save", "--export"], answer: 1, explanation: "--load yalnız tək platforma üçündür; çoxplatforma üçün --push." },
  { q: "Yeni Buildx builder yaradıb dərhal aktiv edən flag hansıdır?", options: ["--active", "--use", "--default", "--start"], answer: 1, explanation: "docker buildx create --name multi --use." }
];

window.DockerGuide.quizzes[31] = [
  { q: "Tək Docker CLI ilə həm lokal, həm uzaq SSH serveri idarə etmək üçün nə işlədilir?", options: ["docker context", "docker switch", "docker remote", "docker jump"], answer: 0, explanation: "context müxtəlif daemon endpoint-ləri arasında keçid edir." },
  { q: "Cari aktiv Docker context adını göstərən komanda hansıdır?", options: ["docker context show", "docker context who", "docker context pwd", "docker context id"], answer: 0, explanation: "show aktiv context-i, ls isə hamısını göstərir." },
  { q: "Uzaq server context-i ilə iş bitəndə lokal mühitə qayıtmaq üçün nə yazılır?", options: ["docker context back", "docker context use default", "docker context exit", "docker logout"], answer: 1, explanation: "use default lokal socket-ə qaytarır." },
  { q: "Xarici volume/network driver-lərini idarə edən komanda qrupu hansıdır?", options: ["docker addon", "docker plugin", "docker ext", "docker mod"], answer: 1, explanation: "docker plugin ls quraşdırılmış plugin-ləri göstərir." },
  { q: "Image imzalama (Content Trust) ilə bağlı CLI komandası hansıdır?", options: ["docker sign", "docker trust", "docker lock", "docker cert"], answer: 1, explanation: "docker trust image imzalarını idarə edir." }
];

window.DockerGuide.quizzes[32] = [
  { q: "Image-dəki CVE təhlükəsizlik zəifliklərini analiz edən rəsmi alət hansıdır?", options: ["docker scan-x", "docker scout", "docker audit", "docker guard"], answer: 1, explanation: "docker scout cves və quickview zəiflik hesabatı verir." },
  { q: "Layihə qovluğunda hazır Dockerfile və compose.yaml yaradan komanda hansıdır?", options: ["docker init", "docker new", "docker setup", "docker gen"], answer: 0, explanation: "docker init dili tanıyıb başlanğıc konfiq fayllarını yaradır." },
  { q: "İçində shell olmayan minimal container-də diaqnostika açan alət hansıdır?", options: ["docker exec", "docker debug", "docker shell", "docker open"], answer: 1, explanation: "docker debug əlavə alət çantası ilə debug shell açır." },
  { q: "docker scout quickview nə göstərir?", options: ["Image-in CPU yükünü", "Zəifliklərin qısa ümumi icmalını", "Container IP-sini", "Docker versiyasını"], answer: 1, explanation: "CRITICAL/HIGH/MEDIUM/LOW zəiflik icmalını verir." },
  { q: "Yeni alətlərin sistemdə mövcudluğunu ən sürətli necə yoxlamaq olar?", options: ["docker <alət> --help", "OS yenidən qurmaqla", "docker ps ilə", "Təxmin etməklə"], answer: 0, explanation: "Məsələn: docker scout --help." }
];

window.DockerGuide.quizzes[33] = [
  { q: "Docker Swarm-da cluster vəziyyətini idarə edən node rolu hansıdır?", options: ["Worker", "Manager", "Client", "Proxy"], answer: 1, explanation: "Manager node-lar task-ları bölür və cluster vəziyyətini saxlayır." },
  { q: "Tək node-lu Swarm cluster başlatmaq üçün hansı komanda yazılır?", options: ["docker swarm start", "docker swarm init", "docker cluster up", "docker node init"], answer: 1, explanation: "docker swarm init cari node-u Manager edir." },
  { q: "docker node ls komandası hansı node-da işləyir?", options: ["Yalnız Manager", "Yalnız Worker", "İstənilən container-də", "Docker Hub-da"], answer: 0, explanation: "İdarəetmə əmrləri Manager node tələb edir." },
  { q: "Son Manager node-u Swarm rejimindən çıxarmaq üçün hansı flag lazımdır?", options: ["--quit", "--force", "--rm", "--stop"], answer: 1, explanation: "docker swarm leave --force." },
  { q: "Yeni serveri Swarm-a qoşmaq üçün hansı komanda işlədilir?", options: ["docker swarm add", "docker swarm join", "docker node connect", "docker cluster link"], answer: 1, explanation: "join komandası token və Manager IP:2377 ilə icra olunur." }
];

window.DockerGuide.quizzes[34] = [
  { q: "Swarm-da servisin 3 nüsxəsini işlətmək üçün hansı flag yazılır?", options: ["--count 3", "--replicas 3", "--scale 3", "--nodes 3"], answer: 1, explanation: "docker service create --replicas 3 ..." },
  { q: "Mövcud servisin replika sayını canlı 5-ə qaldıran komanda hansıdır?", options: ["docker service grow web 5", "docker service scale web=5", "docker service add web 5", "docker update web 5"], answer: 1, explanation: "service scale fasiləsiz miqyaslayır." },
  { q: "Compose faylını Swarm-a yayımlayan komanda hansıdır?", options: ["docker stack deploy -c compose.yaml ad", "docker swarm up", "docker compose swarm", "docker stack push"], answer: 0, explanation: "stack deploy compose faylından Swarm servisləri yaradır." },
  { q: "docker stack deploy image build edirmi?", options: ["Bəli", "Xeyr, hazır image tələb edir", "Yalnız Linux-da", "Yalnız --build ilə"], answer: 1, explanation: "Stack əvvəlcədən build və push olunmuş image istifadə edir." },
  { q: "Bir servisin bütün task/replikalarını hansı komanda göstərir?", options: ["docker service ps <ad>", "docker ps -r", "docker stack top", "docker node ps"], answer: 0, explanation: "service ps replikaların statusunu və hansı node-da olduğunu göstərir." }
];

window.DockerGuide.quizzes[35] = [
  { q: "Swarm secret container daxilində harada fayl kimi mount olunur?", options: ["/etc/secret", "/run/secrets/<ad>", "/tmp/keys", "/var/env"], answer: 1, explanation: "Secret RAM (tmpfs) üzərində /run/secrets/<ad> yolunda açılır." },
  { q: "Gizli olmayan konfiqurasiya faylları (məs. nginx.conf) üçün Swarm obyekti hansıdır?", options: ["docker secret", "docker config", "docker env", "docker vault"], answer: 1, explanation: "docker config gizli olmayan fayllar üçündür." },
  { q: "Secret yaradarkən echo yerinə niyə printf tövsiyə olunur?", options: ["Daha sürətlidir", "Sonunda əlavə \\n simvolu buraxmamaq üçün", "Şifrələmə güclüdür", "Windows üçün"], answer: 1, explanation: "printf parolu dəqiq olduğu kimi STDIN-ə ötürür." },
  { q: "docker secret inspect secret-in açıq mətn dəyərini göstərirmi?", options: ["Bəli", "Xeyr, yalnız metadata göstərir", "Yalnız root-a", "Yalnız --raw ilə"], answer: 1, explanation: "Təhlükəsizlik üçün dəyər gizli qalır." },
  { q: "Secret-i servisə qoşmaq üçün hansı flag yazılır?", options: ["--env-secret", "--secret", "--key", "--pass"], answer: 1, explanation: "docker service create --secret db_pass ..." }
];

window.DockerGuide.quizzes[36] = [
  { q: "Container-in root fayl sistemini dəyişilməz edən flag hansıdır?", options: ["--lock", "--read-only", "--no-write", "--safe"], answer: 1, explanation: "--read-only zərərli fayl yazılmasının qarşısını alır." },
  { q: "Bütün Linux kernel capability-lərini söndürən seçim hansıdır?", options: ["--cap-drop ALL", "--no-caps", "--drop-root", "--sec-off"], answer: 0, explanation: "Sonra yalnız lazım olanı --cap-add ilə açmaq olur." },
  { q: "Container-i qeyri-root istifadəçi ilə işlətmək üçün hansı flag istifadə olunur?", options: ["--owner", "--user 1000:1000", "--non-root", "--uid"], answer: 1, explanation: "--user UID:GID root səlahiyyətini alır." },
  { q: "Prosesin sonradan səlahiyyət yüksəltməsini bloklayan seçim hansıdır?", options: ["--security-opt=no-new-privileges:true", "--no-sudo", "--block-su", "--read-only"], answer: 0, explanation: "Setuid və oxşar mexanizmlərlə privilege escalation-ı bloklayır." },
  { q: "İcazə xətası çıxanda --privileged yazmaq niyə təhlükəlidir?", options: ["Sürəti azaldır", "Host-a tam root səviyyəli çıxış verir", "Image-i böyüdür", "Şəbəkəni kəsir"], answer: 1, explanation: "Əvəzinə yalnız konkret --cap-add seçilməlidir." }
];

window.DockerGuide.quizzes[37] = [
  { q: "Container-ə 256 MB RAM limiti qoyan flag hansıdır?", options: ["--ram 256m", "--memory 256m", "--mem-max 256m", "--limit 256m"], answer: 1, explanation: "-m / --memory yaddaş həddini təyin edir." },
  { q: "Container yaddaş limitini aşanda OOM Killer onu hansı exit kodu ilə dayandırır?", options: ["0", "1", "127", "137"], answer: 3, explanation: "128 + 9 (SIGKILL) = 137." },
  { q: "Fork-bomb hücumlarına qarşı maksimum proses sayını hansı flag məhdudlaşdırır?", options: ["--proc-max", "--pids-limit", "--threads", "--max-ps"], answer: 1, explanation: "--pids-limit container-dəki proses/thread sayını limitləyir." },
  { q: "OOMKilled olub-olmadığını hansı komanda ilə dəqiqləşdiririk?", options: ["docker inspect -f '{{.State.OOMKilled}}' <ad>", "docker ps -a", "docker top <ad>", "docker port <ad>"], answer: 0, explanation: "true olarsa səbəb RAM çatışmazlığıdır." },
  { q: "CPU istifadəsini maksimum yarım nüvəyə məhdudlaşdıran flag hansıdır?", options: ["--cpus 0.5", "--cpu 50", "--cores 0.5", "--cpu-limit 50"], answer: 0, explanation: "--cpus 0.5." }
];

window.DockerGuide.quizzes[38] = [
  { q: "Silməzdən əvvəl Docker obyektlərinin disk istifadəsini göstərən komanda hansıdır?", options: ["docker disk", "docker system df", "docker size", "docker space"], answer: 1, explanation: "system df -v detallı ölçü hesabatı verir." },
  { q: "Defolt docker system prune (flag-sız) named volume-ları silirmi?", options: ["Bəli", "Xeyr, --volumes lazımdır", "Yalnız boş olanları", "Yalnız Linux-da"], answer: 1, explanation: "Named volume-ları qoruyur." },
  { q: "docker system df çıxışında RECLAIMABLE nəyi bildirir?", options: ["İstifadə olunan RAM", "Təmizlənə bilən (geri qazanılacaq) disk sahəsini", "CPU yükünü", "Şəbəkə sürətini"], answer: 1, explanation: "İstifadəsiz obyektlərdən boşalacaq yeri göstərir." },
  { q: "Hansı flag birləşməsi ən risklidir (data itirə bilər)?", options: ["docker system df", "docker system prune -af --volumes", "docker ps -a", "docker image ls"], answer: 1, explanation: "Təsdiqsiz istifadəsiz bütün image və volume-ları silir." },
  { q: "Detallı obyekt ölçülərini görmək üçün system df-ə hansı flag əlavə olunur?", options: ["-a", "-v (--verbose)", "-f", "-q"], answer: 1, explanation: "docker system df -v." }
];

window.DockerGuide.quizzes[39] = [
  { q: "Exited (127) kodu adətən nəyi bildirir?", options: ["Normal bitiş", "Əmr/fayl container içində tapılmadı", "OOM Killer", "Port məşğuldur"], answer: 1, explanation: "127 = command not found." },
  { q: "Exited (143) kodu nə deməkdir?", options: ["SIGTERM ilə dayandırıldı", "İcra icazəsi yoxdur", "Disk dolub", "Şəbəkə xətası"], answer: 0, explanation: "128 + 15 (SIGTERM) = 143." },
  { q: "Problem həlli zamanı ilk 3 addım hansı ardıcıllıqla aparılır?", options: ["rm → pull → run", "ps -a → logs → inspect", "prune → info → stop", "kill → push → build"], answer: 1, explanation: "Əvvəl status, sonra log, sonra metadata yoxlanılır." },
  { q: "Crash loop (təkrarlanan die) hadisələrini canlı tutmaq üçün hansı komanda uyğundur?", options: ["docker events --filter event=die", "docker top", "docker port", "docker tag"], answer: 0, explanation: "Daemon hadisələrində die və exitCode dərhal görünür." },
  { q: "Logs oxumadan container-i dərhal silmək niyə pis vərdişdir?", options: ["Sürəti azaldır", "Xətanın real səbəbini itirirsən", "Port bloklanır", "Image silinir"], answer: 1, explanation: "Diaqnostika məlumatı container silinən kimi itir." }
];

window.DockerGuide.quizzes[40] = [
  { q: "Statik HTML/CSS saytı yayımlamaq üçün ən yüngül standart image hansıdır?", options: ["ubuntu:latest", "nginx:alpine", "node:20", "python:3.12"], answer: 1, explanation: "nginx:alpine həm kiçik, həm sürətlidir." },
  { q: "Nginx container-ində index.html defolt olaraq hansı qovluqda olmalıdır?", options: ["/app", "/usr/share/nginx/html", "/etc/nginx", "/root/site"], answer: 1, explanation: "Rəsmi Nginx image-inin defolt root qovluğudur." },
  { q: "docker build -t my-site:1.0 . əmrində -t nə edir?", options: ["Test edir", "Image-ə ad və tag verir", "Timeout qoyur", "Terminal açır"], answer: 1, explanation: "-t (--tag) image adı və versiyasını təyin edir." },
  { q: "Saytı host-un 8090 portunda yayımlamaq üçün hansı flag yazılır?", options: ["-p 80:8090", "-p 8090:80", "--port 8090", "-d 8090"], answer: 1, explanation: "Solda host portu (8090), sağda container portu (80)." },
  { q: "Server yenidən başlayanda saytın avtomatik qalxması üçün hansı flag əlavə edilir?", options: ["--auto", "--restart unless-stopped", "--keep", "--bg"], answer: 1, explanation: "unless-stopped əl ilə dayandırılmadığı halda avtomatik başlayır." }
];

window.DockerGuide.quizzes[41] = [
  { q: "Compose-da Node.js API container-i PostgreSQL-ə hansı host adı ilə qoşulmalıdır?", options: ["localhost", "db (servis adı)", "127.0.0.1", "0.0.0.0"], answer: 1, explanation: "Compose daxili DNS servis adını IP-yə çevirir." },
  { q: "docker compose down sonrası database datasının qalması üçün nə lazımdır?", options: ["tmpfs", "Named volume", "docker cp", "EXPOSE"], answer: 1, explanation: "Named volume down zamanı qorunur (down -v yazmadıqca)." },
  { q: "API-nin yalnız PostgreSQL hazır olanda başlamasını hansı şərt təmin edir?", options: ["condition: service_healthy", "restart: always", "ports:", "labels:"], answer: 0, explanation: "healthcheck + service_healthy." },
  { q: "API kodu dəyişəndən sonra Compose ilə yenidən build edib qaldırmaq üçün hansı flag yazılır?", options: ["--rebuild", "--build", "--fresh", "--force"], answer: 1, explanation: "docker compose up -d --build." },
  { q: "Database portunu (-p 5432:5432) xarici şəbəkəyə açmamaq niyə düzgündür?", options: ["Daha təhlükəsizdir; API daxili şəbəkədən qoşulur", "Sürət azalır", "Compose icazə vermir", "Volume işləmir"], answer: 0, explanation: "Daxili servislər yalnız daxili şəbəkədə görünməlidir." }
];

window.DockerGuide.quizzes[42] = [
  { q: "Nginx → PHP-FPM → MySQL stack-ində Nginx konfiqində fastcgi_pass necə yazılmalıdır?", options: ["127.0.0.1:9000", "php:9000", "localhost:80", "db:3306"], answer: 1, explanation: "PHP ayrı container olduğu üçün servis adı (php:9000) yazılır." },
  { q: "Üç servisli layihədə xarici dünyaya (host) hansı servis portu açılmalıdır?", options: ["Hamısı", "Yalnız Nginx", "Yalnız MySQL", "Yalnız PHP-FPM"], answer: 1, explanation: "PHP və MySQL daxili şəbəkədə qalır." },
  { q: "502 Bad Gateway xətası çıxanda ilk hansı iki servisin loguna baxmaq lazımdır?", options: ["nginx və php", "db və system", "buildx və swarm", "volume və net"], answer: 0, explanation: "docker compose logs -f --tail 20 nginx php." },
  { q: "MySQL container-inə birbaşa CLI ilə girmək üçün hansı komanda işlədilir?", options: ["docker compose exec db mysql -u root -p", "docker run mysql", "docker db shell", "docker attach db"], answer: 0, explanation: "exec işləyən servisə təhlükəsiz qoşulur." },
  { q: "PHP form kodunda MySQL host ünvanı nə olmalıdır?", options: ["localhost", "db (servis adı)", "nginx", "host.local"], answer: 1, explanation: "Compose DNS servis adı ilə əlaqə yaradır." }
];

window.DockerGuide.quizzes[43] = [
  { q: "GitHub Actions-da GHCR-ə push üçün hansı permission lazımdır?", options: ["issues: read", "packages: write", "wiki: write", "pages: read"], answer: 1, explanation: "GHCR paketinə yazmaq üçün packages: write tələb olunur." },
  { q: "Yalnız :latest tagı push etmək niyə risklidir?", options: ["Image böyüyür", "Rollback etmək çətinləşir", "Build işləmir", "Linux qəbul etmir"], answer: 1, explanation: "Versiya və ya commit SHA tagı da saxlamaq vacibdir." },
  { q: "docker login zamanı parolu tarixçədə göstərməmək üçün hansı flag işlədilir?", options: ["--password-stdin", "--pass-open", "--save-pass", "--no-tty"], answer: 0, explanation: "Token pipe ilə stdin-dən verilir." },
  { q: "Production serverdə tövsiyə edilən CI/CD axını hansıdır?", options: ["Serverdə manual build et", "CI-da build+push et, serverdə yalnız pull+up et", "FTP ilə fayl at", "RAM-da saxla"], answer: 1, explanation: "Server yükü azalır və build təkrarlanabilir olur." },
  { q: "GitHub Actions-da avtomatik yaradılan müvəqqəti registry açarı?", options: ["secrets.GITHUB_TOKEN", "secrets.SSH_PORT", "env.HOME", "env.PATH"], answer: 0, explanation: "Şəxsi parol yazmağa ehtiyac qalmır." }
];

window.DockerGuide.quizzes[44] = [
  { q: "json-file loglarının server diskini doldurmaması üçün hansı iki parametr yazılır?", options: ["max-size və max-file", "min-cpu və min-ram", "port və host", "tag və user"], answer: 0, explanation: "Məsələn, max-size: 10m, max-file: 3." },
  { q: "Container daxilindəki proqram loglarını hara yazmalıdır?", options: ["stdout / stderr", "/var/log/desktop.txt", "USB diskə", "README faylına"], answer: 0, explanation: "Docker log driver onları toplayır və rotate edir." },
  { q: "Son 30 dəqiqənin loglarını göstərən flag hansıdır?", options: ["--since 30m", "--last 30", "--wait 30", "--time 30"], answer: 0, explanation: "docker logs --since 30m api." },
  { q: "docker stats əmrini cron/skript üçün bir dəfəlik çıxışla işlədən flag?", options: ["--no-stream", "--once-only", "--stop", "--json"], answer: 0, explanation: "Anlıq CPU/RAM cədvəli verib bitir." },
  { q: "max-size: 10m və max-file: 3 olduqda maksimum log ölçüsü nə qədərdir?", options: ["10 MB", "30 MB", "3 MB", "Limitsiz"], answer: 1, explanation: "3 fayl × 10 MB = 30 MB." }
];

window.DockerGuide.quizzes[45] = [
  { q: "Production Dockerfile-da container-i root əvəzinə adi istifadəçi ilə işlədən instruksiya?", options: ["USER app", "RUN root", "OWNER app", "LOGIN app"], answer: 0, explanation: "Non-root işlətmək hücum təsirini kəskin azaldır." },
  { q: "Faylları birbaşa non-root sahibliyində kopyalamaq üçün COPY flag-ı?", options: ["--chown=app:app", "--perm=777", "--as=root", "--mode=open"], answer: 0, explanation: "COPY --chown=app:app dist/ ./dist/." },
  { q: "Bütün əlavə Linux kernel hüquqlarını ləğv edən docker run flag-ı?", options: ["--cap-drop ALL", "--no-net", "--rm", "--detach"], answer: 0, explanation: "Yalnız lazım olan hüquqlar --cap-add ilə verilir." },
  { q: "İşləyən container-də aktiv UID-i yoxlamaq üçün komanda?", options: ["docker exec app id", "docker ls id", "docker info uid", "docker top user"], answer: 0, explanation: "uid=0 çıxırsa container hələ root ilə işləyir." },
  { q: "Image-i tam dəyişməz etmək üçün tag əvəzinə nə ilə bərkitmək olar?", options: ["@sha256 digest", ":latest", ":dev", ":nightly"], answer: 0, explanation: "Hər build eyni baytlarla olan baza image-dən qurulur." }
];

window.DockerGuide.quizzes[46] = [
  { q: "Reverse proxy arxasında internetə hansı portlar açılmalıdır?", options: ["Yalnız 80 və 443", "5432 və 3306", "3000 və 9000", "Bütün portlar"], answer: 0, explanation: "API və DB daxili Docker şəbəkəsində gizli qalmalıdır." },
  { q: "Caddy-də HTTPS sertifikatlarını restart-dan sonra qoruyan volume yolu?", options: ["/data", "/tmp", "/etc/hosts", "/var/cache"], answer: 0, explanation: "caddy_data:/data Let's Encrypt rate limitini önləyir." },
  { q: "Caddyfile-də sorğunu daxili api:3000 servisinə ötürən direktiv?", options: ["reverse_proxy api:3000", "forward localhost", "redirect db", "expose 3000"], answer: 0, explanation: "Compose daxili DNS servis adını həll edir." },
  { q: "Konfiq faylını container-ə dəyişilməz (read-only) qoşmaq üçün mount sonluğu?", options: [":ro", ":rw", ":del", ":sys"], answer: 0, explanation: "./Caddyfile:/etc/caddy/Caddyfile:ro." },
  { q: "Reverse proxy arxasında api servisində compose.yaml-da nə olmamalıdır?", options: ["ports: bölməsi (xarici açılış)", "environment:", "networks:", "restart:"], answer: 0, explanation: "Xarici port açılmadan proxy daxili şəbəkədən qoşulur." }
];