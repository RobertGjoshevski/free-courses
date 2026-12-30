import React, { useState, useRef } from 'react';
import {
  Printer,
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  FileText,
  Volume2,
  Laugh,
  Lock,
  Unlock,
  MapPin,
  AlertTriangle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CheatSheet,
  CourseDisplayPrefs,
  CourseProgressState,
  JokeOrBanterItem,
  SoundGuideItem,
} from '../types/course';
import { useCourse } from '../context/CourseContext';
import { useIndonesianVoice } from '../utils/speech';

interface CheatSheetsViewProps {
  cheatSheets: CheatSheet[];
  soundGuide?: SoundGuideItem[];
  jokesBank?: JokeOrBanterItem[];
}

export const CheatSheetsView: React.FC<CheatSheetsViewProps> = ({
  cheatSheets,
  soundGuide = [],
  jokesBank = [],
}) => {
  const { prefs, updatePrefs } = useCourse();
  const { available: hasIdVoice, speak } = useIndonesianVoice();
  const [tab, setTab] = useState<'sheets' | 'sounds' | 'jokes'>('sheets');

  const visibleJokes = prefs.showAdult ? jokesBank : jokesBank.filter((j) => !j.isAdult);
  const hiddenJokesCount = jokesBank.length - visibleJokes.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="no-print flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Потсетници, Изговор и Шеги
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Брзи карти за печатење, разлики Денпасар ↔ Булеленг и автентичен локален хумор.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Printer className="w-4 h-4" /> Печати / PDF
        </button>
      </div>

      {/* Tabs */}
      <div className="no-print flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setTab('sheets')}
          className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border cursor-pointer ${
            tab === 'sheets'
              ? 'bg-amber-500 text-slate-950 border-amber-500'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          <FileText className="w-4 h-4" /> Потсетници ({cheatSheets.length})
        </button>
        {soundGuide.length > 0 && (
          <button
            type="button"
            onClick={() => setTab('sounds')}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border cursor-pointer ${
              tab === 'sounds'
                ? 'bg-sky-500 text-white border-sky-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Volume2 className="w-4 h-4" /> Водич за изговор ({soundGuide.length})
          </button>
        )}
        {jokesBank.length > 0 && (
          <button
            type="button"
            onClick={() => setTab('jokes')}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border cursor-pointer ${
              tab === 'jokes'
                ? 'bg-violet-500 text-white border-violet-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Laugh className="w-4 h-4" /> Шеги и задевање ({visibleJokes.length})
          </button>
        )}
      </div>

      {/* Tab 1: Cheat Sheets */}
      {tab === 'sheets' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 print-only-container">
          {cheatSheets.map((sheet) => {
            if (sheet.adultOnly && !prefs.showAdult) {
              return (
                <div
                  key={sheet.id}
                  className="rounded-3xl border-2 border-dashed border-red-300 dark:border-red-800/80 bg-red-50/70 dark:bg-red-950/25 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300 text-[10px] font-extrabold">
                      <Lock className="w-3 h-3" /> 18+ / Kasar
                    </span>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {sheet.title}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {sheet.subtitle} — скриено додека не го отклучиш 18+ режимот.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updatePrefs({ showAdult: true })}
                    className="self-start px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Unlock className="w-3.5 h-3.5" /> Отклучи 18+ / Kasar
                  </button>
                </div>
              );
            }

            return (
              <div
                key={sheet.id}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4 break-inside-avoid"
                style={{ borderTopWidth: '4px', borderTopColor: sheet.colorHex }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {sheet.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {sheet.subtitle}
                    </p>
                  </div>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-white shrink-0"
                    style={{ backgroundColor: sheet.colorHex }}
                  >
                    {sheet.badge}
                  </span>
                </div>

                <div className="space-y-4">
                  {sheet.sections.map((sec, idx) => {
                    if (sec.adultOnly && !prefs.showAdult) {
                      return (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl border border-dashed border-red-300 dark:border-red-800 bg-red-50/70 dark:bg-red-950/25 flex items-center justify-between gap-2"
                        >
                          <span className="text-xs font-bold text-red-700 dark:text-red-300 inline-flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5" /> {sec.heading} (18+ / Kasar)
                          </span>
                          <button
                            type="button"
                            onClick={() => updatePrefs({ showAdult: true })}
                            className="px-3 py-1 rounded-lg bg-red-600 text-white text-[11px] font-extrabold cursor-pointer shrink-0"
                          >
                            Отклучи
                          </button>
                        </div>
                      );
                    }

                    return (
                      <div key={idx} className="space-y-1.5">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {sec.heading}
                        </h3>
                        <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          {sec.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-slate-400">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        {sec.codeBlock && (
                          <pre className="p-3 rounded-xl bg-slate-950 text-slate-100 text-[11px] font-mono overflow-x-auto leading-relaxed mt-1">
                            <code>{sec.codeBlock}</code>
                          </pre>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Sound Guide */}
      {tab === 'sounds' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {soundGuide.map((item, idx) => (
            <div
              key={`${item.symbol}-${idx}`}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-mono text-lg font-extrabold flex items-center justify-center shrink-0">
                    {item.symbol}
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {item.name}
                    </div>
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      МК звук: {item.mkSound}
                    </div>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                    item.group === 'dialect'
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : item.group === 'tricky'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  }`}
                >
                  {item.group === 'dialect' ? 'Дијалект' : item.group === 'tricky' ? 'Внимание' : 'Лесно'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/60">
                  <div className="text-[10px] font-extrabold text-sky-700 dark:text-sky-400 uppercase">
                    🌺 Денпасар
                  </div>
                  <div className="text-slate-700 dark:text-slate-200 mt-0.5">{item.denpasarNote}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/60">
                  <div className="text-[10px] font-extrabold text-indigo-700 dark:text-indigo-400 uppercase inline-flex items-center gap-0.5">
                    <MapPin className="w-3 h-3" /> Булеленг
                  </div>
                  <div className="text-slate-700 dark:text-slate-200 mt-0.5">{item.bulelengNote}</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div>
                    <strong className="text-amber-700 dark:text-amber-400">ID:</strong> {item.exampleId} ·{' '}
                    <strong className="text-sky-700 dark:text-sky-400">Bali:</strong> {item.exampleBali}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">🇲🇰 {item.exampleMk}</div>
                </div>
                {hasIdVoice && (
                  <button
                    type="button"
                    onClick={() => speak(item.exampleId)}
                    className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 cursor-pointer"
                    aria-label="Слушни"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">{item.tipMk}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Jokes & Banter */}
      {tab === 'jokes' && (
        <div className="space-y-4">
          {!prefs.showAdult && hiddenJokesCount > 0 && (
            <div className="rounded-2xl border-2 border-dashed border-red-300 dark:border-red-800 bg-red-50/70 dark:bg-red-950/25 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-red-800 dark:text-red-300 font-bold inline-flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0" />
                {hiddenJokesCount} безобразни / 18+ шеги се скриени.
              </div>
              <button
                type="button"
                onClick={() => updatePrefs({ showAdult: true })}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5" /> Отклучи 18+ / Kasar
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleJokes.map((j) => (
              <div
                key={j.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-xs"
                style={{ borderTopWidth: '3px', borderTopColor: j.isAdult ? '#EF4444' : '#8B5CF6' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {j.titleMk}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 uppercase">
                      {j.region === 'buleleng'
                        ? '📍 Булеленг'
                        : j.region === 'denpasar'
                        ? 'Денпасар'
                        : j.region === 'id'
                        ? 'ID'
                        : 'ID+Bali'}
                    </span>
                    {j.isAdult && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300">
                        18+
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300">{j.setupMk}</p>

                <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span>
                      <strong className="text-amber-700 dark:text-amber-400">ID:</strong> {j.lineId}
                    </span>
                    {hasIdVoice && (
                      <button
                        type="button"
                        onClick={() => speak(j.lineId)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer shrink-0"
                        aria-label="Слушни"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div>
                    <strong className="text-sky-700 dark:text-sky-400">Bali:</strong> {j.lineBali}
                  </div>
                  {j.lineBaliBuleleng && (
                    <div className="text-indigo-700 dark:text-indigo-300 font-semibold">
                      📍 Булеленг: {j.lineBaliBuleleng}
                    </div>
                  )}
                </div>

                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  👉 {j.punchlineMk}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                  {j.meaningNoteMk}
                </p>
                {j.isAdult && (
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 dark:text-red-400">
                    <AlertTriangle className="w-3 h-3" /> Само за друштво — НЕ пред родители!
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface SettingsViewProps {
  studentName: string;
  progress: CourseProgressState;
  prefs: CourseDisplayPrefs;
  onUpdatePrefs: (patch: Partial<CourseDisplayPrefs>) => void;
  onSetStudentName: (name: string) => void;
  onExportJSON: () => string;
  onImportJSON: (json: string) => boolean;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  studentName,
  progress,
  prefs,
  onUpdatePrefs,
  onSetStudentName,
  onExportJSON,
  onImportJSON,
  onResetProgress,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownload = () => {
    const blob = new Blob([onExportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `id-bali-mk-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ text: 'Резервната копија (JSON) е преземена.', ok: true });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJSON(String(reader.result || ''));
      setStatusMsg(
        ok
          ? { text: 'Напредокот е успешно вратен од JSON датотека.', ok: true }
          : { text: 'Невалидна JSON датотека.', ok: false }
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Резервна копија и поставки
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Прилагоди приказ на јазици, 18+ / Kasar филтер и зачувај го напредокот.
        </p>
      </div>

      {/* Display preferences */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
          <SlidersHorizontal className="w-4 h-4 text-sky-500" /> Поставки за приказ
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Јазици во речникот и дијалозите
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'both', label: 'ID + Bali' },
                { id: 'id', label: 'Само ID' },
                { id: 'bali', label: 'Само Bali' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onUpdatePrefs({ displayMode: m.id })}
                className={`py-2 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer ${
                  prefs.displayMode === m.id
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer text-xs sm:text-sm font-semibold">
          <span>Македонска фонетика под зборовите</span>
          <input
            type="checkbox"
            checked={prefs.showPhonetic}
            onChange={(e) => onUpdatePrefs({ showPhonetic: e.target.checked })}
            className="accent-sky-600 w-4 h-4 cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer text-xs sm:text-sm font-semibold">
          <span>Разлики Булеленг ↔ Денпасар</span>
          <input
            type="checkbox"
            checked={prefs.showDialectNotes}
            onChange={(e) => onUpdatePrefs({ showDialectNotes: e.target.checked })}
            className="accent-indigo-600 w-4 h-4 cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-800/70 cursor-pointer text-xs sm:text-sm font-bold text-red-800 dark:text-red-300">
          <div>
            <div>18+ / Kasar содржина (пцовки и шеги)</div>
            <div className="text-[11px] font-medium text-red-600/80 dark:text-red-300/80">
              Исклучено стандардно. Вклучи само кога учиш уличен говор без родители.
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.showAdult}
            onChange={(e) => onUpdatePrefs({ showAdult: e.target.checked })}
            className="accent-red-600 w-4 h-4 cursor-pointer shrink-0"
          />
        </label>
      </div>

      {/* Student name */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-2 shadow-xs">
        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Име на ученик (за сертификат)
        </label>
        <input
          type="text"
          value={studentName}
          onChange={(e) => onSetStudentName(e.target.value)}
          placeholder="пр. Марко Петровски"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-sky-400"
        />
      </div>

      {/* Backup & Restore */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
          Локална резервна копија (JSON)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="font-extrabold text-base">{progress.completedLessons.length}</div>
            <div className="text-slate-500">Лекции</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="font-extrabold text-base">{progress.starredVocab.length}</div>
            <div className="text-slate-500">Омилени</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="font-extrabold text-base">{progress.masteredVocab.length}</div>
            <div className="text-slate-500">Совладани</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="font-extrabold text-base">
              {Object.values(progress.moduleQuizzes).filter((q) => q.passed).length}
            </div>
            <div className="text-slate-500">Значки</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Преземи JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-extrabold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Вчитај JSON
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleFileChange} className="hidden" />
        </div>

        {statusMsg && (
          <div
            className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
              statusMsg.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {statusMsg.text}
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="rounded-3xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/60 p-6 space-y-3">
        <h2 className="text-sm font-extrabold text-rose-800 dark:text-rose-300">
          Ресетирај го целиот напредок
        </h2>
        <p className="text-xs text-rose-700/90 dark:text-rose-300/80">
          Ова трајно ги брише завршените лекции, квизови, белешки, омилени и совладани зборови во овој прелистувач.
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-extrabold inline-flex items-center gap-1.5 hover:bg-rose-100 dark:hover:bg-rose-950/60 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Ресетирај напредок
          </button>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
                setStatusMsg({ text: 'Напредокот е ресетиран.', ok: true });
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Да, избриши сè
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              Откажи
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
