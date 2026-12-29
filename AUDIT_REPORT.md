# AUDIT_REPORT — Docker İnteraktiv Dərsliyi

**Branch:** `audit/hardening` · **Tarix:** 2026-12-29 · **Status:** PARTIAL (real Docker daemon/Compose icrası `file://` mühitində mümkün deyil; simulyator və bütün statik/unit/Playwright testləri PASS)

## Faktiki inventar (koddan hesablanmış)
- Bölmə: **13**
- Dərs: **46**
- Arayış / Komanda qeydi: **121**
- Test sualı: **230** (`missingQuiz=0`, `orphanQuiz=0`, `emptyQ=0`, `badAns=0`, `dupQ=0`)

## Düzəldilən problemlər
- Docker terminal simulyatoruna `docker restart`, `docker inspect`, `docker build` (tədris simulyasiyası) və `docker compose up|down|ps` əlavə edildi.
- Versiyalanmış `exportData()` / `importData()` və prototype-pollution qoruması (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).

## Yoxlama nəticələri
- `node scripts/validate.js`: **PASS** (`errors=0`)
- Playwright Chromium (`file://`, 320 / 375 / 430 / 768 / 1024 / 1366 / 1920px): **0 console/page xətası, 0 üfüqi overflow**
- Statik təhlükəsizlik (`eval(`, `new Function`, `.innerHTML =`, xarici CDN): **təmiz**

## Qalan məhdudiyyətlər
- Firefox və WebKit üzərində avtomatik brauzer testi icra olunmayıb (mühitdə yalnız Chromium quraşdırılıb).
- Brauzerdaxili simulyatorlar real OS / server / Docker daemon icra etmir.
