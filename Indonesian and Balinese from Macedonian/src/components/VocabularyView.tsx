import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Star,
  CheckCircle2,
  Volume2,
  LayoutGrid,
  Table as TableIcon,
  Layers,
  MapPin,
  ShieldCheck,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Shuffle,
  AlertTriangle,
  X,
  ArrowLeft,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import {
  CourseDisplayPrefs,
  CourseProgressState,
  RandomTestScope,
  SpeechRegister,
  VocabCategoryId,
  VocabEntry,
} from '../types/course';
import {
  POS_META,
  REGISTER_META,
  VOCAB_CATEGORIES,
  VOCAB_CATEGORY_MAP,
  getEntryAccentHex,
} from '../data/vocabCategories';
import { matchesVocabEntry } from '../utils/search';
import { useIndonesianVoice } from '../utils/speech';

interface VocabularyViewProps {
  vocab: VocabEntry[];
  prefs: CourseDisplayPrefs;
  progress: CourseProgressState;
  initialSearch?: string;
  onUpdatePrefs: (patch: Partial<CourseDisplayPrefs>) => void;
  onToggleStar: (vocabId: string) => void;
  onToggleMastered: (vocabId: string) => void;
  onRecordVocabResult: (vocabId: string, isCorrect: boolean) => void;
  onStartPracticeWithScope: (scope: RandomTestScope) => void;
}

type ViewMode = 'cards' | 'table' | 'flashcards';
type QuickFilter = 'all' | 'starred' | 'mastered' | 'unmastered' | 'dialect' | 'weak';

const REGISTER_ORDER: SpeechRegister[] = ['alus', 'kepara', 'universal', 'slang', 'kasar'];
const PAGE_SIZE = 48;

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  vocab,
  prefs,
  progress,
  initialSearch,
  onUpdatePrefs,
  onToggleStar,
  onToggleMastered,
  onRecordVocabResult,
  onStartPracticeWithScope,
}) => {
  const { available: hasIdVoice, speak } = useIndonesianVoice();

  const [search, setSearch] = useState(initialSearch || '');
  const [selectedCat, setSelectedCat] = useState<VocabCategoryId | 'all'>('all');
  const [selectedRegister, setSelectedRegister] = useState<SpeechRegister | 'all'>('all');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [legendOpen, setLegendOpen] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (initialSearch !== undefined) {
      setSearch(initialSearch);
      setSelectedCat('all');
      setSelectedRegister('all');
      setQuickFilter('all');
    }
  }, [initialSearch]);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
    setCardIdx(0);
    setFlipped(false);
  }, [search, selectedCat, selectedRegister, quickFilter, prefs.showAdult]);

  const isViewingLockedAdultCat = selectedCat === 'kasar-adult' && !prefs.showAdult;

  const safeVocab = useMemo(
    () =>
      prefs.showAdult
        ? vocab
        : vocab.filter((v) => !v.isAdult && v.category !== 'kasar-adult'),
    [vocab, prefs.showAdult]
  );

  const adultCount = useMemo(
    () => vocab.filter((v) => v.isAdult || v.category === 'kasar-adult').length,
    [vocab]
  );

  const filtered = useMemo(() => {
    if (isViewingLockedAdultCat) return [];
    return safeVocab.filter((entry) => {
      if (selectedCat !== 'all' && entry.category !== selectedCat) return false;
      if (selectedRegister !== 'all' && entry.register !== selectedRegister) return false;
      if (quickFilter === 'starred' && !progress.starredVocab.includes(entry.id)) return false;
      if (quickFilter === 'mastered' && !progress.masteredVocab.includes(entry.id)) return false;
      if (quickFilter === 'unmastered' && progress.masteredVocab.includes(entry.id)) return false;
      if (quickFilter === 'dialect' && !(entry.dialectDiff && entry.baliBuleleng)) return false;
      if (quickFilter === 'weak') {
        const st = progress.vocabStats[entry.id];
        if (!st || st.wrong === 0 || st.wrong < st.right) return false;
      }
      if (search.trim() && !matchesVocabEntry(entry, search)) return false;
      return true;
    });
  }, [
    safeVocab,
    isViewingLockedAdultCat,
    selectedCat,
    selectedRegister,
    quickFilter,
    progress.starredVocab,
    progress.masteredVocab,
    progress.vocabStats,
    search,
  ]);

  const showId = prefs.displayMode === 'both' || prefs.displayMode === 'id';
  const showBali = prefs.displayMode === 'both' || prefs.displayMode === 'bali';

  const currentScope: RandomTestScope =
    selectedCat !== 'all'
      ? `cat:${selectedCat}`
      : quickFilter === 'starred'
      ? 'starred'
      : quickFilter === 'weak'
      ? 'weak'
      : quickFilter === 'dialect'
      ? 'dialect-diff'
      : quickFilter === 'unmastered'
      ? 'unmastered'
      : 'all';

  const activeFlashcard = filtered[cardIdx] || filtered[0];

  const handleFlashGrade = (isCorrect: boolean) => {
    if (!activeFlashcard) return;
    onRecordVocabResult(activeFlashcard.id, isCorrect);
    if (isCorrect && !progress.masteredVocab.includes(activeFlashcard.id)) {
      onToggleMastered(activeFlashcard.id);
    }
    setFlipped(false);
    setCardIdx((i) => (i + 1 < filtered.length ? i + 1 : 0));
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Речник: ID + Basa Bali
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Прикажани <strong className="text-slate-800 dark:text-slate-200">{filtered.length}</strong> од{' '}
            {safeVocab.length} достапни зборови
            {!prefs.showAdult && adultCount > 0 ? ` (+${adultCount} скриени 18+ / Kasar)` : ''}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartPracticeWithScope(currentScope)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-sm hover:brightness-110 transition cursor-pointer"
        >
          <Shuffle className="w-4 h-4" /> Вежбај го овој избор
        </button>
      </div>

      {/* Collapsible Speech Level Color Legend (Sor Singgih) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
        <button
          type="button"
          onClick={() => setLegendOpen((o) => !o)}
          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
              Легенда на нивоа (Sor Singgih)
            </span>
            <div className="flex flex-wrap gap-1">
              {REGISTER_ORDER.map((r) => (
                <span
                  key={r}
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${REGISTER_META[r].badgeClass}`}
                >
                  {REGISTER_META[r].shortLabel}
                </span>
              ))}
            </div>
          </div>
          {legendOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {legendOpen && (
          <div className="px-4 pb-4 pt-1 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {REGISTER_ORDER.map((r) => {
              const meta = REGISTER_META[r];
              return (
                <div
                  key={r}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-1"
                  style={{ borderTopWidth: '3px', borderTopColor: meta.hex }}
                >
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {meta.label}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                    {meta.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Controls: Search + View Mode */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пребарај на МК, ID, Денпасар, Булеленг, Alus или таг..."
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:border-sky-400"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Исчисти пребарување"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800 shrink-0 self-start">
          {(
            [
              { id: 'cards', label: 'Картички', icon: LayoutGrid },
              { id: 'table', label: 'Табела', icon: TableIcon },
              { id: 'flashcards', label: '3D Картички', icon: Layers },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedCat('all')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-extrabold border transition cursor-pointer ${
            selectedCat === 'all'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Сите ({safeVocab.length})
        </button>
        {VOCAB_CATEGORIES.map((cat) => {
          const active = selectedCat === cat.id;
          const locked = Boolean(cat.adultOnly && !prefs.showAdult);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-extrabold border transition cursor-pointer inline-flex items-center gap-1 ${
                active
                  ? 'text-white border-transparent shadow-sm'
                  : locked
                  ? 'bg-red-50/70 dark:bg-red-950/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/70'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              style={active ? { backgroundColor: cat.hex } : undefined}
            >
              {locked && <Lock className="w-3 h-3" />}
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Secondary Quick & Register Filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: 'all', label: 'Сè' },
            { id: 'dialect', label: '📍 Булеленг ≠ Денпасар' },
            { id: 'starred', label: `⭐ Омилени (${progress.starredVocab.length})` },
            { id: 'mastered', label: `✓ Совладани (${progress.masteredVocab.length})` },
            { id: 'unmastered', label: 'Несовладани' },
            { id: 'weak', label: 'Слаби' },
          ] as const
        ).map((qf) => (
          <button
            key={qf.id}
            type="button"
            onClick={() => setQuickFilter(qf.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              quickFilter === qf.id
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {qf.label}
          </button>
        ))}

        <span className="text-slate-300 dark:text-slate-700 mx-1">|</span>

        <select
          value={selectedRegister}
          onChange={(e) => setSelectedRegister(e.target.value as SpeechRegister | 'all')}
          className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-400"
          aria-label="Филтер по ниво на учтивост"
        >
          <option value="all">Сите нивоа</option>
          {REGISTER_ORDER.filter((r) => prefs.showAdult || r !== 'kasar').map((r) => (
            <option key={r} value={r}>
              {REGISTER_META[r].label}
            </option>
          ))}
        </select>
      </div>

      {/* Locked 18+ Category Gate */}
      {isViewingLockedAdultCat ? (
        <div className="rounded-3xl border-2 border-dashed border-red-300 dark:border-red-800/80 bg-red-50/70 dark:bg-red-950/25 p-8 sm:p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-300 mx-auto flex items-center justify-center">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-1.5 max-w-lg mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Категоријата 18+ / Kasar е заклучена
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Овде има {adultCount} пцовки, груби изрази и 18+ балиски/индонезиски шеги.
              По правило се скриени за безбедно учење пред семејство и родители.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onUpdatePrefs({ showAdult: true })}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold inline-flex items-center gap-2 shadow-md transition cursor-pointer"
          >
            <Unlock className="w-4 h-4" /> Отклучи 18+ / Kasar
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
            Нема пронајдени зборови за овие филтри.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCat('all');
              setSelectedRegister('all');
              setQuickFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Ресетирај филтри
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.slice(0, visibleLimit).map((entry) => {
              const cat = VOCAB_CATEGORY_MAP[entry.category];
              const reg = REGISTER_META[entry.register];
              const pos = POS_META[entry.pos];
              const accent = getEntryAccentHex(entry.register);
              const isStarred = progress.starredVocab.includes(entry.id);
              const isMastered = progress.masteredVocab.includes(entry.id);

              return (
                <div
                  key={entry.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs hover:shadow-md transition flex flex-col gap-3"
                  style={{ borderTopWidth: '3px', borderTopColor: accent }}
                >
                  {/* Top meta & actions */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${reg.badgeClass}`}>
                        {reg.shortLabel}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cat.badgeClass}`}>
                        {cat.shortLabel}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${pos.badgeClass}`}>
                        {pos.shortLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleStar(entry.id)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        aria-label="Омилен збор"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            isStarred ? 'text-amber-400 fill-amber-400' : 'text-slate-400'
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(entry.id)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        aria-label="Означи како совладан"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isMastered ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Macedonian */}
                  <div className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {entry.mk}
                  </div>

                  {entry.isAdult && (
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-[10px] font-extrabold">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      Само за друштво — НЕ пред родители!
                    </div>
                  )}

                  {/* Side-by-side ID + Bali */}
                  <div
                    className={`grid gap-2 ${
                      showId && showBali ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {showId && (
                      <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/60 space-y-0.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[9px] font-extrabold uppercase text-amber-700 dark:text-amber-400">
                            🇮🇩 ID
                          </span>
                          {hasIdVoice && (
                            <button
                              type="button"
                              onClick={() => speak(entry.idText)}
                              className="p-1 rounded hover:bg-amber-200/70 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-300 cursor-pointer"
                              aria-label="Слушни индонезиски изговор"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                          {entry.idText}
                        </div>
                        {prefs.showPhonetic && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            /{entry.idPhonetic}/
                          </div>
                        )}
                      </div>
                    )}

                    {showBali && (
                      <div className="p-2.5 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/60 space-y-0.5">
                        <span className="text-[9px] font-extrabold uppercase text-sky-700 dark:text-sky-400 block">
                          🌺 Bali
                        </span>
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                          {entry.baliDenpasar}
                        </div>
                        {prefs.showPhonetic && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            /{entry.baliPhonetic}/
                          </div>
                        )}
                        {entry.dialectDiff && entry.baliBuleleng && prefs.showDialectNotes && (
                          <div className="pt-1 mt-1 border-t border-sky-200/60 dark:border-sky-800/50 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 flex items-start gap-1">
                            <MapPin className="w-3 h-3 shrink-0 mt-0.5" />
                            <span>
                              Булеленг: {entry.baliBuleleng}
                              {prefs.showPhonetic && entry.baliBulelengPhonetic
                                ? ` /${entry.baliBulelengPhonetic}/`
                                : ''}
                            </span>
                          </div>
                        )}
                        {entry.baliAlus && (
                          <div className="pt-1 mt-1 border-t border-sky-200/60 dark:border-sky-800/50 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 flex items-start gap-1">
                            <ShieldCheck className="w-3 h-3 shrink-0 mt-0.5" />
                            <span>Alus: {entry.baliAlus}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Example */}
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 rounded-xl p-2.5 space-y-0.5 mt-auto">
                    <div className="font-semibold text-slate-800 dark:text-slate-100">
                      {entry.exampleMk}
                    </div>
                    {showId && (
                      <div>
                        <span className="font-bold text-amber-700 dark:text-amber-400">ID:</span>{' '}
                        {entry.exampleId}
                      </div>
                    )}
                    {showBali && (
                      <div>
                        <span className="font-bold text-sky-700 dark:text-sky-400">Bali:</span>{' '}
                        {entry.exampleBali}
                      </div>
                    )}
                  </div>

                  {entry.noteMk && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 italic leading-snug">
                      {entry.noteMk}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filtered.length > visibleLimit && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((l) => l + PAGE_SIZE)}
                className="px-6 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-extrabold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Прикажи уште ({filtered.length - visibleLimit} преостанати)
              </button>
            </div>
          )}
        </>
      ) : viewMode === 'table' ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2.5 font-extrabold">Македонски</th>
                {showId && <th className="px-3 py-2.5 font-extrabold">Bahasa Indonesia</th>}
                {showBali && <th className="px-3 py-2.5 font-extrabold">Basa Bali (Денпасар / Булеленг)</th>}
                <th className="px-3 py-2.5 font-extrabold">Ниво</th>
                <th className="px-3 py-2.5 font-extrabold text-right">Акции</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.slice(0, visibleLimit).map((entry) => {
                const reg = REGISTER_META[entry.register];
                const isStarred = progress.starredVocab.includes(entry.id);
                const isMastered = progress.masteredVocab.includes(entry.id);
                return (
                  <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-white align-top">
                      <div>{entry.mk}</div>
                      {entry.isAdult && (
                        <span className="text-[9px] font-extrabold text-red-600 dark:text-red-400">
                          18+ Kasar
                        </span>
                      )}
                    </td>
                    {showId && (
                      <td className="px-3 py-2.5 align-top">
                        <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                          <span>{entry.idText}</span>
                          {hasIdVoice && (
                            <button
                              type="button"
                              onClick={() => speak(entry.idText)}
                              className="p-0.5 rounded hover:bg-amber-100 dark:hover:bg-amber-900/50 cursor-pointer"
                              aria-label="Слушни"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        {prefs.showPhonetic && (
                          <div className="text-[10px] text-slate-400">/{entry.idPhonetic}/</div>
                        )}
                      </td>
                    )}
                    {showBali && (
                      <td className="px-3 py-2.5 align-top space-y-0.5">
                        <div className="font-bold text-sky-800 dark:text-sky-300">
                          {entry.baliDenpasar}
                        </div>
                        {entry.dialectDiff && entry.baliBuleleng && prefs.showDialectNotes && (
                          <div className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                            📍 Булеленг: {entry.baliBuleleng}
                          </div>
                        )}
                        {entry.baliAlus && (
                          <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                            🟢 Alus: {entry.baliAlus}
                          </div>
                        )}
                      </td>
                    )}
                    <td className="px-3 py-2.5 align-top">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border whitespace-nowrap ${reg.badgeClass}`}>
                        {reg.shortLabel}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 align-top text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onToggleStar(entry.id)}
                        className="p-1 cursor-pointer"
                        aria-label="Омилен"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            isStarred ? 'text-amber-400 fill-amber-400' : 'text-slate-400'
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(entry.id)}
                        className="p-1 cursor-pointer"
                        aria-label="Совладан"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isMastered ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length > visibleLimit && (
            <div className="p-3 text-center border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setVisibleLimit((l) => l + PAGE_SIZE)}
                className="px-5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold cursor-pointer"
              >
                Прикажи уште ({filtered.length - visibleLimit})
              </button>
            </div>
          )}
        </div>
      ) : (
        /* 3D Flashcards Mode */
        activeFlashcard && (
          <div className="max-w-xl mx-auto space-y-5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>
                Картичка {cardIdx + 1} / {filtered.length}
              </span>
              <span className={`px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${REGISTER_META[activeFlashcard.register].badgeClass}`}>
                {REGISTER_META[activeFlashcard.register].label}
              </span>
            </div>

            <div
              className="perspective-1000 w-full min-h-[280px] sm:min-h-[310px] cursor-pointer"
              onClick={() => setFlipped((f) => !f)}
            >
              <div
                className={`relative w-full min-h-[280px] sm:min-h-[310px] transition-transform duration-500 preserve-3d ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 shadow-lg p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                    Македонски
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                    {activeFlashcard.mk}
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    Допри ја картичката за да видиш ID + Basa Bali
                  </p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-slate-900 text-white border-2 border-sky-500/50 shadow-xl p-6 flex flex-col justify-center gap-3 overflow-y-auto">
                  {showId && (
                    <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-extrabold uppercase text-amber-300">
                          🇮🇩 Bahasa Indonesia
                        </div>
                        <div className="text-lg font-extrabold">{activeFlashcard.idText}</div>
                        {prefs.showPhonetic && (
                          <div className="text-xs text-amber-200/80">/{activeFlashcard.idPhonetic}/</div>
                        )}
                      </div>
                      {hasIdVoice && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speak(activeFlashcard.idText);
                          }}
                          className="p-2 rounded-xl bg-amber-400/20 text-amber-200 hover:bg-amber-400/30 cursor-pointer"
                          aria-label="Слушни"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}

                  {showBali && (
                    <div className="p-3 rounded-2xl bg-sky-500/15 border border-sky-400/30 space-y-1">
                      <div className="text-[10px] font-extrabold uppercase text-sky-300">
                        🌺 Basa Bali (Денпасар)
                      </div>
                      <div className="text-lg font-extrabold">{activeFlashcard.baliDenpasar}</div>
                      {prefs.showPhonetic && (
                        <div className="text-xs text-sky-200/80">/{activeFlashcard.baliPhonetic}/</div>
                      )}
                      {activeFlashcard.dialectDiff &&
                        activeFlashcard.baliBuleleng &&
                        prefs.showDialectNotes && (
                          <div className="text-xs font-bold text-indigo-300 pt-1">
                            📍 Булеленг: {activeFlashcard.baliBuleleng}
                          </div>
                        )}
                      {activeFlashcard.baliAlus && (
                        <div className="text-xs font-bold text-emerald-300">
                          🟢 Alus: {activeFlashcard.baliAlus}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="text-xs text-slate-300 text-center">
                    {activeFlashcard.exampleMk}
                  </div>
                </div>
              </div>
            </div>

            {/* Flashcard controls */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i - 1 + filtered.length) % filtered.length);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Претходна
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleFlashGrade(false)}
                  className="px-4 py-2.5 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ThumbsDown className="w-3.5 h-3.5" /> Пак
                </button>
                <button
                  type="button"
                  onClick={() => handleFlashGrade(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5" /> Знам!
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % filtered.length);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                Следна <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
