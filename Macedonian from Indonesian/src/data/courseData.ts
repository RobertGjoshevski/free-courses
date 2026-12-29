import { CourseModule, QuizQuestion } from '../types/course';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';
import { MODULES_PART_3 } from './modulesPart3';
import { ALL_VOCAB } from './vocab';
import { GRAMMAR_TEST_BANK } from './grammarBank';
import { CHEAT_SHEETS } from './cheatSheets';
import { CYRILLIC_ALPHABET } from './cyrillicAlphabet';

export const COURSE_MODULES: CourseModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  ...MODULES_PART_3,
];

export const TOTAL_LESSONS = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

// Balanced 50-question Final Certification Exam drawing 4–5 questions from every module (M1–M12)
const FINAL_EXAM_QUOTAS: Record<string, number> = {
  m1: 4,
  m2: 4,
  m3: 5,
  m4: 4,
  m5: 5,
  m6: 4,
  m7: 4,
  m8: 4,
  m9: 4,
  m10: 4,
  m11: 4,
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

export { ALL_VOCAB, GRAMMAR_TEST_BANK, CHEAT_SHEETS, CYRILLIC_ALPHABET };
