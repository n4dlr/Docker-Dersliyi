<div align="center">
  <img src="assets/whale.svg" alt="Docker Dərsliyi balina illüstrasiyası" width="230">

  <h1>🐳 "Mənim kompüterimdə işləyir" Dövrünü Bitir!</h1>
  <p><strong>Docker-i sıfırdan DevOps production səviyyəsinə qədər öyrən — 46 dərs, 121 komanda, canlı SVG animasiyalar və real state-li terminal simulyatoru.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/D%C9%99rs-46-2496ED?style=for-the-badge" alt="46 dərs">
    <img src="https://img.shields.io/badge/Komanda-121-22D3C5?style=for-the-badge" alt="121 komanda">
    <img src="https://img.shields.io/badge/Test-230-FBBF24?style=for-the-badge" alt="230 test">
    <img src="https://img.shields.io/badge/B%C3%B6lm%C9%99-13-34D399?style=for-the-badge" alt="13 bölmə">
    <img src="https://img.shields.io/badge/Oflayn-100%25-0F172A?style=for-the-badge" alt="100% Oflayn">
  </p>

  <p>
    <em>Zero install · İnteraktiv animasiyalar · Virtual Compose & BuildKit · 100% Azərbaycan dilində</em>
  </p>
</div>

---

## 🎯 30 saniyədə virtual Docker təcrübəsi

```bash
$ docker build -t my-app:1.0 .
=> [1/3] FROM base image
=> [2/3] COPY . /app
=> naming to docker.io/library/my-app:1.0 (tamamlandı)

$ docker compose up -d
[+] Running 4/4 (demo-app)
 ✔ Network demo_default Created
 ✔ Volume demo_pgdata Created
 ✔ Container demo-app-db-1 Started (daxili şəbəkə)
 ✔ Container demo-app-web-1 Started (8080:80)

$ docker compose down
[+] demo-app dayandırıldı və container-lər silindi (named volume 'demo_pgdata' qorundu).
```

> **Sadəcə mətn oxumursan — görürsən:** `pull` layer-lərinin enməsi, `run → stop → rm` dövrü, port mapping, volume qalıcılığı, network izolyasiyası, Compose və Swarm animasiyaları (`Başlat / Addım / Sıfırla` + `reduced-motion`).

---

## 🔒 Öyrənəcəyin Production Arxitekturası (Dərs 43–46)

```mermaid
flowchart TD
    Git["git push main"] --> CI["GitHub Actions (build + push)"]
    CI --> GHCR["ghcr.io/user/app:sha"]
    GHCR --> Caddy["Caddy Reverse Proxy (80/443 HTTPS)"]
    Caddy --> App["App Container (non-root, read-only)"]
    App --> DB["PostgreSQL / MySQL (daxili şəbəkə + volume)"]
```

<details>
<summary><strong>📚 Tam tədris proqramını aç (13 bölmə, 46 dərs)</strong></summary>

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

</details>

---

## 🚀 2 addımda başla

```bash
git clone https://github.com/n4dlr/Docker-Dersliyi.git
cd Docker-Dersliyi
```

**`index.html`** faylını istənilən brauzerdə aç!

## ✅ Keyfiyyət və Yoxlama (Phase 2)

```bash
node scripts/validate.js
```

- **Virtual State Engine testləri:** `28 / 28 PASS` (`pull`, `build`, `run`, `ps`, `stop`, `start`, `restart`, `inspect`, `logs`, `exec`, `volume`/`network`, `compose up/ps/logs/restart/config/down [-v]`, istifadədə olan `image`/`volume` qoruması, `reset`)
- **Quiz & statik validator (`validation-report.json`):** `46` dərs, `230` sual, `0` xəta
- **Playwright Chromium:** `320px → 1920px`, `0` console xətası, `0` overflow
- **Sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

> **Qeyd:** Terminal simulyatoru real Docker daemon-u işlətmir — tədris məqsədli brauzerdaxili simulyasiyadır.

---

## 🔗 Tam Full-Stack & DevOps Dərslik Seriyası

| Sıra | Layihə | Nə öyrənirsən? | Həcmi |
|---|---|---|---|
| 1 | **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Terminal, Bash, Fayl sistemi, Server Admin | 32 dərs · 171 test · 106 arayış |
| 2 | **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | HTML5, CSS3, JS ES6+, Canlı Sandbox | 38 dərs · 190 test · 72 arayış |
| 3 | **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | PHP 8, OOP, PDO, Təhlükəsizlik, MVC | 36 dərs · 180 test · 72 arayış |
| 4 | **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Docker, Compose, Swarm, CI/CD, HTTPS | 46 dərs · 230 test · 121 komanda |
