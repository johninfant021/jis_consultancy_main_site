## What changed

**Sectors**
- Removed Safety and Shipping from the sectors grid, footer and meta description. The remaining four lay out 2×2, then 4 across on wide screens.

**SEO / social previews**
- `og:image`, `twitter:image` and the JSON-LD logo pointed at `/src/assets/...`, which doesn't exist in a Vite build, so they 404'd in production. Added `public/og-image.jpg` (1200×630) and `public/logo.png` and pointed everything there (favicon too).
- Sitemap is now a single URL (search engines ignore `#fragment` URLs).
- Organization schema now has the full Chennai address and phone; removed the incorrect `areaServed: City "All Industries"` from the Service schema. Removed the ignored `keywords`/`revisit-after` meta tags.

**Contact form**
- Now a real `<form>` (Enter submits) with labels linked to inputs, `name`/`autocomplete` attributes, and `aria-invalid`/`aria-describedby` errors; focus moves to the first invalid field.
- Previously used `fetch(..., { mode: "no-cors" })`, so it always showed "Message sent", even on failure. It now posts URL-encoded data (a simple CORS request) and checks the JSON `ok` from Apps Script; on failure it shows an error with the email address as a fallback.
- Added a hidden honeypot field and a privacy consent line.

**Apps Script backend (`script.txt`)**
- Ignores honeypot submissions, validates fields server-side, caps lengths, escapes values starting with `= + - @` so Sheets doesn't treat them as formulas, and rate-limits (3/hour per email, 30/hour total).

**Font**
- Tailwind 4 ignored the v3-style `tailwind.config.js`, so Poppins was downloaded but never applied. Now set via `@theme` in `index.css`; config file deleted; only weights 400/600/700/800/900 are loaded.

**Footer, navigation, headings**
- Footer list markup is valid (no `<div>` directly in `<ul>`). Dead Terms/Cookies buttons removed; Privacy Policy opens a new `PrivacyNotice` dialog (`#privacy`).
- Added "RTD Model" to the navbar and footer; the desktop nav now shows from `lg` (1024px) because it wrapped at 768px.
- Second `<h2>` in Operating Models → `<h3>`; repeated "Operating framework" labels in the RTD section renamed.

## Reviewer notes
- **Deploy step:** the `script.txt` changes only take effect after pasting them into the Apps Script project and redeploying a new version of the existing deployment (keeps the same /exec URL). The site works with the current backend in the meantime.
- **Privacy notice text** describes only what the code does (fields collected, Google Sheet + email, contact for deletion). Please review it as the business's legal text before it goes live.
- **Testing:** `eslint` and `vite build` pass. Checked in the browser: Poppins loads, labels/ARIA, footer markup, `/og-image.jpg` and `/logo.png` serve, the privacy dialog opens and closes via button, Esc and backdrop, and the nav at 768px and 1024px. Form flows (empty, backend error, network error, success) were tested with a stubbed `fetch`; no real submission was sent to the live endpoint.
- Hero H1 wording was left unchanged (copy decision).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
