import { useState, useEffect, useCallback } from 'react';
import { CourseDisplayPrefs, LanguageDisplayMode } from '../types/course';

export const PREFS_KEY = 'id_bali_mk_course_prefs_v1';

const DEFAULT_PREFS: CourseDisplayPrefs = {
  displayMode: 'both',
  showPhonetic: true,
  showDialectNotes: true,
  showAdult: false,
};

const VALID_MODES: LanguageDisplayMode[] = ['both', 'id', 'bali'];

function loadInitialPrefs(): CourseDisplayPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<CourseDisplayPrefs>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PREFS;
    return {
      displayMode: VALID_MODES.includes(parsed.displayMode as LanguageDisplayMode)
        ? (parsed.displayMode as LanguageDisplayMode)
        : 'both',
      showPhonetic: typeof parsed.showPhonetic === 'boolean' ? parsed.showPhonetic : true,
      showDialectNotes: typeof parsed.showDialectNotes === 'boolean' ? parsed.showDialectNotes : true,
      showAdult: typeof parsed.showAdult === 'boolean' ? parsed.showAdult : false,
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
