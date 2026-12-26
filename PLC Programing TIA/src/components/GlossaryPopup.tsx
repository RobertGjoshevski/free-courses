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
 * Explicit alias map connecting PLC & Siemens TIA Portal acronyms and phrases
 * used across lessons and simulators to their exact Glossary entry.
 */
const RAW_ALIASES: { aliases: string[]; termPrefix: string; caseSensitive?: boolean }[] = [
  // Hardware
  { aliases: ['Scan Cycle', 'Scan Cycles', 'scan cycle', 'scan cycles'], termPrefix: 'Scan Cycle' },
  { aliases: ['Process Image', 'PII / PIQ', 'PII', 'PIQ'], termPrefix: 'PII / PIQ (', caseSensitive: true },
  { aliases: ['Watchdog Timer', 'Watchdog'], termPrefix: 'Watchdog Timer' },
  { aliases: ['Retentive Memory', 'Retentive', 'Remanent'], termPrefix: 'Retentive Memory' },
  { aliases: ['S7-1200 / S7-1500', 'S7-1200', 'S7-1500'], termPrefix: 'S7-1200 / S7-1500', caseSensitive: true },
  { aliases: ['ET 200SP', 'ET200SP'], termPrefix: 'ET 200SP', caseSensitive: true },
  { aliases: ['PNP vs NPN', 'PNP', 'NPN'], termPrefix: 'PNP vs NPN', caseSensitive: true },
  { aliases: ['Sourcing vs Sinking', 'Sourcing', 'Sinking'], termPrefix: 'PNP vs NPN' },
  { aliases: ['MLFB'], termPrefix: 'MLFB (', caseSensitive: true },
  { aliases: ['HW_ID', 'LADDR'], termPrefix: 'HW_ID (', caseSensitive: true },
  { aliases: ['System & Clock Memory', 'Clock Memory', 'FirstScan'], termPrefix: 'System & Clock Memory' },

  // Programming
  { aliases: ['Ladder Logic'], termPrefix: 'LAD (' },
  { aliases: ['LAD'], termPrefix: 'LAD (', caseSensitive: true },
  { aliases: ['Structured Control Language', 'Structured Text'], termPrefix: 'SCL (' },
  { aliases: ['SCL'], termPrefix: 'SCL (', caseSensitive: true },
  { aliases: ['Function Block Diagram'], termPrefix: 'FBD (' },
  { aliases: ['FBD'], termPrefix: 'FBD (', caseSensitive: true },
  { aliases: ['S7-GRAPH', 'GRAPH'], termPrefix: 'S7-GRAPH', caseSensitive: true },
  { aliases: ['OB1'], termPrefix: 'OB1 (', caseSensitive: true },
  { aliases: ['Cyclic Interrupt', 'OB30'], termPrefix: 'OB30 (', caseSensitive: true },
  { aliases: ['Startup OB', 'OB100'], termPrefix: 'OB100 (', caseSensitive: true },
  { aliases: ['FC', 'FCs'], termPrefix: 'FC (', caseSensitive: true },
  { aliases: ['Function Block', 'Function Blocks'], termPrefix: 'FB (' },
  { aliases: ['FB', 'FBs'], termPrefix: 'FB (', caseSensitive: true },
  { aliases: ['Data Block', 'Data Blocks'], termPrefix: 'DB (' },
  { aliases: ['DB', 'DBs'], termPrefix: 'DB (', caseSensitive: true },
  { aliases: ['Instance DB', 'Instance DBs', 'Multi-Instance', 'Multi-Instances', 'iDB'], termPrefix: 'Instance DB & Multi-Instance' },
  { aliases: ['Optimized Block Access', 'Optimized DB'], termPrefix: 'Optimized Block Access' },
  { aliases: ['PLC Data Type', 'UDT', 'UDTs'], termPrefix: 'UDT (', caseSensitive: true },
  { aliases: ['IEC Timers', 'TON', 'TOF', 'TP'], termPrefix: 'TON / TOF / TP', caseSensitive: true },
  { aliases: ['IEC Counters', 'CTU', 'CTD', 'CTUD'], termPrefix: 'CTU / CTD', caseSensitive: true },
  { aliases: ['Edge Detection', 'P_TRIG', 'N_TRIG'], termPrefix: 'P_TRIG / N_TRIG', caseSensitive: true },
  { aliases: ['Double-Coil Syndrome', 'Double-Coil', 'Double Coil'], termPrefix: 'Double-Coil Syndrome' },
  { aliases: ['Latching Circuit', 'Seal-In', 'seal-in'], termPrefix: 'Seal-In (' },
  { aliases: ['Temp vs Static', 'Static Variables', 'Temp Variables'], termPrefix: 'Temp vs Static Variables' },

  // TIA Portal
  { aliases: ['TIA Portal', 'Project Tree'], termPrefix: 'TIA Portal & Project Tree' },
  { aliases: ['Cross-Reference', 'Cross-References', 'Cross Reference'], termPrefix: 'Cross-Reference (F11)' },
  { aliases: ['Call Structure', 'Call Environment'], termPrefix: 'Call Structure & Call Environment' },
  { aliases: ['Watch Table', 'Watch Tables'], termPrefix: 'Watch Table' },
  { aliases: ['Force Table', 'Force Tables'], termPrefix: 'Force Table' },
  { aliases: ['Snapshot of Actual Values', 'DB Snapshot', 'Snapshot', 'Snapshots'], termPrefix: 'Snapshot of Actual Values' },
  { aliases: ['Reinitialization', 'Reinitialize', 'reinitialization'], termPrefix: 'Reinitialization' },
  { aliases: ['Memory Reserve', 'Download Without Reinit', 'Download without reinitialization'], termPrefix: 'Memory Reserve (' },
  { aliases: ['PLCSIM', 'S7-PLCSIM'], termPrefix: 'PLCSIM', caseSensitive: true },
  { aliases: ['Archive (.zap)', '.zap'], termPrefix: 'Archive (.zap)' },

  // Networking
  { aliases: ['PROFINET Device Name', 'DCP'], termPrefix: 'PROFINET Device Name & DCP', caseSensitive: true },
  { aliases: ['PROFINET'], termPrefix: 'PROFINET', caseSensitive: true },
  { aliases: ['GSDML File', 'GSDML'], termPrefix: 'GSDML File', caseSensitive: true },
  { aliases: ['MRP Ring', 'MRP'], termPrefix: 'MRP Ring', caseSensitive: true },
  { aliases: ['IO-Link'], termPrefix: 'IO-Link' },
  { aliases: ['OPC UA'], termPrefix: 'OPC UA', caseSensitive: true },
  { aliases: ['Modbus TCP', 'MB_CLIENT', 'MB_SERVER'], termPrefix: 'Modbus TCP' },

  // Diagnostics
  { aliases: ['Diagnostics Buffer', 'Diagnostic Buffer'], termPrefix: 'Diagnostics Buffer' },
  { aliases: ['MAINT', 'BF', 'SF'], termPrefix: 'BF / SF / ERROR / MAINT', caseSensitive: true },
  { aliases: ['TIA Traces', 'TIA Trace'], termPrefix: 'TIA Traces' },
  { aliases: ['Offline/Online Compare', 'Online/Offline Compare'], termPrefix: 'Offline/Online Compare' },
  { aliases: ['NORM_X', 'SCALE_X'], termPrefix: 'NORM_X & SCALE_X', caseSensitive: true },
  { aliases: ['0–27648', '0-27648', '27648'], termPrefix: '0–27648 (' },
  { aliases: ['PID_Compact'], termPrefix: 'PID_Compact', caseSensitive: true },

  // Safety & HMI
  { aliases: ['WinCC HMI', 'WinCC', 'Faceplate', 'Faceplates'], termPrefix: 'WinCC HMI & Faceplate' },
  { aliases: ['Telegram 1', 'SINAMICS', 'STW1', 'SINA_SPEED'], termPrefix: 'SINAMICS Telegram 1', caseSensitive: true },
  { aliases: ['Fail-Safe PLC', 'F-CPU', 'F-PLC'], termPrefix: 'F-CPU (', caseSensitive: true },
  { aliases: ['PROFIsafe'], termPrefix: 'PROFIsafe' },
  { aliases: ['Dual-Channel Evaluation', '1oo2'], termPrefix: '1oo2 (' },
  { aliases: ['Passivation', 'passivation', 'ACK_GL', 'ACK_REI'], termPrefix: 'Passivation & ACK_GL' },
  { aliases: ['21 CFR Part 11', 'Change Control', 'GMP'], termPrefix: 'GMP / 21 CFR Part 11', caseSensitive: true },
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

// Single fast master regex (longest aliases first) with clean word-like boundaries for Latin & Cyrillic text
const COMBINED_REGEX = new RegExp(
  `(?<![A-Za-z0-9_\\u0400-\\u04FF])(${MATCHERS.map((m) => escapeRegex(m.pattern)).join('|')})(?![A-Za-z0-9_\\u0400-\\u04FF])`,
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
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300">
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
                  className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {t('popupOpenFull')} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => setActiveTermIndex(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-cyan-500 hover:opacity-90 text-white dark:text-slate-950 text-xs font-extrabold cursor-pointer transition"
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
 * Automatically highlights Siemens TIA Portal & PLC acronyms and key terms inside
 * any text string so learners can tap/click them to open the PLC Glossary popup.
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
        className="inline underline decoration-dotted decoration-cyan-500/80 dark:decoration-cyan-400/80 decoration-2 underline-offset-[3px] font-semibold text-inherit hover:bg-cyan-500/15 dark:hover:bg-cyan-400/20 rounded-xs px-0.5 -mx-0.5 transition cursor-pointer"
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
