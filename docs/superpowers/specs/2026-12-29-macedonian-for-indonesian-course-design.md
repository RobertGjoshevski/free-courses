# Design Spec — Kursus Bahasa Makedonia untuk Penutur Indonesia & Bali

**Date:** 2026-12-29
**Status:** Draft (pending user review after builder check)
**Repository:** `RGsoft Free Courses` (`FreeCourses.rgsoft.org`)
**Target Course Folder:** `Macedonian from Indonesian/`
**Published URL Path:** `./courses/macedonian-indonesian/`

---

## 1. Intent & Why

Newcomers arriving in North Macedonia from Indonesia (including Bali) face a steep day-one language barrier: a new alphabet (**Macedonian Cyrillic**, 31 letters), unfamiliar consonant clusters and fixed antepenultimate stress, grammatical features absent in Bahasa Indonesia (3 genders, suffixed definite articles, verb conjugations, formal vs. informal pronouns, aspect), four sharply different seasons, and practical daily survival needs (airport/residency registration, dietary/pork/spicy communication, markets, housing bills, transit, clinics, and polite social culture).

This course gives an absolute beginner from Indonesia/Bali one cohesive, free, offline-friendly RGsoft interactive course to go from **zero Cyrillic literacy** to **practical everyday Macedonian survival & basic conversation (A0 → solid A1)** — anchored in **Bahasa Indonesia** with targeted **Basa Bali comparison callouts**, a **large color-coded searchable vocabulary bank**, and an **on-demand randomized test studio** covering both vocabulary and grammar.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Follow the visual identity, dual Light/Dark theme, 12-color module palette, mobile drawer rules, assessment/certificate flow, backup/restore, and build/deploy pipeline in `COURSE_DESIGN_SYSTEM.md`.
- Teach Macedonian from absolute zero (script, sounds, stress, core grammar, survival dialogues, culture) entirely in natural **Bahasa Indonesia**, enriched with **Basa Bali callouts** (politeness *Alus/Kapara ↔ Вие/Ти*, greetings, hospitality, key phrase comparisons).
- Provide a **large, cleanly organized, color-coded, searchable Vocabulary Bank (`Kamus`)** of **720–800 unique, high-frequency Macedonian words and survival phrases** across 15 thematic categories, colored by both **topic** and **grammatical gender / part of speech**.
- Provide an on-demand **Random Test Studio (`Latihan Acak`)** generating fresh shuffled quizzes from vocabulary, Cyrillic reading, gender/definite articles, verb conjugation, word order, and real-life scenarios — with weak-word tracking.
- Preserve **100% static zero-backend reliability** on GitHub Pages (optional Supabase cloud progress sync using the existing repo pattern, with full functionality in Local Storage when signed out).

### Non-Goals
- Full duplicate English or full separate Basa Bali UI/lesson translation layers (user chose **C**: Bahasa Indonesia primary + Basa Bali comparison callouts).
- Paid/external TTS APIs, audio file hosting backends, or AI chatbot tutoring.
- Full B1–C2 academic grammar (deep archaic aorist exceptions, complex literary participles, dialectology beyond mentioning everyday spoken vs. standard Macedonian where useful).
- Changing the hub website's `rgsoft_lang` (`'en' | 'mk'`) setting or modifying the existing `Truck Dispatching` or `PLC Programing TIA` courses.

### Anti-Goals (Failure Conditions)
- **Bad linguistic shortcuts:** Incorrect Cyrillic↔Latin transliteration, wrong grammatical gender, mismatched definite article suffixes, unnatural machine-translated Indonesian, or invented/wrong Basa Bali terms. Every entry must be accurate and consistent.
- **Fake audio:** Silently playing a Russian/Polish/English TTS voice as if it were Macedonian and misleading beginners on pronunciation.
- **Unplayable mobile layout:** Horizontal overflow, clipped sidebar footer, hover-only interactions, or tiny touch targets on phones.
- **Duplicate/bloated filler vocabulary:** Padding word count with obscure or repeated entries instead of genuinely useful newcomer words/phrases.

---

## 3. Constraints

- **Repo integration:**
  - Standalone React 19 + Vite 6 + Tailwind v4 + TypeScript app (`lucide-react`, `recharts`, `@supabase/supabase-js` matching `PLC Programing TIA/package.json`).
  - `vite.config.ts` MUST set `base: './'`.
  - Registered in `scripts/build-site.mjs` (`slug: 'macedonian-indonesian'`, `dir: 'Macedonian from Indonesian'`, `buildCmd: 'npm run build'`, `distDir: 'dist'`).
  - Registered in `courses.js` (before `more-courses-upcoming`) with both English and Macedonian hub metadata matching existing catalog conventions (`coverImage: './assets/macedonian-indonesian-cover.jpg'`, `storageKey: 'mk_id_rgsoft_course_progress_v1'`, `url: './courses/macedonian-indonesian/'`).
  - Add footer shortcut link in `index.html` and corresponding `footerMkIdLink` label in `app.js` (EN & MK).
  - **Defensive hub sync update (`app.js`):** Update `mergeHubProgress()` (lines 640–649) and the upload guard (line 680) so hub cloud sync merges `starredVocab` (union), `masteredVocab` (union), and `vocabStats` (keep entry with newer `lastSeen`) instead of overwriting them with `{ ...remote, ...local }`, and uploads local progress for vocab-only learners too. *(Verified via Supabase MCP on project `noliigwuhbdgrrbmekil`: `public.course_progress` uses `course_id text CHECK (char_length(course_id) BETWEEN 1 AND 100)`, unbounded `progress jsonb`, PK `(user_id, course_id)`, and RLS `auth.uid() = user_id` with no allow-list or size check — `'macedonian-indonesian'` needs zero DB migration.)*
- **Language isolation (user decision):**
  - **No `rgsoft_lang` changes:** Do **NOT** read or write `rgsoft_lang` inside this course.
  - Course UI, lessons, quizzes, cheat sheets, glossary, and final exam are written in **Bahasa Indonesia** (`<html lang="id">`).
  - Course-local display preferences live under `mk_id_course_prefs_v1` (toggles: `showLatin`, `showPhonetic`, `showBalineseNotes` — all default `true`). Turning `showLatin` off lets advancing learners practice reading pure Cyrillic!
- **Note on `balineseNote` export:** Keep South Bali *Kepara* / *Alus* labels explicit so native speakers can review and refine easily.
- **Progress storage & Supabase sync:**
  - LocalStorage key: `mk_id_rgsoft_course_progress_v1`.
  - Supabase `COURSE_ID`: `'macedonian-indonesian'` (uses the same `course_progress` table and `mergeCourseProgress` helper pattern as `PLC Programing TIA`, extended cleanly to merge optional vocabulary fields while tolerating older snapshots without them).
- **Design system:** Preserve Light Mode default + Dark Mode toggle, Google Fonts (`Inter`, `Plus Jakarta Sans`, `JetBrains Mono`), `rounded-3xl` / `rounded-2xl` / `rounded-xl` radii, sticky `h-16` navbar, mobile slide-over drawer with `min-h-0 overflow-y-auto` + safe-area pinned footer, `borderTopWidth: '4px'` on lesson cards, and `@media print` styling for Cheat Sheets and Certificate.
- **No baked-in text in artwork:** All 16:9 images (`assets/macedonian-indonesian-cover.jpg`, `public/images/hero-banner.jpg`, `public/images/m1-*.jpg` … `m12-*.jpg`) contain zero rendered text.

---

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Decision |
| :--- | :--- | :--- | :--- |
| **1. Full RGsoft Course Shell + Dedicated Vocabulary Bank & Random Test Studio** | Clones the `PLC Programing TIA` React/Vite/Tailwind shell (`base: './'`, dual theme, 12-color palette, tappable popups, module quizzes, final exam, certificate, backup/sync) and adds two first-class views: a color-coded 720–800 word `Kamus` and a configurable `Latihan Acak` test studio with weak-word tracking. | Larger data bundle (~250–350 KB gzipped, still instant on GitHub Pages) and heavier linguistic QA. 100% aligns with `COURSE_DESIGN_SYSTEM.md` and delivers every requested feature. | **Selected by user** |
| **2. Standard RGsoft Shell Only** | Reuses `GlossaryView` as-is (~200–300 words) and relies on fixed 6–8 question module quizzes. | Fastest to build, but cramped for a large vocabulary, weak on gender/POS color coding, and lacks randomized vocab/grammar test drills. | Rejected |
| **3. Flashcard-First Mini-App** | Drops structured modules/lessons/certificate for a pure deck trainer. | Good for quick drilling, poor for complete beginners needing structured Cyrillic literacy, grammar bridges, and survival dialogues; breaks design-system consistency. | Rejected |

---

## 5. Architecture & Key Decisions

### 5.1 Directory Structure
```text
Macedonian from Indonesian/
├── COURSE_PLAN.md                 # Course curriculum, color legend & lab map
├── package.json
├── vite.config.ts                 # base: './'
├── tsconfig.json
├── index.html                     # lang="id", Google Fonts, favicon
├── public/
│   ├── .nojekyll
│   ├── favicon-32.png
│   ├── favicon-192.png
│   └── images/
│       ├── hero-banner.jpg
│       └── m1-*.jpg ... m12-*.jpg
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types/course.ts            # Course, Vocab, GrammarQuestion, Progress & Prefs types
    ├── hooks/
    │   ├── useCourseProgress.ts   # LocalStorage + optional Supabase sync
    │   └── useCoursePrefs.ts      # showLatin, showPhonetic, showBalineseNotes
    ├── context/CourseContext.tsx  # Shared Indonesian UI labels & display prefs
    ├── lib/
    │   ├── supabase.ts
    │   └── progressSync.ts        # Extended merge for vocabStats, starredVocab, masteredVocab
    ├── utils/
    │   ├── speech.ts              # Optional mk-MK Web Speech detection + honest fallback
    │   ├── testGenerator.ts       # Pure seeded/shuffled quiz generator + smart distractors
    │   └── transliterate.ts       # Verified Macedonian Cyrillic <-> Latin helpers
    ├── components/
    │   ├── DashboardView.tsx      # Hero, progress, quick jump to Kamus & Latihan Acak, 12 modules
    │   ├── LessonView.tsx         # Module hero, bilingual/phonetic blocks, Balinese callouts, inline labs
    │   ├── ModuleQuizView.tsx     # 8-question graded quiz per module (≥80% badge)
    │   ├── VocabularyView.tsx     # Full color-coded Kamus (List / Grid / Flashcard modes)
    │   ├── RandomTestView.tsx     # Latihan Acak studio (scope, types, count, results, retry wrong)
    │   ├── FinalExamView.tsx      # 50-question exam, Recharts analytics, RGsoft certificate
    │   ├── ResourcesView.tsx      # Cheat Sheets (8 printable guides), Grammar Reference, Settings/Backup
    │   ├── VocabPopup.tsx         # Tappable word/term popup inside lessons (bottom sheet / modal)
    │   ├── AuthModal.tsx          # Optional Supabase sign-in (Indonesian copy)
    │   └── labs/
    │       ├── LabRenderer.tsx
    │       ├── ScriptAndSoundLabs.tsx
    │       ├── GrammarLabs.tsx
    │       └── SurvivalLabs.tsx
    └── data/
        ├── courseData.ts          # Barrel exports + TOTAL_LESSONS + 50-Q Final Exam builder
        ├── vocabCategories.ts     # 15 color-coded categories + POS/Gender badge palette
        ├── vocab/                 # Split files (720–800 unique entries total)
        │   ├── index.ts
        │   ├── coreAndSocial.ts   # Greetings, People/Family, Pronouns/Grammar, Verbs
        │   ├── dailyLiving.ts     # Numbers/Money/Time, Food/Dining, Market/Shopping, Home
        │   ├── worldAndWork.ts    # City/Transport, Work/Study, Documents/Admin, Health
        │   └── descriptors.ts     # Adjectives/Colors, Weather/Seasons, Culture/Phrases
        ├── grammarBank.ts         # Curated random-test items (articles, verbs, word order, scenarios)
        ├── modulesPart1.ts        # M1–M4
        ├── modulesPart2.ts        # M5–M8
        ├── modulesPart3.ts        # M9–M12
        ├── cheatSheets.ts         # 8 printable Indonesian cheat sheets
        └── cyrillicAlphabet.ts    # All 31 letters with Indonesian sound analogies & examples
```

### 5.2 Navigation & Top Bar
- **Left Sidebar (`w-72 max-w-[85vw]`):**
  - Core views: `Beranda` (Dashboard), `Kamus Kosakata` (with live count badge e.g. `750`), `Latihan Acak` (Random Test Studio), `Lembar Contekan` (Cheat Sheets), `Modul Kursus (12)` expandable list.
  - Pinned footer (`shrink-0 pb-[calc(1rem+env(safe-area-inset-bottom))]`): `Ujian Akhir & Sertifikat`, `Cadangkan & Pengaturan`.
- **Top Sticky Navbar (`h-16`):**
  - Left: Mobile hamburger + Brand icon badge + `Bahasa Makedonia` / `rgsoft.org · Untuk Indonesia & Bali`.
  - Center (`hidden md:block`): Global instant search (≥ 2 chars) searching **both lessons and vocabulary** (Cyrillic, Latin, Indonesian, Balinese note), showing top 4 lessons + top 5 vocabulary hits.
  - Right: `← Semua Kursus` (`href="../../"`), live `Progres: X%` pill, compact **Display Settings toggle pill** (`Latin ON/OFF` — plus quick popover for `Fonetik` and `Catatan Bali`), optional Cloud Sync icon, Dark/Light toggle.

### 5.3 Linguistic & Data Contracts

#### `VocabEntry`
```ts
export type PartOfSpeech =
  | 'noun' | 'verb' | 'adjective' | 'adverb'
  | 'pronoun' | 'preposition' | 'number' | 'question' | 'phrase' | 'conjunction';

export type GrammaticalGender = 'm' | 'f' | 'n' | 'pl';

export interface VocabEntry {
  id: string;                 // Unique stable slug e.g. "food-leb"
  mk: string;                 // Macedonian Cyrillic e.g. "ќевапи"
  latin: string;              // ASCII passport/road-sign style: ch, dzh, sh, zh, kj, gj, lj, nj, dz (e.g. "kjevapi")
  phonetic: string;           // Indonesian-friendly guide w/ CAPS stress e.g. "kye-VA-pi" | "ma-ke-DO-ni-ja"
  idMeaning: string;          // Natural Bahasa Indonesia meaning e.g. "sate/daging cincang panggang khas Balkan"
  category: VocabCategoryId;  // One of 15 thematic categories
  pos: PartOfSpeech;
  gender?: GrammaticalGender; // Required when pos === 'noun'
  definite?: string;          // Definite form for nouns e.g. "лебот" (lebot)
  plural?: string;            // Plural form for nouns e.g. "лебови" (lebovi)
  aspect?: 'impf' | 'pf';     // Optional for verbs (imperfective / perfective)
  aspectPairMk?: string;      // Optional partner verb in Cyrillic (1 entry per core verb, no double-counting)
  pastSimpleJas?: string;     // Optional 1st-person simple past (aorist/imperfect) for high-frequency verbs e.g. "купив"
  verbPresent?: {             // Optional for core verbs (required for top 40 daily verbs)
    jas: string; ti: string; toj: string; nie: string; vie: string; tie: string;
  };
  moduleId: string;           // Linked module (m1..m12) for scoped study & tests
  exampleMk: string;          // Short natural sentence in Cyrillic
  exampleLatin: string;       // Latin transliteration
  exampleId: string;          // Indonesian translation
  balineseNote?: string;      // Optional Basa Bali equivalent or cultural bridge
  register?: 'informal' | 'formal' | 'neutral';
  tags?: string[];            // e.g. ["halal", "pork-warning", "spicy", "emergency", "false-friend"]
  popupAliases?: string[];    // Extra inflected forms matched by lesson inline <VocabText />
}
```

- **Romanization standard (Builder/Spec call):** `latin` and `exampleLatin` consistently use **North Macedonian ASCII passport/road-sign digraphs** (`ch, dzh, sh, zh, kj, gj, lj, nj, dz` — e.g., `kjevapi`, `shopska`, `srekjen`, `dzamija`), because Indonesian keyboards have no Slavic diacritics and street signs/official documents match ASCII digraphs. Module 1 and `transliterate.ts` include a single reference note showing ISO/textbook diacritic equivalents (`č, dž, š, ž, ќ, ѓ`) so learners recognize them externally. `Baca Sirilik` tests match strictly against stored `mk`/`latin` fields (never fragile regex reversal of `ch` vs `c+h`).
- **Past tense & verbal aspect model (Spec call):** Module 5.3 focuses on **high-frequency simple past (aorist/imperfect essentials)** — what locals actually use for *"tadi / kemarin"* (*бев, отидов, купив, видов, јадев, пиев, работев*) — alongside a concise recognition box for `сум` + *l-participle* (*сум бил/била*). `имам` + passive participle is deferred to A2. Core verbs introduce **aspect** gently via `aspect?: 'impf' | 'pf'` and `aspectPairMk` (~10 high-frequency pairs like *купува/купи*, *пие/испие*, *прави/направи*); each pair counts as **1 entry** toward the 720–800 target rather than inflating the count.
- **Learner profile weighting (Spec call):** Balanced general newcomer track — `work-office` and Module 11 cover ~50% everyday hospitality/service/shift basics (*shift, jadwal, atasan, rekan, pesanan*) and ~50% general office/student/residency essentials (*dokumen, `бел картон`, bank, SIM card, izin tinggal*).

#### `GrammarTestItem` (for `Latihan Acak`)
- Types: `'article-gender'` | `'verb-conjugation'` | `'word-order'` | `'scenario-reply'` | `'pronoun-register'`.
- Each item carries: `id`, `moduleId`, `type`, `promptId` (Indonesian instruction), `promptMk?`, `promptLatin?`, `options?`, `correctIndex?`, `tokens?` (for `'word-order'` tile builder), `correctOrder?`, `explanationId` (why the answer is correct, contrasting Indonesian where helpful), `balineseTip?`.

#### Extended `CourseProgressState`
Adds three optional fields (defaulted safely on load & inside `mergeCourseProgress`):
- `starredVocab: string[]` (union on cloud merge)
- `masteredVocab: string[]` (union on cloud merge)
- `vocabStats: Record<string, { right: number; wrong: number; lastSeen: string }>` (per-entry merge keeps the record with the newer `lastSeen` ISO timestamp to avoid double-counting across devices)

### 5.4 Dual Color System for Vocabulary (`vocabCategories.ts`)

1. **15 Thematic Categories** (using the 12 approved RGsoft colors + 3 harmonious accents, with light/dark `hex`, `bgSoft`, `text`, and Lucide icon name — zero raw color names shown as labels):
   1. `greetings` — Sapaan & Kesopanan (`#0EA5E9`)
   2. `pronouns-grammar` — Kata Ganti & Penghubung (`#D97706`)
   3. `numbers-money` — Angka, Harga & Uang (`#EAB308`)
   4. `time-calendar` — Waktu, Hari & Bulan (`#06B6D4`)
   5. `family-people` — Keluarga & Orang (`#EC4899`)
   6. `food-drinks` — Makanan, Minuman & Diet (`#F97316`)
   7. `market-shopping` — Pasar & Belanja (`#10B981`)
   8. `home-living` — Rumah, Sewa & Utilitas (`#8B5CF6`)
   9. `city-transport` — Kota, Arah & Transportasi (`#3B82F6`)
   10. `work-office` — Kerja & Aktivitas Harian (`#6366F1`)
   11. `documents-admin` — Dokumen, Bank & Izin Tinggal (`#14B8A6`)
   12. `health-emergency` — Kesehatan & Darurat (`#EF4444`)
   13. `verbs-core` — Kata Kerja Inti (`#EA580C`)
   14. `adjectives-colors` — Kata Sifat & Warna (`#7C3AED`)
   15. `weather-culture` — Cuaca, Musim & Budaya (`#0284C7`)

2. **Grammatical Gender & Part-of-Speech Badge Colors** (displayed on every word card, table row, popup, and flashcard):
   - Masculine Noun (`M`): Sky Blue (`bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300`) — suffix `-от`
   - Feminine Noun (`F`): Rose (`bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300`) — suffix `-та`
   - Neuter Noun (`N`): Emerald (`bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300`) — suffix `-то`
   - Plural / Always Plural (`PL`): Violet (`bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300`) — suffix `-те`
   - Verb (`Verba`): Orange (`bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300`)
   - Adjective (`Sifat`): Indigo (`bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300`)
   - Adverb (`Ket.`): Cyan (`bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300`)
   - Pronoun/Prep/Conj (`Tata`): Amber (`bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300`)
   - Number (`Angka`): Yellow (`bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300`)
   - Phrase (`Frasa`): Teal (`bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300`)

   A collapsible **Panduan Warna (Color Legend)** bar sits at the top of `VocabularyView` so beginners visually internalize Macedonian gender (`M / F / N / PL`) within days.

### 5.5 Curriculum Map — 12 Modules, 36 Lessons, 12 Labs, 96 Module Quiz Qs

| # | Module (Color Slot) | 3 Focused Lessons | Interactive Lab (`labId`) | Focus for ID/Bali Newcomers |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Aksara Sirilik & Bunyi** (1 · Sky) | 1.1 Teman Setia & Huruf "Palsu" (`В, Н, Р, С, У, Х`) · 1.2 Huruf Baru & Bunyi Indonesia (`ч=c, џ=j, ш=sy, њ=ny`) · 1.3 Tekanan Suku Kata ke-3 dari Belakang | `cyrillic-trainer` | Read street signs from Day 1; antepenultimate stress rule |
| **2** | **Sapaan, Perkenalan & *Ти vs Вие*** (2 · Orange) | 2.1 Sapaan & Terima Kasih · 2.2 Sopan (`Вие`) vs Akrab (`Ти`) + Analogi *Alus/Kapara* Bali · 2.3 Memperkenalkan Diri, Asal & Negara | `greeting-register-lab` | Social warmth, addressing elders/officials properly |
| **3** | **Gender Kata Benda & Artikel `-от/-та/-то`** (3 · Indigo) | 3.1 Rahasia 3 Gender (M/F/N) · 3.2 Artikel Akhir (`-от/-та/-то/-те` + `-ов/-он`) · 3.3 Jamak & Kata Benda Sehari-hari | `gender-article-builder` | Biggest grammar shock vs. Bahasa Indonesia |
| **4** | **Angka, Uang Denar & Waktu** (4 · Emerald) | 4.1 Angka 0–1.000.000 & Gender Angka 1–2 · 4.2 Harga Denar, Kembalian & Tawar-Menawar · 4.3 Jam, Hari, Tanggal & Jadwal | `number-denar-market-lab` | Cash/card prices, *Колку чини?*, appointments |
| **5** | **Kata Kerja Inti, *сум* & *има*** (5 · Violet) | 5.1 Kata Kerja `сум` (adalah/berada) & `има/нема` · 5.2 Pola Konjugasi Present (`-а, -е, -и`) · 5.3 Negasi `не`, `ќе` (Akan/Future) & Masa Lalu Praktis | `verb-conjugation-studio` | Building complete actions quickly |
| **6** | **Makanan, *Кафана* & Catatan Diet** (6 · Cyan) | 6.1 Sarapan, *Пекара* & Budaya Kopi · 6.2 Memesan Makanan & Minuman dengan Sopan · 6.3 Penting: Babi (`свинско`), Halal, Pedas (`луто`) & Alergi | `food-dietary-builder` | Real dietary safety & Balinese spice palate notes |
| **7** | **Kota, Arah & Transportasi** (7 · Gold) | 7.1 Tempat Penting di Kota & Papan Tanda · 7.2 Menanyakan Arah & Kata Depan Lokasi · 7.3 Bus Kota, Taksi & Perjalanan Antarkota | `city-directions-compass` | Getting around Skopje / Ohrid / Bitola safely |
| **8** | **Menyusun Kalimat & Bertanya** (8 · Teal) | 8.1 Struktur Kalimat & Kata Sifat Menyesuaikan Gender · 8.2 Pertanyaan (`дали, ли, кој, што, каде, кога, зошто`) · 8.3 Pronomina Singkat (`ме, те, го, ја, ми, ти`) | `sentence-builder-lab` | Moving from single words to real sentences |
| **9** | **Rumah, Sewa Apartemen & Belanja** (9 · Rose) | 9.1 Mencari & Menyewa *Стан* (Kontrak & Istilah) · 9.2 Tagihan Bulanan (`струја, вода, парно, интернет`) · 9.3 Belanja di *Пазар* & Supermarket (Ukuran/Berat) | `home-shopping-roleplay` | Independent living & bills in Macedonia |
| **10** | **Kesehatan, Apotek & Darurat** (10 · Red) | 10.1 Bagian Tubuh & Mengungkapkan Sakit (`Ме боли...`) · 10.2 Di Dokter & Apotek (`аптека, рецепт`) · 10.3 Nomor Darurat (`112, 192, 193, 194`) & Kalimat Mendesak | `health-emergency-card` | Safety net when sick or needing urgent help |
| **11** | **Dokumen, Bank & Kehidupan Kerja** (11 · Copper) | 11.1 Bandara, Paspor & `бел картон` (Registrasi Polisi) · 11.2 Bank, SIM Card, Pos & Jam Buka · 11.3 Komunikasi Dasar di Tempat Kerja & "Ulangi Pelan-Pelan" | `work-admin-roleplay` | Real newcomer bureaucracy & polite workplace phrases |
| **12** | **Musim, Budaya Makedonia & Percakapan Nyata** (12 · Cobalt) | 12.1 4 Musim & Pakaian Musim Dingin (Bali → Salju!) · 12.2 Adat Bertamu, Hari Raya & Paralel Budaya Bali · 12.3 Percakapan Lengkap & Strategi Belajar Mandiri | `culture-season-challenge` | Thriving socially, clothing for winter, cultural rapport |

**12 Unique Lab IDs** (strictly 1 interactive lab per module, referenced inline via `labId` inside Lesson 2 or Lesson 3 of each module):
1. `cyrillic-trainer` (tabs inside: Huruf & Teman Palsu | Tekanan Suku Kata | Konverter)
2. `greeting-register-lab`
3. `gender-article-builder`
4. `number-denar-market-lab`
5. `verb-conjugation-studio`
6. `food-dietary-builder`
7. `city-directions-compass`
8. `sentence-builder-lab`
9. `home-shopping-roleplay`
10. `health-emergency-card`
11. `work-admin-roleplay`
12. `culture-season-challenge`

### 5.6 Vocabulary Target Breakdown (720–800 unique entries)
Each of the 15 categories holds ~45–60 carefully curated entries, totaling **~750 unique entries** (minimum 720):
- `greetings`: ~40 (greetings, thanks, sorry, polite responses, phone basics, Balinese parallels)
- `pronouns-grammar`: ~45 (subject/object/possessive pronouns, clitics, prepositions, conjunctions, question words, demonstratives)
- `numbers-money`: ~50 (0–20, tens, hundreds, thousands, million, ordinals, Denar/currency/payment terms)
- `time-calendar`: ~45 (days, months, seasons, clock words, relative time like *вчера, денес, утре, задутре*)
- `family-people`: ~45 (family members, relationship statuses, professions, people descriptors)
- `food-drinks`: ~70 (bread/bakery, meat incl. *свинско/пилешко/говедско*, vegetables, fruits, dairy, Macedonian dishes like *ајвар/бурек/ќевапи/шопска*, drinks, spices, dietary alerts)
- `market-shopping`: ~50 (weights/measures, packaging, clothes, sizes, colors/fit, bargaining/checkout phrases)
- `home-living`: ~50 (rooms, furniture, kitchen items, appliances, rent/utilities terms like *кирија, парно, струја*)
- `city-transport`: ~50 (city landmarks, street signs, vehicles, directions, bus/taxi/airport phrases)
- `work-office`: ~45 (balanced hospitality/shift & general office/student tasks: shift/schedule, boss/colleague, service/tools/computer, workplace requests)
- `documents-admin`: ~40 (passport, visa, *бел картон*, permit, bank, ATM, SIM card, post office, forms)
- `health-emergency`: ~55 (body parts, symptoms, pharmacy/medicine, doctor/hospital, emergency phrases & numbers)
- `verbs-core`: ~70 (essential daily verbs with full 6-person present conjugation in `verbPresent` for the top 40, plus `aspect`, `aspectPairMk`, and `pastSimpleJas` for high-frequency A1 verbs!)
- `adjectives-colors`: ~55 (common opposites + colors showing M/F/N forms in `exampleMk` or `popupAliases`/notes)
- `weather-culture`: ~40 (weather/winter gear, hospitality phrases, holidays, travel/small talk)

Total ≈ **750 entries**! Every entry includes `mk`, `latin`, `phonetic`, `idMeaning`, `category`, `pos`, `gender` (for nouns), `definite` + `plural` (for nouns), `moduleId`, `exampleMk`, `exampleLatin`, `exampleId`, and optional `balineseNote` + `tags`. **Conservative Basa Bali scope (Spec call):** Target **35–50 well-attested, high-confidence `balineseNote` entries** (standard everyday South Bali *Basa Bali Kepara* plus clearly labeled *Alus* polite forms such as *Suksma*, *Rahajeng semeng/rawuh*, *Ampura*, *Punapi gatra?*, *Tiang*, *Niki*, *Kuda?*, *Ngiring*) rather than stretching to unverified terms. Include a `--export-review` flag in the verification script to dump nouns, verbs, and all `balineseNote` entries to TSV/CSV for optional native-speaker sign-off!

### 5.7 Vocabulary Explorer (`VocabularyView.tsx`)
- **Top Control Strip (mobile-friendly):**
  - Instant search bar (`mk`, `latin`, `idMeaning`, `exampleMk`, `exampleId`, `balineseNote`, `tags`).
  - Category horizontal scrollable color-coded pill bar (with entry counts).
  - Filter dropdown/chips: POS (`Semua`, `Kata Benda`, `Verba`, `Sifat`, `Frasa`, etc.), Gender (`Semua`, `M`, `F`, `N`, `PL`), Status (`Semua`, `Favorit`, `Lemah`, `Dikuasai`), Special Tag (`Diet & Halal`, `Darurat`, `Ada Catatan Bali`, `Teman Palsu`).
  - View mode switcher: **Kartu (Grid)** | **Daftar (Table)** | **Flashcard (Flip)** (swipe/Next/Prev, "Sudah Ingat" / "Latih Lagi" buttons directly updating `masteredVocab` / `vocabStats`!).
  - Toggle button: collapsible **Panduan Warna** legend (topic + M/F/N/PL gender suffixes).
- **Card / Row Display:**
  - Respects `showLatin`, `showPhonetic`, `showBalineseNotes`.
  - Shows gender/POS colored badge, category pill, `mk` (large crisp typography), optional `latin`, optional `phonetic` (with stressed syllable highlighted), `idMeaning`, noun `definite` / `plural` micro-line (`-от/-та/-то`), expandable/inline example sentence, optional subtle **Bali** amber/teal pill (`balineseNote`), optional speaker button (via `utils/speech.ts`), Star (`Favorit`), and Check (`Dikuasai`).
- **Performance:** Render up to 60 entries per page (or "Muat lebih banyak" / clean pagination controls) so filtering 750+ rich cards stays silky smooth on low-end phones.

### 5.8 Random Test Studio (`RandomTestView.tsx`)
- **Two Modes:** Setup Panel → Active Test → Detailed Results & Analytics.
- **Setup Controls:**
  1. **Sumber Materi (Scope):** Semua Materi | Per Kategori (`1..15`) | Per Modul (`M1..M12`) | Kata Favorit | Kata Lemah (`wrong > right` or recently missed) | Kata Belum Dikuasai.
  2. **Jenis Soal (multi-select, at least 1 active):**
     - `MK → ID` (Arti Makedonia ke Indonesia)
     - `ID → MK` (Indonesia ke Makedonia)
     - `Baca Sirilik` (Sirilik ↔ Latin)
     - `Gender & Artikel` (`-от / -та / -то / -те`, dynamic from noun entries!)
     - `Konjugasi Verba` (from `grammarBank.ts` + `verbPresent` auto-generated!)
     - `Susun Kalimat` (tap-to-order tiles from `grammarBank.ts`)
     - `Situasi Sehari-hari` (realistic dialogues from `grammarBank.ts`)
  3. **Jumlah Soal:** `10` | `20` | `30` | `50` (clamped gracefully with an informative banner if selected scope has fewer eligible items!).
  4. **Toggle:** `Sembunyikan Latin` (for pure Cyrillic drill) & `Prioritaskan Kata Lemah` (weights missed words higher).
- **Smart Generator (`src/utils/testGenerator.ts`):**
  - Pulls distractors from the same `category` first, then same `pos`, falling back to global pool only if needed.
  - Prevents duplicate answers/prompts in the same session.
  - Pure function — easy to test deterministically with Node/Vitest or script check!
- **Active Test UX:**
  - Progress bar, score counter, immediate lock-and-explain feedback card with Indonesian explanation (and optional Balinese tip), Next button (`Enter` shortcut on desktop).
  - For `Susun Kalimat`: tappable scrambled word chips (no drag-and-drop dependency on mobile!), tap to add/remove, "Periksa" button.
  - Updates `vocabStats[id]` immediately for vocab-backed questions.
- **Results Screen:**
  - Big score %, accuracy bar breakdown by **Question Type** (using clean CSS bars or Recharts), list of every missed item with `Bintang Favorit`, and buttons: `Ulangi yang Salah`, `Buat Tes Acak Baru`, `Kembali ke Pengaturan`.

### 5.9 Speech Helper (`src/utils/speech.ts`)
- Checks `window.speechSynthesis.getVoices()` (listening to `voiceschanged` event safely).
- Selects a voice **only if `voice.lang.toLowerCase().startsWith('mk')`**.
- Exposes `hasMacedonianVoice(): boolean` and `speakMacedonian(text: string): boolean`.
- When unavailable: hides misleading active play behavior and displays a crisp, friendly inline/tooltip note in `VocabularyView` & Module 1 lab: *"Perangkat/browser ini belum memiliki suara Bahasa Makedonia (`mk-MK`). Gunakan ejaan fonetik Indonesia dan suku kata berhuruf KAPITAL untuk tekanan bunyi."*

### 5.10 Tappable Lesson Word Popup (`VocabPopup.tsx`)
- Mirrors `GlossaryPopup.tsx` (Bottom Sheet on mobile / Centered Dialog on desktop).
- Matches curated Macedonian words & `popupAliases` inside lesson text wrapped in `<VocabText text={...} />`.
- **Important matching safeguard:** Only underline words that match **Cyrillic** tokens (or explicitly marked terms) inside Indonesian prose using Unicode-aware word boundaries (`(?<![\p{L}])...(?![\p{L}])`) so short Indonesian words never trigger accidental highlights!
- Popup displays: Category color pill, Gender/POS badge, `mk`, `latin`, `phonetic`, `idMeaning`, `definite`/`plural` (if noun), example sentence, `balineseNote` (if present), optional `mk-MK` audio button, Star toggle, and "Buka di Kamus".

### 5.11 Final Exam, Cheat Sheets & Printable Certificate
- **8 Printable Cheat Sheets (`cheatSheets.ts`):**
  1. Tabel 31 Huruf Sirilik + Analogi Bunyi Indonesia & Teman Palsu
  2. Peta Warna Gender (`M/F/N/PL`) & Artikel Akhir (`-от/-та/-то/-те`)
  3. Konjugasi `сум`, `имам`, `-а/-е/-и`, Negasi `не` & Masa Depan `ќе`
  4. Panduan `Ти` vs `Вие` (+ Perbandingan *Kapara* vs *Alus* Bali)
  5. Kartu Darurat Makanan: Babi (`свинско`), Halal, Vegetarian & Pedas (`луто`)
  6. Angka, Uang Denar, Waktu & Frasa Pasar (`Колку чини?`)
  7. Kartu Darurat Medis (`Ме боли...`) & Nomor `112 / 192 / 193 / 194`
  8. Daftar Kedatangan Indonesia → Makedonia (`бел картон`, Bank, SIM, Musim Dingin)
- **Final Certification Exam (`FinalExamView.tsx`):**
  - 50 questions sampled proportionally across all 12 modules (4–5 per module from the 96 module-quiz questions, shuffled per attempt).
  - Flag-for-review navigator, ≥ **80%** pass threshold, Recharts bar chart module breakdown with jump-to-module links for any module < 80%.
  - `@media print` Official RGsoft Certificate in **Bahasa Indonesia** (`Sertifikat Penyelesaian RGsoft`) with editable student name, score, date, and unique ID `RGSOFT-MKID-YYYY-XXXXX`.

### 5.12 Callout Variants
Preserve the semantic callout families from `COURSE_DESIGN_SYSTEM.md`, mapped cleanly to Indonesian language learning:
- `tip` (Sky) — Tips cepat & trik menghafal
- `warning` (Rose) — Jebakan pemula (teman palsu Sirilik, salah gender, `свинско`)
- `example` (Emerald) — Contoh dialog nyata di Makedonia
- `script` (Indigo) — Template kalimat siap pakai (pasar, apotek, bank)
- `bali` (Amber/Gold — custom domain slot replacing `money`/`pro`) — Catatan **Basa Bali & Budaya** (kesopanan *Alus/Kapara*, sapaan, rasa pedas, keramahan!)
- `indoBridge` (Violet — custom domain slot replacing `devBridge`) — Jembatan **Bahasa Indonesia → Makedonia** (kontras tata bahasa!)
- `safety` (Red) — Darurat, keamanan, dokumen hukum (`бел картон`), alergi/babi

---

## 6. Verification & QA Plan

1. **Automated Data Integrity Script** (`scripts/verify-course-data.mjs`, with optional `--export-review` flag producing a TSV of nouns, verbs, and all `balineseNote` entries for native-speaker QA):
   - Zero duplicate `VocabEntry.id` or duplicate `(mk, idMeaning)` pairs.
   - Total vocabulary count within **720–800** entries.
   - Every noun has `gender` (`m`/`f`/`n`/`pl`), `definite`, and `plural`.
   - Every entry references a valid `category` and valid `moduleId` (`m1`..`m12`).
   - All 12 modules have exactly 3 lessons (36 total), 1 valid `labId` used inside a lesson, and 8 valid quiz questions (96 total) with `0 <= correctIndex < options.length`.
   - Final exam produces exactly 50 unique questions balanced across M1–M12.
   - Cyrillic check: `mk` fields contain Cyrillic characters and `latin` fields contain zero Cyrillic characters and zero Slavic diacritics (`č, dž, š, ž, ќ, ѓ` — enforcing ASCII passport digraphs consistently).
   - `balineseNote` count logged and checked (35–50 well-attested entries, zero blanks).
   - Random test generator smoke test: generates 10/20/30/50 question sets across every scope and question type with zero empty options, zero duplicate distractors, and valid answer indexes.
2. **TypeScript & Build Verification:**
   - `cd "Macedonian from Indonesian" && npm run build` (`tsc -b && vite build`) — zero errors.
   - `cd .. && node scripts/build-site.mjs` — cleanly packs `_site/courses/macedonian-indonesian/`.
3. **Visual / Interactive Checks:**
   - Preview built site locally: test Light/Dark modes, mobile drawer scrolling + safe-area footer, `Kamus` search/filters/flashcards/color legend, `Latin ON/OFF` toggle, `Latihan Acak` (including `Susun Kalimat` & `Ulangi yang Salah`), inline `VocabPopup` tapping inside lessons, at least several interactive labs, Final Exam + print preview, and verify hub page `EN | МК` toggle remains untouched!

---

## 7. What's Left to the Builder

- Exact wording of lesson paragraphs, quiz explanations, and individual `VocabEntry` records (following the structure, accuracy bar, and Indonesian/Balinese tone defined above).
- Internal sub-component splitting inside `VocabularyView.tsx`, `RandomTestView.tsx`, and the 3 lab files (`ScriptAndSoundLabs.tsx`, `GrammarLabs.tsx`, `SurvivalLabs.tsx`).
- Exact Tailwind utility styling tweaks to guarantee strong WCAG contrast in both Light and Dark themes.
- Artwork composition prompts (16:9, atmospheric, culturally authentic North Macedonia / Skopje / Lake Ohrid / cafés / markets / Cyrillic typography-free motifs — zero baked-in text!).
- Parallel execution strategy (e.g., splitting data batches, UI views, labs, and verification across Swarm workers once the implementation plan is approved).
