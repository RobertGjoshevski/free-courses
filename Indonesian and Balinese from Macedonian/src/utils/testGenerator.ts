import {
  GrammarTestItem,
  RandomQuestionKind,
  RandomTestConfig,
  RandomTestQuestion,
  VocabEntry,
} from '../types/course';
import { REGISTER_META } from '../data/vocabCategories';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueStrings(items: string[]): string[] {
  return Array.from(new Set(items.filter(Boolean)));
}

function pickDistractors(
  target: VocabEntry,
  pool: VocabEntry[],
  globalPool: VocabEntry[],
  getValue: (v: VocabEntry) => string,
  count = 3
): VocabEntry[] {
  const targetVal = getValue(target).toLowerCase().trim();
  const usedVals = new Set<string>([targetVal]);
  const picks: VocabEntry[] = [];

  const tryAdd = (candidates: VocabEntry[]) => {
    for (const c of shuffle(candidates)) {
      if (picks.length >= count) break;
      if (c.id === target.id) continue;
      const val = getValue(c).toLowerCase().trim();
      if (!val || usedVals.has(val)) continue;
      usedVals.add(val);
      picks.push(c);
    }
  };

  tryAdd(pool.filter((v) => v.category === target.category && v.pos === target.pos));
  tryAdd(pool.filter((v) => v.category === target.category));
  tryAdd(pool.filter((v) => v.pos === target.pos));
  tryAdd(globalPool.filter((v) => v.category === target.category));
  tryAdd(globalPool.filter((v) => v.pos === target.pos));
  tryAdd(globalPool);

  return picks.slice(0, count);
}

function buildMcQuestion(
  id: string,
  kind: RandomQuestionKind,
  entry: VocabEntry,
  promptLabel: string,
  promptMain: string,
  optionsEntries: { entry: VocabEntry; text: string; sub?: string }[],
  correctEntryId: string,
  explanation: string,
  promptSub?: string,
  promptPhonetic?: string
): RandomTestQuestion {
  const shuffled = shuffle(optionsEntries);
  const correctIndex = shuffled.findIndex((o) => o.entry.id === correctEntryId);
  return {
    id,
    kind,
    moduleId: entry.moduleId,
    category: entry.category,
    vocabId: entry.id,
    isAdult: entry.isAdult,
    promptLabel,
    promptMain,
    promptSub,
    promptPhonetic,
    options: shuffled.map((o) => o.text),
    optionSubtexts: shuffled.map((o) => o.sub),
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    explanation,
    registerHint: entry.register,
  };
}

function buildFromVocab(
  entry: VocabEntry,
  kind: RandomQuestionKind,
  scopedPool: VocabEntry[],
  globalPool: VocabEntry[],
  seq: number
): RandomTestQuestion | null {
  const bulelengSuffix =
    entry.dialectDiff && entry.baliBuleleng ? ` (Булеленг: ${entry.baliBuleleng})` : '';
  const baseExpl = `${entry.mk} — ID: „${entry.idText}“ (${entry.idPhonetic}) | Bali: „${entry.baliDenpasar}“${bulelengSuffix} (${entry.baliPhonetic}).${
    entry.baliAlus ? ` Alus: „${entry.baliAlus}“.` : ''
  }`;

  if (kind === 'mk-to-id') {
    const dist = pickDistractors(entry, scopedPool, globalPool, (v) => v.idText);
    if (dist.length < 3) return null;
    const opts = [entry, ...dist].map((e) => ({
      entry: e,
      text: e.idText,
      sub: e.idPhonetic,
    }));
    return buildMcQuestion(
      `q-${seq}-${entry.id}-mkid`,
      kind,
      entry,
      'MK → Bahasa Indonesia',
      entry.mk,
      opts,
      entry.id,
      baseExpl,
      REGISTER_META[entry.register].label
    );
  }

  if (kind === 'mk-to-bali') {
    const dist = pickDistractors(entry, scopedPool, globalPool, (v) => v.baliDenpasar);
    if (dist.length < 3) return null;
    const opts = [entry, ...dist].map((e) => ({
      entry: e,
      text: e.baliDenpasar,
      sub: e.baliBuleleng && e.dialectDiff ? `Булеленг: ${e.baliBuleleng}` : e.baliPhonetic,
    }));
    return buildMcQuestion(
      `q-${seq}-${entry.id}-mkbali`,
      kind,
      entry,
      'MK → Basa Bali',
      entry.mk,
      opts,
      entry.id,
      baseExpl,
      REGISTER_META[entry.register].label
    );
  }

  if (kind === 'id-to-bali') {
    const dist = pickDistractors(entry, scopedPool, globalPool, (v) => v.baliDenpasar);
    if (dist.length < 3) return null;
    const opts = [entry, ...dist].map((e) => ({
      entry: e,
      text: e.baliDenpasar,
      sub: e.baliBuleleng && e.dialectDiff ? `Булеленг: ${e.baliBuleleng}` : e.baliPhonetic,
    }));
    return buildMcQuestion(
      `q-${seq}-${entry.id}-idbali`,
      kind,
      entry,
      'Bahasa Indonesia → Basa Bali',
      entry.idText,
      opts,
      entry.id,
      baseExpl,
      `Значење: ${entry.mk}`,
      entry.idPhonetic
    );
  }

  if (kind === 'bali-to-id') {
    const dist = pickDistractors(entry, scopedPool, globalPool, (v) => v.idText);
    if (dist.length < 3) return null;
    const opts = [entry, ...dist].map((e) => ({
      entry: e,
      text: e.idText,
      sub: e.mk,
    }));
    return buildMcQuestion(
      `q-${seq}-${entry.id}-baliid`,
      kind,
      entry,
      'Basa Bali → Bahasa Indonesia',
      entry.baliDenpasar,
      opts,
      entry.id,
      baseExpl,
      entry.baliBuleleng && e.dialectDiffText(entry) ? `Булеленг: ${entry.baliBuleleng}` : undefined,
      entry.baliPhonetic
    );
  }

  return null;
}

const e = {
  dialectDiffText: (v: VocabEntry) => Boolean(v.dialectDiff && v.baliBuleleng),
};

function buildFromGrammar(item: GrammarTestItem, seq: number): RandomTestQuestion {
  const labelMap: Record<GrammarTestItem['type'], string> = {
    'register-pick': 'Ниво на учтивост (Sor Singgih)',
    'dialect-compare': 'Булеленг ↔ Денпасар',
    'word-order': 'Состави реченица',
    'scenario-reply': 'Реална ситуација во Бали',
    'id-bali-bridge': 'Мост: ID ↔ Basa Bali',
  };

  return {
    id: `q-${seq}-${item.id}`,
    kind: item.type === 'id-bali-bridge' ? 'id-to-bali' : item.type,
    moduleId: item.moduleId,
    isAdult: item.isAdult,
    promptLabel: labelMap[item.type],
    promptMain: item.promptMk,
    promptSub: item.promptSub,
    options: item.options,
    correctIndex: item.correctIndex,
    tokens: item.tokens ? shuffle(item.tokens) : undefined,
    correctOrder: item.correctOrder,
    explanation: item.explanationMk,
  };
}

export function filterVocabByScope(
  allVocab: VocabEntry[],
  scope: RandomTestConfig['scope'],
  includeAdult: boolean,
  starredVocab: string[],
  masteredVocab: string[],
  vocabStats: Record<string, { right: number; wrong: number; lastSeen: string }>
): VocabEntry[] {
  const safeBase = includeAdult ? allVocab : allVocab.filter((v) => !v.isAdult && v.category !== 'kasar-adult');

  if (scope === 'all') return safeBase;
  if (scope === 'starred') return safeBase.filter((v) => starredVocab.includes(v.id));
  if (scope === 'dialect-diff') return safeBase.filter((v) => v.dialectDiff && v.baliBuleleng);
  if (scope === 'unmastered') return safeBase.filter((v) => !masteredVocab.includes(v.id));
  if (scope === 'weak') {
    return safeBase.filter((v) => {
      const s = vocabStats[v.id];
      return s && s.wrong > 0 && s.wrong >= s.right;
    });
  }
  if (scope.startsWith('cat:')) {
    const catId = scope.slice(4);
    return safeBase.filter((v) => v.category === catId);
  }
  if (scope.startsWith('mod:')) {
    const modId = scope.slice(4);
    return safeBase.filter((v) => v.moduleId === modId);
  }
  return safeBase;
}

export function generateRandomTest(
  config: RandomTestConfig,
  allVocab: VocabEntry[],
  grammarBank: GrammarTestItem[],
  starredVocab: string[],
  masteredVocab: string[],
  vocabStats: Record<string, { right: number; wrong: number; lastSeen: string }>
): { questions: RandomTestQuestion[]; clampedFrom?: number; poolSize: number } {
  const globalPool = config.includeAdult
    ? allVocab
    : allVocab.filter((v) => !v.isAdult && v.category !== 'kasar-adult');

  const scopedVocab = filterVocabByScope(
    allVocab,
    config.scope,
    config.includeAdult,
    starredVocab,
    masteredVocab,
    vocabStats
  );

  // Order vocab with weak entries prioritized if requested
  const prioritizedVocab = config.prioritizeWeak
    ? [
        ...shuffle(
          scopedVocab.filter((v) => {
            const s = vocabStats[v.id];
            return s && s.wrong > s.right;
          })
        ),
        ...shuffle(
          scopedVocab.filter((v) => {
            const s = vocabStats[v.id];
            return !s || s.wrong <= s.right;
          })
        ),
      ]
    : shuffle(scopedVocab);

  const safeGrammar = (config.includeAdult ? grammarBank : grammarBank.filter((g) => !g.isAdult)).filter((g) => {
    if (config.scope.startsWith('mod:')) {
      return g.moduleId === config.scope.slice(4);
    }
    if (config.scope === 'all' || config.scope === 'dialect-diff') return true;
    return false;
  });

  const vocabKinds = config.types.filter((t) =>
    ['mk-to-id', 'mk-to-bali', 'id-to-bali', 'bali-to-id'].includes(t)
  );
  const grammarKinds = config.types.filter((t) =>
    ['register-pick', 'dialect-compare', 'word-order', 'scenario-reply'].includes(t)
  );

  const matchingGrammar = shuffle(
    safeGrammar.filter((g) => {
      if (grammarKinds.includes('register-pick') && g.type === 'register-pick') return true;
      if (grammarKinds.includes('dialect-compare') && g.type === 'dialect-compare') return true;
      if (grammarKinds.includes('word-order') && g.type === 'word-order') return true;
      if (grammarKinds.includes('scenario-reply') && g.type === 'scenario-reply') return true;
      if (vocabKinds.includes('id-to-bali') && g.type === 'id-bali-bridge') return true;
      return false;
    })
  );

  const questions: RandomTestQuestion[] = [];
  const usedPromptKeys = new Set<string>();
  let seq = 1;

  // Target ~35% grammar/scenario if both vocab and grammar types are enabled
  const grammarTarget =
    grammarKinds.length > 0 && vocabKinds.length > 0
      ? Math.min(matchingGrammar.length, Math.max(2, Math.round(config.count * 0.35)))
      : vocabKinds.length === 0
      ? Math.min(matchingGrammar.length, config.count)
      : 0;

  for (const g of matchingGrammar) {
    if (questions.length >= grammarTarget) break;
    const key = `g:${g.id}`;
    if (usedPromptKeys.has(key)) continue;
    usedPromptKeys.add(key);
    questions.push(buildFromGrammar(g, seq++));
  }

  // Fill remainder with vocab questions cycling across chosen vocab kinds
  if (vocabKinds.length > 0) {
    const activeVocabKinds = shuffle(vocabKinds);
    let kindIdx = 0;

    for (const v of prioritizedVocab) {
      if (questions.length >= config.count) break;
      const key = `v:${v.id}`;
      if (usedPromptKeys.has(key)) continue;
      const kind = activeVocabKinds[kindIdx % activeVocabKinds.length];
      kindIdx++;
      const q = buildFromVocab(v, kind, scopedVocab, globalPool, seq++);
      if (q) {
        usedPromptKeys.add(key);
        questions.push(q);
      }
    }

    // If pool is smaller than requested count, allow distinct question directions on same vocab
    if (questions.length < config.count && activeVocabKinds.length > 1) {
      for (const kind of activeVocabKinds) {
        for (const v of shuffle(prioritizedVocab)) {
          if (questions.length >= config.count) break;
          const key = `v:${v.id}:${kind}`;
          if (usedPromptKeys.has(key) || usedPromptKeys.has(`v:${v.id}`)) continue;
          const q = buildFromVocab(v, kind, scopedVocab, globalPool, seq++);
          if (q) {
            usedPromptKeys.add(key);
            questions.push(q);
          }
        }
      }
    }
  }

  // Top up with remaining grammar items if still under target
  for (const g of matchingGrammar) {
    if (questions.length >= config.count) break;
    const key = `g:${g.id}`;
    if (usedPromptKeys.has(key)) continue;
    usedPromptKeys.add(key);
    questions.push(buildFromGrammar(g, seq++));
  }

  const finalQuestions = shuffle(questions).slice(0, config.count);
  const clampedFrom = finalQuestions.length < config.count ? config.count : undefined;
  return {
    questions: finalQuestions,
    clampedFrom,
    poolSize: uniqueStrings([...scopedVocab.map((v) => v.id), ...safeGrammar.map((g) => g.id)]).length,
  };
}
