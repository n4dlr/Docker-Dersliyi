<div align="center">
  <img src="assets/whale.svg" alt="Konteyner daşıyan stilizə olunmuş balina illüstrasiyası" width="260">

  <h1>🐳 Docker İnteraktiv Dərsliyi</h1>
  <p><strong>Azərbaycan dilində sıfırdan Docker öyrənmək üçün tam oflayn (<code>file://</code>), interaktiv dərslik, CLI arayışı və terminal simulyatoru.</strong></p>

  <p>
    <strong>12 bölmə</strong> · <strong>42 dərs</strong> · <strong>210 mini test sualı</strong> · <strong>18 kateqoriya / 121 komanda</strong> · <strong>Dark / Light tema</strong>
  </p>

  <p>
    <em>Framework yoxdur · Backend yoxdur · Build addımı yoxdur · Xarici CDN yoxdur · Orijinal SVG qrafika</em>
  </p>
</div>

---

## ✨ Niyə bu layihə?

Docker-i sıfırdan öyrənən tələbə, yanında real terminal açan sistem administratoru və yalnız komandanı axtarıb kopyalamaq istəyən təcrübəli istifadəçi üçün vahid, sürətli və **tam oflayn** işləyən tədris mühiti:

| Xüsusiyyət | Təfərrüat |
|---|---|
| **Tam oflayn (`file://`)** | `fetch`, ES `import`/`export`, backend və xarici CDN yoxdur — sadəcə `index.html` faylını brauzerdə açın |
| **42 tam dərs (12 bölmə)** | Hər dərs **12 hissəli şablonla**: məqsəd, sadə izah, həyatdan bənzətmə, vizual addımlar, sintaksis, flag cədvəli, 3 nümunə + çıxış, səhvlər və həlli, praktik tapşırıq (ipucu + gizli cavab), 5 suallıq mini test, yekun |
| **210 izahlı test sualı** | Hər dərsin sonunda 5 sual; cavabdan sonra izah görünür, klaviaturada `1–4` düymələri işləyir |
| **18 kateqoriyalı CLI arayışı** | `docs.docker.com` əsasında **121 komanda**, alias bağlantıları (`ps → container ls`, `rmi → image rm`), `plugin`/`experimental` nişanları və silən əməliyyat xəbərdarlıqları |
| **Təhlükəsiz terminal simulyatoru** | `eval` və `innerHTML` istifadə edilmir; daxili state (`images`, `containers`, `volumes`, `networks`), `↑`/`↓` tarixçə, `Tab` tamamlama və canlı vəziyyət paneli |
| **WCAG 2.2 AA yönümlü dizayn** | Dark/Light tema, riyazi yoxlanılmış **≥ 4.5:1** kontrast düzəlişləri, `prefers-reduced-motion`, `skip-link`, `aria-live`, `72ch` oxu sütunu |
| **Mobile-first & Desktop UX** | `320px`-dən `1600px+`-a qədər tam uyğun; mobildə bottom sheet və 4 elementli alt naviqasiya, desktopda 3 sütun və Fokus rejimi |

---

## 🗺️ Öyrənmə yol xəritəsi (12 bölmə, 42 dərs)

```mermaid
flowchart LR
    B1["1. Giriş<br/>(Dərs 1–4)"] --> B2["2. Image<br/>(Dərs 5–9)"]
    B2 --> B3["3. Container<br/>(Dərs 10–14)"]
    B3 --> B4["4. Müşahidə<br/>(Dərs 15–17)"]
    B4 --> B5["5. Dockerfile<br/>(Dərs 18–22)"]
    B5 --> B6["6. Data<br/>(Dərs 23–24)"]
    B6 --> B7["7. Network<br/>(Dərs 25–26)"]
    B7 --> B8["8. Compose<br/>(Dərs 27–29)"]
    B8 --> B9["9. Alətlər<br/>(Dərs 30–32)"]
    B9 --> B10["10. Swarm<br/>(Dərs 33–35)"]
    B10 --> B11["11. Təhlükəsizlik<br/>(Dərs 36–39)"]
    B11 --> B12["12. Layihələr<br/>(Dərs 40–42)"]
```

| # | Bölmə | Dərslər | Əsas mövzular |
|---:|---|---|---|
| 1 | **Giriş** | 1–4 | Docker nədir, Arxitektura, Quraşdırma, Kömək almaq |
| 2 | **Image** | 5–9 | `search`/`pull`, `ls`/`inspect`/`history`, `tag`/`login`/`push`, `save`/`load`/`export`/`import`, `rmi`/`prune` |
| 3 | **Container** | 10–14 | `run`/`create`/`start`, `stop`/`restart`/`kill`, `pause`/`unpause`/`wait`, `ps`/`rename`/`update`/`rm`, `cp`/`diff`/`commit` |
| 4 | **Müşahidə** | 15–17 | `logs`, `exec`/`attach`, `inspect`/`stats`/`top`/`port`/`events` |
| 5 | **Dockerfile** | 18–22 | Əsas instruksiyalar, Konfiqurasiya, `ENTRYPOINT`/`HEALTHCHECK`, Build cache & `.dockerignore`, Multi-stage |
| 6 | **Data** | 23–24 | Named `volume`, Bind mount və `tmpfs` |
| 7 | **Network** | 25–26 | `bridge`/`host`/`none`, Qoşulma və daxili DNS |
| 8 | **Compose** | 27–29 | İlk `compose.yaml`, Servis idarəsi, `depends_on` + `healthcheck` + `profiles` + `secrets` + `watch` |
| 9 | **Alətlər** | 30–32 | `buildx` (amd64/arm64), `context`/`plugin`/`manifest`/`trust`, `scout`/`init`/`debug` |
| 10 | **Swarm** | 33–35 | Cluster (`init`/`join`/`node`), `service`/`stack`, `secret`/`config` |
| 11 | **Təhlükəsizlik və sistem** | 36–39 | `--user`/`--read-only`/`--cap-drop`, Resurs limitləri (`--memory`/`--cpus`/`--pids-limit`), `system df`/`prune`, Problem həlli |
| 12 | **Yekun layihələr** | 40–42 | Statik sayt (Nginx), Node.js API + PostgreSQL, PHP + Nginx + MySQL |

---

## 📊 Komanda arayışı coverage qrafiki (18 kateqoriya, 121 komanda)

```mermaid
pie showData
    title "CLI Arayışı — Kateqoriya üzrə komanda paylanması (Cəmi: 121)"
    "container (25)" : 25
    "compose (13)" : 13
    "image (12)" : 12
    "buildx / builder (7)" : 7
    "network (7)" : 7
    "service (7)" : 7
    "registry & tools (6)" : 6
    "volume (5)" : 5
    "node (5)" : 5
    "stack (5)" : 5
    "context (5)" : 5
    "system (4)" : 4
    "secret (4)" : 4
    "config (4)" : 4
    "swarm (3)" : 3
    "plugin (3)" : 3
    "manifest (3)" : 3
    "trust (3)" : 3
```

| Kateqoriya | Say | Nümunə komandalar |
|---|---:|---|
| `container` | 25 | `run`, `create`, `start`, `stop`, `rm`, `ls` (`ps`), `logs`, `exec`, `inspect`, `stats`, `cp`, `diff` |
| `compose` | 13 | `up`, `down`, `ps`, `config`, `logs`, `exec`, `run`, `build`, `pull`, `watch` |
| `image` | 12 | `ls` (`images`), `pull`, `push`, `tag`, `inspect`, `history`, `save`, `load`, `import`, `build`, `rm` (`rmi`), `prune` |
| `builder / buildx` | 7 | `buildx build`, `create`, `ls`, `use`, `bake`, `imagetools inspect`, `builder prune` |
| `network` | 7 | `ls`, `create`, `inspect`, `connect`, `disconnect`, `rm`, `prune` |
| `service` | 7 | `create`, `ls`, `ps`, `scale`, `update`, `logs`, `rm` |
| `registry` | 6 | `login`, `logout`, `search`, `scout`, `init`, `debug` |
| `volume` | 5 | `create`, `ls`, `inspect`, `rm`, `prune` |
| `node` | 5 | `ls`, `inspect`, `promote`, `demote`, `rm` |
| `stack` | 5 | `deploy`, `ls`, `services`, `ps`, `rm` |
| `context` | 5 | `ls`, `show`, `create`, `use`, `rm` |
| `system` | 4 | `df`, `info`, `events`, `prune` |
| `secret` | 4 | `create`, `ls`, `inspect`, `rm` |
| `config` | 4 | `create`, `ls`, `inspect`, `rm` |
| `swarm` | 3 | `init`, `join`, `leave` |
| `plugin` | 3 | `ls`, `install`, `rm` |
| `manifest` | 3 | `inspect`, `create`, `push` |
| `trust` | 3 | `inspect`, `sign`, `key generate` |

---

## 🧭 İstifadəçi axınları (Persona A, B, C)

```mermaid
flowchart TD
    Open["index.html açılır (file://)"] --> Check{"İrəliləyiş varmı?"}
    Check -->|"Xeyr"| New["Ana səhifə: 'Öyrənməyə başla'"]
    Check -->|"Bəli"| Return["Ana səhifə: 'Davam et: Dərs N'"]

    New --> Lesson["Dərs səhifəsi (#ders-N)"]
    Return --> Lesson
    Lesson --> Quiz["5 suallıq mini test (1–4)"]
    Quiz --> Progress["İrəliləyiş (#irelileyis)"]

    Palette["Ctrl+K və ya '/'"] --> Search["Komanda axtar"]
    Search --> Copy["1 kliklə Kopyala"]

    TermBtn["'t' və ya Terminal tabı"] --> Sim["Simulyator (#terminal)"]
    Sim --> Live["Canlı vəziyyət paneli"]
```

- **Persona A (Tələbə — mobil):** açır → **Davam et** → qaldığı dərsi oxuyur → mini test → bağlayır.
- **Persona B (Sysadmin — desktop):** dərsi açır → komandanı kopyalayır → real terminalda yoxlayır → tapşırığı işarələyir.
- **Persona C (Təcrübəli — tez axtarış):** `Ctrl+K` / `/` → komanda adını yazır → dərhal kopyalayır.

---

## 🧱 Arxitektura və fayl strukturu

```mermaid
flowchart TB
    HTML["index.html (Giriş nöqtəsi)"]
    HTML --> CSS["css/ — tokens, base, layout,<br/>components, animations, responsive"]
    HTML --> ASSETS["assets/ — whale.svg, icons.svg"]
    HTML --> DATA["data/ — lessons-*.js (12),<br/>commands.js, quizzes.js"]
    HTML --> JS["js/ — progress, animations, quiz,<br/>search, terminal, router, app"]
    DATA --> STORE["window.DockerGuide"]
    JS --> STORE
    JS --> LS["localStorage (try/catch)"]
```

```text
Docker-Dersliyi/
├── index.html                   # Tək giriş nöqtəsi (file:// ilə tam işləyir)
├── README.md                    # Layihə sənədləşməsi
├── assets/
│   ├── whale.svg                # Orijinal balina və konteyner illüstrasiyası
│   └── icons.svg                # UI ikon sprite-ı
├── css/
│   ├── tokens.css               # Dark/Light rəng dəyişənləri, tipoqrafiya, boşluq, radius, z-index
│   ├── base.css                 # Reset, Azərbaycan hərfləri, fokus, skip-link
│   ├── layout.css               # Header, bottom-nav, 3 sütunlu dərs düzülüşü, Fokus rejimi
│   ├── components.css           # Düymə, kart, kod bloku, flag cədvəl, quiz, modal, sheet, toast
│   ├── animations.css           # GPU-dostu transform/opacity animasiyaları & reduced-motion
│   └── responsive.css           # 320px → 1600px+ breakpoint-lər, landscape qorunması
├── data/
│   ├── lessons-giris.js         # Dərs 1–4
│   ├── lessons-image.js         # Dərs 5–9
│   ├── lessons-container.js     # Dərs 10–14
│   ├── lessons-musahide.js      # Dərs 15–17
│   ├── lessons-dockerfile.js    # Dərs 18–22
│   ├── lessons-data.js          # Dərs 23–24
│   ├── lessons-network.js       # Dərs 25–26
│   ├── lessons-compose.js       # Dərs 27–29
│   ├── lessons-aletler.js       # Dərs 30–32
│   ├── lessons-swarm.js         # Dərs 33–35
│   ├── lessons-tehlukesizlik.js # Dərs 36–39
│   ├── lessons-layiheler.js     # Dərs 40–42
│   ├── commands.js              # 18 kateqoriya, 121 komanda
│   └── quizzes.js               # 210 izahlı test sualı (42 × 5)
└── js/
    ├── progress.js              # Təhlükəsiz localStorage (try/catch)
    ├── animations.js            # Addımlı animasiya pleyeri + IntersectionObserver
    ├── quiz.js                  # Mini test mühərriki (1–4 klaviatura, aria-live)
    ├── search.js                # Ctrl+K / '/' axtarış palitrası
    ├── terminal.js              # Təhlükəsiz terminal simulyatoru
    ├── router.js                # Hash routing (#home, #ders-N, #arayis, #terminal, #irelileyis)
    └── app.js                   # Orkestrasiya, tema, qısayollar, toast, overlay-lar
```

---

## 🎨 Dizayn sistemi və kontrast yoxlaması

| Token | Dark tema | Light tema | Qeyd |
|---|---|---|---|
| `--bg` | `#07111F` | `#F5F9FD` | Səhifə fonu |
| `--surface` | `#0F1E33` | `#FFFFFF` | Kart səthi |
| `--surface-2` | `#162A45` | `#E9F1F9` | İkinci səviyyə |
| `--text` | `#E8F1FB` | `#0D1B2A` | **16.60:1** (dark) / **16.44:1** (light) |
| `--primary` | `#2496ED` | `#0B6FC2` | Dark düymə mətni `--on-primary: #07111F` (**6.01:1**) |
| `--accent` | `#22D3C5` | `#0A726A` | Light `#0C857C` → `#0A726A` düzəldildi (**5.47:1 / 5.08:1**) |
| `--danger` | `#F87171` | `#B91C1C` | Silən əməliyyatlar (ikon + mətn xəbərdarlığı ilə) |
| `--terminal-bg` | `#030A14` | `#0D1B2A` | Hər iki temada tünd terminal fonu |

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/Docker-Dersliyi.git
cd Docker-Dersliyi
```

Sonra **`index.html`** faylını istənilən müasir brauzerdə birbaşa (`file://`) açın — `npm install`, server və ya build addımı yoxdur.

---

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>Cmd+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>t</kbd> | Terminal simulyatorunu aç |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayol siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |

*(Input fokusda olanda tək hərfli qısayollar deaktiv olur.)*

---

## 🧪 Yoxlama (QA) statusu

- **Avtomatik / statik yoxlamalar (PASS):**
  - `fetch`, `eval`, `innerHTML`, ES `import`/`export`, xarici CDN: **`0` tapıntı**
  - `index.html` lokal istinadları: **`27 / 27` mövcuddur**
  - `node --check`: **bütün JS faylları xətasız**
  - Dərs və test tamlığı: **12 bölmə, 42 dərs, 210 sual**
  - Terminal simulyatoru axını: **`pull → run → ps → rm (bloklanır) → stop → rm → volume → network → unknown`**
  - WCAG kontrast: Python ilə hesablanıb və uyğunsuz cütlüklər düzəldilib
- **Əl ilə yoxlama üçün qalanlar:**
  - `320px–1920px` real brauzer vizual baxışı, real `file://` konsolu, mobil `visualViewport`/Android geri düyməsi, 200% zoom və ekran oxuyucu sınağı.

---

## 🔒 Qeydlər və mənbələr

- Terminal simulyatoru öyrənmə məqsədlidir və **real Docker komandası icra etmir**.
- Rəsmi Docker loqosu kopyalanmayıb; `assets/whale.svg` orijinal təlim illüstrasiyasıdır.
- Komandalar, flag-lar və çıxış nümunələri [docs.docker.com](https://docs.docker.com/reference/cli/docker/) CLI Reference əsasında hazırlanmışdır.
