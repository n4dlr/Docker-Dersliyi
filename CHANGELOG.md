# CHANGELOG — Docker İnteraktiv Dərsliyi

## [audit/hardening] — 2026-12-29
### Fixed & Added
- Docker terminal simulyatoruna `docker restart`, `docker inspect`, `docker build` (tədris simulyasiyası) və `docker compose up|down|ps` əlavə edildi.
- Versiyalanmış `exportData()` / `importData()` və prototype-pollution qoruması (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Əlavə sənədlər: `AUDIT_REPORT.md`, `TESTING.md`, `SECURITY.md`, `ARCHITECTURE.md`.

## [phase2/engineering] — 2026-12-29
- Real Compose virtual state engine (`up/ps/logs/restart/config/down [-v]`), `volume rm`/`rmi` qorumaları, 28/28 state testi, strict `validate.js` + `validation-report.json`.
