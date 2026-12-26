import React from 'react';
import {
  CheckCircle2,
  Award,
  BookOpen,
  ArrowRight,
  Sparkles,
  FileText,
  GraduationCap,
  PlayCircle,
  Clock,
  Sliders,
} from 'lucide-react';
import { getCourseModules, TOTAL_LESSONS } from '../data/courseData';
import { CourseProgressState } from '../types/course';
import { useLanguage } from '../i18n/LanguageContext';

interface DashboardViewProps {
  progress: CourseProgressState;
  onSelectModule: (moduleId: string, lessonId?: string) => void;
  onOpenExam: () => void;
  onOpenCheatSheets: () => void;
  onOpenGlossary: () => void;
  onSetStudentName: (name: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onSelectModule,
  onOpenExam,
  onOpenCheatSheets,
  onOpenGlossary,
  onSetStudentName,
}) => {
  const { lang, t } = useLanguage();
  const modules = getCourseModules(lang);
  const completedCount = progress.completedLessons.length;
  const overallPercent = Math.round((completedCount / TOTAL_LESSONS) * 100);
  const badgesEarned = Object.values(progress.moduleQuizzes).filter((q) => q.passed).length;

  // Find the first incomplete lesson for "Continue Learning"
  let nextTarget: { moduleId: string; lessonId: string; title: string } = {
    moduleId: modules[0].id,
    lessonId: modules[0].lessons[0].id,
    title: modules[0].lessons[0].title,
  };
  outer: for (const mod of modules) {
    for (const les of mod.lessons) {
      if (!progress.completedLessons.includes(les.id)) {
        nextTarget = { moduleId: mod.id, lessonId: les.id, title: les.title };
        break outer;
      }
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl border border-slate-800">
        <img
          src="./images/hero-banner.jpg"
          alt="US Truck Dispatching Mastery Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/50" />

        <div className="relative z-10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              {t('heroBadge')}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {t('heroTitleMain')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-amber-300 to-emerald-400">{t('heroTitleAccent')}</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              {t('heroDesc')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectModule(nextTarget.moduleId, nextTarget.lessonId)}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-sky-500/25 transition cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                {completedCount === 0 ? t('startModule1') : `${t('continuePrefix')} ${nextTarget.title}`}
              </button>
              <button
                type="button"
                onClick={onOpenExam}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-bold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                {progress.finalExam?.passed ? t('viewCertificate') : t('finalCertExam')}
              </button>
            </div>
          </div>

          {/* Live Progress Widget */}
          <div className="lg:col-span-4 bg-slate-950/75 backdrop-blur-md border border-slate-700/80 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('yourLocalProgress')}</span>
              <span className="text-lg font-extrabold text-sky-400">{overallPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-white">
                  {completedCount}/{TOTAL_LESSONS}
                </div>
                <div className="text-[11px] text-slate-400">{t('statLessons')}</div>
              </div>
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-amber-400">{badgesEarned}/10</div>
                <div className="text-[11px] text-slate-400">{t('statBadges')}</div>
              </div>
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-emerald-400">
                  {progress.finalExam ? `${progress.finalExam.percent}%` : '—'}
                </div>
                <div className="text-[11px] text-slate-400">{t('statFinalExam')}</div>
              </div>
            </div>

            <div className="pt-1">
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                {t('studentNameLabel')}
              </label>
              <input
                type="text"
                value={progress.studentName}
                onChange={(e) => onSetStudentName(e.target.value)}
                placeholder={t('studentNamePlaceholder')}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Feature Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={onOpenCheatSheets}
          className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 shadow-sm transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <div className="font-bold text-slate-900 dark:text-white text-sm">{t('quickCheatTitle')}</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t('quickCheatDesc')}
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenGlossary}
          className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-600 shadow-sm transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <div className="font-bold text-slate-900 dark:text-white text-sm">{t('quickGlossaryTitle')}</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t('quickGlossaryDesc')}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectModule('m5', 'm5-l1')}
          className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-sm transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Sliders className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <div className="font-bold text-slate-900 dark:text-white text-sm">{t('quickLabsTitle')}</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t('quickLabsDesc')}
          </p>
        </button>
      </div>

      {/* 10-Module Curriculum Grid */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {t('curriculumHeading')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {t('curriculumSub')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const modCompleted = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const modPct = Math.round((modCompleted / mod.lessons.length) * 100);
            const quizRec = progress.moduleQuizzes[mod.id];

            return (
              <div
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-200 flex flex-col cursor-pointer"
                style={{ borderTopWidth: '4px', borderTopColor: mod.theme.hex }}
              >
                {/* Visual Artwork Thumbnail */}
                <div className="relative h-36 overflow-hidden bg-slate-900">
                  <img
                    src={mod.heroImage}
                    alt={mod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-extrabold text-white shadow"
                      style={{ backgroundColor: mod.theme.hex }}
                    >
                      {t('moduleLabel')} {mod.number} · {mod.shortTitle}
                    </span>
                  </div>
                  {quizRec?.passed && (
                    <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                      <Award className="w-3.5 h-3.5" /> {quizRec.bestPercent}%
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200 font-semibold">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> {mod.lessons.length} {t('lessonsPlusQuiz')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {mod.estimatedTime}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base leading-snug group-hover:opacity-90">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {mod.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {modCompleted}/{mod.lessons.length} {t('lessonsDone')}
                      </span>
                      <span className="font-extrabold" style={{ color: mod.theme.hex }}>
                        {modPct}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${modPct}%`, backgroundColor: mod.theme.hex }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Final Certification Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white border border-amber-500/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
            <Award className="w-4 h-4" /> {t('certBannerTag')}
          </div>
          <h3 className="text-2xl font-extrabold">{t('certBannerTitle')}</h3>
          <p className="text-sm text-slate-300 max-w-2xl">
            {t('certBannerDesc')}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenExam}
          className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-extrabold text-sm shrink-0 flex items-center gap-2 shadow-lg transition cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          {progress.finalExam?.passed
            ? `${t('passedViewCert')} (${progress.finalExam.percent}%) · ${t('viewCertificate')}`
            : t('takeFinalExam')}
        </button>
      </div>
    </div>
  );
};
