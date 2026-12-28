/* Bölmə 10: Swarm — Dərs 33–35 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "swarm",
  title: "Swarm",
  order: 10,
  description: "Docker Swarm cluster, manager/worker, servis/stack, secret və config."
});

window.DockerGuide.lessons.push(
  {
    id: 33,
    slug: "ders-33",
    sectionId: "swarm",
    sectionTitle: "Swarm",
    title: "Cluster",
    readTime: "6 dəq",
    difficulty: "İrəli",
    commands: ["docker swarm init", "docker swarm join", "docker swarm leave", "docker node ls"],
    verifiedWith: "docs.docker.com (Swarm mode)",
    goals: [
      "Manager və worker node rollarını izah edə biləcəksən.",
      "docker swarm init ilə tək node-lu swarm cluster qura biləcəksən.",
      "node ls və swarm leave ilə cluster-i idarə edəcəksən."
    ],
    explanation: [
      "Tək serverdə container işlətmək kifayət etməyəndə (yüksək əlçatanlıq, çox server) orkestrasiya lazımdır. Docker Swarm Docker Engine-in daxilinə quraşdırılmış yüngül orkestrasiya rejimidir.",
      "Manager node-lar cluster vəziyyətini idarə edir və tapşırıqları bölür; worker node-lar isə container-ləri icra edir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Gəmi donanması və kapitan körpüsü",
      body: "Manager node kapitan körpüsüdür (qərar verir, yükü bölür), worker node-lar isə yük daşıyan gəmilərdir."
    },
    visualSteps: [
      { label: "docker swarm init", detail: "İlk node Manager olur və join token yaradır", state: "image" },
      { label: "docker swarm join", detail: "Yeni serverlər Worker kimi qoşulur", state: "created" },
      { label: "docker node ls", detail: "Bütün cluster node-larının statusu görünür", state: "running" }
    ],
    visualCaption: "Mətn izahı: Bir node düşəndə Manager həmin node-dakı replikaları digər sağlam node-lara köçürür.",
    syntax: [
      { label: "init", code: "docker swarm init [--advertise-addr IP]" },
      { label: "join", code: "docker swarm join --token TOKEN MANAGER_IP:2377" },
      { label: "leave", code: "docker swarm leave [--force]" },
      { label: "node ls", code: "docker node ls" }
    ],
    flags: [
      { flag: "--advertise-addr", desc: "Birdən çox şəbəkə interfeysi olanda cluster IP-sini seçir.", example: "docker swarm init --advertise-addr 192.168.1.10" },
      { flag: "--force", desc: "Son manager node-u swarm-dan çıxarmaq üçün tələb olunur.", example: "docker swarm leave --force" }
    ],
    examples: [
      { title: "1. Tək node-lu Swarm başlatmaq", description: "Öyrənmək üçün bir kompüter kifayətdir.", command: "docker swarm init", output: "Swarm initialized: current node (...) is now a manager.", note: "Çıxışda worker qoşmaq üçün hazır docker swarm join əmri verilir." },
      { title: "2. Cluster node-larını yoxlamaq", description: "Status və Manager statusunu göstərir.", command: "docker node ls", output: "ID       HOSTNAME   STATUS   AVAILABILITY   MANAGER STATUS\nabc...*  dev-host   Ready    Active         Leader", note: "node ls yalnız Manager node-da işləyir." },
      { title: "3. Swarm rejimindən çıxmaq", description: "Test bitdikdən sonra adi rejimə qayıtmaq.", command: "docker swarm leave --force", output: "Node left the swarm.", note: "Daxilində işləyən servis varsa dayanacaq." }
    ],
    mistakes: [
      { problem: "Worker node-da docker node ls işlədib xəta almaq", solution: "Cluster idarəetmə əmrləri yalnız Manager node-larda işləyir." }
    ],
    task: {
      title: "Praktik tapşırıq: Tək node-lu swarm qur",
      prompt: "Lokal host-da Swarm rejimini aktivləşdirib node siyahısına baxan iki komandanı yaz.",
      hint: "swarm init və node ls.",
      answer: "docker swarm init\ndocker node ls"
    },
    summary: ["Swarm Docker-in daxili orkestrasiya rejimidir.", "Manager idarə edir, worker icra edir.", "Tək node-lu Swarm test üçün docker swarm init ilə qurulur."]
  },
  {
    id: 34,
    slug: "ders-34",
    sectionId: "swarm",
    sectionTitle: "Swarm",
    title: "Servis və stack",
    readTime: "6 dəq",
    difficulty: "İrəli",
    commands: ["docker service", "docker stack"],
    verifiedWith: "docs.docker.com (Swarm services & stacks)",
    goals: [
      "docker service create ilə çox replikalı servis qaldıra biləcəksən.",
      "service scale ilə replika sayını canlı artırıb azaldacaqsan.",
      "docker stack deploy ilə compose.yaml faylını Swarm-a yayımlayacaqsan."
    ],
    explanation: [
      "Swarm-da ayrı-ayrı docker run yerinə service yaradılır. Sən desired state (məs. 3 replika) deyirsən; Swarm həmin sayın həmişə işləməsini təmin edir.",
      "docker stack isə bir neçə servisi compose.yaml faylı ilə birlikdə Swarm-da yerləşdirir (deploy)."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Növbətçi kassirlər",
      body: "Sən müdirə \"həmişə 3 kassa açıq olsun\" deyirsən. Biri yorulsa (crash), müdir dərhal ehtiyat işçini (yeni replika) onun yerinə qoyur."
    },
    visualSteps: [
      { label: "service create --replicas 3", detail: "3 bərabər container task-ı yaradılır", state: "image" },
      { label: "Ingress load balancing", detail: "Port 8080 trafiki 3 replika arasında bölünür", state: "created" },
      { label: "Node düşəndə bərpa", detail: "Replika sağlam node-da yenidən açılır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Swarm istənilən node-da qəbul etdiyi trafiki routing mesh vasitəsilə aktiv replikalara yönləndirir.",
    syntax: [
      { label: "service", code: "docker service create --name web --replicas 3 -p 8080:80 nginx:alpine" },
      { label: "stack", code: "docker stack deploy -c compose.yaml mystack" }
    ],
    flags: [
      { flag: "--replicas", desc: "Servisin neçə nüsxəsinin (task) işləyəcəyini bildirir.", example: "--replicas 3" },
      { flag: "-c, --compose-file", desc: "stack deploy üçün YAML faylını göstərir.", example: "docker stack deploy -c compose.yaml mystack" }
    ],
    examples: [
      { title: "1. 3 replikalı Nginx servisi yaratmaq", description: "Avtomatik bərpa və yük paylaşımı.", command: "docker service create --name web --replicas 3 -p 8080:80 nginx:alpine", output: "(service ID)", note: "docker service ps web bütün replikaları göstərir." },
      { title: "2. Replika sayını canlı dəyişmək", description: "Heç bir fasilə olmadan miqyaslama.", command: "docker service scale web=5", output: "web scaled to 5", note: "Azaltmaq üçün web=2 yazmaq kifayətdir." },
      { title: "3. Stack yayımlamaq və silmək", description: "Compose faylını Swarm-a deploy etmək.", command: "docker stack deploy -c compose.yaml demo\ndocker stack ls\ndocker stack rm demo", output: "NAME   SERVICES\ndemo   2", note: "docker service rm web tək servisi silir." }
    ],
    mistakes: [
      { problem: "Swarm-da build: bölməsini işlətməyə çalışmaq", solution: "docker stack deploy image build etmir — hazır push edilmiş image tələb edir." }
    ],
    task: {
      title: "Praktik tapşırıq: 3 replika yarat",
      prompt: "nginx:alpine image-i ilə 3 replikalı web servisini 8080:80 portunda yaradan və statusuna baxan iki komanda yaz.",
      hint: "docker service create --replicas 3 və docker service ps web.",
      answer: "docker service create --name web --replicas 3 -p 8080:80 nginx:alpine\ndocker service ps web"
    },
    summary: ["service istənilən replika sayını daima qoruyur.", "service scale replika sayını canlı dəyişir.", "stack deploy compose.yaml ilə çox-servisli Swarm tətbiqi qurur."]
  },
  {
    id: 35,
    slug: "ders-35",
    sectionId: "swarm",
    sectionTitle: "Swarm",
    title: "Secret və config",
    readTime: "6 dəq",
    difficulty: "İrəli",
    commands: ["docker secret", "docker config"],
    verifiedWith: "docs.docker.com (Swarm secrets & configs)",
    goals: [
      "Həssas məlumatlar üçün docker secret (şifrəli saxlanma) istifadə edə biləcəksən.",
      "Gizli olmayan ayar faylları üçün docker config-dən fərqini biləcəksən.",
      "Secret-i servisə /run/secrets/<ad> kimi bağlamağı bacaracaqsan."
    ],
    explanation: [
      "Swarm-da docker secret parol, API açarı və TLS sertifikatları kimi həssas məlumatları Raft logunda şifrəli saxlayır və yalnız icazə verilən servisə /run/secrets/<ad> tmpfs faylı kimi ötürür.",
      "docker config isə gizli olmayan konfiqurasiya fayllarını (məs. nginx.conf) servislərə paylamaq üçündür."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Möhürlü zərf və açıq təlimat",
      body: "secret yalnız səlahiyyətli əməkdaşa verilən möhürlü zərfdir. config isə divara asılan adi iş qaydaları vərəqidir."
    },
    visualSteps: [
      { label: "docker secret create", detail: "Dəyər Manager Raft bazasında şifrələnir", state: "image" },
      { label: "service create --secret", detail: "Yalnız seçilmiş servisə ötürülür", state: "created" },
      { label: "/run/secrets/db_pass", detail: "RAM (tmpfs) üzərində yalnız oxunur fayl", state: "running" }
    ],
    visualCaption: "Mətn izahı: Secret-lər container-in ENV dəyişənlərinə düşmədiyi üçün docker inspect ilə təsadüfən sızmır.",
    syntax: [
      { label: "secret", code: "printf 'my-secret' | docker secret create db_pass -" },
      { label: "attach", code: "docker service create --name db --secret db_pass postgres:16-alpine" },
      { label: "config", code: "docker config create nginx_cfg ./nginx.conf" }
    ],
    flags: [
      { flag: "--secret", desc: "Servisə Swarm secret-i əlavə edir.", example: "--secret db_pass" },
      { flag: "--config", desc: "Servisə Swarm config faylı əlavə edir.", example: "--config nginx_cfg" }
    ],
    examples: [
      { title: "1. Secret yaratmaq və siyahıya baxmaq", description: "STDIN-dən (tarixçəyə düşmədən) yaradılır.", command: "printf 'GucluParol123' | docker secret create db_pass -\ndocker secret ls", output: "ID       NAME      CREATED\nxyz...   db_pass   Less than a second ago", note: "docker secret inspect dəyərin özünü göstərmir." },
      { title: "2. Secret-i servisə vermək", description: "Container içində /run/secrets/db_pass kimi oxunur.", command: "docker service create --name api --secret db_pass nginx:alpine", output: "(service ID)", note: "Yalnız bu servisə mount olunur." },
      { title: "3. Config faylı yaratmaq", description: "Gizli olmayan konfiqurasiya üçün.", command: "docker config create app_cfg ./app.conf\ndocker config ls", output: "ID       NAME      CREATED\nabc...   app_cfg   Less than a second ago", note: "Yeniləmək üçün yeni versiyalı ad yaradılır." }
    ],
    mistakes: [
      { problem: "echo 'parol' ilə yaradanda sonunda yeni sətir (\\n) qalması", solution: "echo əvəzinə printf 'parol' istifadə et ki, əlavə boşluq/sətir düşməsin." }
    ],
    task: {
      title: "Praktik tapşırıq: Secret-i servisə ver",
      prompt: "api_key adlı secret yaradıb onu my-api servisinə bağlayan iki komanda yaz.",
      hint: "printf ... | docker secret create api_key - və service create --secret api_key.",
      answer: "printf 's3cr3t' | docker secret create api_key -\ndocker service create --name my-api --secret api_key nginx:alpine"
    },
    summary: ["secret şifrəli həssas məlumatlar üçündür (/run/secrets/).", "config gizli olmayan fayllar üçündür.", "Sızmanın qarşısını almaq üçün parolu printf ilə STDIN-dən ötür."]
  }
);
