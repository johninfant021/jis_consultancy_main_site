# JIS Consultancy website

The single-page marketing site for JIS Consultancy (https://jisconsultancy.com/):
recruitment, training and deployment of industry-ready professionals across
aviation, health and hospitality, plus online soft skills training.

Built with React 19, Vite 8 and Tailwind CSS 4. Icons come from `lucide-react`.

## Commands

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm install`     | Install dependencies                                                 |
| `npm run dev`     | Start the dev server at http://localhost:5173                        |
| `npm run lint`    | Run ESLint                                                           |
| `npm run build`   | Build to `dist/` and prerender the page's HTML (see below)           |
| `npm run preview` | Serve the built `dist/` locally to check it before deploying         |

## How the build works

`npm run build` runs three steps:

1. `vite build` builds the browser bundle into `dist/`.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` builds a server copy of the app.
3. `node scripts/prerender.js` renders the app to HTML, writes it into
   `dist/index.html`, and deletes `dist-ssr/`.

The browser then hydrates that HTML (`src/main.jsx`). Search engines and link
previews see the full page content without running JavaScript, and the hero
image starts loading straight away. The dev server skips prerendering and
renders in the browser as usual.

Deploy the contents of `dist/` to any static host.

## Project layout

```
index.html                 Page shell: title, meta, Open Graph, JSON-LD, favicons
public/                    Copied as-is: favicons, logo.png, og-image.jpg, robots.txt, sitemap.xml
src/main.jsx               Browser entry (hydrates the prerendered HTML)
src/entry-server.jsx       Build-time entry used by scripts/prerender.js
src/App.jsx                Page layout: header, <main> sections, footer, privacy dialog
src/components/            One file per section, plus the privacy dialog
src/lib/enquiry.js         Form helpers and the Google Apps Script endpoint
src/lib/useHashDialog.js   Opens a <dialog> from a URL hash (#privacy)
src/assets/optimized/      Section images (WebP)
script.txt                 Source of the Google Apps Script enquiry backend (deployed separately)
marketing/                 Promo video sources; not part of the website build
```

## Navigation and dialogs

- Menu and footer links are plain `#section-id` anchors. Smooth scrolling and
  the offset for the fixed header are set in `src/index.css`
  (`scroll-behavior` and `scroll-margin-top`).
- Any link to `#privacy` opens the privacy policy. The browser's Back and
  Forward buttons close and reopen it.

## Contact form

The contact form posts to a Google Apps Script web app
(`GOOGLE_SCRIPT_URL` in `src/lib/enquiry.js`), which saves each enquiry to the
"Contact Leads" Google Sheet and emails the team. The form checks fields in the
browser and includes a hidden "website" field to catch spam bots; the script
(`script.txt`) checks them again. See [docs/enquiry-backend.md](docs/enquiry-backend.md).

The Aviation card's "Enquire now" button links to an external Google Form
(`AVIATION_FORM_URL` in `src/lib/enquiry.js`). Email alerts for that form are
set up in Google Forms: see [docs/aviation-form-email.md](docs/aviation-form-email.md).

When testing, do not submit the form against the live endpoint: every
submission becomes a real lead. To test the success path, stub `fetch` in the
browser console first.

## Images

Section images are WebP files in `src/assets/optimized/`. To optimise a new
image, resize it to at most about twice its largest display width and encode
it as WebP (quality 70 to 80), for example with
[Squoosh](https://squoosh.app/) or `npx sharp-cli`. Keep the file name, or
update the import in the component that uses it.

Image sources:

- `soft-skills.webp`: "People at conference table during presentation" by
  Smartworks Coworking on Unsplash
  (https://unsplash.com/photos/Uz8THWPXwhI), free under the
  [Unsplash License](https://unsplash.com/license). Downloaded at 960×640, WebP quality 68.

## SEO

See [SEO_IMPLEMENTATION.md](SEO_IMPLEMENTATION.md) for what is in place and
what still has to be done outside the code.
