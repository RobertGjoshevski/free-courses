import type {
  CourseModule,
  GrammaticalGender,
  GrammarTestItem,
  RandomQuestionKind,
  RandomTestConfig,
  RandomTestQuestion,
  RandomTestScope,
  VerbPresentConjugation,
  VocabEntry,
  VocabStatsRecord,
} from '../types/course';

export const ALL_QUESTION_KINDS: RandomQuestionKind[] = [
  'mk-to-id',
  'id-to-mk',
  'cyrillic-latin',
  'article-gender',
  'verb-conjugation',
  'word-order',
  'scenario-reply',
  'pronoun-register',
];

export const QUESTION_KIND_META: Record<
  RandomQuestionKind,
  {
    label: string;
    shortLabel: string;
    description: string;
    source: 'vocab' | 'grammar' | 'hybrid';
    hex: string;
    badgeClass: string;
  }
> = {
  'mk-to-id': {
    label: 'Sirilik → Indonesia',
    shortLabel: 'MK → ID',
    description: 'Baca kata Makedonia dan pilih arti Bahasa Indonesia yang tepat.',
    source: 'vocab',
    hex: '#0EA5E9',
    badgeClass: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
  },
  'id-to-mk': {
    label: 'Indonesia → Sirilik',
    shortLabel: 'ID → MK',
    description: 'Pilih bentuk aksara Sirilik Makedonia untuk arti yang diberikan.',
    source: 'vocab',
    hex: '#3B82F6',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  },
  'cyrillic-latin': {
    label: 'Baca Sirilik → Latin',
    shortLabel: 'Sirilik → Latin',
    description: 'Latih membaca huruf Sirilik (termasuk huruf teman palsu) ke Latin.',
    source: 'vocab',
    hex: '#6366F1',
    badgeClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  'article-gender': {
    label: 'Artikel & Gender',
    shortLabel: 'Gender/Artikel',
    description: 'Tentukan gender (M/F/N/PL) dan akhiran tertentu (-от/-та/-то/-те).',
    source: 'hybrid',
    hex: '#10B981',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  },
  'verb-conjugation': {
    label: 'Konjugasi Kata Kerja',
    shortLabel: 'Konjugasi',
    description: 'Pilih bentuk kata kerja sesuai subjek (јас, ти, тој, ние, вие, тие).',
    source: 'hybrid',
    hex: '#F97316',
    badgeClass: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
  },
  'word-order': {
    label: 'Susun Kalimat',
    shortLabel: 'Susun Kalimat',
    description: 'Ketuk potongan kata untuk menyusun kalimat Makedonia yang alami.',
    source: 'grammar',
    hex: '#8B5CF6',
    badgeClass: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
  },
  'scenario-reply': {
    label: 'Respon Situasi',
    shortLabel: 'Situasi',
    description: 'Pilih balasan tepat untuk belanja, diet halal, apotek, taksi & darurat.',
    source: 'grammar',
    hex: '#EC4899',
    badgeClass: 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300',
  },
  'pronoun-register': {
    label: 'Pronomina & Kesopanan',
    shortLabel: 'Ти / Вие',
    description: 'Bedakan sapaan akrab Ти, sopan Вие, klitik, dan pertanyaan дали/ли.',
    source: 'grammar',
    hex: '#D97706',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
  },
};

export interface ScopeSummary {
  vocabCount: number;
  grammarCount: number;
  totalEligibleByType: Record<RandomQuestionKind, number>;
  totalEligible: number;
}

const CYRILLIC_RE = /[А-Яа-яЃЌЉЊЏЅѓќљњџѕ]/;
const DEFINITE_SUFFIXES = ['от', 'та', 'то', 'те'] as const;

const GENDER_LABEL_MAP: Record<GrammaticalGender, string> = {
  m: 'Maskulin (-от)',
  f: 'Feminin (-та)',
  n: 'Netral (-то)',
  pl: 'Jamak (-те)',
};

const PRONOUN_META: {
  key: keyof VerbPresentConjugation;
  label: string;
  mk: string;
  id: string;
}[] = [
  { key: 'jas', label: 'јас (saya)', mk: 'јас', id: 'saya' },
  { key: 'ti', label: 'ти (kamu)', mk: 'ти', id: 'kamu' },
  { key: 'toj', label: 'тој/таа/тоа (dia)', mk: 'тој/таа/тоа', id: 'dia' },
  { key: 'nie', label: 'ние (kami/kita)', mk: 'ние', id: 'kami/kita' },
  { key: 'vie', label: 'вие (Anda/kalian)', mk: 'вие', id: 'Anda/kalian' },
  { key: 'tie', label: 'тие (mereka)', mk: 'тие', id: 'mereka' },
];

export function isWeakVocab(stats?: VocabStatsRecord): boolean {
  if (!stats) return false;
  return stats.wrong > stats.right || (stats.wrong > 0 && stats.right < 3);
}

export function hasCyrillic(text: string): boolean {
  return CYRILLIC_RE.test(text);
}

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function weightedShuffleVocab(
  entries: VocabEntry[],
  vocabStats: Record<string, VocabStatsRecord>,
  prioritizeWeak: boolean,
  rng: () => number
): VocabEntry[] {
  if (!prioritizeWeak) {
    return shuffle(entries, rng);
  }
  // Efraimidis-Spirakis weighted random permutation (no duplicates).
  return entries
    .map((entry) => {
      const stat = vocabStats[entry.id];
      let weight = 2; // never practiced yet
      if (isWeakVocab(stat)) {
        weight = 5;
      } else if (stat && stat.right >= 3 && stat.wrong === 0) {
        weight = 1;
      }
      const u = Math.max(1e-6, rng());
      const key = Math.pow(u, 1 / weight);
      return { entry, key };
    })
    .sort((a, b) => b.key - a.key)
    .map((x) => x.entry);
}

export function filterVocabByScope(
  scope: RandomTestScope,
  vocab: VocabEntry[],
  vocabStats: Record<string, VocabStatsRecord>,
  starredIds: string[],
  masteredIds: string[]
): VocabEntry[] {
  if (scope === 'all') return [...vocab];
  if (scope === 'starred') {
    const starred = new Set(starredIds);
    return vocab.filter((v) => starred.has(v.id));
  }
  if (scope === 'weak') {
    return vocab.filter((v) => isWeakVocab(vocabStats[v.id]));
  }
  if (scope === 'unmastered') {
    const mastered = new Set(masteredIds);
    return vocab.filter((v) => !mastered.has(v.id));
  }
  if (scope.startsWith('cat:')) {
    const catId = scope.slice(4);
    return vocab.filter((v) => v.category === catId);
  }
  if (scope.startsWith('mod:')) {
    const modId = scope.slice(4);
    return vocab.filter((v) => v.moduleId === modId);
  }
  return [...vocab];
}

export function filterGrammarByScope(
  scope: RandomTestScope,
  grammarBank: GrammarTestItem[],
  scopedVocab: VocabEntry[]
): GrammarTestItem[] {
  if (scope === 'all') return [...grammarBank];
  if (scope.startsWith('mod:')) {
    const modId = scope.slice(4);
    return grammarBank.filter((g) => g.moduleId === modId);
  }
  if (scope.startsWith('cat:')) {
    const modIds = new Set(scopedVocab.map((v) => v.moduleId));
    return grammarBank.filter((g) => modIds.has(g.moduleId));
  }
  // Vocab-personal scopes (starred / weak / unmastered) only pull grammar
  // dynamically from the scoped nouns/verbs so questions strictly match those words.
  return [];
}

function isEligibleForCyrillicLatin(entry: VocabEntry): boolean {
  if (!hasCyrillic(entry.mk)) return false;
  if (!entry.latin || !entry.latin.trim()) return false;
  if (normalize(entry.mk) === normalize(entry.latin)) return false;
  return true;
}

function isEligibleForDynamicArticle(entry: VocabEntry): boolean {
  return (
    entry.pos === 'noun' &&
    Boolean(entry.gender) &&
    Boolean(entry.definite && hasCyrillic(entry.definite))
  );
}

function isEligibleForDynamicVerb(entry: VocabEntry): boolean {
  return Boolean(entry.verbPresent && Object.values(entry.verbPresent).every((f) => Boolean(f?.trim())));
}

function isValidMcGrammarItem(item: GrammarTestItem): boolean {
  if (!Array.isArray(item.options) || item.options.length < 2) return false;
  if (typeof item.correctIndex !== 'number') return false;
  if (item.correctIndex < 0 || item.correctIndex >= item.options.length) return false;
  return true;
}

function isValidWordOrderItem(item: GrammarTestItem): boolean {
  if (!Array.isArray(item.tokens) || !Array.isArray(item.correctOrder)) return false;
  if (item.correctOrder.length < 2 || item.tokens.length !== item.correctOrder.length) return false;
  const counts = new Map<string, number>();
  for (const t of item.tokens) counts.set(t, (counts.get(t) ?? 0) + 1);
  for (const t of item.correctOrder) {
    const c = counts.get(t) ?? 0;
    if (c <= 0) return false;
    counts.set(t, c - 1);
  }
  return true;
}

export function getScopeSummary(
  scope: RandomTestScope,
  vocab: VocabEntry[],
  grammarBank: GrammarTestItem[],
  vocabStats: Record<string, VocabStatsRecord>,
  starredIds: string[],
  masteredIds: string[]
): ScopeSummary {
  const scopedVocab = filterVocabByScope(scope, vocab, vocabStats, starredIds, masteredIds);
  const scopedGrammar = filterGrammarByScope(scope, grammarBank, scopedVocab);

  const uniqueMeanings = new Set(vocab.map((v) => normalize(v.idMeaning))).size;
  const uniqueMk = new Set(vocab.map((v) => normalize(v.mk))).size;
  const uniqueLatin = new Set(
    vocab.filter(isEligibleForCyrillicLatin).map((v) => normalize(v.latin))
  ).size;

  const grammarArticle = scopedGrammar.filter(
    (g) => g.type === 'article-gender' && isValidMcGrammarItem(g)
  ).length;
  const grammarVerb = scopedGrammar.filter(
    (g) => g.type === 'verb-conjugation' && isValidMcGrammarItem(g)
  ).length;
  const grammarWordOrder = scopedGrammar.filter(
    (g) => g.type === 'word-order' && isValidWordOrderItem(g)
  ).length;
  const grammarScenario = scopedGrammar.filter(
    (g) => g.type === 'scenario-reply' && isValidMcGrammarItem(g)
  ).length;
  const grammarRegister = scopedGrammar.filter(
    (g) => g.type === 'pronoun-register' && isValidMcGrammarItem(g)
  ).length;

  const dynamicArticle = scopedVocab.filter(isEligibleForDynamicArticle).length;
  const dynamicVerb = scopedVocab.filter(isEligibleForDynamicVerb).length;

  const totalEligibleByType: Record<RandomQuestionKind, number> = {
    'mk-to-id': uniqueMeanings >= 4 ? scopedVocab.length : 0,
    'id-to-mk': uniqueMk >= 4 ? scopedVocab.length : 0,
    'cyrillic-latin':
      uniqueLatin >= 4 ? scopedVocab.filter(isEligibleForCyrillicLatin).length : 0,
    'article-gender': grammarArticle + dynamicArticle,
    'verb-conjugation': grammarVerb + dynamicVerb,
    'word-order': grammarWordOrder,
    'scenario-reply': grammarScenario,
    'pronoun-register': grammarRegister,
  };

  return {
    vocabCount: scopedVocab.length,
    grammarCount:
      grammarArticle + grammarVerb + grammarWordOrder + grammarScenario + grammarRegister,
    totalEligibleByType,
    totalEligible:
      scopedVocab.length +
      grammarArticle +
      grammarVerb +
      grammarWordOrder +
      grammarScenario +
      grammarRegister,
  };
}

function pickDistractors<T extends VocabEntry>(
  target: VocabEntry,
  allVocab: VocabEntry[],
  getValue: (v: VocabEntry) => string,
  rng: () => number,
  needed = 3,
  extraFilter?: (v: VocabEntry) => boolean
): T[] {
  const usedValues = new Set<string>([normalize(getValue(target))]);
  const picked: VocabEntry[] = [];

  const buckets = [
    allVocab.filter((v) => v.id !== target.id && v.category === target.category && v.pos === target.pos),
    allVocab.filter((v) => v.id !== target.id && v.category === target.category && v.pos !== target.pos),
    allVocab.filter((v) => v.id !== target.id && v.category !== target.category && v.pos === target.pos),
    allVocab.filter((v) => v.id !== target.id && v.category !== target.category && v.pos !== target.pos),
  ];

  for (const bucket of buckets) {
    if (picked.length >= needed) break;
    const shuffled = shuffle(bucket, rng);
    for (const candidate of shuffled) {
      if (picked.length >= needed) break;
      if (extraFilter && !extraFilter(candidate)) continue;
      const val = getValue(candidate);
      const norm = normalize(val);
      if (!norm || usedValues.has(norm)) continue;
      usedValues.add(norm);
      picked.push(candidate);
    }
  }

  return picked as T[];
}

function shuffleOptionsWithIndex(
  rawOptions: { text: string; subtext?: string; isCorrect: boolean }[],
  rng: () => number
): { options: string[]; optionSubtexts: (string | undefined)[]; correctIndex: number } {
  const shuffled = shuffle(rawOptions, rng);
  return {
    options: shuffled.map((o) => o.text),
    optionSubtexts: shuffled.map((o) => o.subtext),
    correctIndex: Math.max(
      0,
      shuffled.findIndex((o) => o.isCorrect)
    ),
  };
}

function buildMkToId(
  entry: VocabEntry,
  allVocab: VocabEntry[],
  rng: () => number
): RandomTestQuestion | null {
  const distractors = pickDistractors(entry, allVocab, (v) => v.idMeaning, rng, 3);
  if (distractors.length < 3) return null;

  const packed = shuffleOptionsWithIndex(
    [
      { text: entry.idMeaning, isCorrect: true },
      ...distractors.map((d) => ({ text: d.idMeaning, isCorrect: false })),
    ],
    rng
  );

  return {
    id: `mk-to-id-${entry.id}`,
    kind: 'mk-to-id',
    moduleId: entry.moduleId,
    category: entry.category,
    vocabId: entry.id,
    promptLabel: 'Arti Kata',
    promptMain: entry.mk,
    promptSub: entry.latin,
    promptPhonetic: entry.phonetic,
    options: packed.options,
    correctIndex: packed.correctIndex,
    explanation: `${entry.mk} (${entry.latin} · ${entry.phonetic}) berarti "${entry.idMeaning}". Contoh: ${entry.exampleMk} — "${entry.exampleId}".`,
    balineseTip: entry.balineseNote,
  };
}

function buildIdToMk(
  entry: VocabEntry,
  allVocab: VocabEntry[],
  rng: () => number
): RandomTestQuestion | null {
  const distractors = pickDistractors(entry, allVocab, (v) => v.mk, rng, 3);
  if (distractors.length < 3) return null;

  const packed = shuffleOptionsWithIndex(
    [
      { text: entry.mk, subtext: entry.latin, isCorrect: true },
      ...distractors.map((d) => ({ text: d.mk, subtext: d.latin, isCorrect: false })),
    ],
    rng
  );

  return {
    id: `id-to-mk-${entry.id}`,
    kind: 'id-to-mk',
    moduleId: entry.moduleId,
    category: entry.category,
    vocabId: entry.id,
    promptLabel: 'Bahasa Makedonia',
    promptMain: entry.idMeaning,
    options: packed.options,
    optionSubtexts: packed.optionSubtexts,
    correctIndex: packed.correctIndex,
    explanation: `"${entry.idMeaning}" dalam bahasa Makedonia adalah ${entry.mk} (${entry.latin} · ${entry.phonetic}). Contoh: ${entry.exampleMk} — "${entry.exampleId}".`,
    balineseTip: entry.balineseNote,
  };
}

function buildCyrillicLatin(
  entry: VocabEntry,
  allVocab: VocabEntry[],
  rng: () => number
): RandomTestQuestion | null {
  if (!isEligibleForCyrillicLatin(entry)) return null;
  // Prefer similar-length distractors with same initial letter when possible for real reading practice.
  const firstChar = entry.latin.trim()[0]?.toLowerCase() ?? '';
  const used = new Set<string>([normalize(entry.latin)]);
  const chosen: VocabEntry[] = [];

  const similar = shuffle(
    allVocab.filter(
      (v) =>
        v.id !== entry.id &&
        isEligibleForCyrillicLatin(v) &&
        v.latin.trim()[0]?.toLowerCase() === firstChar &&
        Math.abs(v.latin.length - entry.latin.length) <= 4
    ),
    rng
  );

  for (const c of similar) {
    if (chosen.length >= 3) break;
    const norm = normalize(c.latin);
    if (!used.has(norm)) {
      used.add(norm);
      chosen.push(c);
    }
  }

  if (chosen.length < 3) {
    const rest = pickDistractors(
      entry,
      allVocab,
      (v) => v.latin,
      rng,
      3 - chosen.length,
      (v) => isEligibleForCyrillicLatin(v) && !used.has(normalize(v.latin))
    );
    chosen.push(...rest);
  }

  if (chosen.length < 3) return null;

  const packed = shuffleOptionsWithIndex(
    [
      { text: entry.latin, isCorrect: true },
      ...chosen.map((d) => ({ text: d.latin, isCorrect: false })),
    ],
    rng
  );

  return {
    id: `cyr-lat-${entry.id}`,
    kind: 'cyrillic-latin',
    moduleId: entry.moduleId,
    category: entry.category,
    vocabId: entry.id,
    promptLabel: 'Baca Aksara Sirilik',
    promptMain: entry.mk,
    options: packed.options,
    correctIndex: packed.correctIndex,
    explanation: `${entry.mk} dibaca "${entry.latin}" (pelafalan Indonesia: ${entry.phonetic}) dan berarti "${entry.idMeaning}".`,
    balineseTip: entry.balineseNote,
  };
}

function buildDynamicArticleGender(entry: VocabEntry): RandomTestQuestion | null {
  if (!isEligibleForDynamicArticle(entry) || !entry.gender || !entry.definite) return null;
  const def = entry.definite.trim();
  const genderLabel = GENDER_LABEL_MAP[entry.gender];
  const matchedSuffix = DEFINITE_SUFFIXES.find((suf) => def.endsWith(suf));
  const isSingleWord = !entry.mk.trim().includes(' ') && !def.includes(' ');

  if (isSingleWord && matchedSuffix && def.length > 2) {
    const stem = def.slice(0, -2);
    const distractors = DEFINITE_SUFFIXES.filter((s) => s !== matchedSuffix).map(
      (s) => `${stem}${s}`
    );
    const uniqueOpts = Array.from(new Set([def, ...distractors]));
    if (uniqueOpts.length === 4) {
      const exceptionNote =
        entry.gender === 'm' && matchedSuffix !== 'от'
          ? ` Catatan: meski termasuk Maskulin, kata ini berakhiran vokal sehingga artikelnya memakai -${matchedSuffix}.`
          : entry.gender === 'pl' && matchedSuffix !== 'те'
            ? ` Catatan: bentuk jamak kata ini memakai artikel -${matchedSuffix}.`
            : '';

      const ordered = uniqueOpts.map((text) => ({ text, isCorrect: text === def }));
      // Deterministic sort? No, caller passes rng below in wrapper; let's shuffle there or keep clean.
      return {
        id: `art-dyn-${entry.id}`,
        kind: 'article-gender',
        moduleId: entry.moduleId,
        category: entry.category,
        vocabId: entry.id,
        promptLabel: 'Artikel Tertentu (-от/-та/-то/-те)',
        promptMain: entry.mk,
        promptSub: entry.latin,
        promptPhonetic: entry.phonetic,
        options: ordered.map((o) => o.text),
        correctIndex: ordered.findIndex((o) => o.isCorrect),
        explanation: `${entry.mk} ("${entry.idMeaning}") bergender ${genderLabel}, sehingga bentuk tertentunya adalah ${def}.${exceptionNote}${entry.plural ? ` Bentuk jamak: ${entry.plural}.` : ''}`,
        balineseTip: entry.balineseNote,
      };
    }
  }

  // Fallback for multi-word or irregular nouns: directly test grammatical gender.
  const allGenders: GrammaticalGender[] = ['m', 'f', 'n', 'pl'];
  const options = allGenders.map((g) => GENDER_LABEL_MAP[g]);
  return {
    id: `art-gen-${entry.id}`,
    kind: 'article-gender',
    moduleId: entry.moduleId,
    category: entry.category,
    vocabId: entry.id,
    promptLabel: 'Gender Kata Benda',
    promptMain: entry.mk,
    promptSub: entry.latin,
    promptPhonetic: entry.phonetic,
    options,
    correctIndex: allGenders.indexOf(entry.gender),
    explanation: `${entry.mk} ("${entry.idMeaning}") adalah kata benda ${genderLabel}. Bentuk tertentu: ${def}.${entry.plural ? ` Jamak: ${entry.plural}.` : ''}`,
    balineseTip: entry.balineseNote,
  };
}

function buildDynamicVerbConjugation(
  entry: VocabEntry,
  allVocab: VocabEntry[],
  rng: () => number
): RandomTestQuestion | null {
  if (!entry.verbPresent) return null;
  const conj = entry.verbPresent;
  const targetPronoun = PRONOUN_META[Math.floor(rng() * PRONOUN_META.length)];
  const correctForm = conj[targetPronoun.key]?.trim();
  if (!correctForm) return null;

  const used = new Set<string>([normalize(correctForm)]);
  const wrongForms: string[] = [];

  for (const form of shuffle(Object.values(conj), rng)) {
    if (wrongForms.length >= 3) break;
    const trimmed = form?.trim();
    if (!trimmed) continue;
    const norm = normalize(trimmed);
    if (!used.has(norm)) {
      used.add(norm);
      wrongForms.push(trimmed);
    }
  }

  if (wrongForms.length < 3) {
    const otherVerbs = shuffle(
      allVocab.filter((v) => v.id !== entry.id && v.verbPresent),
      rng
    );
    for (const ov of otherVerbs) {
      if (wrongForms.length >= 3) break;
      const candidate = ov.verbPresent?.[targetPronoun.key]?.trim();
      if (!candidate) continue;
      const norm = normalize(candidate);
      if (!used.has(norm)) {
        used.add(norm);
        wrongForms.push(candidate);
      }
    }
  }

  if (wrongForms.length < 3) return null;

  const packed = shuffleOptionsWithIndex(
    [
      { text: correctForm, isCorrect: true },
      ...wrongForms.map((text) => ({ text, isCorrect: false })),
    ],
    rng
  );

  const summaryTable = `јас ${conj.jas} · ти ${conj.ti} · тој/таа ${conj.toj} · ние ${conj.nie} · вие ${conj.vie} · тие ${conj.tie}`;

  return {
    id: `vrb-dyn-${entry.id}-${targetPronoun.key}`,
    kind: 'verb-conjugation',
    moduleId: entry.moduleId,
    category: entry.category,
    vocabId: entry.id,
    promptLabel: `Konjugasi Present · ${targetPronoun.label}`,
    promptMain: `${targetPronoun.mk} _____ (${entry.idMeaning})`,
    options: packed.options,
    correctIndex: packed.correctIndex,
    explanation: `Untuk subjek ${targetPronoun.label}, kata kerja ${entry.mk} ("${entry.idMeaning}") menjadi ${correctForm}. Pola lengkap: ${summaryTable}.`,
    balineseTip: entry.balineseNote,
  };
}

function buildFromGrammarItem(
  item: GrammarTestItem,
  rng: () => number
): RandomTestQuestion | null {
  if (item.type === 'word-order') {
    if (!isValidWordOrderItem(item) || !item.tokens || !item.correctOrder) return null;
    let shuffledTokens = shuffle(item.tokens, rng);
    const sameAsAnswer = shuffledTokens.every((t, idx) => t === item.correctOrder?.[idx]);
    if (sameAsAnswer && shuffledTokens.length > 1) {
      shuffledTokens = [...shuffledTokens.slice(1), shuffledTokens[0]];
    }
    return {
      id: `grm-${item.id}`,
      kind: 'word-order',
      moduleId: item.moduleId,
      promptLabel: 'Susun Kalimat',
      promptMain: item.promptId,
      promptSub: item.promptLatin,
      tokens: shuffledTokens,
      correctOrder: [...item.correctOrder],
      explanation: item.explanationId,
      balineseTip: item.balineseTip,
    };
  }

  if (!isValidMcGrammarItem(item) || !item.options || typeof item.correctIndex !== 'number') {
    return null;
  }

  const labelMap: Record<Exclude<GrammarTestItem['type'], 'word-order'>, string> = {
    'article-gender': 'Artikel & Gender',
    'verb-conjugation': 'Konjugasi Kata Kerja',
    'scenario-reply': 'Respon Situasi',
    'pronoun-register': 'Pronomina & Kesopanan',
  };

  const packed = shuffleOptionsWithIndex(
    item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.correctIndex,
    })),
    rng
  );

  return {
    id: `grm-${item.id}`,
    kind: item.type,
    moduleId: item.moduleId,
    promptLabel: labelMap[item.type],
    promptMain: item.promptMk ? item.promptMk : item.promptId,
    promptSub: item.promptMk ? item.promptId : item.promptLatin,
    options: packed.options,
    correctIndex: packed.correctIndex,
    explanation: item.explanationId,
    balineseTip: item.balineseTip,
  };
}

export function reshuffleQuestion(
  question: RandomTestQuestion,
  rng: () => number = Math.random
): RandomTestQuestion {
  if (question.kind === 'word-order' && question.tokens && question.correctOrder) {
    let tokens = shuffle(question.tokens, rng);
    if (tokens.length > 1 && tokens.every((t, i) => t === question.correctOrder?.[i])) {
      tokens = [...tokens.slice(1), tokens[0]];
    }
    return { ...question, tokens };
  }
  if (question.options && typeof question.correctIndex === 'number') {
    const packed = shuffleOptionsWithIndex(
      question.options.map((text, idx) => ({
        text,
        subtext: question.optionSubtexts?.[idx],
        isCorrect: idx === question.correctIndex,
      })),
      rng
    );
    return {
      ...question,
      options: packed.options,
      optionSubtexts: question.optionSubtexts ? packed.optionSubtexts : undefined,
      correctIndex: packed.correctIndex,
    };
  }
  return question;
}

export function generateRandomTest(
  config: RandomTestConfig,
  vocab: VocabEntry[],
  grammarBank: GrammarTestItem[],
  vocabStats: Record<string, VocabStatsRecord>,
  starredIds: string[],
  masteredIds: string[],
  rng: () => number = Math.random
): RandomTestQuestion[] {
  const selectedTypes = config.types.filter((t) => ALL_QUESTION_KINDS.includes(t));
  if (selectedTypes.length === 0 || config.count <= 0) return [];

  const scopedVocab = filterVocabByScope(config.scope, vocab, vocabStats, starredIds, masteredIds);
  const scopedGrammar = filterGrammarByScope(config.scope, grammarBank, scopedVocab);

  // Build per-kind candidate pools (weak-word prioritized for vocab-backed kinds).
  const queues = new Map<RandomQuestionKind, (() => RandomTestQuestion | null)[]>();

  for (const kind of selectedTypes) {
    const builders: { key: string; build: () => RandomTestQuestion | null; isWeak?: boolean }[] = [];

    if (kind === 'mk-to-id') {
      const ordered = weightedShuffleVocab(scopedVocab, vocabStats, config.prioritizeWeak, rng);
      for (const v of ordered) {
        builders.push({ key: v.id, build: () => buildMkToId(v, vocab, rng) });
      }
    } else if (kind === 'id-to-mk') {
      const ordered = weightedShuffleVocab(scopedVocab, vocabStats, config.prioritizeWeak, rng);
      for (const v of ordered) {
        builders.push({ key: v.id, build: () => buildIdToMk(v, vocab, rng) });
      }
    } else if (kind === 'cyrillic-latin') {
      const ordered = weightedShuffleVocab(
        scopedVocab.filter(isEligibleForCyrillicLatin),
        vocabStats,
        config.prioritizeWeak,
        rng
      );
      for (const v of ordered) {
        builders.push({ key: v.id, build: () => buildCyrillicLatin(v, vocab, rng) });
      }
    } else if (kind === 'article-gender') {
      const gItems = shuffle(
        scopedGrammar.filter((g) => g.type === 'article-gender' && isValidMcGrammarItem(g)),
        rng
      );
      const dynNouns = weightedShuffleVocab(
        scopedVocab.filter(isEligibleForDynamicArticle),
        vocabStats,
        config.prioritizeWeak,
        rng
      );
      const dynBuilders = dynNouns.map((v) => ({
        key: v.id,
        build: () => {
          const q = buildDynamicArticleGender(v);
          return q ? reshuffleQuestion(q, rng) : null;
        },
      }));
      const gBuilders = gItems.map((g) => ({
        key: g.id,
        build: () => buildFromGrammarItem(g, rng),
      }));
      // Interleave grammar items and dynamic nouns for richness.
      const maxLen = Math.max(gBuilders.length, dynBuilders.length);
      for (let i = 0; i < maxLen; i += 1) {
        if (i < gBuilders.length) builders.push(gBuilders[i]);
        if (i < dynBuilders.length) builders.push(dynBuilders[i]);
      }
    } else if (kind === 'verb-conjugation') {
      const gItems = shuffle(
        scopedGrammar.filter((g) => g.type === 'verb-conjugation' && isValidMcGrammarItem(g)),
        rng
      );
      const dynVerbs = weightedShuffleVocab(
        scopedVocab.filter(isEligibleForDynamicVerb),
        vocabStats,
        config.prioritizeWeak,
        rng
      );
      const dynBuilders = dynVerbs.map((v) => ({
        key: v.id,
        build: () => buildDynamicVerbConjugation(v, vocab, rng),
      }));
      const gBuilders = gItems.map((g) => ({
        key: g.id,
        build: () => buildFromGrammarItem(g, rng),
      }));
      const maxLen = Math.max(gBuilders.length, dynBuilders.length);
      for (let i = 0; i < maxLen; i += 1) {
        if (i < gBuilders.length) builders.push(gBuilders[i]);
        if (i < dynBuilders.length) builders.push(dynBuilders[i]);
      }
    } else {
      const gItems = shuffle(
        scopedGrammar.filter((g) => g.type === kind),
        rng
      );
      for (const g of gItems) {
        builders.push({ key: g.id, build: () => buildFromGrammarItem(g, rng) });
      }
    }

    queues.set(
      kind,
      builders.map((b) => b.build)
    );
  }

  // Round-robin across shuffled selectedTypes to balance variety without duplicating vocabId or prompt.
  const results: RandomTestQuestion[] = [];
  const usedVocabIds = new Set<string>();
  const usedPrompts = new Set<string>();
  const usedIds = new Set<string>();
  const pointers = new Map<RandomQuestionKind, number>(selectedTypes.map((k) => [k, 0]));
  const typeOrder = shuffle(selectedTypes, rng);

  let madeProgress = true;
  while (results.length < config.count && madeProgress) {
    madeProgress = false;
    for (const kind of typeOrder) {
      if (results.length >= config.count) break;
      const qList = queues.get(kind) ?? [];
      let ptr = pointers.get(kind) ?? 0;

      while (ptr < qList.length) {
        const candidate = qList[ptr]();
        ptr += 1;
        if (!candidate) continue;
        const promptSig = `${candidate.kind}::${normalize(candidate.promptMain)}`;
        if (usedIds.has(candidate.id)) continue;
        if (usedPrompts.has(promptSig)) continue;
        if (candidate.vocabId && usedVocabIds.has(candidate.vocabId)) continue;

        usedIds.add(candidate.id);
        usedPrompts.add(promptSig);
        if (candidate.vocabId) usedVocabIds.add(candidate.vocabId);
        results.push(candidate);
        madeProgress = true;
        break;
      }
      pointers.set(kind, ptr);
    }
  }

  return shuffle(results, rng);
}

export function getScopeLabel(scope: RandomTestScope, modules: CourseModule[]): string {
  if (scope === 'all') return 'Semua Kosakata';
  if (scope === 'starred') return 'Favorit';
  if (scope === 'weak') return 'Kata Lemah';
  if (scope === 'unmastered') return 'Belum Dikuasai';
  if (scope.startsWith('mod:')) {
    const id = scope.slice(4);
    const mod = modules.find((m) => m.id === id);
    return mod ? `Modul ${mod.number}: ${mod.shortTitle}` : `Modul ${id}`;
  }
  if (scope.startsWith('cat:')) {
    return scope.slice(4);
  }
  return 'Semua Kosakata';
}
