import React, { useState } from 'react';
import {
  FileText,
  BookOpen,
  Search,
  Copy,
  Check,
  Printer,
  Download,
  Upload,
  Trash2,
  Settings,
} from 'lucide-react';
import { CHEAT_SHEETS } from '../data/cheatSheets';
import { GLOSSARY_TERMS } from '../data/glossary';

export const CheatSheetsView: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-amber-500" />
            Cheat Sheets, Scripts & Templates Vault
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Copy-paste broker scripts, audit checklists, and HOS quick cards ready for your real dispatch desk.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow cursor-pointer"
        >
          <Printer className="w-4 h-4" /> Print / Save PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CHEAT_SHEETS.map((sheet) => (
          <div
            key={sheet.id}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-4"
            style={{ borderTopWidth: '4px', borderTopColor: sheet.colorHex }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: sheet.colorHex }}
                >
                  {sheet.badge}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">{sheet.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{sheet.subtitle}</p>
              </div>
            </div>

            <div className="space-y-4">
              {sheet.sections.map((sec, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {sec.heading}
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {sec.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="font-bold" style={{ color: sheet.colorHex }}>
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {sec.codeBlock && (
                    <div className="relative rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs font-mono whitespace-pre-wrap leading-relaxed border border-slate-700">
                      <button
                        type="button"
                        onClick={() => handleCopy(`${sheet.id}-${sIdx}`, sec.codeBlock!)}
                        className="no-print absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-sans font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === `${sheet.id}-${sIdx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                      <div className="pr-16">{sec.codeBlock}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const GlossaryView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const categories = ['All', 'Operations', 'Financial', 'Compliance', 'Equipment', 'Software', 'Negotiation'];

  const filtered = GLOSSARY_TERMS.filter((t) => {
    const matchesCat = category === 'All' || t.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.term.toLowerCase().includes(q) ||
      (t.aka && t.aka.toLowerCase().includes(q)) ||
      t.definition.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-sky-500" />
          Interactive US Freight Glossary ({GLOSSARY_TERMS.length} Terms)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Search any acronym or industry term and see a real-world dispatch example instantly.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms (e.g. TONU, HOS, Tri-Haul, NOA, Split Sleeper)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-sky-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                category === cat
                  ? 'bg-sky-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.term}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-2 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base">{item.term}</h3>
                {item.aka && <div className="text-[11px] text-slate-400">Also known as: {item.aka}</div>}
              </div>
              <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 shrink-0">
                {item.category}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.definition}</p>
            <div className="text-xs bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
              <strong className="text-emerald-600 dark:text-emerald-400">Example:</strong> {item.example}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface SettingsViewProps {
  studentName: string;
  onSetStudentName: (name: string) => void;
  onExportJSON: () => string;
  onImportJSON: (raw: string) => boolean;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  studentName,
  onSetStudentName,
  onExportJSON,
  onImportJSON,
  onResetProgress,
}) => {
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownload = () => {
    const blob = new Blob([onExportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `truck-dispatching-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Progress backup file downloaded!');
  };

  const handleImport = () => {
    const ok = onImportJSON(importText);
    setStatusMsg(ok ? 'Progress restored successfully!' : 'Invalid backup JSON—please check and try again.');
    if (ok) setImportText('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-slate-500" />
          Local Storage Progress & Backup
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Your completed lessons, quiz scores, personal notes, bookmarks, and certificate are automatically saved in your browser’s Local Storage—no login required!
        </p>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
            Student Name (for Certificate)
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => onSetStudentName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="text-sm font-bold text-slate-900 dark:text-white">Transfer Progress Between Devices</div>
          <p className="text-xs text-slate-500">
            Export your progress as a JSON file to keep a backup or restore it on another browser/computer.
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download Progress Backup (.json)
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Restore Backup (Paste exported JSON here)
          </label>
          <textarea
            rows={3}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"studentName": "...", "completedLessons": [...]}'
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs font-mono"
          />
          <button
            type="button"
            onClick={handleImport}
            disabled={!importText.trim()}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Restore Progress
          </button>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200 text-xs font-bold">
            {statusMsg}
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Reset All Course Progress
            </button>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800">
              <span className="text-xs font-bold text-rose-800 dark:text-rose-200">
                Are you sure? This clears all local lessons, quizzes, notes, and certificates.
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg('All progress has been reset.');
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
