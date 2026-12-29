import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { BookOpen, X, ArrowRight, Star, Volume2, Compass } from 'lucide-react';
import { CourseDisplayPrefs, VocabEntry } from '../types/course';
import { GENDER_META, POS_META, VOCAB_CATEGORY_MAP, getEntryAccentHex } from '../data/vocabCategories';
import { useMacedonianVoice } from '../utils/speech';

interface VocabPopupContextValue {
  openEntry: (entry: VocabEntry) => void;
  regex: RegExp | null;
  lookupMap: Map<string, VocabEntry>;
}

const VocabPopupContext = createContext<VocabPopupContextValue | null>(null);

const HAS_CYRILLIC_RE = /[\u0400-\u04FF]/;
const HAS_LATIN_RE = /[A-Za-z]/;
const EDGE_PUNCT_RE = /^[\s.,!?;:"'()[\]{}«»„“—–-]+|[\s.,!?;:"'()[\]{}«»„“—–-]+$/g;

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeCyrillicToken(raw: string): string {
  return raw.replace(EDGE_PUNCT_RE, '').trim();
}

function buildMatcher(vocab: VocabEntry[]): { regex: RegExp | null; lookupMap: Map<string, VocabEntry> } {
  const lookupMap = new Map<string, VocabEntry>();

  for (const entry of vocab) {
    const candidates = [entry.mk, ...(entry.popupAliases || [])];
    for (const raw of candidates) {
      const cleaned = normalizeCyrillicToken(raw);
      if (cleaned.length < 2) continue;
      // Match ONLY Cyrillic tokens (never Indonesian/Latin words!)
      if (!HAS_CYRILLIC_RE.test(cleaned) || HAS_LATIN_RE.test(cleaned)) continue;
      const key = cleaned.toLowerCase();
      if (!lookupMap.has(key)) {
        lookupMap.set(key, entry);
      }
    }
  }

  const patterns = Array.from(lookupMap.keys()).sort((a, b) => b.length - a.length);
  if (patterns.length === 0) {
    return { regex: null, lookupMap };
  }

  // Unicode-safe word boundaries so Cyrillic inflections/Indonesian letters never partially collide
  const regex = new RegExp(`(?<![\\p{L}])(${patterns.map(escapeRegex).join('|')})(?![\\p{L}])`, 'giu');
  return { regex, lookupMap };
}

interface VocabProviderProps {
  vocab: VocabEntry[];
  prefs: CourseDisplayPrefs;
  starredVocab: string[];
  onToggleStar: (vocabId: string) => void;
  onOpenInDictionary?: (query: string) => void;
  children: React.ReactNode;
}

export const VocabProvider: React.FC<VocabProviderProps> = ({
  vocab,
  prefs,
  starredVocab,
  onToggleStar,
  onOpenInDictionary,
  children,
}) => {
  const [activeEntry, setActiveEntry] = useState<VocabEntry | null>(null);
  const { available: hasMkVoice, speak } = useMacedonianVoice();

  const { regex, lookupMap } = useMemo(() => buildMatcher(vocab), [vocab]);

  useEffect(() => {
    if (!activeEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEntry(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEntry]);

  const contextValue = useMemo<VocabPopupContextValue>(
    () => ({
      openEntry: (entry) => setActiveEntry(entry),
      regex,
      lookupMap,
    }),
    [regex, lookupMap]
  );

  const catMeta = activeEntry ? VOCAB_CATEGORY_MAP[activeEntry.category] : null;
  const posMeta = activeEntry ? POS_META[activeEntry.pos] : null;
  const genderMeta = activeEntry?.pos === 'noun' && activeEntry.gender ? GENDER_META[activeEntry.gender] : null;
  const accentHex = activeEntry ? getEntryAccentHex(activeEntry.pos, activeEntry.gender) : '#0EA5E9';
  const isStarred = activeEntry ? starredVocab.includes(activeEntry.id) : false;

  return (
    <VocabPopupContext.Provider value={contextValue}>
      {children}

      {/* Bottom sheet on mobile / centered dialog on desktop */}
      {activeEntry && catMeta && posMeta && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vocab-popup-title"
          onClick={() => setActiveEntry(null)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-4 max-h-[88vh] overflow-y-auto"
            style={{ borderTopWidth: '4px', borderTopColor: accentHex }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile drag handle */}
            <div className="sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto -mt-1 mb-1" />

            {/* Top badges + actions */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${catMeta.badgeClass}`}>
                  <BookOpen className="w-3 h-3" />
                  {catMeta.shortLabel}
                </span>
                {genderMeta ? (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${genderMeta.badgeClass}`}>
                    {genderMeta.label} ({genderMeta.suffix})
                  </span>
                ) : (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${posMeta.badgeClass}`}>
                    {posMeta.label}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleStar(activeEntry.id)}
                  className={`p-2 rounded-xl border transition cursor-pointer ${
                    isStarred
                      ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500'
                      : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  aria-label={isStarred ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                  title={isStarred ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                >
                  <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveEntry(null)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Word display */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <h3
                  id="vocab-popup-title"
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight"
                >
                  {activeEntry.mk}
                </h3>
                {hasMkVoice && (
                  <button
                    type="button"
                    onClick={() => speak(activeEntry.mk)}
                    className="px-3 py-1.5 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-sky-200 dark:hover:bg-sky-900 transition cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" /> Dengar
                  </button>
                )}
              </div>

              {(prefs.showLatin || prefs.showPhonetic) && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  {prefs.showLatin && (
                    <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
                      {activeEntry.latin}
                    </span>
                  )}
                  {prefs.showPhonetic && (
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      /{activeEntry.phonetic}/
                    </span>
                  )}
                </div>
              )}

              <div className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 pt-1">
                {activeEntry.idMeaning}
              </div>

              {!hasMkVoice && (
                <p className="text-[11px] text-slate-400 dark:text-slate-500">
                  Suara TTS Makedonia (<span className="font-mono">mk-MK</span>) tidak tersedia di browser ini — gunakan panduan fonetik di atas.
                </p>
              )}
            </div>

            {/* Noun / Verb grammatical forms */}
            {(activeEntry.definite || activeEntry.plural || activeEntry.pastSimpleJas || activeEntry.aspectPairMk) && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                {activeEntry.definite && (
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Tertentu (Definit)</div>
                    <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">{activeEntry.definite}</div>
                  </div>
                )}
                {activeEntry.plural && (
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Jamak (Plural)</div>
                    <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">{activeEntry.plural}</div>
                  </div>
                )}
                {activeEntry.pastSimpleJas && (
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Lampau (јас)</div>
                    <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">{activeEntry.pastSimpleJas}</div>
                  </div>
                )}
                {activeEntry.aspectPairMk && (
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Pasangan Aspek ({activeEntry.aspect === 'pf' ? 'impf' : 'pf'})
                    </div>
                    <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">{activeEntry.aspectPairMk}</div>
                  </div>
                )}
              </div>
            )}

            {/* Example Sentence */}
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70 space-y-1">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Contoh Kalimat
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{activeEntry.exampleMk}</div>
              {prefs.showLatin && (
                <div className="text-xs font-mono text-slate-600 dark:text-slate-300">{activeEntry.exampleLatin}</div>
              )}
              <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">{activeEntry.exampleId}</div>
            </div>

            {/* Optional Balinese Note */}
            {activeEntry.balineseNote && prefs.showBalineseNotes && (
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-800/70 flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs sm:text-sm">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Catatan Budaya &amp; Bahasa Bali
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {activeEntry.balineseNote}
                  </p>
                </div>
              </div>
            )}

            {/* Footer actions */}
            <div className="flex items-center justify-between gap-2 pt-1">
              {onOpenInDictionary ? (
                <button
                  type="button"
                  onClick={() => {
                    const q = activeEntry.mk;
                    setActiveEntry(null);
                    onOpenInDictionary(q);
                  }}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Buka di Kamus <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => setActiveEntry(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-500 hover:opacity-90 text-white dark:text-slate-950 text-xs font-extrabold cursor-pointer transition"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </VocabPopupContext.Provider>
  );
};

interface VocabTextProps {
  text: string;
}

/**
 * Automatically highlights Macedonian Cyrillic words/phrases found in `vocab`
 * using Unicode-safe boundaries so Indonesian words are NEVER falsely highlighted.
 */
export const VocabText: React.FC<VocabTextProps> = ({ text }) => {
  const ctx = useContext(VocabPopupContext);
  if (!ctx || !ctx.regex || !text || !HAS_CYRILLIC_RE.test(text)) {
    return <>{text}</>;
  }

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  ctx.regex.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = ctx.regex.exec(text)) !== null) {
    const matchedStr = match[0];
    const entry = ctx.lookupMap.get(matchedStr.toLowerCase());
    if (!entry) continue;

    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const accentHex = getEntryAccentHex(entry.pos, entry.gender);
    nodes.push(
      <span
        key={`${match.index}-${matchedStr}`}
        role="button"
        tabIndex={0}
        title={`${entry.mk} — ${entry.idMeaning}`}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          ctx.openEntry(entry);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            e.preventDefault();
            ctx.openEntry(entry);
          }
        }}
        className="inline underline decoration-dotted decoration-2 underline-offset-[3px] font-semibold text-inherit hover:bg-sky-500/15 dark:hover:bg-sky-400/20 rounded-xs px-0.5 -mx-0.5 transition cursor-pointer"
        style={{ textDecorationColor: `${accentHex}CC` }}
      >
        {matchedStr}
      </span>
    );

    lastIndex = match.index + matchedStr.length;
  }

  if (lastIndex === 0) return <>{text}</>;
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
};
