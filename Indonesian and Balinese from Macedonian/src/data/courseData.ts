import { CourseModule, Lesson, QuizQuestion } from '../types/course';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';
import { MODULES_PART_3 } from './modulesPart3';
import { GRAMMAR_TEST_BANK } from './grammarBank';
import { CHEAT_SHEETS } from './cheatSheets';
import { SOUND_GUIDE_ITEMS } from './soundGuide';
import { JOKES_BANK } from './jokesBank';
import {
  ALL_VOCAB,
  SAFE_VOCAB,
  getVocabByCategory,
  getVocabById,
} from './vocab';

export const COURSE_MODULES: CourseModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  ...MODULES_PART_3,
];

export const TOTAL_LESSONS: number = COURSE_MODULES.reduce(
  (sum, mod) => sum + mod.lessons.length,
  0
);

/**
 * Deterministic 50-question balanced sample from M1–M12 quiz pools.
 * - 12 modules × 4 questions = 48
 * - +1 extra question from M1 and M12 (core sounds + cultural safety) = 50
 * All questions in M1–M12 quizzes are clean/non-adult so the public Final Exam
 * and Certificate are always safe regardless of the 18+ toggle.
 */
function buildFinalExamQuestions(modules: CourseModule[]): QuizQuestion[] {
  const fourIndices = [0, 2, 4, 6];
  const fiveIndices = [0, 2, 4, 6, 7];
  const result: QuizQuestion[] = [];

  for (const mod of modules) {
    const picks = mod.number === 1 || mod.number === 12 ? fiveIndices : fourIndices;
    for (const i of picks) {
      const q = mod.quiz[i];
      if (q) {
        result.push(q);
      }
    }
  }

  return result;
}

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = buildFinalExamQuestions(COURSE_MODULES);

export function getModuleById(moduleId: string): CourseModule | undefined {
  return COURSE_MODULES.find((m) => m.id === moduleId);
}

export function getLessonById(
  lessonId: string
): { module: CourseModule; lesson: Lesson } | undefined {
  for (const mod of COURSE_MODULES) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return { module: mod, lesson };
    }
  }
  return undefined;
}

export {
  ALL_VOCAB,
  SAFE_VOCAB,
  getVocabByCategory,
  getVocabById,
  GRAMMAR_TEST_BANK,
  CHEAT_SHEETS,
  SOUND_GUIDE_ITEMS,
  JOKES_BANK,
};
