# Deployment guide — Windows PowerShell + GitHub Pages

Target: **https://worksmruti2004.github.io/** (repository `worksmruti2004.github.io`). The site then runs 24/7 on GitHub's servers; your laptop does not need to be on.

## 0. Prerequisites (once)

Install [Node.js 24 LTS](https://nodejs.org) and [Git for Windows](https://git-scm.com/download/win). Check:

```powershell
node --version   # v24.x
git --version
```

## 1. Install dependencies

```powershell
cd path\to\portfolio
npm ci --ignore-scripts
```

## 2. Run locally

```powershell
npm run dev
```
Open http://localhost:5173. Press Ctrl+C to stop.

## 3. Test

```powershell
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm test            # unit + component tests
npm run validate    # validates src/data/*.json
npm run check       # all of the above + production build
```

## 4. Create the production build

```powershell
npm run build       # output in dist\
npm run preview     # serve dist\ at http://localhost:4173
```

To rehearse a project-site build (repo not named `<user>.github.io`):
```powershell
$env:BASE_PATH = "/portfolio/"; npm run build; npm run preview
Remove-Item Env:BASE_PATH
```

## 5. Before the first upload — privacy checklist

* Optional résumé. Add a privacy-reviewed PDF at `public/documents/resume.pdf`. In `src/data/settings.json`, set `resume.path` to `documents/resume.pdf`, enable `sections.resume`, `resume.enabled` and `resume.showPreview`, and set `resume.isPlaceholder` to `false`. Verify the preview and download.
* Confirm the email, LinkedIn URL and location in `src/data/profile.json` (see README, "Assumptions").
* Only add photos, logos and documents you are authorised to publish (no unapproved student photos, no confidential company files).
* **Everything in a public repository can be downloaded by anyone**, even files the website never links to. Keep private files outside the repo (the `/private/` folder is git-ignored).

## 6. Create the GitHub repository

On github.com, sign in as `worksmruti2004` → **New repository**:
* Name: `worksmruti2004.github.io`
* Visibility: **Public** (free GitHub Pages requires public for personal accounts)
* Do **not** add a README, .gitignore or licence (this project has them).

## 7. Initialise Git and connect the repository

```powershell
git init -b main
git config user.name "Smruti Ranjan Rout"
git config user.email "your-github-email@example.com"
git add .
git status                      # review: no private files, no node_modules, no dist
git commit -m "Initial portfolio"
git remote add origin https://github.com/worksmruti2004/worksmruti2004.github.io.git
```

## 8. Upload

```powershell
git push -u origin main
```
Git will ask you to sign in (browser prompt). Never paste a personal access token into any project file.

## 9. Enable GitHub Pages (once)

Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 10. Verify the deployment

1. Repository → **Actions** tab → open the latest "Deploy portfolio to GitHub Pages" run. Both `build` and `deploy` should be green (about 1–2 minutes). If a step fails, open it to read the error; the usual cause is a JSON typo caught by `npm run validate`.
2. Open https://worksmruti2004.github.io/ in a private window.
3. Open a project, press F5 — it should reload correctly.
4. Test the social preview: paste the link into WhatsApp/LinkedIn (or use LinkedIn Post Inspector). Platforms cache previews, so a changed preview can take time to refresh.

## 11. Update the portfolio after deployment

```powershell
# edit src\data\*.json and/or add files under public\ (images, videos, documents)
npm run validate
git add .
git commit -m "Add project: <name>"
git push
```
GitHub Actions rebuilds and republishes automatically. You can also edit/upload files directly on github.com — the same workflow runs.

## Using a different repository name (project site)

If the repository is called e.g. `portfolio`, the site is served at `https://worksmruti2004.github.io/portfolio/`. No code change is needed: the workflow detects the repository name and sets the base path. Update `site.url` in `settings.json` if you also want canonical/social URLs to include `/portfolio`.

## Custom domain later

1. Create `public/CNAME` containing only your domain (e.g. `smruti.dev`).
2. Repository → Settings → Pages → Custom domain; add the DNS records GitHub lists; enable **Enforce HTTPS**.
3. Settings → Secrets and variables → Actions → **Variables** → add `SITE_URL = https://smruti.dev`, and update `site.url` in `settings.json`. A custom domain is served from `/`; use a repository named `<user>.github.io` or set `BASE_PATH` to `/` in the workflow.
