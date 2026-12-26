import React, { useState, useMemo } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Gauge,
  Network,
  RefreshCw,
  Sliders,
  Thermometer,
  Wind,
  Wrench,
  XCircle,
  Zap,
  Cable,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { useLanguage } from '../../i18n/LanguageContext';

/* ============================================================================
 * LAB 7: AnalogScalingLab (analog-scaling-lab)
 * Siemens 4–20 mA / 0–10 V NORM_X -> SCALE_X Simulator
 * ============================================================================ */

type SensorPresetId = 'pressure' | 'cleanroom' | 'temperature';

interface SensorPreset {
  id: SensorPresetId;
  nameEn: string;
  nameMk: string;
  signalType: '4-20mA' | '0-10V';
  unit: string;
  engMin: number;
  engMax: number;
  sliderMin: number;
  sliderMax: number;
  defaultSignal: number;
  tagRaw: string;
  tagOut: string;
  icon: 'gauge' | 'wind' | 'temp';
}

const SENSOR_PRESETS: SensorPreset[] = [
  {
    id: 'pressure',
    nameEn: 'Pressure Transmitter (0–10 bar · 4–20 mA)',
    nameMk: 'Сензор за притисок (0–10 bar · 4–20 mA)',
    signalType: '4-20mA',
    unit: 'bar',
    engMin: 0.0,
    engMax: 10.0,
    sliderMin: 0.0,
    sliderMax: 24.0,
    defaultSignal: 12.0,
    tagRaw: 'IW_TankPressure',
    tagOut: 'rTankPressure_bar',
    icon: 'gauge',
  },
  {
    id: 'cleanroom',
    nameEn: 'Cleanroom ΔP (0–60 Pa · 4–20 mA)',
    nameMk: 'Чиста соба ΔP (0–60 Pa · 4–20 mA)',
    signalType: '4-20mA',
    unit: 'Pa',
    engMin: 0.0,
    engMax: 60.0,
    sliderMin: 0.0,
    sliderMax: 24.0,
    defaultSignal: 8.0,
    tagRaw: 'IW_Cleanroom_dP',
    tagOut: 'rCleanroom_Pa',
    icon: 'wind',
  },
  {
    id: 'temperature',
    nameEn: 'Tank Temperature (-20–150 °C · 0–10 V)',
    nameMk: 'Температура на резервоар (-20–150 °C · 0–10 V)',
    signalType: '0-10V',
    unit: '°C',
    engMin: -20.0,
    engMax: 150.0,
    sliderMin: -2.0,
    sliderMax: 12.5,
    defaultSignal: 5.0,
    tagRaw: 'IW_TankTemp',
    tagOut: 'rTankTemp_C',
    icon: 'temp',
  },
];

type AnalogDiagState = 'OK' | 'UNDERRANGE' | 'WIRE_BREAK' | 'OVERRANGE' | 'OVERFLOW';

function toHex16(val: number): string {
  return '16#' + ((val & 0xffff) >>> 0).toString(16).toUpperCase().padStart(4, '0');
}

export const AnalogScalingLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [presetId, setPresetId] = useState<SensorPresetId>('pressure');
  const [signal, setSignal] = useState<number>(12.0);

  const preset = SENSOR_PRESETS.find((p) => p.id === presetId) ?? SENSOR_PRESETS[0];

  const handleSelectPreset = (next: SensorPreset) => {
    setPresetId(next.id);
    setSignal(next.defaultSignal);
  };

  const computed = useMemo(() => {
    let rawInt = 0;
    let diag: AnalogDiagState = 'OK';

    if (preset.signalType === '4-20mA') {
      if (signal < 1.185) {
        rawInt = -32768;
        diag = 'WIRE_BREAK';
      } else if (signal < 4.0) {
        rawInt = Math.round(((signal - 4.0) / 16.0) * 27648);
        diag = rawInt < -4864 ? 'WIRE_BREAK' : 'UNDERRANGE';
      } else if (signal <= 20.0) {
        rawInt = Math.round(((signal - 4.0) / 16.0) * 27648);
        diag = 'OK';
      } else if (signal <= 22.81) {
        rawInt = Math.round(((signal - 4.0) / 16.0) * 27648);
        diag = 'OVERRANGE';
      } else {
        rawInt = 32767;
        diag = 'OVERFLOW';
      }
    } else {
      // 0-10V
      if (signal < -1.76) {
        rawInt = -32768;
        diag = 'WIRE_BREAK';
      } else if (signal < 0.0) {
        rawInt = Math.round((signal / 10.0) * 27648);
        diag = rawInt < -4864 ? 'WIRE_BREAK' : 'UNDERRANGE';
      } else if (signal <= 10.0) {
        rawInt = Math.round((signal / 10.0) * 27648);
        diag = 'OK';
      } else if (signal <= 11.75) {
        rawInt = Math.round((signal / 10.0) * 27648);
        diag = 'OVERRANGE';
      } else {
        rawInt = 32767;
        diag = 'OVERFLOW';
      }
    }

    const normVal = rawInt / 27648.0;
    const scaleVal = preset.engMin + normVal * (preset.engMax - preset.engMin);
    const isFault = diag === 'WIRE_BREAK' || diag === 'OVERFLOW';
    const clampedNorm = Math.max(0, Math.min(1, normVal));

    return {
      rawInt,
      hex: toHex16(rawInt),
      normVal,
      scaleVal,
      diag,
      isFault,
      clampedNorm,
    };
  }, [preset, signal]);

  const diagConfig: Record<
    AnalogDiagState,
    { labelEn: string; labelMk: string; descEn: string; descMk: string; badgeClass: string }
  > = {
    OK: {
      labelEn: 'OK · NOMINAL RANGE',
      labelMk: 'OK · НОМИНАЛЕН ОПСЕГ',
      descEn: 'Signal is inside the nominal Siemens 0..27648 span. NORM_X and SCALE_X values are valid.',
      descMk: 'Сигналот е во номиналниот Siemens опсег 0..27648. Вредностите од NORM_X и SCALE_X се валидни.',
      badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40',
    },
    UNDERRANGE: {
      labelEn: 'UNDERRANGE (< 0 INT)',
      labelMk: 'ПОД ОПСЕГ / UNDERRANGE (< 0 INT)',
      descEn:
        preset.signalType === '4-20mA'
          ? 'Below 4.0 mA (0 INT). NAMUR NE43 flags < 3.6 mA as transmitter fault; below 1.185 mA (-4864) triggers hard Wire Break!'
          : 'Negative voltage below 0.0 V. Check sensor zero calibration or ground reference.',
      descMk:
        preset.signalType === '4-20mA'
          ? 'Под 4.0 mA (0 INT). Според NAMUR NE43, < 3.6 mA е дефект на сензор, а под 1.185 mA (-4864) е прекин на жица (Wire Break)!'
          : 'Негативен напон под 0.0 V. Проверете нулта калибрација или маса (GND).',
      badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40',
    },
    WIRE_BREAK: {
      labelEn: 'WIRE BREAK < -4864 (16#8000)',
      labelMk: 'ПРЕКИН НА ЖИЦА · WIRE BREAK < -4864',
      descEn:
        'Open circuit, blown 24V loop fuse, or disconnected transmitter! PLC receives -32768 (16#8000). Trigger process safe-stop alarm!',
      descMk:
        'Прекинат кабел, изгорен 24V осигурувач или исклучен сензор! PLC добива -32768 (16#8000). Активирајте аларм за безбедно запирање!',
      badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40',
    },
    OVERRANGE: {
      labelEn: 'OVERRANGE (27649..32511)',
      labelMk: 'НАД ОПСЕГ / OVERRANGE (27649..32511)',
      descEn:
        'Signal slightly exceeds 100% nominal span (up to 117.6%). Measurement is still readable, but warn operators of over-limit condition.',
      descMk:
        'Сигналот благо го надминува 100% опсегот (до 117.6%). Мерењето сè уште се чита, но треба предупредување за пречекорување.',
      badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40',
    },
    OVERFLOW: {
      labelEn: 'OVERFLOW 32767 (16#7FFF)',
      labelMk: 'ПРЕЛЕВАЊЕ · OVERFLOW 32767 (16#7FFF)',
      descEn:
        'Short circuit to +24V or severe sensor overload! Siemens analog module clamps raw INT to 32767 (16#7FFF). Invalidate reading immediately.',
      descMk:
        'Краток спој кон +24V или сериозно преоптоварување! Siemens модулот го заклучува INT на 32767 (16#7FFF). Означи мерење како невалидно.',
      badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40',
    },
  };

  const activeDiag = diagConfig[computed.diag];
  const signalUnit = preset.signalType === '4-20mA' ? 'mA' : 'V';

  const quickButtons =
    preset.signalType === '4-20mA'
      ? [
          { label: isMk ? 'Wire Break (0.0 mA)' : 'Wire Break (0.0 mA)', val: 0.0, tone: 'rose' },
          { label: isMk ? 'Под опсег (2.1 mA)' : 'Underflow / Low (2.1 mA)', val: 2.1, tone: 'amber' },
          { label: '0% (4.0 mA)', val: 4.0, tone: 'emerald' },
          { label: '50% (12.0 mA)', val: 12.0, tone: 'emerald' },
          { label: '100% (20.0 mA)', val: 20.0, tone: 'emerald' },
          { label: isMk ? 'Overrange (21.5 mA)' : 'Overrange (21.5 mA)', val: 21.5, tone: 'amber' },
          { label: isMk ? 'Overflow (23.5 mA)' : 'Overflow (23.5 mA)', val: 23.5, tone: 'rose' },
        ]
      : [
          { label: isMk ? 'Underflow (-1.9 V)' : 'Underflow (-1.9 V)', val: -1.9, tone: 'rose' },
          { label: isMk ? 'Под опсег (-0.5 V)' : 'Underrange (-0.5 V)', val: -0.5, tone: 'amber' },
          { label: '0% (0.0 V)', val: 0.0, tone: 'emerald' },
          { label: '50% (5.0 V)', val: 5.0, tone: 'emerald' },
          { label: '100% (10.0 V)', val: 10.0, tone: 'emerald' },
          { label: isMk ? 'Overrange (11.0 V)' : 'Overrange (11.0 V)', val: 11.0, tone: 'amber' },
          { label: isMk ? 'Overflow (12.2 V)' : 'Overflow (12.2 V)', val: 12.2, tone: 'rose' },
        ];

  const sclCode = `// TIA Portal SCL — Analog Scaling with Wire-Break & Overflow Guard
IF "${preset.tagRaw}" < -4864 OR "${preset.tagRaw}" = 32767 THEN
    #bSensorFault := TRUE;   // ${computed.isFault ? 'ACTIVE FAULT!' : 'Currently FALSE'}
    "${preset.tagOut}" := 0.0;  // Safe fallback value
ELSE
    #bSensorFault := FALSE;
    #rNorm := NORM_X(MIN := 0, VALUE := "${preset.tagRaw}", MAX := 27648); // = ${computed.normVal.toFixed(3)}
    "${preset.tagOut}" := SCALE_X(MIN := ${preset.engMin.toFixed(1)}, VALUE := #rNorm, MAX := ${preset.engMax.toFixed(1)}); // = ${computed.scaleVal.toFixed(2)} ${preset.unit}
END_IF;`;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-cyan-600/10 via-sky-600/10 to-indigo-600/10 dark:from-cyan-500/15 dark:via-sky-500/10 dark:to-indigo-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'Симулатор за аналогно скалирање (NORM_X → SCALE_X)'
                : 'Siemens Analog Scaling Simulator (NORM_X → SCALE_X)'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Тестирајте 4–20 mA / 0–10 V сигнали, Wire Break (-32768) и Overflow (32767)'
                : 'Test 4–20 mA / 0–10 V transmitters, Wire Break (-32768), and Overflow (32767)'}
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${activeDiag.badgeClass}`}
        >
          {computed.diag === 'OK' ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5" />
          )}
          {isMk ? activeDiag.labelMk : activeDiag.labelEn}
        </span>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Sensor Preset Selector */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            {isMk ? '1. Избери тип на индустриски сензор' : '1. Select Industrial Sensor Preset'}
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {SENSOR_PRESETS.map((p) => {
              const active = p.id === presetId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950/50 text-cyan-900 dark:text-cyan-100 ring-2 ring-cyan-500/25'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {p.icon === 'gauge' && <Gauge className="w-4 h-4 shrink-0 text-cyan-600 dark:text-cyan-400" />}
                  {p.icon === 'wind' && <Wind className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />}
                  {p.icon === 'temp' && <Thermometer className="w-4 h-4 shrink-0 text-orange-500" />}
                  <span className="text-xs sm:text-sm font-semibold leading-snug">
                    {isMk ? p.nameMk : p.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Physical Signal Slider + Quick Fault Tests */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? '2. Физички влезен сигнал на аналогната картичка' : '2. Physical Input Signal to Analog Module'}
            </span>
            <span className="font-mono text-lg font-extrabold text-cyan-700 dark:text-cyan-300">
              {signal.toFixed(1)} {signalUnit}
            </span>
          </div>
          <input
            type="range"
            min={preset.sliderMin}
            max={preset.sliderMax}
            step={0.1}
            value={signal}
            onChange={(e) => setSignal(parseFloat(e.target.value))}
            className="w-full accent-cyan-600 cursor-pointer h-2.5 rounded-lg"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {quickButtons.map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => setSignal(btn.val)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  btn.tone === 'rose'
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50'
                    : btn.tone === 'amber'
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Stage Pipeline Readout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Stage 1: Physical */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Фаза 1 · Сензор' : 'Stage 1 · Field Signal'}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
              {signal.toFixed(1)} <span className="text-sm font-semibold text-slate-500">{signalUnit}</span>
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {preset.signalType === '4-20mA'
                ? isMk
                  ? 'Жива нула (4 mA = 0%)'
                  : 'Live Zero (4 mA = 0%)'
                : isMk
                  ? 'Напонски влез (0–10 V)'
                  : 'Voltage Input (0–10 V)'}
            </div>
          </div>

          {/* Stage 2: Raw Siemens INT */}
          <div
            className={`rounded-xl border p-3.5 ${
              computed.isFault
                ? 'border-rose-400 dark:border-rose-700 bg-rose-50/70 dark:bg-rose-950/40'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Фаза 2 · Суров INT' : 'Stage 2 · Raw Siemens INT'}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
              {computed.rawInt}
            </div>
            <div className="mt-1 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
              <span>Hex: {computed.hex}</span>
              <span>0..27648</span>
            </div>
          </div>

          {/* Stage 3: NORM_X */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              Stage 3 · NORM_X (REAL)
            </div>
            <div className="mt-1.5 font-mono text-2xl font-extrabold text-cyan-700 dark:text-cyan-300">
              {computed.isFault ? 'FAULT' : computed.normVal.toFixed(3)}
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className={`h-full transition-all duration-150 ${
                  computed.isFault
                    ? 'bg-rose-500 w-full'
                    : computed.diag === 'OK'
                      ? 'bg-cyan-500'
                      : 'bg-amber-500'
                }`}
                style={{ width: computed.isFault ? '100%' : `${Math.round(computed.clampedNorm * 100)}%` }}
              />
            </div>
          </div>

          {/* Stage 4: SCALE_X */}
          <div
            className={`rounded-xl border p-3.5 ${
              computed.isFault
                ? 'border-rose-400 dark:border-rose-700 bg-rose-50/70 dark:bg-rose-950/40'
                : 'border-emerald-300 dark:border-emerald-700/60 bg-emerald-50/50 dark:bg-emerald-950/25'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Stage 4 · SCALE_X ({preset.unit})
            </div>
            <div className="mt-1.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
              {computed.isFault ? (
                <span className="text-rose-600 dark:text-rose-400">0.00 {preset.unit}</span>
              ) : (
                <>
                  {computed.scaleVal.toFixed(2)}{' '}
                  <span className="text-sm font-semibold text-slate-500">{preset.unit}</span>
                </>
              )}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {computed.isFault
                ? isMk
                  ? 'Заштитно блокирано (Safe Fallback)'
                  : 'Clamped by Fault Guard'
                : `${preset.engMin} .. ${preset.engMax} ${preset.unit}`}
            </div>
          </div>
        </div>

        {/* Diagnostic explanation banner */}
        <div className={`rounded-xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${activeDiag.badgeClass}`}>
          {computed.diag === 'OK' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="font-bold mr-1.5">{isMk ? 'Дијагностика:' : 'Diagnostic Status:'}</span>
            {isMk ? activeDiag.descMk : activeDiag.descEn}
          </div>
        </div>

        {/* Generated SCL Code */}
        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
          <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono font-semibold text-cyan-400">FC_ScaleAnalog.scl</span>
            <span>{isMk ? 'Автоматски генериран SCL код' : 'Live Generated TIA Portal SCL'}</span>
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed">
            <code>{sclCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 8: PidTunerLab (pid-tuner-lab)
 * Interactive PID_Compact Step-Response Tuner with Recharts
 * ============================================================================ */

interface PidPreset {
  id: string;
  labelEn: string;
  labelMk: string;
  sp: number;
  kp: number;
  ti: number;
  td: number;
  integralDisabled: boolean;
}

const PID_PRESETS: PidPreset[] = [
  {
    id: 'optimal',
    labelEn: 'Well-Tuned Optimal',
    labelMk: 'Оптимално наштиман',
    sp: 70,
    kp: 2.1,
    ti: 12,
    td: 1.4,
    integralDisabled: false,
  },
  {
    id: 'sluggish',
    labelEn: 'Sluggish / Too Slow',
    labelMk: 'Бавен / Тромав одзив',
    sp: 70,
    kp: 0.45,
    ti: 45,
    td: 0.0,
    integralDisabled: false,
  },
  {
    id: 'oscillating',
    labelEn: 'Oscillating / Unstable',
    labelMk: 'Осцилира / Нестабилен',
    sp: 70,
    kp: 5.2,
    ti: 3,
    td: 0.0,
    integralDisabled: false,
  },
  {
    id: 'p-only',
    labelEn: 'P-Only Steady-State Offset',
    labelMk: 'Само P (трајна грешка)',
    sp: 70,
    kp: 1.5,
    ti: 60,
    td: 0.0,
    integralDisabled: true,
  },
];

export const PidTunerLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [sp, setSp] = useState<number>(70);
  const [kp, setKp] = useState<number>(2.1);
  const [ti, setTi] = useState<number>(12);
  const [td, setTd] = useState<number>(1.4);
  const [integralDisabled, setIntegralDisabled] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string>('optimal');

  const applyPreset = (p: PidPreset) => {
    setSp(p.sp);
    setKp(p.kp);
    setTi(p.ti);
    setTd(p.td);
    setIntegralDisabled(p.integralDisabled);
    setActivePreset(p.id);
  };

  const sim = useMemo(() => {
    const ambient = 20.0;
    const dt = 0.5; // 0.5s internal integration step, sampled every 1s for 60 steps
    const totalSeconds = 60;
    const subStepsPerSec = Math.round(1 / dt);

    // 2nd-order thermal/pressure plant: thermal lag + actuator lag
    let pv = ambient;
    let pvRate = 0;
    let actuator = 0;
    let integral = 0;
    let prevPv = ambient;

    const points: { t: number; sp: number; pv: number; out: number }[] = [];
    let maxPv = ambient;

    for (let sec = 0; sec <= totalSeconds; sec++) {
      points.push({
        t: sec,
        sp: Number(sp.toFixed(1)),
        pv: Number(pv.toFixed(1)),
        out: Number(actuator.toFixed(1)),
      });

      if (pv > maxPv) maxPv = pv;

      for (let s = 0; s < subStepsPerSec; s++) {
        const err = sp - pv;

        // Derivative on measurement (avoids derivative kick on SP change, just like Siemens PID_Compact)
        const dPv = (pv - prevPv) / dt;
        prevPv = pv;

        // Provisional PID output
        const pTerm = kp * err;
        const dTerm = -kp * td * dPv;

        let candidateOut = pTerm + integral + dTerm;
        const clampedOut = Math.max(0, Math.min(100, candidateOut));

        // Conditional integration (anti-windup)
        if (!integralDisabled && ti > 0) {
          const isSaturatedHigh = candidateOut > 100 && err > 0;
          const isSaturatedLow = candidateOut < 0 && err < 0;
          if (!isSaturatedHigh && !isSaturatedLow) {
            integral += (kp / ti) * err * dt;
            integral = Math.max(-50, Math.min(110, integral));
          }
        }

        // Plant dynamics: 2nd-order underdamped/lagged thermal process (gain = 1.05 °C per % output above ambient)
        actuator += ((clampedOut - actuator) / 2.2) * dt;
        const targetTemp = ambient + actuator * 0.95;
        const accel = (targetTemp - pv - 3.6 * pvRate) / 5.5;
        pvRate += accel * dt;
        pv += pvRate * dt;
        pv = Math.max(0, Math.min(130, pv));
      }
    }

    const stepSize = Math.max(1, sp - ambient);
    const overshootPct = maxPv > sp ? ((maxPv - sp) / stepSize) * 100 : 0;
    const finalPv = points[points.length - 1].pv;
    const steadyStateError = Math.abs(sp - finalPv);

    // Check oscillation in last 20 seconds
    const tail = points.slice(40).map((pt) => pt.pv);
    const tailSpan = Math.max(...tail) - Math.min(...tail);
    const isOscillating = tailSpan > 4.5 || overshootPct > 30;

    // Settling time (last time outside ±2.5% of step size)
    const band = Math.max(1.5, stepSize * 0.03);
    let settlingSec: number | null = null;
    if (!isOscillating && steadyStateError <= band) {
      let lastOutIdx = 0;
      for (let i = 0; i < points.length; i++) {
        if (Math.abs(points[i].pv - sp) > band) {
          lastOutIdx = i;
        }
      }
      settlingSec = Math.min(totalSeconds, lastOutIdx + 1);
    }

    let diagnosisEn = '';
    let diagnosisMk = '';
    let statusTone: 'emerald' | 'amber' | 'rose' = 'emerald';

    if (isOscillating) {
      statusTone = 'rose';
      diagnosisEn =
        'Oscillating / Unstable! Proportional gain (Kp) is too aggressive or Integral Time (Ti) is too short. Lower Kp by 30–50%, increase Ti, or add small Derivative (Td) damping.';
      diagnosisMk =
        'Осцилира / Нестабилно! Пропорционалното засилување (Kp) е преголемо или интегралното време (Ti) е прекратко. Намалете Kp за 30–50%, зголемете Ti или додајте мал D-член (Td).';
    } else if (integralDisabled || steadyStateError > 2.5) {
      statusTone = 'amber';
      diagnosisEn = integralDisabled
        ? 'Steady-State Offset (Proportional Droop)! Without Integral action (Ti), a P-only controller can never eliminate steady-state error because zero error produces zero heater output.'
        : 'Sluggish response — PV has not reached Setpoint within 60 s. Increase Kp slightly or shorten Ti so the integral term closes the remaining gap faster.';
      diagnosisMk = integralDisabled
        ? 'Трајна грешка (Steady-State Offset)! Без интегрално дејство (Ti), само P-регулатор никогаш не може целосно да ја достигне зададената вредност (SP).'
        : 'Премногу бавен одзив — PV не го достигна Setpoint за 60 секунди. Зголемете Kp или намалете Ti за побрзо затворање на грешката.';
    } else if (overshootPct > 12) {
      statusTone = 'amber';
      diagnosisEn =
        'Noticeable overshoot (> 12%). Acceptable for tank level, risky for pharma reactors! Slightly reduce Kp or increase Td (1.0–2.5 s) to brake the approach.';
      diagnosisMk =
        'Забележителен прелет / Overshoot (> 12%). Прифатливо за ниво, но ризично за фармацевтски реактор! Намалете Kp или додајте Td (1.0–2.5 s) за сопирање.';
    } else {
      statusTone = 'emerald';
      diagnosisEn =
        'Well-Tuned PID_Compact Response! Fast rise, minimal overshoot, and zero steady-state error. Ready for commissioning in Automatic Mode (Mode = 3).';
      diagnosisMk =
        'Одлично наштиман PID_Compact одзив! Брзо достигнување, минимален overshoot и нула трајна грешка. Подготвено за автоматски режим (Mode = 3).';
    }

    return {
      points,
      overshootPct,
      settlingSec,
      steadyStateError,
      isOscillating,
      diagnosisEn,
      diagnosisMk,
      statusTone,
    };
  }, [sp, kp, ti, td, integralDisabled]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-indigo-600/10 via-cyan-600/10 to-emerald-600/10 dark:from-indigo-500/15 dark:via-cyan-500/10 dark:to-emerald-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'PID_Compact Симулатор за штимање (Step-Response)'
                : 'Siemens PID_Compact Step-Response Tuner'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Прилагодете Kp, Ti и Td за да го видите одзивот на процесот во реално време'
                : 'Tune Kp, Ti, and Td live and inspect overshoot, settling time, and steady-state error'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold">
            <span className="w-2.5 h-0.5 bg-amber-500 inline-block" /> SP ({sp}°C)
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-bold">
            <span className="w-2.5 h-0.5 bg-cyan-500 inline-block" /> PV
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Presets */}
        <div className="flex flex-wrap gap-2">
          {PID_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                activePreset === p.id
                  ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              {isMk ? p.labelMk : p.labelEn}
            </button>
          ))}
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Прелет (Overshoot)' : 'Overshoot'}
            </div>
            <div
              className={`mt-1 font-mono text-lg sm:text-2xl font-extrabold ${
                sim.overshootPct > 20
                  ? 'text-rose-600 dark:text-rose-400'
                  : sim.overshootPct > 10
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {sim.overshootPct.toFixed(1)}%
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Смирување' : 'Settling Time'}
            </div>
            <div className="mt-1 font-mono text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {sim.isOscillating
                ? isMk
                  ? 'Нестабилно'
                  : 'Unstable'
                : sim.settlingSec !== null
                  ? `${sim.settlingSec} s`
                  : '> 60 s'}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Трајна грешка' : 'Steady-State Err'}
            </div>
            <div
              className={`mt-1 font-mono text-lg sm:text-2xl font-extrabold ${
                sim.steadyStateError > 2.5
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {sim.steadyStateError.toFixed(1)} °C
            </div>
          </div>
        </div>

        {/* Main Grid: Chart + Sliders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Chart */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 sm:p-4">
            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sim.points} margin={{ top: 10, right: 16, left: -12, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#64748b" strokeOpacity={0.22} />
                  <XAxis
                    dataKey="t"
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    tickFormatter={(v) => `${v}s`}
                  />
                  <YAxis domain={[0, 110]} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `${v}°`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                    labelFormatter={(v) => `${isMk ? 'Време' : 'Time'}: ${v} s`}
                  />
                  <ReferenceLine y={sp} stroke="#f59e0b" strokeDasharray="6 4" strokeWidth={2} />
                  <Line
                    type="monotone"
                    dataKey="sp"
                    name={isMk ? 'Зададена (SP)' : 'Setpoint (SP)'}
                    stroke="#f59e0b"
                    strokeDasharray="6 4"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="pv"
                    name={isMk ? 'Процесна (PV)' : 'Process Value (PV)'}
                    stroke="#06b6d4"
                    strokeWidth={3}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sliders */}
          <div className="lg:col-span-5 space-y-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4">
            {/* SP */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">
                  {isMk ? 'Зададена вредност · Setpoint (SP)' : 'Setpoint (SP)'}
                </span>
                <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">{sp} °C</span>
              </div>
              <input
                type="range"
                min={35}
                max={95}
                step={5}
                value={sp}
                onChange={(e) => {
                  setSp(Number(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Kp */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">
                  {isMk ? 'Пропорционално засилување · Gain (Kp)' : 'Proportional Gain (Kp)'}
                </span>
                <span className="font-mono text-cyan-700 dark:text-cyan-300 font-bold">{kp.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={6.0}
                step={0.1}
                value={kp}
                onChange={(e) => {
                  setKp(Number(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-cyan-600 cursor-pointer"
              />
            </div>

            {/* Ti */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">
                  {isMk ? 'Интегрално време · Ti (sec)' : 'Integral Time (Ti)'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIntegralDisabled((v) => !v);
                      setActivePreset('custom');
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer border ${
                      integralDisabled
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/40'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                    }`}
                  >
                    {integralDisabled ? 'I = OFF' : 'I = ON'}
                  </button>
                  <span className="font-mono text-indigo-700 dark:text-indigo-300 font-bold">
                    {integralDisabled ? '∞' : `${ti} s`}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={2}
                max={60}
                step={1}
                disabled={integralDisabled}
                value={ti}
                onChange={(e) => {
                  setTi(Number(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-indigo-600 cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Td */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">
                  {isMk ? 'Диференцијално време · Td (sec)' : 'Derivative Time (Td)'}
                </span>
                <span className="font-mono text-violet-700 dark:text-violet-300 font-bold">{td.toFixed(1)} s</span>
              </div>
              <input
                type="range"
                min={0}
                max={6}
                step={0.2}
                value={td}
                onChange={(e) => {
                  setTd(Number(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-violet-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Tuning Diagnosis Advice */}
        <div
          className={`rounded-xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${
            sim.statusTone === 'emerald'
              ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : sim.statusTone === 'amber'
                ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          {sim.statusTone === 'emerald' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="font-bold mr-1.5">{isMk ? 'Дијагноза на штимање:' : 'Tuning Diagnosis:'}</span>
            {isMk ? sim.diagnosisMk : sim.diagnosisEn}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 9: ProfinetTroubleshooterLab (profinet-troubleshooter)
 * Interactive PROFINET Topology & Red BF LED Troubleshooter (4 Factory Faults)
 * ============================================================================ */

type PnFixAction = 'assign-name' | 'fix-ip' | 'reconnect-ring' | 'reboot-plc';

interface PnScenario {
  id: string;
  faultNodeId: string;
  titleEn: string;
  titleMk: string;
  symptomEn: string;
  symptomMk: string;
  configName: string;
  actualName: string;
  configIp: string;
  actualIp: string;
  subnet: string;
  portStatusEn: string;
  portStatusMk: string;
  correctAction: PnFixAction;
  whyEn: string;
  whyMk: string;
  isWarningOnly?: boolean;
}

const PN_SCENARIOS: PnScenario[] = [
  {
    id: 'name-mismatch',
    faultNodeId: 'et200sp',
    titleEn: '1. ET200SP_St03 · Blinking Red BF',
    titleMk: '1. ET200SP_St03 · Трепка црвен BF',
    symptomEn: 'Station 3 remote I/O rack stopped responding. CPU ERROR LED blinks red; ET200SP BF LED blinks red.',
    symptomMk: 'Remote I/O станицата 3 не одговара. CPU ERROR LED трепка црвено; ET200SP BF LED трепка црвено.',
    configName: 'et200sp-st03',
    actualName: 'et200sp_st03',
    configIp: '192.168.0.21',
    actualIp: '0.0.0.0 (Waiting for DCP)',
    subnet: '255.255.255.0',
    portStatusEn: 'Port 1: Link UP 100Mbps Full Duplex',
    portStatusMk: 'Порт 1: Линк UP 100Mbps Full Duplex',
    correctAction: 'assign-name',
    whyEn:
      'PROFINET IO Controllers match devices strictly by PROFINET Device Name (DNS-compliant, lowercase, hyphens only — NEVER underscores!). Because the rack held "et200sp_st03" instead of "et200sp-st03", the CPU refused to assign its IP or exchange cyclic I/O.',
    whyMk:
      'PROFINET IO контролерот ги препознава уредите строго по PROFINET Device Name (само мали букви и цртички — НИКОГАШ долна црта!). Бидејќи модулот имаше "et200sp_st03" наместо "et200sp-st03", CPU не можеше да му додели IP и да воспостави комуникација.',
  },
  {
    id: 'ip-subnet',
    faultNodeId: 'sinamics',
    titleEn: '2. SINAMICS_Conv2 · Wrong Subnet',
    titleMk: '2. SINAMICS_Conv2 · Погрешна подмрежа',
    symptomEn: 'Conveyor 2 VFD cannot be reached by PLC (192.168.0.1). Red BF LED on CU240E-2 PN.',
    symptomMk: 'Фреквентниот регулатор за лента 2 е недостапен за PLC (192.168.0.1). Црвен BF LED на CU240E-2 PN.',
    configName: 'sinamics-conv2',
    actualName: 'sinamics-conv2',
    configIp: '192.168.0.40',
    actualIp: '192.168.1.40 (Wrong Subnet!)',
    subnet: '255.255.255.0',
    portStatusEn: 'Port 1: Link UP 100Mbps Full Duplex',
    portStatusMk: 'Порт 1: Линк UP 100Mbps Full Duplex',
    correctAction: 'fix-ip',
    whyEn:
      'The PLC is on 192.168.0.1/24 while the drive was manually pre-commissioned with 192.168.1.40/24 (different Layer-3 subnet!). Correcting the IP to 192.168.0.40 inside the PLC subnet immediately restores cyclic Telegram 1 exchange.',
    whyMk:
      'PLC-то е на 192.168.0.1/24, додека драјвот бил рачно конфигуриран на 192.168.1.40/24 (различна подмрежа!). Поправката на IP адресата на 192.168.0.40 во истата подмрежа веднаш ја враќа цикличната комуникација.',
  },
  {
    id: 'spare-blank',
    faultNodeId: 'vision',
    titleEn: '3. VisionCam_Cognex · Blank Spare Name',
    titleMk: '3. VisionCam_Cognex · Празно име по замена',
    symptomEn: 'Night shift replaced a damaged Cognex camera with a brand-new spare. PLC shows IO Device Not Found.',
    symptomMk: 'Ноќната смена замени оштетена Cognex камера со нова резервна. PLC пријавува IO Device Not Found.',
    configName: 'visioncam-cognex',
    actualName: '"" (Blank factory default)',
    configIp: '192.168.0.55',
    actualIp: '0.0.0.0 (No DCP Name)',
    subnet: '255.255.255.0',
    portStatusEn: 'Port 1: Link UP 100Mbps Full Duplex',
    portStatusMk: 'Порт 1: Линк UP 100Mbps Full Duplex',
    correctAction: 'assign-name',
    whyEn:
      'A brand-new PROFINET spare leaves the factory with a blank Device Name (""). Simply plugging in the Ethernet cable is not enough unless Topology-based auto-naming is configured — you must use TIA Portal "Assign PROFINET Device Name" (DCP) over MAC address!',
    whyMk:
      'Нов резервен PROFINET уред доаѓа од фабрика со празно Device Name (""). Само приклучување на Ethernet кабелот не е доволно — мора да употребите TIA Portal "Assign PROFINET Device Name" (DCP) преку MAC адресата!',
  },
  {
    id: 'mrp-ring',
    faultNodeId: 'switch',
    titleEn: '4. Switch_MRP_Ring · Ring Port 2 Open',
    titleMk: '4. Switch_MRP_Ring · Отворен MRP прстен',
    symptomEn: 'Production is STILL RUNNING, but SCALANCE switch & CPU show solid amber MAINT LED: MRP Ring Open!',
    symptomMk: 'Производството СÈ УШТЕ РАБОТИ, но SCALANCE switch и CPU светат портокалово MAINT: MRP прстенот е отворен!',
    configName: 'scalance-mrp-01',
    actualName: 'scalance-mrp-01',
    configIp: '192.168.0.2',
    actualIp: '192.168.0.2',
    subnet: '255.255.255.0',
    portStatusEn: 'Port 1: Link UP · Port 2 (Ring): LINK DOWN (Unplugged!)',
    portStatusMk: 'Порт 1: Линк UP · Порт 2 (Прстен): LINK DOWN (Исклучен!)',
    correctAction: 'reconnect-ring',
    whyEn:
      'Thanks to Media Redundancy Protocol (MRP), a single cable break does NOT stop the factory line (failover < 200 ms) — instead the switch raises a MAINT warning so maintenance can repair Port 2 before a second break takes the line down!',
    whyMk:
      'Благодарение на Media Redundancy Protocol (MRP), еден прекинат кабел НЕ ја запира линијата (префрлување < 200 ms) — наместо тоа се јавува MAINT предупредување за одржување да го врати Порт 2 пред втор прекин да направи застој!',
    isWarningOnly: true,
  },
];

interface TopoNode {
  id: string;
  label: string;
  roleEn: string;
  roleMk: string;
  ip: string;
}

const TOPO_NODES: TopoNode[] = [
  { id: 'cpu', label: 'CPU 1515-2 PN', roleEn: 'IO Controller', roleMk: 'IO контролер', ip: '192.168.0.1' },
  { id: 'switch', label: 'Switch_MRP_Ring', roleEn: 'SCALANCE X208 (MRP)', roleMk: 'SCALANCE X208 (MRP)', ip: '192.168.0.2' },
  { id: 'et200sp', label: 'ET200SP_St03', roleEn: 'Remote I/O', roleMk: 'Remote I/O станица', ip: '192.168.0.21' },
  { id: 'sinamics', label: 'SINAMICS_Conv2', roleEn: 'G120 VFD', roleMk: 'G120 фреквентен', ip: '192.168.0.40' },
  { id: 'vision', label: 'VisionCam_Cognex', roleEn: 'Vision Sensor', roleMk: 'Визиска камера', ip: '192.168.0.55' },
];

export const ProfinetTroubleshooterLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string>('et200sp');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const scenario = PN_SCENARIOS[scenarioIdx];
  const isSolved = !!solvedMap[scenario.id];
  const solvedCount = Object.values(solvedMap).filter(Boolean).length;

  const selectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedNodeId(PN_SCENARIOS[idx].faultNodeId);
    setFeedback(null);
  };

  const handleAction = (action: PnFixAction) => {
    if (action === scenario.correctAction) {
      setSolvedMap((prev) => ({ ...prev, [scenario.id]: true }));
      setFeedback({
        ok: true,
        msg: isMk ? scenario.whyMk : scenario.whyEn,
      });
    } else if (action === 'reboot-plc') {
      setFeedback({
        ok: false,
        msg: isMk
          ? 'Рестартирањето на PLC не го менува складираното DCP име, IP адресата или исклучениот кабел на теренскиот уред! Проверете ги параметрите во инспекторот.'
          : 'Power-cycling the PLC will NOT fix a wrong DCP Device Name, wrong subnet, or unplugged ring cable! Inspect the device online parameters first.',
      });
    } else {
      setFeedback({
        ok: false,
        msg: isMk
          ? 'Оваа акција не одговара на вистинскиот дефект во ова сценарио. Споредете ги Configured vs Online (DCP) вредностите на уред-картичката.'
          : 'That action does not match the root fault in this scenario. Compare Configured vs Online (DCP) fields in the inspector panel.',
      });
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-emerald-600/10 via-teal-600/10 to-sky-600/10 dark:from-emerald-500/15 dark:via-teal-500/10 dark:to-sky-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Network className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'PROFINET Топологија и BF LED дијагностика'
                : 'PROFINET Topology & Red BF LED Troubleshooter'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Решете 4 реални фабрички PROFINET дефекти и вратете ја мрежата во зелено'
                : 'Diagnose 4 real factory PROFINET faults and bring every station back to green RUN'}
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
          {isMk ? `Решени: ${solvedCount} / 4` : `Solved: ${solvedCount} / 4`}
        </span>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Scenario Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {PN_SCENARIOS.map((sc, idx) => {
            const active = idx === scenarioIdx;
            const done = !!solvedMap[sc.id];
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => selectScenario(idx)}
                className={`px-3 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100 ring-2 ring-teal-500/20'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <span className="truncate">{isMk ? sc.titleMk : sc.titleEn}</span>
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${sc.isWarningOnly ? 'bg-amber-500' : 'bg-rose-500 animate-pulse'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Fault Ticket Banner */}
        <div
          className={`rounded-xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${
            isSolved
              ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : scenario.isWarningOnly
                ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          {isSolved ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="font-bold mr-1.5">
              {isSolved
                ? isMk
                  ? 'РЕШЕНО:'
                  : 'RESOLVED:'
                : isMk
                  ? 'ФАБРИЧКИ АЛАРМ:'
                  : 'ACTIVE TICKET:'}
            </span>
            {isSolved
              ? isMk
                ? 'Сите PROFINET станици разменуваат циклични I/O податоци без грешки!'
                : 'All PROFINET devices are green and exchanging cyclic I/O data cleanly!'
              : isMk
                ? scenario.symptomMk
                : scenario.symptomEn}
          </div>
        </div>

        {/* Topology Node Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {TOPO_NODES.map((node) => {
            const isFaultNode = !isSolved && node.id === scenario.faultNodeId;
            const isCpuWarning = !isSolved && node.id === 'cpu';
            const isSelected = selectedNodeId === node.id;

            const runGreen = true;
            const bfBlink = isFaultNode && !scenario.isWarningOnly;
            const errBlink = isCpuWarning && !scenario.isWarningOnly;
            const maintAmber = (isFaultNode || isCpuWarning) && !!scenario.isWarningOnly;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-teal-500 ring-2 ring-teal-500/25 bg-teal-50/50 dark:bg-teal-950/30'
                    : isFaultNode
                      ? scenario.isWarningOnly
                        ? 'border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20'
                        : 'border-rose-400 dark:border-rose-700 bg-rose-50/40 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-2">
                  <Cpu className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold">
                    <span className="flex items-center gap-0.5 text-slate-500 dark:text-slate-400">
                      <span className={`w-2 h-2 rounded-full ${runGreen ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      RUN
                    </span>
                    <span className="flex items-center gap-0.5 text-slate-500 dark:text-slate-400">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          bfBlink || errBlink
                            ? 'bg-rose-500 animate-ping'
                            : maintAmber
                              ? 'bg-amber-500'
                              : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                      {node.id === 'cpu' ? (maintAmber ? 'MAINT' : 'ERR') : maintAmber ? 'MAINT' : 'BF'}
                    </span>
                  </div>
                </div>
                <div className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate">{node.label}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {isMk ? node.roleMk : node.roleEn}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">{node.ip}</div>
              </button>
            );
          })}
        </div>

        {/* Inspector + Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Online / DCP Inspector */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isMk ? 'Инспектор: TIA Hardware Config vs Online (DCP)' : 'Inspector: TIA Hardware Config vs Online (DCP)'}
              </span>
              <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                {TOPO_NODES.find((n) => n.id === selectedNodeId)?.label}
              </span>
            </div>

            {selectedNodeId === scenario.faultNodeId ? (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-slate-500 dark:text-slate-400">
                      <th className="py-1.5 pr-2">{isMk ? 'Параметар' : 'Parameter'}</th>
                      <th className="py-1.5 pr-2">{isMk ? 'Конфигурирано (TIA)' : 'Configured (TIA)'}</th>
                      <th className="py-1.5">{isMk ? 'Вистинско (Online DCP)' : 'Actual Online (DCP)'}</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono divide-y divide-slate-200/70 dark:divide-slate-700/70">
                    <tr>
                      <td className="py-2 pr-2 font-sans font-semibold text-slate-700 dark:text-slate-300">
                        Device Name
                      </td>
                      <td className="py-2 pr-2 text-slate-800 dark:text-slate-200">{scenario.configName}</td>
                      <td
                        className={`py-2 font-bold ${
                          !isSolved && scenario.configName !== scenario.actualName
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isSolved ? scenario.configName : scenario.actualName}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2 font-sans font-semibold text-slate-700 dark:text-slate-300">
                        IP / Subnet
                      </td>
                      <td className="py-2 pr-2 text-slate-800 dark:text-slate-200">{scenario.configIp}</td>
                      <td
                        className={`py-2 font-bold ${
                          !isSolved && scenario.configIp !== scenario.actualIp
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isSolved ? scenario.configIp : scenario.actualIp}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2 font-sans font-semibold text-slate-700 dark:text-slate-300">
                        {isMk ? 'Статус на порти' : 'Port Link Status'}
                      </td>
                      <td className="py-2 pr-2 font-sans text-slate-600 dark:text-slate-400">
                        {scenario.isWarningOnly ? 'MRP Ring Closed' : 'Link UP 100Mbps'}
                      </td>
                      <td
                        className={`py-2 font-sans font-semibold ${
                          !isSolved && scenario.isWarningOnly
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isSolved
                          ? isMk
                            ? 'Сите порти UP · Мрежа OK'
                            : 'All Ports UP · Link Healthy'
                          : isMk
                            ? scenario.portStatusMk
                            : scenario.portStatusEn}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                {isMk
                  ? `Овој уред е во нормална состојба (или пријавува далечинска грешка). Кликнете на станицата со црвен BF / портокалов MAINT LED (${TOPO_NODES.find((n) => n.id === scenario.faultNodeId)?.label}) за да ги видите деталите.`
                  : `This node has valid local parameters. Click the faulting station (${TOPO_NODES.find((n) => n.id === scenario.faultNodeId)?.label}) to inspect its Online vs Configured mismatch.`}
              </div>
            )}
          </div>

          {/* Fix Actions */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Инженерска корекција (TIA Online & Diagnostics)' : 'Engineering Action (TIA Online & Diagnostics)'}
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                disabled={isSolved}
                onClick={() => handleAction('assign-name')}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-slate-800 dark:text-slate-100 transition-all cursor-pointer disabled:opacity-50"
              >
                <Wrench className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                {isMk ? 'Assign PROFINET Device Name (преку DCP)' : 'Assign PROFINET Device Name (via DCP)'}
              </button>
              <button
                type="button"
                disabled={isSolved}
                onClick={() => handleAction('fix-ip')}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 transition-all cursor-pointer disabled:opacity-50"
              >
                <Zap className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                {isMk ? 'Поправи IP адреса / Подмрежа (192.168.0.x)' : 'Correct IP Address / Subnet (192.168.0.x)'}
              </button>
              <button
                type="button"
                disabled={isSolved}
                onClick={() => handleAction('reconnect-ring')}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-amber-500 text-slate-800 dark:text-slate-100 transition-all cursor-pointer disabled:opacity-50"
              >
                <Cable className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                {isMk ? 'Поврзи MRP Ring Port 2 кабел' : 'Reconnect MRP Ring Port 2 Cable'}
              </button>
              <button
                type="button"
                disabled={isSolved}
                onClick={() => handleAction('reboot-plc')}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-rose-400 text-slate-600 dark:text-slate-300 transition-all cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4 text-slate-400 shrink-0" />
                {isMk ? 'Исклучи/вклучи напојување на PLC' : 'Power-Cycle PLC (Reboot CPU)'}
              </button>
            </div>
          </div>
        </div>

        {/* Feedback Box */}
        {feedback && (
          <div
            className={`rounded-xl border p-4 text-xs sm:text-sm flex items-start gap-2.5 ${
              feedback.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <div>
              <span className="font-bold mr-1.5">
                {feedback.ok
                  ? isMk
                    ? 'Зошто успеа:'
                    : 'Why This Worked:'
                  : isMk
                    ? 'Не е точно:'
                    : 'Not Quite:'}
              </span>
              {feedback.msg}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
