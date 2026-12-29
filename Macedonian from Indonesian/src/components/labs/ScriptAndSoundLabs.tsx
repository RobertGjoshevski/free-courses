import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Banknote,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Handshake,
  Info,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { CYRILLIC_ALPHABET } from '../../data/cyrillicAlphabet';
import { GENDER_META } from '../../data/vocabCategories';
import type { CyrillicLetter, GrammaticalGender } from '../../types/course';

/* -------------------------------------------------------------------------- */
/*  Shared safe Macedonian audio button (strictly mk* voice, honest fallback) */
/* -------------------------------------------------------------------------- */

function getMacedonianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang.toLowerCase().startsWith('mk')) ?? null;
}

export const MkSpeakButton: React.FC<{
  text: string;
  label?: string;
  compact?: boolean;
}> = ({ text, label = 'Dengar', compact = false }) => {
  const [hasVoice, setHasVoice] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const sync = () => setHasVoice(Boolean(getMacedonianVoice()));
    sync();
    window.speechSynthesis.addEventListener?.('voiceschanged', sync);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', sync);
    };
  }, []);

  const handlePlay = () => {
    const voice = getMacedonianVoice();
    if (!voice) {
      setNotice('Suara Makedonia (mk-MK) belum terpasang di perangkat ini. Gunakan panduan fonetik.');
      window.setTimeout(() => setNotice(null), 4000);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.voice = voice;
      utter.lang = voice.lang || 'mk-MK';
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
      setNotice(null);
    } catch {
      setNotice('Pemutaran audio tidak tersedia di browser ini.');
      window.setTimeout(() => setNotice(null), 3500);
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handlePlay}
        title={hasVoice ? 'Putar suara Makedonia (mk-MK)' : 'Suara mk-MK tidak tersedia — pakai panduan fonetik'}
        className={`inline-flex items-center gap-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
          hasVoice
            ? 'border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100 dark:border-sky-700 dark:bg-sky-900/40 dark:text-sky-200 dark:hover:bg-sky-900/60'
            : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
        } ${compact ? 'px-2.5 py-1.5' : 'px-3 py-1.5'}`}
      >
        {hasVoice ? <Volume2 className="h-3.5 w-3.5 shrink-0" /> : <VolumeX className="h-3.5 w-3.5 shrink-0" />}
        {!compact && <span>{hasVoice ? label : 'Cek Audio'}</span>}
      </button>
      {notice && (
        <span className="max-w-xs rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] leading-snug text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
          {notice}
        </span>
      )}
    </div>
  );
};

export const CopyInlineButton: React.FC<{
  text: string;
  label?: string;
}> = ({ text, label = 'Salin Teks' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
        copied
          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
      }`}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? 'Tersalin!' : label}</span>
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 1: cyrillic-trainer                                                   */
/* -------------------------------------------------------------------------- */

interface StressWord {
  word: string;
  syllables: string[];
  phoneticSyls: string[];
  latin: string;
  stressIndex: number;
  meaningId: string;
  isException?: boolean;
  ruleNote: string;
}

const STRESS_WORDS: StressWord[] = [
  {
    word: 'вода',
    syllables: ['во', 'да'],
    phoneticSyls: ['vo', 'da'],
    latin: 'voda',
    stressIndex: 0,
    meaningId: 'air',
    ruleNote: 'Kata 2 suku kata: tekanan jatuh di suku kata pertama (VO-da).',
  },
  {
    word: 'здраво',
    syllables: ['здра', 'во'],
    phoneticSyls: ['zdra', 'vo'],
    latin: 'zdravo',
    stressIndex: 0,
    meaningId: 'halo / hai',
    ruleNote: 'Kata 2 suku kata: tekanan jatuh di suku kata pertama (ZDRA-vo).',
  },
  {
    word: 'улица',
    syllables: ['у', 'ли', 'ца'],
    phoneticSyls: ['u', 'li', 'tsa'],
    latin: 'ulica',
    stressIndex: 0,
    meaningId: 'jalan',
    ruleNote: 'Aturan emas 3 suku kata: hitung 1-2-3 dari belakang -> jatuh di У (U-li-tsa).',
  },
  {
    word: 'болница',
    syllables: ['бол', 'ни', 'ца'],
    phoneticSyls: ['bol', 'ni', 'tsa'],
    latin: 'bolnica',
    stressIndex: 0,
    meaningId: 'rumah sakit',
    ruleNote: '3 suku kata dari belakang: ца (1) - ни (2) - БОЛ (3) -> BOL-ni-tsa.',
  },
  {
    word: 'продавница',
    syllables: ['про', 'дав', 'ни', 'ца'],
    phoneticSyls: ['pro', 'dav', 'ni', 'tsa'],
    latin: 'prodavnica',
    stressIndex: 1,
    meaningId: 'toko / minimarket',
    ruleNote: '4 suku kata: ца (1) - ни (2) - ДАВ (3) -> pro-DAV-ni-tsa.',
  },
  {
    word: 'понеделник',
    syllables: ['по', 'не', 'дел', 'ник'],
    phoneticSyls: ['po', 'ne', 'del', 'nik'],
    latin: 'ponedelnik',
    stressIndex: 1,
    meaningId: 'hari Senin',
    ruleNote: '4 suku kata: ник (1) - дел (2) - НЕ (3) -> po-NE-del-nik.',
  },
  {
    word: 'Македонија',
    syllables: ['Ма', 'ке', 'до', 'ни', 'ја'],
    phoneticSyls: ['ma', 'ke', 'do', 'ni', 'ya'],
    latin: 'Makedonija',
    stressIndex: 2,
    meaningId: 'Makedonia',
    ruleNote: '5 suku kata: ја (1) - ни (2) - ДО (3) -> ma-ke-DO-ni-ya.',
  },
  {
    word: 'ресторан',
    syllables: ['рес', 'то', 'ран'],
    phoneticSyls: ['res', 'to', 'ran'],
    latin: 'restoran',
    stressIndex: 2,
    meaningId: 'restoran',
    isException: true,
    ruleNote: 'Pengecualian kata serapan! Tekanan di akhir: res-to-RAN (seperti bahasa Prancis).',
  },
  {
    word: 'банана',
    syllables: ['ба', 'на', 'на'],
    phoneticSyls: ['ba', 'na', 'na'],
    latin: 'banana',
    stressIndex: 1,
    meaningId: 'pisang',
    isException: true,
    ruleNote: 'Pengecualian kata serapan internasional! Tekanan di suku ke-2 dari belakang: ba-NA-na.',
  },
  {
    word: 'документ',
    syllables: ['до', 'ку', 'мент'],
    phoneticSyls: ['do', 'ku', 'ment'],
    latin: 'dokument',
    stressIndex: 2,
    meaningId: 'dokumen',
    isException: true,
    ruleNote: 'Pengecualian kata serapan! Tekanan di suku kata terakhir: do-ku-MENT.',
  },
];

const LATIN_TO_CYRILLIC_MULTI: [string, string][] = [
  ['dzh', 'џ'],
  ['ch', 'ч'],
  ['sh', 'ш'],
  ['zh', 'ж'],
  ['kj', 'ќ'],
  ['gj', 'ѓ'],
  ['lj', 'љ'],
  ['nj', 'њ'],
  ['dz', 'ѕ'],
];

const LATIN_TO_CYRILLIC_SINGLE: Record<string, string> = {
  a: 'а',
  b: 'б',
  v: 'в',
  g: 'г',
  d: 'д',
  e: 'е',
  z: 'з',
  i: 'и',
  j: 'ј',
  k: 'к',
  l: 'л',
  m: 'м',
  n: 'н',
  o: 'о',
  p: 'п',
  r: 'р',
  s: 'с',
  t: 'т',
  u: 'у',
  f: 'ф',
  h: 'х',
  c: 'ц',
};

const CYRILLIC_TO_LATIN_MAP: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  ѓ: 'gj',
  е: 'e',
  ж: 'zh',
  з: 'z',
  ѕ: 'dz',
  и: 'i',
  ј: 'j',
  к: 'k',
  л: 'l',
  љ: 'lj',
  м: 'm',
  н: 'n',
  њ: 'nj',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  ќ: 'kj',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'c',
  ч: 'ch',
  џ: 'dzh',
  ш: 'sh',
};

function applyMatchCase(source: string, converted: string): string {
  if (!source) return converted;
  const isFirstUpper = source[0] === source[0].toUpperCase() && source[0] !== source[0].toLowerCase();
  const isAllUpper =
    source.length > 1 && source === source.toUpperCase() && source !== source.toLowerCase();
  if (isAllUpper) return converted.toUpperCase();
  if (isFirstUpper) return converted.charAt(0).toUpperCase() + converted.slice(1);
  return converted;
}

function transliterateLatinToCyrillic(input: string): string {
  let out = '';
  let i = 0;
  while (i < input.length) {
    let matched = false;
    for (const [lat, cyr] of LATIN_TO_CYRILLIC_MULTI) {
      const slice = input.slice(i, i + lat.length);
      if (slice.toLowerCase() === lat) {
        out += applyMatchCase(slice, cyr);
        i += lat.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      const ch = input[i];
      const mapped = LATIN_TO_CYRILLIC_SINGLE[ch.toLowerCase()];
      out += mapped ? applyMatchCase(ch, mapped) : ch;
      i += 1;
    }
  }
  return out;
}

function transliterateCyrillicToLatin(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const mapped = CYRILLIC_TO_LATIN_MAP[ch.toLowerCase()];
    if (!mapped) {
      out += ch;
      continue;
    }
    const isUpper = ch === ch.toUpperCase() && ch !== ch.toLowerCase();
    const next = input[i + 1] ?? '';
    const isNextUpper = next.length > 0 && next === next.toUpperCase() && next !== next.toLowerCase();
    if (isUpper && isNextUpper && mapped.length > 1) {
      out += mapped.toUpperCase();
    } else if (isUpper) {
      out += mapped.charAt(0).toUpperCase() + mapped.slice(1);
    } else {
      out += mapped;
    }
  }
  return out;
}

const GROUP_META: Record<
  CyrillicLetter['group'],
  { label: string; badgeClass: string; tileClass: string }
> = {
  'true-friend': {
    label: 'Teman Setia',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
    tileClass: 'border-emerald-200 hover:border-emerald-400 dark:border-emerald-800/80 dark:hover:border-emerald-500',
  },
  'false-friend': {
    label: 'Teman Palsu',
    badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
    tileClass: 'border-rose-200 bg-rose-50/50 hover:border-rose-400 dark:border-rose-800/80 dark:bg-rose-950/30 dark:hover:border-rose-500',
  },
  new: {
    label: 'Huruf Baru',
    badgeClass: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
    tileClass: 'border-sky-200 hover:border-sky-400 dark:border-sky-800/80 dark:hover:border-sky-500',
  },
};

export const CyrillicTrainerLab: React.FC = () => {
  const [tab, setTab] = useState<'alphabet' | 'stress' | 'converter'>('alphabet');
  const [groupFilter, setGroupFilter] = useState<'all' | CyrillicLetter['group']>('all');
  const [selectedUpper, setSelectedUpper] = useState<string>('В');

  // Stress tab state
  const [stressIdx, setStressIdx] = useState<number>(2);
  const [pickedSyl, setPickedSyl] = useState<number | null>(null);
  const [stressScore, setStressScore] = useState<Record<string, boolean>>({});

  // Converter tab state
  const [direction, setDirection] = useState<'lat-to-cyr' | 'cyr-to-lat'>('lat-to-cyr');
  const [convInput, setConvInput] = useState<string>('Zdravo, sakam kjevapi i chaj!');

  const counts = useMemo(() => {
    return {
      all: CYRILLIC_ALPHABET.length,
      'true-friend': CYRILLIC_ALPHABET.filter((l) => l.group === 'true-friend').length,
      'false-friend': CYRILLIC_ALPHABET.filter((l) => l.group === 'false-friend').length,
      new: CYRILLIC_ALPHABET.filter((l) => l.group === 'new').length,
    };
  }, []);

  const filteredLetters = useMemo(
    () => (groupFilter === 'all' ? CYRILLIC_ALPHABET : CYRILLIC_ALPHABET.filter((l) => l.group === groupFilter)),
    [groupFilter]
  );

  const selectedLetter = useMemo(
    () =>
      filteredLetters.find((l) => l.upper === selectedUpper) ??
      CYRILLIC_ALPHABET.find((l) => l.upper === selectedUpper) ??
      CYRILLIC_ALPHABET[0],
    [filteredLetters, selectedUpper]
  );

  const currentStressWord = STRESS_WORDS[stressIdx];
  const convertedOutput = useMemo(
    () =>
      direction === 'lat-to-cyr'
        ? transliterateLatinToCyrillic(convInput)
        : transliterateCyrillicToLatin(convInput),
    [direction, convInput]
  );

  const handleSelectStressWord = (idx: number) => {
    setStressIdx(idx);
    setPickedSyl(null);
  };

  const handlePickSyllable = (sylIdx: number) => {
    setPickedSyl(sylIdx);
    const isCorrect = sylIdx === currentStressWord.stressIndex;
    setStressScore((prev) => ({
      ...prev,
      [currentStressWord.word]: prev[currentStressWord.word] || isCorrect,
    }));
  };

  const totalCorrectStress = Object.values(stressScore).filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" /> Lab Interaktif · Modul 1
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Pelatih Aksara Sirilik Makedonia
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Kenali 31 huruf resmi, latih tekanan 3 suku kata dari belakang, dan konversi ejaan ASCII ke Sirilik.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'alphabet', label: 'Huruf & Teman Palsu' },
            { id: 'stress', label: 'Tekanan Suku Kata' },
            { id: 'converter', label: 'Konverter Latin ↔ Sirilik' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
              tab === t.id
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Alphabet */}
      {tab === 'alphabet' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `Semua (${counts.all})` },
                { id: 'true-friend', label: `Teman Setia (${counts['true-friend']})` },
                { id: 'false-friend', label: `Teman Palsu (${counts['false-friend']})` },
                { id: 'new', label: `Huruf Baru (${counts.new})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setGroupFilter(f.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  groupFilter === f.id
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-900/40 dark:text-sky-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Clickable letter grid */}
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:col-span-7">
              {filteredLetters.map((letter) => {
                const isSelected = selectedLetter.upper === letter.upper;
                const meta = GROUP_META[letter.group];
                return (
                  <button
                    key={letter.upper}
                    type="button"
                    onClick={() => setSelectedUpper(letter.upper)}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2 transition cursor-pointer ${
                      isSelected
                        ? 'border-sky-600 bg-sky-600 text-white shadow-md ring-2 ring-sky-300 dark:ring-sky-700'
                        : `bg-slate-50/70 text-slate-900 dark:bg-slate-800/70 dark:text-slate-100 ${meta.tileClass}`
                    }`}
                  >
                    <span className="text-lg font-extrabold leading-tight">
                      {letter.upper} {letter.lower}
                    </span>
                    <span
                      className={`mt-0.5 font-mono text-[11px] font-semibold ${
                        isSelected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {letter.latin}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected letter detail card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      GROUP_META[selectedLetter.group].badgeClass
                    }`}
                  >
                    {GROUP_META[selectedLetter.group].label}
                  </span>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {selectedLetter.upper} {selectedLetter.lower}
                    </span>
                    <span className="rounded-lg bg-slate-200/80 px-2 py-0.5 font-mono text-base font-bold text-slate-800 dark:bg-slate-700 dark:text-sky-300">
                      /{selectedLetter.latin}/
                    </span>
                  </div>
                </div>
                <MkSpeakButton text={selectedLetter.exampleMk} compact />
              </div>

              <div className="mt-4 space-y-2.5 text-sm">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Bunyi di Bahasa Indonesia
                  </p>
                  <p className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                    {selectedLetter.soundId}
                  </p>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/90 p-2.5 text-xs leading-relaxed text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
                  <strong>Tips ingat:</strong> {selectedLetter.tipId}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Contoh Kata
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                    {selectedLetter.exampleMk}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                      {selectedLetter.exampleLatin}
                    </span>{' '}
                    · ucap: <strong>{selectedLetter.examplePhonetic}</strong>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Arti: {selectedLetter.exampleId}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Stress trainer */}
      {tab === 'stress' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs text-sky-900 sm:text-sm dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Bahasa Makedonia punya aturan tekanan teratur: <strong>suku kata ke-3 dari belakang</strong> untuk kata
                3+ suku kata (kecuali beberapa kata serapan!).
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-sky-700 shadow-sm dark:bg-slate-900 dark:text-sky-300">
              Terkuasai: {totalCorrectStress}/{STRESS_WORDS.length}
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {STRESS_WORDS.map((w, idx) => {
              const solved = Boolean(stressScore[w.word]);
              const active = idx === stressIdx;
              return (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => handleSelectStressWord(idx)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : solved
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {solved && <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>{w.word}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-800/50">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Ketuk suku kata yang ditekan lebih kuat!
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              Arti: <strong>{currentStressWord.meaningId}</strong>{' '}
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                ({currentStressWord.latin})
              </span>
              {currentStressWord.isException && (
                <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                  Kata serapan
                </span>
              )}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {currentStressWord.syllables.map((syl, i) => {
                const isPicked = pickedSyl === i;
                const isTarget = i === currentStressWord.stressIndex;
                const reveal = pickedSyl !== null;
                let cls =
                  'border-slate-300 bg-white text-slate-900 hover:border-sky-500 hover:bg-sky-50 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:hover:border-sky-400';
                if (reveal && isTarget) {
                  cls =
                    'border-emerald-500 bg-emerald-500 text-white shadow-md scale-105';
                } else if (reveal && isPicked && !isTarget) {
                  cls = 'border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200';
                }

                const fromEnd = currentStressWord.syllables.length - i;
                return (
                  <button
                    key={`${currentStressWord.word}-${i}`}
                    type="button"
                    onClick={() => handlePickSyllable(i)}
                    className={`flex min-w-[78px] flex-col items-center rounded-2xl border-2 px-4 py-3 transition cursor-pointer ${cls}`}
                  >
                    <span className="text-2xl font-extrabold">{syl}</span>
                    <span
                      className={`mt-1 font-mono text-xs ${
                        reveal && isTarget ? 'font-bold text-emerald-50' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {reveal && isTarget
                        ? currentStressWord.phoneticSyls[i].toUpperCase()
                        : currentStressWord.phoneticSyls[i]}
                    </span>
                    <span
                      className={`mt-1 text-[10px] font-semibold ${
                        reveal && isTarget ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      ke-{fromEnd} dari blkg
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex justify-center">
              <MkSpeakButton text={currentStressWord.word} label="Dengar Kata" />
            </div>

            {pickedSyl !== null && (
              <div
                className={`mx-auto mt-4 max-w-xl rounded-xl border p-3 text-left text-xs leading-relaxed sm:text-sm ${
                  pickedSyl === currentStressWord.stressIndex
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  {pickedSyl === currentStressWord.stressIndex ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div>
                    <p className="font-bold">
                      {pickedSyl === currentStressWord.stressIndex
                        ? 'Tepat! Tekanan Anda pas.'
                        : 'Belum pas — lihat kotak hijau untuk suku kata bertekanan.'}
                    </p>
                    <p className="mt-0.5">{currentStressWord.ruleNote}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Live converter */}
      {tab === 'converter' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                const next = direction === 'lat-to-cyr' ? 'cyr-to-lat' : 'lat-to-cyr';
                setDirection(next);
                setConvInput(convertedOutput);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100 cursor-pointer dark:border-sky-700 dark:bg-sky-900/40 dark:text-sky-200"
            >
              <ArrowLeftRight className="h-4 w-4" />
              <span>
                {direction === 'lat-to-cyr' ? 'Latin ASCII → Sirilik' : 'Sirilik → Latin ASCII'}
              </span>
            </button>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Ejaan paspor ASCII tanpa tanda diakritik: <code className="font-mono font-bold">ch dzh sh zh kj gj lj nj dz</code>
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(direction === 'lat-to-cyr'
              ? ['Zdravo', 'kjevapi', 'dzhamija', 'gjevrek', 'dzvezda', 'konj', 'ljubov', 'shkola']
              : ['Здраво', 'ќевапи', 'џамија', 'ѓеврек', 'ѕвезда', 'коњ', 'љубов', 'школа']
            ).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setConvInput(preset)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:bg-sky-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-400">
                {direction === 'lat-to-cyr' ? 'Ketik Latin ASCII' : 'Ketik / Tempel Aksara Sirilik'}
              </label>
              <textarea
                value={convInput}
                onChange={(e) => setConvInput(e.target.value)}
                rows={4}
                placeholder={
                  direction === 'lat-to-cyr'
                    ? 'Contoh: Dobro utro! Kade e bankata?'
                    : 'Contoh: Добро утро! Каде е банката?'
                }
                className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-sky-900"
              />
            </div>

            <div className="flex flex-col">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  {direction === 'lat-to-cyr' ? 'Hasil Aksara Sirilik' : 'Hasil Latin ASCII'}
                </span>
                <div className="flex items-center gap-2">
                  {direction === 'lat-to-cyr' && <MkSpeakButton text={convertedOutput} compact />}
                  <CopyInlineButton text={convertedOutput} label="Salin" />
                </div>
              </div>
              <div className="flex-1 rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-lg font-bold text-slate-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-white">
                {convertedOutput || (
                  <span className="text-sm font-normal text-slate-400">Hasil akan muncul otomatis di sini...</span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-9">
            {LATIN_TO_CYRILLIC_MULTI.map(([lat, cyr]) => (
              <div
                key={lat}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-center dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400">{lat}</div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white">{cyr}</div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Catatan: huruf <strong>q, w, x</strong> tidak ada dalam aksara Makedonia dan dibiarkan tetap apa adanya.
            Huruf tunggal penting: <code className="font-mono">j → ј</code> (bunyi Y),{' '}
            <code className="font-mono">c → ц</code> (bunyi TS), <code className="font-mono">v → в</code>.
          </p>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 2: greeting-register-lab                                              */
/* -------------------------------------------------------------------------- */

interface GreetingScenario {
  id: string;
  role: string;
  context: string;
  correctPronoun: 'Ти' | 'Вие';
  options: {
    mk: string;
    latin: string;
    phonetic: string;
    id: string;
    isBest: boolean;
    why: string;
  }[];
  indoParallel: string;
  baliParallel: string;
  cultureNote: string;
}

const GREETING_SCENARIOS: GreetingScenario[] = [
  {
    id: 'boss',
    role: 'Bos / Manajer Hotel',
    context: 'Pukul 09.30 pagi di kantor saat pertama bertemu manajer Anda.',
    correctPronoun: 'Вие',
    options: [
      {
        mk: 'Добар ден, како сте?',
        latin: 'Dobar den, kako ste?',
        phonetic: 'DO-bar den, KA-ko ste?',
        id: 'Selamat siang/hari, bagaimana kabar Anda?',
        isBest: true,
        why: 'Sempurna! "Како сте?" memakai bentuk sopan Вие yang pas untuk atasan.',
      },
      {
        mk: 'Здраво! Како си?',
        latin: 'Zdravo! Kako si?',
        phonetic: 'ZDRA-vo! KA-ko si?',
        id: 'Hai! Apa kabar kamu?',
        isBest: false,
        why: 'Terlalu santai ("си" = Ти) untuk atasan yang belum akrab.',
      },
      {
        mk: 'Добра ноќ, чао!',
        latin: 'Dobra nokj, chao!',
        phonetic: 'DO-bra noky, CA-o!',
        id: 'Selamat malam (tidur), dadah!',
        isBest: false,
        why: '"Добра ноќ" hanya diucapkan saat mau tidur / berpisah larut malam.',
      },
    ],
    indoParallel: 'Gunakan "Anda / Bapak / Ibu", bukan "kamu".',
    baliParallel: 'Mirip ragam Alus/Madya ke atasan atau tokoh masyarakat ("kenken kabare?" terlalu Kepara; lebih halus: "punapi gatra?").',
    cultureNote: 'Di Makedonia, tunggu atasan mengajak dulu ("Може на ти?" = Boleh pakai kamu?) sebelum pindah ke Ти.',
  },
  {
    id: 'elder',
    role: 'Tetangga Tua di Apartemen',
    context: 'Berpapasan di lift apartemen dengan bapak/ibu berusia 70 tahun.',
    correctPronoun: 'Вие',
    options: [
      {
        mk: 'Добро утро, како сте денес?',
        latin: 'Dobro utro, kako ste denes?',
        phonetic: 'DO-bro U-tro, KA-ko ste DE-nes?',
        id: 'Selamat pagi, bagaimana kabar Anda hari ini?',
        isBest: true,
        why: 'Hangat dan sangat menghormati orang yang lebih tua!',
      },
      {
        mk: 'Еј, што има?',
        latin: 'Ej, shto ima?',
        phonetic: 'ey, syto I-ma?',
        id: 'Hei, ada apa nih?',
        isBest: false,
        why: 'Ungkapan slang sesama teman sebaya — kurang sopan ke lansia.',
      },
      {
        mk: 'Како си ти?',
        latin: 'Kako si ti?',
        phonetic: 'KA-ko si ti?',
        id: 'Bagaimana kabar kamu?',
        isBest: false,
        why: 'Tetangga yang lebih tua diharapkan disapa dengan bentuk "Вие" (сте).',
      },
    ],
    indoParallel: 'Sapaan hormat "Anda / Bapak / Ibu" dengan senyum ramah.',
    baliParallel: 'Sama persis dengan naluri Bali: memakai bentuk hormat (Alus/Sor) saat berbicara dengan orang tua.',
    cultureNote: 'Tetangga Makedonia sering menghargai sapaan singkat di lorong atau lift — bahkan jika Anda belum hafal namanya.',
  },
  {
    id: 'peer',
    role: 'Teman Sebaya / Rekan Dekat',
    context: 'Bertemu teman seumuran di kafe setelah kerja.',
    correctPronoun: 'Ти',
    options: [
      {
        mk: 'Здраво! Како си?',
        latin: 'Zdravo! Kako si?',
        phonetic: 'ZDRA-vo! KA-ko si?',
        id: 'Halo! Apa kabar?',
        isBest: true,
        why: 'Alami, akrab, dan paling umum antar teman sebaya.',
      },
      {
        mk: 'Ве молам, како сте Вие?',
        latin: 'Ve molam, kako ste Vie?',
        phonetic: 've MO-lam, KA-ko ste VI-e?',
        id: 'Mohon maaf, bagaimana kabar Anda?',
        isBest: false,
        why: 'Terlalu kaku untuk teman dekat — terasa seperti sedang wawancara resmi.',
      },
      {
        mk: 'Барам аптека.',
        latin: 'Baram apteka.',
        phonetic: 'BA-ram AP-te-ka.',
        id: 'Saya mencari apotek.',
        isBest: false,
        why: 'Itu kalimat minta arah, bukan sapaan pembuka.',
      },
    ],
    indoParallel: 'Setara "kamu / gimana kabarnya?" yang hangat.',
    baliParallel: 'Setara ragam Kepara / akrab ("kenken kabare?") dengan teman sebaya di Bali.',
    cultureNote: 'Saat berpisah dengan teman sebaya, "Чао!" (chao) atau "Се гледаме!" (sampai jumpa) sangat natural.',
  },
  {
    id: 'market',
    role: 'Kasir / Penjual di Пазар',
    context: 'Ingin bertanya harga paprika kepada penjual yang baru pertama Anda temui.',
    correctPronoun: 'Вие',
    options: [
      {
        mk: 'Извинете, колку чини ова?',
        latin: 'Izvinete, kolku chini ova?',
        phonetic: 'iz-VI-ne-te, KOL-ku CHI-ni O-va?',
        id: 'Permisi, berapa harga ini?',
        isBest: true,
        why: 'Tepat! "Извинете" adalah bentuk jamak/sopan (Вие) yang ramah di pasar.',
      },
      {
        mk: 'Извини, дај ми ова!',
        latin: 'Izvini, daj mi ova!',
        phonetic: 'iz-VI-ni, day mi O-va!',
        id: 'Maaf (kamu), kasih saya ini!',
        isBest: false,
        why: 'Terlalu langsung dan memakai Ти kepada orang asing.',
      },
      {
        mk: 'Чао, благодарам!',
        latin: 'Chao, blagodaram!',
        phonetic: 'CA-o, bla-GO-da-ram!',
        id: 'Dadah, terima kasih!',
        isBest: false,
        why: 'Ini untuk pamit setelah selesai belanja, bukan saat bertanya harga.',
      },
    ],
    indoParallel: '"Permisi Pak/Bu, ini berapa harganya?"',
    baliParallel: 'Mirip sikap hormat ke pedagang baru ("tiang/titiang" halus, menghindari nada memerintah).',
    cultureNote: 'Di pasar, "Фала" (makasih santai) sering terdengar, tapi "Благодарам" lebih aman dan sopan.',
  },
  {
    id: 'bank',
    role: 'Petugas Bank / Polisi',
    context: 'Mengurus dokumen atau menanyakan loket layanan resmi.',
    correctPronoun: 'Вие',
    options: [
      {
        mk: 'Добар ден. Може ли малку помош, ве молам?',
        latin: 'Dobar den. Mozhe li malku pomosh, ve molam?',
        phonetic: 'DO-bar den. MO-zhe li MAL-ku PO-mosy, ve MO-lam?',
        id: 'Selamat siang. Bolehkah saya minta sedikit bantuan, tolong?',
        isBest: true,
        why: 'Super sopan! "Ве молам" (mohon/tolong formal) membuka pintu bantuan dengan cepat.',
      },
      {
        mk: 'Здраво, те молам помогни.',
        latin: 'Zdravo, te molam pomogni.',
        phonetic: 'ZDRA-vo, te MO-lam po-MOG-ni.',
        id: 'Hai, tolongin (kamu) dong.',
        isBest: false,
        why: '"Те молам" dan "помогни" adalah bentuk Ти — kurang pantas di bank atau kantor polisi.',
      },
      {
        mk: 'Како си, пријателе?',
        latin: 'Kako si, prijatele?',
        phonetic: 'KA-ko si, pri-YA-te-le?',
        id: 'Apa kabar, sobat?',
        isBest: false,
        why: 'Terlalu akrab untuk petugas resmi.',
      },
    ],
    indoParallel: '"Selamat siang, boleh minta bantuan Anda?"',
    baliParallel: 'Sangat dekat dengan prinsip unggah-ungguh Bali: gunakan bahasa halus di situasi resmi.',
    cultureNote: 'Perbedaan kunci: "ве молам" = tolong (Anda/Вие), "те молам" = tolong (kamu/Ти).',
  },
];

export const GreetingRegisterLab: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<string>(GREETING_SCENARIOS[0].id);
  const [pickedPronoun, setPickedPronoun] = useState<'Ти' | 'Вие' | null>(null);
  const [pickedOptionIdx, setPickedOptionIdx] = useState<number | null>(null);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});

  const scenario = useMemo(
    () => GREETING_SCENARIOS.find((s) => s.id === scenarioId) ?? GREETING_SCENARIOS[0],
    [scenarioId]
  );

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setPickedPronoun(null);
    setPickedOptionIdx(null);
  };

  const handlePickOption = (idx: number) => {
    setPickedOptionIdx(idx);
    const pronounOk = pickedPronoun === scenario.correctPronoun;
    const phraseOk = scenario.options[idx].isBest;
    if (pronounOk && phraseOk) {
      setSolvedMap((prev) => ({ ...prev, [scenario.id]: true }));
    }
  };

  const solvedCount = Object.values(solvedMap).filter(Boolean).length;
  const pronounCorrect = pickedPronoun === scenario.correctPronoun;
  const pickedOption = pickedOptionIdx !== null ? scenario.options[pickedOptionIdx] : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-800 dark:bg-orange-900/50 dark:text-orange-300">
            <Handshake className="h-3.5 w-3.5" /> Lab Interaktif · Modul 2
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Simulator Sapaan: Ти vs Вие
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pilih tingkat kesopanan yang pas dengan paralel <em>kamu/Anda</em> (Indonesia) &amp; <em>Kepara/Alus</em> (Bali).
          </p>
        </div>
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
          Skenario tepat: {solvedCount}/{GREETING_SCENARIOS.length}
        </span>
      </div>

      {/* Situation selector */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {GREETING_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          const solved = Boolean(solvedMap[s.id]);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectScenario(s.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'border-orange-500 bg-orange-500 text-white shadow-sm'
                  : solved
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {solved && <CheckCircle2 className="h-3.5 w-3.5" />}
              <span>{s.role}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-orange-700 dark:text-orange-400">
            Situasi: {scenario.role}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
            {scenario.context}
          </p>
        </div>

        {/* Step 1: Pronoun */}
        <div>
          <p className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            Langkah 1 — Pilih kata ganti sapaan:
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(['Ти', 'Вие'] as const).map((p) => {
              const selected = pickedPronoun === p;
              const isCorrectChoice = p === scenario.correctPronoun;
              let cls =
                'border-slate-200 bg-white text-slate-800 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
              if (selected && isCorrectChoice) {
                cls =
                  'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:ring-emerald-800';
              } else if (selected && !isCorrectChoice) {
                cls =
                  'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
              }
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPickedPronoun(p)}
                  className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition cursor-pointer ${cls}`}
                >
                  <div>
                    <div className="text-xl font-extrabold">{p}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {p === 'Ти' ? 'ti · Santai (kamu / Kepara)' : 'vi-e · Sopan (Anda / Alus)'}
                    </div>
                  </div>
                  {selected &&
                    (isCorrectChoice ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                    ))}
                </button>
              );
            })}
          </div>
          {pickedPronoun !== null && (
            <p
              className={`mt-2 text-xs font-semibold ${
                pronounCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
              }`}
            >
              {pronounCorrect
                ? `Benar! Gunakan "${scenario.correctPronoun}" dalam situasi ini.`
                : `Kurang tepat — dalam situasi ini lebih aman memakai "${scenario.correctPronoun}".`}
            </p>
          )}
        </div>

        {/* Step 2: Phrase */}
        <div>
          <p className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            Langkah 2 — Pilih kalimat sapaan paling natural:
          </p>
          <div className="grid grid-cols-1 gap-2">
            {scenario.options.map((opt, idx) => {
              const selected = pickedOptionIdx === idx;
              let cls =
                'border-slate-200 bg-white hover:border-orange-400 dark:border-slate-700 dark:bg-slate-900';
              if (selected && opt.isBest) {
                cls =
                  'border-emerald-500 bg-emerald-50/90 dark:border-emerald-600 dark:bg-emerald-950/50';
              } else if (selected && !opt.isBest) {
                cls = 'border-rose-500 bg-rose-50/90 dark:border-rose-600 dark:bg-rose-950/50';
              }
              return (
                <button
                  key={opt.mk}
                  type="button"
                  onClick={() => handlePickOption(idx)}
                  className={`rounded-xl border-2 p-3 text-left transition cursor-pointer ${cls}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-base font-extrabold text-slate-900 dark:text-white">{opt.mk}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        <span className="font-mono font-semibold text-orange-700 dark:text-orange-400">
                          {opt.latin}
                        </span>{' '}
                        · ucap: {opt.phonetic}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{opt.id}</p>
                    </div>
                    {selected &&
                      (opt.isBest ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                      ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback panel */}
        {(pickedOption || pickedPronoun) && (
          <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-900 sm:text-sm">
            {pickedOption && (
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="flex-1 font-semibold text-slate-800 dark:text-slate-100">
                  {pickedOption.why}
                </p>
                <MkSpeakButton text={pickedOption.mk} compact />
              </div>
            )}
            <div className="grid grid-cols-1 gap-2 pt-1 md:grid-cols-2">
              <div className="rounded-lg bg-sky-50 p-2.5 text-xs text-sky-900 dark:bg-sky-950/50 dark:text-sky-200">
                <strong>Paralel Indonesia:</strong> {scenario.indoParallel}
              </div>
              <div className="rounded-lg bg-purple-50 p-2.5 text-xs text-purple-900 dark:bg-purple-950/50 dark:text-purple-200">
                <strong>Paralel Bali:</strong> {scenario.baliParallel}
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <strong>Catatan budaya:</strong> {scenario.cultureNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 3: gender-article-builder                                             */
/* -------------------------------------------------------------------------- */

type ArticleProximity = 'ot' | 'ov' | 'on';

interface GenderNoun {
  mk: string;
  latin: string;
  phonetic: string;
  id: string;
  gender: GrammaticalGender;
  forms: Record<ArticleProximity, { word: string; latin: string; suffix: string; meaningId: string }>;
  note?: string;
}

const GENDER_NOUNS: GenderNoun[] = [
  {
    mk: 'град',
    latin: 'grad',
    phonetic: 'grad',
    id: 'kota',
    gender: 'm',
    forms: {
      ot: { word: 'градот', latin: 'gradot', suffix: 'от', meaningId: 'kota itu / kota tersebut' },
      ov: { word: 'градов', latin: 'gradov', suffix: 'ов', meaningId: 'kota ini (tempat kita berada)' },
      on: { word: 'градон', latin: 'gradon', suffix: 'он', meaningId: 'kota itu (di kejauhan)' },
    },
  },
  {
    mk: 'леб',
    latin: 'leb',
    phonetic: 'leb',
    id: 'roti',
    gender: 'm',
    forms: {
      ot: { word: 'лебот', latin: 'lebot', suffix: 'от', meaningId: 'roti itu / rotinya' },
      ov: { word: 'лебов', latin: 'lebov', suffix: 'ов', meaningId: 'roti ini (dekat saya)' },
      on: { word: 'лебон', latin: 'lebon', suffix: 'он', meaningId: 'roti itu di sana' },
    },
  },
  {
    mk: 'телефон',
    latin: 'telefon',
    phonetic: 'TE-le-fon',
    id: 'ponsel',
    gender: 'm',
    forms: {
      ot: { word: 'телефонот', latin: 'telefonot', suffix: 'от', meaningId: 'ponselnya / ponsel itu' },
      ov: { word: 'телефонов', latin: 'telefonov', suffix: 'ов', meaningId: 'ponsel ini (di tangan)' },
      on: { word: 'телефонон', latin: 'telefonon', suffix: 'он', meaningId: 'ponsel di sana itu' },
    },
  },
  {
    mk: 'автобус',
    latin: 'avtobus',
    phonetic: 'AV-to-bus',
    id: 'bus',
    gender: 'm',
    forms: {
      ot: { word: 'автобусот', latin: 'avtobusot', suffix: 'от', meaningId: 'busnya / bus itu' },
      ov: { word: 'автобусов', latin: 'avtobusov', suffix: 'ов', meaningId: 'bus ini (yang datang dekat)' },
      on: { word: 'автобусон', latin: 'avtobuson', suffix: 'он', meaningId: 'bus itu di ujung jalan' },
    },
  },
  {
    mk: 'клуч',
    latin: 'kluch',
    phonetic: 'kluc',
    id: 'kunci',
    gender: 'm',
    forms: {
      ot: { word: 'клучот', latin: 'kluchot', suffix: 'от', meaningId: 'kuncinya / kunci itu' },
      ov: { word: 'клучов', latin: 'kluchov', suffix: 'ов', meaningId: 'kunci ini' },
      on: { word: 'клучон', latin: 'kluchon', suffix: 'он', meaningId: 'kunci di sana itu' },
    },
  },
  {
    mk: 'пасош',
    latin: 'pasosh',
    phonetic: 'PA-sosy',
    id: 'paspor',
    gender: 'm',
    forms: {
      ot: { word: 'пасошот', latin: 'pasoshot', suffix: 'от', meaningId: 'paspornya' },
      ov: { word: 'пасошов', latin: 'pasoshov', suffix: 'ов', meaningId: 'paspor ini' },
      on: { word: 'пасошон', latin: 'pasoshon', suffix: 'он', meaningId: 'paspor itu di meja sana' },
    },
  },
  {
    mk: 'куќа',
    latin: 'kukja',
    phonetic: 'KU-kya',
    id: 'rumah',
    gender: 'f',
    forms: {
      ot: { word: 'куќата', latin: 'kukjata', suffix: 'та', meaningId: 'rumahnya / rumah itu' },
      ov: { word: 'куќава', latin: 'kukjava', suffix: 'ва', meaningId: 'rumah ini' },
      on: { word: 'куќана', latin: 'kukjana', suffix: 'на', meaningId: 'rumah di seberang sana' },
    },
  },
  {
    mk: 'вода',
    latin: 'voda',
    phonetic: 'VO-da',
    id: 'air',
    gender: 'f',
    forms: {
      ot: { word: 'водата', latin: 'vodata', suffix: 'та', meaningId: 'airnya' },
      ov: { word: 'водава', latin: 'vodava', suffix: 'ва', meaningId: 'air ini' },
      on: { word: 'водана', latin: 'vodana', suffix: 'на', meaningId: 'air itu di sana' },
    },
  },
  {
    mk: 'банка',
    latin: 'banka',
    phonetic: 'BAN-ka',
    id: 'bank',
    gender: 'f',
    forms: {
      ot: { word: 'банката', latin: 'bankata', suffix: 'та', meaningId: 'banknya / bank itu' },
      ov: { word: 'банкава', latin: 'bankava', suffix: 'ва', meaningId: 'bank ini' },
      on: { word: 'банкана', latin: 'bankana', suffix: 'на', meaningId: 'bank itu di sana' },
    },
  },
  {
    mk: 'соба',
    latin: 'soba',
    phonetic: 'SO-ba',
    id: 'kamar',
    gender: 'f',
    forms: {
      ot: { word: 'собата', latin: 'sobata', suffix: 'та', meaningId: 'kamarnya' },
      ov: { word: 'собава', latin: 'sobava', suffix: 'ва', meaningId: 'kamar ini' },
      on: { word: 'собана', latin: 'sobana', suffix: 'на', meaningId: 'kamar itu di sana' },
    },
  },
  {
    mk: 'вечер',
    latin: 'vecher',
    phonetic: 'VE-cer',
    id: 'sore / malam',
    gender: 'f',
    forms: {
      ot: { word: 'вечерта', latin: 'vecherta', suffix: 'та', meaningId: 'malam itu' },
      ov: { word: 'вечерва', latin: 'vecherva', suffix: 'ва', meaningId: 'malam ini!' },
      on: { word: 'вечерна', latin: 'vecherna', suffix: 'на', meaningId: 'malam itu (jauh/lampau)' },
    },
    note: 'Pengecualian konsonan! Meski berakhiran konsonan р, "вечер" (dan "ноќ" = malam) berjenis Feminin sehingga memakai -та/-ва.',
  },
  {
    mk: 'село',
    latin: 'selo',
    phonetic: 'SE-lo',
    id: 'desa',
    gender: 'n',
    forms: {
      ot: { word: 'селото', latin: 'seloto', suffix: 'то', meaningId: 'desanya / desa itu' },
      ov: { word: 'селово', latin: 'selovo', suffix: 'во', meaningId: 'desa ini' },
      on: { word: 'селоно', latin: 'selono', suffix: 'но', meaningId: 'desa di lembah sana' },
    },
  },
  {
    mk: 'кафе',
    latin: 'kafe',
    phonetic: 'KA-fe',
    id: 'kopi',
    gender: 'n',
    forms: {
      ot: { word: 'кафето', latin: 'kafeto', suffix: 'то', meaningId: 'kopinya / kopi itu' },
      ov: { word: 'кафево', latin: 'kafevo', suffix: 'во', meaningId: 'kopi ini (di meja saya)' },
      on: { word: 'кафено', latin: 'kafeno', suffix: 'но', meaningId: 'kopi di meja sana' },
    },
  },
  {
    mk: 'пари',
    latin: 'pari',
    phonetic: 'PA-ri',
    id: 'uang (jamak)',
    gender: 'pl',
    forms: {
      ot: { word: 'парите', latin: 'parite', suffix: 'те', meaningId: 'uangnya' },
      ov: { word: 'париве', latin: 'parive', suffix: 'ве', meaningId: 'uang ini' },
      on: { word: 'парине', latin: 'parine', suffix: 'не', meaningId: 'uang di sana itu' },
    },
    note: '"пари" selalu jamak di bahasa Makedonia. Untuk kata jamak berakhiran -а/-е (mis. очила, луѓе), akhiran artikelnya berubah menjadi -та/-то (очилата, луѓето).',
  },
  {
    mk: 'клучеви',
    latin: 'kluchevi',
    phonetic: 'KLU-ce-vi',
    id: 'kunci-kunci (jamak)',
    gender: 'pl',
    forms: {
      ot: { word: 'клучевите', latin: 'kluchevite', suffix: 'те', meaningId: 'kunci-kuncinya' },
      ov: { word: 'клучевиве', latin: 'kluchevive', suffix: 'ве', meaningId: 'kunci-kunci ini' },
      on: { word: 'клучевине', latin: 'kluchevine', suffix: 'не', meaningId: 'kunci-kunci itu di sana' },
    },
  },
];

const PROXIMITY_META: Record<
  ArticleProximity,
  { label: string; suffixLabel: string; desc: string; exampleTemplate: (noun: string, isPl: boolean) => { mk: string; id: string } }
> = {
  ot: {
    label: 'Tertentu / Netral',
    suffixLabel: '-от / -та / -то / -те',
    desc: 'Mirip "-nya" dalam bahasa Indonesia atau "the" dalam bahasa Inggris.',
    exampleTemplate: (noun, isPl) =>
      isPl
        ? { mk: `Каде се ${noun}?`, id: 'Di mana benda-benda itu / -nya?' }
        : { mk: `Каде е ${noun}?`, id: 'Di mana benda itu / -nya?' },
  },
  ov: {
    label: 'Ini (Dekat)',
    suffixLabel: '-ов / -ва / -во / -ве',
    desc: 'Menunjuk benda yang dekat dengan pembicara ("ini").',
    exampleTemplate: (noun, isPl) =>
      isPl
        ? { mk: `Ми се допаѓаат ${noun}.`, id: 'Saya suka benda-benda ini.' }
        : { mk: `Ми се допаѓа ${noun}.`, id: 'Saya suka benda ini.' },
  },
  on: {
    label: 'Itu (Jauh)',
    suffixLabel: '-он / -на / -но / -не',
    desc: 'Menunjuk benda yang jauh dari pembicara ("itu di sana").',
    exampleTemplate: (noun, isPl) =>
      isPl
        ? { mk: `Погледни ги ${noun}!`, id: 'Lihat benda-benda itu di sana!' }
        : { mk: `Дали го/ја гледаш ${noun}?`, id: 'Lihat benda di sana itu?' },
  },
};

export const GenderArticleBuilderLab: React.FC = () => {
  const [selectedMk, setSelectedMk] = useState<string>('град');
  const [proximity, setProximity] = useState<ArticleProximity>('ot');
  const [genderFilter, setGenderFilter] = useState<'all' | GrammaticalGender>('all');

  const filteredNouns = useMemo(
    () => (genderFilter === 'all' ? GENDER_NOUNS : GENDER_NOUNS.filter((n) => n.gender === genderFilter)),
    [genderFilter]
  );

  const noun = useMemo(
    () =>
      filteredNouns.find((n) => n.mk === selectedMk) ??
      GENDER_NOUNS.find((n) => n.mk === selectedMk) ??
      GENDER_NOUNS[0],
    [filteredNouns, selectedMk]
  );

  const gMeta = GENDER_META[noun.gender];
  const form = noun.forms[proximity];
  const isPl = noun.gender === 'pl';
  const sentence =
    proximity === 'on'
      ? isPl
        ? { mk: `Погледни ги ${form.word}!`, id: `Lihat ${form.meaningId}!` }
        : noun.gender === 'm'
        ? { mk: `Го гледаш ${form.word}?`, id: `Kamu lihat ${form.meaningId}?` }
        : noun.gender === 'f'
        ? { mk: `Ја гледаш ${form.word}?`, id: `Kamu lihat ${form.meaningId}?` }
        : { mk: `Го гледаш ${form.word}?`, id: `Kamu lihat ${form.meaningId}?` }
      : PROXIMITY_META[proximity].exampleTemplate(form.word, isPl);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
            <BookOpen className="h-3.5 w-3.5" /> Lab Interaktif · Modul 3
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Perakit Gender &amp; Akhiran Artikel (-от / -ов / -он)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Keunikan Makedonia: kata sandang <em>&quot;-nya / ini / itu&quot;</em> menempel di <strong>belakang</strong> kata benda!
          </p>
        </div>
      </div>

      {/* Gender filter pills */}
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setGenderFilter('all')}
          className={`rounded-full border px-3 py-1 text-xs font-bold cursor-pointer ${
            genderFilter === 'all'
              ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200'
              : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
          }`}
        >
          Semua ({GENDER_NOUNS.length})
        </button>
        {(['m', 'f', 'n', 'pl'] as GrammaticalGender[]).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGenderFilter(g)}
            className={`rounded-full border px-3 py-1 text-xs font-bold cursor-pointer ${
              genderFilter === g
                ? `${GENDER_META[g].badgeClass} ring-2 ring-offset-1`
                : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {GENDER_META[g].code} · {GENDER_META[g].label} ({GENDER_META[g].suffix})
          </button>
        ))}
      </div>

      {/* Noun chips */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {filteredNouns.map((n) => {
          const active = n.mk === noun.mk;
          return (
            <button
              key={n.mk}
              type="button"
              onClick={() => setSelectedMk(n.mk)}
              className={`shrink-0 rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
              style={!active ? { borderTopColor: GENDER_META[n.gender].hex, borderTopWidth: 3 } : undefined}
            >
              <div className="text-sm font-extrabold">{n.mk}</div>
              <div className={`text-[11px] ${active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {n.id}
              </div>
            </button>
          );
        })}
      </div>

      {/* Proximity switcher */}
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {(['ot', 'ov', 'on'] as ArticleProximity[]).map((key) => {
          const active = proximity === key;
          const meta = PROXIMITY_META[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => setProximity(key)}
              className={`rounded-xl border-2 p-3 text-left transition cursor-pointer ${
                active
                  ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/60'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">{meta.label}</span>
                <span className="rounded-md bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-indigo-300">
                  {meta.suffixLabel}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{meta.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Live builder output */}
      <div
        className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/60"
        style={{ borderLeftWidth: 6, borderLeftColor: gMeta.hex }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${gMeta.badgeClass}`}>
              {gMeta.code} · {gMeta.label}
            </span>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-2xl font-extrabold sm:text-3xl">
              <span className="rounded-xl bg-white px-3 py-1.5 text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white">
                {noun.mk}
              </span>
              <span className="text-slate-400">+</span>
              <span
                className="rounded-xl px-3 py-1.5 text-white shadow-sm"
                style={{ backgroundColor: gMeta.hex }}
              >
                -{form.suffix}
              </span>
              <span className="text-slate-400">=</span>
              <span className="text-indigo-700 dark:text-indigo-300">{form.word}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <span className="font-mono font-semibold">{form.latin}</span> · Arti:{' '}
              <strong>{form.meaningId}</strong>
            </p>
          </div>
          <MkSpeakButton text={form.word} label="Dengar" />
        </div>

        {/* Contrast strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Contoh Kalimat
            </p>
            <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">{sentence.mk}</p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{sentence.id}</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-800 dark:bg-indigo-950/40">
            <p className="text-[11px] font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
              Perbandingan dengan Bahasa Indonesia
            </p>
            <p className="mt-1 text-xs leading-relaxed text-indigo-900 dark:text-indigo-100">
              Bahasa Indonesia menempelkan <strong>&quot;-nya&quot;</strong> di belakang (<em>{noun.id}nya</em>), jadi
              otak Indonesia sebenarnya <strong>sudah terbiasa</strong> dengan posisi akhiran! Bedanya, bahasa Makedonia
              memilih akhiran sesuai gender (M/F/N/PL) dan jarak (<em>-{form.suffix}</em>).
            </p>
          </div>
        </div>

        {noun.note && (
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>Catatan penting:</strong> {noun.note}
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 4: number-denar-market-lab                                            */
/* -------------------------------------------------------------------------- */

const ONES_M = [
  'нула',
  'еден',
  'два',
  'три',
  'четири',
  'пет',
  'шест',
  'седум',
  'осум',
  'девет',
];
const TEENS = [
  'десет',
  'единаесет',
  'дванаесет',
  'тринаесет',
  'четиринаесет',
  'петнаесет',
  'шеснаесет',
  'седумнаесет',
  'осумнаесет',
  'деветнаесет',
];
const TENS = [
  '',
  'десет',
  'дваесет',
  'триесет',
  'четириесет',
  'педесет',
  'шеесет',
  'седумдесет',
  'осумдесет',
  'деведесет',
];
const HUNDREDS = [
  '',
  'сто',
  'двесте',
  'триста',
  'четиристотини',
  'петстотини',
  'шестстотини',
  'седумстотини',
  'осумстотини',
  'деветстотини',
];

function numberToMacedonian(n: number): string {
  const num = Math.max(0, Math.min(9999, Math.floor(n)));
  if (num === 0) return 'нула';

  const parts: string[] = [];
  const thousands = Math.floor(num / 1000);
  const remAfterT = num % 1000;
  const hundreds = Math.floor(remAfterT / 100);
  const remAfterH = remAfterT % 100;

  if (thousands === 1) {
    parts.push('илјада');
  } else if (thousands === 2) {
    parts.push('две илјади');
  } else if (thousands >= 3) {
    parts.push(`${ONES_M[thousands]} илјади`);
  }

  if (hundreds > 0) {
    parts.push(HUNDREDS[hundreds]);
  }

  if (remAfterH > 0) {
    if (remAfterH < 10) {
      parts.push(ONES_M[remAfterH]);
    } else if (remAfterH < 20) {
      parts.push(TEENS[remAfterH - 10]);
    } else {
      const t = Math.floor(remAfterH / 10);
      const o = remAfterH % 10;
      if (o === 0) {
        parts.push(TENS[t]);
      } else {
        parts.push(`${TENS[t]} и ${ONES_M[o]}`);
      }
    }
  }

  return parts.join(' ');
}

function denarPhrase(n: number): string {
  const words = numberToMacedonian(n);
  const unit = n % 10 === 1 && n % 100 !== 11 ? 'денар' : 'денари';
  return `${words} ${unit}`;
}

function buildClockMacedonian(hour24: number, minute: number): {
  official: string;
  colloquial: string;
  timeOfDay: string;
} {
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const nextH12 = (h12 % 12) + 1;
  const hWord = numberToMacedonian(h12);
  const nextHWord = numberToMacedonian(nextH12);
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  let timeOfDay = 'наутро';
  if (hour24 >= 12 && hour24 < 18) timeOfDay = 'попладне';
  else if (hour24 >= 18 && hour24 < 22) timeOfDay = 'навечер';
  else if (hour24 >= 22 || hour24 < 5) timeOfDay = 'ноќе';

  const official =
    minute === 0
      ? `${cap(hWord)} часот ${timeOfDay}`
      : `${cap(hWord)} и ${numberToMacedonian(minute)} ${timeOfDay}`;

  let colloquial = official;
  if (minute === 0) {
    colloquial = `${cap(hWord)} точно (${timeOfDay})`;
  } else if (minute === 15) {
    colloquial = `${cap(hWord)} и четврт / ${hWord} и петнаесет`;
  } else if (minute === 30) {
    colloquial = `${cap(hWord)} и пол`;
  } else if (minute === 45) {
    colloquial = `${cap(nextHWord)} без четврт / без петнаесет ${nextHWord}`;
  } else if (minute > 30) {
    const diff = 60 - minute;
    colloquial = `${cap(nextHWord)} без ${numberToMacedonian(diff)}`;
  }

  return { official, colloquial, timeOfDay };
}

const MARKET_CHALLENGES = [
  {
    id: 'c1',
    title: 'Belanja Sayur di Пазар',
    story:
      'Anda membeli 1 kg paprika (80 денари) dan 1 kg tomat (60 денари). Penjual bertanya totalnya — berapa yang harus Anda bayar?',
    options: [
      { value: 140, label: '140 ден. · сто четириесет денари' },
      { value: 120, label: '120 ден. · сто дваесет денари' },
      { value: 160, label: '160 ден. · сто шеесет денари' },
    ],
    answer: 140,
    explain: '80 + 60 = 140 -> "Сто четириесет денари". (Di MK tidak ada kata "и" di antara сто dan четириесет!).',
  },
  {
    id: 'c2',
    title: 'Sarapan di Пекара',
    story:
      'Anda memesan 2 potong burek (masing-masing 75 денари) dan 1 botol jogurt (40 денари). Total harganya adalah...',
    options: [
      { value: 150, label: '150 ден. · сто педесет денари' },
      { value: 190, label: '190 ден. · сто деведесет денари' },
      { value: 210, label: '210 ден. · двесте и десет денари' },
    ],
    answer: 190,
    explain: '(2 x 75) + 40 = 190 -> "Сто деведесет денари".',
  },
  {
    id: 'c3',
    title: 'Hitung Uang Kembalian',
    story:
      'Belanjaan Anda 350 денари. Anda membayar dengan selembar 500 денари. Berapa kembalian yang seharusnya Anda terima?',
    options: [
      { value: 150, label: '150 ден. · сто педесет денари' },
      { value: 250, label: '250 ден. · двесте педесет денари' },
      { value: 50, label: '50 ден. · педесет денари' },
    ],
    answer: 150,
    explain: '500 - 350 = 150 -> "Еве сто педесет денари кусур." (кусур = uang kembalian).',
  },
];

export const NumberDenarMarketLab: React.FC = () => {
  const [tab, setTab] = useState<'denar' | 'clock' | 'market'>('denar');
  const [amount, setAmount] = useState<number>(350);
  const [hour, setHour] = useState<number>(14);
  const [minute, setMinute] = useState<number>(30);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const phraseMk = useMemo(() => denarPhrase(amount), [amount]);
  const phraseLat = useMemo(() => transliterateCyrillicToLatin(phraseMk), [phraseMk]);
  const clockData = useMemo(() => buildClockMacedonian(hour, minute), [hour, minute]);

  // SVG analog clock angles
  const minuteAngle = minute * 6;
  const hourAngle = ((hour % 12) + minute / 60) * 30;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
            <Banknote className="h-3.5 w-3.5" /> Lab Interaktif · Modul 4
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Kalkulator Denar, Jam &amp; Simulasi Pasar
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Ubah angka 0–9999 ke kalimat Makedonia, atur jam (<em>Колку е часот?</em>), dan pecahkan 3 transaksi pasar.
          </p>
        </div>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'denar', label: 'Angka & Denar (0–9999)' },
            { id: 'clock', label: 'Jam (Колку е часот?)' },
            { id: 'market', label: '3 Tantangan Pasar' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
              tab === t.id
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'denar' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Masukkan nominal (0 – 9999 MKD)
              </label>
              <input
                type="number"
                min={0}
                max={9999}
                value={amount}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setAmount(Number.isNaN(v) ? 0 : Math.max(0, Math.min(9999, v)));
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-2xl font-extrabold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 dark:border-slate-600 dark:bg-slate-950 dark:text-white"
              />
              <div className="flex flex-wrap gap-1.5">
                {[1, 10, 50, 100, 500, 1000].map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setAmount((prev) => Math.min(9999, prev + step))}
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer dark:border-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                  >
                    +{step}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setAmount(0)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="w-full text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Harga umum di Skopje:
                </span>
                {[
                  { label: 'Kopi 100', val: 100 },
                  { label: 'Burek 75', val: 75 },
                  { label: 'Bus 40', val: 40 },
                  { label: 'Makan 350', val: 350 },
                  { label: 'Sepatu 2500', val: 2500 },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setAmount(p.val)}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-emerald-400 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    Cara Membaca ({amount} ден.)
                  </span>
                  <MkSpeakButton text={phraseMk} compact />
                </div>
                <p className="mt-2 text-2xl font-extrabold leading-snug text-slate-900 dark:text-white">
                  {phraseMk}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                  {phraseLat}
                </p>
              </div>
              <div className="mt-4 rounded-xl border border-emerald-200/80 bg-white/90 p-3 text-xs text-slate-700 dark:border-emerald-900 dark:bg-slate-900 dark:text-slate-300">
                <p>
                  <strong>Perkiraan ilustratif:</strong> ± Rp {(amount * 290).toLocaleString('id-ID')}{' '}
                  <span className="text-slate-500">(patokan kasar ~Rp 290/MKD — selalu cek kurs aktual!).</span>
                </p>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  Aturan jamak mudah: akhiran <strong>1</strong> (kecuali 11) memakai <strong>денар</strong>; lainnya
                  memakai <strong>денари</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'clock' && (
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-5 dark:border-slate-700 dark:bg-slate-800/50">
            <svg viewBox="0 0 120 120" className="h-40 w-40 drop-shadow-sm">
              <circle cx="60" cy="60" r="54" className="fill-white stroke-emerald-500 dark:fill-slate-900" strokeWidth="4" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <line
                  key={deg}
                  x1="60"
                  y1="12"
                  x2="60"
                  y2={deg % 90 === 0 ? '20' : '16'}
                  transform={`rotate(${deg} 60 60)`}
                  className="stroke-slate-400 dark:stroke-slate-500"
                  strokeWidth={deg % 90 === 0 ? '2.5' : '1.5'}
                />
              ))}
              {/* Hour hand */}
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="34"
                transform={`rotate(${hourAngle} 60 60)`}
                className="stroke-slate-900 dark:stroke-white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Minute hand */}
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="20"
                transform={`rotate(${minuteAngle} 60 60)`}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="60" cy="60" r="3.5" className="fill-emerald-600" />
            </svg>
            <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
              {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')}
            </p>
          </div>

          <div className="space-y-4 md:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                <label className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span>Jam (0–23)</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">{hour}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={23}
                  value={hour}
                  onChange={(e) => setHour(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                <label className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span>Menit (kelipatan 5)</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">
                    {String(minute).padStart(2, '0')}
                  </span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={55}
                  step={5}
                  value={minute}
                  onChange={(e) => setMinute(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <Clock className="h-3.5 w-3.5" /> Колку е часот? (Jam berapa sekarang?)
                </span>
                <MkSpeakButton text={clockData.official} compact />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Bentuk Resmi / Jelas
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white">{clockData.official}</p>
                <p className="font-mono text-xs text-emerald-800 dark:text-emerald-300">
                  {transliterateCyrillicToLatin(clockData.official)}
                </p>
              </div>
              <div className="pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Gaya Percakapan Sehari-hari
                </p>
                <p className="text-base font-bold text-slate-800 dark:text-slate-100">{clockData.colloquial}</p>
                <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
                  {transliterateCyrillicToLatin(clockData.colloquial)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'market' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {MARKET_CHALLENGES.map((ch, idx) => {
            const picked = answers[ch.id];
            const isDone = picked !== undefined;
            const isOk = picked === ch.answer;
            return (
              <div
                key={ch.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50"
              >
                <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Tantangan {idx + 1} · {ch.title}
                </span>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                  {ch.story}
                </p>
                <div className="mt-3 space-y-2">
                  {ch.options.map((opt) => {
                    const selected = picked === opt.value;
                    const rightOpt = opt.value === ch.answer;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
                    if (isDone && rightOpt) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (isDone && selected && !rightOpt) {
                      cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                    }
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [ch.id]: opt.value }))}
                        className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${cls}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {isDone && (
                  <p
                    className={`mt-3 rounded-lg p-2 text-[11px] leading-snug ${
                      isOk
                        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                        : 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                    }`}
                  >
                    <strong>{isOk ? 'Benar!' : 'Cek lagi:'}</strong> {ch.explain}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
