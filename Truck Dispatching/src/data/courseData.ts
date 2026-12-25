import { CourseModule, QuizQuestion } from '../types/course';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';
import { MODULES_PART_3 } from './modulesPart3';

export const COURSE_MODULES: CourseModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  ...MODULES_PART_3,
];

export const TOTAL_LESSONS = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

// Build a balanced 45-question Final Certification Exam drawing representative questions from all 10 modules
// (4–5 questions per module = 45 total questions; passing score = 80% / 36+ correct)
const FINAL_EXAM_QUOTAS: Record<string, number> = {
  m1: 4,
  m2: 5,
  m3: 5,
  m4: 4,
  m5: 6,
  m6: 5,
  m7: 6,
  m8: 4,
  m9: 3,
  m10: 3,
};

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = COURSE_MODULES.flatMap((mod) => {
  const count = FINAL_EXAM_QUOTAS[mod.id] || 4;
  return mod.quiz.slice(0, count).map((q, idx) => ({
    ...q,
    id: `final-${mod.id}-${idx + 1}`,
  }));
});
