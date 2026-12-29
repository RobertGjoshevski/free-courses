import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Filter,
  Languages,
  Layers,
  LayoutGrid,
  List,
  Palette,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type {
  CourseDisplayPrefs,
  CourseProgressState,
  GrammaticalGender,
  PartOfSpeech,
  RandomTestScope,
  VocabCategoryId,
  VocabEntry,
} from '../types/course';
import {
  GENDER_META,
  POS_META,
  VOCAB_CATEGORIES,
  VOCAB_CATEGORY_MAP,
  getEntryAccentHex,
} from '../data/vocabCategories';
import { isWeakVocab } from '../utils/testGenerator';

export interface VocabularyViewProps {
  vocab: VocabEntry[];
  prefs: CourseDisplayPrefs;
  progress: CourseProgressState;
  initialSearch?: string;
  onUpdatePrefs: (patch: Partial<CourseDisplayPrefs>) => void;
  onToggleStar: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onRecordVocabResult: (id: string, isCorrect: boolean) => void;
  onStartPracticeWithScope?: (scope: RandomTestScope) => void;
}

type StatusFilter = 'all' | 'starred' | 'weak' | 'mastered' | 'unmastered';
type SpecialTagFilter = 'all' | 'halal-diet' | 'emergency' | 'bali-note' | 'false-friend';
type ViewMode = 'cards' | 'list' | 'flashcard';

const PAGE_SIZE = 60;

/** Strict local helper: only uses a genuine Macedonian (mk*) browser voice. Never fakes TTS. */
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
      // ignore synthesis errors on restricted mobile WebViews
    }
  };

  return { hasVoice: Boolean(voice), voiceName: voice?.name ?? '', speak };
}

function matchesSpecialTag(entry: VocabEntry, tagFilter: SpecialTagFilter): boolean {
  if (tagFilter === 'all') return true;
  if (tagFilter === 'bali-note') return Boolean(entry.balineseNote && entry.balineseNote.trim());
  const tags = (entry.tags ?? []).map((t) => t.toLowerCase());
  if (tagFilter === 'halal-diet') {
    return tags.some((t) =>
      ['halal', 'pork-warning', 'spicy', 'dietary', 'vegetarian', 'allergy'].includes(t)
    );
  }
  if (tagFilter === 'emergency') {
    return tags.some((t) => ['emergency', 'safety', 'must-know', 'urgent'].includes(t));
  }
  if (tagFilter === 'false-friend') {
    return tags.some((t) => t.includes('false-friend') || t.includes('teman-palsu'));
  }
  return true;
}

const COLOR_LEGEND_ITEMS = [
  { label: 'M · Maskulin (-от)', hex: '#0EA5E9' },
  { label: 'F · Feminin (-та)', hex: '#EC4899' },
  { label: 'N · Netral (-то)', hex: '#10B981' },
  { label: 'PL · Jamak (-те)', hex: '#8B5CF6' },
  { label: 'Verba (Kata Kerja)', hex: '#F97316' },
  { label: 'Sifat (Kata Sifat)', hex: '#6366F1' },
  { label: 'Frasa / Ungkapan', hex: '#14B8A6' },
];

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  vocab,
  prefs,
  progress,
  initialSearch = '',
  onUpdatePrefs,
  onToggleStar,
  onToggleMastered,
  onRecordVocabResult,
  onStartPracticeWithScope,
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [activeCategory, setActiveCategory] = useState<VocabCategoryId | 'all'>('all');
  const [posFilter, setPosFilter] = useState<PartOfSpeech | 'all'>('all');
  const [genderFilter, setGenderFilter] = useState<GrammaticalGender | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [specialTag, setSpecialTag] = useState<SpecialTagFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [legendOpen, setLegendOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [flashIndex, setFlashIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashOrderIds, setFlashOrderIds] = useState<string[] | null>(null);
  const [flashPeekHint, setFlashPeekHint] = useState(false);
  const [flashFeedback, setFlashFeedback] = useState<'remember' | 'retry' | null>(null);

  const listTopRef = useRef<HTMLDivElement | null>(null);
  const { hasVoice, voiceName, speak } = useLocalMacedonianVoice();

  useEffect(() => {
    setSearch(initialSearch);
    setPage(1);
  }, [initialSearch]);

  const starredSet = useMemo(() => new Set(progress.starredVocab), [progress.starredVocab]);
  const masteredSet = useMemo(() => new Set(progress.masteredVocab), [progress.masteredVocab]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<VocabCategoryId, number>();
    for (const entry of vocab) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    return counts;
  }, [vocab]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vocab.filter((entry) => {
      if (activeCategory !== 'all' && entry.category !== activeCategory) return false;
      if (posFilter !== 'all' && entry.pos !== posFilter) return false;
      if (genderFilter !== 'all' && entry.gender !== genderFilter) return false;
      if (statusFilter === 'starred' && !starredSet.has(entry.id)) return false;
      if (statusFilter === 'mastered' && !masteredSet.has(entry.id)) return false;
      if (statusFilter === 'unmastered' && masteredSet.has(entry.id)) return false;
      if (statusFilter === 'weak' && !isWeakVocab(progress.vocabStats[entry.id])) return false;
      if (!matchesSpecialTag(entry, specialTag)) return false;
      if (q) {
        const hay = [
          entry.mk,
          entry.latin,
          entry.phonetic,
          entry.idMeaning,
          entry.exampleMk,
          entry.exampleLatin,
          entry.exampleId,
          entry.balineseNote ?? '',
          entry.definite ?? '',
          entry.plural ?? '',
          ...(entry.tags ?? []),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    vocab,
    search,
    activeCategory,
    posFilter,
    genderFilter,
    statusFilter,
    specialTag,
    starredSet,
    masteredSet,
    progress.vocabStats,
  ]);

  // Reset pagination & flashcard position whenever filters change
  useEffect(() => {
    setPage(1);
    setFlashIndex(0);
    setIsFlipped(false);
    setFlashOrderIds(null);
    setFlashPeekHint(false);
  }, [search, activeCategory, posFilter, genderFilter, statusFilter, specialTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const flashDeck = useMemo(() => {
    if (!flashOrderIds) return filtered;
    const byId = new Map(filtered.map((e) => [e.id, e]));
    const ordered = flashOrderIds.map((id) => byId.get(id)).filter((e): e is VocabEntry => Boolean(e));
    return ordered.length === filtered.length ? ordered : filtered;
  }, [filtered, flashOrderIds]);

  const currentCard = flashDeck[flashIndex] ?? null;

  useEffect(() => {
    if (viewMode !== 'flashcard' || flashDeck.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsFlipped(false);
        setFlashPeekHint(false);
        setFlashIndex((i) => (i + 1) % flashDeck.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsFlipped(false);
        setFlashPeekHint(false);
        setFlashIndex((i) => (i - 1 + flashDeck.length) % flashDeck.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, flashDeck.length]);

  const hasActiveFilter =
    search.trim().length > 0 ||
    activeCategory !== 'all' ||
    posFilter !== 'all' ||
    genderFilter !== 'all' ||
    statusFilter !== 'all' ||
    specialTag !== 'all';

  const resetFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setPosFilter('all');
    setGenderFilter('all');
    setStatusFilter('all');
    setSpecialTag('all');
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const shuffleFlashDeck = () => {
    const ids = filtered.map((e) => e.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = ids[i];
      ids[i] = ids[j];
      ids[j] = tmp;
    }
    setFlashOrderIds(ids);
    setFlashIndex(0);
    setIsFlipped(false);
    setFlashPeekHint(false);
  };

  const handleFlashRate = (isCorrect: boolean) => {
    if (!currentCard) return;
    onRecordVocabResult(currentCard.id, isCorrect);
    setFlashFeedback(isCorrect ? 'remember' : 'retry');
    window.setTimeout(() => {
      setFlashFeedback(null);
      setIsFlipped(false);
      setFlashPeekHint(false);
      setFlashIndex((i) => (flashDeck.length > 0 ? (i + 1) % flashDeck.length : 0));
    }, 260);
  };

  const computePracticeScope = (): RandomTestScope => {
    if (statusFilter === 'starred') return 'starred';
    if (statusFilter === 'weak') return 'weak';
    if (statusFilter === 'unmastered') return 'unmastered';
    if (activeCategory !== 'all') return `cat:${activeCategory}`;
    return 'all';
  };

  const renderBadge = (entry: VocabEntry) => {
    if (entry.pos === 'noun' && entry.gender) {
      const gm = GENDER_META[entry.gender];
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide ${gm.badgeClass}`}
        >
          <span>{gm.code}</span>
          <span className="font-mono">{gm.suffix}</span>
        </span>
      );
    }
    const pm = POS_META[entry.pos];
    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${pm.badgeClass}`}
      >
        {pm.shortLabel}
      </span>
    );
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 dark:bg-sky-900/50 px-3 py-1 text-xs font-bold text-sky-700 dark:text-sky-300">
                <BookOpen className="w-3.5 h-3.5" />
                Kamus Kosakata Berwarna
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                Menampilkan <strong className="text-sky-600 dark:text-sky-400">{filtered.length}</strong> dari{' '}
                <strong>{vocab.length}</strong> kata
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Kamus Makedonia ↔ Indonesia
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Setiap kartu diberi kode warna gender dan kelas kata agar cepat diingat.
              Gunakan pencarian Sirilik, Latin, arti Indonesia, atau catatan paralel Bali.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Honest Audio Status Chip */}
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                hasVoice
                  ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
              }`}
              title={
                hasVoice
                  ? `Suara Makedonia aktif: ${voiceName}`
                  : 'Perangkat ini belum memiliki suara sistem mk-MK. Pelafalan disajikan lewat panduan fonetik CAPS.'
              }
            >
              {hasVoice ? <Volume2 className="w-4 h-4 shrink-0" /> : <VolumeX className="w-4 h-4 shrink-0" />}
              <span>
                {hasVoice ? 'Audio mk-MK Siap' : 'Audio mk-MK tidak tersedia — baca fonetik CAPS'}
              </span>
            </div>

            {onStartPracticeWithScope && (
              <button
                type="button"
                onClick={() => onStartPracticeWithScope(computePracticeScope())}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Latih Cakupan Ini
              </button>
            )}
          </div>
        </div>

        {/* Display Toggles + Collapsible Legend Trigger */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              <Languages className="w-3.5 h-3.5" />
              Tampilan:
            </span>
            <button
              type="button"
              onClick={() => onUpdatePrefs({ showLatin: !prefs.showLatin })}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                prefs.showLatin
                  ? 'bg-sky-600 border-sky-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-sky-300'
              }`}
            >
              Latin: {prefs.showLatin ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => onUpdatePrefs({ showPhonetic: !prefs.showPhonetic })}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                prefs.showPhonetic
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300'
              }`}
            >
              Fonetik: {prefs.showPhonetic ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => onUpdatePrefs({ showBalineseNotes: !prefs.showBalineseNotes })}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                prefs.showBalineseNotes
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-300'
              }`}
            >
              Catatan Bali: {prefs.showBalineseNotes ? 'ON' : 'OFF'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLegendOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5 text-pink-500" />
            Panduan Warna
            {legendOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Collapsible Color Guide */}
        {legendOpen && (
          <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Aksen Garis Kiri (Gender & Kelas Kata)
              </h3>
              <div className="flex flex-wrap gap-2">
                {COLOR_LEGEND_ITEMS.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.hex }}
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                15 Kategori Kosakata
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {VOCAB_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setLegendOpen(false);
                    }}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 text-left hover:border-sky-300 dark:hover:border-sky-700 transition-colors cursor-pointer"
                  >
                    <span
                      className="mt-1 w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: cat.hex }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span className="truncate">{cat.label}</span>
                        <span className="text-[10px] font-semibold text-slate-400">
                          ({categoryCounts.get(cat.id) ?? 0})
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        {cat.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search + Category Pills + Compact Filters */}
      <div
        ref={listTopRef}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4"
      >
        {/* Search Input + View Switcher */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari Sirilik (здраво), Latin (zdravo), arti Indonesia, contoh kalimat, atau catatan Bali..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 shrink-0 self-start md:self-auto">
            {(
              [
                { id: 'cards', label: 'Kartu', icon: LayoutGrid },
                { id: 'list', label: 'Daftar', icon: List },
                { id: 'flashcard', label: 'Flashcard', icon: Layers },
              ] as const
            ).map((mode) => {
              const Icon = mode.icon;
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Category Pill Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 -mx-1 px-1">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
            }`}
          >
            Semua
            <span className="opacity-75">({vocab.length})</span>
          </button>

          {VOCAB_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = categoryCounts.get(cat.id) ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(isActive ? 'all' : cat.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'text-white border-transparent shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                }`}
                style={isActive ? { backgroundColor: cat.hex } : undefined}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#ffffff' : cat.hex }}
                />
                <span>{cat.shortLabel}</span>
                <span className={isActive ? 'text-white/85' : 'text-slate-400'}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Compact Filter Selects */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>

          <select
            value={posFilter}
            onChange={(e) => setPosFilter(e.target.value as PartOfSpeech | 'all')}
            aria-label="Filter kelas kata"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="all">Kelas Kata: Semua</option>
            {(Object.keys(POS_META) as PartOfSpeech[]).map((pos) => (
              <option key={pos} value={pos}>
                {POS_META[pos].label}
              </option>
            ))}
          </select>

          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value as GrammaticalGender | 'all')}
            aria-label="Filter gender"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="all">Gender: Semua</option>
            <option value="m">Maskulin (M · -от)</option>
            <option value="f">Feminin (F · -та)</option>
            <option value="n">Netral (N · -то)</option>
            <option value="pl">Jamak (PL · -те)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            aria-label="Filter status belajar"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="all">Status: Semua</option>
            <option value="starred">Favorit ({progress.starredVocab.length})</option>
            <option value="weak">Kata Lemah</option>
            <option value="mastered">Dikuasai ({progress.masteredVocab.length})</option>
            <option value="unmastered">Belum Dikuasai</option>
          </select>

          <select
            value={specialTag}
            onChange={(e) => setSpecialTag(e.target.value as SpecialTagFilter)}
            aria-label="Filter tag khusus"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="all">Tag Khusus: Semua</option>
            <option value="halal-diet">Halal & Diet</option>
            <option value="emergency">Darurat & Penting</option>
            <option value="bali-note">Catatan Bali</option>
            <option value="false-friend">Teman Palsu</option>
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
          <Search className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Tidak ada kosakata yang cocok
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Coba kata kunci lain atau hapus sebagian filter untuk melihat kembali seluruh daftar kata.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Tampilkan Semua Kata
          </button>
        </div>
      ) : viewMode === 'flashcard' && currentCard ? (
        /* FLASHCARD 3D FLIP MODE */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
            <div className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
              Kartu <span className="text-sky-600 dark:text-sky-400">{flashIndex + 1}</span> dari{' '}
              {flashDeck.length}
              <span className="hidden sm:inline font-normal text-slate-400 ml-2">
                · Spasi untuk balik, ← → untuk pindah
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={shuffleFlashDeck}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-sky-400 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Acak Urutan
              </button>
              <button
                type="button"
                onClick={() => onToggleMastered(currentCard.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  masteredSet.has(currentCard.id)
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {masteredSet.has(currentCard.id) ? 'Dikuasai' : 'Tandai Dikuasai'}
              </button>
            </div>
          </div>

          {/* 3D Flip Container */}
          <div className="max-w-xl mx-auto perspective-1000">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsFlipped((f) => !f);
              }}
              aria-label={isFlipped ? 'Balik ke sisi depan kartu' : 'Balik ke arti kartu'}
              className={`relative w-full min-h-[390px] sm:min-h-[410px] transition-transform duration-500 preserve-3d cursor-pointer select-none ${
                isFlipped ? 'rotate-y-180' : ''
              } ${
                flashFeedback === 'remember'
                  ? 'ring-4 ring-emerald-400 rounded-3xl'
                  : flashFeedback === 'retry'
                    ? 'ring-4 ring-orange-400 rounded-3xl'
                    : ''
              }`}
            >
              {/* Front Face */}
              <div
                className="absolute inset-0 backface-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg p-6 sm:p-8 flex flex-col justify-between"
                style={{
                  borderTopWidth: '5px',
                  borderTopColor: getEntryAccentHex(currentCard.pos, currentCard.gender),
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {renderBadge(currentCard)}
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        VOCAB_CATEGORY_MAP[currentCard.category].badgeClass
                      }`}
                    >
                      {VOCAB_CATEGORY_MAP[currentCard.category].shortLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {hasVoice && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speak(currentCard.mk);
                        }}
                        aria-label={`Putar suara ${currentCard.mk}`}
                        className="p-2 rounded-xl bg-sky-50 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 hover:bg-sky-100 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleStar(currentCard.id);
                      }}
                      aria-label="Simpan ke favorit"
                      className={`p-2 rounded-xl transition-colors cursor-pointer ${
                        starredSet.has(currentCard.id)
                          ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-500'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-amber-500'
                      }`}
                    >
                      <Star
                        className="w-4 h-4"
                        fill={starredSet.has(currentCard.id) ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                </div>

                <div className="text-center my-6 space-y-3">
                  <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
                    {currentCard.mk}
                  </div>
                  {(prefs.showLatin || flashPeekHint) && (
                    <div className="text-lg font-semibold text-sky-600 dark:text-sky-400">
                      {currentCard.latin}
                    </div>
                  )}
                  {(prefs.showPhonetic || flashPeekHint) && (
                    <div className="inline-block font-mono text-xs sm:text-sm font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-3 py-1">
                      /{currentCard.phonetic}/
                    </div>
                  )}
                  {!prefs.showLatin && !flashPeekHint && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlashPeekHint(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-sky-600 cursor-pointer"
                    >
                      Intip Latin & Fonetik
                    </button>
                  )}
                </div>

                <div className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                  Ketuk kartu untuk melihat arti & contoh kalimat →
                </div>
              </div>

              {/* Back Face */}
              <div
                className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shadow-lg p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
                style={{
                  borderTopWidth: '5px',
                  borderTopColor: getEntryAccentHex(currentCard.pos, currentCard.gender),
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      {currentCard.mk}
                    </span>
                    <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                      ({currentCard.latin})
                    </span>
                  </div>
                  {renderBadge(currentCard)}
                </div>

                <div className="my-4 space-y-3 text-left">
                  <div className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Arti Bahasa Indonesia
                    </div>
                    <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                      {currentCard.idMeaning}
                    </div>
                    <div className="mt-1 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      /{currentCard.phonetic}/
                    </div>
                  </div>

                  {currentCard.pos === 'noun' && (currentCard.definite || currentCard.plural) && (
                    <div className="flex flex-wrap gap-2 text-xs">
                      {currentCard.definite && (
                        <span className="rounded-lg bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 px-2.5 py-1 font-semibold">
                          Tertentu: <strong>{currentCard.definite}</strong>
                        </span>
                      )}
                      {currentCard.plural && (
                        <span className="rounded-lg bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 px-2.5 py-1 font-semibold">
                          Jamak: <strong>{currentCard.plural}</strong>
                        </span>
                      )}
                    </div>
                  )}

                  <div className="rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {currentCard.exampleMk}
                    </div>
                    {prefs.showLatin && (
                      <div className="text-sky-600 dark:text-sky-400">{currentCard.exampleLatin}</div>
                    )}
                    <div className="text-slate-600 dark:text-slate-400">{currentCard.exampleId}</div>
                  </div>

                  {prefs.showBalineseNotes && currentCard.balineseNote && (
                    <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-2.5 text-xs text-amber-900 dark:text-amber-200">
                      <span className="font-bold">Bali: </span>
                      {currentCard.balineseNote}
                    </div>
                  )}
                </div>

                <div className="text-center text-[11px] font-semibold text-slate-400">
                  Ketuk kartu untuk kembali ke sisi depan
                </div>
              </div>
            </div>
          </div>

          {/* Flashcard Controls */}
          <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setFlashPeekHint(false);
                setFlashIndex((i) => (i - 1 + flashDeck.length) % flashDeck.length);
              }}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            <div className="flex-1 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleFlashRate(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Latih Lagi
              </button>
              <button
                type="button"
                onClick={() => handleFlashRate(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Sudah Ingat
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setFlashPeekHint(false);
                setFlashIndex((i) => (i + 1) % flashDeck.length);
              }}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Berikutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : viewMode === 'cards' ? (
        /* CARDS GRID MODE */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pageItems.map((entry) => {
            const cat = VOCAB_CATEGORY_MAP[entry.category];
            const accentHex = getEntryAccentHex(entry.pos, entry.gender);
            const isStarred = starredSet.has(entry.id);
            const isMastered = masteredSet.has(entry.id);
            const stat = progress.vocabStats[entry.id];
            const weak = isWeakVocab(stat);
            const isVerbExpanded = Boolean(expandedIds[entry.id]);

            return (
              <article
                key={entry.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
                style={{ borderLeftWidth: '4px', borderLeftColor: accentHex }}
              >
                {/* Top badges + action icons */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    {renderBadge(entry)}
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold truncate max-w-[140px] ${cat.badgeClass}`}
                    >
                      {cat.shortLabel}
                    </span>
                    {weak && (
                      <span className="inline-flex items-center gap-0.5 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 px-1.5 py-0.5 text-[10px] font-bold">
                        <AlertTriangle className="w-3 h-3" />
                        Lemah
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      disabled={!hasVoice}
                      onClick={() => speak(entry.mk)}
                      title={
                        hasVoice
                          ? `Dengarkan ${entry.mk}`
                          : 'Audio mk-MK belum tersedia di browser ini'
                      }
                      aria-label={
                        hasVoice
                          ? `Dengarkan ${entry.mk}`
                          : 'Audio mk-MK belum tersedia'
                      }
                      className={`p-1.5 rounded-lg transition-colors ${
                        hasVoice
                          ? 'text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/40 cursor-pointer'
                          : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleStar(entry.id)}
                      title={isStarred ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                      aria-label={isStarred ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isStarred
                          ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                          : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Star className="w-4 h-4" fill={isStarred ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleMastered(entry.id)}
                      title={isMastered ? 'Batalkan Dikuasai' : 'Tandai Dikuasai'}
                      aria-label={isMastered ? 'Batalkan Dikuasai' : 'Tandai Dikuasai'}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isMastered
                          ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
                          : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Headword */}
                <div className="space-y-1">
                  <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white leading-snug break-words">
                    {entry.mk}
                  </div>
                  {(prefs.showLatin || prefs.showPhonetic) && (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {prefs.showLatin && (
                        <span className="font-semibold text-sky-600 dark:text-sky-400">
                          {entry.latin}
                        </span>
                      )}
                      {prefs.showPhonetic && (
                        <span className="font-mono rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                          /{entry.phonetic}/
                        </span>
                      )}
                    </div>
                  )}
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-100 pt-0.5">
                    {entry.idMeaning}
                  </div>
                </div>

                {/* Noun definite / plural OR Verb aspect */}
                {entry.pos === 'noun' && (entry.definite || entry.plural) && (
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {entry.definite && (
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-700 dark:text-slate-300">
                        Tertentu: <strong className="text-slate-900 dark:text-white">{entry.definite}</strong>
                      </span>
                    )}
                    {entry.plural && (
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-700 dark:text-slate-300">
                        Jamak: <strong className="text-slate-900 dark:text-white">{entry.plural}</strong>
                      </span>
                    )}
                  </div>
                )}

                {entry.pos === 'verb' && (entry.aspect || entry.pastSimpleJas || entry.verbPresent) && (
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      {entry.aspect && (
                        <span className="rounded-md bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300 px-2 py-0.5 font-semibold">
                          {entry.aspect === 'impf' ? 'Imperfektif' : 'Perfektif'}
                          {entry.aspectPairMk ? ` ↔ ${entry.aspectPairMk}` : ''}
                        </span>
                      )}
                      {entry.pastSimpleJas && (
                        <span className="rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5">
                          Lampau (јас): <strong>{entry.pastSimpleJas}</strong>
                        </span>
                      )}
                    </div>
                    {entry.verbPresent && (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleExpand(entry.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                        >
                          {isVerbExpanded ? 'Sembunyikan konjugasi' : 'Lihat konjugasi present (6 subjek)'}
                          {isVerbExpanded ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>
                        {isVerbExpanded && (
                          <div className="grid grid-cols-2 gap-1 rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 p-2 text-[11px]">
                            <span>јас <strong>{entry.verbPresent.jas}</strong></span>
                            <span>ние <strong>{entry.verbPresent.nie}</strong></span>
                            <span>ти <strong>{entry.verbPresent.ti}</strong></span>
                            <span>вие <strong>{entry.verbPresent.vie}</strong></span>
                            <span>тој/таа <strong>{entry.verbPresent.toj}</strong></span>
                            <span>тие <strong>{entry.verbPresent.tie}</strong></span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}

                {/* Example Sentence */}
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 p-2.5 text-xs space-y-0.5 mt-auto">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    {entry.exampleMk}
                  </div>
                  {prefs.showLatin && (
                    <div className="text-[11px] text-sky-600 dark:text-sky-400">
                      {entry.exampleLatin}
                    </div>
                  )}
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {entry.exampleId}
                  </div>
                </div>

                {/* Balinese Comparison Badge */}
                {prefs.showBalineseNotes && entry.balineseNote && (
                  <div className="rounded-xl border border-amber-200 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-2 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
                    <span className="inline-block rounded bg-amber-200/80 dark:bg-amber-900 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide mr-1.5">
                      Bali
                    </span>
                    {entry.balineseNote}
                  </div>
                )}

                {/* Optional footer stats & tags */}
                {(stat || (entry.tags && entry.tags.length > 0)) && (
                  <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-100 dark:border-slate-800 text-[10px]">
                    <div className="flex flex-wrap gap-1">
                      {(entry.tags ?? []).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-semibold text-slate-500 dark:text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    {stat && (
                      <span className="font-mono font-bold text-slate-500 dark:text-slate-400">
                        <span className="text-emerald-600 dark:text-emerald-400">✓{stat.right}</span>
                        {' · '}
                        <span className="text-rose-600 dark:text-rose-400">✗{stat.wrong}</span>
                      </span>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        /* LIST / TABLE MODE */
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">Sirilik & Bacaan</th>
                  <th className="py-3 px-3">Arti Indonesia</th>
                  <th className="py-3 px-3">Kelas / Gender</th>
                  <th className="py-3 px-3">Tertentu / Jamak</th>
                  <th className="py-3 px-3">Kategori</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {pageItems.map((entry) => {
                  const cat = VOCAB_CATEGORY_MAP[entry.category];
                  const accentHex = getEntryAccentHex(entry.pos, entry.gender);
                  const isExpanded = Boolean(expandedIds[entry.id]);
                  const isStarred = starredSet.has(entry.id);
                  const isMastered = masteredSet.has(entry.id);

                  return (
                    <React.Fragment key={entry.id}>
                      <tr
                        onClick={() => toggleExpand(entry.id)}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                      >
                        <td
                          className="py-3 px-4"
                          style={{ borderLeftWidth: '4px', borderLeftColor: accentHex }}
                        >
                          <div className="font-display font-extrabold text-base text-slate-900 dark:text-white">
                            {entry.mk}
                          </div>
                          {(prefs.showLatin || prefs.showPhonetic) && (
                            <div className="flex flex-wrap items-center gap-1.5 text-xs">
                              {prefs.showLatin && (
                                <span className="text-sky-600 dark:text-sky-400 font-medium">
                                  {entry.latin}
                                </span>
                              )}
                              {prefs.showPhonetic && (
                                <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-300">
                                  /{entry.phonetic}/
                                </span>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-100">
                          {entry.idMeaning}
                          {prefs.showBalineseNotes && entry.balineseNote && (
                            <span className="ml-1.5 inline-block rounded bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 text-[10px] font-bold">
                              Bali
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3">{renderBadge(entry)}</td>
                        <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-300">
                          {entry.definite ? (
                            <div>
                              <span className="font-semibold text-slate-800 dark:text-slate-100">
                                {entry.definite}
                              </span>
                              {entry.plural ? ` · ${entry.plural}` : ''}
                            </div>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${cat.badgeClass}`}>
                            {cat.shortLabel}
                          </span>
                        </td>
                        <td
                          className="py-3 px-4 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-1">
                            {hasVoice && (
                              <button
                                type="button"
                                onClick={() => speak(entry.mk)}
                                aria-label={`Dengarkan ${entry.mk}`}
                                className="p-1.5 rounded-lg text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/40 cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onToggleStar(entry.id)}
                              aria-label="Favorit"
                              className={`p-1.5 rounded-lg cursor-pointer ${
                                isStarred
                                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                                  : 'text-slate-400 hover:text-amber-500'
                              }`}
                            >
                              <Star className="w-4 h-4" fill={isStarred ? 'currentColor' : 'none'} />
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleMastered(entry.id)}
                              aria-label="Dikuasai"
                              className={`p-1.5 rounded-lg cursor-pointer ${
                                isMastered
                                  ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
                                  : 'text-slate-400 hover:text-emerald-600'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-slate-50/80 dark:bg-slate-950/50">
                          <td colSpan={6} className="px-5 py-3 text-xs space-y-2">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                              <div>
                                <span className="font-bold text-slate-500 dark:text-slate-400 mr-1.5">
                                  Contoh:
                                </span>
                                <span className="font-semibold text-slate-900 dark:text-white">
                                  {entry.exampleMk}
                                </span>
                                {prefs.showLatin && (
                                  <span className="text-sky-600 dark:text-sky-400 ml-2">
                                    ({entry.exampleLatin})
                                  </span>
                                )}
                                <span className="text-slate-600 dark:text-slate-400 ml-2">
                                  — {entry.exampleId}
                                </span>
                              </div>
                            </div>
                            {prefs.showBalineseNotes && entry.balineseNote && (
                              <div className="text-amber-800 dark:text-amber-300">
                                <strong>Paralel Bali:</strong> {entry.balineseNote}
                              </div>
                            )}
                            {entry.verbPresent && (
                              <div className="text-orange-700 dark:text-orange-300">
                                <strong>Konjugasi Present:</strong> јас {entry.verbPresent.jas} · ти{' '}
                                {entry.verbPresent.ti} · тој/таа {entry.verbPresent.toj} · ние{' '}
                                {entry.verbPresent.nie} · вие {entry.verbPresent.vie} · тие{' '}
                                {entry.verbPresent.tie}
                              </div>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2 text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/30">
            Ketuk baris mana saja untuk melihat contoh kalimat, paralel Bali, atau konjugasi kata kerja.
          </div>
        </div>
      )}

      {/* Pagination Bar (Cards & List) */}
      {viewMode !== 'flashcard' && filtered.length > PAGE_SIZE && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
          <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
            Halaman <strong className="text-slate-900 dark:text-white">{safePage}</strong> dari{' '}
            <strong className="text-slate-900 dark:text-white">{totalPages}</strong> · kata ke{' '}
            {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} dari{' '}
            {filtered.length}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Berikutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VocabularyView;
