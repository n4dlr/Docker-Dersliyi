# ARCHITECTURE — Docker İnteraktiv Dərsliyi

## Ümumi dizayn
- **Format:** Təmiz HTML5, CSS3 və vanilla JavaScript (klassik `<script defer>`, ES module və build addımı yoxdur).
- **Qlobal namespace:** `window.DockerGuide` (`sections`, `lessons`, `quizzes`, `refs`/`commands`).
- **Routing:** Hash-based (`js/router.js`).
- **Yaddaş:** Versiyalanmış `localStorage` (`js/progress.js`, `exportData()` / `importData()`, in-memory fallback).
- **Simulyator / Sandbox:** `js/terminal.js` — yalnız brauzerdaxili təhlükəsiz simulyasiya.
- **CI:** `scripts/validate.js` + `.github/workflows/ci.yml`.
