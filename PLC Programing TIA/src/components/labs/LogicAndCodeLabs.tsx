import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Code2,
  Cpu,
  Database,
  Layers,
  Timer,
  Bug,
  Sparkles,
  Zap,
  ShieldAlert,
  Eye,
  Lightbulb,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

/* ============================================================================
 * LAB 4: LadderSandboxLab (labId: 'ladder-sandbox')
 * Interactive Live Ladder Logic (LAD) Simulator with 3 real factory circuits
 * ============================================================================ */

type LadderMode = 'latch' | 'timer-counter' | 'double-coil';

const Wire: React.FC<{ active: boolean; className?: string }> = ({ active, className = '' }) => (
  <div
    className={`h-0.5 transition-all duration-150 ${
      active
        ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]'
        : 'border-t-2 border-dashed border-sky-400/60 dark:border-slate-600 bg-transparent'
    } ${className}`}
  />
);

const LadContact: React.FC<{
  addr: string;
  label: string;
  active: boolean;
  nc?: boolean;
  onClick?: () => void;
}> = ({ addr, label, active, nc = false, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`group flex flex-col items-center px-2 py-1.5 rounded-lg border transition cursor-pointer shrink-0 ${
      active
        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-sky-400'
    }`}
  >
    <span className="font-mono text-[10px] font-bold">{addr}</span>
    <span className="font-mono text-sm font-extrabold tracking-widest my-0.5">
      {nc ? '| / |' : '|   |'}
    </span>
    <span className="text-[10px] font-semibold truncate max-w-[82px]">{label}</span>
  </button>
);

const LadCoil: React.FC<{
  addr: string;
  label: string;
  active: boolean;
  warn?: boolean;
}> = ({ addr, label, active, warn = false }) => (
  <div
    className={`flex flex-col items-center px-2.5 py-1.5 rounded-lg border transition shrink-0 ${
      warn
        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200'
        : active
        ? 'border-emerald-500 bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
    }`}
  >
    <span className="font-mono text-[10px] font-bold">{addr}</span>
    <span className="font-mono text-sm font-extrabold my-0.5">( {active ? '●' : ' '} )</span>
    <span className="text-[10px] font-semibold truncate max-w-[90px]">{label}</span>
  </div>
);

export const LadderSandboxLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [mode, setMode] = useState<LadderMode>('latch');

  // --- Mode 1: Start/Stop Seal-In Latch ---
  const [startBtn, setStartBtn] = useState<boolean>(false); // %I0.0
  const [stopNc, setStopNc] = useState<boolean>(true); // %I0.1 (NC healthy = TRUE)
  const [overloadNc, setOverloadNc] = useState<boolean>(true); // %I0.2 (NC healthy = TRUE)
  const [motorLatched, setMotorLatched] = useState<boolean>(false); // %Q0.0

  useEffect(() => {
    setMotorLatched((prev) => (startBtn || prev) && stopNc && overloadNc);
  }, [startBtn, stopNc, overloadNc]);

  const pulseStart = () => {
    setStartBtn(true);
    window.setTimeout(() => setStartBtn(false), 380);
  };

  // --- Mode 2: TON Delay Timer + P_TRIG + CTU Counter ---
  const [bottleSensor, setBottleSensor] = useState<boolean>(false); // %I0.3
  const [tonEtMs, setTonEtMs] = useState<number>(0);
  const TON_PT_MS = 2000;
  const tonQ = tonEtMs >= TON_PT_MS;

  const [partSensor, setPartSensor] = useState<boolean>(false); // %I0.4
  const [prevPartSensor, setPrevPartSensor] = useState<boolean>(false);
  const [pTrigFlash, setPTrigFlash] = useState<boolean>(false);
  const [ctuCv, setCtuCv] = useState<number>(0);
  const CTU_PV = 5;
  const ctuQ = ctuCv >= CTU_PV;

  useEffect(() => {
    if (!bottleSensor) {
      setTonEtMs(0);
      return;
    }
    const id = window.setInterval(() => {
      setTonEtMs((prev) => Math.min(TON_PT_MS, prev + 50));
    }, 50);
    return () => window.clearInterval(id);
  }, [bottleSensor]);

  const handleTogglePartSensor = (nextVal: boolean) => {
    setPartSensor(nextVal);
    if (nextVal && !prevPartSensor) {
      // Rising edge P_TRIG detected!
      setCtuCv((c) => c + 1);
      setPTrigFlash(true);
      window.setTimeout(() => setPTrigFlash(false), 350);
    }
    setPrevPartSensor(nextVal);
  };

  const pulsePartSensor = () => {
    if (partSensor) {
      handleTogglePartSensor(false);
      window.setTimeout(() => handleTogglePartSensor(true), 80);
      window.setTimeout(() => handleTogglePartSensor(false), 340);
    } else {
      handleTogglePartSensor(true);
      window.setTimeout(() => handleTogglePartSensor(false), 300);
    }
  };

  // --- Mode 3: Double-Coil Bug Demo ---
  const [autoRunCmd, setAutoRunCmd] = useState<boolean>(true); // %I0.6
  const [manualJogCmd, setManualJogCmd] = useState<boolean>(false); // %I0.7
  const [showProperFix, setShowProperFix] = useState<boolean>(false);

  // With double coil: Network 1 sets %Q0.1 := autoRunCmd, then Network 2 overwrites %Q0.1 := manualJogCmd!
  const valvePhysicalOut = showProperFix ? autoRunCmd || manualJogCmd : manualJogCmd;
  const doubleCoilBugActive = !showProperFix && autoRunCmd && !manualJogCmd;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Top Header + Mode Tabs */}
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-display font-bold text-sm">
            {isMk ? 'LAD (Ladder Logic) Симулатор во живо' : 'Live Ladder Logic (LAD) Sandbox'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1 bg-slate-800 p-1 rounded-xl">
          {(
            [
              { id: 'latch' as const, label: isMk ? '1. Start/Stop Latch' : '1. Start/Stop Latch' },
              { id: 'timer-counter' as const, label: isMk ? '2. TON + CTU' : '2. TON + CTU' },
              { id: 'double-coil' as const, label: isMk ? '3. Double-Coil Баг' : '3. Double-Coil Bug' },
            ]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                mode === tab.id
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Power-flow Legend Strip */}
      <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="w-5 h-1 rounded bg-emerald-500 shadow-[0_0_6px_#10b981]" />
            TRUE ({isMk ? 'Активен тек' : 'Power Flow'})
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-slate-500 dark:text-slate-400">
            <span className="w-5 border-t-2 border-dashed border-sky-400/70 dark:border-slate-500" />
            FALSE ({isMk ? 'Прекинат тек' : 'No Power'})
          </span>
        </div>
        <span className="font-mono text-slate-500 dark:text-slate-400">
          {isMk ? 'Кликнете ги контактите или контролите подолу' : 'Tap contacts or switches below to test'}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {mode === 'latch' && (
          <div className="space-y-4">
            {/* Live Rung Diagram */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/70 p-4 overflow-x-auto">
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-3">
                Network 1: {isMk ? 'Start/Stop Seal-In Мотор Latch (Fail-Safe NC)' : 'Start/Stop Seal-In Motor Latch (Fail-Safe NC)'}
              </div>

              <div className="min-w-[540px] flex items-center">
                {/* Left Power Rail */}
                <div className="w-1.5 self-stretch rounded bg-emerald-500 shadow-[0_0_8px_#10b981] shrink-0" />

                {/* Parallel Start / Seal-In Branch */}
                <div className="flex flex-col gap-3">
                  {/* Top Branch: Start */}
                  <div className="flex items-center">
                    <Wire active={true} className="w-6" />
                    <LadContact
                      addr="%I0.0"
                      label="Start (NO)"
                      active={startBtn}
                      onClick={() => setStartBtn((v) => !v)}
                    />
                    <Wire active={startBtn} className="w-6" />
                  </div>
                  {/* Bottom Branch: Seal-In %Q0.0 */}
                  <div className="flex items-center">
                    <Wire active={true} className="w-6" />
                    <LadContact
                      addr="%Q0.0"
                      label={isMk ? 'Motor Seal-In' : 'Motor Seal-In'}
                      active={motorLatched}
                    />
                    <Wire active={motorLatched} className="w-6" />
                  </div>
                </div>

                {/* Vertical Merge Bar */}
                <div
                  className={`w-1 h-20 rounded shrink-0 transition ${
                    startBtn || motorLatched
                      ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />

                {/* Series Stop NC & Overload NC */}
                <Wire active={startBtn || motorLatched} className="w-6" />
                <LadContact
                  addr="%I0.1"
                  label="Stop (NC)"
                  active={(startBtn || motorLatched) && stopNc}
                  onClick={() => setStopNc((v) => !v)}
                />
                <Wire active={(startBtn || motorLatched) && stopNc} className="w-6" />
                <LadContact
                  addr="%I0.2"
                  label={isMk ? 'Overload (NC)' : 'Overload (NC)'}
                  active={(startBtn || motorLatched) && stopNc && overloadNc}
                  onClick={() => setOverloadNc((v) => !v)}
                />
                <Wire active={motorLatched} className="flex-1 min-w-[28px]" />
                <LadCoil addr="%Q0.0" label="Motor_Run" active={motorLatched} />
              </div>
            </div>

            {/* Interactive Field Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={pulseStart}
                className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
              >
                {isMk ? 'Притисни Start (Моментално)' : 'Press Start (Momentary Pulse)'}
              </button>

              <button
                type="button"
                onClick={() => setStopNc((v) => !v)}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  stopNc
                    ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    : 'border-rose-500 bg-rose-600 text-white'
                }`}
              >
                {stopNc
                  ? isMk
                    ? '%I0.1 Stop NC: Здрав (1)'
                    : '%I0.1 Stop NC: Closed (1)'
                  : isMk
                  ? '%I0.1 Stop NC: ПРИТИСНАТ / СКИНАТ (0)'
                  : '%I0.1 Stop NC: PRESSED / OPEN (0)'}
              </button>

              <button
                type="button"
                onClick={() => setOverloadNc((v) => !v)}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  overloadNc
                    ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    : 'border-amber-500 bg-amber-500 text-slate-950'
                }`}
              >
                {overloadNc
                  ? isMk
                    ? '%I0.2 Overload NC: OK (1)'
                    : '%I0.2 Overload NC: OK (1)'
                  : isMk
                  ? '%I0.2 Overload: ПРЕОПТОВАРЕН (0)'
                  : '%I0.2 Overload: TRIPPED (0)'}
              </button>

              <div
                className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between ${
                  motorLatched
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-xs font-bold">%Q0.0 Motor:</span>
                <span className="font-mono text-xs font-extrabold">
                  {motorLatched ? (isMk ? 'РАБОТИ (LATCHED)' : 'RUNNING (LATCHED)') : 'STOPPED'}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 p-3 text-xs text-sky-900 dark:text-sky-200 leading-relaxed">
              <strong>{isMk ? 'Зошто користиме NO контакт |--| за физички NC Stop?' : 'Why use an NO contact |--| in LAD for a physical NC Stop?'}</strong>{' '}
              {isMk
                ? 'Затоа што физичкиот NC тастер нормално носи 24V (TRUE). Кога ќе се притисне или се скине кабелот, %I0.1 станува FALSE и го прекинува кругот — класичен Fail-Safe дизајн!'
                : 'Because the physical NC button continuously sends 24V (TRUE) while healthy. Pressing Stop — or snapping the cable — drops %I0.1 to FALSE and breaks the seal-in latch safely!'}
            </div>
          </div>
        )}

        {mode === 'timer-counter' && (
          <div className="space-y-4">
            {/* Network 1: TON Bottle Jam Timer */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/70 p-4 space-y-3 overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Network 1: IEC TON — {isMk ? 'Аларм за заглавено шише (PT = 2.0s)' : 'Bottle Jam Detector (PT = 2.0s)'}
                </span>
                <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400">
                  ET = {(tonEtMs / 1000).toFixed(2)}s / 2.00s
                </span>
              </div>

              <div className="min-w-[520px] flex items-center">
                <div className="w-1.5 self-stretch rounded bg-emerald-500 shrink-0" />
                <Wire active={true} className="w-5" />
                <LadContact
                  addr="%I0.3"
                  label={isMk ? 'Bottle_Sens' : 'Bottle_Sens'}
                  active={bottleSensor}
                  onClick={() => setBottleSensor((v) => !v)}
                />
                <Wire active={bottleSensor} className="w-6" />

                {/* IEC TON Block */}
                <div
                  className={`rounded-xl border-2 p-2.5 w-44 shrink-0 transition ${
                    tonQ
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : bottleSensor
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="text-center font-mono text-xs font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-1 mb-1.5">
                    TON (iDB_Jam)
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-300">
                    <span>IN: {bottleSensor ? '1' : '0'}</span>
                    <span>Q: {tonQ ? '1' : '0'}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-300 mt-1">
                    <span>PT: T#2s</span>
                    <span className="font-bold text-sky-700 dark:text-sky-300">
                      ET: {(tonEtMs / 1000).toFixed(2)}s
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 mt-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-75 ${
                        tonQ ? 'bg-rose-500' : 'bg-sky-500'
                      }`}
                      style={{ width: `${(tonEtMs / TON_PT_MS) * 100}%` }}
                    />
                  </div>
                </div>

                <Wire active={tonQ} className="flex-1 min-w-[24px]" />
                <LadCoil addr="%Q0.2" label="Jam_Alarm" active={tonQ} warn={tonQ} />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setBottleSensor((v) => !v)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    bottleSensor
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}
                >
                  {bottleSensor
                    ? isMk
                      ? 'Ослободи сензор %I0.3 (Ресетира ET!)'
                      : 'Release Sensor %I0.3 (Resets ET!)'
                    : isMk
                    ? 'Блокирај сензор %I0.3 (Држи 2.0s)'
                    : 'Block Bottle Sensor %I0.3 (Hold 2.0s)'}
                </button>
                <span className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isMk
                    ? 'Ако го ослободите пред 2.0s, TON веднаш го ресетира ET на 0.00s!'
                    : 'If cleared before 2.0s, TON immediately resets ET back to 0.00s!'}
                </span>
              </div>
            </div>

            {/* Network 2: P_TRIG + CTU Tray Batch Counter */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/70 p-4 space-y-3 overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Network 2: P_TRIG + IEC CTU — {isMk ? 'Бројач за полна гајба (PV = 5)' : 'Batch Tray Counter (PV = 5)'}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  CV = {ctuCv} / {CTU_PV}
                </span>
              </div>

              <div className="min-w-[560px] flex items-center">
                <div className="w-1.5 self-stretch rounded bg-emerald-500 shrink-0" />
                <Wire active={true} className="w-4" />
                <LadContact
                  addr="%I0.4"
                  label="Part_Sens"
                  active={partSensor}
                  onClick={() => handleTogglePartSensor(!partSensor)}
                />
                <Wire active={partSensor} className="w-4" />
                {/* P_TRIG */}
                <div
                  className={`flex flex-col items-center px-2 py-1.5 rounded-lg border shrink-0 transition ${
                    pTrigFlash
                      ? 'border-emerald-500 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span className="font-mono text-[9px] font-bold">M10.0</span>
                  <span className="font-mono text-sm font-extrabold">| P |</span>
                  <span className="text-[9px] font-semibold">P_TRIG</span>
                </div>
                <Wire active={pTrigFlash} className="w-4" />

                {/* IEC CTU Block */}
                <div
                  className={`rounded-xl border-2 p-2.5 w-44 shrink-0 transition ${
                    ctuQ
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="text-center font-mono text-xs font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-1 mb-1.5">
                    CTU (iDB_Tray)
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-300">
                    <span>CU: {pTrigFlash ? '↑' : '0'}</span>
                    <span>Q: {ctuQ ? '1' : '0'}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-300 mt-1">
                    <span>PV: {CTU_PV}</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">
                      CV: {ctuCv}
                    </span>
                  </div>
                </div>

                <Wire active={ctuQ} className="flex-1 min-w-[20px]" />
                <LadCoil addr="%Q0.3" label="Tray_Full" active={ctuQ} />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={pulsePartSensor}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  {isMk ? 'Пулс дел (+1 со P_TRIG)' : 'Pulse Part Sensor (+1 via P_TRIG)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleTogglePartSensor(!partSensor)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    partSensor
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {partSensor
                    ? isMk
                      ? '%I0.4 Држи HIGH (брои само еднаш!)'
                      : '%I0.4 Held HIGH (counts only once!)'
                    : isMk
                    ? 'Држи %I0.4 HIGH'
                    : 'Hold %I0.4 HIGH'}
                </button>
                <button
                  type="button"
                  onClick={() => setCtuCv(0)}
                  className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition cursor-pointer inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  %I0.5 Reset (R)
                </button>
              </div>
            </div>
          </div>
        )}

        {mode === 'double-coil' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {showProperFix
                  ? isMk
                    ? 'Исправено: Една калем (Single Coil) со OR паралелна гранка'
                    : 'Proper Fix: Single Coil with Parallel OR Branch'
                  : isMk
                  ? 'Класичен Double-Coil баг: Две мрежи запишуваат во истиот %Q0.1!'
                  : 'Classic Double-Coil Bug: Two Networks writing to the same %Q0.1!'}
              </div>
              <button
                type="button"
                onClick={() => setShowProperFix((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  showProperFix
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {showProperFix
                  ? isMk
                    ? 'Врати го Double-Coil багот'
                    : 'Show Double-Coil Bug Again'
                  : isMk
                  ? 'Прикажи правилно решение (OR)'
                  : 'Show Proper Fix (Combine with OR)'}
              </button>
            </div>

            {!showProperFix ? (
              <div className="space-y-3">
                {/* Network 1 */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/70 p-3.5 overflow-x-auto">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
                    Network 1 (Auto Mode): {autoRunCmd ? 'Writes %Q0.1 := TRUE' : 'Writes %Q0.1 := FALSE'}
                  </div>
                  <div className="min-w-[400px] flex items-center">
                    <div className="w-1.5 self-stretch rounded bg-emerald-500 shrink-0" />
                    <Wire active={true} className="w-6" />
                    <LadContact
                      addr="%I0.6"
                      label="Auto_Run"
                      active={autoRunCmd}
                      onClick={() => setAutoRunCmd((v) => !v)}
                    />
                    <Wire active={autoRunCmd} className="flex-1 min-w-[40px]" />
                    <LadCoil addr="%Q0.1" label="Valve (1st!)" active={autoRunCmd} warn={doubleCoilBugActive} />
                  </div>
                </div>

                {/* Network 2 */}
                <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20 p-3.5 overflow-x-auto">
                  <div className="text-[11px] font-mono text-rose-700 dark:text-rose-300 mb-2 font-bold">
                    Network 2 (Manual Jog): {manualJogCmd ? 'Overwrites %Q0.1 := TRUE' : 'OVERWRITES %Q0.1 := FALSE!'}
                  </div>
                  <div className="min-w-[400px] flex items-center">
                    <div className="w-1.5 self-stretch rounded bg-emerald-500 shrink-0" />
                    <Wire active={true} className="w-6" />
                    <LadContact
                      addr="%I0.7"
                      label="Manual_Jog"
                      active={manualJogCmd}
                      onClick={() => setManualJogCmd((v) => !v)}
                    />
                    <Wire active={manualJogCmd} className="flex-1 min-w-[40px]" />
                    <LadCoil addr="%Q0.1" label="Valve (Last wins!)" active={manualJogCmd} warn={doubleCoilBugActive} />
                  </div>
                </div>
              </div>
            ) : (
              /* Proper Single-Coil OR Fix */
              <div className="rounded-xl border border-emerald-400 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 overflow-x-auto">
                <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 mb-3 font-bold">
                  Network 1 (Single Coil — Auto OR Manual):
                </div>
                <div className="min-w-[420px] flex items-center">
                  <div className="w-1.5 self-stretch rounded bg-emerald-500 shrink-0" />
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center">
                      <Wire active={true} className="w-6" />
                      <LadContact
                        addr="%I0.6"
                        label="Auto_Run"
                        active={autoRunCmd}
                        onClick={() => setAutoRunCmd((v) => !v)}
                      />
                      <Wire active={autoRunCmd} className="w-6" />
                    </div>
                    <div className="flex items-center">
                      <Wire active={true} className="w-6" />
                      <LadContact
                        addr="%I0.7"
                        label="Manual_Jog"
                        active={manualJogCmd}
                        onClick={() => setManualJogCmd((v) => !v)}
                      />
                      <Wire active={manualJogCmd} className="w-6" />
                    </div>
                  </div>
                  <div
                    className={`w-1 h-20 rounded shrink-0 ${
                      valvePhysicalOut ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                  <Wire active={valvePhysicalOut} className="flex-1 min-w-[40px]" />
                  <LadCoil addr="%Q0.1" label="Valve (Clean)" active={valvePhysicalOut} />
                </div>
              </div>
            )}

            {/* Physical Output Result & OB1 Scan Trace */}
            <div
              className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                doubleCoilBugActive
                  ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
              }`}
            >
              <div className="space-y-1 text-xs">
                <div className="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  {doubleCoilBugActive ? (
                    <Bug className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {isMk ? 'Физички излез по Фаза 4 (PIQ → 24V):' : 'Physical Output after Phase 4 (PIQ → 24V):'}{' '}
                  <span className="font-mono">
                    %Q0.1 = {valvePhysicalOut ? 'ON (24V)' : 'OFF (0V)'}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {doubleCoilBugActive
                    ? isMk
                      ? 'Иако Network 1 свети зелено (%I0.6 = TRUE), Network 2 се извршува веднаш потоа и го пребришува %Q0.1 на FALSE пред PIQ да се запише на излезната картичка! Последниот запис секогаш победува.'
                      : 'Even though Network 1 is green (%I0.6 = TRUE), Network 2 runs microseconds later and overwrites %Q0.1 back to FALSE before PIQ flushes to hardware! Last rung always wins.'
                    : showProperFix
                    ? isMk
                      ? 'Одлично! Со една калем и OR гранка, и Auto_Run и Manual_Jog работат предвидливо без пребришување.'
                      : 'Clean! With one coil and a parallel OR branch, both Auto_Run and Manual_Jog control %Q0.1 reliably.'
                    : isMk
                    ? 'Вклучете %I0.6 Auto_Run = TRUE додека %I0.7 Manual_Jog = FALSE за да го видите Double-Coil багот во акција!'
                    : 'Turn %I0.6 Auto_Run ON while %I0.7 Manual_Jog is OFF to watch the Double-Coil bug swallow your command!'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`w-4 h-4 rounded-full ${
                    valvePhysicalOut
                      ? 'bg-emerald-500 shadow-[0_0_12px_#10b981]'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
                <span className="font-mono text-xs font-extrabold text-slate-800 dark:text-slate-200">
                  {valvePhysicalOut ? 'VALVE OPEN' : 'VALVE CLOSED'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 5: BlockMemoryLab (labId: 'block-memory-lab')
 * Tab 1: OB / FC / FB / Multi-Instance / UDT Architecture Picker + OOP Bridge
 * Tab 2: Optimized vs Standard DB Packing + Uninitialized Temp Variable Trap
 * ============================================================================ */

type BlockChoice = 'OB30' | 'OB86' | 'FC' | 'FB_MULTI' | 'UDT';

interface ArchScenario {
  id: string;
  taskEn: string;
  taskMk: string;
  correct: BlockChoice;
  explainEn: string;
  explainMk: string;
  oopAnalogyEn: string;
  oopAnalogyMk: string;
  memVisual: string;
}

const ARCH_SCENARIOS: ArchScenario[] = [
  {
    id: 'valves',
    taskEn: 'Control 12 identical pneumatic valves (each needs its own TON timer & fault state)',
    taskMk: 'Контрола на 12 идентични пневматски вентили (секој има свој TON тајмер и состојба на дефект)',
    correct: 'FB_MULTI',
    explainEn:
      'Write ONE FB_Valve block with Static memory, then declare 12 Multi-Instances inside FB_Station. All 12 live neatly inside a single parent Instance DB instead of cluttering the project with 12 separate DBs!',
    explainMk:
      'Напишете ЕДЕН FB_Valve со Static меморија, па декларирајте 12 Multi-Instance инстанци внатре во FB_Station. Сите 12 живеат уредно во еден родителски Instance DB наместо 12 одделни DB!',
    oopAnalogyEn: 'C++ / Dart: class Valve { Timer t; bool fault; } stored as 12 member fields inside class Station.',
    oopAnalogyMk: 'C++ / Dart аналогија: class Valve { Timer t; bool fault; } како 12 полиња во class Station.',
    memVisual: `iDB_Station [Single Instance DB]
 ├── instValve_01 : FB_Valve (Static: tDelay, bFault)
 ├── instValve_02 : FB_Valve (Static: tDelay, bFault)
 └── ... instValve_12 : FB_Valve`,
  },
  {
    id: 'analog',
    taskEn: 'Scale a raw 0–27648 analog integer into 0.0–150.0 °C (pure math, no memory across scans)',
    taskMk: 'Скалирање на 0–27648 аналоген цел број во 0.0–150.0 °C (чиста математика без памтење меѓу циклуси)',
    correct: 'FC',
    explainEn:
      'An FC (Function) has no Instance DB — it takes inputs, computes a deterministic formula, and returns the scaled Real. Zero extra DB memory overhead!',
    explainMk:
      'FC (Function) нема Instance DB — прима влезни аргументи, пресметува детерминистичка формула и враќа Real резултат. Нула дополнителна DB меморија!',
    oopAnalogyEn: 'C++ / Python: Pure stateless function -> float scaleTemp(int raw) { return ...; }',
    oopAnalogyMk: 'C++ / Python аналогија: Чиста stateless функција -> float scaleTemp(int raw) { return ...; }',
    memVisual: `FC_ScaleAnalog (No Instance DB — Stack Only)
 IN:  iRaw (Int), rMin (Real), rMax (Real)
 RET: rEngValue (Real) -> Calculated & returned immediately`,
  },
  {
    id: 'pid',
    taskEn: 'Execute an oven temperature PID_Compact loop strictly every 100 ms regardless of OB1 load',
    taskMk: 'Извршување на PID_Compact регулација за печка строго на секои 100 ms без разлика на должината на OB1',
    correct: 'OB30',
    explainEn:
      'OB30 (Cyclic Interrupt) preempts OB1 on an exact hardware timer (e.g., 100 ms). PID integral & derivative math requires a rock-solid, fixed Δt sample time!',
    explainMk:
      'OB30 (Cyclic Interrupt) го прекинува OB1 точно на хардверски интервал (пр. 100 ms). Интегралниот и диференцијалниот член на PID бараат фиксно Δt време на земање примероци!',
    oopAnalogyEn: 'Embedded / RTOS: Hardware Timer ISR firing strictly every 100 ms.',
    oopAnalogyMk: 'Embedded / RTOS аналогија: Хардверски Timer Interrupt (ISR) на точно 100 ms.',
    memVisual: `OB1  [4ms..18ms variable scan] ── interrupted ──►
OB30 [Strict 100.0 ms Hardware Interrupt]
 └── "iDB_OvenPID"(Setpoint := 180.0, Input := rTemp)`,
  },
  {
    id: 'udt',
    taskEn: 'Bundle 8 cylinder signals (Cmd, Sensors, Fault, Mode) into one clean reusable interface type',
    taskMk: 'Групирање на 8 сигнали за цилиндар (Cmd, Sensors, Fault, Mode) во еден чист тип за повторна употреба',
    correct: 'UDT',
    explainEn:
      'A PLC Data Type (UDT) lets you pass 1 clean parameter instead of 8 messy pins — and works identically in PLC blocks AND WinCC HMI faceplates!',
    explainMk:
      'PLC Data Type (UDT) ви овозможува да пренесете 1 чист параметар наместо 8 расфрлани пинови — и работи исто во PLC блокови и во WinCC HMI faceplates!',
    oopAnalogyEn: 'C / Dart / Python: struct CylinderData / @dataclass class CylinderData.',
    oopAnalogyMk: 'C / Dart / Python аналогија: struct CylinderData / @dataclass class CylinderData.',
    memVisual: `TYPE "udt_Cylinder"
  CmdExtend, CmdRetract, HomeSens, WorkSens, Fault : Bool;
  Timeout : Time;
END_TYPE`,
  },
  {
    id: 'rack-fault',
    taskEn: 'Prevent CPU STOP when a remote PROFINET ET200SP IO cabinet loses power and log an alarm',
    taskMk: 'Спречување CPU STOP кога оддалечен PROFINET ET200SP шкаф ќе изгуби напојување и пријавување аларм',
    correct: 'OB86',
    explainEn:
      'OB86 (Rack or Station Failure OB) is triggered automatically by the OS when a PROFINET IO device drops offline — keeping the CPU in RUN so other stations can stop gracefully.',
    explainMk:
      'OB86 (Rack/Station Failure OB) се повикува автоматски од OS кога PROFINET IO уред ќе падне офлајн — го задржува CPU во RUN за останатите станици да застанат контролирано.',
    oopAnalogyEn: 'Software Dev: Global hardware exception handler / try-catch callback on IO disconnect.',
    oopAnalogyMk: 'Software Dev аналогија: Глобален exception handler / callback при прекин на IO комуникација.',
    memVisual: `PROFINET Station Lost ──► OS invokes OB86 automatically
 └── Set "DB_Alarms".Al_ET200SP_Offline := TRUE;
 └── CPU stays in RUN (graceful controlled stop)`,
  },
];

export const BlockMemoryLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [tab, setTab] = useState<'arch' | 'db-temp'>('arch');

  // --- Tab 1 State ---
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [picked, setPicked] = useState<Record<string, BlockChoice>>({});
  const scenario = ARCH_SCENARIOS[scenarioIdx];
  const userPick = picked[scenario.id];
  const isCorrectPick = userPick === scenario.correct;

  // --- Tab 2 State: Optimized vs Standard DB ---
  const [optimizedDb, setOptimizedDb] = useState<boolean>(true);

  // --- Tab 2 State: Temp vs Static Variable Trap ---
  const [varSection, setVarSection] = useState<'Temp' | 'Static'>('Temp');
  const [simScan, setSimScan] = useState<number>(0);
  const [simHistory, setSimHistory] = useState<
    { scan: number; before: number; after: number; note: string }[]
  >([]);

  const garbageValues = [14287, 318, 9041, 22650];

  const runCounterScan = () => {
    const nextScan = simScan + 1;
    setSimScan(nextScan);

    if (varSection === 'Temp') {
      const stackGarbage = garbageValues[(nextScan - 1) % garbageValues.length];
      setSimHistory((prev) => [
        ...prev,
        {
          scan: nextScan,
          before: stackGarbage,
          after: stackGarbage + 1,
          note: isMk
            ? `L-Stack содржеше ѓубре (${stackGarbage}) од друг блок!`
            : `Shared L-Stack held leftover garbage (${stackGarbage}) from another block!`,
        },
      ]);
    } else {
      const prevVal = simHistory.length > 0 ? simHistory[simHistory.length - 1].after : 0;
      setSimHistory((prev) => [
        ...prev,
        {
          scan: nextScan,
          before: prevVal,
          after: prevVal + 1,
          note: isMk
            ? `Зачувано во Instance DB (iDB_Counter) меѓу циклусите.`
            : `Preserved cleanly inside Instance DB (iDB_Counter) across scans.`,
        },
      ]);
    }
  };

  const switchVarSection = (nextSec: 'Temp' | 'Static') => {
    setVarSection(nextSec);
    setSimScan(0);
    setSimHistory([]);
  };

  const standardLayout = [
    { name: 'bRunning', type: 'Bool', offset: '0.0', size: '1 bit', pad: '0.1..1.7 (15b pad)' },
    { name: 'rTemp', type: 'Real', offset: '2.0', size: '4 Bytes', pad: null },
    { name: 'bFault', type: 'Bool', offset: '6.0', size: '1 bit', pad: '6.1..7.7 (15b pad)' },
    { name: 'iCount', type: 'Int', offset: '8.0', size: '2 Bytes', pad: null },
    { name: 'bReady', type: 'Bool', offset: '10.0', size: '1 bit', pad: '10.1..11.7 (15b pad)' },
  ];

  const optimizedLayout = [
    { name: 'rTemp', type: 'Real', offset: 'Symbolic', size: '4 Bytes (Aligned)', pad: null },
    { name: 'iCount', type: 'Int', offset: 'Symbolic', size: '2 Bytes (Aligned)', pad: null },
    {
      name: 'bRunning, bFault, bReady',
      type: '3 × Bool',
      offset: 'Symbolic',
      size: '1 Byte (Packed!)',
      pad: null,
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-indigo-400 shrink-0" />
          <span className="font-display font-bold text-sm">
            {isMk ? 'Блокови, DB Меморија и Temp Стапица' : 'Blocks, DB Memory & Temp Trap Lab'}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('arch')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              tab === 'arch' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isMk ? '1. OB / FC / FB / UDT Избор' : '1. OB / FC / FB / UDT Picker'}
          </button>
          <button
            type="button"
            onClick={() => setTab('db-temp')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              tab === 'db-temp' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isMk ? '2. Optimized DB & Temp Баг' : '2. Optimized DB & Temp Bug'}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {tab === 'arch' ? (
          <div className="space-y-4">
            {/* Task Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {ARCH_SCENARIOS.map((sc, idx) => {
                const answeredCorrect = picked[sc.id] === sc.correct;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                      scenarioIdx === idx
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : answeredCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {answeredCorrect && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {isMk ? `Задача ${idx + 1}` : `Task ${idx + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Scenario Prompt Card */}
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                {isMk ? 'Фабричка задача — Изберете ја точната TIA архитектура:' : 'Factory Requirement — Choose the Right TIA Architecture:'}
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {isMk ? scenario.taskMk : scenario.taskEn}
              </div>

              {/* 5 Block Architecture Choices */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                {(
                  [
                    { id: 'OB30' as const, label: 'OB30', sub: 'Cyclic Int.' },
                    { id: 'OB86' as const, label: 'OB86', sub: 'IO Fault OB' },
                    { id: 'FC' as const, label: 'FC', sub: 'Stateless' },
                    { id: 'FB_MULTI' as const, label: 'FB + Multi', sub: 'Stateful' },
                    { id: 'UDT' as const, label: 'UDT', sub: 'Data Struct' },
                  ]
                ).map((opt) => {
                  const isSelected = userPick === opt.id;
                  const showGood = isSelected && isCorrectPick;
                  const showBad = isSelected && !isCorrectPick;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setPicked((prev) => ({ ...prev, [scenario.id]: opt.id }))
                      }
                      className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                        showGood
                          ? 'border-emerald-500 bg-emerald-600 text-white shadow'
                          : showBad
                          ? 'border-rose-500 bg-rose-600 text-white shadow'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-indigo-400'
                      }`}
                    >
                      <div className="font-mono text-xs font-extrabold">{opt.label}</div>
                      <div className="text-[10px] opacity-80">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback & Memory + OOP Comparison */}
            {userPick && (
              <div
                className={`rounded-xl border p-4 space-y-3 animate-fade-in ${
                  isCorrectPick
                    ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isCorrectPick ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-xs">
                    <div className="font-extrabold text-slate-900 dark:text-white">
                      {isCorrectPick
                        ? isMk
                          ? 'Точна архитектура!'
                          : 'Spot-on Architecture!'
                        : isMk
                        ? `Не баш — пробајте повторно! (Насока: размислете дали треба меморија, тајминг или тип)`
                        : `Not quite — try another block! (Hint: think about state memory, deterministic timing, or data structure)`}
                    </div>
                    {isCorrectPick && (
                      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        {isMk ? scenario.explainMk : scenario.explainEn}
                      </p>
                    )}
                  </div>
                </div>

                {isCorrectPick && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <pre className="rounded-xl bg-slate-950 text-sky-300 border border-slate-800 p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
                      {scenario.memVisual}
                    </pre>
                    <div className="rounded-xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800 p-3 space-y-1">
                      <div className="text-[11px] font-extrabold text-violet-800 dark:text-violet-300 flex items-center gap-1.5">
                        <Code2 className="w-4 h-4" />
                        {isMk ? 'OOP Мост (C++ / Dart / Python)' : 'Software OOP Bridge (C++ / Dart / Python)'}
                      </div>
                      <p className="text-xs font-mono text-violet-900 dark:text-violet-200 leading-relaxed">
                        {isMk ? scenario.oopAnalogyMk : scenario.oopAnalogyEn}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* TAB 2: Optimized vs Standard DB + Temp Trap Simulator */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Part A: Optimized vs Standard DB */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-800/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  A. DB_Station: {isMk ? 'Мемориско пакување' : 'Memory Packing'}
                </h4>
                <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-800 p-0.5 rounded-lg text-[11px]">
                  <button
                    type="button"
                    onClick={() => setOptimizedDb(true)}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition ${
                      optimizedDb
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Optimized
                  </button>
                  <button
                    type="button"
                    onClick={() => setOptimizedDb(false)}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition ${
                      !optimizedDb
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Standard
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <th className="py-1.5 pr-2">{isMk ? 'Име' : 'Tag'}</th>
                      <th className="py-1.5 pr-2">{isMk ? 'Тип' : 'Type'}</th>
                      <th className="py-1.5 pr-2">Offset</th>
                      <th className="py-1.5">{isMk ? 'Големина' : 'Footprint'}</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-[11px]">
                    {(optimizedDb ? optimizedLayout : standardLayout).map((row, idx) => (
                      <React.Fragment key={idx}>
                        <tr className="border-b border-slate-200/70 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                          <td className="py-1.5 pr-2 font-bold">{row.name}</td>
                          <td className="py-1.5 pr-2 text-sky-700 dark:text-sky-400">{row.type}</td>
                          <td className="py-1.5 pr-2">{row.offset}</td>
                          <td className="py-1.5">{row.size}</td>
                        </tr>
                        {row.pad && (
                          <tr className="bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 text-[10px]">
                            <td colSpan={4} className="py-1 px-2">
                              ⚠ Padding waste: {row.pad}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  {isMk ? 'Вкупна меморија:' : 'Total Footprint:'}
                </span>
                <span
                  className={`font-mono font-extrabold px-2.5 py-1 rounded-lg ${
                    optimizedDb
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                      : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {optimizedDb ? '7 Bytes (Fast & Safe)' : '12 Bytes (42% Padding)'}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {optimizedDb
                  ? isMk
                    ? 'Optimized DB (S7-1200/1500 стандард): CPU автоматски ги пакува полињата за најголема брзина и имунитет на промена на офсети. Дозволува Retain поединечно по таг!'
                    : 'Optimized DB (S7-1200/1500 default): CPU auto-packs fields for maximum speed and symbolic safety. Even supports per-tag Retentivity!'
                  : isMk
                  ? 'Standard DB (S7-300/400 компатибилен): фиксни бајт офсети (DB10.DBX0.0). Потребен само за стари HMI/Modbus/GET-PUT уреди — внесување поле во средина ги поместува сите следни офсети!'
                  : 'Standard DB (S7-300/400 legacy): fixed byte offsets (DB10.DBX0.0). Needed only for legacy HMI/Modbus/PUT-GET — inserting a field shifts every address below it!'}
              </p>
            </div>

            {/* Part B: Uninitialized Temp Variable Trap Simulator */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-800/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Bug className="w-4 h-4 text-rose-500" />
                  B. {isMk ? 'Temp vs Static Стапица' : 'Temp vs Static Trap'}
                </h4>
                <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-800 p-0.5 rounded-lg text-[11px]">
                  <button
                    type="button"
                    onClick={() => switchVarSection('Temp')}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition ${
                      varSection === 'Temp'
                        ? 'bg-rose-600 text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Temp (BUG!)
                  </button>
                  <button
                    type="button"
                    onClick={() => switchVarSection('Static')}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition ${
                      varSection === 'Static'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Static (FIXED)
                  </button>
                </div>
              </div>

              <div className="rounded-lg bg-slate-950 text-slate-100 p-3 font-mono text-[11px] border border-slate-800 space-y-1">
                <div className={varSection === 'Temp' ? 'text-rose-400' : 'text-emerald-400'}>
                  {varSection === 'Temp'
                    ? 'VAR_TEMP   nCounter : Int; // L-Stack (Lost every scan!)'
                    : 'VAR_STATIC nCounter : Int; // Stored in Instance DB!'}
                </div>
                <div className="text-sky-300">
                  #nCounter := #nCounter + 1; // Increment each scan
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={runCounterScan}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <StepForward className="w-4 h-4" />
                  {isMk ? `Изврши Scan #${simScan + 1}` : `Run Scan #${simScan + 1}`}
                </button>
                <button
                  type="button"
                  onClick={() => switchVarSection(varSection)}
                  className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer"
                >
                  Reset
                </button>
              </div>

              {/* Scan Execution Log */}
              <div className="space-y-1.5 min-h-[115px]">
                {simHistory.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isMk
                      ? 'Кликнете „Изврши Scan #1“ двапати за да видите што се случува со #nCounter во Temp наспроти Static!'
                      : 'Click "Run Scan #1" twice to watch what happens to #nCounter in Temp vs Static!'}
                  </div>
                ) : (
                  simHistory.slice(-3).map((entry) => (
                    <div
                      key={entry.scan}
                      className={`rounded-xl border p-2.5 text-xs ${
                        varSection === 'Temp'
                          ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                          : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono font-bold">
                        <span>Scan #{entry.scan}</span>
                        <span>
                          {entry.before} → {entry.after}
                        </span>
                      </div>
                      <div className="text-[11px] opacity-90 mt-0.5">{entry.note}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 6: SclStateMachineLab (labId: 'scl-state-machine')
 * C/Python -> Siemens SCL Code Bridge + Live CASE #state OF Inspection Machine
 * ============================================================================ */

type MachineState = 0 | 10 | 20 | 30 | 40 | 45 | 99;

const STATE_LABELS: Record<MachineState, { en: string; mk: string; color: string }> = {
  0: { en: '0: IDLE', mk: '0: IDLE (Подготвено)', color: 'bg-slate-600 text-white' },
  10: { en: '10: FEED_CONVEYOR', mk: '10: FEED_CONVEYOR (Довод)', color: 'bg-sky-600 text-white' },
  20: { en: '20: CLAMP_CYLINDER', mk: '20: CLAMP_CYLINDER (Стегање)', color: 'bg-indigo-600 text-white' },
  30: { en: '30: VISION_INSPECT', mk: '30: VISION_INSPECT (Камера)', color: 'bg-violet-600 text-white' },
  40: { en: '40: EJECT_GOOD', mk: '40: EJECT_GOOD (Добар дел)', color: 'bg-emerald-600 text-white' },
  45: { en: '45: BLOW_REJECT', mk: '45: BLOW_REJECT (Издувување шкарт)', color: 'bg-amber-500 text-slate-950' },
  99: { en: '99: TIMEOUT_FAULT', mk: '99: TIMEOUT_FAULT (Дефект!)', color: 'bg-red-600 text-white' },
};

export const SclStateMachineLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [state, setState] = useState<MachineState>(0);
  const [autoCycle, setAutoCycle] = useState<boolean>(false);
  const [visionPass, setVisionPass] = useState<boolean>(true);
  const [clampStuckFault, setClampStuckFault] = useState<boolean>(false);
  const [goodCount, setGoodCount] = useState<number>(0);
  const [rejectCount, setRejectCount] = useState<number>(0);
  const [showBridge, setShowBridge] = useState<boolean>(true);

  const visionPassRef = useRef(visionPass);
  const clampStuckRef = useRef(clampStuckFault);
  visionPassRef.current = visionPass;
  clampStuckRef.current = clampStuckFault;

  const stepMachine = () => {
    setState((curr) => {
      switch (curr) {
        case 0:
          return 10;
        case 10:
          return 20;
        case 20:
          if (clampStuckRef.current) {
            setAutoCycle(false);
            return 99;
          }
          return 30;
        case 30:
          return visionPassRef.current ? 40 : 45;
        case 40:
          setGoodCount((c) => c + 1);
          return 0;
        case 45:
          setRejectCount((c) => c + 1);
          return 0;
        case 99:
          return 99;
      }
    });
  };

  useEffect(() => {
    if (!autoCycle || state === 99) return;
    const id = window.setInterval(() => {
      stepMachine();
    }, 1050);
    return () => window.clearInterval(id);
  }, [autoCycle, state]);

  const handleAckReset = () => {
    setAutoCycle(false);
    setClampStuckFault(false);
    setState(0);
  };

  // Derived physical outputs from current state
  const conveyorOn = state === 10 || state === 40;
  const clampExtended = state === 20 || state === 30;
  const cameraActive = state === 30;
  const blowJetOn = state === 45;
  const faultBeaconOn = state === 99;

  // Vial visual position percentage along conveyor
  const vialPos =
    state === 0
      ? 8
      : state === 10
      ? 36
      : state === 20 || state === 30 || state === 99
      ? 50
      : state === 40
      ? 88
      : 68;

  const sclBranches: { id: MachineState; lines: string[] }[] = [
    {
      id: 0,
      lines: [
        '  0: // IDLE — Wait for part & Start',
        '    #Q_Conveyor := FALSE; #Q_Clamp := FALSE;',
        '    IF #I_AutoStart AND #I_PartEntry THEN #state := 10; END_IF;',
      ],
    },
    {
      id: 10,
      lines: [
        '  10: // FEED_CONVEYOR — Move vial to camera station',
        '    #Q_Conveyor := TRUE;',
        '    IF #I_StationSensor THEN #Q_Conveyor := FALSE; #state := 20; END_IF;',
      ],
    },
    {
      id: 20,
      lines: [
        '  20: // CLAMP_CYLINDER — Extend clamp + 2s Watchdog',
        '    #Q_Clamp := TRUE;',
        '    #tClampTimeout(IN := NOT #I_ClampExtended, PT := T#2s);',
        '    IF #tClampTimeout.Q THEN #state := 99; // Cylinder Stuck!',
        '    ELSIF #I_ClampExtended THEN #state := 30; END_IF;',
      ],
    },
    {
      id: 30,
      lines: [
        '  30: // VISION_INSPECT — Trigger camera & evaluate',
        '    #Q_CamTrigger := TRUE;',
        '    IF #I_CamPass THEN #state := 40;',
        '    ELSE #state := 45; END_IF;',
      ],
    },
    {
      id: 40,
      lines: [
        '  40: // EJECT_GOOD — Unclamp, convey out, increment Good',
        '    #Q_Clamp := FALSE; #Q_Conveyor := TRUE;',
        '    #nGoodCount := #nGoodCount + 1; #state := 0;',
      ],
    },
    {
      id: 45,
      lines: [
        '  45: // BLOW_REJECT — Fire air-jet into Reject bin',
        '    #Q_Clamp := FALSE; #Q_RejectJet := TRUE;',
        '    #nRejectCount := #nRejectCount + 1; #state := 0;',
      ],
    },
    {
      id: 99,
      lines: [
        '  99: // TIMEOUT_FAULT — Safe stop & alarm beacon',
        '    #Q_Conveyor := FALSE; #Q_Clamp := FALSE; #Q_FaultBeacon := TRUE;',
        '    IF #I_AckReset THEN #Q_FaultBeacon := FALSE; #state := 0; END_IF;',
      ],
    },
  ];

  const syntaxBridgeRows = [
    { cPy: 'x = 10', scl: '#x := 10;', note: isMk ? 'Доделување' : 'Assignment' },
    { cPy: 'a == b / a != b', scl: '#a = #b / #a <> #b', note: isMk ? 'Споредба' : 'Compare' },
    { cPy: '&& / || / !', scl: 'AND / OR / NOT', note: isMk ? 'Логика' : 'Boolean' },
    { cPy: 'switch (state)', scl: 'CASE #state OF ... END_CASE;', note: isMk ? 'Состојби' : 'State Machine' },
    { cPy: 'int / float', scl: 'Int / DInt / Real', note: isMk ? 'Типови' : 'Data Types' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Top Status Strip */}
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <Code2 className="w-5 h-5 text-violet-400 shrink-0" />
          <span className="font-display font-bold text-sm">
            {isMk ? 'SCL State Machine (CASE #state OF)' : 'SCL State Machine Simulator (CASE #state OF)'}
          </span>
          <span className={`px-2.5 py-0.5 rounded-lg font-mono text-[11px] font-bold ${STATE_LABELS[state].color}`}>
            {isMk ? STATE_LABELS[state].mk : STATE_LABELS[state].en}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            Good: {goodCount}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40">
            Reject: {rejectCount}
          </span>
          <button
            type="button"
            onClick={() => setShowBridge((v) => !v)}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-violet-300 border border-slate-700 cursor-pointer"
          >
            {showBridge
              ? isMk
                ? 'Сокриј C/Python→SCL'
                : 'Hide C/Python→SCL'
              : isMk
              ? 'C/Python→SCL Мост'
              : 'C/Python→SCL Bridge'}
          </button>
        </div>
      </div>

      {/* Collapsible C / Python -> SCL Syntax Bridge */}
      {showBridge && (
        <div className="px-4 py-2.5 bg-violet-50/80 dark:bg-violet-950/30 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold text-violet-800 dark:text-violet-300 flex items-center gap-1 mr-1">
              <Sparkles className="w-3.5 h-3.5" />
              C / Python → SCL:
            </span>
            {syntaxBridgeRows.map((row, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-violet-200 dark:border-violet-800 text-[11px] font-mono"
              >
                <span className="text-slate-500 dark:text-slate-400">{row.cPy}</span>
                <span className="text-violet-500 font-bold">→</span>
                <span className="font-bold text-violet-800 dark:text-violet-300">{row.scl}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Visual Inspection Station & Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Animated Inspection Machine Visual */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {isMk ? 'Станица за визуелна инспекција' : 'Vial / Part Vision Inspection Station'}
              </span>
              {/* Stacklight */}
              <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-full border border-slate-700">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    faultBeaconOn ? 'bg-red-500 animate-ping' : 'bg-slate-700'
                  }`}
                />
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    blowJetOn ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' : 'bg-slate-700'
                  }`}
                />
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    !faultBeaconOn && state !== 0
                      ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                      : 'bg-slate-700'
                  }`}
                />
              </div>
            </div>

            {/* Station Schematic Box */}
            <div className="relative h-44 rounded-xl bg-slate-900 border border-slate-800 overflow-hidden p-3 flex flex-col justify-between">
              {/* Top Overhead Equipment: Vision Camera + Clamp Cylinder + Reject Jet */}
              <div className="flex items-start justify-around text-[10px] font-mono">
                <div className="flex flex-col items-center">
                  <div
                    className={`px-2 py-1 rounded border font-bold transition ${
                      clampExtended
                        ? faultBeaconOn
                          ? 'bg-red-600/80 border-red-400 text-white'
                          : 'bg-indigo-600 border-indigo-400 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    CLAMP
                  </div>
                  {/* Piston rod */}
                  <div
                    className={`w-2 transition-all duration-300 ${
                      faultBeaconOn
                        ? 'h-5 bg-red-500'
                        : clampExtended
                        ? 'h-12 bg-indigo-400'
                        : 'h-3 bg-slate-600'
                    }`}
                  />
                </div>

                <div className="flex flex-col items-center">
                  <div
                    className={`px-2 py-1 rounded border font-bold flex items-center gap-1 transition ${
                      cameraActive
                        ? visionPass
                          ? 'bg-emerald-600 border-emerald-400 text-white shadow-[0_0_12px_#10b981]'
                          : 'bg-rose-600 border-rose-400 text-white shadow-[0_0_12px_#f43f5e]'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    VISION {cameraActive ? (visionPass ? 'PASS' : 'FAIL') : ''}
                  </div>
                  {cameraActive && (
                    <div
                      className={`w-10 h-10 mt-1 rounded-b-full opacity-35 ${
                        visionPass ? 'bg-emerald-400' : 'bg-rose-500'
                      }`}
                    />
                  )}
                </div>

                <div className="flex flex-col items-center">
                  <div
                    className={`px-2 py-1 rounded border font-bold transition ${
                      blowJetOn
                        ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-[0_0_12px_#f59e0b]'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    AIR JET
                  </div>
                  {blowJetOn && (
                    <span className="text-amber-300 font-bold text-xs mt-1 animate-pulse">
                      💨 REJECT!
                    </span>
                  )}
                </div>
              </div>

              {/* Moving Vial / Part */}
              <div className="relative h-10 flex items-center">
                <div
                  className={`absolute -translate-x-1/2 transition-all duration-500 flex flex-col items-center ${
                    blowJetOn ? '-translate-y-4 rotate-45 opacity-80' : ''
                  }`}
                  style={{ left: `${vialPos}%` }}
                >
                  <div
                    className={`w-7 h-9 rounded-t-md rounded-b-sm border-2 flex items-center justify-center font-mono text-[9px] font-extrabold ${
                      state === 45
                        ? 'bg-rose-500/80 border-rose-300 text-white'
                        : state === 40
                        ? 'bg-emerald-500/80 border-emerald-300 text-white'
                        : 'bg-sky-500/80 border-sky-300 text-white'
                    }`}
                  >
                    VIAL
                  </div>
                </div>
              </div>

              {/* Conveyor Belt Track */}
              <div className="space-y-1">
                <div
                  className={`h-3 rounded-full border transition-colors flex items-center justify-between px-3 ${
                    conveyorOn
                      ? 'bg-sky-600/60 border-sky-400'
                      : 'bg-slate-800 border-slate-700'
                  }`}
                >
                  <span className="text-[9px] font-mono text-slate-200">ENTRY</span>
                  <span className="text-[9px] font-mono text-slate-200">
                    {conveyorOn ? '▶▶ CONVEYOR RUNNING ▶▶' : 'CONVEYOR STOPPED'}
                  </span>
                  <span className="text-[9px] font-mono text-emerald-300">GOOD</span>
                </div>
              </div>
            </div>

            {/* Actuator Pill Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
              {[
                { label: 'Q_Conveyor', on: conveyorOn },
                { label: 'Q_Clamp', on: clampExtended },
                { label: 'Q_CamTrig', on: cameraActive },
                { label: 'Q_RejectJet', on: blowJetOn },
              ].map((act) => (
                <div
                  key={act.label}
                  className={`px-2.5 py-1.5 rounded-lg border flex items-center justify-between ${
                    act.on
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 font-bold'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span className="truncate">{act.label}</span>
                  <span>{act.on ? '1' : '0'}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Controls */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={stepMachine}
                disabled={autoCycle || state === 99}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-bold transition cursor-pointer"
              >
                <StepForward className="w-4 h-4" />
                {isMk ? 'Следна состојба (Step)' : 'Step Next State'}
              </button>

              <button
                type="button"
                onClick={() => setAutoCycle((a) => !a)}
                disabled={state === 99}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  autoCycle
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {autoCycle ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {autoCycle
                  ? isMk
                    ? 'Паузирај Auto'
                    : 'Pause Auto-Cycle'
                  : isMk
                  ? 'Авто-циклус'
                  : 'Auto-Cycle'}
              </button>

              <button
                type="button"
                onClick={handleAckReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {state === 99
                  ? isMk
                    ? 'Потврди & Ресетирај Fault'
                    : 'Ack & Reset Fault'
                  : 'Reset'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setVisionPass((v) => !v)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-between ${
                  visionPass
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                }`}
              >
                <span>{isMk ? 'Камера резултат:' : 'Vision Camera Result:'}</span>
                <span className="font-mono">{visionPass ? 'PASS → 40' : 'FAIL → 45'}</span>
              </button>

              <button
                type="button"
                onClick={() => setClampStuckFault((f) => !f)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-between ${
                  clampStuckFault
                    ? 'border-red-500 bg-red-600 text-white'
                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {isMk ? 'Заглавен цилиндар:' : 'Cylinder Stuck Fault:'}
                </span>
                <span className="font-mono">{clampStuckFault ? 'INJECTED' : 'OFF'}</span>
              </button>
            </div>

            {state === 99 && (
              <div className="rounded-xl border-2 border-red-500 bg-red-50 dark:bg-red-950/50 p-3 text-xs text-red-900 dark:text-red-200 leading-relaxed animate-fade-in">
                <strong>{isMk ? 'Состојба 99: TIMEOUT_FAULT! ' : 'State 99: TIMEOUT_FAULT! '}</strong>
                {isMk
                  ? 'Цилиндарот не стигна до сензорот за 2.0s (#tClampTimeout.Q = TRUE). Машината безбедно премина во State 99 наместо да остане заглавена бесконечно!'
                  : 'Clamp never reached its extended sensor within 2.0s (#tClampTimeout.Q = TRUE). The state machine jumped safely to State 99 instead of hanging forever!'}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Highlighted SCL Code Pane */}
        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-950 text-slate-200 overflow-hidden flex flex-col">
          <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono">
            <span className="text-violet-300 font-bold">FB_InspectionStation.scl</span>
            <span className="text-slate-400">
              #state = <strong className="text-emerald-400">{state}</strong>
            </span>
          </div>

          <div className="p-3 font-mono text-[11px] leading-relaxed overflow-x-auto space-y-1 flex-1">
            <div className="text-sky-400 font-bold">CASE #state OF</div>
            {sclBranches.map((branch) => {
              const active = state === branch.id;
              const isFault = branch.id === 99 && active;
              return (
                <div
                  key={branch.id}
                  className={`rounded-lg px-2 py-1.5 transition-all ${
                    isFault
                      ? 'bg-red-900/60 border-l-4 border-red-500 text-red-100'
                      : active
                      ? 'bg-emerald-900/45 border-l-4 border-emerald-400 text-emerald-100'
                      : 'border-l-4 border-transparent text-slate-400 opacity-75'
                  }`}
                >
                  {branch.lines.map((line, i) => (
                    <div key={i} className="whitespace-pre">
                      {line}
                    </div>
                  ))}
                </div>
              );
            })}
            <div className="text-sky-400 font-bold">END_CASE;</div>
          </div>
        </div>
      </div>
    </div>
  );
};
