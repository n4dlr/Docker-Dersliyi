/* Bölmə 7: Network — Dərs 25–26 (tam 12 hissəli şablon) */
window.DockerGuide = window.DockerGuide || { sections: [], lessons: [], quizzes: {}, commands: [] };

window.DockerGuide.sections.push({
  id: "network",
  title: "Network",
  order: 7,
  description: "Bridge, host, none şəbəkə növləri, DNS ilə adla əlaqə və port yönləndirməsi."
});

window.DockerGuide.lessons.push(
  {
    id: 25,
    slug: "ders-25",
    sectionId: "network",
    sectionTitle: "Network",
    title: "Şəbəkə növləri",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker network ls", "docker network create", "docker network inspect", "docker network rm", "docker network prune"],
    verifiedWith: "docs.docker.com (Networking)",
    goals: [
      "bridge, host və none şəbəkə driver-lərinin fərqini izah edə biləcəksən.",
      "Öz istifadəçi bridge şəbəkəni yarada və yoxlaya biləcəksən.",
      "İstifadəsiz şəbəkələri prune ilə təmizləyə biləcəksən."
    ],
    explanation: [
      "Docker container-lərin bir-biri və xarici dünya ilə danışması üçün şəbəkə driver-ləri təqdim edir: bridge (defolt, container-ləri virtual kommutatorda birləşdirir), host (container birbaşa host şəbəkəsini paylaşır, port izolyasiyası yoxdur) və none (şəbəkə tam söndürülüb).",
      "Defolt bridge əvəzinə öz yaratdığın user-defined bridge şəbəkəsini işlətmək tövsiyə olunur, çünki o, avtomatik daxili DNS təmin edir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Telefon xətləri",
      body: "bridge — ofis daxili özəl PBX şəbəkəsidir. host — birbaşa əsas şəhər nömrəsini paylaşmaqdır. none — telefon kabelini tam çıxarmaqdır."
    },
    visualSteps: [
      { label: "bridge", detail: "Təcrid olunmuş virtual şəbəkə (user-defined = DNS var)", state: "image" },
      { label: "host", detail: "Container host IP və portlarını birbaşa istifadə edir", state: "created" },
      { label: "none", detail: "Tamamilə oflayn (yalnız loopback 127.0.0.1)", state: "running" }
    ],
    visualCaption: "Mətn izahı: Fərqli user-defined bridge şəbəkələrindəki container-lər bir-birini birbaşa görə bilmir — bu təhlükəsizlik təcrididir.",
    syntax: [
      { label: "ls", code: "docker network ls" },
      { label: "create", code: "docker network create [OPTIONS] NETWORK" },
      { label: "inspect", code: "docker network inspect [OPTIONS] NETWORK" },
      { label: "rm", code: "docker network rm NETWORK" },
      { label: "prune", code: "docker network prune [OPTIONS]" }
    ],
    flags: [
      { flag: "-d, --driver", desc: "Şəbəkə növünü seçir (bridge, overlay, none və s.).", example: "docker network create -d bridge app-net" },
      { flag: "--subnet", desc: "Xüsusi IP diapazonu təyin edir.", example: "--subnet 172.28.0.0/16" }
    ],
    examples: [
      { title: "1. Mövcud şəbəkələrə baxmaq", description: "Defolt bridge, host və none görünür.", command: "docker network ls", output: "NETWORK ID     NAME      DRIVER    SCOPE\n1a2b3c4d5e6f   bridge    bridge    local\n2b3c4d5e6f7a   host      host      local\n3c4d5e6f7a8b   none      null      local", note: "User-defined şəbəkələr də bu siyahıda çıxır." },
      { title: "2. Öz bridge şəbəkəni yaratmaq", description: "Daxili DNS dəstəkləyən xüsusi şəbəkə.", command: "docker network create app-net\ndocker network inspect app-net", output: "(network ID və JSON konfiq)", note: "Containers sahəsi qoşulmuş container-ləri göstərir." },
      { title: "3. İstifadəsiz şəbəkələri təmizləmək", description: "Container qoşulmayan xüsusi şəbəkələri silir.", command: "docker network prune", output: "WARNING! This will remove all custom networks not used by at least one container.", note: "Defolt bridge/host/none silinmir." }
    ],
    mistakes: [
      { problem: "Linux host şəbəkəsini Windows/macOS Docker Desktop-da eyni gözləmək", solution: "--network host əsasən Linux-da birbaşa işləyir." },
      { problem: "Qoşulmuş container varkən şəbəkəni silməyə çalışmaq", solution: "Əvvəl container-i ayır (disconnect) və ya dayandır/sil." }
    ],
    task: {
      title: "Praktik tapşırıq: Öz bridge şəbəkəni yarat",
      prompt: "backend-net adlı bridge şəbəkəsi yarat və onun detaylarına bax.",
      hint: "docker network create və inspect.",
      answer: "docker network create -d bridge backend-net\ndocker network inspect backend-net"
    },
    summary: ["bridge defolt və ən çevik şəbəkə növüdür.", "host port izolyasiyasını ləğv edir.", "none şəbəkəni tam bağlayır."]
  },
  {
    id: 26,
    slug: "ders-26",
    sectionId: "network",
    sectionTitle: "Network",
    title: "Qoşulma və DNS",
    readTime: "6 dəq",
    difficulty: "Orta",
    commands: ["docker network connect", "docker network disconnect", "docker run -p"],
    verifiedWith: "docs.docker.com (Networking)",
    goals: [
      "Eyni user-defined şəbəkədə iki container-i IP əzbərləmədən adla əlaqələndirə biləcəksən.",
      "İşləyən container-i başqa şəbəkəyə dinamik qoşub (connect) ayıra (disconnect) biləcəksən.",
      "Şəbəkə təcridinin paketləri necə blokladığını anlayacaqsan."
    ],
    explanation: [
      "Defolt bridge şəbəkəsində container-lər bir-birini yalnız IP ünvanı ilə görür (IP isə restart zamanı dəyişə bilər). Öz yaratdığın bridge şəbəkəsində isə Docker avtomatik daxili DNS işlədir — yəni web container-i birbaşa http://api:3000 və ya ping db yaza bilir.",
      "Mövcud işləyən container-i yenidən yaratmadan ikinci şəbəkəyə qoşmaq üçün docker network connect, ayırmaq üçün isə docker network disconnect işlədilir."
    ],
    analogy: {
      title: "Həyatdan bənzətmə: Telefon kitabçası",
      body: "IP ilə danışmaq nömrə əzbərləməkdir; nömrə dəyişəndə əlaqə kəsilir. User-defined DNS isə kontakt adı ilə (db, api) zəng etməkdir."
    },
    visualSteps: [
      { label: "docker network create mynet", detail: "Daxili DNS server aktiv olur", state: "image" },
      { label: "api & web → --network mynet", detail: "Container adları DNS-də qeydiyyata düşür", state: "created" },
      { label: "web → http://api:3000", detail: "Adla əlaqə uğurludur; başqa şəbəkə bloklanır", state: "running" }
    ],
    visualCaption: "Mətn izahı: Container-dən host brauzerinə çıxmaq üçün -p lazımdır; eyni şəbəkədəki iki container-in bir-biri ilə danışması üçün -p lazım deyil.",
    syntax: [
      { label: "connect", code: "docker network connect [OPTIONS] NETWORK CONTAINER" },
      { label: "disconnect", code: "docker network disconnect [OPTIONS] NETWORK CONTAINER" }
    ],
    flags: [
      { flag: "--network", desc: "run zamanı container-i konkret şəbəkəyə qoşur.", example: "docker run -d --name api --network mynet my-api" },
      { flag: "--alias", desc: "connect zamanı container-ə əlavə DNS adı verir.", example: "docker network connect --alias cache mynet redis1" }
    ],
    examples: [
      { title: "1. İki container-i adla əlaqələndirmək", description: "app container-i db adını ping ilə tapır.", command: "docker network create mynet\ndocker run -d --name db --network mynet alpine sleep 300\ndocker run --rm --network mynet alpine ping -c 2 db", output: "PING db (172.18.0.2): 56 data bytes\n64 bytes from 172.18.0.2: ...", note: "Defolt bridge-də ping db işləmir, user-defined bridge-də işləyir." },
      { title: "2. İşləyən container-i şəbəkəyə qoşmaq", description: "Restart etmədən ikinci şəbəkə əlavə edir.", command: "docker network connect mynet web", output: "(uğurlu olanda çıxış vermir)", note: "Sonra web həm köhnə, həm yeni şəbəkədə olur." },
      { title: "3. Şəbəkədən ayırmaq", description: "Container-in əlaqəsini kəsir.", command: "docker network disconnect mynet web", output: "(uğurlu olanda çıxış vermir)", note: "web özü dayanmır, yalnız şəbəkədən ayrılır." }
    ],
    mistakes: [
      { problem: "Defolt bridge-də container adlarının DNS kimi işləyəcəyini gözləmək", solution: "Avtomatik DNS yalnız user-defined (docker network create ilə yaradılan) şəbəkələrdə var." },
      { problem: "Daxili database portunu (-p 5432:5432) lazımsız yerə internetə açmaq", solution: "Database-i yalnız daxili Docker şəbəkəsində saxla; -p yalnız xaricdən giriş lazım olan servisə (məs. Nginx) ver." }
    ],
    task: {
      title: "Praktik tapşırıq: İki container-i adla əlaqələndir",
      prompt: "demo-net şəbəkəsi yaradıb server adlı container qoş və ikinci müvəqqəti container-dən server adını 2 dəfə ping et.",
      hint: "network create, run --network, ping -c 2 server.",
      answer: "docker network create demo-net\ndocker run -d --name server --network demo-net alpine sleep 120\ndocker run --rm --network demo-net alpine ping -c 2 server"
    },
    summary: ["User-defined bridge avtomatik DNS verir.", "connect/disconnect canlı şəbəkə qoşulmasını dəyişir.", "Daxili servislər üçün -p tələb olunmur."]
  }
);
