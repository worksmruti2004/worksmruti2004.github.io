# Testing report

## Publication check, 12 December 2026

All 40 tests passed with Node 24, including draft filtering with a synthetic fixture and checks for public documents. TypeScript, lint, content validation and the production build passed. Both npm audits reported zero vulnerabilities. The five viewport checks below were repeated with the résumé and certificate sections hidden. The placeholder PDF is excluded from this release.

## Earlier local release check on 12 December 2026

Windows, Node 24.24.0, clean install with lifecycle scripts disabled. TypeScript, ESLint, all 38 tests, nine content files, the production build and both npm audits passed. Both audits reported zero vulnerabilities.

Headless Chrome tested the built files at widths of 320, 390, 768, 1280 and 1440 pixels. Checks covered navigation, theme persistence, links, PDF download, the six sitemap URLs, canonical tags, structured data, social image decoding and a simulated Pages 404 fallback. No unexpected browser errors were observed. The viewer loaded a synthetic GLB in a separate browser test.

The PDF is a placeholder. Real gallery, model and video assets, external account ownership, physical devices and live GitHub Pages were outside these checks. The model viewer remains a large lazy-loaded chunk.

## Earlier baseline

Run on 12 Dec 2026 in a Linux container with Node 20 and headless Chromium. Only what was actually executed is listed as passed.

## Executed — automated

| Check | Command | Result |
|---|---|---|
| TypeScript | `npm run typecheck` | Pass, 0 errors |
| ESLint | `npm run lint` | Pass, 0 errors |
| Unit + component tests (Vitest, jsdom) | `npm test` | **38 / 38 passed** (3 files) |
| Content validation (all 9 JSON files, slugs, category/certificate references, referenced files) | `npm run validate` | Pass, no missing files |
| Production build | `npm run build` | Pass; 5 project pages + `sitemap.xml` + `404.html` generated |
| Build with project-site base `/portfolio/` | `BASE_PATH=/portfolio/ npm run build` | Pass; asset, favicon, canonical, og:image and sitemap URLs carry `/portfolio/` |
| Secrets scan (tokens, keys, passwords, phone number) over source and `dist/` | `grep` | Nothing found |

What the unit/component tests cover: base-path helper (user site and project site), date formatting, YouTube ID parsing, `mailto` construction, project search/category/status/sort filters, draft exclusion, slug validation, graceful handling of minimal project data, project cards, project detail pages hiding every empty section, not-found view for unknown/draft slugs, lightbox keyboard navigation + zoom, and that the contact form uses `mailto` and never claims a message was sent.

## Executed — browser (Playwright, Chromium), against `vite preview`, base `/` and base `/portfolio/`

* Home page renders all 11 sections; no console errors; no failed network requests.
* Navigation, including mobile (390 px) hamburger menu and scrolling to a section; no horizontal overflow on mobile.
* Project category filter (Robotics → 2 cards), dark ↔ light toggle.
* Opening a project, **refreshing it**, direct deep link to a project URL, and the 404 view for an unknown path.
* Per-project `<title>` and Open Graph title present in the HTML.
* 30 internal links across the home page and all 5 project pages returned success (external links not checked).
* Local content editor: loads current JSON, adds a project, edits fields, exports valid JSON; no errors.

## Executed — Lighthouse

One run, Lighthouse 12, default mobile emulation/throttling, home page only, dark theme, local `vite preview` build:

| Performance | Accessibility | Best practices | SEO |
|---|---|---|---|
| **94** | **100** | **100** | **100** |

Scores vary run to run and on real hosting. Project pages, light mode and the live GitHub Pages URL were not measured.

## Not executed — needs manual verification

* **GitHub Actions workflow** and **GitHub Pages hosting**: written and structured to the documented actions, but not run (no GitHub access here). Check the Actions tab after the first push.
* **Real devices** (iPhone Safari, Android Chrome, tablets): only emulated viewports in Chromium were tested. Safari/Firefox not tested.
* **Gallery, lightbox and certificate previews with real images**: the lightbox is unit-tested; the gallery currently has no entries (empty state only), and certificate files are placeholders.
* **Résumé**: the preview frame and download links are present; the real PDF, in-browser print dialog and download were not exercised.
* **Video playback** (MP4/YouTube) and **GLB 3D preview**: implemented and lazy-loaded but untested because no media exists yet. The 3D library is a ~1 MB chunk fetched only on pages that have a GLB model.
* **Social previews** (WhatsApp/LinkedIn): the Open Graph tags and a 1200×630 PNG are generated; the platforms were not queried.
* **Colour contrast in light mode** and screen-reader behaviour beyond Lighthouse's automated checks.
* **Image compression**: guidance is in `CONTENT_GUIDE.md`; no compression tooling is built in.
