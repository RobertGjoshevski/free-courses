import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Languages,
  LayoutDashboard,
  GraduationCap,
  FileText,
  BookOpen,
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  Search,
  Award,
  CheckCircle2,
  ArrowLeft,
  Cloud,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  COURSE_MODULES,
  TOTAL_LESSONS,
  FINAL_EXAM_QUESTIONS,
  ALL_VOCAB,
  GRAMMAR_TEST_BANK,
  CHEAT_SHEETS,
} from './data/courseData';
import { ActiveView, RandomTestScope } from './types/course';
import { VOCAB_CATEGORY_MAP, getEntryAccentHex } from './data/vocabCategories';
import { useCourseProgress } from './hooks/useCourseProgress';
import { useCoursePrefs } from './hooks/useCoursePrefs';
import { CourseProvider } from './context/CourseContext';
import { matchesMacedonianQuery } from './utils/transliterate';
import { DashboardView } from './components/DashboardView';
import { LessonView } from './components/LessonView';
import { ModuleQuizView } from './components/ModuleQuizView';
import { VocabularyView } from './components/VocabularyView';
import { RandomTestView } from './components/RandomTestView';
import { FinalExamView } from './components/FinalExamView';
import { CheatSheetsView, SettingsView } from './components/ResourcesView';
import { VocabProvider } from './components/VocabPopup';
import { AuthModal } from './components/AuthModal';

const VALID_VIEWS: ActiveView[] = [
  'dashboard',
  'lesson',
  'quiz',
  'vocabulary',
  'random-test',
  'exam',
  'cheatsheets',
  'settings',
];

function resolveInitialView(raw?: string): ActiveView {
  return VALID_VIEWS.includes(raw as ActiveView) ? (raw as ActiveView) : 'dashboard';
}

export function App() {
  const modules = COURSE_MODULES;
  const {
    progress,
    user,
    syncStatus,
    forceSync,
    setStudentName,
    toggleLessonComplete,
    markLessonComplete,
    toggleBookmark,
    saveLessonNote,
    recordModuleQuiz,
    recordFinalExam,
    toggleVocabStar,
    toggleVocabMastered,
    recordVocabResult,
    toggleDarkMode,
    setLastVisited,
    exportProgressJSON,
    importProgressJSON,
    resetProgress,
  } = useCourseProgress();
  const { prefs, updatePrefs } = useCoursePrefs();

  const [view, setView] = useState<ActiveView>(() => resolveInitialView(progress.lastVisited.view));
  const [activeModuleId, setActiveModuleId] = useState<string>(
    progress.lastVisited.moduleId && modules.some((m) => m.id === progress.lastVisited.moduleId)
      ? progress.lastVisited.moduleId
      : modules[0].id
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(
    progress.lastVisited.lessonId || modules[0].lessons[0].id
  );
  const [vocabInitialSearch, setVocabInitialSearch] = useState<string | undefined>(undefined);
  const [practiceInitialScope, setPracticeInitialScope] = useState<RandomTestScope | undefined>(undefined);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [displayPopoverOpen, setDisplayPopoverOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const popoverRef = useRef<HTMLDivElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const mq = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    mq.addEventListener('change', handleBreakpoint);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      mq.removeEventListener('change', handleBreakpoint);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!displayPopoverOpen && !searchOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (displayPopoverOpen && popoverRef.current && !popoverRef.current.contains(target)) {
        setDisplayPopoverOpen(false);
      }
      if (searchOpen && searchContainerRef.current && !searchContainerRef.current.contains(target)) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDisplayPopoverOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [displayPopoverOpen, searchOpen]);

  const navigateTo = (nextView: ActiveView, modId?: string, lesId?: string) => {
    const resolvedModId = modId || activeModuleId;
    const targetMod = modules.find((m) => m.id === resolvedModId) || modules[0];
    const resolvedLesId = lesId || targetMod.lessons[0].id;

    setView(nextView);
    if (modId) setActiveModuleId(targetMod.id);
    if (lesId || modId) setActiveLessonId(resolvedLesId);
    setLastVisited(nextView, targetMod.id, resolvedLesId);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVocabInDictionary = (query?: string) => {
    setVocabInitialSearch(query);
    navigateTo('vocabulary');
  };

  const openPracticeWithScope = (scope?: RandomTestScope) => {
    setPracticeInitialScope(scope);
    navigateTo('random-test');
  };

  const activeModule = modules.find((m) => m.id === activeModuleId) || modules[0];
  const activeModuleIdx = modules.findIndex((m) => m.id === activeModule.id);
  const overallPercent = TOTAL_LESSONS > 0 ? Math.round((progress.completedLessons.length / TOTAL_LESSONS) * 100) : 0;

  // Global instant search: top 4 lessons + top 5 vocab hits across Cyrillic / Latin / ID / Balinese
  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (q.length < 2) return { lessons: [], vocab: [] };

    const lessonHits = modules
      .flatMap((m) =>
        m.lessons
          .filter(
            (l) =>
              matchesMacedonianQuery(l.title, q) ||
              matchesMacedonianQuery(l.summary, q)
          )
          .map((l) => ({ module: m, lesson: l }))
      )
      .slice(0, 4);

    const vocabHits = ALL_VOCAB.filter(
      (v) =>
        matchesMacedonianQuery(v.mk, q) ||
        matchesMacedonianQuery(v.latin, q) ||
        matchesMacedonianQuery(v.idMeaning, q) ||
        (v.balineseNote ? matchesMacedonianQuery(v.balineseNote, q) : false)
    ).slice(0, 5);

    return { lessons: lessonHits, vocab: vocabHits };
  }, [searchQuery, modules]);

  const hasSearchHits = searchResults.lessons.length > 0 || searchResults.vocab.length > 0;

  const courseContextValue = useMemo(
    () => ({
      modules,
      vocab: ALL_VOCAB,
      prefs,
      progress,
      updatePrefs,
      toggleVocabStar,
      toggleVocabMastered,
      recordVocabResult,
      openVocabInDictionary,
      openPracticeWithScope,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [modules, prefs, progress, updatePrefs, toggleVocabStar, toggleVocabMastered, recordVocabResult]
  );

  return (
    <CourseProvider value={courseContextValue}>
      <VocabProvider
        vocab={ALL_VOCAB}
        prefs={prefs}
        starredVocab={progress.starredVocab}
        onToggleStar={toggleVocabStar}
        onOpenInDictionary={(q) => openVocabInDictionary(q)}
      >
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
          {/* Top Sticky Navbar */}
          <header className="no-print sticky top-0 z-40 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
                aria-label="Buka menu navigasi"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => navigateTo('dashboard')}
                className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20 shrink-0">
                  <Languages className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-sm sm:text-base leading-none tracking-tight truncate">
                    Bahasa Makedonia
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    rgsoft.org · Indonesia &amp; Bali
                  </div>
                </div>
              </button>
            </div>

            {/* Global Instant Search (Lessons + Vocab) */}
            <div ref={searchContainerRef} className="hidden md:block relative w-64 lg:w-80 xl:w-96 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Cari pelajaran atau kata (Sirilik / Latin / ID / Bali)..."
                className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-sky-400 focus:bg-white dark:focus:bg-slate-900 text-xs sm:text-sm focus:outline-none transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  aria-label="Hapus pencarian"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {searchOpen && searchQuery.trim().length >= 2 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-2 space-y-2 z-50 max-h-[75vh] overflow-y-auto">
                  {!hasSearchHits ? (
                    <div className="p-3 text-center text-xs text-slate-500 dark:text-slate-400">
                      Tidak ditemukan hasil untuk &ldquo;{searchQuery.trim()}&rdquo;.
                    </div>
                  ) : (
                    <>
                      {searchResults.lessons.length > 0 && (
                        <div className="space-y-1">
                          <div className="px-2.5 pt-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            Pelajaran ({searchResults.lessons.length})
                          </div>
                          {searchResults.lessons.map(({ module: m, lesson: l }) => (
                            <button
                              key={l.id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                setSearchOpen(false);
                                navigateTo('lesson', m.id, l.id);
                              }}
                              className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                            >
                              <div className="text-[10px] font-extrabold uppercase" style={{ color: m.theme.hex }}>
                                Modul {m.number} · {m.shortTitle}
                              </div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white">{l.title}</div>
                            </button>
                          ))}
                        </div>
                      )}

                      {searchResults.vocab.length > 0 && (
                        <div className="space-y-1 border-t border-slate-100 dark:border-slate-800 pt-1.5">
                          <div className="px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            Kosakata ({searchResults.vocab.length})
                          </div>
                          {searchResults.vocab.map((entry) => {
                            const cat = VOCAB_CATEGORY_MAP[entry.category];
                            const accent = getEntryAccentHex(entry.pos, entry.gender);
                            return (
                              <button
                                key={entry.id}
                                type="button"
                                onClick={() => {
                                  const q = entry.mk;
                                  setSearchQuery('');
                                  setSearchOpen(false);
                                  openVocabInDictionary(q);
                                }}
                                className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer flex items-center justify-between gap-2 border-l-2"
                                style={{ borderLeftColor: accent }}
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                                      {entry.mk}
                                    </span>
                                    {prefs.showLatin && (
                                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                                        {entry.latin}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                                    {entry.idMeaning}
                                  </div>
                                </div>
                                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${cat.badgeClass}`}>
                                  {cat.shortLabel}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <a
                href="../../"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="Kembali ke Semua Kursus rgsoft.org"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Semua Kursus</span>
              </a>

              <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
                <span className="text-slate-500 dark:text-slate-400">Progres:</span>
                <span className="text-sky-600 dark:text-sky-400">{overallPercent}%</span>
              </div>

              {/* Compact Latin ON/OFF + Tampilan Popover */}
              <div ref={popoverRef} className="relative flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updatePrefs({ showLatin: !prefs.showLatin })}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-extrabold transition cursor-pointer shrink-0 ${
                    prefs.showLatin
                      ? 'border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                  title={prefs.showLatin ? 'Sembunyikan transliterasi Latin' : 'Tampilkan transliterasi Latin'}
                >
                  <span>Latin</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] leading-none ${
                      prefs.showLatin
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {prefs.showLatin ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setDisplayPopoverOpen((o) => !o)}
                  className={`p-2 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0 ${
                    displayPopoverOpen
                      ? 'border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  aria-label="Pengaturan tampilan"
                  title="Tampilan (Fonetik & Catatan Bali)"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>

                {displayPopoverOpen && (
                  <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-3 space-y-2 z-50">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
                      Tampilan
                    </div>
                    <label className="flex items-center justify-between gap-2 px-2 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 cursor-pointer text-xs font-semibold">
                      <span>Transliterasi Latin</span>
                      <input
                        type="checkbox"
                        checked={prefs.showLatin}
                        onChange={(e) => updatePrefs({ showLatin: e.target.checked })}
                        className="accent-sky-600 w-4 h-4 cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 px-2 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 cursor-pointer text-xs font-semibold">
                      <span>Fonetik</span>
                      <input
                        type="checkbox"
                        checked={prefs.showPhonetic}
                        onChange={(e) => updatePrefs({ showPhonetic: e.target.checked })}
                        className="accent-sky-600 w-4 h-4 cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 px-2 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 cursor-pointer text-xs font-semibold">
                      <span>Catatan Bali</span>
                      <input
                        type="checkbox"
                        checked={prefs.showBalineseNotes}
                        onChange={(e) => updatePrefs({ showBalineseNotes: e.target.checked })}
                        className="accent-amber-500 w-4 h-4 cursor-pointer"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Cloud Sync button */}
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0 ${
                  user
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={user ? user.email || 'Akun' : 'Masuk untuk sinkronisasi cloud'}
              >
                {user && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      syncStatus === 'syncing'
                        ? 'bg-amber-400 animate-pulse'
                        : syncStatus === 'error'
                        ? 'bg-rose-500'
                        : 'bg-emerald-500'
                    }`}
                  />
                )}
                <Cloud className="w-3.5 h-3.5" />
                <span className="hidden lg:inline max-w-[96px] truncate">
                  {user ? (user.email || '').split('@')[0] : 'Masuk'}
                </span>
              </button>

              {/* Dark/Light toggle */}
              <button
                type="button"
                onClick={toggleDarkMode}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                title={progress.darkMode ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
                aria-label="Ubah tema terang atau gelap"
              >
                {progress.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </header>

          <div className="max-w-[1600px] mx-auto flex relative">
            {/* Left Sidebar / Mobile Slide-over Drawer */}
            <aside
              className={`no-print fixed top-16 bottom-0 left-0 z-30 lg:sticky lg:top-16 lg:bottom-auto lg:h-[calc(100dvh-4rem)] w-72 max-w-[85vw] shrink-0 flex flex-col overflow-hidden bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-200 ${
                mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
              }`}
            >
              {/* Scrollable Navigation & Modules */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-5">
                {/* Mobile quick search */}
                <div className="md:hidden relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari kata atau pelajaran..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  {searchQuery.trim().length >= 2 && hasSearchHits && (
                    <div className="mt-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-1.5 space-y-1">
                      {searchResults.lessons.slice(0, 2).map(({ module: m, lesson: l }) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            navigateTo('lesson', m.id, l.id);
                          }}
                          className="w-full text-left p-2 rounded-lg hover:bg-white dark:hover:bg-slate-900 text-xs cursor-pointer"
                        >
                          <div className="text-[10px] font-bold" style={{ color: m.theme.hex }}>
                            M{m.number} · {m.shortTitle}
                          </div>
                          <div className="font-semibold truncate">{l.title}</div>
                        </button>
                      ))}
                      {searchResults.vocab.slice(0, 3).map((entry) => (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => {
                            const q = entry.mk;
                            setSearchQuery('');
                            openVocabInDictionary(q);
                          }}
                          className="w-full text-left p-2 rounded-lg hover:bg-white dark:hover:bg-slate-900 text-xs cursor-pointer"
                        >
                          <span className="font-extrabold">{entry.mk}</span>{' '}
                          <span className="text-slate-500">— {entry.idMeaning}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Main Nav */}
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => navigateTo('dashboard')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                      view === 'dashboard'
                        ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" /> Beranda
                  </button>
                  <button
                    type="button"
                    onClick={() => openVocabInDictionary(undefined)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                      view === 'vocabulary'
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4" /> Kamus Kosakata
                    </span>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {ALL_VOCAB.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openPracticeWithScope(undefined)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                      view === 'random-test'
                        ? 'bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Shuffle className="w-4 h-4" /> Latihan Acak
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('cheatsheets')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                      view === 'cheatsheets'
                        ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <FileText className="w-4 h-4" /> Lembar Contekan
                  </button>
                </div>

                {/* Course Modules */}
                <div className="space-y-1.5">
                  <div className="px-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    12 Modul Kursus
                  </div>
                  {modules.map((mod) => {
                    const isSelected = (view === 'lesson' || view === 'quiz') && activeModuleId === mod.id;
                    const modDoneCount = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
                    const allLessonsDone = modDoneCount === mod.lessons.length;
                    const quizPassed = progress.moduleQuizzes[mod.id]?.passed;

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => navigateTo('lesson', mod.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl transition flex items-center gap-2.5 border cursor-pointer ${
                          isSelected
                            ? 'shadow-sm font-extrabold'
                            : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70 font-semibold text-slate-700 dark:text-slate-300'
                        }`}
                        style={
                          isSelected
                            ? {
                                borderColor: `${mod.theme.hex}66`,
                                backgroundColor: `${mod.theme.hex}14`,
                                color: progress.darkMode ? mod.theme.textDark : mod.theme.text,
                              }
                            : undefined
                        }
                      >
                        <span
                          className="w-6 h-6 rounded-lg text-[11px] font-extrabold text-white flex items-center justify-center shrink-0"
                          style={{ backgroundColor: mod.theme.hex }}
                        >
                          {mod.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs truncate">{mod.shortTitle}</div>
                          <div className="text-[10px] text-slate-400">
                            {modDoneCount}/{mod.lessons.length} pelajaran
                          </div>
                        </div>
                        {quizPassed ? (
                          <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : allLessonsDone ? (
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pinned Exam & Settings Footer */}
              <div className="shrink-0 p-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                <button
                  type="button"
                  onClick={() => navigateTo('exam')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    view === 'exam'
                      ? 'bg-amber-400 text-slate-950 shadow'
                      : 'bg-slate-900 dark:bg-slate-800 text-amber-300 hover:brightness-110'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" /> Ujian Akhir &amp; Sertifikat
                  </span>
                  {progress.finalExam?.passed && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-white text-[10px]">
                      {progress.finalExam.percent}%
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('settings')}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    view === 'settings'
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Settings className="w-4 h-4" /> Cadangan &amp; Pengaturan
                </button>
              </div>
            </aside>

            {/* Mobile Backdrop */}
            {mobileMenuOpen && (
              <div
                className="fixed inset-0 bg-slate-950/50 z-20 lg:hidden touch-none"
                onClick={() => setMobileMenuOpen(false)}
              />
            )}

            {/* Main Content Viewport */}
            <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
              {view === 'dashboard' && (
                <DashboardView
                  modules={modules}
                  totalLessons={TOTAL_LESSONS}
                  vocabCount={ALL_VOCAB.length}
                  progress={progress}
                  onSelectModule={(modId, lesId) => navigateTo('lesson', modId, lesId)}
                  onOpenExam={() => navigateTo('exam')}
                  onOpenVocabulary={() => openVocabInDictionary(undefined)}
                  onOpenRandomTest={() => openPracticeWithScope(undefined)}
                  onOpenCheatSheets={() => navigateTo('cheatsheets')}
                  onSetStudentName={setStudentName}
                />
              )}

              {view === 'lesson' && (
                <LessonView
                  module={activeModule}
                  activeLessonId={activeLessonId}
                  completedLessons={progress.completedLessons}
                  bookmarkedLessons={progress.bookmarkedLessons}
                  lessonNotes={progress.notes}
                  quizPassed={Boolean(progress.moduleQuizzes[activeModule.id]?.passed)}
                  quizBestPercent={progress.moduleQuizzes[activeModule.id]?.bestPercent}
                  showBalineseNotes={prefs.showBalineseNotes}
                  onSelectLesson={(lesId) => navigateTo('lesson', activeModule.id, lesId)}
                  onToggleComplete={toggleLessonComplete}
                  onMarkCompleteAndNext={(lesId, nextLesId) => {
                    markLessonComplete(lesId);
                    if (nextLesId) {
                      navigateTo('lesson', activeModule.id, nextLesId);
                    }
                  }}
                  onToggleBookmark={toggleBookmark}
                  onSaveNote={saveLessonNote}
                  onStartQuiz={() => navigateTo('quiz', activeModule.id, activeLessonId)}
                  onBackDashboard={() => navigateTo('dashboard')}
                />
              )}

              {view === 'quiz' && (
                <ModuleQuizView
                  key={activeModule.id}
                  module={activeModule}
                  hasNextModule={activeModuleIdx < modules.length - 1}
                  onRecordScore={recordModuleQuiz}
                  onBackToLesson={() => navigateTo('lesson', activeModule.id, activeLessonId)}
                  onNextModule={() => {
                    const nextMod = modules[activeModuleIdx + 1];
                    if (nextMod) navigateTo('lesson', nextMod.id, nextMod.lessons[0].id);
                  }}
                  onOpenFinalExam={() => navigateTo('exam')}
                />
              )}

              {view === 'vocabulary' && (
                <VocabularyView
                  vocab={ALL_VOCAB}
                  prefs={prefs}
                  progress={progress}
                  initialSearch={vocabInitialSearch}
                  onUpdatePrefs={updatePrefs}
                  onToggleStar={toggleVocabStar}
                  onToggleMastered={toggleVocabMastered}
                  onRecordVocabResult={recordVocabResult}
                  onStartPracticeWithScope={openPracticeWithScope}
                />
              )}

              {view === 'random-test' && (
                <RandomTestView
                  vocab={ALL_VOCAB}
                  grammarBank={GRAMMAR_TEST_BANK}
                  modules={modules}
                  prefs={prefs}
                  progress={progress}
                  initialScope={practiceInitialScope}
                  onToggleStar={toggleVocabStar}
                  onRecordVocabResult={recordVocabResult}
                />
              )}

              {view === 'exam' && (
                <FinalExamView
                  modules={modules}
                  examQuestions={FINAL_EXAM_QUESTIONS}
                  studentName={progress.studentName}
                  existingResult={progress.finalExam}
                  onSetStudentName={setStudentName}
                  onRecordExam={recordFinalExam}
                  onSelectModule={(modId) => navigateTo('lesson', modId)}
                />
              )}

              {view === 'cheatsheets' && <CheatSheetsView cheatSheets={CHEAT_SHEETS} />}

              {view === 'settings' && (
                <SettingsView
                  studentName={progress.studentName}
                  progress={progress}
                  onSetStudentName={setStudentName}
                  onExportJSON={exportProgressJSON}
                  onImportJSON={importProgressJSON}
                  onResetProgress={resetProgress}
                />
              )}

              <footer className="no-print mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
                Kursus Interaktif Bahasa Makedonia dari Indonesia &amp; Bali ·{' '}
                <strong className="text-slate-600 dark:text-slate-300">rgsoft.org</strong> · Progres tersimpan otomatis di browser Anda
              </footer>
            </main>
          </div>
        </div>

        <AuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          user={user}
          syncStatus={syncStatus}
          onForceSync={forceSync}
        />
      </VocabProvider>
    </CourseProvider>
  );
}

export default App;
