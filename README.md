# Smruti Ranjan Rout — Engineering Portfolio

A static, production-ready portfolio built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide icons**.
All content lives in JSON files in `src/data/`; media lives in `public/`. Once Pages is configured for GitHub Actions, pushes to `main` rebuild and deploy the site. There is no backend, database or paid service.

## Quick start

```powershell
npm ci --ignore-scripts
npm run dev          # http://localhost:5173
npm run check        # typecheck + lint + tests + content validation + production build
npm run preview      # serve the production build locally
npm run editor       # optional local content editor (http://127.0.0.1:5174)
```

Use Node.js 24.x to match CI. Run each server command separately.

## Updating the portfolio

1. Edit the relevant JSON in `src/data/`. The optional editor exports a file that you copy back into that directory.
2. To add a project, append a copy of [the project template](docs/templates/project.template.json) to `projects.json`. Give it a unique ID and lowercase hyphenated slug. Use category IDs from `settings.json`. Set `state` to `published` when ready. Drafts are omitted from production pages and bundles, but **source JSON is public**. Keep confidential drafts outside Git.
3. Put optimized images in `public/images/`. Use paths like `images/projects/example/cover.webp` in the project thumbnail or photo list and add descriptive alt text. Update the profile photo in `profile.json`. Respect filename case. Keep private originals outside `public/` because the build copies every file there.
4. Add a privacy-reviewed PDF at `public/documents/resume.pdf`. In `src/data/settings.json`, set `resume.path` to `documents/resume.pdf`, enable `sections.resume`, `resume.enabled` and `resume.showPreview`, and set `resume.isPlaceholder` to `false`. Verify the preview and download. Add verified certificate records to `src/data/certificates.json` and enable `sections.certifications` once documents are available.
5. Run `npm run check`, `npm audit` and `npm audit --omit=dev`. Preview the build and refresh a project URL. Review `git status`, stage only intended files, inspect `git diff --cached`, commit and push to `main`. Check the Actions run and verify [the live site](https://worksmruti2004.github.io/) after deployment.

## What's inside

| Path | Purpose |
|---|---|
| `src/data/*.json` | **All content** (profile, experience, projects, skills, education, achievements, certificates, gallery, settings) |
| `src/types/index.ts` | Zod schemas + TypeScript types for every JSON file |
| `src/sections/`, `src/pages/`, `src/components/` | Website code |
| `public/images`, `public/videos`, `public/documents`, `public/models` | Media and documents (served as-is) |
| `public/documents/resume.pdf` | Optional résumé, disabled until supplied |
| `scripts/postbuild.mjs` | Generates a static page + meta tags per project, `sitemap.xml`, `robots.txt`, `404.html` |
| `scripts/validate-content.ts` | Validates all JSON and cross-references (`npm run validate`) |
| `tools/content-editor/` | Local editor that exports updated JSON |
| `.github/workflows/deploy.yml` | Test, build and deploy to GitHub Pages |
| `tests/` | Vitest unit and component tests |
| `docs/templates/` | Sample project, gallery and certificate JSON |

Guides: [`DEPLOYMENT_GUIDE.md`](DEPLOYMENT_GUIDE.md) · [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md) · [`TESTING_REPORT.md`](TESTING_REPORT.md)

## Design

Dark by default with an optional light mode (choice is remembered). Palette: `#0B1120`, `#111827`, `#151E2E`, accents `#00D9FF` / `#3B82F6`, text `#F8FAFC` / `#94A3B8`, light background `#F8FAFC`. Typefaces (self-hosted, no external font requests): Space Grotesk and IBM Plex Sans. The hero's circuit traces carry the one ambient animation; everything else is restrained. `prefers-reduced-motion` is honoured.

## Routing and hosting notes

* Client-side routing with `BrowserRouter`; `basename` follows Vite's `base`.
* After each build, `scripts/postbuild.mjs` writes `dist/projects/<slug>/index.html` for every published project (with its own title, description, Open Graph tags and JSON-LD), so refreshing or sharing a project link works and WhatsApp/LinkedIn previews show project-specific text. `404.html` is the SPA fallback for any other path.
* The base path is set by the workflow: `/` for a `<user>.github.io` repository, `/<repo>/` for any other repository. Locally: `$env:BASE_PATH="/portfolio/"; npm run build`.
* Custom domain: add a `public/CNAME` file containing the domain, set the repository variable `SITE_URL` to `https://your-domain`, and update `site.url` in `settings.json`.

## Contact and media

The contact form opens the visitor’s email app. Hiding a field in settings does not remove it from the source. Interactive previews use GLB files and load on demand. STL files are available as downloads. See the content guide for examples.
