import { useState, useEffect, useCallback, useRef } from 'react';
import { User } from '@supabase/supabase-js';
import { CourseProgressState, FinalExamResult, VocabStatsRecord } from '../types/course';
import { supabase } from '../lib/supabase';
import {
  SyncStatus,
  fetchRemoteProgress,
  hasMeaningfulProgress,
  mergeCourseProgress,
  upsertRemoteProgress,
} from '../lib/progressSync';

export const STORAGE_KEY = 'id_bali_mk_rgsoft_course_progress_v1';
export const COURSE_ID = 'indonesian-balinese';

const DEFAULT_STATE: CourseProgressState = {
  studentName: '',
  completedLessons: [],
  moduleQuizzes: {},
  finalExam: null,
  bookmarkedLessons: [],
  notes: {},
  darkMode: false,
  lastVisited: { view: 'dashboard' },
  starredVocab: [],
  masteredVocab: [],
  vocabStats: {},
};

function normalizeVocabStats(raw: unknown): Record<string, VocabStatsRecord> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const next: Record<string, VocabStatsRecord> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const rec = val as Partial<VocabStatsRecord>;
    next[key] = {
      right: typeof rec.right === 'number' && Number.isFinite(rec.right) && rec.right >= 0 ? Math.floor(rec.right) : 0,
      wrong: typeof rec.wrong === 'number' && Number.isFinite(rec.wrong) && rec.wrong >= 0 ? Math.floor(rec.wrong) : 0,
      lastSeen: typeof rec.lastSeen === 'string' ? rec.lastSeen : '',
    };
  }
  return next;
}

function normalizeState(parsed: Partial<CourseProgressState>): CourseProgressState {
  return {
    ...DEFAULT_STATE,
    ...parsed,
    studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
    completedLessons: Array.isArray(parsed.completedLessons)
      ? Array.from(new Set(parsed.completedLessons.filter((x): x is string => typeof x === 'string')))
      : [],
    bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons)
      ? Array.from(new Set(parsed.bookmarkedLessons.filter((x): x is string => typeof x === 'string')))
      : [],
    moduleQuizzes:
      parsed.moduleQuizzes && typeof parsed.moduleQuizzes === 'object' && !Array.isArray(parsed.moduleQuizzes)
        ? parsed.moduleQuizzes
        : {},
    notes:
      parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)
        ? parsed.notes
        : {},
    finalExam: parsed.finalExam && typeof parsed.finalExam === 'object' ? parsed.finalExam : null,
    darkMode: Boolean(parsed.darkMode),
    lastVisited:
      parsed.lastVisited && typeof parsed.lastVisited === 'object' && typeof parsed.lastVisited.view === 'string'
        ? parsed.lastVisited
        : { view: 'dashboard' },
    starredVocab: Array.isArray(parsed.starredVocab)
      ? Array.from(new Set(parsed.starredVocab.filter((x): x is string => typeof x === 'string')))
      : [],
    masteredVocab: Array.isArray(parsed.masteredVocab)
      ? Array.from(new Set(parsed.masteredVocab.filter((x): x is string => typeof x === 'string')))
      : [],
    vocabStats: normalizeVocabStats(parsed.vocabStats),
  };
}

function loadInitialState(): CourseProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_STATE;
    return normalizeState(parsed);
  } catch {
    return DEFAULT_STATE;
  }
}

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgressState>(loadInitialState);
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const hydratedUserIdRef = useRef<string | null>(null);
  const progressRef = useRef<CourseProgressState>(progress);
  progressRef.current = progress;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const syncWithCloud = useCallback(async (activeUser: User) => {
    setSyncStatus('syncing');
    try {
      const remote = await fetchRemoteProgress(COURSE_ID, activeUser.id);
      const local = progressRef.current;
      if (remote) {
        const merged = mergeCourseProgress(local, remote);
        progressRef.current = merged;
        setProgress(merged);
        const ok = await upsertRemoteProgress(COURSE_ID, activeUser.id, merged);
        setSyncStatus(ok ? 'synced' : 'error');
      } else if (hasMeaningfulProgress(local)) {
        const ok = await upsertRemoteProgress(COURSE_ID, activeUser.id, local);
        setSyncStatus(ok ? 'synced' : 'error');
      } else {
        setSyncStatus('synced');
      }
      hydratedUserIdRef.current = activeUser.id;
    } catch {
      setSyncStatus('error');
    }
  }, []);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const nextUser = data.session?.user ?? null;
      setUser(nextUser);
      if (nextUser && hydratedUserIdRef.current !== nextUser.id) {
        syncWithCloud(nextUser);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (!nextUser) {
        hydratedUserIdRef.current = null;
        setSyncStatus('idle');
      } else if (hydratedUserIdRef.current !== nextUser.id) {
        syncWithCloud(nextUser);
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [syncWithCloud]);

  useEffect(() => {
    if (!user || hydratedUserIdRef.current !== user.id) return;
    const timer = window.setTimeout(async () => {
      setSyncStatus('syncing');
      const ok = await upsertRemoteProgress(COURSE_ID, user.id, progress);
      setSyncStatus(ok ? 'synced' : 'error');
    }, 600);
    return () => window.clearTimeout(timer);
  }, [progress, user]);

  const forceSync = useCallback(async () => {
    if (!user) return;
    await syncWithCloud(user);
  }, [user, syncWithCloud]);

  const setStudentName = useCallback((name: string) => {
    setProgress((prev) => ({ ...prev, studentName: name }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      const bookmarkedLessons = exists
        ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
        : [...prev.bookmarkedLessons, lessonId];
      return { ...prev, bookmarkedLessons };
    });
  }, []);

  const saveLessonNote = useCallback((lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [lessonId]: note },
    }));
  }, []);

  const recordModuleQuiz = useCallback((moduleId: string, score: number, total: number) => {
    const percent = Math.round((score / total) * 100);
    const passed = percent >= 80;
    setProgress((prev) => {
      const existing = prev.moduleQuizzes[moduleId];
      const bestPercent = existing ? Math.max(existing.bestPercent, percent) : percent;
      return {
        ...prev,
        moduleQuizzes: {
          ...prev.moduleQuizzes,
          [moduleId]: {
            score,
            total,
            bestPercent,
            passed: existing?.passed || passed,
            attempts: (existing?.attempts || 0) + 1,
            lastAttemptDate: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const recordFinalExam = useCallback((result: FinalExamResult) => {
    setProgress((prev) => {
      if (prev.finalExam?.passed && !result.passed) {
        return prev;
      }
      if (prev.finalExam?.passed && result.passed && prev.finalExam.percent > result.percent) {
        return prev;
      }
      return { ...prev, finalExam: result };
    });
  }, []);

  const toggleVocabStar = useCallback((vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.starredVocab.includes(vocabId);
      const starredVocab = exists
        ? prev.starredVocab.filter((id) => id !== vocabId)
        : [...prev.starredVocab, vocabId];
      return { ...prev, starredVocab };
    });
  }, []);

  const toggleVocabMastered = useCallback((vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVocab.includes(vocabId);
      const masteredVocab = exists
        ? prev.masteredVocab.filter((id) => id !== vocabId)
        : [...prev.masteredVocab, vocabId];
      return { ...prev, masteredVocab };
    });
  }, []);

  const recordVocabResult = useCallback((vocabId: string, isCorrect: boolean) => {
    const nowIso = new Date().toISOString();
    setProgress((prev) => {
      const existing = prev.vocabStats[vocabId] || { right: 0, wrong: 0, lastSeen: nowIso };
      return {
        ...prev,
        vocabStats: {
          ...prev.vocabStats,
          [vocabId]: {
            right: existing.right + (isCorrect ? 1 : 0),
            wrong: existing.wrong + (isCorrect ? 0 : 1),
            lastSeen: nowIso,
          },
        },
      };
    });
  }, []);

  const toggleDarkMode = useCallback(() => {
    setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const setLastVisited = useCallback((view: string, moduleId?: string, lessonId?: string) => {
    setProgress((prev) => ({
      ...prev,
      lastVisited: { view, moduleId, lessonId },
    }));
  }, []);

  const exportProgressJSON = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJSON = useCallback((jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr) as Partial<CourseProgressState>;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
      setProgress(normalizeState(parsed));
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({ ...DEFAULT_STATE, darkMode: prev.darkMode }));
  }, []);

  return {
    progress,
    user,
    syncStatus,
    forceSync,
    setStudentName,
    toggleLessonComplete,
    markLessonComplete,
    toggleBookmark,
    saveLessonNote,
    recordModuleQuiz,
    recordFinalExam,
    toggleVocabStar,
    toggleVocabMastered,
    recordVocabResult,
    toggleDarkMode,
    setLastVisited,
    exportProgressJSON,
    importProgressJSON,
    resetProgress,
  };
}
