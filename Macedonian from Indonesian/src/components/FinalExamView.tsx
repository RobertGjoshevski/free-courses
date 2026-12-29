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

/**
 * Selects up to 50 questions balanced proportionally across M1–M12, then shuffles them.
 */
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

  // Shuffle within each module bucket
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
    const certId = `RGSOFT-MKID-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    const result: FinalExamResult = {
      score: correct,
      total,
      percent,
      passed,
      date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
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
            <GraduationCap className="w-4 h-4" /> Ujian Sertifikasi Akhir
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Ujian Penguasaan Bahasa Makedonia (A0 → A1)
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Ujian ini menguji seluruh 12 modul secara seimbang — mulai dari aksara Sirilik, sapaan sopan (<span className="font-semibold text-white">Вие/Ти</span>), gender &amp; artikel akhir, angka Denar, konjugasi kata kerja, kuliner halal/non-babi, transportasi kota, kesehatan &amp; nomor darurat, hingga dokumen tinggal (<span className="font-semibold text-white">бел картон</span>) dan budaya musim dingin.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-amber-400 font-extrabold text-xl">
                {plannedTotal} Soal
              </div>
              <div className="text-slate-400 mt-1">Diacak &amp; seimbang across M1–M12</div>
            </div>
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-emerald-400 font-extrabold text-xl">≥ 80% Lulus</div>
              <div className="text-slate-400 mt-1">
                Minimal {Math.ceil(plannedTotal * 0.8)} jawaban benar
              </div>
            </div>
            <div className="bg-slate-950/60 border border-slate-700 rounded-2xl p-4">
              <div className="text-sky-400 font-extrabold text-xl">Sertifikat</div>
              <div className="text-slate-400 mt-1">Resmi rgsoft.org, siap cetak / PDF</div>
            </div>
          </div>

          <div className="bg-slate-950/50 border border-slate-700 rounded-2xl p-4 space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Nama Lengkap yang Tercetak di Sertifikat
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => onSetStudentName(e.target.value)}
              placeholder="mis. Budi Santoso / I Made Wijaya"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="button"
            onClick={startNewExam}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
          >
            Mulai Ujian Sekarang <ArrowRight className="w-4 h-4" />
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
      setFlagged((prev) => (prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]));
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
                Soal {currentIdx + 1} / {questions.length}
              </span>
              {mod && (
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Topik: M{mod.number} · {mod.shortTitle}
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
              <Flag className="w-3.5 h-3.5" /> {isFlagged ? 'Ditandai' : 'Tandai untuk Tinjau'}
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
                <ArrowLeft className="w-4 h-4" /> Sebelumnya
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-600 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  Soal Berikutnya <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
                >
                  Kumpulkan Ujian ({answeredCount}/{questions.length})
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 sticky top-20">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-300">Navigasi Soal</span>
              <span className="text-sky-600 dark:text-sky-400">
                {answeredCount} / {questions.length} terjawab
              </span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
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
              Selesai &amp; Nilai ({answeredCount}/{questions.length})
            </button>
            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Tanpa batas waktu — jawab dengan tenang
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!activeResult) return null;

  const displayName = studentName.trim() || 'Peserta Kursus Bahasa Makedonia';

  return (
    <div className="space-y-8 animate-fade-in">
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
              Hasil Ujian Akhir
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {activeResult.score} / {activeResult.total} ({activeResult.percent}%) —{' '}
              {activeResult.passed ? 'LULUS BERSERTIFIKAT' : 'Belum Lulus'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {activeResult.passed
                ? 'Selamat! Anda telah menguasai dasar Bahasa Makedonia A0 → A1 di seluruh 12 modul. Cetak atau simpan sertifikat Anda sebagai PDF di bawah ini.'
                : 'Tinjau modul yang nilainya di bawah 80% pada grafik di bawah ini, lalu ulangi ujian kapan saja.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={startNewExam}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Ulangi Ujian
          </button>
          {activeResult.passed && (
            <button
              type="button"
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Cetak Sertifikat
            </button>
          )}
        </div>
      </div>

      {activeResult.passed && (
        <div className="print-only-container space-y-3">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-500">
              Ubah nama pada sertifikat sebelum dicetak:
            </span>
            <input
              type="text"
              value={studentName}
              onChange={(e) => onSetStudentName(e.target.value)}
              placeholder="mis. Budi Santoso / Ni Luh Ayu"
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <div className="rounded-3xl bg-white text-slate-900 p-8 sm:p-12 border-[10px] border-double border-amber-500 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-sky-500 via-amber-400 to-emerald-500" />
            <div className="text-center space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" /> rgsoft.org · Sertifikat Kelulusan Resmi
              </div>

              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 font-bold">
                  Sertifikat Penguasaan Kursus
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                  Bahasa Makedonia (A0 → A1)
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  Jalur Pembelajaran Khusus Penutur Indonesia &amp; Bali
                </p>
              </div>

              <p className="text-sm text-slate-600">Dengan ini menerangkan bahwa</p>

              <div className="py-2 border-b-2 border-amber-400 max-w-lg mx-auto">
                <span className="text-2xl sm:text-4xl font-extrabold text-slate-900">{displayName}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
                telah menyelesaikan seluruh 12 modul interaktif Bahasa Makedonia, termasuk aksara Sirilik, sapaan sopan (Вие/Ти), gender &amp; artikel akhir, angka Denar, konjugasi kata kerja, kuliner &amp; panduan halal/non-babi, arah &amp; transportasi kota, kesehatan &amp; nomor darurat, dokumen tinggal (бел картон), serta 12 simulator praktik, dan dinyatakan lulus Ujian Akhir Komprehensif {activeResult.total} soal.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-xl mx-auto text-xs border-t border-slate-200">
                <div>
                  <div className="text-slate-400 uppercase font-bold">Nilai Ujian Akhir</div>
                  <div className="text-lg font-extrabold text-emerald-700">{activeResult.percent}% (Lulus)</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold">Tanggal Terbit</div>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">{activeResult.date}</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold">ID Sertifikat</div>
                  <div className="text-xs font-mono font-bold text-slate-800 mt-1">{activeResult.certificateId}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="no-print rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Analisis per Modul</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Persentase jawaban benar untuk setiap modul (M1–M12).
            </p>
          </div>
          {Object.keys(answers).length > 0 && (
            <button
              type="button"
              onClick={() => setShowReview((v) => !v)}
              className="text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {showReview ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Jawaban'}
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
                formatter={(val: number) => [`${val}%`, 'Skor']}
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

        <div className="flex flex-wrap gap-2">
          {chartData
            .filter((d) => d.hasQuestions && d.percent < 80)
            .map((d) => (
              <button
                key={d.moduleId}
                type="button"
                onClick={() => onSelectModule(d.moduleId)}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 cursor-pointer"
              >
                Tinjau {d.name}: {d.fullName} ({d.percent}%) →
              </button>
            ))}
        </div>
      </div>

      {showReview && Object.keys(answers).length > 0 && (
        <div className="no-print space-y-3">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Pembahasan Lengkap Jawaban
          </h3>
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
                    #{idx + 1}. <VocabText text={q.question} />
                  </span>
                </div>
                {!isCorrect && (
                  <div className="text-rose-700 dark:text-rose-300 pl-6">
                    Jawaban Anda:{' '}
                    {userAns !== undefined ? q.options[userAns] : 'Belum dijawab'}
                  </div>
                )}
                <div className="text-emerald-700 dark:text-emerald-300 pl-6 font-semibold">
                  Jawaban Benar: {q.options[q.correctIndex]}
                </div>
                <div className="text-slate-600 dark:text-slate-300 pl-6">
                  <VocabText text={q.explanation} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
