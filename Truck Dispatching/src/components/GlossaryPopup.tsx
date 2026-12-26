import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { BookOpen, X, ArrowRight } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { GLOSSARY_TERMS_MK } from '../data/mk/glossary.mk';
import { GlossaryTerm } from '../types/course';
import { useLanguage } from '../i18n/LanguageContext';

interface GlossaryPopupContextValue {
  openTermIndex: (index: number) => void;
}

const GlossaryPopupContext = createContext<GlossaryPopupContextValue | null>(null);

interface TermMatcher {
  pattern: string;
  caseSensitive: boolean;
  termIndex: number;
}

function findTermIndex(prefix: string): number {
  return GLOSSARY_TERMS.findIndex((g) => g.term.toLowerCase().startsWith(prefix.toLowerCase()));
}

/**
 * Explicit alias map connecting short beginner acronyms & phrases used across
 * lessons and labs to their full Freight Glossary entry.
 */
const RAW_ALIASES: { aliases: string[]; termPrefix: string; caseSensitive?: boolean }[] = [
  { aliases: ['Rate Confirmation', 'Rate Confirmations', 'Rate Con', 'Rate Cons'], termPrefix: 'Rate Confirmation' },
  { aliases: ['Split Sleeper Berth', 'Split Sleeper'], termPrefix: 'Split Sleeper Berth' },
  { aliases: ['Load-to-Truck Ratio', 'LTR'], termPrefix: 'Load-to-Truck Ratio', caseSensitive: true },
  { aliases: ['Double-Brokering', 'Double Brokering'], termPrefix: 'Double Brokering' },
  { aliases: ['Bill of Lading'], termPrefix: 'BOL (' },
  { aliases: ['BOL', 'BOLs'], termPrefix: 'BOL (', caseSensitive: true },
  { aliases: ['Proof of Delivery'], termPrefix: 'POD (' },
  { aliases: ['POD', 'PODs'], termPrefix: 'POD (', caseSensitive: true },
  { aliases: ['Hours of Service'], termPrefix: 'HOS (' },
  { aliases: ['HOS'], termPrefix: 'HOS (', caseSensitive: true },
  { aliases: ['Electronic Logging Device'], termPrefix: 'ELD (' },
  { aliases: ['ELD', 'ELDs'], termPrefix: 'ELD (', caseSensitive: true },
  { aliases: ['Power of Attorney'], termPrefix: 'POA (' },
  { aliases: ['POA'], termPrefix: 'POA (', caseSensitive: true },
  { aliases: ['MC#', 'MC/DOT', 'USDOT', 'MC', 'DOT'], termPrefix: 'MC Number & USDOT', caseSensitive: true },
  { aliases: ['DAT RateView', 'DAT One', 'DAT'], termPrefix: 'DAT (', caseSensitive: true },
  { aliases: ['Truckstop.com', 'Truckstop'], termPrefix: 'Truckstop' },
  { aliases: ['AscendTMS', 'TMS'], termPrefix: 'TMS (', caseSensitive: true },
  { aliases: ['FMCSA'], termPrefix: 'FMCSA', caseSensitive: true },
  { aliases: ['SAFER'], termPrefix: 'SAFER', caseSensitive: true },
  { aliases: ['3PL', '3PLs'], termPrefix: '3PL', caseSensitive: true },
  { aliases: ['OTR'], termPrefix: 'OTR', caseSensitive: true },
  { aliases: ['GVWR', 'GVW'], termPrefix: 'GVW', caseSensitive: true },
  { aliases: ['QuickPay'], termPrefix: 'QuickPay' },
  { aliases: ['UCR'], termPrefix: 'UCR', caseSensitive: true },
  { aliases: ['CARB'], termPrefix: 'CARB', caseSensitive: true },
  { aliases: ['LTL'], termPrefix: 'LTL', caseSensitive: true },
  { aliases: ['W-9'], termPrefix: 'W-9', caseSensitive: true },
  { aliases: ['True RPM', 'True-RPM', 'RPM'], termPrefix: 'RPM (', caseSensitive: true },
  { aliases: ['CPM'], termPrefix: 'CPM (', caseSensitive: true },
  { aliases: ['Deadhead', 'DH-O', 'DH-D', 'DH'], termPrefix: 'Deadhead (DH)', caseSensitive: true },
  { aliases: ['deadhead', 'deadheads'], termPrefix: 'Deadhead (DH)' },
  { aliases: ['Detention', 'detention'], termPrefix: 'Detention' },
  { aliases: ['Layover', 'layover'], termPrefix: 'Layover' },
  { aliases: ['TONU'], termPrefix: 'TONU', caseSensitive: true },
  { aliases: ['Lumper Fee', 'Lumper', 'lumper'], termPrefix: 'Lumper Fee' },
  { aliases: ['Accessorials', 'accessorials', 'Accessorial', 'accessorial'], termPrefix: 'Accessorials' },
  { aliases: ['Linehaul', 'linehaul'], termPrefix: 'Linehaul' },
  { aliases: ['Headhaul', 'headhaul', 'Backhaul', 'backhaul'], termPrefix: 'Headhaul vs. Backhaul' },
  { aliases: ['Dead Zone', 'Dead Zones', 'dead zone', 'dead zones', 'Dead-Zone'], termPrefix: 'Dead Zone' },
  { aliases: ['Tri-Haul', 'tri-haul'], termPrefix: 'Tri-Haul' },
  { aliases: ['BOC-3'], termPrefix: 'BOC-3', caseSensitive: true },
  { aliases: ['IFTA'], termPrefix: 'IFTA', caseSensitive: true },
  { aliases: ['COI'], termPrefix: 'COI', caseSensitive: true },
  { aliases: ['Factoring', 'factoring'], termPrefix: 'Factoring' },
  { aliases: ['NOA'], termPrefix: 'NOA', caseSensitive: true },
  { aliases: ['Drop & Hook', 'Live Load', 'live load'], termPrefix: 'Drop & Hook' },
  { aliases: ['FCFS'], termPrefix: 'FCFS', caseSensitive: true },
  { aliases: ['Power Only'], termPrefix: 'Power Only' },
  { aliases: ['TWIC'], termPrefix: 'TWIC', caseSensitive: true },
  { aliases: ['OS&D'], termPrefix: 'OS&D', caseSensitive: true },
  { aliases: ['Carrier Packet', 'RMIS', 'Highway'], termPrefix: 'Carrier Packet / RMIS' },
  { aliases: ['MacroPoint', 'Project44', 'FourKites'], termPrefix: 'MacroPoint / Project44' },
  { aliases: ['CAT Scale'], termPrefix: 'CAT Scale' },
];

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const MATCHERS: TermMatcher[] = RAW_ALIASES.flatMap((group) => {
  const idx = findTermIndex(group.termPrefix);
  if (idx < 0) return [];
  return group.aliases.map((alias) => ({
    pattern: alias,
    caseSensitive: Boolean(group.caseSensitive),
    termIndex: idx,
  }));
}).sort((a, b) => b.pattern.length - a.pattern.length);

// Build a single fast master regex (longest aliases first) with clean word-like boundaries
const COMBINED_REGEX = new RegExp(
  `(?<![A-Za-z0-9])(${MATCHERS.map((m) => escapeRegex(m.pattern)).join('|')})(?![A-Za-z0-9])`,
  'gi'
);

const LOOKUP_EXACT = new Map<string, number>();
const LOOKUP_LOWER = new Map<string, number>();
for (const m of MATCHERS) {
  if (m.caseSensitive) {
    if (!LOOKUP_EXACT.has(m.pattern)) LOOKUP_EXACT.set(m.pattern, m.termIndex);
  } else {
    const low = m.pattern.toLowerCase();
    if (!LOOKUP_LOWER.has(low)) LOOKUP_LOWER.set(low, m.termIndex);
  }
}

function resolveMatchedTermIndex(matchedText: string): number | null {
  const exactIdx = LOOKUP_EXACT.get(matchedText);
  if (exactIdx !== undefined) return exactIdx;
  const lowerIdx = LOOKUP_LOWER.get(matchedText.toLowerCase());
  if (lowerIdx !== undefined) return lowerIdx;
  return null;
}

interface GlossaryProviderProps {
  children: React.ReactNode;
  onOpenFullGlossary?: () => void;
}

export const GlossaryProvider: React.FC<GlossaryProviderProps> = ({
  children,
  onOpenFullGlossary,
}) => {
  const { lang, t } = useLanguage();
  const [activeTermIndex, setActiveTermIndex] = useState<number | null>(null);
  const activeList = lang === 'mk' ? GLOSSARY_TERMS_MK : GLOSSARY_TERMS;
  const activeTerm: GlossaryTerm | null =
    activeTermIndex !== null ? activeList[activeTermIndex] || GLOSSARY_TERMS[activeTermIndex] || null : null;

  useEffect(() => {
    if (activeTermIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTermIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTermIndex]);

  const value = useMemo<GlossaryPopupContextValue>(
    () => ({
      openTermIndex: (index) => setActiveTermIndex(index),
    }),
    []
  );

  return (
    <GlossaryPopupContext.Provider value={value}>
      {children}

      {/* Glossary Definition Popup Modal (Bottom Sheet on Mobile, Centered Dialog on Desktop) */}
      {activeTerm && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="glossary-popup-title"
          onClick={() => setActiveTermIndex(null)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle Visual */}
            <div className="sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto -mt-1 mb-1" />

            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300">
                  <BookOpen className="w-3 h-3" />
                  {t('popupCategoryPrefix')} · {activeTerm.category}
                </div>
                <h3
                  id="glossary-popup-title"
                  className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug"
                >
                  {activeTerm.term}
                </h3>
                {activeTerm.aka && (
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t('akaLabel')} {activeTerm.aka}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveTermIndex(null)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shrink-0"
                aria-label="Close definition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeTerm.definition}
            </p>

            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="text-emerald-700 dark:text-emerald-400">{t('popupExample')} </strong>
              {activeTerm.example}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              {onOpenFullGlossary ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTermIndex(null);
                    onOpenFullGlossary();
                  }}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {t('popupOpenFull')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => setActiveTermIndex(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-500 hover:opacity-90 text-white text-xs font-extrabold cursor-pointer transition"
              >
                {t('popupGotIt')}
              </button>
            </div>
          </div>
        </div>
      )}
    </GlossaryPopupContext.Provider>
  );
};

interface GlossaryTextProps {
  text: string;
}

/**
 * Automatically highlights beginner freight acronyms and short terms inside any
 * text string so users can tap/click them to open the Freight Glossary popup.
 */
export const GlossaryText: React.FC<GlossaryTextProps> = ({ text }) => {
  const ctx = useContext(GlossaryPopupContext);
  if (!ctx || !text) return <>{text}</>;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  COMBINED_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = COMBINED_REGEX.exec(text)) !== null) {
    const matchedStr = match[0];
    const termIdx = resolveMatchedTermIndex(matchedStr);
    if (termIdx === null) continue;
    const term = GLOSSARY_TERMS[termIdx];

    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${match.index}-${matchedStr}`;
    nodes.push(
      <span
        key={key}
        role="button"
        tabIndex={0}
        title={term.term}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          ctx.openTermIndex(termIdx);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            e.preventDefault();
            ctx.openTermIndex(termIdx);
          }
        }}
        className="inline underline decoration-dotted decoration-sky-500/80 dark:decoration-sky-400/80 decoration-2 underline-offset-[3px] font-semibold text-inherit hover:bg-sky-500/15 dark:hover:bg-sky-400/20 rounded-xs px-0.5 -mx-0.5 transition cursor-pointer"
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
