import React, { createContext, useContext } from 'react';
import {
  CourseDisplayPrefs,
  CourseModule,
  CourseProgressState,
  RandomTestScope,
  VocabEntry,
} from '../types/course';

export interface CourseContextValue {
  modules: CourseModule[];
  vocab: VocabEntry[];
  prefs: CourseDisplayPrefs;
  progress: CourseProgressState;
  updatePrefs: (patch: Partial<CourseDisplayPrefs>) => void;
  toggleVocabStar: (vocabId: string) => void;
  toggleVocabMastered: (vocabId: string) => void;
  recordVocabResult: (vocabId: string, isCorrect: boolean) => void;
  openVocabInDictionary: (query?: string) => void;
  openPracticeWithScope: (scope?: RandomTestScope) => void;
}

const CourseContext = createContext<CourseContextValue | null>(null);

export const CourseProvider: React.FC<{ value: CourseContextValue; children: React.ReactNode }> = ({
  value,
  children,
}) => {
  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
};

export function useCourse(): CourseContextValue {
  const ctx = useContext(CourseContext);
  if (!ctx) {
    throw new Error('useCourse must be used inside <CourseProvider>');
  }
  return ctx;
}
