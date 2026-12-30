import { CourseProgressState, VocabStatsRecord } from '../types/course';
import { supabase } from './supabase';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0))
  );
}

function sanitizeVocabStats(value: unknown): Record<string, VocabStatsRecord> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result: Record<string, VocabStatsRecord> = {};
  for (const [id, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const rec = entry as Partial<VocabStatsRecord>;
    result[id] = {
      right: typeof rec.right === 'number' && Number.isFinite(rec.right) && rec.right >= 0 ? Math.floor(rec.right) : 0,
      wrong: typeof rec.wrong === 'number' && Number.isFinite(rec.wrong) && rec.wrong >= 0 ? Math.floor(rec.wrong) : 0,
      lastSeen: typeof rec.lastSeen === 'string' ? rec.lastSeen : '',
    };
  }
  return result;
}

function isNewerIso(candidate: string, baseline: string): boolean {
  if (!baseline) return Boolean(candidate);
  if (!candidate) return false;
  const candidateMs = Date.parse(candidate);
  const baselineMs = Date.parse(baseline);
  if (!Number.isNaN(candidateMs) && !Number.isNaN(baselineMs)) {
    return candidateMs >= baselineMs;
  }
  return candidate >= baseline;
}

export function hasMeaningfulProgress(state: CourseProgressState): boolean {
  return (
    state.completedLessons.length > 0 ||
    state.bookmarkedLessons.length > 0 ||
    Object.keys(state.moduleQuizzes).length > 0 ||
    Object.values(state.notes).some((n) => n.trim().length > 0) ||
    state.finalExam !== null ||
    state.studentName.trim().length > 0 ||
    state.starredVocab.length > 0 ||
    state.masteredVocab.length > 0 ||
    Object.keys(state.vocabStats).length > 0
  );
}

export function mergeCourseProgress(
  local: CourseProgressState,
  remote: Partial<CourseProgressState>
): CourseProgressState {
  const completedSet = new Set([
    ...sanitizeStringArray(local.completedLessons),
    ...sanitizeStringArray(remote.completedLessons),
  ]);
  const bookmarkSet = new Set([
    ...sanitizeStringArray(local.bookmarkedLessons),
    ...sanitizeStringArray(remote.bookmarkedLessons),
  ]);
  const starredVocabSet = new Set([
    ...sanitizeStringArray(local.starredVocab),
    ...sanitizeStringArray(remote.starredVocab),
  ]);
  const masteredVocabSet = new Set([
    ...sanitizeStringArray(local.masteredVocab),
    ...sanitizeStringArray(remote.masteredVocab),
  ]);

  const moduleQuizzes = {
    ...(remote.moduleQuizzes && typeof remote.moduleQuizzes === 'object' ? remote.moduleQuizzes : {}),
  };
  Object.entries(local.moduleQuizzes || {}).forEach(([modId, lq]) => {
    const rq = moduleQuizzes[modId];
    if (!rq || lq.bestPercent >= rq.bestPercent) {
      moduleQuizzes[modId] = {
        ...rq,
        ...lq,
        bestPercent: Math.max(lq.bestPercent, rq?.bestPercent ?? 0),
        passed: Boolean(lq.passed || rq?.passed),
        attempts: Math.max(lq.attempts, rq?.attempts ?? 0),
      };
    } else {
      moduleQuizzes[modId] = {
        ...rq,
        passed: Boolean(lq.passed || rq.passed),
        attempts: Math.max(lq.attempts, rq.attempts),
      };
    }
  });

  const notes: Record<string, string> = {
    ...(remote.notes && typeof remote.notes === 'object' ? remote.notes : {}),
  };
  Object.entries(local.notes || {}).forEach(([lessonId, note]) => {
    if (typeof note === 'string' && note.trim().length > 0) {
      notes[lessonId] = note;
    }
  });

  const localVocabStats = sanitizeVocabStats(local.vocabStats);
  const remoteVocabStats = sanitizeVocabStats(remote.vocabStats);
  const vocabStats: Record<string, VocabStatsRecord> = { ...remoteVocabStats };
  Object.entries(localVocabStats).forEach(([vocabId, localRec]) => {
    const remoteRec = vocabStats[vocabId];
    if (!remoteRec || isNewerIso(localRec.lastSeen, remoteRec.lastSeen)) {
      vocabStats[vocabId] = localRec;
    }
  });

  let finalExam = remote.finalExam ?? local.finalExam;
  if (local.finalExam && remote.finalExam) {
    if (local.finalExam.passed && !remote.finalExam.passed) finalExam = local.finalExam;
    else if (remote.finalExam.passed && !local.finalExam.passed) finalExam = remote.finalExam;
    else if (local.finalExam.percent >= remote.finalExam.percent) finalExam = local.finalExam;
  }

  return {
    studentName: local.studentName.trim() || (typeof remote.studentName === 'string' ? remote.studentName : ''),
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
    starredVocab: Array.from(starredVocabSet),
    masteredVocab: Array.from(masteredVocabSet),
    vocabStats,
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
