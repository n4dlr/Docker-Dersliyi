<div align="center">
  <img src="assets/whale.svg" alt="Docker Dərsliyi balina illüstrasiyası" width="220">

  <h1>Docker İnteraktiv Dərsliyi — Zero to Hero</h1>
  <p><strong>Sıfırdan başlayanlar və DevOps mühəndisləri üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv Docker dərsliyi: 46 dərs, 230 test, 121 komanda arayışı, interaktiv animasiyalar və terminal simulyatoru.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/B%C3%B6lm%C9%99-13-2496ED?style=flat-square" alt="13 bölmə">
    <img src="https://img.shields.io/badge/D%C9%99rs-46-2496ED?style=flat-square" alt="46 dərs">
    <img src="https://img.shields.io/badge/Test-230-22D3C5?style=flat-square" alt="230 test">
    <img src="https://img.shields.io/badge/Komanda-121-FBBF24?style=flat-square" alt="121 komanda">
    <img src="https://img.shields.io/badge/Oflayn-file%3A%2F%2F-0F172A?style=flat-square" alt="Oflayn file://">
    <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-34D399?style=flat-square" alt="HTML CSS JS">
  </p>

  <p>
    <a href="#-%C9%99sas-imkanlar">İmkanlar</a> ·
    <a href="#-%C3%B6yr%C9%99nm%C9%99-yol-x%C9%99rit%C9%99si">Yol xəritəsi</a> ·
    <a href="#-layih%C9%99-strukturu">Struktur</a> ·
    <a href="#-ba%C5%9Flatmaq">Başlatmaq</a> ·
    <a href="#-klaviatura-q%C4%B1sayollar%C4%B1">Qısayollar</a> ·
    <a href="#-d%C9%99rslik-seriyas%C4%B1">Seriya</a>
  </p>
</div>

---

## ✨ Əsas imkanlar

| İmkan | Təsvir |
|---|---|
| **46 tam dərs (13 bölmə)** | Docker arxitekturası, Image, Container, Müşahidə, Dockerfile, Volume, Network, Compose, Buildx/Scout, Swarm, Təhlükəsizlik, **3 yekun layihə** və **Production & DevOps Pro** (CI/CD, log rotation, minimal image, Caddy HTTPS). |
| **121 komanda arayışı (`#arayis`)** | Rəsmi CLI strukturuna uyğun kateqoriyalar, alias keçidləri (`ps → container ls`), təhlükəli əmr xəbərdarlığı və `Ctrl+K` axtarış. |
| **Docker Terminal Simulyatoru (`#terminal`)** | `pull`, `images`, `run`, `ps`, `stop`, `start`, `exec`, `rm`, `rmi`, `logs`, `volume`, `network` — port məşğulluğu və naməlum image yoxlaması ilə. |
| **İnteraktiv SVG animasiyalar** | `pull` (layer-lər), `build`, `run`/`stop`/`rm`, port mapping, volume, network, compose və swarm (`Başlat / Addım / Sıfırla` + `prefers-reduced-motion`). |
| **230 qarışdırılan test** | 46 × 5 sual, hər göstərişdə qarışdırılır, klaviaturada `1–4` işləyir. |
| **Tam oflayn və əlçatan UI/UX** | Framework, backend, CDN və `fetch` yoxdur. Dark/Light tema, `320px → 1366px+` sıfır overflow, bütün toxunma sahələri `≥ 48px`. |

---

## 🗺️ Öyrənmə yol xəritəsi

```mermaid
flowchart LR
    G["Giriş<br/>(1–4)"] --> I["Image<br/>(5–9)"]
    I --> C["Container<br/>(10–14)"]
    C --> M["Müşahidə<br/>(15–17)"]
    M --> D["Dockerfile<br/>(18–22)"]
    D --> V["Data & Network<br/>(23–26)"]
    V --> CP["Compose<br/>(27–29)"]
    CP --> SW["Alətlər & Swarm<br/>(30–35)"]
    SW --> SEC["Təhlükəsizlik<br/>(36–39)"]
    SEC --> PR["Layihələr & Pro<br/>(40–46)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "Docker Dərsliyi məzmunu"
    "Giriş, Image, Container (14)" : 14
    "Müşahidə & Dockerfile (8)" : 8
    "Data, Network, Compose (7)" : 7
    "Alətlər, Swarm, Təhlükəsizlik (10)" : 10
    "Yekun Layihələr & DevOps Pro (7)" : 7
```

## 🔒 Production arxitekturası (Dərs 43–46)

```mermaid
flowchart TD
    Git["git push main"] --> CI["GitHub Actions (build + push)"]
    CI --> GHCR["ghcr.io/user/app:sha"]
    GHCR --> Caddy["Caddy Reverse Proxy (80/443 HTTPS)"]
    Caddy --> App["App Container (non-root, read-only)"]
    App --> DB["PostgreSQL / MySQL (daxili şəbəkə + volume)"]
```

---

## 📚 Tədris proqramı

| Bölmə | Dərslər | Əsas mövzular |
|---|---|---|
| Giriş | 1–4 | Docker nədir, arxitektura, quraşdırma, `--help` |
| Image | 5–9 | `search`, `pull`, `ls`, `inspect`, `history`, `tag`, `push`, `save`/`load`, `rmi` |
| Container | 10–14 | `run`, `create`, `start`, `stop`, `kill`, `pause`, `rename`, `rm`, `cp`, `diff` |
| Müşahidə | 15–17 | `logs`, `exec`, `attach`, `inspect`, `stats`, `top`, `port`, `events` |
| Dockerfile | 18–22 | `FROM`, `RUN`, `COPY`, `ENV`, `USER`, `HEALTHCHECK`, cache, multi-stage |
| Data & Network | 23–26 | Volume, bind mount, `tmpfs`, bridge/host/none, daxili DNS |
| Compose | 27–29 | `compose.yaml`, `up`/`down`/`logs`, `depends_on`, `healthcheck`, `profiles` |
| Alətlər & Swarm | 30–35 | `buildx`, `context`, `scout`, `swarm`, `service`, `stack`, `secret`, `config` |
| Təhlükəsizlik & Sistem | 36–39 | `--read-only`, `--cap-drop`, limitlər, `system df`/`prune`, problem həlli |
| Yekun Layihələr | 40–42 | Statik Nginx sayt, Node.js API + DB, PHP + Nginx + MySQL |
| Production & DevOps Pro | 43–46 | GitHub Actions CI/CD, log rotation, minimal image, Caddy HTTPS |

---

## 🗂️ Layihə strukturu

```text
Docker-Dersliyi/
├── index.html             # Giriş səhifəsi (file:// ilə birbaşa açılır)
├── assets/
│   ├── whale.svg          # Orijinal balina illüstrasiyası
│   └── icons.svg          # İkon dəsti
├── css/                   # tokens, base, layout, components, animations, responsive
├── data/
│   ├── lessons-*.js       # 13 bölmə, 46 dərs
│   ├── commands.js        # 121 komanda arayışı
│   └── quizzes.js         # 230 test sualı
└── js/                    # app, router, search, terminal, quiz, progress, animations
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/Docker-Dersliyi.git
cd Docker-Dersliyi
```

**`index.html`** faylını birbaşa istənilən müasir brauzerdə (`file://`) açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>t</kbd> | Terminal simulyatoru |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |

> **Qeyd:** Terminal simulyatoru real Docker daemon-u işlətmir — tədris məqsədli brauzerdaxili simulyasiyadır.

---

## ✅ Test, CI və Sənədlər

```bash
node scripts/validate.js
```

- **Avtomatik CI:** `.github/workflows/ci.yml` hər `push` və `pull_request`-də sintaksis, link, təhlükəsizlik (`eval`/`new Function`/`innerHTML`), quiz bütövlüyü və qarışdırma məntiqini yoxlayır.
- **Terminal təkmilləşdirmələri:** **6 avtomatik tapşırıq**, `docker restart`, `docker inspect`, `docker build` (tədris simulyasiyası) və `docker compose up|down|ps`.
- **Yaddaş:** `js/progress.js` — `exportData()` / `importData()`, prototype-pollution qoruması və pozulmuş data aşkarlaması.
- **Əlavə sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🔗 Dərslik seriyası

| Layihə | Mövzu | Həcmi |
|---|---|---|
| **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | Frontend (HTML5, CSS3, JS ES6+) | 38 dərs · 190 test · 72 arayış |
| **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | Backend (PHP 8, OOP, PDO, Təhlükəsizlik) | 36 dərs · 180 test · 72 arayış |
| **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Konteynerlər (Docker, Compose, CI/CD) | 46 dərs · 230 test · 121 komanda |
| **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Sistem & Terminal (Linux, Bash, Admin) | 32 dərs · 171 test · 106 arayış |
