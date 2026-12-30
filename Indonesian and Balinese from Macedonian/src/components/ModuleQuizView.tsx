import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { CourseModule } from '../types/course';
import { VocabText } from './VocabPopup';

interface ModuleQuizViewProps {
  module: CourseModule;
  hasNextModule: boolean;
  onRecordScore: (moduleId: string, score: number, total: number) => void;
  onBackToLesson: () => void;
  onNextModule: () => void;
  onOpenFinalExam: () => void;
}

export const ModuleQuizView: React.FC<ModuleQuizViewProps> = ({
  module,
  hasNextModule,
  onRecordScore,
  onBackToLesson,
  onNextModule,
  onOpenFinalExam,
}) => {
  const questions = module.quiz;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const currentQ = questions[currentIdx];
  const selectedOption = currentQ ? answers[currentQ.id] : undefined;
  const isRevealed = currentQ ? Boolean(revealed[currentQ.id]) : false;

  const handleSelect = (optionIdx: number) => {
    if (!currentQ || isRevealed) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
    setRevealed((prev) => ({ ...prev, [currentQ.id]: true }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      const score = questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onRecordScore(module.id, score, questions.length);
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setAnswers({});
    setRevealed({});
    setFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (finished) {
    const score = questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const total = questions.length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    const passed = percent >= 80;

    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div
          className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 sm:p-10 text-center space-y-5 shadow-lg"
          style={{ borderTopWidth: '5px', borderTopColor: passed ? '#10B981' : '#F59E0B' }}
        >
          <div
            className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center ${
              passed
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
            }`}
          >
            {passed ? <Award className="w-10 h-10" /> : <Sparkles className="w-10 h-10" />}
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Квиз за Модул {module.number} · {module.shortTitle}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
              {passed ? 'Одлично! Значката е освоена!' : 'Уште малку — обиди се повторно!'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              {passed
                ? 'Освои најмалку 80% и го отклучи признанието за овој модул.'
                : 'За значка се потребни најмалку 80% точни одговори. Прегледај ги објаснувањата подолу.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-6 px-8 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
            <div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {score}/{total}
              </div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Точни</div>
            </div>
            <div className="h-10 w-px bg-slate-200 dark:bg-slate-700" />
            <div>
              <div
                className={`text-3xl font-extrabold ${
                  passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {percent}%
              </div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Резултат</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Повтори квиз
            </button>
            <button
              type="button"
              onClick={onBackToLesson}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Назад кон лекциите
            </button>
            {hasNextModule ? (
              <button
                type="button"
                onClick={onNextModule}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-extrabold flex items-center gap-2 shadow-md hover:brightness-110 transition cursor-pointer"
              >
                Следен модул <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenFinalExam}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-md hover:brightness-110 transition cursor-pointer"
              >
                Завршен испит <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Review answers */}
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Преглед на сите одговори
          </h2>
          {questions.map((q, idx) => {
            const userIdx = answers[q.id];
            const isCorrect = userIdx === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`p-4 sm:p-5 rounded-2xl border ${
                  isCorrect
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/70'
                    : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/70'
                } space-y-2`}
              >
                <div className="flex items-start gap-2.5">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-400">Прашање {idx + 1}</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      <VocabText text={q.question} />
                    </div>
                    {!isCorrect && userIdx !== undefined && (
                      <div className="text-xs text-rose-700 dark:text-rose-300">
                        Твој одговор: <span className="font-semibold">{q.options[userIdx]}</span>
                      </div>
                    )}
                    <div className="text-xs text-emerald-700 dark:text-emerald-300">
                      Точен одговор: <span className="font-bold">{q.options[q.correctIndex]}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                      <VocabText text={q.explanation} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!currentQ) {
    return (
      <div className="max-w-xl mx-auto text-center p-10 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <p className="text-sm text-slate-500">Нема прашања за овој модул.</p>
        <button
          type="button"
          onClick={onBackToLesson}
          className="mt-4 px-5 py-2 rounded-xl bg-sky-600 text-white text-sm font-bold cursor-pointer"
        >
          Назад кон лекциите
        </button>
      </div>
    );
  }

  const progressPct = Math.round(((currentIdx + (isRevealed ? 1 : 0)) / questions.length) * 100);
  const isCorrectCurrent = selectedOption === currentQ.correctIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToLesson}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Назад кон Модул {module.number}
        </button>
        <span
          className="px-3 py-1 rounded-full text-xs font-extrabold text-white"
          style={{ backgroundColor: module.theme.hex }}
        >
          Прашање {currentIdx + 1} / {questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPct}%`, backgroundColor: module.theme.hex }}
        />
      </div>

      {/* Question Card */}
      <div
        className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5"
        style={{ borderTopWidth: '4px', borderTopColor: module.theme.hex }}
      >
        {currentQ.scenario && (
          <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            <VocabText text={currentQ.scenario} />
          </div>
        )}

        <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
          <VocabText text={currentQ.question} />
        </h1>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            const isChosen = selectedOption === idx;
            const isAnswer = idx === currentQ.correctIndex;

            let classes =
              'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-slate-400 text-slate-800 dark:text-slate-100';
            if (isRevealed) {
              if (isAnswer) {
                classes =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
              } else if (isChosen && !isAnswer) {
                classes =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
              } else {
                classes =
                  'border-slate-200 dark:border-slate-800 opacity-60 text-slate-600 dark:text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isRevealed}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-medium flex items-start gap-3 transition ${
                  isRevealed ? 'cursor-default' : 'cursor-pointer'
                } ${classes}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                    isRevealed && isAnswer
                      ? 'bg-emerald-500 text-white'
                      : isRevealed && isChosen
                      ? 'bg-rose-500 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="leading-relaxed flex-1">{opt}</span>
                {isRevealed && isAnswer && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                )}
                {isRevealed && isChosen && !isAnswer && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant feedback */}
        {isRevealed && (
          <div
            className={`p-4 rounded-2xl border space-y-1.5 animate-fade-in ${
              isCorrectCurrent
                ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800'
            }`}
          >
            <div
              className={`text-xs font-extrabold uppercase tracking-wider ${
                isCorrectCurrent
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {isCorrectCurrent ? '✓ Точно!' : '✗ Неточно'}
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              <VocabText text={currentQ.explanation} />
            </p>
          </div>
        )}

        {/* Next Button */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={!isRevealed}
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-500 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white dark:text-slate-950 text-sm font-extrabold inline-flex items-center gap-2 transition cursor-pointer"
          >
            {currentIdx < questions.length - 1 ? (
              <>
                Следно прашање <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                Види резултат <Award className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
