# RGsoft Free Courses — Global Design System & Course Engineering Guide

This is the single source of truth for building, styling, translating, testing, and publishing every interactive course on **RGsoft Free Courses** (`FreeCourses.rgsoft.org`). Follow this specification whenever creating a new course so the entire learning library shares one unmistakable visual identity, UX polish, bilingual quality, and zero-backend reliability.

---

## 1. Platform Architecture & Repository Layout

```text
Learing Courses/
├── COURSE_DESIGN_SYSTEM.md          # This global reusable guide
├── index.html                       # Hub landing page (RGsoft Free Courses)
├── styles.css                       # Hub styles (dark glass + purple/green glow)
├── app.js                           # Hub logic (search, filters, EN/MK, live progress)
├── courses.js                       # Central course catalog registry
├── CNAME                            # Custom domain: freecourses.rgsoft.org
├── assets/
│   ├── rgsoft-logo.png
│   ├── favicon-32.png
│   ├── favicon-192.png
│   └── <course-slug>-cover.jpg      # 16:9 hub card thumbnail
├── scripts/
│   └── build-site.mjs               # Builds every course -> _site/courses/<slug>/
├── .github/workflows/deploy.yml     # Auto-deploys _site/ to GitHub Pages on main push
├── Truck Dispatching/               # Flagship course #1 (slug: truck-dispatching)
└── <New Course Folder>/             # Independent React 19 + Vite 6 + Tailwind v4 app
    ├── COURSE_PLAN.md               # Course-specific curriculum & simulator spec
    ├── package.json
    ├── vite.config.ts               # MUST set base: './'
    ├── tsconfig.json
    ├── index.html
    ├── public/
    │   ├── .nojekyll
    │   ├── favicon-32.png
    │   ├── favicon-192.png
    │   └── images/
    │       ├── hero-banner.jpg
    │       └── m1-*.jpg ... mN-*.jpg
    └── src/
        ├── App.tsx
        ├── index.css
        ├── main.tsx
        ├── types/course.ts
        ├── hooks/useCourseProgress.ts
        ├── i18n/LanguageContext.tsx
        ├── components/
        │   ├── DashboardView.tsx
        │   ├── LessonView.tsx
        │   ├── ModuleQuizView.tsx
        │   ├── FinalExamView.tsx
        │   ├── ResourcesView.tsx
        │   ├── GlossaryPopup.tsx
        │   └── labs/
        │       ├── LabRenderer.tsx
        │       └── *Labs.tsx
        └── data/
            ├── courseData.ts
            ├── modulesPart*.ts
            ├── glossary.ts
            ├── cheatSheets.ts
            └── mk/
                ├── modulesPart*.mk.ts
                ├── glossary.mk.ts
                └── cheatSheets.mk.ts
```

---

## 2. Color System & Brand Tokens

### 2.1 Hub Website (`index.html` / `styles.css`)
Always preserve the dark RGsoft brand shell on the hub page:

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-dark` | `#030207` | Page canvas |
| `--bg-surface` | `#0A0A12` | Secondary surface |
| `--bg-card` | `rgba(14, 14, 24, 0.86)` | Course & feature cards |
| `--primary` | `#FFFFFF` | Primary text |
| `--secondary` | `#8B5CF6` | Primary brand violet / active borders / buttons |
| `--accent-1` | `#7C3AED` | Gradient mid-stop |
| `--accent-2` | `#C084FC` | Eyebrow & brand subtitle highlight |
| `--brand-green` | `#7BC142` | Live pulse dot, checkmarks, progress bar end-stop |
| `--brand-sky` | `#38BDF8` | Technical highlight / secondary icon badge |
| `--neutral-1` | `#B4B4CE` | Body copy |
| `--neutral-2` | `#7C7C9A` | Placeholders & muted labels |
| `--border` | `rgba(255, 255, 255, 0.1)` | Default hairline dividers |

### 2.2 Inside Each Course App (Light & Dark Dual Theme)
Every course supports both **Light Mode** (default, crisp engineering-documentation readability) and **Dark Mode** (`html.dark` class toggled via header Sun/Moon button and persisted in `localStorage`).

| Role | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| App canvas | `bg-slate-50` (`#F8FAFC`) | `bg-slate-950` (`#020617`) |
| Cards / Header / Sidebar | `bg-white` (`#FFFFFF`) | `bg-slate-900` (`#0F172A`) |
| Recessed panels / Inputs | `bg-slate-50` / `bg-slate-100` | `bg-slate-800/50` / `bg-slate-800` |
| Borders | `border-slate-200` | `border-slate-800` / `border-slate-700` |
| Primary text | `text-slate-900` | `text-slate-100` / `text-white` |
| Muted text | `text-slate-500` / `text-slate-600` | `text-slate-400` / `text-slate-300` |
| Code blocks | `bg-slate-900 text-slate-100` | `bg-slate-950 text-slate-100` |

### 2.3 Standard 12-Color Module Accent Palette
Assign each module a distinct, high-contrast color from this approved palette so learners build visual memory across the sidebar, hero banners, lesson borders (`borderTopWidth: '4px'`), progress bars, and exam analytics charts. **Never display raw color names ("Sky Blue") as UI badges**—always show meaningful module labels (`Module 1 · Foundations`).

| Slot | Theme Name | `hex` | `hexDark` | `bgSoft` | `bgSoftDark` | `text` | `textDark` |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | Sky Blue | `#0EA5E9` | `#0284C7` | `#F0F9FF` | `#082F49` | `#0369A1` | `#38BDF8` |
| **2** | Burnt Orange | `#F97316` | `#EA580C` | `#FFF7ED` | `#431407` | `#C2410C` | `#FB923C` |
| **3** | Royal Indigo | `#6366F1` | `#4F46E5` | `#EEF2FF` | `#1E1B4B` | `#4338CA` | `#818CF8` |
| **4** | Emerald Green | `#10B981` | `#059669` | `#ECFDF5` | `#022C22` | `#047857` | `#34D399` |
| **5** | Vibrant Violet | `#8B5CF6` | `#7C3AED` | `#F5F3FF` | `#2E1065` | `#6D28D9` | `#A78BFA` |
| **6** | Electric Cyan | `#06B6D4` | `#0891B2` | `#ECFEFF` | `#083344` | `#0E7490` | `#22D3EE` |
| **7** | Gold / Amber | `#EAB308` | `#CA8A04` | `#FEFCE8` | `#422006` | `#A16207` | `#FACC15` |
| **8** | Deep Teal | `#14B8A6` | `#0D9488` | `#F0FDFA` | `#042F2E` | `#0F766E` | `#2DD4BF` |
| **9** | Rose / Magenta | `#EC4899` | `#DB2777` | `#FDF2F8` | `#500724` | `#BE185D` | `#F472B6` |
| **10** | Crimson Red | `#EF4444` | `#DC2626` | `#FEF2F2` | `#450A0A` | `#B91C1C` | `#F87171` |
| **11** | Warm Copper | `#D97706` | `#B45309` | `#FFFBEB` | `#451A03` | `#B45309` | `#FBBF24` |
| **12** | Cobalt / Slate Blue | `#3B82F6` | `#2563EB` | `#EFF6FF` | `#172554` | `#1D4ED8` | `#60A5FA` |

### 2.4 Semantic Callout Variants

| Variant | Color Family | Icon | When to Use |
| :--- | :--- | :--- | :--- |
| `tip` | Sky (`bg-sky-50`) | `Lightbulb` | Practical shortcuts, field tips, and pro workflows |
| `warning` | Rose (`bg-rose-50`) | `AlertTriangle` | Common pitfalls, CPU STOP traps, data loss risks |
| `example` | Emerald (`bg-emerald-50`) | `Sparkles` | Real factory / industry walkthrough examples |
| `script` | Indigo (`bg-indigo-50`) | `MessageSquareQuote` | Checklists, operator handover scripts, templates |
| `money` / `pro` | Amber (`bg-amber-50`) | `DollarSign` / `Zap` | High-ROI career or production efficiency insights |
| `devBridge` | Violet (`bg-violet-50`) | `Code2` | Translating C / C++ / Python / Arduino / Flutter concepts to the course domain |
| `safety` | Red (`bg-red-50`) | `ShieldAlert` | Machine safety, LOTO, E-Stop, F-PLC, GMP / regulatory gates |

---

## 3. Typography & Spacing Rules

- **Google Fonts:**
  - Hub: `Inter` (400–800) + `Poppins` (600–800)
  - Course Apps: `Inter` (400–900) + `Plus Jakarta Sans` (600–800) + `JetBrains Mono` (400–700) for technical code, PLC addresses (`%I0.0`, `DB10.DBX0.0`), and formulas.
- **Border Radii:**
  - Outer cards / hero banners / lesson cards: `rounded-3xl` (`24px`)
  - Sub-cards / callouts / lab containers: `rounded-2xl` (`16px`)
  - Buttons / inputs / pills: `rounded-xl` (`12px`) or `rounded-full` for badges & language toggles
- **Top Sticky Navbar (`h-16`):**
  - Left: Mobile hamburger + Brand icon badge + Course Title & `rgsoft.org · Interactive Course` subtitle.
  - Center (`hidden md:block`): Global instant lesson search (`w-72 lg:w-96`, triggers at ≥ 2 chars, top 6 results).
  - Right: `← All Courses` link (`href="../../"`), live `Progress: X%` pill, `EN | МК` segmented pill toggle, Dark/Light icon toggle.
- **Left Sidebar (`w-72 max-w-[85vw]`):**
  - Desktop: `lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)]`
  - Mobile: Fixed slide-over drawer (`top-16 bottom-0 left-0`), locks `body` scroll, closes on `Escape`, backdrop click, or `min-width: 1024px`.
  - **Critical mobile rule:** Use `flex flex-col overflow-hidden` with `flex-1 min-h-0 overflow-y-auto overscroll-contain` on the module list and `shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom))]` on the pinned Exam & Backup footer so it is never cut off on mobile Safari/Chrome!

---

## 4. Lesson Content & Interactive Simulator UX Standards

### 4.1 Lesson Anatomy (`LessonView.tsx`)
1. **Module Hero Banner:** Background artwork (`opacity-35`) + directional gradient overlay (`linear-gradient(125deg, ${hexDark}F0 0%, #0F172AE8 65%, #0F172AB8 100%)`), Back button, Module pill + estimated time, Quiz Passed badge, Title, Subtitle, and horizontal Lesson Switcher pills + amber Module Quiz button.
2. **Lesson Header:** Reading duration, Title, Summary (wrapped in `<GlossaryText />`), tappable glossary hint line, Bookmark button, collapsible **My Notes** (`localStorage` auto-save), and **Mark Done / Completed** button.
3. **Key Takeaways Strip:** 3 concise cards tinted `${hex}0D`.
4. **Rich Content Sections:** Any combination of `paragraphs`, `bullets` (`label` + `detail`), `cards` (3-column comparison grid), `table` (horizontally scrollable), `steps` (numbered cards with optional `proTip`), `codeBlock` (monospace with language badge + Copy button), `labId` (inline interactive simulator), and `callout`.
5. **Footer Navigation:** Previous Lesson + `Complete & Continue` (or `Complete Lesson & Take Module Quiz` on the last lesson).

### 4.2 Interactive Simulator (`labs/`) UX Rules
- Every simulator must feel **alive, hands-on, and domain-authentic** — never a static diagram.
- **Mobile-first design:**
  - Keep primary KPI/status readouts in a compact top bar or sticky readout strip.
  - Stack controls cleanly (`grid-cols-1 md:grid-cols-2` or `lg:grid-cols-12`), avoid overflowing fixed-width tables (wrap in `overflow-x-auto`), and use tappable buttons/sliders instead of hover-only tooltips.
- **Bilingual labs:** Every simulator reads `useLanguage()` (`const { lang } = useLanguage(); const isMk = lang === 'mk';`) so labels, scenarios, hints, and feedback render in native Macedonian when `MK` is active while keeping authentic technical identifiers (`OB1`, `%I0.0`, `TON`, `NORM_X`, `PROFINET`, `F11`) in English.

### 4.3 Tappable Glossary Popup (`GlossaryPopup.tsx`)
- Maintain 50–70 domain terms in `src/data/glossary.ts` and `src/data/mk/glossary.mk.ts` (identical array index alignment!).
- Wrap lesson paragraphs, summaries, bullets, cards, table cells, steps, and callouts in `<GlossaryText text={...} />`.
- Tapping any dotted-underlined term opens a **Bottom Sheet on mobile / Centered Dialog on desktop** showing category badge, term, AKA, definition, real-world example, and link to the full Glossary.

---

## 5. Bilingual Standard (English `EN` + Macedonian `МК`)

- **Shared Language Key:** Hub and every course MUST share the exact `localStorage` key `rgsoft_lang` (`'en' | 'mk'`) so switching language on the hub automatically opens courses in the same language (and vice versa).
- **Translation Quality Rule:**
  - Translate **100% of UI chrome, lessons, key takeaways, callouts, cheat sheets, glossary definitions, quizzes, final exam questions, and interactive lab UI** into natural, idiomatic Macedonian.
  - **Preserve real industry/software technical terms in English** (e.g., `TIA Portal`, `OB1`, `FB`, `FC`, `DB`, `UDT`, `LAD`, `SCL`, `FBD`, `GRAPH`, `PROFINET`, `PROFIsafe`, `Cross-Reference`, `Watch Table`, `Force Table`, `Diagnostics Buffer`, `NORM_X`, `SCALE_X`, `PID_Compact`, `WinCC`, `SINAMICS`, `PLCSIM`, `GMP`) — explain them naturally in Macedonian just as factory engineers in Macedonia actually speak on the shop floor.

---

## 6. Assessment, Progress & Printable Certificate

- **LocalStorage Key Convention:** `<short_slug>_rgsoft_course_progress_v1` (e.g. `tdm_rgsoft_course_progress_v1`, `plc_tia_rgsoft_course_progress_v1`).
- **Progress Shape:** `{ studentName, completedLessons, moduleQuizzes, finalExam, bookmarkedLessons, notes, darkMode, lastVisited }`.
- **Module Quizzes:** 6–8 scenario-based questions per module, immediate lock-and-explain feedback, **≥ 80%** earns the module Mastery Badge.
- **Final Certification Exam:** 45–50 questions sampled proportionally across every module, shuffled each attempt, flag-for-review navigator, **≥ 80%** pass threshold, Recharts bar-chart module breakdown with weak-module quick-jump buttons, and a `@media print` styled **Official RGsoft Certificate of Mastery** with editable student name, score, date, and unique Certificate ID (`RGSOFT-<CODE>-YYYY-XXXXX`).
- **Backup & Restore:** JSON export/import + confirmation-gated reset in `SettingsView`.

---

## 7. Artwork & Media Standards

- **Hub Cover:** `assets/<slug>-cover.jpg` — 16:9 widescreen, high-contrast modern illustration/photo matching the course domain, no embedded text.
- **Course Hero Banner:** `public/images/hero-banner.jpg` — 16:9 atmospheric dark-friendly hero art (rendered at `opacity-35` behind dark gradient overlay).
- **Module Banners:** `public/images/m1-*.jpg` … `mN-*.jpg` — 16:9 clean domain artwork per module, zero baked-in text so HTML badges and titles remain crisp in both EN and MK.

---

## 8. Checklist to Register & Ship a New Course

1. Create `<Course Folder>/` with `vite.config.ts` using `base: './'`.
2. Ensure `src/hooks/useCourseProgress.ts` uses a unique `STORAGE_KEY` and `src/i18n/LanguageContext.tsx` uses `rgsoft_lang`.
3. Add the course build entry to `COURSE_BUILDS` in `scripts/build-site.mjs` (`slug`, `dir`, `buildCmd: 'npm run build'`, `distDir: 'dist'`).
4. Add the course card (with `en` + `i18n.mk` fields, `storageKey`, `coverImage`, `stats`, and `url: './courses/<slug>/'`) to `RGSOFT_COURSES` in `courses.js` (before the `coming-soon` placeholder card).
5. Add a footer shortcut link in `index.html` and matching `app.js` i18n label if desired.
6. Run full local verification:
   ```bash
   cd "<Course Folder>" && npm run build
   cd .. && node scripts/build-site.mjs
   ```
7. Inspect `_site/courses/<slug>/` and verify zero TypeScript/Vite errors, clean EN/MK switching, and working relative paths.
8. Commit and push to `main` — `.github/workflows/deploy.yml` builds and publishes to `FreeCourses.rgsoft.org` automatically.
