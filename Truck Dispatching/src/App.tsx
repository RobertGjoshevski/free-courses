import React, { useState, useEffect } from 'react';
import {
  Truck,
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
} from 'lucide-react';
import { COURSE_MODULES, TOTAL_LESSONS } from './data/courseData';
import { useCourseProgress } from './hooks/useCourseProgress';
import { DashboardView } from './components/DashboardView';
import { LessonView } from './components/LessonView';
import { ModuleQuizView } from './components/ModuleQuizView';
import { FinalExamView } from './components/FinalExamView';
import { CheatSheetsView, GlossaryView, SettingsView } from './components/ResourcesView';
import { GlossaryProvider } from './components/GlossaryPopup';

type ActiveView = 'dashboard' | 'lesson' | 'quiz' | 'exam' | 'cheatsheets' | 'glossary' | 'settings';

export function App() {
  const {
    progress,
    setStudentName,
    toggleLessonComplete,
    markLessonComplete,
    toggleBookmark,
    saveLessonNote,
    recordModuleQuiz,
    recordFinalExam,
    toggleDarkMode,
    setLastVisited,
    exportProgressJSON,
    importProgressJSON,
    resetProgress,
  } = useCourseProgress();

  const [view, setView] = useState<ActiveView>(
    (progress.lastVisited.view as ActiveView) || 'dashboard'
  );
  const [activeModuleId, setActiveModuleId] = useState<string>(
    progress.lastVisited.moduleId || COURSE_MODULES[0].id
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(
    progress.lastVisited.lessonId || COURSE_MODULES[0].lessons[0].id
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  const navigateTo = (nextView: ActiveView, modId?: string, lesId?: string) => {
    const resolvedModId = modId || activeModuleId;
    const targetMod = COURSE_MODULES.find((m) => m.id === resolvedModId) || COURSE_MODULES[0];
    const resolvedLesId = lesId || targetMod.lessons[0].id;

    setView(nextView);
    if (modId) setActiveModuleId(targetMod.id);
    if (lesId || modId) setActiveLessonId(resolvedLesId);
    setLastVisited(nextView, targetMod.id, resolvedLesId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeModule = COURSE_MODULES.find((m) => m.id === activeModuleId) || COURSE_MODULES[0];
  const activeModuleIdx = COURSE_MODULES.findIndex((m) => m.id === activeModule.id);
  const overallPercent = Math.round((progress.completedLessons.length / TOTAL_LESSONS) * 100);

  // Instant Lesson Search Results
  const searchResults =
    searchQuery.trim().length >= 2
      ? COURSE_MODULES.flatMap((m) =>
          m.lessons
            .filter(
              (l) =>
                l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                l.summary.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((l) => ({ module: m, lesson: l }))
        ).slice(0, 6)
      : [];

  return (
    <GlossaryProvider onOpenFullGlossary={() => navigateTo('glossary')}>
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Sticky Navbar */}
      <header className="no-print sticky top-0 z-40 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm sm:text-base leading-none tracking-tight">
                Truck Dispatching Mastery
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                rgsoft.org · Interactive Course
              </div>
            </div>
          </button>
        </div>

        {/* Global Lesson Search */}
        <div className="hidden md:block relative w-72 lg:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons (HOS, DAT, Factoring, Scripts)..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-sky-400 focus:bg-white dark:focus:bg-slate-900 text-xs sm:text-sm focus:outline-none transition"
          />
          {searchResults.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-2 space-y-1 z-50">
              {searchResults.map(({ module: m, lesson: l }) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    navigateTo('lesson', m.id, l.id);
                  }}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <div className="text-[10px] font-extrabold uppercase" style={{ color: m.theme.hex }}>
                    Module {m.number} · {m.shortTitle}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{l.title}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <a
            href="../../"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Back to RGsoft Free Courses"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Courses</span>
          </a>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
            <span className="text-slate-500 dark:text-slate-400">Progress:</span>
            <span className="text-sky-600 dark:text-sky-400">{overallPercent}%</span>
          </div>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Toggle Dark / Light Theme"
          >
            {progress.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto flex relative">
        {/* Left Sidebar */}
        <aside
          className={`no-print fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-72 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto p-4 space-y-5 transition-transform duration-200 ${
            mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
          }`}
        >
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
              <LayoutDashboard className="w-4 h-4" /> Course Dashboard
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
              <FileText className="w-4 h-4" /> Cheat Sheets & Scripts
            </button>
            <button
              type="button"
              onClick={() => navigateTo('glossary')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                view === 'glossary'
                  ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" /> Freight Glossary
            </button>
          </div>

          {/* Course Modules */}
          <div className="space-y-1.5">
            <div className="px-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Course Modules (10)
            </div>
            {COURSE_MODULES.map((mod) => {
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
                      {modDoneCount}/{mod.lessons.length} lessons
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

          {/* Exam & Settings */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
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
                <GraduationCap className="w-4 h-4" /> Final Exam & Cert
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
              <Settings className="w-4 h-4" /> Backup & Local Storage
            </button>
          </div>
        </aside>

        {/* Mobile Backdrop */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-slate-950/50 z-20 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
          {view === 'dashboard' && (
            <DashboardView
              progress={progress}
              onSelectModule={(modId, lesId) => navigateTo('lesson', modId, lesId)}
              onOpenExam={() => navigateTo('exam')}
              onOpenCheatSheets={() => navigateTo('cheatsheets')}
              onOpenGlossary={() => navigateTo('glossary')}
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
              hasNextModule={activeModuleIdx < COURSE_MODULES.length - 1}
              onRecordScore={recordModuleQuiz}
              onBackToLesson={() => navigateTo('lesson', activeModule.id, activeLessonId)}
              onNextModule={() => {
                const nextMod = COURSE_MODULES[activeModuleIdx + 1];
                if (nextMod) navigateTo('lesson', nextMod.id, nextMod.lessons[0].id);
              }}
              onOpenFinalExam={() => navigateTo('exam')}
            />
          )}

          {view === 'exam' && (
            <FinalExamView
              studentName={progress.studentName}
              existingResult={progress.finalExam}
              onSetStudentName={setStudentName}
              onRecordExam={recordFinalExam}
              onSelectModule={(modId) => navigateTo('lesson', modId)}
            />
          )}

          {view === 'cheatsheets' && <CheatSheetsView />}
          {view === 'glossary' && <GlossaryView />}

          {view === 'settings' && (
            <SettingsView
              studentName={progress.studentName}
              onSetStudentName={setStudentName}
              onExportJSON={exportProgressJSON}
              onImportJSON={importProgressJSON}
              onResetProgress={resetProgress}
            />
          )}

          <footer className="no-print mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
            Truck Dispatching Mastery · Interactive Open Course · Hosted for <strong className="text-slate-600 dark:text-slate-300">rgsoft.org</strong> · Progress automatically saved in Local Storage
          </footer>
        </main>
      </div>
    </div>
    </GlossaryProvider>
  );
}

export default App;
