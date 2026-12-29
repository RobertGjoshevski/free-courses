import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  ArrowLeft,
  Lightbulb,
  AlertTriangle,
  MessageSquareQuote,
  Sparkles,
  Award,
  StickyNote,
  Clock,
  ShieldAlert,
  Copy,
  Check,
  Compass,
  Languages,
} from 'lucide-react';
import { CourseModule, CalloutData, CodeBlockData } from '../types/course';
import { LabRenderer } from './labs/LabRenderer';
import { VocabText } from './VocabPopup';

interface LessonViewProps {
  module: CourseModule;
  activeLessonId: string;
  completedLessons: string[];
  bookmarkedLessons: string[];
  lessonNotes: Record<string, string>;
  quizPassed: boolean;
  quizBestPercent?: number;
  showBalineseNotes?: boolean;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onMarkCompleteAndNext: (lessonId: string, nextLessonId?: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onStartQuiz: () => void;
  onBackDashboard: () => void;
}

const CalloutBox: React.FC<{ callout: CalloutData }> = ({ callout }) => {
  const styles: Record<
    CalloutData['variant'],
    { bg: string; icon: React.ReactNode; title: string; label?: string }
  > = {
    tip: {
      bg: 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800',
      icon: <Lightbulb className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />,
      title: 'text-sky-900 dark:text-sky-200',
    },
    warning: {
      bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800',
      icon: <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />,
      title: 'text-rose-900 dark:text-rose-200',
    },
    script: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-800',
      icon: <MessageSquareQuote className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />,
      title: 'text-indigo-900 dark:text-indigo-200',
    },
    example: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800',
      icon: <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
      title: 'text-emerald-900 dark:text-emerald-200',
    },
    bali: {
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800',
      icon: <Compass className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
      title: 'text-amber-900 dark:text-amber-200',
      label: 'Paralel Bali',
    },
    indoBridge: {
      bg: 'bg-violet-50 dark:bg-violet-950/40 border-violet-300 dark:border-violet-800',
      icon: <Languages className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />,
      title: 'text-violet-900 dark:text-violet-200',
      label: 'Jembatan Indonesia',
    },
    safety: {
      bg: 'bg-red-50 dark:bg-red-950/40 border-red-400 dark:border-red-800',
      icon: <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />,
      title: 'text-red-900 dark:text-red-200',
      label: 'Penting & Keamanan',
    },
  };

  const st = styles[callout.variant];

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 ${st.bg} space-y-2`}>
      <div className="flex items-start gap-2.5">
        {st.icon}
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <div className={`font-extrabold text-sm ${st.title}`}>{callout.title}</div>
            {st.label && (
              <span className="px-2 py-0.5 rounded-full bg-white/75 dark:bg-slate-900/60 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {st.label}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
            <VocabText text={callout.body} />
          </p>
          {callout.bullets && callout.bullets.length > 0 && (
            <ul className="space-y-1 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              {callout.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>
                    <VocabText text={b} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const CodeSnippetBox: React.FC<{ block: CodeBlockData }> = ({ block }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(block.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 text-slate-100 shadow-sm">
      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
            {block.language}
          </span>
          {block.title && (
            <span className="text-xs font-bold text-slate-300 truncate">{block.title}</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0 transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" /> Disalin
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Salin
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-slate-100">
        <code>{block.code}</code>
      </pre>
      {block.caption && (
        <div className="px-4 py-2 bg-slate-900/70 border-t border-slate-800 text-[11px] text-slate-400">
          {block.caption}
        </div>
      )}
    </div>
  );
};

export const LessonView: React.FC<LessonViewProps> = ({
  module,
  activeLessonId,
  completedLessons,
  bookmarkedLessons,
  lessonNotes,
  quizPassed,
  quizBestPercent,
  showBalineseNotes = true,
  onSelectLesson,
  onToggleComplete,
  onMarkCompleteAndNext,
  onToggleBookmark,
  onSaveNote,
  onStartQuiz,
  onBackDashboard,
}) => {
  const [showNotes, setShowNotes] = useState(false);

  const lessonIdx = Math.max(
    0,
    module.lessons.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = module.lessons[lessonIdx] || module.lessons[0];
  const isCompleted = completedLessons.includes(lesson.id);
  const isBookmarked = bookmarkedLessons.includes(lesson.id);
  const nextLesson = module.lessons[lessonIdx + 1];
  const prevLesson = module.lessons[lessonIdx - 1];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Module Hero Banner */}
      <div
        className="relative rounded-3xl overflow-hidden text-white shadow-lg border"
        style={{ borderColor: `${module.theme.hex}66` }}
      >
        <img
          src={module.heroImage}
          alt={module.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(125deg, ${module.theme.hexDark}F0 0%, #0F172AE8 65%, #0F172AB8 100%)`,
          }}
        />
        <div className="relative z-10 p-5 sm:p-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBackDashboard}
              className="text-xs font-bold text-white/80 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Semua Modul
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-sm"
                style={{ backgroundColor: module.theme.hex }}
              >
                Modul {module.number} · {module.shortTitle} · {module.estimatedTime}
              </span>
              {quizPassed && (
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500 text-white flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Lulus ({quizBestPercent}%)
                </span>
              )}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{module.title}</h1>
          <p className="text-sm text-white/85 max-w-3xl">{module.subtitle}</p>

          {/* Horizontal Lesson Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {module.lessons.map((l, idx) => {
              const active = l.id === lesson.id;
              const done = completedLessons.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onSelectLesson(l.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow'
                      : 'bg-white/15 hover:bg-white/25 text-white border border-white/15'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  )}
                  <span>
                    Pelajaran {module.number}.{idx + 1}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onStartQuiz}
              className="px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 flex items-center gap-1.5 shadow transition cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              Kuis Modul {module.number} ({module.quiz.length} soal)
            </button>
          </div>
        </div>
      </div>

      {/* Active Lesson Card */}
      <div
        className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-clip"
        style={{ borderTopWidth: '4px', borderTopColor: module.theme.hex }}
      >
        {/* Lesson Header */}
        <div className="p-5 sm:p-7 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: module.theme.hex }}>
              <Clock className="w-3.5 h-3.5" /> {lesson.duration} bacaan &amp; praktik
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">{lesson.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <VocabText text={lesson.summary} />
            </p>
            <p className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
              Tips: ketuk kata Sirilik yang{' '}
              <span className="underline decoration-dotted decoration-2 underline-offset-2 font-bold">
                bergaris putus-putus
              </span>{' '}
              untuk melihat arti, fonetik &amp; catatan gender secara instan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(lesson.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                isBookmarked
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              {isBookmarked ? 'Tersimpan' : 'Tandai'}
            </button>

            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                showNotes || lessonNotes[lesson.id]
                  ? 'border-sky-400 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <StickyNote className="w-4 h-4" />
              Catatan Saya
            </button>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Selesai' : 'Tandai Selesai'}
            </button>
          </div>
        </div>

        {/* Collapsible Personal Notes */}
        {showNotes && (
          <div className="px-5 sm:px-7 py-4 bg-sky-50/70 dark:bg-sky-950/25 border-b border-sky-200 dark:border-sky-900">
            <label className="block text-xs font-bold text-sky-800 dark:text-sky-300 mb-1.5">
              Catatan pribadi untuk &ldquo;{lesson.title}&rdquo; (tersimpan otomatis)
            </label>
            <textarea
              rows={3}
              value={lessonNotes[lesson.id] || ''}
              onChange={(e) => onSaveNote(lesson.id, e.target.value)}
              placeholder="Tulis kosakata tambahan, pertanyaan, atau pengingat pengucapan di sini..."
              className="w-full rounded-xl border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 p-3 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-sky-500"
            />
          </div>
        )}

        {/* Key Takeaways Strip */}
        <div
          className="px-5 sm:px-7 py-4 border-b border-slate-100 dark:border-slate-800"
          style={{ backgroundColor: `${module.theme.hex}0D` }}
        >
          <div className="text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: module.theme.hex }}>
            Poin Penting
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {lesson.keyTakeaways.map((kt, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-900/70 p-3 rounded-xl border border-slate-200/70 dark:border-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: module.theme.hex }} />
                <span className="leading-relaxed">
                  <VocabText text={kt} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rich Lesson Content Sections */}
        <div className="p-5 sm:p-7 space-y-8">
          {lesson.sections.map((sec, sIdx) => (
            <section key={sIdx} className="space-y-4">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                <span
                  className="w-1.5 h-6 rounded-full shrink-0"
                  style={{ backgroundColor: module.theme.hex }}
                />
                {sec.heading}
              </h3>

              {sec.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  <VocabText text={p} />
                </p>
              ))}

              {sec.bullets && (
                <div className="space-y-2.5">
                  {sec.bullets.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3"
                    >
                      <span
                        className="w-2 h-2 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: module.theme.hex }}
                      />
                      <div className="text-xs sm:text-sm leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">
                          <VocabText text={b.label} />:{' '}
                        </strong>
                        <span className="text-slate-700 dark:text-slate-300">
                          <VocabText text={b.detail} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {sec.cards && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {sec.cards.map((card, cIdx) => (
                    <div
                      key={cIdx}
                      className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
                      style={{ borderTopWidth: '3px', borderTopColor: module.theme.hex }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                          <VocabText text={card.title} />
                        </h4>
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
                        <div className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                          {card.metric}
                        </div>
                      )}
                      <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                        {card.points.map((pt, ptIdx) => (
                          <li key={ptIdx} className="leading-relaxed">
                            • <VocabText text={pt} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead>
                      <tr style={{ backgroundColor: `${module.theme.hex}18` }}>
                        {sec.table.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className="py-3 px-4 font-extrabold text-slate-900 dark:text-white whitespace-nowrap"
                          >
                            <VocabText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`py-3 px-4 whitespace-pre-line align-top ${
                                cellIdx === 0
                                  ? 'font-bold text-slate-900 dark:text-white'
                                  : 'text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <VocabText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.codeBlock && <CodeSnippetBox block={sec.codeBlock} />}

              {sec.steps && (
                <div className="space-y-3">
                  {sec.steps.map((st) => (
                    <div
                      key={st.step}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
                    >
                      <div
                        className="w-8 h-8 rounded-xl text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm"
                        style={{ backgroundColor: module.theme.hex }}
                      >
                        {st.step}
                      </div>
                      <div className="space-y-1">
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                          <VocabText text={st.title} />
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          <VocabText text={st.detail} />
                        </p>
                        {st.proTip && (
                          <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 pt-1">
                            💡 Tips: <VocabText text={st.proTip} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {sec.labId && <LabRenderer labId={sec.labId} />}

              {sec.callout && (sec.callout.variant !== 'bali' || showBalineseNotes) && (
                <CalloutBox callout={sec.callout} />
              )}
            </section>
          ))}
        </div>

        {/* Lesson Footer Navigation */}
        <div className="p-5 sm:p-7 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Pelajaran Sebelumnya
            </button>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onMarkCompleteAndNext(lesson.id, nextLesson.id)}
              className="px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md transition hover:opacity-95 cursor-pointer"
              style={{ backgroundColor: module.theme.hex }}
            >
              Selesai &amp; Lanjut <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onMarkCompleteAndNext(lesson.id);
                onStartQuiz();
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md transition hover:brightness-105 cursor-pointer"
            >
              <Award className="w-4 h-4" /> Selesai &amp; Kerjakan Kuis Modul
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
