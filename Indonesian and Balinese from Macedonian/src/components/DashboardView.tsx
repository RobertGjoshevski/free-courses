import React from 'react';
import {
  CheckCircle2,
  Award,
  ArrowRight,
  Sparkles,
  FileText,
  GraduationCap,
  PlayCircle,
  Clock,
  Shuffle,
  Languages,
  MapPin,
} from 'lucide-react';
import { CourseModule, CourseProgressState } from '../types/course';

interface DashboardViewProps {
  modules: CourseModule[];
  totalLessons: number;
  vocabCount: number;
  progress: CourseProgressState;
  onSelectModule: (moduleId: string, lessonId?: string) => void;
  onOpenExam: () => void;
  onOpenVocabulary: () => void;
  onOpenRandomTest: () => void;
  onOpenCheatSheets: () => void;
  onSetStudentName: (name: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  modules,
  totalLessons,
  vocabCount,
  progress,
  onSelectModule,
  onOpenExam,
  onOpenVocabulary,
  onOpenRandomTest,
  onOpenCheatSheets,
  onSetStudentName,
}) => {
  const completedCount = progress.completedLessons.length;
  const overallPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const badgesEarned = Object.values(progress.moduleQuizzes).filter((q) => q.passed).length;
  const masteredCount = progress.masteredVocab.length;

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
          alt="Индонезиски и Балиски курс од македонски"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/50" />

        <div className="relative z-10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              100% бесплатно · Bahasa Indonesia + Basa Bali (Булеленг &amp; Денпасар)
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Научи{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-sky-400">
                Индонезиски и Балиски
              </span>{' '}
              од нула
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Практичен курс на македонски јазик за секојдневен живот во Бали: паралелно{' '}
              <span className="font-semibold text-white">Bahasa Indonesia</span> и{' '}
              <span className="font-semibold text-white">Basa Bali</span> (со разлики{' '}
              <span className="inline-flex items-center gap-0.5 text-indigo-300 font-semibold">
                <MapPin className="w-3.5 h-3.5 inline" /> Булеленг ↔ Денпасар
              </span>
              ), семејни имиња, warung, скутер, романтика, сленг и безбеден 18+ / Kasar режим.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectModule(nextTarget.moduleId, nextTarget.lessonId)}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-orange-500/25 transition cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                {completedCount === 0
                  ? 'Започни со Модул 1'
                  : `Продолжи: ${nextTarget.title}`}
              </button>
              <button
                type="button"
                onClick={onOpenExam}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-bold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                {progress.finalExam?.passed ? 'Погледни сертификат' : 'Завршен испит и сертификат'}
              </button>
            </div>
          </div>

          {/* Live Progress Widget */}
          <div className="lg:col-span-4 bg-slate-950/75 backdrop-blur-md border border-slate-700/80 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Твој напредок
              </span>
              <span className="text-lg font-extrabold text-orange-400">{overallPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-400 via-amber-400 to-sky-400 rounded-full transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-white">
                  {completedCount}/{totalLessons}
                </div>
                <div className="text-[11px] text-slate-400">Лекции</div>
              </div>
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-amber-400">
                  {badgesEarned}/{modules.length}
                </div>
                <div className="text-[11px] text-slate-400">Значки</div>
              </div>
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-sky-400">
                  {masteredCount}
                </div>
                <div className="text-[11px] text-slate-400">Совладани зборови</div>
              </div>
              <div className="bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
                <div className="text-lg font-extrabold text-emerald-400">
                  {progress.finalExam ? `${progress.finalExam.percent}%` : '—'}
                </div>
                <div className="text-[11px] text-slate-400">Завршен испит</div>
              </div>
            </div>

            <div className="pt-1">
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Име и презиме (за Сертификат)
              </label>
              <input
                type="text"
                value={progress.studentName}
                onChange={(e) => onSetStudentName(e.target.value)}
                placeholder="пр. Марко Петровски"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Feature Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={onOpenVocabulary}
          className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-600 shadow-sm transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Languages className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <div className="font-bold text-slate-900 dark:text-white text-sm">
            Речник ({vocabCount > 0 ? `${vocabCount}` : '750+'} зборови и фрази)
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Паралелно ID + Basa Bali (Денпасар, Булеленг и Alus), бои по ниво на учтивост и 3D флешкартички.
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenRandomTest}
          className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-600 shadow-sm transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center">
              <Shuffle className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <div className="font-bold text-slate-900 dark:text-white text-sm">
            Случајни тестови
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Вежбај слаби зборови, Sor Singgih учтивост, Булеленг дијалект и составување реченици.
          </p>
        </button>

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
          <div className="font-bold text-slate-900 dark:text-white text-sm">
            Потсетници и Водич
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            8 карти за печатење, водич за изговор (Денпасар vs Булеленг) и банка на локални шеги.
          </p>
        </button>
      </div>

      {/* 12-Module Curriculum Grid */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Курикулум од 12 модули
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              36 интерактивни лекции, 12 симулатори за вежбање и квиз со значка во секој модул.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const modCompleted = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const modPct = mod.lessons.length > 0 ? Math.round((modCompleted / mod.lessons.length) * 100) : 0;
            const quizRec = progress.moduleQuizzes[mod.id];

            return (
              <div
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col"
              >
                <div className="relative h-36 bg-slate-800 overflow-hidden">
                  <img
                    src={mod.heroImage}
                    alt={mod.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                  />
                  <div
                    className="absolute inset-0 opacity-45"
                    style={{
                      background: `linear-gradient(135deg, ${mod.theme.hex}dd 0%, #0f172a 100%)`,
                    }}
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-extrabold text-white shadow"
                      style={{ backgroundColor: mod.theme.hex }}
                    >
                      Модул {mod.number}
                    </span>
                    {quizRec?.passed && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold shadow">
                        <Award className="w-3 h-3" /> {quizRec.bestPercent}%
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="font-extrabold text-base leading-snug line-clamp-1 drop-shadow">
                      {mod.shortTitle}
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug line-clamp-2">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {mod.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5" /> {mod.estimatedTime}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                        {modCompleted === mod.lessons.length ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        ) : null}
                        {modCompleted}/{mod.lessons.length} лекции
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
    </div>
  );
};
