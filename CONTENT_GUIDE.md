# Content guide

All content is JSON in `src/data/`. Media goes under `public/` and is referenced **without** a leading slash, e.g. `"images/projects/med-carry/cover.jpg"` (the site adds the correct base path for you). After editing, run `npm run validate`.

Every optional field may be omitted or `null`. Empty sections hide automatically.

## Files

| File | What it controls |
|---|---|
| `profile.json` | Name, headline, hero text, animated roles, photo, About text, interests, contact and social links |
| `experience.json` | Timeline cards (logo, role, dates, responsibilities, technologies, achievements, certificate, photos, LinkedIn link, expandable details) |
| `projects.json` | Project cards and detail pages |
| `skills.json` | Skill categories. Add a `level` to a skill only if you want a label shown; no percentages are used |
| `education.json` | Education timeline |
| `achievements.json` | Achievement cards (certificate image, photos, verification link) |
| `certificates.json` | Certificate gallery |
| `gallery.json` | Photo/video gallery |
| `settings.json` | Site URL, theme default, section on/off, résumé, contact options, project/gallery/certificate categories, status labels |

## Add a project

1. Copy `docs/templates/project.template.json` into the array in `projects.json`.
2. Choose a unique `slug` (lowercase-with-hyphens). The page is then available at `/projects/<slug>/`, and that link is shareable.
3. Put images in `public/images/projects/<slug>/`, videos in `public/videos/`, PDFs in `public/documents/project-reports/`, GLB models in `public/models/`.
4. Store drafts under the ignored `private/` directory. Only add published projects to the tracked JSON.
5. Delete any section you have nothing for; do not fill it with placeholders.

`status` is one of `completed`, `in-progress`, `prototype`, `research`, `planned`. `categories` are ids from `settings.projectCategories` (add your own there). `featured: true` pins a project first; `dateAdded` (YYYY-MM-DD) drives "Recently added" (last 60 days) and "Newest first" sorting.

Videos: `{ "type": "mp4", "src": "videos/x.mp4" }` or `{ "type": "youtube", "src": "https://youtu.be/<id>" }` (embedded via youtube-nocookie). Keep MP4s small (GitHub rejects files over 100 MB; aim for a few MB each, or use YouTube).

3D: `"model": { "src": "models/x.glb", "format": "glb" }`. STL is not previewed — convert to GLB.

## Add a certificate

Copy `docs/templates/certificate.template.json`. Put the image in `public/images/certificates/` and/or PDF in `public/documents/certificates/`, and set `"placeholder": false`. Enable `sections.certifications` in settings. Keep placeholder entries out of the repository.

## Add gallery items

Copy entries from `docs/templates/gallery-item.template.json`. `category` must match an id in `settings.gallery.categories`.

## Replace the résumé

Add a privacy-reviewed PDF at `public/documents/resume.pdf`. In `src/data/settings.json`, set `resume.path` to `documents/resume.pdf`, enable `sections.resume`, `resume.enabled` and `resume.showPreview`, and set `resume.isPlaceholder` to `false`. Verify the preview and download.

## Images

Resize photos to about 1600 px on the long edge and compress them (JPEG quality ≈ 80, or WebP) before upload — squoosh.app works well. Provide a `thumb` (≈ 600 px) for gallery images when you can. Always write meaningful `alt` text. Do not upload images you are not authorised to publish.

## Show/hide things

* `settings.sections.<name>: false` hides a section and its nav link.
* `settings.contact.showPhone/showEmail/showLocation` control contact display (phone also needs `profile.contact.phone`).
* Contact form: default `mailto`. To use an external service (e.g. Formspree), set `contact.form.mode` to `"external"` and `externalAction` to the endpoint they give you.

## Local content editor (optional)

```powershell
npm run editor
```
Opens http://127.0.0.1:5174, loads your current JSON read-only, and lets you add/edit/delete/reorder entries, toggle visibility, preview, import and export. Use **Download this file** (or **Download all files**), copy the downloaded JSON into `src/data/`, run `npm run validate`, then commit and push. It never writes files or contacts GitHub, and it has no fake login. Every file also has a **Raw JSON** view for fields not shown in the form.
