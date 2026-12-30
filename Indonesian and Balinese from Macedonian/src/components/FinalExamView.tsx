import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  XCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Flag,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { CourseModule, FinalExamResult, QuizQuestion } from '../types/course';
import { VocabText } from './VocabPopup';

interface FinalExamViewProps {
  modules: CourseModule[];
  examQuestions: QuizQuestion[];
  studentName: string;
  existingResult: FinalExamResult | null;
  onSetStudentName: (name: string) => void;
  onRecordExam: (result: FinalExamResult) => void;
  onSelectModule: (moduleId: string) => void;
}

const TARGET_EXAM_SIZE = 50;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBalancedExamIds(
  pool: QuizQuestion[],
  modules: CourseModule[],
  targetSize = TARGET_EXAM_SIZE
): string[] {
  if (pool.length <= targetSize) {
    return shuffle(pool).map((q) => q.id);
  }

  const buckets = new Map<string, QuizQuestion[]>();
  for (const mod of modules) {
    buckets.set(mod.id, []);
  }
  for (const q of pool) {
    const arr = buckets.get(q.moduleId) || [];
    arr.push(q);
    buckets.set(q.moduleId, arr);
  }

  buckets.forEach((arr, key) => buckets.set(key, shuffle(arr)));

  const orderedModuleIds = shuffle(Array.from(buckets.keys()));
  const chosen: QuizQuestion[] = [];
  let cursor = 0;

  while (chosen.length < targetSize) {
    let addedInPass = false;
    for (const modId of orderedModuleIds) {
      if (chosen.length >= targetSize) break;
      const list = buckets.get(modId) || [];
      if (cursor < list.length) {
        chosen.push(list[cursor]);
        addedInPass = true;
      }
    }
    if (!addedInPass) break;
    cursor += 1;
  }

  return shuffle(chosen).map((q) => q.id);
}

export const FinalExamView: React.FC<FinalExamViewProps> = ({
  modules,
  examQuestions,
  studentName,
  existingResult,
  onSetStudentName,
  onRecordExam,
  onSelectModule,
}) => {
  const [phase, setPhase] = useState<'intro' | 'taking' | 'results'>(
    existingResult ? 'results' : 'intro'
  );
  const [questionOrder, setQuestionOrder] = useState<string[]>(() =>
    buildBalancedExamIds(examQuestions, modules)
  );
  const questions = useMemo(() => {
    const byId = new Map(examQuestions.map((q) => [q.id, q]));
    return questionOrder.map((id) => byId.get(id)).filter((q): q is QuizQuestion => Boolean(q));
  }, [questionOrder, examQuestions]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [activeResult, setActiveResult] = useState<FinalExamResult | null>(existingResult);
  const [showReview, setShowReview] = useState(false);

  const plannedTotal = Math.min(TARGET_EXAM_SIZE, examQuestions.length);

  const startNewExam = () => {
    setQuestionOrder(buildBalancedExamIds(examQuestions, modules));
    setAnswers({});
    setFlagged([]);
    setCurrentIdx(0);
    setShowReview(false);
    setPhase('taking');
  };

  const handleSubmitExam = () => {
    let correct = 0;
    const breakdown: Record<string, { correct: number; total: number }> = {};

    for (const mod of modules) {
      breakdown[mod.id] = { correct: 0, total: 0 };
    }

    for (const q of questions) {
      if (!breakdown[q.moduleId]) breakdown[q.moduleId] = { correct: 0, total: 0 };
      breakdown[q.moduleId].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        breakdown[q.moduleId].correct += 1;
      }
    }

    const total = questions.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = percent >= 80;
    const certId = `RGSOFT-IDBL-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase()}`;

    const result: FinalExamResult = {
      score: correct,
      total,
      percent,
      passed,
      date: new Date().toLocaleDateString('mk-MK', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      certificateId: certId,
      moduleBreakdown: breakdown,
    };

    setActiveResult(result);
    onRecordExam(result);
    setPhase('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredCount = Object.keys(answers).length;

  const chartData = useMemo(() => {
    if (!activeResult) return [];
    return modules.map((m) => {
      const stats = activeResult.moduleBreakdown[m.id] || { correct: 0, total: 0 };
      const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      return {
        name: `M${m.number}`,
        fullName: m.shortTitle,
        percent: pct,
        color: m.theme.hex,
        moduleId: m.id,
        hasQuestions: stats.total > 0,
      };
    });
  }, [activeResult, modules]);

  if (phase === 'intro') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-7 sm:p-10 border border-amber-500/30 shadow-xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
            <GraduationCap className="w-4 h-4" /> Завршен испит за сертификат
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Испит за Bahasa Indonesia &amp; Basa Bali
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Испитот ги опфаќа сите 12 модули рамномерно: изговор (Денпасар ↔ Булеленг), Sor Singgih учтивост, балиски имиња, броеви и рупии, пазарење, warung храна, реченици, компас <span className="font-semibold text-white">kaja–kelod</span>, скутер, романтика, здравје и култура.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-amber-400 font-extrabold text-xl">{plannedTotal} прашања</div>
              <div className="text-slate-400 mt-1">Рамномерно од М1 до М12</div>
            </div>
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-emerald-400 font-extrabold text-xl">≥ 80% положен</div>
              <div className="text-slate-400 mt-1">
                Најмалку {Math.ceil(plannedTotal * 0.8)} точни одговори
              </div>
            </div>
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-sky-400 font-extrabold text-xl">Сертификат</div>
              <div className="text-slate-400 mt-1">Официјален RGsoft PDF / печатење</div>
            </div>
          </div>

          <div className="bg-slate-950/50 border border-slate-700 rounded-2xl p-4 space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Име и презиме што ќе стои на сертификатот
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => onSetStudentName(e.target.value)}
              placeholder="пр. Марко Петровски"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="button"
            onClick={startNewExam}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
          >
            Започни го испитот <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'taking') {
    const q = questions[currentIdx];
    if (!q) return null;
    const mod = modules.find((m) => m.id === q.moduleId);
    const isFlagged = flagged.includes(q.id);

    const toggleFlag = () => {
      setFlagged((prev) =>
        prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]
      );
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold text-white"
                style={{ backgroundColor: mod?.theme.hex || '#334155' }}
              >
                Прашање {currentIdx + 1} / {questions.length}
              </span>
              {mod && (
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  M{mod.number} · {mod.shortTitle}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={toggleFlag}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Flag className="w-3.5 h-3.5" /> {isFlagged ? 'Означено' : 'Означи за проверка'}
            </button>
          </div>

          <div
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5"
            style={{ borderTopWidth: '4px', borderTopColor: mod?.theme.hex || '#EAB308' }}
          >
            {q.scenario && (
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                <VocabText text={q.scenario} />
              </div>
            )}
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              <VocabText text={q.question} />
            </h2>

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const chosen = answers[q.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-medium flex items-start gap-3 transition cursor-pointer ${
                      chosen
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-slate-900 dark:text-white shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 hover:border-slate-400'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        chosen
                          ? 'bg-sky-600 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Претходно
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-600 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  Следно прашање <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
                >
                  Предај го испитот
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Map */}
        <aside className="lg:col-span-4">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-500">Одговорени</span>
              <span className="text-sky-600 dark:text-sky-400">
                {answeredCount} / {questions.length}
              </span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
              {questions.map((item, idx) => {
                const isDone = answers[item.id] !== undefined;
                const isCurrent = idx === currentIdx;
                const isFlg = flagged.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg text-xs font-extrabold transition cursor-pointer relative ${
                      isCurrent
                        ? 'ring-2 ring-sky-500 bg-sky-600 text-white'
                        : isDone
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {idx + 1}
                    {isFlg && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 absolute -top-0.5 -right-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleSubmitExam}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-extrabold shadow cursor-pointer"
            >
              Заврши и види резултат
            </button>
          </div>
        </aside>
      </div>
    );
  }

  // RESULTS + OFFICIAL CERTIFICATE
  if (!activeResult) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Score Summary */}
      <div className="no-print rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                activeResult.passed
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                  : 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
              }`}
            >
              <Award className="w-9 h-9" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Резултат од завршен испит
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {activeResult.passed
                  ? `Честитки! Положено со ${activeResult.percent}%`
                  : `Резултат: ${activeResult.percent}% (потребни ≥ 80%)`}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {activeResult.score} / {activeResult.total} точни одговори · {activeResult.date}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeResult.passed && (
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Печати / PDF сертификат
              </button>
            )}
            <button
              type="button"
              onClick={startNewExam}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Повтори испит
            </button>
          </div>
        </div>

        {/* Name editor */}
        <div className="max-w-md space-y-1.5">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Име на сертификатот
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => onSetStudentName(e.target.value)}
            placeholder="Внеси име и презиме..."
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Breakdown Chart */}
        <div className="space-y-2">
          <h2 className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
            Успешност по модул (M1–M12)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: number) => [`${value}%`, 'Точно']}
                  labelFormatter={(label) => {
                    const found = chartData.find((d) => d.name === label);
                    return found ? `${found.name}: ${found.fullName}` : label;
                  }}
                />
                <Bar
                  dataKey="percent"
                  radius={[8, 8, 0, 0]}
                  cursor="pointer"
                  onClick={(data) => {
                    if (data && data.moduleId) onSelectModule(String(data.moduleId));
                  }}
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setShowReview((r) => !r)}
            className="text-xs font-extrabold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
          >
            {showReview ? 'Сокриј преглед на одговори' : 'Покажи преглед на одговори'}
          </button>
        )}

        {showReview && (
          <div className="space-y-2.5 pt-2">
            {questions.map((q, idx) => {
              const userIdx = answers[q.id];
              const ok = userIdx === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`p-3.5 rounded-2xl border text-xs ${
                    ok
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                      : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/60'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {idx + 1}. {q.question}
                      </div>
                      {!ok && userIdx !== undefined && (
                        <div className="text-rose-700 dark:text-rose-300">
                          Твој одговор: {q.options[userIdx]}
                        </div>
                      )}
                      <div className="text-emerald-700 dark:text-emerald-300 font-semibold">
                        Точен одговор: {q.options[q.correctIndex]}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Official Printable RGsoft Certificate */}
      {activeResult.passed && (
        <div className="print-only-container rounded-3xl bg-white text-slate-900 border-8 border-double border-amber-500 p-8 sm:p-12 shadow-2xl max-w-4xl mx-auto text-center space-y-6 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" /> RGsoft.org · Официјален документ
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Сертификат за завршен курс — RGsoft
            </h2>
            <p className="text-xs sm:text-sm uppercase tracking-widest font-bold text-orange-600">
              Индонезиски и Балиски јазик (Bahasa Indonesia &amp; Basa Bali) од македонски
            </p>
          </div>

          <p className="text-sm text-slate-600">Со ова се потврдува дека</p>

          <div className="text-3xl sm:text-5xl font-extrabold text-slate-900 border-b-2 border-amber-400 pb-3 inline-block px-6">
            {studentName.trim() || 'Успешен ученик'}
          </div>

          <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed">
            успешно го заврши интерактивниот курс од <strong>12 модули</strong> (Bahasa Indonesia и Basa Bali — Булеленг &amp; Денпасар) и го положи завршниот испит со резултат{' '}
            <strong className="text-emerald-700">{activeResult.percent}%</strong> ({activeResult.score}/{activeResult.total}).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 text-xs text-slate-600">
            <div>
              <div className="font-bold text-slate-900">Датум на издавање</div>
              <div className="mt-1">{activeResult.date}</div>
            </div>
            <div>
              <div className="font-bold text-slate-900">Издадено од</div>
              <div className="mt-1 font-semibold text-orange-600">rgsoft.org</div>
            </div>
            <div>
              <div className="font-bold text-slate-900">Сертификат ID</div>
              <div className="mt-1 font-mono font-bold text-slate-800">
                {activeResult.certificateId}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
