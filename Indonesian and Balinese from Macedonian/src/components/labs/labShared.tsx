import React, { useState } from 'react';
import { Volume2, VolumeX, MapPin, Copy, Check } from 'lucide-react';
import { useIndonesianVoice } from '../../utils/speech';
import { useCourse } from '../../context/CourseContext';
import { REGISTER_META } from '../../data/vocabCategories';
import type { SpeechRegister } from '../../types/course';

export const SpeakButton: React.FC<{
  text: string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}> = ({ text, label, size = 'sm', className = '' }) => {
  const { available, speak } = useIndonesianVoice();
  const [pulse, setPulse] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!available) return;
    const ok = speak(text);
    if (ok) {
      setPulse(true);
      setTimeout(() => setPulse(false), 750);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!available}
      aria-label={available ? `Слушни на индонезиски: ${text}` : 'Нема индонезиски глас на овој уред'}
      className={`inline-flex items-center gap-1.5 rounded-xl border font-medium transition active:scale-95 ${
        size === 'md' ? 'px-3 py-2 text-xs' : 'px-2.5 py-1.5 text-[11px]'
      } ${
        available
          ? pulse
            ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-500 dark:bg-amber-900/60 dark:text-amber-200'
            : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-900/60'
          : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-500'
      } ${className}`}
    >
      {available ? (
        <Volume2 className={`shrink-0 ${size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'} ${pulse ? 'animate-pulse' : ''}`} />
      ) : (
        <VolumeX className={`shrink-0 ${size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'}`} />
      )}
      {label ? <span>{label}</span> : <span>{available ? 'ID' : 'Без звук'}</span>}
    </button>
  );
};

export const CopyButton: React.FC<{
  text: string;
  label?: string;
  className?: string;
}> = ({ text, label = 'Копирај', className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked on insecure context; silent fallback
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span className="text-emerald-600 dark:text-emerald-400">Копирано!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

export const RegisterBadge: React.FC<{ register: SpeechRegister; compact?: boolean }> = ({
  register,
  compact = false,
}) => {
  const meta = REGISTER_META[register];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${meta.badgeClass}`}
    >
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
};

export const LabShell: React.FC<{
  badge: string;
  title: string;
  subtitle: string;
  accentGradient: string;
  icon: React.ReactNode;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
}> = ({ badge, title, subtitle, accentGradient, icon, rightSlot, children }) => {
  return (
    <div className="my-6 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className={`bg-gradient-to-r ${accentGradient} px-5 py-4 text-white sm:px-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              {icon}
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                {badge}
              </div>
              <h3 className="font-display text-lg font-extrabold leading-snug sm:text-xl">
                {title}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                {subtitle}
              </p>
            </div>
          </div>
          {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
        </div>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
};

export const LangPairCard: React.FC<{
  idText: string;
  idPhonetic?: string;
  baliDenpasar: string;
  baliBuleleng?: string;
  baliPhonetic?: string;
  baliBulelengPhonetic?: string;
  baliAlus?: string;
  mk?: string;
  register?: SpeechRegister;
  noteMk?: string;
  compact?: boolean;
}> = ({
  idText,
  idPhonetic,
  baliDenpasar,
  baliBuleleng,
  baliPhonetic,
  baliBulelengPhonetic,
  baliAlus,
  mk,
  register,
  noteMk,
  compact = false,
}) => {
  const { prefs } = useCourse();
  const showId = prefs.displayMode === 'both' || prefs.displayMode === 'id';
  const showBali = prefs.displayMode === 'both' || prefs.displayMode === 'bali';

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-slate-50/80 dark:border-slate-700/80 dark:bg-slate-800/60 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      {(mk || register) && (
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          {mk ? (
            <div className="text-sm font-bold text-slate-900 dark:text-white">{mk}</div>
          ) : (
            <span />
          )}
          {register ? <RegisterBadge register={register} compact /> : null}
        </div>
      )}

      <div className={`grid grid-cols-1 gap-2.5 ${showId && showBali ? 'md:grid-cols-2' : ''}`}>
        {showId && (
          <div className="rounded-xl border border-amber-200/80 bg-white p-3 dark:border-amber-900/60 dark:bg-slate-900/80">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Bahasa Indonesia
              </span>
              <SpeakButton text={idText} />
            </div>
            <div className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {idText}
            </div>
            {prefs.showPhonetic && idPhonetic && (
              <div className="mt-1 text-xs font-medium text-amber-800/85 dark:text-amber-300/85">
                /{idPhonetic}/
              </div>
            )}
          </div>
        )}

        {showBali && (
          <div className="rounded-xl border border-sky-200/80 bg-white p-3 dark:border-sky-900/60 dark:bg-slate-900/80">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Basa Bali · Денпасар
              </span>
              {baliAlus && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                  Alus: {baliAlus}
                </span>
              )}
            </div>
            <div className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {baliDenpasar}
            </div>
            {prefs.showPhonetic && baliPhonetic && (
              <div className="mt-1 text-xs font-medium text-sky-800/85 dark:text-sky-300/85">
                /{baliPhonetic}/
              </div>
            )}

            {baliBuleleng && (
              <div className="mt-2 rounded-lg border border-fuchsia-200/80 bg-fuchsia-50/70 px-2.5 py-1.5 dark:border-fuchsia-900/60 dark:bg-fuchsia-950/35">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-fuchsia-700 dark:text-fuchsia-300">
                  <MapPin className="h-3 w-3" />
                  Buleleng (Север)
                </div>
                <div className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                  {baliBuleleng}
                </div>
                {prefs.showPhonetic && baliBulelengPhonetic && (
                  <div className="text-[11px] font-medium text-fuchsia-800/85 dark:text-fuchsia-300/85">
                    /{baliBulelengPhonetic}/
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {noteMk && (
        <div className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {noteMk}
        </div>
      )}
    </div>
  );
};

export const DialectPill: React.FC<{ region: 'denpasar' | 'buleleng' }> = ({ region }) =>
  region === 'buleleng' ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-100 px-2.5 py-0.5 text-[11px] font-bold text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300">
      <MapPin className="h-3 w-3" /> Buleleng
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
      Denpasar
    </span>
  );
