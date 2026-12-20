# SEO status – JIS Consultancy

Last reviewed: 20 December 2026. The site is a single page, so everything
below applies to https://jisconsultancy.com/.

## In place

### Page metadata (`index.html`)
- Title: "JIS Consultancy | Recruit, Train & Deploy Industry-Ready Professionals".
- Meta description, under 160 characters.
- `robots` meta allowing indexing, large image previews and full snippets.
- Canonical URL: `https://jisconsultancy.com/`.
- `theme-color`, `lang="en"`.

### Social previews
- Open Graph: type, URL, title, description, site name, locale (`en_IN`),
  and image `og-image.jpg` (1200×630) with its type, size and alt text.
- Twitter card `summary_large_image` with title, description, image and image alt.

### Structured data (JSON-LD in `index.html`)
- `Organization`: name, URL, logo, image, email, phone, postal address,
  contact point, and LinkedIn and Instagram profiles (`sameAs`).
- `Service`: "Professional Recruitment & Training", linked to the organisation.
- `Service`: "Online Soft Skills Training", serving India, for schools,
  colleges, corporates and MSMEs.

### Crawling
- `public/robots.txt` allows everything and points to the sitemap.
- `public/sitemap.xml` lists the home page and the Open Graph image.
  Update `<lastmod>` when the content changes.

### Content and HTML
- The full page HTML is prerendered at build time (`scripts/prerender.js`),
  so crawlers that do not run JavaScript still see all text, headings,
  links and images.
- One `<h1>`: "Industry academia collaboration – Recruit, train & deploy
  industry-ready professionals". Each section has an `<h2>`, with `<h3>`/`<h4>` below.
- Landmarks: `<header>`, labelled `<nav>`, `<main>`, `<footer>`.
- Navigation uses real `#section` links that crawlers can follow.
- Every content image has descriptive alt text; the hero background is
  decorative and has empty alt text.

### Performance
- Images are WebP. Below-the-fold images use `loading="lazy"`; the hero image
  is preloaded with high fetch priority.
- Images in flexible containers carry `width`/`height` so they do not shift
  the layout as they load.
- Google Fonts is preconnected and loads only the Poppins weights in use
  (400, 600, 700, 800, 900) with `display=swap`.
- Favicons: `favicon.ico` (16, 32, 48 px), `icon-192.png`, and
  `apple-touch-icon.png` (180 px).

## Still to do (outside the code)

1. **Google Search Console**: verify ownership. Either use DNS verification,
   or paste the HTML-tag code into the commented-out
   `google-site-verification` meta tag in `index.html`. Then submit
   `https://jisconsultancy.com/sitemap.xml`.
2. **Bing Webmaster Tools**: import the site from Search Console.
3. **Social profiles**: confirm the LinkedIn and Instagram URLs in the
   JSON-LD and footer are the real profiles.
4. **Core Web Vitals**: after deploying, check PageSpeed Insights for the
   live URL (mobile and desktop).
5. **Analytics**: none is installed, and the privacy policy says the site uses
   no analytics cookies. If you add analytics, update the privacy policy and
   add a consent banner where required.

## Ideas for later

- `LocalBusiness` structured data with opening hours (Mon–Fri 10 AM–6 PM IST).
- An FAQ section with `FAQPage` structured data.
- Separate pages per sector (aviation, health, hospitality, soft skills) to rank
  for sector-specific searches; each would need its own title, description,
  canonical URL and sitemap entry.
- Self-host the Poppins font files to remove the request to Google Fonts.
