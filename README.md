# RGsoft Free Courses (`FreeCourses.rgsoft.org`)

A lightweight, scalable mini-website for navigating RGsoft's free interactive courses, built for zero-backend static hosting on GitHub Pages.

## Live Courses
- **Truck Dispatching Mastery** (`./courses/truck-dispatching/`) — 10 structured modules, 32 lessons, 13 interactive simulators, 45-question certification exam, and printable certificate (EN & MK).
- **Siemens TIA Portal PLC Mastery** (`./courses/plc-tia-portal/`) — 12 structured modules, 40 lessons, 14 interactive TIA Portal simulators, 60-term glossary, 8 printable factory cheat sheets, 50-question certification exam, and printable certificate (EN & MK).

## Project Structure
- `COURSE_DESIGN_SYSTEM.md` — Global reusable style, color palette, i18n, simulator UX, and publishing standard for all courses
- `index.html`, `styles.css`, `app.js` — Main RGsoft Free Courses hub page
- `courses.js` — Central catalog list (add future courses here)
- `assets/` — RGsoft company logo, favicons, and course cover thumbnails
- `Truck Dispatching/` — Interactive React + Vite Truck Dispatching course
- `PLC Programing TIA/` — Interactive React + Vite Siemens TIA Portal PLC Programming course
- `scripts/build-site.mjs` — Builds all registered courses and assembles `_site/`
- `.github/workflows/deploy.yml` — Automated GitHub Pages deployment on every push to `main`

## Build Locally
```bash
node scripts/build-site.mjs
```
This builds all courses and outputs the complete static website to `_site/`.

## How to Add a New Course Later
1. Put your new course folder in this repository (e.g., `Web Development/`).
   - If using Vite, keep `base: './'` in `vite.config.ts` so links work on both GitHub Pages subpaths and custom domains.
2. Add the course to `COURSE_BUILDS` in `scripts/build-site.mjs`.
3. Add a card entry to `RGSOFT_COURSES` in `courses.js`.
4. Commit and push to `main` — GitHub Actions automatically rebuilds and publishes the updated site.

## Connecting Your Custom Domain (`FreeCourses.rgsoft.org`) Later
1. In your DNS provider for `rgsoft.org` (e.g., Cloudflare), add a **CNAME** record:
   - **Type:** `CNAME`
   - **Name / Host:** `freecourses`
   - **Target / Value:** `robertgjoshevski.github.io`
   - *(If using Cloudflare, start with DNS Only / grey cloud until GitHub issues the SSL certificate, or configure Full (strict) once active.)*
2. In your GitHub repository, open **Settings → Pages → Custom domain**, enter `freecourses.rgsoft.org`, click **Save**, and enable **Enforce HTTPS**.
   - *(Optional)* You can also add a `CNAME` file containing `freecourses.rgsoft.org` to the repo root — `scripts/build-site.mjs` automatically includes it in `_site/CNAME`.
