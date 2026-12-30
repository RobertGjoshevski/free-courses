# Design Spec — Индонезиски и Балиски (Basa Bali) за почетници

**Date:** 2026-12-30
**Status:** Approved & In Construction
**Repository:** `RGsoft Free Courses` (`FreeCourses.rgsoft.org`)
**Target Course Folder:** `Indonesian and Balinese from Macedonian/`
**Published URL Path:** `./courses/indonesian-balinese/`
**Course ID (Supabase):** `indonesian-balinese`
**LocalStorage Progress Key:** `id_bali_mk_rgsoft_course_progress_v1`
**LocalStorage Display Prefs Key:** `id_bali_mk_course_prefs_v1`

---

## 1. Intent & Why

A Macedonian learner spending time in Bali with a girlfriend from **Buleleng (North Bali)** and moving between **Buleleng and Denpasar (South Bali)** needs two complementary tools:
1. **Bahasa Indonesia** — understood by 100% of people across Bali (shops, clinics, Grab, banks, officials, and safe with parents/elders).
2. **Basa Bali (both Buleleng & Denpasar)** — the insider language of family homes, *banjar*, warungs, teasing, humor, *banyol Buleleng*, slang, and `Kasar / 18+` banter.

This course presents **Bahasa Indonesia and Basa Bali side by side** in natural **Macedonian (`МК`)**, following `COURSE_DESIGN_SYSTEM.md` and mirroring the sibling course `Macedonian from Indonesian/` feature-for-feature.

## 2. Locked Decisions

- **Course UI language:** Macedonian only (`МК`), completely isolated from hub `rgsoft_lang`.
- **Dialects:** Both **Buleleng (North Bali — crisp open `-a`, direct tone, *wake/ci*, *banyol*)** and **Denpasar (South Bali — `-a → ə`, standard *dataran*)** shown side by side wherever they differ.
- **Side-by-side display modes:** `ID + BALI` (default) | `Само ID` | `Само BALI`.
- **18+ / Kasar gate:** Dirty words, swearing, and explicit/adult jokes live in full uncensored detail behind a 1-click **`18+ / Kasar`** toggle (default `OFF` for public visitors, saved in `localStorage`). Module 12's quiz and the 50-question Final Exam remain 100% clean so the public certificate is safe.
- **Audio (`utils/speech.ts`):** Uses genuine `id-ID` Web Speech TTS for **Bahasa Indonesia** when available on the device, and never fakes Balinese with an unrelated voice (uses Macedonian Cyrillic phonetics for both Buleleng and Denpasar).
- **Color-coded Speech Levels (*Sor Singgih*) replace noun gender:**
  - `alus` (Emerald `#10B981`) — Учтиво (родители, постари, церемонии)
  - `kepara` (Sky `#0EA5E9`) — Секојдневно (другари, девојка, пазар)
  - `universal` (Amber `#F59E0B`) — Универзално ID (работи секаде)
  - `slang` (Violet `#8B5CF6`) — Сленг / Балиски хумор / WhatsApp
  - `kasar` (Crimson `#EF4444`) — 18+ / Пцовки / Груб говор (gated!)
- **Girlfriend QA Export:** `scripts/verify-course-data.mjs --export-review` generates a TSV file of all entries with Indonesian, Denpasar Bali, Buleleng Bali, *Alus*, and slang/18+ notes for fast native-speaker review.

## 3. Architecture & Scope

- **12 Modules · 36 Lessons · 12 Interactive Labs · 96 Module Quiz Qs · 50-Q Final Exam & Certificate**
- **~750–800 unique side-by-side `VocabEntry` records** across 15 thematic categories (including ~35–45 gated `isAdult` / `kasar` entries across dirty words, street swearing, teasing, and cheeky/adult jokes).
- **8 Printable Cheat Sheets**
- **Random Test Studio (`Случаен Тест`)**: `mk-to-id`, `mk-to-bali`, `id-to-bali`, `bali-to-id`, `register-pick`, `dialect-compare`, `word-order`, `scenario-reply` + opt-in `includeAdult`.
- **Full Hub Integration:** `scripts/build-site.mjs`, `courses.js`, `index.html`, `app.js`, and 16:9 artwork with zero baked-in text.
