import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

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

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'id-bali-verify-'));
const outFile = path.join(tmpDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export {
          COURSE_MODULES,
          TOTAL_LESSONS,
          FINAL_EXAM_QUESTIONS,
          ALL_VOCAB,
          GRAMMAR_TEST_BANK,
          CHEAT_SHEETS,
          SOUND_GUIDE_ITEMS,
          JOKES_BANK,
        } from './src/data/courseData';
        export { VOCAB_CATEGORIES, VOCAB_CATEGORY_MAP } from './src/data/vocabCategories';
        export { generateRandomTest } from './src/utils/testGenerator';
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
    SOUND_GUIDE_ITEMS,
    JOKES_BANK,
    VOCAB_CATEGORY_MAP,
    generateRandomTest,
  } = data;

  const errors = [];
  const warnings = [];

  const nonEmpty = (v) => typeof v === 'string' && v.trim().length > 0;
  const hasCyrillic = (s) => /[\u0400-\u04FF]/.test(String(s || ''));

  const validModules = new Set(['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12']);
  const validPos = new Set([
    'noun',
    'verb',
    'adjective',
    'adverb',
    'pronoun',
    'preposition',
    'number',
    'question',
    'phrase',
    'slang',
  ]);
  const validRegisters = new Set(['alus', 'kepara', 'universal', 'slang', 'kasar']);
  const validLabs = new Set([
    'sound-dialect-studio',
    'register-politeness-lab',
    'family-addressing-lab',
    'rupiah-bargain-lab',
    'shop-warung-roleplay',
    'warung-order-builder',
    'sentence-bridge-lab',
    'bali-compass-scooter-lab',
    'chat-romance-simulator',
    'health-emergency-lab',
    'slang-humor-decoder',
    'culture-kasar-arena',
  ]);

  // Explicit/vulgar words prohibited inside Module 12 public quiz & Final Exam
  const EXPLICIT_TERM_REGEX =
    /\b(naskeleng|nas\s*kleng|ngentot|memek|kontol|peju|jembut|coli|sange|bokep|lonte|sundel|pelacur|jancuk|bangsat|bajingan|brengsek|goblok|anjing|asu|cicing|bangkung|tai\s*kucing|ndasmu|kemplung|ngenceh|meju)\b/i;

  // 1. Vocabulary Bank checks
  console.log(`Vocab total: ${ALL_VOCAB.length}`);
  if (ALL_VOCAB.length < 700) {
    errors.push(`ALL_VOCAB expected >= 700 entries, got ${ALL_VOCAB.length}`);
  }

  const seenIds = new Set();
  const seenTriples = new Set();
  const catCounts = {};
  let dialectDiffCount = 0;
  let baliBulelengCount = 0;
  let baliAlusCount = 0;
  let isAdultCount = 0;
  let kasarAdultCount = 0;

  for (const e of ALL_VOCAB) {
    if (!nonEmpty(e.id) || seenIds.has(e.id)) {
      errors.push(`Duplicate or empty vocab id: ${e.id}`);
    }
    seenIds.add(e.id);

    const tripleKey = `${String(e.mk || '').trim().toLowerCase()}|${String(e.idText || '').trim().toLowerCase()}|${String(e.baliDenpasar || '').trim().toLowerCase()}`;
    if (seenTriples.has(tripleKey)) {
      warnings.push(`Duplicate (mk, idText, baliDenpasar): ${e.id} -> ${tripleKey}`);
    }
    seenTriples.add(tripleKey);

    if (!VOCAB_CATEGORY_MAP[e.category]) {
      errors.push(`Invalid category on ${e.id}: ${e.category}`);
    }
    catCounts[e.category] = (catCounts[e.category] || 0) + 1;

    if (!validModules.has(e.moduleId)) {
      errors.push(`Invalid moduleId on ${e.id}: ${e.moduleId}`);
    }
    if (!validPos.has(e.pos)) {
      errors.push(`Invalid pos on ${e.id}: ${e.pos}`);
    }
    if (!validRegisters.has(e.register)) {
      errors.push(`Invalid register on ${e.id}: ${e.register}`);
    }

    const requiredFields = [
      'mk',
      'idText',
      'idPhonetic',
      'baliDenpasar',
      'baliPhonetic',
      'exampleMk',
      'exampleId',
      'exampleBali',
    ];
    for (const field of requiredFields) {
      if (!nonEmpty(e[field])) {
        errors.push(`Empty required field "${field}" on ${e.id}`);
      }
    }

    if (nonEmpty(e.mk) && !hasCyrillic(e.mk)) {
      warnings.push(`mk without Cyrillic on ${e.id}: ${e.mk}`);
    }

    if (e.category === 'kasar-adult') {
      kasarAdultCount++;
      if (e.isAdult !== true) {
        errors.push(`kasar-adult entry ${e.id} MUST have isAdult: true (got ${e.isAdult})`);
      }
      if (e.register !== 'kasar') {
        warnings.push(`kasar-adult entry ${e.id} has register "${e.register}" (expected "kasar")`);
      }
    }

    if (e.isAdult === true) isAdultCount++;
    if (e.dialectDiff === true) {
      dialectDiffCount++;
      if (!nonEmpty(e.baliBuleleng)) {
        warnings.push(`dialectDiff: true without baliBuleleng on ${e.id}`);
      }
    }
    if (nonEmpty(e.baliBuleleng)) baliBulelengCount++;
    if (nonEmpty(e.baliAlus)) baliAlusCount++;
  }

  console.log('Vocab per category:', catCounts);
  console.log(`dialectDiff (Buleleng vs Denpasar): ${dialectDiffCount}`);
  console.log(`Entries with baliBuleleng: ${baliBulelengCount}`);
  console.log(`Entries with baliAlus: ${baliAlusCount}`);
  console.log(`Entries with isAdult: true: ${isAdultCount} (kasar-adult category: ${kasarAdultCount})`);

  // 2. Modules, Lessons, Labs & Quizzes
  console.log(`Modules: ${COURSE_MODULES.length}, Total lessons: ${TOTAL_LESSONS}`);
  if (COURSE_MODULES.length !== 12) {
    errors.push(`Expected 12 modules, got ${COURSE_MODULES.length}`);
  }
  if (TOTAL_LESSONS !== 36) {
    errors.push(`Expected 36 TOTAL_LESSONS, got ${TOTAL_LESSONS}`);
  }

  const seenLessonIds = new Set();
  const seenQuizIds = new Set();
  const usedLabs = new Set();
  let totalQuizzes = 0;

  for (const m of COURSE_MODULES) {
    if (!validModules.has(m.id)) {
      errors.push(`Invalid module id: ${m.id}`);
    }
    if (!Array.isArray(m.lessons) || m.lessons.length !== 3) {
      errors.push(`Module ${m.id} expected 3 lessons, got ${m.lessons?.length}`);
    }
    if (!Array.isArray(m.quiz) || m.quiz.length !== 8) {
      errors.push(`Module ${m.id} expected 8 quiz questions, got ${m.quiz?.length}`);
    }

    const moduleLabs = [];
    for (const l of m.lessons || []) {
      if (!nonEmpty(l.id) || seenLessonIds.has(l.id)) {
        errors.push(`Duplicate or empty lesson id: ${l.id}`);
      }
      seenLessonIds.add(l.id);
      for (const s of l.sections || []) {
        if (s.labId) {
          if (!validLabs.has(s.labId)) {
            errors.push(`Invalid labId in ${l.id}: ${s.labId}`);
          }
          moduleLabs.push(s.labId);
          if (usedLabs.has(s.labId)) {
            errors.push(`labId reused across modules in ${l.id}: ${s.labId}`);
          }
          usedLabs.add(s.labId);
        }
      }
    }

    if (moduleLabs.length !== 1) {
      errors.push(`Module ${m.id} expected exactly 1 labId, got ${moduleLabs.length} (${moduleLabs.join(', ')})`);
    }

    for (const q of m.quiz || []) {
      totalQuizzes++;
      if (!nonEmpty(q.id) || seenQuizIds.has(q.id)) {
        errors.push(`Duplicate or empty quiz id: ${q.id}`);
      }
      seenQuizIds.add(q.id);
      if (
        !Array.isArray(q.options) ||
        q.options.length < 2 ||
        typeof q.correctIndex !== 'number' ||
        q.correctIndex < 0 ||
        q.correctIndex >= q.options.length
      ) {
        errors.push(`Invalid quiz options/correctIndex on ${q.id}`);
      }
      if (!nonEmpty(q.question) || !nonEmpty(q.explanation)) {
        errors.push(`Missing question or explanation on quiz ${q.id}`);
      }

      if (m.id === 'm12') {
        const joined = [q.question, q.scenario || '', q.explanation, ...(q.options || [])].join(' ');
        const match = joined.match(EXPLICIT_TERM_REGEX);
        if (match) {
          errors.push(`Module 12 quiz ${q.id} contains explicit/rude term "${match[0]}" — must stay clean!`);
        }
      }
    }
  }

  if (totalQuizzes !== 96) {
    errors.push(`Expected 96 total module quiz questions, got ${totalQuizzes}`);
  }
  for (const lid of validLabs) {
    if (!usedLabs.has(lid)) {
      errors.push(`LabId never embedded in any module: ${lid}`);
    }
  }

  // 3. Final Exam
  console.log(`Final exam questions: ${FINAL_EXAM_QUESTIONS.length}`);
  if (FINAL_EXAM_QUESTIONS.length !== 50) {
    errors.push(`Expected 50 final exam questions, got ${FINAL_EXAM_QUESTIONS.length}`);
  }
  const seenExamIds = new Set();
  for (const q of FINAL_EXAM_QUESTIONS) {
    if (!nonEmpty(q.id) || seenExamIds.has(q.id)) {
      errors.push(`Duplicate or empty final exam id: ${q.id}`);
    }
    seenExamIds.add(q.id);
    if (
      !Array.isArray(q.options) ||
      q.options.length < 2 ||
      typeof q.correctIndex !== 'number' ||
      q.correctIndex < 0 ||
      q.correctIndex >= q.options.length
    ) {
      errors.push(`Invalid final exam options/correctIndex on ${q.id}`);
    }
    const joined = [q.question, q.scenario || '', q.explanation, ...(q.options || [])].join(' ');
    const match = joined.match(EXPLICIT_TERM_REGEX);
    if (match) {
      errors.push(`Final exam question ${q.id} contains explicit/rude term "${match[0]}" — must stay clean!`);
    }
  }

  // 4. Grammar Test Bank
  const grammarAdult = GRAMMAR_TEST_BANK.filter((g) => g.isAdult).length;
  console.log(`Grammar test bank: ${GRAMMAR_TEST_BANK.length} items (${grammarAdult} adult)`);
  if (GRAMMAR_TEST_BANK.length < 45) {
    errors.push(`GRAMMAR_TEST_BANK expected >= 45 items, got ${GRAMMAR_TEST_BANK.length}`);
  }
  const validGrammarTypes = new Set([
    'register-pick',
    'dialect-compare',
    'word-order',
    'scenario-reply',
    'id-bali-bridge',
  ]);
  const seenGrammarIds = new Set();
  for (const g of GRAMMAR_TEST_BANK) {
    if (!nonEmpty(g.id) || seenGrammarIds.has(g.id)) {
      errors.push(`Duplicate or empty grammar item id: ${g.id}`);
    }
    seenGrammarIds.add(g.id);
    if (!validModules.has(g.moduleId)) {
      errors.push(`Invalid moduleId on grammar item ${g.id}: ${g.moduleId}`);
    }
    if (!validGrammarTypes.has(g.type)) {
      errors.push(`Invalid type on grammar item ${g.id}: ${g.type}`);
    }
    if (!nonEmpty(g.promptMk) || !nonEmpty(g.explanationMk)) {
      errors.push(`Missing promptMk/explanationMk on grammar item ${g.id}`);
    }
    if (g.type === 'word-order') {
      if (!Array.isArray(g.tokens) || !Array.isArray(g.correctOrder) || g.tokens.length !== g.correctOrder.length) {
        errors.push(`Invalid word-order tokens on grammar item ${g.id}`);
      } else {
        const sortedA = [...g.tokens].sort().join('|');
        const sortedB = [...g.correctOrder].sort().join('|');
        if (sortedA !== sortedB) {
          errors.push(`word-order token mismatch on grammar item ${g.id}`);
        }
      }
    } else if (
      !Array.isArray(g.options) ||
      g.options.length < 2 ||
      typeof g.correctIndex !== 'number' ||
      g.correctIndex < 0 ||
      g.correctIndex >= g.options.length
    ) {
      errors.push(`Invalid MC options/correctIndex on grammar item ${g.id}`);
    }
  }

  // 5. Cheat Sheets
  console.log(`Cheat sheets: ${CHEAT_SHEETS.length}`);
  if (CHEAT_SHEETS.length !== 8) {
    errors.push(`CHEAT_SHEETS expected 8 items, got ${CHEAT_SHEETS.length}`);
  }
  const seenSheetIds = new Set();
  for (const s of CHEAT_SHEETS) {
    if (!nonEmpty(s.id) || seenSheetIds.has(s.id)) {
      errors.push(`Duplicate or empty cheat sheet id: ${s.id}`);
    }
    seenSheetIds.add(s.id);
    if (!nonEmpty(s.title) || !Array.isArray(s.sections) || s.sections.length === 0) {
      errors.push(`Cheat sheet ${s.id} missing title or sections`);
    }
  }

  // 6. Sound Guide Items
  console.log(`Sound guide items: ${SOUND_GUIDE_ITEMS.length}`);
  if (SOUND_GUIDE_ITEMS.length < 14) {
    errors.push(`SOUND_GUIDE_ITEMS expected >= 14 items, got ${SOUND_GUIDE_ITEMS.length}`);
  }
  for (const item of SOUND_GUIDE_ITEMS) {
    if (!nonEmpty(item.symbol) || !nonEmpty(item.name) || !nonEmpty(item.mkSound) || !nonEmpty(item.tipMk)) {
      errors.push(`Sound guide item missing required field: ${JSON.stringify(item)}`);
    }
  }

  // 7. Jokes Bank
  const jokesAdult = JOKES_BANK.filter((j) => j.isAdult).length;
  console.log(`Jokes bank: ${JOKES_BANK.length} items (${JOKES_BANK.length - jokesAdult} clean, ${jokesAdult} adult)`);
  if (JOKES_BANK.length < 16) {
    errors.push(`JOKES_BANK expected >= 16 items, got ${JOKES_BANK.length}`);
  }
  const seenJokeIds = new Set();
  for (const j of JOKES_BANK) {
    if (!nonEmpty(j.id) || seenJokeIds.has(j.id)) {
      errors.push(`Duplicate or empty joke id: ${j.id}`);
    }
    seenJokeIds.add(j.id);
    for (const f of ['titleMk', 'setupMk', 'lineId', 'lineBali', 'punchlineMk', 'meaningNoteMk']) {
      if (!nonEmpty(j[f])) {
        errors.push(`Joke ${j.id} missing required field "${f}"`);
      }
    }
  }

  // 8. Smoke-test Random Test Generator (both safe & adult modes)
  const allKinds = [
    'mk-to-id',
    'mk-to-bali',
    'id-to-bali',
    'bali-to-id',
    'register-pick',
    'dialect-compare',
    'word-order',
    'scenario-reply',
  ];

  for (const includeAdult of [false, true]) {
    for (const count of [10, 20, 30, 50]) {
      const result = generateRandomTest(
        { scope: 'all', types: allKinds, count, includeAdult, prioritizeWeak: true },
        ALL_VOCAB,
        GRAMMAR_TEST_BANK,
        [],
        [],
        {}
      );
      const qs = result.questions;
      if (qs.length !== count) {
        errors.push(`generateRandomTest(includeAdult=${includeAdult}, count=${count}) returned ${qs.length}`);
      }
      const qIds = new Set();
      for (const q of qs) {
        if (qIds.has(q.id)) errors.push(`Duplicate question id in generated test: ${q.id}`);
        qIds.add(q.id);
        if (!includeAdult && (q.isAdult || q.category === 'kasar-adult')) {
          errors.push(`Adult item leaked into safe test: ${q.id}`);
        }
        if (q.kind === 'word-order') {
          if (!q.tokens?.length || !q.correctOrder?.length) {
            errors.push(`Empty word-order question: ${q.id}`);
          }
        } else {
          if (!q.options || q.options.length < 2) {
            errors.push(`Too few options for ${q.id}: ${q.options?.length}`);
          } else {
            const uniq = new Set(q.options.map((o) => String(o).trim().toLowerCase()));
            if (uniq.size !== q.options.length) {
              errors.push(`Duplicate distractor in ${q.id}: ${q.options.join(' || ')}`);
            }
          }
          if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex >= (q.options?.length || 0)) {
            errors.push(`Bad correctIndex in ${q.id}`);
          }
        }
      }
    }
  }

  // Optional TSV export for Balinese & Buleleng review
  if (exportReview) {
    const outTsv = path.join(COURSE_DIR, 'review-bali-entries.tsv');
    const cleanCell = (v) => String(v ?? '').replace(/[\t\r\n]+/g, ' ').trim();
    const lines = [
      [
        'id',
        'category',
        'register',
        'isAdult',
        'dialectDiff',
        'mk',
        'idText',
        'baliDenpasar',
        'baliBuleleng',
        'baliAlus',
        'noteMk',
      ].join('\t'),
    ];
    for (const e of ALL_VOCAB) {
      lines.push(
        [
          e.id,
          e.category,
          e.register,
          e.isAdult ? 'true' : 'false',
          e.dialectDiff ? 'true' : 'false',
          e.mk,
          e.idText,
          e.baliDenpasar,
          e.baliBuleleng || '',
          e.baliAlus || '',
          e.noteMk || '',
        ]
          .map(cleanCell)
          .join('\t')
      );
    }
    fs.writeFileSync(outTsv, '\uFEFF' + lines.join('\n'), 'utf8');
    console.log(`Exported review TSV -> ${outTsv} (${lines.length - 1} rows)`);
  }

  if (warnings.length) {
    console.log('\nWARNINGS:');
    for (const w of warnings) console.log('  [WARN]', w);
  }
  if (errors.length) {
    console.error('\nERRORS:');
    for (const err of errors) console.error('  [ERR]', err);
    process.exitCode = 1;
  } else {
    console.log('\nALL DATA INTEGRITY CHECKS PASSED!');
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
