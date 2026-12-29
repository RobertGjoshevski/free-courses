# Implementation Plan — Kursus Bahasa Makedonia untuk Penutur Indonesia & Bali

**Spec:** `docs/superpowers/specs/2026-12-29-macedonian-for-indonesian-course-design.md`
**Course Folder:** `Macedonian from Indonesian/`
**Slug / Course ID:** `macedonian-indonesian`
**LocalStorage Progress Key:** `mk_id_rgsoft_course_progress_v1`
**Course Display Prefs Key:** `mk_id_course_prefs_v1` (leaves hub `rgsoft_lang` untouched!)

## Execution Strategy (Swarm Parallelism)

### Phase 0 — Foundation & Immutable Contracts (Coordinator)
- `package.json`, `vite.config.ts` (`base: './'`), `tsconfig.json`, `index.html`, `src/index.css`, `src/lib/supabase.ts`
- `public/.nojekyll`, `public/favicon-32.png`, `public/favicon-192.png`
- `src/types/course.ts` (immutable shared TypeScript contract)
- `src/data/vocabCategories.ts` (12 module themes, 15 category color definitions, gender/POS badges)
- `src/data/cyrillicAlphabet.ts` (31 Macedonian Cyrillic letters with Indonesian sound analogies)

### Phase 1 — Parallel Swarm Build (Zero File Overlap)
1. **Thread: Vocabulary Bank (720–800 unique entries)**
   - `vocab-social`: `src/data/vocab/coreAndSocial.ts` (`greetings` ~42, `pronouns-grammar` ~46, `family-people` ~46, `verbs-core` ~72 -> ~206 entries, top 40 verbs with `verbPresent`, `aspect`, `aspectPairMk`, `pastSimpleJas`)
   - `vocab-daily`: `src/data/vocab/dailyLiving.ts` (`numbers-money` ~50, `time-calendar` ~45, `food-drinks` ~72, `market-shopping` ~50 -> ~217 entries)
   - `vocab-world`: `src/data/vocab/worldAndWork.ts` (`home-living` ~50, `city-transport` ~50, `work-office` ~45, `documents-admin` ~40 -> ~185 entries)
   - `vocab-extra`: `src/data/vocab/descriptors.ts` (`health-emergency` ~55, `adjectives-colors` ~55, `weather-culture` ~42 -> ~152 entries)
2. **Thread: Curriculum, Grammar & Cheat Sheets**
   - `modules-1-4`: `src/data/modulesPart1.ts` (M1–M4, 12 lessons, 32 quiz Qs)
   - `modules-5-8`: `src/data/modulesPart2.ts` (M5–M8, 12 lessons, 32 quiz Qs)
   - `modules-9-12`: `src/data/modulesPart3.ts` (M9–M12, 12 lessons, 32 quiz Qs)
   - `grammar-cheat`: `src/data/grammarBank.ts` (85+ curated items across article-gender, verb-conjugation, word-order, scenario-reply, pronoun-register) + `src/data/cheatSheets.ts` (8 printable Indonesian cheat sheets)
3. **Thread: Application UI, Language Labs & Random Test Studio**
   - `app-shell`: `src/lib/progressSync.ts`, `src/hooks/useCourseProgress.ts`, `src/hooks/useCoursePrefs.ts`, `src/context/CourseContext.tsx`, `src/utils/speech.ts`, `src/utils/transliterate.ts`, `src/components/AuthModal.tsx`, `src/components/VocabPopup.tsx`, `src/components/DashboardView.tsx`, `src/components/LessonView.tsx`, `src/components/ModuleQuizView.tsx`, `src/components/FinalExamView.tsx`, `src/components/ResourcesView.tsx`, `src/App.tsx`, `src/main.tsx`
   - `vocab-test-ui`: `src/utils/testGenerator.ts`, `src/components/VocabularyView.tsx`, `src/components/RandomTestView.tsx`
   - `labs-builder`: `src/components/labs/LabRenderer.tsx`, `src/components/labs/ScriptAndSoundLabs.tsx`, `src/components/labs/GrammarLabs.tsx`, `src/components/labs/SurvivalLabs.tsx`
4. **Artwork (Coordinator via `image-generator` subagents in parallel)**
   - `assets/macedonian-indonesian-cover.jpg` (16:9 hub card cover, zero text)
   - `Macedonian from Indonesian/public/images/hero-banner.jpg` (16:9 hero, zero text)
   - `Macedonian from Indonesian/public/images/m1-*.jpg` … `m12-*.jpg` (16:9 module banners, zero text)

### Phase 2 — Wiring, Hub Registration & Verification
- Coordinator writes `src/data/vocab/index.ts`, `src/data/courseData.ts`, `Macedonian from Indonesian/COURSE_PLAN.md`, and `scripts/verify-course-data.mjs` (including `--export-review` TSV export).
- Registers course in `scripts/build-site.mjs`, `courses.js`, `index.html`, and `app.js` (including defensive `mergeHubProgress()` fix for `starredVocab`, `masteredVocab`, `vocabStats`, and vocab-only cloud upload guard).
- Runs `node scripts/verify-course-data.mjs`, fixes any linguistic/schema/uniqueness issue reported.
- Runs `npm install` (or links cleanly), `npm run build` (`tsc -b && vite build`), and `node scripts/build-site.mjs`.
- Verifies built app visually in browser / smoke checks (Light & Dark modes, mobile drawer, `Kamus`, `Latihan Acak`, `VocabPopup`, labs, Final Exam, and untouched hub `EN | МК` toggle).
