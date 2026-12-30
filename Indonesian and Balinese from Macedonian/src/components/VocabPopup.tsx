import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { BookOpen, X, ArrowRight, Star, Volume2, MapPin, ShieldCheck, AlertTriangle } from 'lucide-react';
import { CourseDisplayPrefs, VocabEntry } from '../types/course';
import {
  POS_META,
  REGISTER_META,
  VOCAB_CATEGORY_MAP,
  getEntryAccentHex,
} from '../data/vocabCategories';
import { useIndonesianVoice } from '../utils/speech';

interface VocabPopupContextValue {
  openEntry: (entry: VocabEntry) => void;
  regex: RegExp | null;
  lookupMap: Map<string, VocabEntry>;
}

const VocabPopupContext = createContext<VocabPopupContextValue | null>(null);

const HAS_LATIN_RE = /[A-Za-z]/;
const HAS_CYRILLIC_RE = /[\u0400-\u04FF]/;
const EDGE_PUNCT_RE = /^[\s.,!?;:"'()[\]{}«»„“—–-]+|[\s.,!?;:"'()[\]{}«»„“—–-]+$/g;

// Avoid underlining ultra-common short fillers or generic English tokens inside Macedonian prose
const IGNORED_SHORT_TOKENS = new Set<string>([
  'ini', 'itu', 'dan', 'ada', 'apa', 'aja', 'gak', 'nya', 'kan', 'yah', 'nah',
  'lah', 'deh', 'kok', 'pun', 'tak', 'yuk', 'oke', 'sip', 'bro', 'sis', 'pak',
  'ibu', 'bli', 'gek', 'gus', 'via', 'pro', 'tip', 'app', 'id', 'mk', 'pdf',
  'sms', 'map', 'gps', 'atm', 'sim', 'tax', 'the', 'and', 'for', 'not', 'but',
  'all', 'are', 'you', 'one', 'two', 'yes', 'non', 'off', 'min', 'max', 'per',
  'km', 'kg', 'ml', 'rp', 'idr', 'mkd', 'eur', 'usd',
]);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeToken(raw: string): string {
  return raw
    .replace(/\([^)]*\)/g, '')
    .replace(EDGE_PUNCT_RE, '')
    .trim();
}

function splitCandidateVariants(raw: string): string[] {
  const parts = raw.split(/\s*\/\s*/);
  const out: string[] = [];
  for (const part of parts) {
    const cleaned = normalizeToken(part);
    if (cleaned) out.push(cleaned);
  }
  return out;
}

function buildMatcher(
  vocab: VocabEntry[],
  showAdult: boolean
): { regex: RegExp | null; lookupMap: Map<string, VocabEntry> } {
  const lookupMap = new Map<string, VocabEntry>();

  for (const entry of vocab) {
    if (!showAdult && (entry.isAdult || entry.category === 'kasar-adult')) {
      continue;
    }

    const rawCandidates = [
      entry.idText,
      entry.baliDenpasar,
      ...(entry.baliBuleleng ? [entry.baliBuleleng] : []),
      ...(entry.baliAlus ? [entry.baliAlus] : []),
      ...(entry.popupAliases || []),
    ];

    for (const raw of rawCandidates) {
      for (const cleaned of splitCandidateVariants(raw)) {
        // Ignore very short tokens (< 3 chars) and noisy fillers
        if (cleaned.length < 3 || cleaned.length > 40) continue;
        if (!HAS_LATIN_RE.test(cleaned) || HAS_CYRILLIC_RE.test(cleaned)) continue;
        const key = cleaned.toLowerCase();
        if (IGNORED_SHORT_TOKENS.has(key)) continue;
        if (!lookupMap.has(key)) {
          lookupMap.set(key, entry);
        }
      }
    }
  }

  const patterns = Array.from(lookupMap.keys()).sort((a, b) => b.length - a.length);
  if (patterns.length === 0) {
    return { regex: null, lookupMap };
  }

  const regex = new RegExp(`(?<![A-Za-z0-9])(${patterns.map(escapeRegex).join('|')})(?![A-Za-z0-9])`, 'gi');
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
  const { available: hasIdVoice, speak } = useIndonesianVoice();

  const { regex, lookupMap } = useMemo(
    () => buildMatcher(vocab, prefs.showAdult),
    [vocab, prefs.showAdult]
  );

  useEffect(() => {
    if (!activeEntry) return;
    if (!prefs.showAdult && (activeEntry.isAdult || activeEntry.category === 'kasar-adult')) {
      setActiveEntry(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEntry(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEntry, prefs.showAdult]);

  const contextValue = useMemo<VocabPopupContextValue>(
    () => ({
      openEntry: (entry) => {
        if (!prefs.showAdult && (entry.isAdult || entry.category === 'kasar-adult')) return;
        setActiveEntry(entry);
      },
      regex,
      lookupMap,
    }),
    [regex, lookupMap, prefs.showAdult]
  );

  const catMeta = activeEntry ? VOCAB_CATEGORY_MAP[activeEntry.category] : null;
  const posMeta = activeEntry ? POS_META[activeEntry.pos] : null;
  const regMeta = activeEntry ? REGISTER_META[activeEntry.register] : null;
  const accentHex = activeEntry ? getEntryAccentHex(activeEntry.register) : '#0EA5E9';
  const isStarred = activeEntry ? starredVocab.includes(activeEntry.id) : false;

  return (
    <VocabPopupContext.Provider value={contextValue}>
      {children}

      {/* Bottom sheet on mobile / centered modal on desktop */}
      {activeEntry && catMeta && posMeta && regMeta && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vocab-popup-title"
          onClick={() => setActiveEntry(null)}
        >
          <div
            className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-4 max-h-[88vh] overflow-y-auto"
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
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${regMeta.badgeClass}`}>
                  {regMeta.shortLabel}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${posMeta.badgeClass}`}>
                  {posMeta.label}
                </span>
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
                  aria-label={isStarred ? 'Тргни од омилени' : 'Додај во омилени'}
                  title={isStarred ? 'Тргни од омилени' : 'Додај во омилени'}
                >
                  <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveEntry(null)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Затвори"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Macedonian Meaning */}
            <div>
              <h3
                id="vocab-popup-title"
                className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight"
              >
                {activeEntry.mk}
              </h3>
              {activeEntry.isAdult && (
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-[11px] font-bold">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Само за друштво — НЕ пред родители!
                </div>
              )}
            </div>

            {/* Side-by-side Bahasa Indonesia + Basa Bali */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Bahasa Indonesia */}
              <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    🇮🇩 Bahasa Indonesia
                  </span>
                  {hasIdVoice && (
                    <button
                      type="button"
                      onClick={() => speak(activeEntry.idText)}
                      className="px-2 py-1 rounded-lg bg-amber-200/70 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 text-[11px] font-bold inline-flex items-center gap-1 hover:opacity-90 transition cursor-pointer shrink-0"
                      title="Слушни изговор (id-ID)"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Слушни
                    </button>
                  )}
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                  {activeEntry.idText}
                </div>
                {prefs.showPhonetic && (
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    /{activeEntry.idPhonetic}/
                  </div>
                )}
              </div>

              {/* Basa Bali */}
              <div className="p-3.5 rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    🌺 Basa Bali (Денпасар)
                  </span>
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                  {activeEntry.baliDenpasar}
                </div>
                {prefs.showPhonetic && (
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    /{activeEntry.baliPhonetic}/
                  </div>
                )}

                {/* Buleleng variant */}
                {activeEntry.dialectDiff && activeEntry.baliBuleleng && prefs.showDialectNotes && (
                  <div className="mt-2 pt-2 border-t border-sky-200/70 dark:border-sky-800/60 text-xs">
                    <div className="inline-flex items-center gap-1 font-extrabold text-indigo-700 dark:text-indigo-300">
                      <MapPin className="w-3 h-3" /> Булеленг: {activeEntry.baliBuleleng}
                    </div>
                    {prefs.showPhonetic && activeEntry.baliBulelengPhonetic && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        /{activeEntry.baliBulelengPhonetic}/
                      </div>
                    )}
                  </div>
                )}

                {/* Alus polite line */}
                {activeEntry.baliAlus && (
                  <div className="mt-2 pt-2 border-t border-sky-200/70 dark:border-sky-800/60 text-xs">
                    <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="w-3 h-3" /> Alus: {activeEntry.baliAlus}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {!hasIdVoice && (
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                Гласот <span className="font-mono">id-ID</span> не е достапен на овој уред — користете ја македонската фонетика погоре.
              </p>
            )}

            {/* Example Sentence */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Пример реченица
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                🇲🇰 {activeEntry.exampleMk}
              </div>
              <div className="text-xs text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2">
                <span>
                  <strong className="text-amber-700 dark:text-amber-400">ID:</strong> {activeEntry.exampleId}
                </span>
                {hasIdVoice && (
                  <button
                    type="button"
                    onClick={() => speak(activeEntry.exampleId)}
                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-amber-600 dark:text-amber-400 cursor-pointer shrink-0"
                    title="Слушни пример (id-ID)"
                    aria-label="Слушни пример реченица"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="text-xs text-slate-700 dark:text-slate-200">
                <strong className="text-sky-700 dark:text-sky-400">Bali:</strong> {activeEntry.exampleBali}
              </div>
              {activeEntry.exampleBaliBuleleng && prefs.showDialectNotes && (
                <div className="text-xs text-indigo-700 dark:text-indigo-300">
                  <strong>📍 Булеленг:</strong> {activeEntry.exampleBaliBuleleng}
                </div>
              )}
            </div>

            {/* Optional Note */}
            {activeEntry.noteMk && (
              <div className="p-3 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/60 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong className="text-violet-700 dark:text-violet-300">Забелешка:</strong> {activeEntry.noteMk}
              </div>
            )}

            {/* Footer actions */}
            <div className="flex items-center justify-between gap-2 pt-1">
              {onOpenInDictionary ? (
                <button
                  type="button"
                  onClick={() => {
                    const q = activeEntry.idText;
                    setActiveEntry(null);
                    onOpenInDictionary(q);
                  }}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Отвори во Речник <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => setActiveEntry(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-500 hover:opacity-90 text-white dark:text-slate-950 text-xs font-extrabold cursor-pointer transition"
              >
                Разбрано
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
  className?: string;
}

export const VocabText: React.FC<VocabTextProps> = ({ text, className }) => {
  const ctx = useContext(VocabPopupContext);

  const nodes = useMemo(() => {
    if (!ctx || !ctx.regex || !text) return text;

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    const regex = new RegExp(ctx.regex.source, ctx.regex.flags);
    let match: RegExpExecArray | null;
    let keyIdx = 0;

    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const matched = match[0];
      if (start > lastIndex) {
        parts.push(text.slice(lastIndex, start));
      }

      const entry = ctx.lookupMap.get(matched.toLowerCase());
      if (entry) {
        parts.push(
          <button
            key={`${entry.id}-${keyIdx++}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              ctx.openEntry(entry);
            }}
            className="inline font-semibold underline decoration-dotted decoration-sky-500/80 underline-offset-2 hover:text-sky-600 dark:hover:text-sky-300 hover:decoration-solid cursor-pointer transition-colors"
            title={`${entry.mk} — кликни за ID + Bali`}
          >
            {matched}
          </button>
        );
      } else {
        parts.push(matched);
      }

      lastIndex = start + matched.length;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  }, [ctx, text]);

  return <span className={className}>{nodes}</span>;
};
