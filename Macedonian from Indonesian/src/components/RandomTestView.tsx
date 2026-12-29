import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Settings2,
  Shuffle,
  Sparkles,
  Star,
  Target,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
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
import { VOCAB_CATEGORIES, VOCAB_CATEGORY_MAP } from '../data/vocabCategories';
import {
  ALL_QUESTION_KINDS,
  QUESTION_KIND_META,
  filterVocabByScope,
  generateRandomTest,
  getScopeSummary,
  reshuffleQuestion,
} from '../utils/testGenerator';

export interface RandomTestViewProps {
  vocab: VocabEntry[];
  grammarBank: GrammarTestItem[];
  modules: CourseModule[];
  prefs: CourseDisplayPrefs;
  progress: CourseProgressState;
  initialScope?: RandomTestScope;
  onToggleStar: (id: string) => void;
  onRecordVocabResult: (id: string, isCorrect: boolean) => void;
}

type StudioStage = 'setup' | 'active' | 'results';

interface AnsweredRecord {
  question: RandomTestQuestion;
  isCorrect: boolean;
  chosenLabel: string;
  correctLabel: string;
}

const COUNT_OPTIONS: (10 | 20 | 30 | 50)[] = [10, 20, 30, 50];

/** Strict local helper: only uses a genuine Macedonian (mk*) browser voice. */
function useLocalMacedonianVoice() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const pick = () => {
      const found = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith('mk')) ?? null;
      setVoice(found);
    };
    pick();
    synth.addEventListener?.('voiceschanged', pick);
    return () => {
      synth.removeEventListener?.('voiceschanged', pick);
    };
  }, []);

  const speak = (text: string) => {
    if (!voice || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.voice = voice;
      utter.lang = voice.lang;
      utter.rate = 0.88;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore on restricted WebViews
    }
  };

  return { hasVoice: Boolean(voice), speak };
}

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
  const [stage, setStage] = useState<StudioStage>('setup');
  const [config, setConfig] = useState<RandomTestConfig>({
    scope: initialScope ?? 'all',
    types: [...ALL_QUESTION_KINDS],
    count: 20,
    hideLatin: !prefs.showLatin,
    prioritizeWeak: true,
  });

  // Active session state
  const [questions, setQuestions] = useState<RandomTestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [pickedTokenIndices, setPickedTokenIndices] = useState<number[]>([]);
  const [wordOrderSubmitted, setWordOrderSubmitted] = useState(false);
  const [peekLatin, setPeekLatin] = useState(false);
  const [history, setHistory] = useState<AnsweredRecord[]>([]);

  const { hasVoice, speak } = useLocalMacedonianVoice();

  useEffect(() => {
    if (initialScope) {
      setConfig((prev) => ({ ...prev, scope: initialScope }));
      setStage('setup');
    }
  }, [initialScope]);

  const starredSet = useMemo(() => new Set(progress.starredVocab), [progress.starredVocab]);

  // Precompute quick scope counts for UI chips
  const quickCounts = useMemo(
    () => ({
      all: vocab.length,
      starred: filterVocabByScope(
        'starred',
        vocab,
        progress.vocabStats,
        progress.starredVocab,
        progress.masteredVocab
      ).length,
      weak: filterVocabByScope(
        'weak',
        vocab,
        progress.vocabStats,
        progress.starredVocab,
        progress.masteredVocab
      ).length,
      unmastered: filterVocabByScope(
        'unmastered',
        vocab,
        progress.vocabStats,
        progress.starredVocab,
        progress.masteredVocab
      ).length,
    }),
    [vocab, progress.vocabStats, progress.starredVocab, progress.masteredVocab]
  );

  const scopeSummary = useMemo(
    () =>
      getScopeSummary(
        config.scope,
        vocab,
        grammarBank,
        progress.vocabStats,
        progress.starredVocab,
        progress.masteredVocab
      ),
    [config.scope, vocab, grammarBank, progress.vocabStats, progress.starredVocab, progress.masteredVocab]
  );

  const selectedEligibleEstimate = useMemo(() => {
    // Estimate matches generator rules: each selected type contributes eligible items,
    // capped visually by total eligible pool size.
    const sumByType = config.types.reduce(
      (acc, kind) => acc + (scopeSummary.totalEligibleByType[kind] ?? 0),
      0
    );
    return Math.min(sumByType, scopeSummary.totalEligible);
  }, [config.types, scopeSummary]);

  const currentQuestion = questions[currentIndex] ?? null;
  const isAnswered =
    currentQuestion?.kind === 'word-order' ? wordOrderSubmitted : selectedOption !== null;

  const latestRecord = useMemo(
    () => (currentQuestion ? history.find((h) => h.question.id === currentQuestion.id) ?? null : null),
    [history, currentQuestion]
  );

  const toggleType = (kind: RandomQuestionKind) => {
    setConfig((prev) => {
      const exists = prev.types.includes(kind);
      return {
        ...prev,
        types: exists ? prev.types.filter((t) => t !== kind) : [...prev.types, kind],
      };
    });
  };

  const resetQuestionInputs = () => {
    setSelectedOption(null);
    setPickedTokenIndices([]);
    setWordOrderSubmitted(false);
    setPeekLatin(false);
  };

  const startSessionWithQuestions = (list: RandomTestQuestion[]) => {
    setQuestions(list);
    setCurrentIndex(0);
    setHistory([]);
    resetQuestionInputs();
    setStage('active');
  };

  const handleStartNew = () => {
    const generated = generateRandomTest(
      config,
      vocab,
      grammarBank,
      progress.vocabStats,
      progress.starredVocab,
      progress.masteredVocab
    );
    if (generated.length === 0) return;
    startSessionWithQuestions(generated);
  };

  const handleRetryMissed = () => {
    const missed = history.filter((h) => !h.isCorrect).map((h) => reshuffleQuestion(h.question));
    if (missed.length === 0) return;
    startSessionWithQuestions(missed);
  };

  const recordAnswer = (
    question: RandomTestQuestion,
    isCorrect: boolean,
    chosenLabel: string,
    correctLabel: string
  ) => {
    if (question.vocabId) {
      onRecordVocabResult(question.vocabId, isCorrect);
    }
    setHistory((prev) => [
      ...prev.filter((h) => h.question.id !== question.id),
      { question, isCorrect, chosenLabel, correctLabel },
    ]);
  };

  const handlePickOption = (idx: number) => {
    if (!currentQuestion || selectedOption !== null || !currentQuestion.options) return;
    const correctIdx = currentQuestion.correctIndex ?? 0;
    const isCorrect = idx === correctIdx;
    setSelectedOption(idx);
    recordAnswer(
      currentQuestion,
      isCorrect,
      currentQuestion.options[idx] ?? '',
      currentQuestion.options[correctIdx] ?? ''
    );
  };

  const handleSubmitWordOrder = () => {
    if (
      !currentQuestion ||
      wordOrderSubmitted ||
      !currentQuestion.tokens ||
      !currentQuestion.correctOrder
    ) {
      return;
    }
    const chosenTokens = pickedTokenIndices.map((i) => currentQuestion.tokens?.[i] ?? '');
    const isCorrect =
      chosenTokens.length === currentQuestion.correctOrder.length &&
      chosenTokens.every((t, idx) => t === currentQuestion.correctOrder?.[idx]);
    setWordOrderSubmitted(true);
    recordAnswer(
      currentQuestion,
      isCorrect,
      chosenTokens.join(' '),
      currentQuestion.correctOrder.join(' ')
    );
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setStage('results');
      return;
    }
    setCurrentIndex((i) => i + 1);
    resetQuestionInputs();
  };

  // Keyboard shortcuts during active quiz (Enter = Next, 1-4 = MC option)
  useEffect(() => {
    if (stage !== 'active' || !currentQuestion) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'Enter' && isAnswered) {
        e.preventDefault();
        handleNext();
        return;
      }

      if (currentQuestion.kind !== 'word-order' && !isAnswered && currentQuestion.options) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentQuestion.options.length && ['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          handlePickOption(idx);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Derived result metrics
  const totalRight = history.filter((h) => h.isCorrect).length;
  const totalAnswered = history.length;
  const scorePercent = totalAnswered > 0 ? Math.round((totalRight / totalAnswered) * 100) : 0;
  const missedRecords = history.filter((h) => !h.isCorrect);

  const kindBreakdown = useMemo(() => {
    const map = new Map<RandomQuestionKind, { correct: number; total: number }>();
    for (const rec of history) {
      const cur = map.get(rec.question.kind) ?? { correct: 0, total: 0 };
      cur.total += 1;
      if (rec.isCorrect) cur.correct += 1;
      map.set(rec.question.kind, cur);
    }
    return ALL_QUESTION_KINDS.filter((k) => map.has(k)).map((kind) => ({
      kind,
      ...map.get(kind)!,
    }));
  }, [history]);

  // ========== STAGE 1: SETUP ==========
  if (stage === 'setup') {
    const canStart = selectedEligibleEstimate > 0 && config.types.length > 0;
    const categoryScopeValue = config.scope.startsWith('cat:') ? config.scope.slice(4) : '';
    const moduleScopeValue = config.scope.startsWith('mod:') ? config.scope.slice(4) : '';

    return (
      <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
        {/* Hero */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-sky-600 via-indigo-600 to-violet-700 text-white p-6 sm:p-7 shadow-md">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-bold">
              <Shuffle className="w-3.5 h-3.5" />
              Studio Latihan Acak
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-semibold">
              8 Tipe Soal Interaktif
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            Uji Hafalan & Tata Bahasa Acak
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-sky-100 max-w-2xl">
            Atur cakupan kosakata, gabungkan pilihan ganda dengan latihan susun kalimat, dan
            prioritaskan kata-kata yang masih sering salah agar cepat menempel.
          </p>
        </div>

        {/* Step 1: Scope */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 text-xs font-extrabold inline-flex items-center justify-center">
                1
              </span>
              Pilih Cakupan Soal
            </h2>
            <span className="text-xs font-bold rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-3 py-1">
              {scopeSummary.vocabCount} kata · {scopeSummary.grammarCount} tata bahasa
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {(
              [
                {
                  id: 'all' as const,
                  title: 'Semua Kosakata',
                  desc: `${quickCounts.all} kata + tata bahasa`,
                  accent: 'sky',
                },
                {
                  id: 'starred' as const,
                  title: 'Favorit',
                  desc: `${quickCounts.starred} kata dibintangi`,
                  accent: 'amber',
                },
                {
                  id: 'weak' as const,
                  title: 'Kata Lemah',
                  desc: `${quickCounts.weak} perlu dilatih`,
                  accent: 'rose',
                },
                {
                  id: 'unmastered' as const,
                  title: 'Belum Dikuasai',
                  desc: `${quickCounts.unmastered} kata aktif`,
                  accent: 'indigo',
                },
              ]
            ).map((card) => {
              const active = config.scope === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, scope: card.id }))}
                  className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 ring-2 ring-sky-500/20'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-sky-300'
                  }`}
                >
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {card.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{card.desc}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                Atau per Kategori Warna
              </label>
              <select
                value={categoryScopeValue}
                onChange={(e) => {
                  const val = e.target.value;
                  setConfig((prev) => ({
                    ...prev,
                    scope: val ? (`cat:${val}` as RandomTestScope) : 'all',
                  }));
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="">— Pilih Kategori —</option>
                {VOCAB_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                Atau per Modul Pelajaran
              </label>
              <select
                value={moduleScopeValue}
                onChange={(e) => {
                  const val = e.target.value;
                  setConfig((prev) => ({
                    ...prev,
                    scope: val ? (`mod:${val}` as RandomTestScope) : 'all',
                  }));
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="">— Pilih Modul —</option>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    Modul {m.number}: {m.shortTitle}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Step 2: Question Kinds */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold inline-flex items-center justify-center">
                2
              </span>
              Jenis Soal ({config.types.length}/8 dipilih)
            </h2>
            <div className="flex flex-wrap gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setConfig((p) => ({ ...p, types: [...ALL_QUESTION_KINDS] }))}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() =>
                  setConfig((p) => ({
                    ...p,
                    types: ['mk-to-id', 'id-to-mk', 'cyrillic-latin'],
                  }))
                }
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Kosakata
              </button>
              <button
                type="button"
                onClick={() =>
                  setConfig((p) => ({
                    ...p,
                    types: [
                      'article-gender',
                      'verb-conjugation',
                      'word-order',
                      'scenario-reply',
                      'pronoun-register',
                    ],
                  }))
                }
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Tata Bahasa
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ALL_QUESTION_KINDS.map((kind) => {
              const meta = QUESTION_KIND_META[kind];
              const selected = config.types.includes(kind);
              const eligible = scopeSummary.totalEligibleByType[kind] ?? 0;

              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => toggleType(kind)}
                  className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-transparent text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                  } ${eligible === 0 ? 'opacity-55' : ''}`}
                  style={selected ? { backgroundColor: meta.hex } : undefined}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">{meta.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        selected
                          ? 'bg-white/25 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {eligible}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-[11px] leading-snug ${
                      selected ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {meta.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Count & Options */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Settings2 className="w-4 h-4" />
              Jumlah Soal
            </h2>
            <div className="flex flex-wrap gap-2">
              {COUNT_OPTIONS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setConfig((p) => ({ ...p, count: num }))}
                  className={`rounded-xl border px-4 py-2 text-sm font-extrabold transition-colors cursor-pointer ${
                    config.count === num
                      ? 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-slate-900'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400'
                  }`}
                >
                  {num} soal
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={config.hideLatin}
                onChange={(e) => setConfig((p) => ({ ...p, hideLatin: e.target.checked }))}
                className="w-4 h-4 rounded accent-sky-600"
              />
              <span>Sembunyikan Latin (mode baca Sirilik murni)</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={config.prioritizeWeak}
                onChange={(e) => setConfig((p) => ({ ...p, prioritizeWeak: e.target.checked }))}
                className="w-4 h-4 rounded accent-orange-500"
              />
              <span>Prioritaskan kata yang masih lemah</span>
            </label>
          </div>
        </section>

        {/* Start CTA */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            {canStart ? (
              <>
                Siap mengacak hingga{' '}
                <strong className="text-sky-600 dark:text-sky-400">
                  {Math.min(config.count, selectedEligibleEstimate)} soal
                </strong>{' '}
                dari pool aktif ({selectedEligibleEstimate} soal tersedia).
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {config.types.length === 0
                  ? 'Pilih minimal satu jenis soal terlebih dahulu.'
                  : 'Cakupan ini belum memiliki soal yang memenuhi syarat. Coba ubah cakupan atau tambah kata Favorit/Latihan.'}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!canStart}
            onClick={handleStartNew}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-3.5 text-sm sm:text-base font-extrabold shadow-md transition-all cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            Mulai Latihan Acak
          </button>
        </div>
      </div>
    );
  }

  // ========== STAGE 2: ACTIVE ==========
  if (stage === 'active' && currentQuestion) {
    const kindMeta = QUESTION_KIND_META[currentQuestion.kind];
    const progressPct = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100);
    const isStarred = currentQuestion.vocabId ? starredSet.has(currentQuestion.vocabId) : false;
    const isGrammarQuestion = currentQuestion.id.startsWith('grm-');
    const hideSubLatin =
      config.hideLatin &&
      !peekLatin &&
      (((currentQuestion.kind === 'mk-to-id' ||
        currentQuestion.kind === 'article-gender' ||
        currentQuestion.kind === 'verb-conjugation') &&
        !isGrammarQuestion) ||
        currentQuestion.kind === 'word-order');
    const canPeekLatin =
      config.hideLatin &&
      (((currentQuestion.kind === 'mk-to-id' ||
        currentQuestion.kind === 'id-to-mk' ||
        currentQuestion.kind === 'article-gender' ||
        currentQuestion.kind === 'verb-conjugation') &&
        !isGrammarQuestion) ||
        (currentQuestion.kind === 'word-order' && Boolean(currentQuestion.promptSub)));

    const availableTokenIndices =
      currentQuestion.tokens
        ?.map((_, i) => i)
        .filter((i) => !pickedTokenIndices.includes(i)) ?? [];

    return (
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
        {/* Top Progress Strip */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Pengaturan
            </button>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-bold">
              <span className="text-slate-700 dark:text-slate-200">
                Soal <span className="text-sky-600 dark:text-sky-400">{currentIndex + 1}</span> /{' '}
                {questions.length}
              </span>
              <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-xs">
                ✓ {totalRight}
              </span>
              <span className="rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 px-2.5 py-0.5 text-xs">
                ✗ {history.length - totalRight}
              </span>
            </div>
          </div>

          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-md space-y-5"
          style={{ borderTopWidth: '4px', borderTopColor: kindMeta.hex }}
        >
          {/* Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`rounded-md px-2.5 py-1 text-xs font-bold ${kindMeta.badgeClass}`}>
                {currentQuestion.promptLabel}
              </span>
              {currentQuestion.category && (
                <span
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                    VOCAB_CATEGORY_MAP[currentQuestion.category].badgeClass
                  }`}
                >
                  {VOCAB_CATEGORY_MAP[currentQuestion.category].shortLabel}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {canPeekLatin && (
                <button
                  type="button"
                  onClick={() => setPeekLatin((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:border-sky-400 cursor-pointer"
                >
                  {peekLatin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {peekLatin ? 'Tutup Latin' : 'Intip Latin'}
                </button>
              )}
              {hasVoice && currentQuestion.kind !== 'id-to-mk' && currentQuestion.kind !== 'word-order' && (
                <button
                  type="button"
                  onClick={() => speak(currentQuestion.promptMain)}
                  aria-label="Putar pengucapan"
                  className="p-1.5 rounded-lg bg-sky-50 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 hover:bg-sky-100 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
              {currentQuestion.vocabId && (
                <button
                  type="button"
                  onClick={() => onToggleStar(currentQuestion.vocabId!)}
                  aria-label={isStarred ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    isStarred
                      ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-500'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-amber-500'
                  }`}
                >
                  <Star className="w-4 h-4" fill={isStarred ? 'currentColor' : 'none'} />
                </button>
              )}
            </div>
          </div>

          {/* Prompt */}
          <div className="space-y-2 py-2 text-center sm:text-left">
            <h2
              className={`font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug break-words ${
                currentQuestion.kind === 'scenario-reply' ||
                currentQuestion.kind === 'word-order' ||
                currentQuestion.kind === 'pronoun-register'
                  ? 'text-xl sm:text-2xl'
                  : 'text-3xl sm:text-4xl'
              }`}
            >
              {currentQuestion.promptMain}
            </h2>

            {currentQuestion.promptSub && !hideSubLatin && (
              <p className="text-sm sm:text-base font-semibold text-sky-600 dark:text-sky-400">
                {currentQuestion.promptSub}
              </p>
            )}

            {currentQuestion.promptPhonetic && !hideSubLatin && prefs.showPhonetic && (
              <p className="inline-block font-mono text-xs font-semibold rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5">
                /{currentQuestion.promptPhonetic}/
              </p>
            )}
          </div>

          {/* Word-Order Interactive Chip Builder */}
          {currentQuestion.kind === 'word-order' && currentQuestion.tokens ? (
            <div className="space-y-4">
              {/* Target Sentence Slot */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Susunan Kalimat Kamu (ketuk kata untuk melepas):
                </div>
                <div className="min-h-[68px] rounded-2xl border-2 border-dashed border-violet-300 dark:border-violet-700 bg-violet-50/50 dark:bg-violet-950/20 p-3 flex flex-wrap gap-2 items-center">
                  {pickedTokenIndices.length === 0 ? (
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      Ketuk potongan kata di bawah sesuai urutan kalimat yang benar...
                    </span>
                  ) : (
                    pickedTokenIndices.map((tokIdx, pos) => (
                      <button
                        key={`${tokIdx}-${pos}`}
                        type="button"
                        disabled={wordOrderSubmitted}
                        onClick={() =>
                          setPickedTokenIndices((prev) => prev.filter((_, i) => i !== pos))
                        }
                        className="rounded-xl bg-violet-600 text-white px-3.5 py-2 text-sm sm:text-base font-bold shadow-sm hover:bg-violet-700 disabled:cursor-default cursor-pointer"
                      >
                        {currentQuestion.tokens?.[tokIdx]}
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Token Bank */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Pilihan Kata:
                </div>
                <div className="flex flex-wrap gap-2 min-h-[48px]">
                  {availableTokenIndices.map((tokIdx) => (
                    <button
                      key={tokIdx}
                      type="button"
                      disabled={wordOrderSubmitted}
                      onClick={() => setPickedTokenIndices((prev) => [...prev, tokIdx])}
                      className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/40 px-3.5 py-2 text-sm sm:text-base font-bold text-slate-900 dark:text-white shadow-sm transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {currentQuestion.tokens?.[tokIdx]}
                    </button>
                  ))}
                </div>
              </div>

              {!wordOrderSubmitted && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={pickedTokenIndices.length === 0}
                    onClick={() => setPickedTokenIndices([])}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Ulangi
                  </button>
                  <button
                    type="button"
                    disabled={pickedTokenIndices.length !== currentQuestion.tokens.length}
                    onClick={handleSubmitWordOrder}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-2.5 text-sm font-extrabold shadow-sm cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Periksa Jawaban
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* 4-Option Multiple Choice */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options?.map((opt, idx) => {
                const correctIdx = currentQuestion.correctIndex ?? 0;
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === correctIdx;
                const subtext = currentQuestion.optionSubtexts?.[idx];
                const showSub =
                  subtext &&
                  (!config.hideLatin || peekLatin || selectedOption !== null);

                let btnClass =
                  'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:border-sky-400 hover:bg-sky-50/60 dark:hover:bg-sky-950/30';
                if (selectedOption !== null) {
                  if (isCorrectOpt) {
                    btnClass =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/20';
                  } else if (isSelected) {
                    btnClass =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 ring-2 ring-rose-500/20';
                  } else {
                    btnClass =
                      'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500 opacity-70';
                  }
                }

                return (
                  <button
                    key={`${idx}-${opt}`}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handlePickOption(idx)}
                    className={`min-h-[56px] rounded-xl border p-3.5 text-left transition-all flex items-start gap-3 ${btnClass} ${
                      selectedOption === null ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-lg shrink-0 inline-flex items-center justify-center text-xs font-extrabold ${
                        selectedOption !== null && isCorrectOpt
                          ? 'bg-emerald-600 text-white'
                          : selectedOption !== null && isSelected
                            ? 'bg-rose-600 text-white'
                            : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm sm:text-base font-bold leading-snug break-words">
                        {opt}
                      </span>
                      {showSub && (
                        <span className="block text-xs font-medium text-sky-600 dark:text-sky-400 mt-0.5">
                          {subtext}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Immediate Feedback Card */}
          {isAnswered && latestRecord && (
            <div
              className={`rounded-2xl border p-4 space-y-2.5 animate-fade-in ${
                latestRecord.isCorrect
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40'
                  : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-extrabold text-sm sm:text-base">
                {latestRecord.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="text-emerald-800 dark:text-emerald-300">Benar! Mantap!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    <span className="text-rose-800 dark:text-rose-300">
                      Kurang tepat — Jawaban benar:{' '}
                      <strong className="underline decoration-dotted">
                        {latestRecord.correctLabel}
                      </strong>
                    </span>
                  </>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentQuestion.explanation}
              </p>

              {currentQuestion.balineseTip && (
                <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
                  <strong className="uppercase tracking-wide mr-1">Bali:</strong>
                  {currentQuestion.balineseTip}
                </div>
              )}

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2.5 text-sm font-extrabold hover:opacity-90 cursor-pointer"
                >
                  {currentIndex + 1 >= questions.length ? 'Lihat Hasil' : 'Soal Berikutnya'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ========== STAGE 3: RESULTS ==========
  const tier =
    scorePercent >= 90
      ? { label: 'Luar Biasa!', icon: Trophy, color: 'text-amber-500', bg: 'from-amber-500 to-orange-600' }
      : scorePercent >= 75
        ? { label: 'Mantap Sekali!', icon: Award, color: 'text-emerald-500', bg: 'from-emerald-500 to-teal-600' }
        : scorePercent >= 50
          ? { label: 'Terus Berlatih!', icon: Target, color: 'text-sky-500', bg: 'from-sky-500 to-indigo-600' }
          : { label: 'Jangan Menyerah!', icon: Sparkles, color: 'text-rose-500', bg: 'from-rose-500 to-pink-600' };
  const TierIcon = tier.icon;

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
      {/* Big Score Card */}
      <div className={`rounded-2xl bg-gradient-to-br ${tier.bg} text-white p-6 sm:p-8 shadow-md`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
              <TierIcon className="w-4 h-4" />
              {tier.label}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
              Skor Kamu: {scorePercent}%
            </h1>
            <p className="text-sm sm:text-base text-white/90">
              {totalRight} jawaban benar dari {totalAnswered} soal ({missedRecords.length} perlu diulang).
            </p>
          </div>
          <div className="font-display text-5xl sm:text-6xl font-black tracking-tight bg-white/15 backdrop-blur rounded-2xl px-6 py-4 text-center">
            {totalRight}/{totalAnswered}
          </div>
        </div>
      </div>

      {/* Accuracy Breakdown by Kind */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
          Rincian Akurasi per Jenis Soal
        </h2>
        <div className="space-y-3">
          {kindBreakdown.map(({ kind, correct, total }) => {
            const meta = QUESTION_KIND_META[kind];
            const pct = Math.round((correct / total) * 100);
            return (
              <div key={kind} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-slate-800 dark:text-slate-200">{meta.label}</span>
                  <span className="text-slate-600 dark:text-slate-400">
                    {correct}/{total} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: meta.hex }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Missed Questions Review */}
      {missedRecords.length > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-3">
          <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
            Soal yang Perlu Diulang ({missedRecords.length})
          </h2>
          <div className="space-y-3">
            {missedRecords.map((rec) => {
              const q = rec.question;
              const isStarred = q.vocabId ? starredSet.has(q.vocabId) : false;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold mb-1 ${
                          QUESTION_KIND_META[q.kind].badgeClass
                        }`}
                      >
                        {QUESTION_KIND_META[q.kind].shortLabel}
                      </span>
                      <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                        {q.promptMain}
                      </div>
                    </div>
                    {q.vocabId && (
                      <button
                        type="button"
                        onClick={() => onToggleStar(q.vocabId!)}
                        aria-label={isStarred ? 'Hapus Favorit' : 'Tandai Favorit'}
                        className={`p-2 rounded-lg shrink-0 cursor-pointer ${
                          isStarred
                            ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-500'
                            : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-amber-500'
                        }`}
                      >
                        <Star className="w-4 h-4" fill={isStarred ? 'currentColor' : 'none'} />
                      </button>
                    )}
                  </div>
                  <div className="text-xs space-y-0.5">
                    <div className="text-rose-700 dark:text-rose-300">
                      Jawabanmu: <strong>{rec.chosenLabel}</strong>
                    </div>
                    <div className="text-emerald-700 dark:text-emerald-300">
                      Benar: <strong>{rec.correctLabel}</strong>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        {missedRecords.length > 0 && (
          <button
            type="button"
            onClick={handleRetryMissed}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-5 py-3 text-sm font-extrabold shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Ulangi yang Salah ({missedRecords.length})
          </button>
        )}
        <button
          type="button"
          onClick={handleStartNew}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 text-sm font-extrabold shadow-sm cursor-pointer"
        >
          <Shuffle className="w-4 h-4" />
          Tes Acak Baru
        </button>
        <button
          type="button"
          onClick={() => setStage('setup')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 px-5 py-3 text-sm font-extrabold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Pengaturan
        </button>
      </div>
    </div>
  );
};

export default RandomTestView;
