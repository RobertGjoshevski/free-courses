import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Bookmark,
  Award,
  ArrowLeft,
  ArrowRight,
  Clock,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  BookOpen,
  FileEdit,
  MapPin,
  ShieldAlert,
  Lock,
  Unlock,
  Volume2,
  Flame,
} from 'lucide-react';
import { CalloutData, CourseDisplayPrefs, CourseModule, LessonSection } from '../types/course';
import { REGISTER_META } from '../data/vocabCategories';
import { useIndonesianVoice } from '../utils/speech';
import { VocabText } from './VocabPopup';
import { LabRenderer } from './labs/LabRenderer';

interface LessonViewProps {
  module: CourseModule;
  activeLessonId: string;
  completedLessons: string[];
  bookmarkedLessons: string[];
  lessonNotes: Record<string, string>;
  quizPassed: boolean;
  quizBestPercent?: number;
  prefs: CourseDisplayPrefs;
  onUpdatePrefs: (patch: Partial<CourseDisplayPrefs>) => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onMarkCompleteAndNext: (lessonId: string, nextLessonId?: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onStartQuiz: () => void;
  onBackDashboard: () => void;
}

const CALLOUT_STYLES: Record<
  CalloutData['variant'],
  { wrapper: string; labelClass: string; badge: string; icon: React.ReactNode }
> = {
  tip: {
    wrapper: 'bg-sky-50 dark:bg-sky-950/35 border-sky-300 dark:border-sky-800/80',
    labelClass: 'text-sky-700 dark:text-sky-300',
    badge: 'Совет',
    icon: <Lightbulb className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />,
  },
  warning: {
    wrapper: 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800/80',
    labelClass: 'text-amber-800 dark:text-amber-300',
    badge: 'Внимание',
    icon: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
  },
  example: {
    wrapper: 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800/80',
    labelClass: 'text-emerald-800 dark:text-emerald-300',
    badge: 'Пример',
    icon: <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
  },
  script: {
    wrapper: 'bg-indigo-50 dark:bg-indigo-950/35 border-indigo-300 dark:border-indigo-800/80',
    labelClass: 'text-indigo-800 dark:text-indigo-300',
    badge: 'Изговор',
    icon: <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />,
  },
  bali: {
    wrapper: 'bg-orange-50 dark:bg-orange-950/30 border-orange-300 dark:border-orange-800/80',
    labelClass: 'text-orange-800 dark:text-orange-300',
    badge: 'Бали култура',
    icon: <Sparkles className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />,
  },
  buleleng: {
    wrapper: 'bg-violet-50 dark:bg-violet-950/35 border-violet-300 dark:border-violet-800/80',
    labelClass: 'text-violet-800 dark:text-violet-300',
    badge: '📍 Булеленг (Северен Бали)',
    icon: <MapPin className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />,
  },
  safety: {
    wrapper: 'bg-cyan-50 dark:bg-cyan-950/35 border-cyan-300 dark:border-cyan-800/80',
    labelClass: 'text-cyan-800 dark:text-cyan-300',
    badge: 'Безбедност / Итно',
    icon: <ShieldAlert className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />,
  },
  kasar: {
    wrapper: 'bg-red-50 dark:bg-red-950/35 border-red-300 dark:border-red-800/80',
    labelClass: 'text-red-800 dark:text-red-300',
    badge: '18+ / Kasar',
    icon: <Flame className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />,
  },
};

const AdultGateCard: React.FC<{
  title: string;
  teaser?: string;
  onUnlock: () => void;
}> = ({ title, teaser, onUnlock }) => (
  <div className="rounded-2xl border-2 border-dashed border-red-300 dark:border-red-800/80 bg-red-50/70 dark:bg-red-950/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-300 flex items-center justify-center shrink-0">
        <Lock className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <div className="text-xs font-extrabold uppercase tracking-wider text-red-700 dark:text-red-300">
          Скриена секција · 18+ / Kasar
        </div>
        <div className="text-sm font-extrabold text-slate-900 dark:text-white">{title}</div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
          {teaser ||
            'Овој дел содржи груби зборови, пцовки или безобразни локални шеги (само за друштво — НЕ пред родители).'}
        </p>
      </div>
    </div>
    <button
      type="button"
      onClick={onUnlock}
      className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer shrink-0"
    >
      <Unlock className="w-3.5 h-3.5" /> Отклучи 18+ / Kasar
    </button>
  </div>
);

export const LessonView: React.FC<LessonViewProps> = ({
  module,
  activeLessonId,
  completedLessons,
  bookmarkedLessons,
  lessonNotes,
  quizPassed,
  quizBestPercent,
  prefs,
  onUpdatePrefs,
  onSelectLesson,
  onToggleComplete,
  onMarkCompleteAndNext,
  onToggleBookmark,
  onSaveNote,
  onStartQuiz,
  onBackDashboard,
}) => {
  const { available: hasIdVoice, speak } = useIndonesianVoice();

  const lessonIdx = Math.max(
    0,
    module.lessons.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = module.lessons[lessonIdx] || module.lessons[0];
  const nextLesson = module.lessons[lessonIdx + 1];
  const prevLesson = module.lessons[lessonIdx - 1];
  const isCompleted = completedLessons.includes(lesson.id);
  const isBookmarked = bookmarkedLessons.includes(lesson.id);

  const [noteDraft, setNoteDraft] = useState(lessonNotes[lesson.id] || '');
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {
    setNoteDraft(lessonNotes[lesson.id] || '');
    setNoteSaved(false);
  }, [lesson.id, lessonNotes]);

  const handleSaveNote = () => {
    onSaveNote(lesson.id, noteDraft);
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 1800);
  };

  const renderCallout = (callout: CalloutData) => {
    if (callout.adultOnly && !prefs.showAdult) {
      return (
        <AdultGateCard
          title={callout.title}
          onUnlock={() => onUpdatePrefs({ showAdult: true })}
        />
      );
    }

    const style = CALLOUT_STYLES[callout.variant] || CALLOUT_STYLES.tip;
    return (
      <div className={`p-4 sm:p-5 rounded-2xl border ${style.wrapper} flex items-start gap-3`}>
        {style.icon}
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] font-extrabold uppercase tracking-wider ${style.labelClass}`}>
              {style.badge}
            </span>
          </div>
          <div className="text-sm font-extrabold text-slate-900 dark:text-white">
            <VocabText text={callout.title} />
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            <VocabText text={callout.body} />
          </p>
          {callout.bullets && callout.bullets.length > 0 && (
            <ul className="list-disc list-inside space-y-1 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              {callout.bullets.map((b, i) => (
                <li key={i}>
                  <VocabText text={b} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  };

  const renderSection = (section: LessonSection, idx: number) => {
    if (section.adultOnly && !prefs.showAdult) {
      return (
        <section key={idx} className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: '#EF4444' }}
            />
            {section.heading}
          </h2>
          <AdultGateCard
            title={section.heading}
            teaser={section.adultTeaserMk}
            onUnlock={() => onUpdatePrefs({ showAdult: true })}
          />
        </section>
      );
    }

    const showId = prefs.displayMode === 'both' || prefs.displayMode === 'id';
    const showBali = prefs.displayMode === 'both' || prefs.displayMode === 'bali';

    return (
      <section key={idx} className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: section.adultOnly ? '#EF4444' : module.theme.hex }}
            />
            {section.heading}
          </h2>
          {section.adultOnly && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 text-red-700 dark:bg-red-900/60 dark:text-red-300 border border-red-300 dark:border-red-700">
              18+ / Kasar
            </span>
          )}
        </div>

        {section.paragraphs?.map((p, i) => (
          <p key={i} className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            <VocabText text={p} />
          </p>
        ))}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="space-y-2.5">
            {section.bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 text-xs sm:text-sm"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                  style={{ backgroundColor: module.theme.hex }}
                />
                <div>
                  <strong className="text-slate-900 dark:text-white">
                    <VocabText text={b.label} />
                  </strong>{' '}
                  <span className="text-slate-600 dark:text-slate-300">
                    <VocabText text={b.detail} />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {section.callout && renderCallout(section.callout)}

        {/* Side-by-side Dialogue */}
        {section.dialogue && section.dialogue.length > 0 && (
          <div className="space-y-3 rounded-3xl bg-slate-50/90 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Дијалог ({prefs.displayMode === 'both' ? 'ID + Basa Bali' : prefs.displayMode === 'id' ? 'Bahasa Indonesia' : 'Basa Bali'})
              </span>
              {!hasIdVoice && showId && (
                <span className="text-[10px] text-slate-400">
                  TTS (id-ID) не е достапен на овој уред
                </span>
              )}
            </div>
            <div className="space-y-3">
              {section.dialogue.map((turn, i) => {
                const reg = REGISTER_META[turn.register];
                return (
                  <div
                    key={i}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 sm:p-4 space-y-2.5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {turn.speaker}
                        </span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${reg.badgeClass}`}>
                          {reg.shortLabel}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        🇲🇰 {turn.mk}
                      </span>
                    </div>

                    <div
                      className={`grid gap-2.5 ${
                        showId && showBali ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {showId && (
                        <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[10px] font-extrabold uppercase text-amber-700 dark:text-amber-400 mb-0.5">
                              🇮🇩 Bahasa Indonesia
                            </div>
                            <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                              <VocabText text={turn.idText} />
                            </div>
                          </div>
                          {hasIdVoice && (
                            <button
                              type="button"
                              onClick={() => speak(turn.idText)}
                              className="p-1.5 rounded-lg bg-amber-200/70 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 hover:opacity-90 cursor-pointer shrink-0"
                              title="Слушни изговор (id-ID)"
                              aria-label="Слушни индонезиски изговор"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}

                      {showBali && (
                        <div className="p-3 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 space-y-1">
                          <div className="text-[10px] font-extrabold uppercase text-sky-700 dark:text-sky-400">
                            🌺 Basa Bali (Денпасар)
                          </div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                            <VocabText text={turn.baliDenpasar} />
                          </div>
                          {turn.baliBuleleng && prefs.showDialectNotes && (
                            <div className="pt-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-start gap-1">
                              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                              <span>Булеленг: {turn.baliBuleleng}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {turn.noteMk && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                        {turn.noteMk}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {section.codeBlock && (
          <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 text-slate-100">
            {section.codeBlock.title && (
              <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-bold text-slate-300">
                {section.codeBlock.title}
              </div>
            )}
            <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
              <code>{section.codeBlock.code}</code>
            </pre>
            {section.codeBlock.caption && (
              <div className="px-4 py-2 bg-slate-900/70 border-t border-slate-800 text-[11px] text-slate-400">
                {section.codeBlock.caption}
              </div>
            )}
          </div>
        )}

        {section.table && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <tr>
                  {section.table.headers.map((h, i) => (
                    <th key={i} className="px-3.5 py-2.5 font-extrabold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                {section.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3.5 py-2.5 text-slate-700 dark:text-slate-200">
                        <VocabText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section.cards && section.cards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.cards.map((card, cIdx) => (
              <div
                key={cIdx}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  {card.badge && (
                    <span
                      className="text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white shrink-0"
                      style={{ backgroundColor: module.theme.hex }}
                    >
                      {card.badge}
                    </span>
                  )}
                </div>
                {card.metric && (
                  <div className="text-lg font-extrabold" style={{ color: module.theme.hex }}>
                    {card.metric}
                  </div>
                )}
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {card.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="text-slate-400">•</span>
                      <span>
                        <VocabText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {section.steps && section.steps.length > 0 && (
          <div className="space-y-3">
            {section.steps.map((st) => (
              <div
                key={st.step}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-start gap-3.5"
              >
                <span
                  className="w-8 h-8 rounded-xl text-sm font-extrabold text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: module.theme.hex }}
                >
                  {st.step}
                </span>
                <div className="space-y-1 min-w-0">
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {st.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <VocabText text={st.detail} />
                  </p>
                  {st.proTip && (
                    <div className="text-xs font-semibold text-amber-700 dark:text-amber-300 pt-1">
                      💡 {st.proTip}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {section.labId && (
          <div className="pt-2">
            <LabRenderer labId={section.labId} />
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top breadcrumb & quiz shortcut */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackDashboard}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Почетна
        </button>

        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-white shadow-sm hover:brightness-110 transition cursor-pointer"
          style={{ backgroundColor: quizPassed ? '#10B981' : module.theme.hex }}
        >
          <Award className="w-4 h-4" />
          {quizPassed ? `Квиз положен (${quizBestPercent}%)` : `Квиз · Модул ${module.number}`}
        </button>
      </div>

      {/* Module Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-lg border border-slate-800">
        <img
          src={module.heroImage}
          alt={module.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(120deg, ${module.theme.hex}ee 0%, #0f172aee 65%, #020617ee 100%)`,
          }}
        />
        <div className="relative z-10 p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur">
              Модул {module.number}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/30">
              <Clock className="w-3.5 h-3.5" /> {module.estimatedTime}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">{module.title}</h1>
          <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
            {module.subtitle}
          </p>
        </div>
      </div>

      {/* Lesson Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {module.lessons.map((l, idx) => {
          const active = l.id === lesson.id;
          const done = completedLessons.includes(l.id);
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => onSelectLesson(l.id)}
              className={`shrink-0 px-4 py-2.5 rounded-2xl border text-left transition cursor-pointer flex items-center gap-2 ${
                active
                  ? 'text-white shadow-md border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              style={active ? { backgroundColor: module.theme.hex } : undefined}
            >
              <span className="text-xs font-extrabold">
                {idx + 1}. {l.title}
              </span>
              {l.adultBadge && (
                <span className="px-1.5 py-0.5 rounded bg-red-500 text-white text-[9px] font-extrabold">
                  18+
                </span>
              )}
              {done && (
                <CheckCircle2 className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-emerald-500'}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Lesson Card */}
      <article className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-sm space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              <span>Лекција {lessonIdx + 1} од {module.lessons.length}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {lesson.duration}
              </span>
              {lesson.adultBadge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 text-red-700 dark:bg-red-900/60 dark:text-red-300 border border-red-300 dark:border-red-700">
                  Содржи 18+ / Kasar секција
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {lesson.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <VocabText text={lesson.summary} />
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(lesson.id)}
              className={`p-2.5 rounded-xl border transition cursor-pointer ${
                isBookmarked
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
              }`}
              aria-label={isBookmarked ? 'Тргни обележувач' : 'Обележи лекција'}
              title={isBookmarked ? 'Тргни обележувач' : 'Обележи лекција'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer ${
                isCompleted
                  ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Завршено' : 'Означи завршено'}
            </button>
          </div>
        </div>

        {/* Key Takeaways */}
        {lesson.keyTakeaways.length > 0 && (
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Клучни поенти
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              {lesson.keyTakeaways.map((kt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <VocabText text={kt} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Sections */}
        <div className="space-y-8">
          {lesson.sections.map((section, idx) => renderSection(section, idx))}
        </div>

        {/* Personal Notes */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <FileEdit className="w-3.5 h-3.5" /> Лични белешки за оваа лекција
            </label>
            {noteSaved && (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                ✓ Зачувано
              </span>
            )}
          </div>
          <textarea
            rows={3}
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            placeholder="Запиши некоја смешна фраза од Булеленг, нов збор од девојката или потсетник..."
            className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:border-sky-400"
          />
          <button
            type="button"
            onClick={handleSaveNote}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-extrabold hover:opacity-90 transition cursor-pointer"
          >
            Зачувај белешка
          </button>
        </div>

        {/* Bottom Prev / Next / Quiz Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Претходна
            </button>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onMarkCompleteAndNext(lesson.id, nextLesson.id)}
              className="px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-md hover:brightness-110 transition cursor-pointer"
              style={{ backgroundColor: module.theme.hex }}
            >
              Заврши и следна лекција <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onToggleComplete(lesson.id);
                onStartQuiz();
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-md hover:brightness-110 transition cursor-pointer"
            >
              <Award className="w-4 h-4" /> Заврши и започни квиз
            </button>
          )}
        </div>
      </article>
    </div>
  );
};
