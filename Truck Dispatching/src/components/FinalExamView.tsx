import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  XCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
  Clock,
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
import { COURSE_MODULES, FINAL_EXAM_QUESTIONS } from '../data/courseData';
import { FinalExamResult, QuizQuestion } from '../types/course';

interface FinalExamViewProps {
  studentName: string;
  existingResult: FinalExamResult | null;
  onSetStudentName: (name: string) => void;
  onRecordExam: (result: FinalExamResult) => void;
  onSelectModule: (moduleId: string) => void;
}

function shuffleQuestions(arr: QuizQuestion[]): QuizQuestion[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const FinalExamView: React.FC<FinalExamViewProps> = ({
  studentName,
  existingResult,
  onSetStudentName,
  onRecordExam,
  onSelectModule,
}) => {
  const [phase, setPhase] = useState<'intro' | 'taking' | 'results'>(
    existingResult ? 'results' : 'intro'
  );
  const [questions, setQuestions] = useState<QuizQuestion[]>(FINAL_EXAM_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [activeResult, setActiveResult] = useState<FinalExamResult | null>(existingResult);
  const [showReview, setShowReview] = useState(false);

  const startNewExam = () => {
    setQuestions(shuffleQuestions(FINAL_EXAM_QUESTIONS));
    setAnswers({});
    setFlagged([]);
    setCurrentIdx(0);
    setShowReview(false);
    setPhase('taking');
  };

  const handleSubmitExam = () => {
    let correct = 0;
    const breakdown: Record<string, { correct: number; total: number }> = {};

    for (const mod of COURSE_MODULES) {
      breakdown[mod.id] = { correct: 0, total: 0 };
    }

    for (const q of questions) {
      breakdown[q.moduleId].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        breakdown[q.moduleId].correct += 1;
      }
    }

    const percent = Math.round((correct / questions.length) * 100);
    const passed = percent >= 80;
    const certId = `RGSOFT-TD-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    const result: FinalExamResult = {
      score: correct,
      total: questions.length,
      percent,
      passed,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      certificateId: certId,
      moduleBreakdown: breakdown,
    };

    setActiveResult(result);
    onRecordExam(result);
    setPhase('results');
  };

  const answeredCount = Object.keys(answers).length;

  const chartData = useMemo(() => {
    if (!activeResult) return [];
    return COURSE_MODULES.map((m) => {
      const stats = activeResult.moduleBreakdown[m.id] || { correct: 0, total: 1 };
      const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      return {
        name: `M${m.number}`,
        fullName: m.shortTitle,
        percent: pct,
        color: m.theme.hex,
        moduleId: m.id,
      };
    });
  }, [activeResult]);

  // INTRO SCREEN
  if (phase === 'intro') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-7 sm:p-10 border border-amber-500/30 shadow-xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
            <GraduationCap className="w-4 h-4" /> Final Certification Exam
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            US Truck Dispatching Mastery Assessment
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Prove you are ready to dispatch US freight legally and profitably. This comprehensive exam tests all 10 modules—including HOS & Split Sleeper rules, axle weights, DAT/TMS workflows, Rate Con traps, True-RPM math, negotiation, factoring/fraud defense, and business setup.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-amber-400 font-extrabold text-xl">{FINAL_EXAM_QUESTIONS.length} Questions</div>
              <div className="text-slate-400 mt-1">Randomized across all 10 modules</div>
            </div>
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-emerald-400 font-extrabold text-xl">80% to Pass</div>
              <div className="text-slate-400 mt-1">At least {Math.ceil(FINAL_EXAM_QUESTIONS.length * 0.8)} correct answers required</div>
            </div>
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-sky-400 font-extrabold text-xl">Certificate</div>
              <div className="text-slate-400 mt-1">Printable PDF certificate upon passing</div>
            </div>
          </div>

          <div className="bg-slate-950/50 border border-slate-700 rounded-2xl p-4 space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Full Name to Print on Your Certificate:
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => onSetStudentName(e.target.value)}
              placeholder="e.g. Alex Morgan"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="button"
            onClick={startNewExam}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
          >
            Start 45-Question Certification Exam <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // TAKING EXAM SCREEN
  if (phase === 'taking') {
    const q = questions[currentIdx];
    const mod = COURSE_MODULES.find((m) => m.id === q.moduleId);
    const isFlagged = flagged.includes(q.id);

    const toggleFlag = () => {
      setFlagged((prev) => (prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]));
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
        {/* Main Question Area */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold text-white"
                style={{ backgroundColor: mod?.theme.hex || '#334155' }}
              >
                Question {currentIdx + 1} / {questions.length}
              </span>
              {mod && (
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Topic: M{mod.number} · {mod.shortTitle}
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
              <Flag className="w-3.5 h-3.5" /> {isFlagged ? 'Flagged for Review' : 'Flag Question'}
            </button>
          </div>

          <div
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5"
            style={{ borderTopWidth: '4px', borderTopColor: mod?.theme.hex || '#EAB308' }}
          >
            {q.scenario && (
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300">
                {q.scenario}
              </div>
            )}
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {q.question}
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
                <ArrowLeft className="w-4 h-4" /> Prev
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-600 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  Next Question <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
                >
                  Submit Final Exam ({answeredCount}/{questions.length})
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Navigator Grid */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 sticky top-20">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-300">Question Navigator</span>
              <span className="text-sky-600 dark:text-sky-400">
                {answeredCount} / {questions.length} Answered
              </span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-9 lg:grid-cols-5 gap-1.5">
              {questions.map((item, idx) => {
                const isAns = answers[item.id] !== undefined;
                const isCurrent = idx === currentIdx;
                const isFl = flagged.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg text-xs font-extrabold transition relative cursor-pointer ${
                      isCurrent
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 ring-2 ring-sky-400'
                        : isAns
                        ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {idx + 1}
                    {isFl && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleSubmitExam}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow transition cursor-pointer"
            >
              Finish & Grade Exam ({answeredCount}/{questions.length})
            </button>
            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Take your time — passing threshold is 80%
            </p>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS + CERTIFICATE SCREEN
  if (!activeResult) return null;

  const displayName = studentName.trim() || 'Certified Truck Dispatcher';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Score Summary Header */}
      <div
        className={`no-print rounded-3xl p-6 sm:p-8 border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 ${
          activeResult.passed
            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
            : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
              activeResult.passed ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
            }`}
          >
            {activeResult.passed ? <Award className="w-9 h-9" /> : <XCircle className="w-9 h-9" />}
          </div>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Final Exam Score · Pass Threshold: 80%
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {activeResult.score} / {activeResult.total} ({activeResult.percent}%) —{' '}
              {activeResult.passed ? 'CERTIFIED PASS!' : 'NOT PASSED YET'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {activeResult.passed
                ? 'Congratulations! You mastered all core areas of US Truck Dispatching. Print or save your certificate below!'
                : 'Review the weaker modules highlighted in your topic breakdown chart below and retake the exam anytime.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={startNewExam}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Retake Exam
          </button>
          {activeResult.passed && (
            <button
              type="button"
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF Certificate
            </button>
          )}
        </div>
      </div>

      {/* PRINTABLE CERTIFICATE (Shown when Passed!) */}
      {activeResult.passed && (
        <div className="print-only-container space-y-3">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-500">Update name on certificate:</span>
            <input
              type="text"
              value={studentName}
              onChange={(e) => onSetStudentName(e.target.value)}
              placeholder="Enter your full name..."
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <div className="rounded-3xl bg-white text-slate-900 p-8 sm:p-12 border-[10px] border-double border-amber-500 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-sky-500 via-amber-400 to-emerald-500" />
            <div className="text-center space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" /> rgsoft.org · Official Course Completion
              </div>

              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 font-bold">
                  Certificate of Mastery
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                  US Truck Dispatching Mastery
                </h1>
              </div>

              <p className="text-sm text-slate-600">This certifies that</p>

              <div className="py-2 border-b-2 border-amber-400 max-w-lg mx-auto">
                <span className="text-2xl sm:text-4xl font-extrabold text-slate-900">{displayName}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
                has successfully completed all 10 interactive modules, software simulation labs (DAT One, Truckstop, TMS, ELD/HOS), Rate Confirmation audits, broker negotiation training, and passed the 45-question Comprehensive Certification Exam covering US Freight Dispatching Operations, Regulations, Profitability & Business Growth.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6 max-w-xl mx-auto text-xs border-t border-slate-200">
                <div>
                  <div className="text-slate-400 uppercase font-bold">Final Exam Score</div>
                  <div className="text-lg font-extrabold text-emerald-700">{activeResult.percent}% (Passed)</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold">Date Awarded</div>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">{activeResult.date}</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold">Certificate ID</div>
                  <div className="text-xs font-mono font-bold text-slate-800 mt-1">{activeResult.certificateId}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Performance Analytics Breakdown By Module */}
      <div className="no-print rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Module-by-Module Performance Analytics
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              See exactly which dispatching domains you dominated and any below 80% to review.
            </p>
          </div>
          {Object.keys(answers).length > 0 && (
            <button
              type="button"
              onClick={() => setShowReview((v) => !v)}
              className="text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {showReview ? 'Hide Answer Review' : 'Review All Exam Answers'}
            </button>
          )}
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(val: number) => [`${val}%`, 'Score']}
                labelFormatter={(label) => {
                  const found = chartData.find((d) => d.name === label);
                  return found ? `${found.name}: ${found.fullName}` : label;
                }}
              />
              <Bar dataKey="percent" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weak Module Quick Jump */}
        <div className="flex flex-wrap gap-2">
          {chartData
            .filter((d) => d.percent < 80)
            .map((d) => (
              <button
                key={d.moduleId}
                type="button"
                onClick={() => onSelectModule(d.moduleId)}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 cursor-pointer"
              >
                Review {d.name}: {d.fullName} ({d.percent}%) →
              </button>
            ))}
        </div>
      </div>

      {/* Optional Full Answer Review */}
      {showReview && Object.keys(answers).length > 0 && (
        <div className="no-print space-y-3">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Detailed Question Review</h3>
          {questions.map((q, idx) => {
            const userAns = answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-1.5 ${
                  isCorrect
                    ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                    : 'bg-rose-50/50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                }`}
              >
                <div className="flex items-start gap-2 font-bold text-slate-900 dark:text-white">
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>
                    #{idx + 1}. {q.question}
                  </span>
                </div>
                {!isCorrect && (
                  <div className="text-rose-700 dark:text-rose-300 pl-6">
                    Your Answer: {userAns !== undefined ? q.options[userAns] : 'Unanswered'}
                  </div>
                )}
                <div className="text-emerald-700 dark:text-emerald-300 pl-6 font-semibold">
                  Correct Answer: {q.options[q.correctIndex]}
                </div>
                <div className="text-slate-600 dark:text-slate-300 pl-6">{q.explanation}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
