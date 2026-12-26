import { CourseModule, QuizQuestion, GlossaryTerm, CheatSheet } from '../types/course';
import { AppLang } from '../i18n/LanguageContext';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';
import { MODULES_PART_3 } from './modulesPart3';
import { MODULES_PART_4 } from './modulesPart4';
import { MODULES_PART_1_MK } from './mk/modulesPart1.mk';
import { MODULES_PART_2_MK } from './mk/modulesPart2.mk';
import { MODULES_PART_3_MK } from './mk/modulesPart3.mk';
import { MODULES_PART_4_MK } from './mk/modulesPart4.mk';
import { GLOSSARY_TERMS } from './glossary';
import { GLOSSARY_TERMS_MK } from './mk/glossary.mk';
import { CHEAT_SHEETS } from './cheatSheets';
import { CHEAT_SHEETS_MK } from './mk/cheatSheets.mk';

export const COURSE_MODULES: CourseModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  ...MODULES_PART_3,
  ...MODULES_PART_4,
];

export const COURSE_MODULES_MK: CourseModule[] = [
  ...MODULES_PART_1_MK,
  ...MODULES_PART_2_MK,
  ...MODULES_PART_3_MK,
  ...MODULES_PART_4_MK,
];

export function getCourseModules(lang: AppLang): CourseModule[] {
  return lang === 'mk' ? COURSE_MODULES_MK : COURSE_MODULES;
}

export const TOTAL_LESSONS = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

// Balanced 50-question Final Certification Exam drawing 4-5 questions from every module (M1-M12)
const FINAL_EXAM_QUOTAS: Record<string, number> = {
  m1: 4,
  m2: 4,
  m3: 4,
  m4: 4,
  m5: 5,
  m6: 4,
  m7: 4,
  m8: 4,
  m9: 5,
  m10: 5,
  m11: 3,
  m12: 4,
};

function buildFinalExamQuestions(modules: CourseModule[]): QuizQuestion[] {
  return modules.flatMap((mod) => {
    const count = FINAL_EXAM_QUOTAS[mod.id] || 4;
    return mod.quiz.slice(0, count).map((q, idx) => ({
      ...q,
      id: `final-${mod.id}-${idx + 1}`,
    }));
  });
}

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = buildFinalExamQuestions(COURSE_MODULES);
export const FINAL_EXAM_QUESTIONS_MK: QuizQuestion[] = buildFinalExamQuestions(COURSE_MODULES_MK);

export function getFinalExamQuestions(lang: AppLang): QuizQuestion[] {
  return lang === 'mk' ? FINAL_EXAM_QUESTIONS_MK : FINAL_EXAM_QUESTIONS;
}

export function getGlossaryTerms(lang: AppLang): GlossaryTerm[] {
  return lang === 'mk' ? GLOSSARY_TERMS_MK : GLOSSARY_TERMS;
}

export function getCheatSheets(lang: AppLang): CheatSheet[] {
  return lang === 'mk' ? CHEAT_SHEETS_MK : CHEAT_SHEETS;
}
