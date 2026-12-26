import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { CourseModule } from '../types/course';
import { useLanguage } from '../i18n/LanguageContext';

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
  const { lang, t } = useLanguage();
  const isMk = lang === 'mk';
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const questions = module.quiz;
  const currentQ = questions[currentIdx];

  const handleSelect = (optIdx: number) => {
    if (selectedOption !== null) return; // Lock once selected so immediate explanation shows cleanly
    setSelectedOption(optIdx);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    const updated = [...answers, selectedOption];
    setAnswers(updated);
    setSelectedOption(null);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      const score = updated.reduce((acc, ans, i) => acc + (ans === questions[i].correctIndex ? 1 : 0), 0);
      onRecordScore(module.id, score, questions.length);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const score = answers.reduce((acc, ans, i) => acc + (ans === questions[i].correctIndex ? 1 : 0), 0);
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= 80;

    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 text-center space-y-6 animate-fade-in">
        <div
          className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${
            passed ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600' : 'bg-rose-100 dark:bg-rose-950 text-rose-600'
          }`}
        >
          {passed ? <Award className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: module.theme.hex }}>
            {t('moduleLabel')} {module.number} · {t('quizCompleteTag')}
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {score} / {questions.length} {t('correctWord')} ({percent}%)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {passed
              ? isMk
                ? `Одлична работа! Ја освоивте значката за Модул ${module.number} (${module.shortTitle}) (потребни ≥ 80%).`
                : `Awesome work! You earned the Module ${module.number} (${module.shortTitle}) Mastery Badge (≥ 80% required).`
              : isMk
              ? 'Ви требаат најмалку 80% за да ја освоите значката за овој модул. Прегледајте ги објаснувањата и обидете се повторно!'
              : 'You need at least 80% to earn this module’s Mastery Badge. Review the explanations and give it another shot!'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRetry}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> {t('retakeQuiz')}
          </button>
          <button
            type="button"
            onClick={onBackToLesson}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> {t('reviewLessons')}
          </button>
          {hasNextModule ? (
            <button
              type="button"
              onClick={onNextModule}
              className="px-5 py-2.5 rounded-xl text-white text-sm font-extrabold flex items-center gap-2 shadow-md cursor-pointer"
              style={{ backgroundColor: module.theme.hex }}
            >
              {t('nextModule')} <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenFinalExam}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> {t('proceedFinalExam')}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToLesson}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {t('backToModule')} {module.number}
        </button>
        <span
          className="text-xs font-extrabold px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: module.theme.hex }}
        >
          {t('questionOf')} {currentIdx + 1} {t('ofWord')} {questions.length} · {t('passThreshold')}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${((currentIdx + (selectedOption !== null ? 1 : 0)) / questions.length) * 100}%`,
            backgroundColor: module.theme.hex,
          }}
        />
      </div>

      <div
        className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-5"
        style={{ borderTopWidth: '4px', borderTopColor: module.theme.hex }}
      >
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: module.theme.hex }}>
            {t('moduleLabel')} {module.number}: {module.shortTitle} · {t('quizLabel')}
          </div>
          {currentQ.scenario && (
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300">
              {currentQ.scenario}
            </div>
          )}
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {currentQ.question}
          </h3>
        </div>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.correctIndex;
            const revealed = selectedOption !== null;

            let classes =
              'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-slate-400';
            if (revealed) {
              if (isCorrect) {
                classes = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
              } else if (isSelected) {
                classes = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
              } else {
                classes = 'border-slate-200 dark:border-slate-800 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={revealed}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-medium flex items-start gap-3 transition ${
                  revealed ? 'cursor-default' : 'cursor-pointer'
                } ${classes}`}
              >
                <span className="w-6 h-6 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-xs font-extrabold flex items-center justify-center shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 leading-relaxed">{opt}</span>
                {revealed && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                {revealed && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              <strong className={selectedOption === currentQ.correctIndex ? 'text-emerald-600' : 'text-rose-600'}>
                {selectedOption === currentQ.correctIndex ? t('correctExcl') : t('notQuiteExcl')}
              </strong>
              {currentQ.explanation}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl text-white text-sm font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
                style={{ backgroundColor: module.theme.hex }}
              >
                {currentIdx + 1 < questions.length ? t('nextQuestion') : t('seeQuizResults')}{' '}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
