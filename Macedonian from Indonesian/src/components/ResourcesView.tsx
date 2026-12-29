import React, { useState, useRef } from 'react';
import {
  FileText,
  Copy,
  Check,
  Printer,
  Download,
  Upload,
  Trash2,
  Settings,
  Database,
} from 'lucide-react';
import { CheatSheet, CourseProgressState } from '../types/course';
import { STORAGE_KEY } from '../hooks/useCourseProgress';
import { VocabText } from './VocabPopup';

interface CheatSheetsViewProps {
  cheatSheets: CheatSheet[];
}

export const CheatSheetsView: React.FC<CheatSheetsViewProps> = ({ cheatSheets }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const formatSheetForCopy = (sheet: CheatSheet): string => {
    const lines: string[] = [`=== ${sheet.title} ===`, sheet.subtitle, ''];
    for (const sec of sheet.sections) {
      lines.push(`[${sec.heading}]`);
      for (const item of sec.items) lines.push(`• ${item}`);
      if (sec.codeBlock) lines.push('', sec.codeBlock);
      lines.push('');
    }
    return lines.join('\n');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-amber-500" />
            Lembar Contekan ({cheatSheets.length} Panduan Cetak)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ringkasan cepat siap salin &amp; cetak untuk disimpan di ponsel atau dompet selama di Makedonia Utara.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow cursor-pointer"
        >
          <Printer className="w-4 h-4" /> Cetak / Simpan PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cheatSheets.map((sheet) => (
          <div
            key={sheet.id}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-4 break-inside-avoid"
            style={{ borderTopWidth: '4px', borderTopColor: sheet.colorHex }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span
                  className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: sheet.colorHex }}
                >
                  {sheet.badge}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                  {sheet.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{sheet.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(`sheet-${sheet.id}`, formatSheetForCopy(sheet))}
                className="no-print px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1 shrink-0 cursor-pointer transition"
                title="Salin seluruh panduan ini"
              >
                {copiedId === `sheet-${sheet.id}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Disalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Salin
                  </>
                )}
              </button>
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
                        <span className="font-bold shrink-0" style={{ color: sheet.colorHex }}>
                          ✓
                        </span>
                        <span>
                          <VocabText text={item} />
                        </span>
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
                            <Check className="w-3.5 h-3.5 text-emerald-400" /> Disalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Salin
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

interface SettingsViewProps {
  studentName: string;
  progress: CourseProgressState;
  onSetStudentName: (name: string) => void;
  onExportJSON: () => string;
  onImportJSON: (raw: string) => boolean;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  studentName,
  progress,
  onSetStudentName,
  onExportJSON,
  onImportJSON,
  onResetProgress,
}) => {
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [copiedBackup, setCopiedBackup] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const trackedVocabCount = Object.keys(progress.vocabStats).length;
  const badgesCount = Object.values(progress.moduleQuizzes).filter((q) => q.passed).length;

  const handleDownload = () => {
    const blob = new Blob([onExportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bahasa-makedonia-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ text: 'Berkas cadangan JSON berhasil diunduh!', ok: true });
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(onExportJSON());
    setCopiedBackup(true);
    setStatusMsg({ text: 'Data cadangan JSON disalin ke clipboard.', ok: true });
    setTimeout(() => setCopiedBackup(false), 1800);
  };

  const handleImport = () => {
    const ok = onImportJSON(importText);
    setStatusMsg(
      ok
        ? { text: 'Progres (termasuk kosakata favorit, dikuasai & statistik) berhasil dipulihkan!', ok: true }
        : { text: 'Format JSON tidak valid — periksa kembali lalu coba lagi.', ok: false }
    );
    if (ok) setImportText('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const ok = onImportJSON(content);
      setStatusMsg(
        ok
          ? { text: `Progres dari "${file.name}" berhasil dipulihkan!`, ok: true }
          : { text: 'Isi berkas JSON tidak valid.', ok: false }
      );
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-slate-500" />
          Cadangan &amp; Pengaturan
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Kelola nama sertifikat, cadangan JSON lokal, atau reset seluruh progres kursus Anda.
        </p>
      </div>

      {/* LocalStorage summary */}
      <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <Database className="w-4 h-4 text-sky-500" />
          Penyimpanan Lokal Browser
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Kunci penyimpanan: <code className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-slate-700 dark:text-slate-200">{STORAGE_KEY}</code>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
          <div className="rounded-xl bg-white dark:bg-slate-800/80 p-2.5 border border-slate-200 dark:border-slate-700">
            <div className="text-base font-extrabold text-slate-900 dark:text-white">{progress.completedLessons.length}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Pelajaran</div>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-800/80 p-2.5 border border-slate-200 dark:border-slate-700">
            <div className="text-base font-extrabold text-amber-600 dark:text-amber-400">{badgesCount}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Lencana</div>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-800/80 p-2.5 border border-slate-200 dark:border-slate-700">
            <div className="text-base font-extrabold text-sky-600 dark:text-sky-400">
              {progress.starredVocab.length} / {progress.masteredVocab.length}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Favorit / Kuasai</div>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-800/80 p-2.5 border border-slate-200 dark:border-slate-700">
            <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">{trackedVocabCount}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Kata Dilatih</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-5">
        <div>
          <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
            Nama Lengkap Peserta (untuk Sertifikat)
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => onSetStudentName(e.target.value)}
            placeholder="mis. Budi Santoso / Ni Luh Ayu"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Ekspor &amp; Cadangkan Progres
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mencakup seluruh pelajaran selesai, nilai kuis, catatan, ujian akhir, kosakata favorit, daftar kata dikuasai, dan statistik latihan acak.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
            >
              <Download className="w-4 h-4" /> Unduh Cadangan JSON
            </button>
            <button
              type="button"
              onClick={handleCopyJson}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
            >
              {copiedBackup ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              {copiedBackup ? 'Disalin' : 'Salin JSON'}
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Pulihkan dari Cadangan JSON
          </label>
          <textarea
            rows={3}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"studentName": "...", "completedLessons": [...], "starredVocab": [...], "masteredVocab": [...], "vocabStats": {...}}'
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs font-mono focus:outline-none focus:border-emerald-500"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleImport}
              disabled={!importText.trim()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
            >
              <Upload className="w-4 h-4" /> Pulihkan dari Teks
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
            >
              <Upload className="w-4 h-4" /> Pilih Berkas .json
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`p-3 rounded-xl text-xs font-bold ${
              statusMsg.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Reset Semua Progres Kursus
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800">
              <span className="text-xs font-bold text-rose-800 dark:text-rose-200">
                Yakin hapus semua pelajaran, kuis, catatan &amp; statistik kosakata?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg({ text: 'Seluruh progres lokal telah direset.', ok: true });
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
