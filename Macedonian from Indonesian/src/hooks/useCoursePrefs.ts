import { useState, useEffect, useCallback } from 'react';
import { CourseDisplayPrefs } from '../types/course';

export const PREFS_KEY = 'mk_id_course_prefs_v1';

const DEFAULT_PREFS: CourseDisplayPrefs = {
  showLatin: true,
  showPhonetic: true,
  showBalineseNotes: true,
};

function loadInitialPrefs(): CourseDisplayPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<CourseDisplayPrefs>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PREFS;
    return {
      showLatin: typeof parsed.showLatin === 'boolean' ? parsed.showLatin : true,
      showPhonetic: typeof parsed.showPhonetic === 'boolean' ? parsed.showPhonetic : true,
      showBalineseNotes: typeof parsed.showBalineseNotes === 'boolean' ? parsed.showBalineseNotes : true,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function useCoursePrefs() {
  const [prefs, setPrefs] = useState<CourseDisplayPrefs>(loadInitialPrefs);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [prefs]);

  const updatePrefs = useCallback((patch: Partial<CourseDisplayPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetPrefs = useCallback(() => {
    setPrefs(DEFAULT_PREFS);
  }, []);

  return { prefs, updatePrefs, resetPrefs };
}
