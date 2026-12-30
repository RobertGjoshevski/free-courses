import React, { useState, useEffect } from 'react';
import {
  Shuffle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  AlertTriangle,
  Sparkles,
  Flame,
  Undo2,
} from 'lucide-react';
import {
  CourseDisplayPrefs,
  CourseModule,
  CourseProgressState,
  GrammarTestItem,
  RandomQuestionKind,
  RandomTestConfig,
  RandomTestQuestion,
  RandomTestScope,
  VocabEntry,
} from '../types/course';
import { REGISTER_META, VOCAB_CATEGORIES } from '../data/vocabCategories';
import { generateRandomTest } from '../utils/testGenerator';

interface RandomTestViewProps {
  vocab: VocabEntry[];
  grammarBank: GrammarTestItem[];
  modules: CourseModule[];
  prefs: CourseDisplayPrefs;
  progress: CourseProgressState;
  initialScope?: RandomTestScope;
  onToggleStar: (vocabId: string) => void;
  onRecordVocabResult: (vocabId: string, isCorrect: boolean) => void;
}

const QUESTION_TYPES: { id: RandomQuestionKind; label: string; desc: string }[] = [
  { id: 'mk-to-id', label: 'MK → ID', desc: 'Препознај Bahasa Indonesia' },
  { id: 'mk-to-bali', label: 'MK → Bali', desc: 'Препознај Basa Bali' },
  { id: 'id-to-bali', label: 'ID → Bali', desc: 'Поврзи индонезиски со балиски' },
  { id: 'bali-to-id', label: 'Bali → ID', desc: 'Поврзи балиски со индонезиски' },
  { id: 'register-pick', label: 'Sor Singgih', desc: 'Учтиво vs секојдневно vs грубо' },
  { id: 'dialect-compare', label: 'Булеленг ↔ Денпасар', desc: 'Северен vs јужен Бали' },
  { id: 'word-order', label: 'Состави реченица', desc: 'Подреди зборови во реченица' },
  { id: 'scenario-reply', label: 'Реален дијалог', desc: 'Одбери природен одговор' },
];

const COUNTS: (10 | 20 | 30 | 50)[] = [10, 20, 30, 50];

export const RandomTestView: React.FC<RandomTestViewProps> = ({
  vocab,
  grammarBank,
  modules,
  prefs,
  progress,
  initialScope,
  onToggleStar,
  onRecordVocabResult,
}) => {
  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');
  const [config, setConfig] = useState<RandomTestConfig>({
    scope: initialScope || 'all',
    types: ['mk-to-id', 'mk-to-bali', 'id-to-bali', 'register-pick', 'dialect-compare', 'scenario-reply'],
    count: 20,
    includeAdult: false,
    prioritizeWeak: true,
  });

  const [questions, setQuestions] = useState<RandomTestQuestion[]>([]);
  const [clampedFrom, setClampedFrom] = useState<number | undefined>(undefined);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [mcAnswers, setMcAnswers] = useState<Record<string, number>>({});
  const [tokenAnswers, setTokenAnswers] = useState<Record<string, string[]>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialScope) {
      setConfig((prev) => ({ ...prev, scope: initialScope }));
    }
  }, [initialScope]);

  const toggleType = (id: RandomQuestionKind) => {
    setConfig((prev) => {
      const exists = prev.types.includes(id);
      if (exists && prev.types.length === 1) return prev;
      return {
        ...prev,
        types: exists ? prev.types.filter((t) => t !== id) : [...prev.types, id],
      };
    });
  };

  const startTest = () => {
    setErrorMsg(null);
    const res = generateRandomTest(
      { ...config, includeAdult: config.includeAdult && prefs.showAdult ? true : config.includeAdult },
      vocab,
      grammarBank,
      progress.starredVocab,
      progress.masteredVocab,
      progress.vocabStats
    );
    if (res.questions.length === 0) {
      setErrorMsg('Нема доволно зборови/прашања за овој избор. Пробај „Сите категории“ или вклучи повеќе типови прашања.');
      return;
    }
    setQuestions(res.questions);
    setClampedFrom(res.clampedFrom);
    setCurrentIdx(0);
    setMcAnswers({});
    setTokenAnswers({});
    setRevealed({});
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isQuestionCorrect = (q: RandomTestQuestion): boolean => {
    if (q.tokens && q.correctOrder) {
      const built = tokenAnswers[q.id] || [];
      return (
        built.length === q.correctOrder.length &&
        built.every((tok, idx) => tok === q.correctOrder![idx])
      );
    }
    return mcAnswers[q.id] === q.correctIndex;
  };

  const handleSelectMc = (q: RandomTestQuestion, optIdx: number) => {
    if (revealed[q.id]) return;
    setMcAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    setRevealed((prev) => ({ ...prev, [q.id]: true }));
    if (q.vocabId) {
      onRecordVocabResult(q.vocabId, optIdx === q.correctIndex);
    }
  };

  const handlePickToken = (q: RandomTestQuestion, token: string) => {
    if (revealed[q.id]) return;
    setTokenAnswers((prev) => {
      const cur = prev[q.id] || [];
      if (cur.includes(token)) return prev;
      return { ...prev, [q.id]: [...cur, token] };
    });
  };

  const handleRemoveToken = (q: RandomTestQuestion, tokenIdx: number) => {
    if (revealed[q.id]) return;
    setTokenAnswers((prev) => {
      const cur = [...(prev[q.id] || [])];
      cur.splice(tokenIdx, 1);
      return { ...prev, [q.id]: cur };
    });
  };

  const handleCheckTokens = (q: RandomTestQuestion) => {
    if (revealed[q.id]) return;
    setRevealed((prev) => ({ ...prev, [q.id]: true }));
    if (q.vocabId) {
      onRecordVocabResult(q.vocabId, isQuestionCorrect(q));
    }
  };

  if (phase === 'setup') {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Shuffle className="w-7 h-7 text-violet-500" /> Случаен тест и тренинг
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Прилагоди опсег, типови прашања и број на задачи за брзо вежбање Bahasa Indonesia &amp; Basa Bali.
          </p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-sm space-y-6">
          {/* Scope */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Опсег (што да вежбаш)
            </label>
            <select
              value={config.scope}
              onChange={(e) => setConfig((prev) => ({ ...prev, scope: e.target.value as RandomTestScope }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-semibold focus:outline-none focus:border-violet-500"
            >
              <option value="all">Сите достапни зборови и сценарија</option>
              <option value="dialect-diff">📍 Само зборови со разлика Булеленг ↔ Денпасар</option>
              <option value="starred">⭐ Омилени зборови ({progress.starredVocab.length})</option>
              <option value="weak">Слаби зборови (често грешени)</option>
              <option value="unmastered">Несовладани зборови</option>
              <optgroup label="По категорија">
                {VOCAB_CATEGORIES.filter((c) => !c.adultOnly || config.includeAdult || prefs.showAdult).map((cat) => (
                  <option key={cat.id} value={`cat:${cat.id}`}>
                    {cat.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="По модул">
                {modules.map((m) => (
                  <option key={m.id} value={`mod:${m.id}`}>
                    Модул {m.number}: {m.shortTitle}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Question Types */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Типови на прашања
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {QUESTION_TYPES.map((qt) => {
                const active = config.types.includes(qt.id);
                return (
                  <button
                    key={qt.id}
                    type="button"
                    onClick={() => toggleType(qt.id)}
                    className={`text-left p-3 rounded-2xl border-2 transition cursor-pointer ${
                      active
                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/40'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {qt.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {qt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count + Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Број на прашања
              </label>
              <div className="grid grid-cols-4 gap-2">
                {COUNTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, count: c }))}
                    className={`py-2.5 rounded-xl text-sm font-extrabold border-2 transition cursor-pointer ${
                      config.count === c
                        ? 'border-violet-500 bg-violet-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                4. Опции
              </label>
              <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer text-xs font-bold">
                <span>Приоритет на слаби зборови</span>
                <input
                  type="checkbox"
                  checked={config.prioritizeWeak}
                  onChange={(e) => setConfig((prev) => ({ ...prev, prioritizeWeak: e.target.checked }))}
                  className="accent-violet-600 w-4 h-4 cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-800/70 cursor-pointer text-xs font-bold text-red-800 dark:text-red-300">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" /> Вклучи 18+ / Kasar зборови
                </span>
                <input
                  type="checkbox"
                  checked={config.includeAdult}
                  onChange={(e) => setConfig((prev) => ({ ...prev, includeAdult: e.target.checked }))}
                  className="accent-red-600 w-4 h-4 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs font-bold text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            onClick={startTest}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 hover:brightness-110 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Започни тест
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = questions[currentIdx];
    if (!q) return null;
    const isRevealed = Boolean(revealed[q.id]);
    const isCorrect = isQuestionCorrect(q);
    const isWordOrder = Boolean(q.tokens && q.correctOrder);
    const builtTokens = tokenAnswers[q.id] || [];
    const isStarred = q.vocabId ? progress.starredVocab.includes(q.vocabId) : false;

    return (
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            ← Промени тест
          </button>
          <span className="px-3 py-1 rounded-full bg-violet-600 text-white text-xs font-extrabold">
            {currentIdx + 1} / {questions.length}
          </span>
        </div>

        {clampedFrom && currentIdx === 0 && (
          <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl px-3 py-2">
            Избраниот опсег има помалку од {clampedFrom} прашања — генериран е тест со {questions.length} прашања.
          </div>
        )}

        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-sky-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.round(((currentIdx + (isRevealed ? 1 : 0)) / questions.length) * 100)}%` }}
          />
        </div>

        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 text-[10px] font-extrabold uppercase tracking-wider">
                {q.promptLabel}
              </span>
              {q.registerHint && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${REGISTER_META[q.registerHint].badgeClass}`}>
                  {REGISTER_META[q.registerHint].shortLabel}
                </span>
              )}
              {q.isAdult && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300 text-[10px] font-extrabold">
                  <AlertTriangle className="w-3 h-3" /> 18+ Kasar
                </span>
              )}
            </div>
            {q.vocabId && (
              <button
                type="button"
                onClick={() => onToggleStar(q.vocabId!)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Омилен збор"
              >
                <Star
                  className={`w-4 h-4 ${isStarred ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}`}
                />
              </button>
            )}
          </div>

          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {q.promptMain}
            </h2>
            {q.promptSub && (
              <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {q.promptSub}
              </div>
            )}
            {prefs.showPhonetic && q.promptPhonetic && (
              <div className="text-xs font-mono text-slate-400">/{q.promptPhonetic}/</div>
            )}
          </div>

          {isWordOrder && q.tokens && q.correctOrder ? (
            <div className="space-y-4">
              {/* Built area */}
              <div className="min-h-[60px] p-3 rounded-2xl border-2 border-dashed border-violet-300 dark:border-violet-800 bg-violet-50/40 dark:bg-violet-950/20 flex flex-wrap gap-2 items-center">
                {builtTokens.length === 0 ? (
                  <span className="text-xs text-slate-400">
                    Допирај ги зборовите подолу за да ја составиш реченицата...
                  </span>
                ) : (
                  builtTokens.map((tok, i) => (
                    <button
                      key={`${tok}-${i}`}
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handleRemoveToken(q, i)}
                      className="px-3 py-1.5 rounded-xl bg-violet-600 text-white text-sm font-bold cursor-pointer hover:bg-violet-700"
                    >
                      {tok}
                    </button>
                  ))
                )}
              </div>

              {/* Token bank */}
              <div className="flex flex-wrap gap-2">
                {q.tokens.map((tok, i) => {
                  const used = builtTokens.includes(tok);
                  return (
                    <button
                      key={`${tok}-${i}`}
                      type="button"
                      disabled={used || isRevealed}
                      onClick={() => handlePickToken(q, tok)}
                      className={`px-3.5 py-2 rounded-xl border text-sm font-bold transition cursor-pointer ${
                        used
                          ? 'opacity-30 border-slate-200 dark:border-slate-800 cursor-default'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-violet-500'
                      }`}
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>

              {!isRevealed && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={builtTokens.length === 0}
                    onClick={() => setTokenAnswers((prev) => ({ ...prev, [q.id]: [] }))}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                  >
                    <Undo2 className="w-3.5 h-3.5" /> Исчисти
                  </button>
                  <button
                    type="button"
                    disabled={builtTokens.length === 0}
                    onClick={() => handleCheckTokens(q)}
                    className="px-5 py-2 rounded-xl bg-violet-600 text-white text-xs font-extrabold disabled:opacity-40 cursor-pointer"
                  >
                    Провери редослед
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {(q.options || []).map((opt, idx) => {
                const chosen = mcAnswers[q.id] === idx;
                const isAnswer = idx === q.correctIndex;
                let cls =
                  'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-slate-400';
                if (isRevealed) {
                  if (isAnswer) {
                    cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                  } else if (chosen && !isAnswer) {
                    cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                  } else {
                    cls = 'border-slate-200 dark:border-slate-800 opacity-60';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isRevealed}
                    onClick={() => handleSelectMc(q, idx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-start gap-3 ${
                      isRevealed ? 'cursor-default' : 'cursor-pointer'
                    } ${cls}`}
                  >
                    <span className="w-6 h-6 rounded-lg text-xs font-extrabold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{opt}</div>
                      {q.optionSubtexts?.[idx] && (isRevealed || prefs.showPhonetic) && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {q.optionSubtexts[idx]}
                        </div>
                      )}
                    </div>
                    {isRevealed && isAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    )}
                    {isRevealed && chosen && !isAnswer && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {isRevealed && (
            <div
              className={`p-4 rounded-2xl border space-y-1 text-xs sm:text-sm ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800'
              }`}
            >
              <div
                className={`text-xs font-extrabold uppercase ${
                  isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isCorrect ? '✓ Точно!' : '✗ Неточно'}
              </div>
              {isWordOrder && !isCorrect && q.correctOrder && (
                <div className="font-bold text-emerald-700 dark:text-emerald-300">
                  Точен редослед: {q.correctOrder.join(' ')}
                </div>
              )}
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{q.explanation}</p>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={!isRevealed}
              onClick={() => {
                if (currentIdx + 1 < questions.length) {
                  setCurrentIdx((i) => i + 1);
                } else {
                  setPhase('summary');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-violet-500 text-white text-sm font-extrabold disabled:opacity-40 inline-flex items-center gap-2 cursor-pointer"
            >
              {currentIdx + 1 < questions.length ? (
                <>
                  Следно прашање <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                'Види резиме'
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Summary
  const correctCount = questions.reduce((acc, q) => acc + (isQuestionCorrect(q) ? 1 : 0), 0);
  const pct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4 shadow-sm">
        <div className="text-xs font-extrabold uppercase tracking-wider text-violet-500">
          Тренингот е завршен
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          {correctCount} / {questions.length} ({pct}%)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {pct >= 80
            ? 'Браво! Полека звучиш како локалец во Булеленг!'
            : 'Одличен тренинг! Слабите зборови автоматски се зачувани за следен пат.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={startTest}
            className="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Нов случаен тест
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold cursor-pointer"
          >
            Промени поставки
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {questions.map((q, idx) => {
          const ok = isQuestionCorrect(q);
          return (
            <div
              key={q.id}
              className={`p-4 rounded-2xl border text-xs ${
                ok
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/70'
                  : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/70'
              }`}
            >
              <div className="flex items-start gap-2">
                {ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="font-extrabold text-slate-900 dark:text-white">
                    {idx + 1}. {q.promptMain}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">{q.explanation}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
