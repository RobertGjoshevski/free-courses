import { CourseProgressState } from '../types/course';
import { supabase } from './supabase';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

export function hasMeaningfulProgress(state: CourseProgressState): boolean {
  return (
    state.completedLessons.length > 0 ||
    state.bookmarkedLessons.length > 0 ||
    Object.keys(state.moduleQuizzes).length > 0 ||
    Object.values(state.notes).some((n) => n.trim().length > 0) ||
    state.finalExam !== null ||
    state.studentName.trim().length > 0
  );
}

export function mergeCourseProgress(
  local: CourseProgressState,
  remote: Partial<CourseProgressState>
): CourseProgressState {
  const completedSet = new Set([
    ...local.completedLessons,
    ...(Array.isArray(remote.completedLessons) ? remote.completedLessons : []),
  ]);
  const bookmarkSet = new Set([
    ...local.bookmarkedLessons,
    ...(Array.isArray(remote.bookmarkedLessons) ? remote.bookmarkedLessons : []),
  ]);

  const moduleQuizzes = { ...(remote.moduleQuizzes || {}) };
  Object.entries(local.moduleQuizzes).forEach(([modId, lq]) => {
    const rq = moduleQuizzes[modId];
    if (!rq || lq.bestPercent >= rq.bestPercent) {
      moduleQuizzes[modId] = {
        ...rq,
        ...lq,
        bestPercent: Math.max(lq.bestPercent, rq?.bestPercent ?? 0),
        passed: Boolean(lq.passed || rq?.passed),
        attempts: Math.max(lq.attempts, rq?.attempts ?? 0),
      };
    }
  });

  const notes: Record<string, string> = { ...(remote.notes || {}) };
  Object.entries(local.notes).forEach(([lessonId, note]) => {
    if (note && note.trim().length > 0) {
      notes[lessonId] = note;
    }
  });

  let finalExam = remote.finalExam ?? local.finalExam;
  if (local.finalExam && remote.finalExam) {
    if (local.finalExam.passed && !remote.finalExam.passed) finalExam = local.finalExam;
    else if (remote.finalExam.passed && !local.finalExam.passed) finalExam = remote.finalExam;
    else if (local.finalExam.percent > remote.finalExam.percent) finalExam = local.finalExam;
  }

  return {
    studentName: local.studentName.trim() || remote.studentName || '',
    completedLessons: Array.from(completedSet),
    bookmarkedLessons: Array.from(bookmarkSet),
    moduleQuizzes,
    notes,
    finalExam,
    darkMode: local.darkMode,
    lastVisited:
      local.lastVisited && local.lastVisited.view !== 'dashboard'
        ? local.lastVisited
        : remote.lastVisited || local.lastVisited || { view: 'dashboard' },
  };
}

export async function fetchRemoteProgress(
  courseId: string,
  userId: string
): Promise<Partial<CourseProgressState> | null> {
  const { data, error } = await supabase
    .from('course_progress')
    .select('progress')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .maybeSingle();

  if (error || !data) return null;
  return (data.progress as Partial<CourseProgressState>) || null;
}

export async function upsertRemoteProgress(
  courseId: string,
  userId: string,
  progress: CourseProgressState
): Promise<boolean> {
  const { error } = await supabase.from('course_progress').upsert({
    user_id: userId,
    course_id: courseId,
    progress,
  });
  return !error;
}
