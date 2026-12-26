import { useState, useEffect, useCallback, useRef } from 'react';
import { User } from '@supabase/supabase-js';
import { CourseProgressState, FinalExamResult } from '../types/course';
import { supabase } from '../lib/supabase';
import {
  SyncStatus,
  fetchRemoteProgress,
  hasMeaningfulProgress,
  mergeCourseProgress,
  upsertRemoteProgress,
} from '../lib/progressSync';

const STORAGE_KEY = 'tdm_rgsoft_course_progress_v1';
const COURSE_ID = 'truck-dispatching';

const DEFAULT_STATE: CourseProgressState = {
  studentName: '',
  completedLessons: [],
  moduleQuizzes: {},
  finalExam: null,
  bookmarkedLessons: [],
  notes: {},
  darkMode: false,
  lastVisited: { view: 'dashboard' },
};

function loadInitialState(): CourseProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      moduleQuizzes: parsed.moduleQuizzes && typeof parsed.moduleQuizzes === 'object' ? parsed.moduleQuizzes : {},
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      lastVisited: parsed.lastVisited || { view: 'dashboard' },
    };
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
      // Keep the highest passing exam if already passed, unless the new score is higher
      if (prev.finalExam?.passed && !result.passed) {
        return prev;
      }
      if (prev.finalExam?.passed && result.passed && prev.finalExam.percent > result.percent) {
        return prev;
      }
      return { ...prev, finalExam: result };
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
      if (!parsed || typeof parsed !== 'object') return false;
      setProgress({
        ...DEFAULT_STATE,
        ...parsed,
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
        moduleQuizzes: parsed.moduleQuizzes || {},
        notes: parsed.notes || {},
      });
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
    toggleDarkMode,
    setLastVisited,
    exportProgressJSON,
    importProgressJSON,
    resetProgress,
  };
}
