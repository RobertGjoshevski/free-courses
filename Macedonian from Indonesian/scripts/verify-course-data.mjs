import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const COURSE_DIR = path.resolve(__dirname, '..');
const exportReview = process.argv.includes('--export-review');

// Bundle data + testGenerator cleanly with esbuild (installed via vite) so Node runs pure TS directly
const viteEsbuildPath = path.join(COURSE_DIR, 'node_modules', 'esbuild', 'lib', 'main.js');
if (!fs.existsSync(viteEsbuildPath)) {
  console.error('esbuild not found. Run npm install first.');
  process.exit(1);
}
const esbuild = await import(pathToFileURL(viteEsbuildPath).href);

const scratchDir = path.join(COURSE_DIR, '.verify-tmp');
fs.mkdirSync(scratchDir, { recursive: true });
const outFile = path.join(scratchDir, 'bundle.mjs');

await esbuild.build({
  stdin: {
    contents: `
      export { COURSE_MODULES, TOTAL_LESSONS, FINAL_EXAM_QUESTIONS, ALL_VOCAB, GRAMMAR_TEST_BANK, CHEAT_SHEETS, CYRILLIC_ALPHABET } from './src/data/courseData';
      export { VOCAB_CATEGORIES, VOCAB_CATEGORY_MAP } from './src/data/vocabCategories';
      export { generateRandomTest, getScopeSummary } from './src/utils/testGenerator';
    `,
    resolveDir: COURSE_DIR,
    loader: 'ts',
    sourcefile: 'verify-entry.ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: outFile,
  logLevel: 'silent',
});

const data = await import(pathToFileURL(outFile).href + '?t=' + Date.now());
const {
  COURSE_MODULES,
  TOTAL_LESSONS,
  FINAL_EXAM_QUESTIONS,
  ALL_VOCAB,
  GRAMMAR_TEST_BANK,
  CHEAT_SHEETS,
  CYRILLIC_ALPHABET,
  VOCAB_CATEGORY_MAP,
  generateRandomTest,
} = data;

const errors = [];
const warnings = [];

const hasCyrillic = (s) => /[\u0400-\u04FF]/.test(String(s || ''));
const hasSlavicDiacritics = (s) => /[čćžšđќѓČĆŽŠĐЌЃ]/.test(String(s || ''));

// 1. Cyrillic Alphabet
if (CYRILLIC_ALPHABET.length !== 31) {
  errors.push(`CYRILLIC_ALPHABET expected 31 letters, got ${CYRILLIC_ALPHABET.length}`);
}

// 2. Vocabulary Bank checks
console.log(`Vocab total: ${ALL_VOCAB.length}`);
if (ALL_VOCAB.length < 720 || ALL_VOCAB.length > 820) {
  errors.push(`ALL_VOCAB count out of target range 720-820: got ${ALL_VOCAB.length}`);
}

const seenIds = new Set();
const seenPairs = new Set();
const catCounts = {};
let balineseCount = 0;
let verbPresentCount = 0;

const validModules = new Set(['m1','m2','m3','m4','m5','m6','m7','m8','m9','m10','m11','m12']);
const validPos = new Set(['noun','verb','adjective','adverb','pronoun','preposition','number','question','phrase','conjunction']);
const validGenders = new Set(['m','f','n','pl']);

for (const e of ALL_VOCAB) {
  if (!e.id || seenIds.has(e.id)) errors.push(`Duplicate or empty vocab id: ${e.id}`);
  seenIds.add(e.id);

  const pairKey = `${String(e.mk).trim().toLowerCase()}|${String(e.idMeaning).trim().toLowerCase()}`;
  if (seenPairs.has(pairKey)) warnings.push(`Duplicate (mk, idMeaning): ${e.id} -> ${pairKey}`);
  seenPairs.add(pairKey);

  if (!VOCAB_CATEGORY_MAP[e.category]) errors.push(`Invalid category on ${e.id}: ${e.category}`);
  catCounts[e.category] = (catCounts[e.category] || 0) + 1;

  if (!validModules.has(e.moduleId)) errors.push(`Invalid moduleId on ${e.id}: ${e.moduleId}`);
  if (!validPos.has(e.pos)) errors.push(`Invalid pos on ${e.id}: ${e.pos}`);

  if (!hasCyrillic(e.mk)) errors.push(`Missing Cyrillic in mk on ${e.id}: ${e.mk}`);
  if (hasCyrillic(e.latin)) errors.push(`Stray Cyrillic in latin on ${e.id}: ${e.latin}`);
  if (hasSlavicDiacritics(e.latin)) errors.push(`Slavic diacritic in latin on ${e.id}: ${e.latin}`);
  if (hasCyrillic(e.exampleLatin)) errors.push(`Stray Cyrillic in exampleLatin on ${e.id}: ${e.exampleLatin}`);
  if (hasSlavicDiacritics(e.exampleLatin)) errors.push(`Slavic diacritic in exampleLatin on ${e.id}: ${e.exampleLatin}`);
  if (!e.phonetic || !e.idMeaning || !e.exampleMk || !e.exampleLatin || !e.exampleId) {
    errors.push(`Missing required text field on ${e.id}`);
  }

  if (e.pos === 'noun') {
    if (!validGenders.has(e.gender)) errors.push(`Noun ${e.id} missing valid gender: ${e.gender}`);
    if (!e.definite || (!hasCyrillic(e.definite) && e.definite !== '—')) errors.push(`Noun ${e.id} missing Cyrillic definite form (or '—')`);
    if (!e.plural || (!hasCyrillic(e.plural) && e.plural !== '—')) errors.push(`Noun ${e.id} missing Cyrillic plural form (or '—')`);
  }

  if (e.verbPresent) verbPresentCount++;
  if (e.balineseNote && e.balineseNote.trim()) {
    balineseCount++;
  } else if (e.balineseNote !== undefined) {
    errors.push(`Blank balineseNote on ${e.id}`);
  }
}

console.log('Vocab per category:', catCounts);
console.log(`Verbs with full present conjugation: ${verbPresentCount}`);
console.log(`Entries with balineseNote: ${balineseCount}`);
if (balineseCount < 25 || balineseCount > 65) {
  warnings.push(`balineseNote count (${balineseCount}) outside conservative 35-50 guideline`);
}

// 3. Modules, Lessons, Quizzes & Labs
const validLabs = new Set([
  'cyrillic-trainer','greeting-register-lab','gender-article-builder','number-denar-market-lab',
  'verb-conjugation-studio','food-dietary-builder','city-directions-compass','sentence-builder-lab',
  'home-shopping-roleplay','health-emergency-card','work-admin-roleplay','culture-season-challenge'
]);
const usedLabs = new Set();
const seenLessonIds = new Set();
const seenQuizIds = new Set();

if (COURSE_MODULES.length !== 12) errors.push(`Expected 12 modules, got ${COURSE_MODULES.length}`);
if (TOTAL_LESSONS !== 36) errors.push(`Expected 36 lessons, got ${TOTAL_LESSONS}`);

for (const m of COURSE_MODULES) {
  if (m.lessons.length !== 3) errors.push(`Module ${m.id} expected 3 lessons, got ${m.lessons.length}`);
  if (m.quiz.length !== 8) errors.push(`Module ${m.id} expected 8 quiz Qs, got ${m.quiz.length}`);

  for (const l of m.lessons) {
    if (seenLessonIds.has(l.id)) errors.push(`Duplicate lesson id: ${l.id}`);
    seenLessonIds.add(l.id);
    for (const s of l.sections) {
      if (s.labId) {
        if (!validLabs.has(s.labId)) errors.push(`Invalid labId in ${l.id}: ${s.labId}`);
        usedLabs.add(s.labId);
      }
    }
  }
  for (const q of m.quiz) {
    if (seenQuizIds.has(q.id)) errors.push(`Duplicate quiz id: ${q.id}`);
    seenQuizIds.add(q.id);
    if (!q.options || q.options.length < 2 || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      errors.push(`Invalid quiz options/correctIndex on ${q.id}`);
    }
  }
}
for (const lid of validLabs) {
  if (!usedLabs.has(lid)) errors.push(`LabId never embedded in any lesson: ${lid}`);
}

// 4. Final Exam
if (FINAL_EXAM_QUESTIONS.length !== 50) {
  errors.push(`Expected 50 final exam questions, got ${FINAL_EXAM_QUESTIONS.length}`);
}

// 5. Grammar Bank & Cheat Sheets
console.log(`Grammar test bank: ${GRAMMAR_TEST_BANK.length} items`);
console.log(`Cheat sheets: ${CHEAT_SHEETS.length}`);
if (GRAMMAR_TEST_BANK.length < 80) errors.push(`Grammar bank too small: ${GRAMMAR_TEST_BANK.length}`);
if (CHEAT_SHEETS.length !== 8) errors.push(`Expected 8 cheat sheets, got ${CHEAT_SHEETS.length}`);

const seenGIds = new Set();
for (const g of GRAMMAR_TEST_BANK) {
  if (seenGIds.has(g.id)) errors.push(`Duplicate grammar item id: ${g.id}`);
  seenGIds.add(g.id);
  if (g.promptLatin && (hasCyrillic(g.promptLatin) || hasSlavicDiacritics(g.promptLatin))) {
    errors.push(`Invalid latin in grammar item ${g.id}: ${g.promptLatin}`);
  }
  if (g.type === 'word-order') {
    if (!Array.isArray(g.tokens) || !Array.isArray(g.correctOrder) || g.tokens.length !== g.correctOrder.length) {
      errors.push(`Invalid word-order tokens on ${g.id}`);
    } else {
      const sortedA = [...g.tokens].sort().join('|');
      const sortedB = [...g.correctOrder].sort().join('|');
      if (sortedA !== sortedB) errors.push(`word-order token mismatch on ${g.id}`);
    }
  } else {
    if (!Array.isArray(g.options) || g.options.length < 2 || g.correctIndex < 0 || g.correctIndex >= g.options.length) {
      errors.push(`Invalid MC options/index on grammar item ${g.id}`);
    }
  }
}

// 6. Smoke-test Random Test Generator across scopes & counts
const allKinds = ['mk-to-id','id-to-mk','cyrillic-latin','article-gender','verb-conjugation','word-order','scenario-reply','pronoun-register'];
for (const count of [10, 20, 30, 50]) {
  const qs = generateRandomTest(
    { scope: 'all', types: allKinds, count, hideLatin: false, prioritizeWeak: true },
    ALL_VOCAB,
    GRAMMAR_TEST_BANK,
    {},
    [],
    []
  );
  if (qs.length !== count) errors.push(`generateRandomTest(all, ${count}) returned ${qs.length}`);
  const qIds = new Set();
  for (const q of qs) {
    if (qIds.has(q.id)) errors.push(`Duplicate question id in generated test: ${q.id}`);
    qIds.add(q.id);
    if (q.kind === 'word-order') {
      if (!q.tokens?.length || !q.correctOrder?.length) errors.push(`Empty word-order question: ${q.id}`);
    } else {
      if (!q.options || q.options.length !== 4) errors.push(`Expected 4 MC options for ${q.id}, got ${q.options?.length}`);
      const uniq = new Set(q.options.map((o) => o.trim().toLowerCase()));
      if (uniq.size !== q.options.length) errors.push(`Duplicate distractor in ${q.id}: ${q.options.join(' || ')}`);
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length) errors.push(`Bad correctIndex in ${q.id}`);
    }
  }
}

// Optional review TSV export
if (exportReview) {
  const outTsv = path.join(COURSE_DIR, 'review-export.tsv');
  const lines = ['id\tcategory\tpos\tgender\tmk\tlatin\tphonetic\tdefinite\tplural\tidMeaning\tbalineseNote'];
  for (const e of ALL_VOCAB) {
    if (e.pos === 'noun' || e.pos === 'verb' || e.balineseNote) {
      lines.push(
        [e.id, e.category, e.pos, e.gender || '', e.mk, e.latin, e.phonetic, e.definite || '', e.plural || '', e.idMeaning, e.balineseNote || '']
          .map((v) => String(v).replace(/[\t\r\n]+/g, ' '))
          .join('\t')
      );
    }
  }
  fs.writeFileSync(outTsv, lines.join('\n'), 'utf8');
  console.log(`Exported review TSV -> ${outTsv} (${lines.length - 1} rows)`);
}

fs.rmSync(scratchDir, { recursive: true, force: true });

if (warnings.length) {
  console.log('\nWARNINGS:');
  for (const w of warnings) console.log('  [WARN]', w);
}
if (errors.length) {
  console.error('\nERRORS:');
  for (const err of errors) console.error('  [ERR]', err);
  process.exit(1);
}
console.log('\nALL DATA INTEGRITY CHECKS PASSED!');
