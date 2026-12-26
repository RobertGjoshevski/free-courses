import React, { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Cpu,
  Zap,
  Cable,
  Binary,
  Folder,
  FolderOpen,
  FileCode,
  Database,
  Layers,
  Monitor,
  Wrench,
  Activity,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronDown,
  Info,
  Sparkles,
  Box,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

/* ============================================================================
 * LAB 1: ScanCycleSimLab (labId: 'scan-cycle-sim')
 * Interactive 4-phase Siemens PLC Scan Cycle Simulator + OB80 Watchdog Fault
 * ============================================================================ */

type ScanPhase = 1 | 2 | 3 | 4;

interface IoBits {
  start: boolean; // %I0.0
  stopNc: boolean; // %I0.1 (NC contact: TRUE = healthy / not pressed)
  sensor: boolean; // %I0.2
}

interface OutputBits {
  motor: boolean; // %Q0.0
  partLamp: boolean; // %Q0.1
}

export const ScanCycleSimLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [phase, setPhase] = useState<ScanPhase>(1);
  const [scanCount, setScanCount] = useState<number>(1);
  const [autoRun, setAutoRun] = useState<boolean>(false);
  const [cycleTimeMs, setCycleTimeMs] = useState<number>(10);

  // Physical inputs on 24V terminals
  const [physIn, setPhysIn] = useState<IoBits>({
    start: false,
    stopNc: true,
    sensor: false,
  });

  // Frozen Process Image Input (PII)
  const [pii, setPii] = useState<IoBits>({
    start: false,
    stopNc: true,
    sensor: false,
  });

  // Process Image Output (PIQ)
  const [piq, setPiq] = useState<OutputBits>({
    motor: false,
    partLamp: false,
  });

  // Physical Outputs (24V DC lamps/contactors)
  const [physOut, setPhysOut] = useState<OutputBits>({
    motor: false,
    partLamp: false,
  });

  // Watchdog / CPU STOP fault state
  const [cpuStopped, setCpuStopped] = useState<boolean>(false);
  const [measuredScanMs, setMeasuredScanMs] = useState<number>(10);
  const [faultLog, setFaultLog] = useState<string | null>(null);

  const WATCHDOG_LIMIT_MS = 150;

  const piiMismatch =
    physIn.start !== pii.start ||
    physIn.stopNc !== pii.stopNc ||
    physIn.sensor !== pii.sensor;

  const piqMismatch =
    piq.motor !== physOut.motor || piq.partLamp !== physOut.partLamp;

  const executeNextPhase = useCallback(() => {
    if (cpuStopped) return;

    setPhase((prev) => {
      const next: ScanPhase = prev === 4 ? 1 : ((prev + 1) as ScanPhase);

      if (next === 1) {
        // Phase 1: Copy Physical Inputs -> PII
        setPii({ ...physIn });
        setScanCount((c) => c + 1);
        setMeasuredScanMs(cycleTimeMs);
      } else if (next === 2) {
        // Phase 2: Execute OB1 using ONLY PII & previous PIQ
        setPiq((currentPiq) => {
          const nextMotor = (pii.start || currentPiq.motor) && pii.stopNc;
          const nextPartLamp = pii.sensor && nextMotor;
          return { motor: nextMotor, partLamp: nextPartLamp };
        });
      } else if (next === 3) {
        // Phase 3: System / PROFINET / HMI comms housekeeping
      } else if (next === 4) {
        // Phase 4: Flush PIQ -> Physical Outputs
        setPhysOut({ ...piq });
      }
      return next;
    });
  }, [cpuStopped, physIn, pii, piq, cycleTimeMs]);

  useEffect(() => {
    if (!autoRun || cpuStopped) return;
    // Map simulated 2..40ms PLC scan time to human-observable animation interval (260ms..950ms)
    const visualDelay = Math.round(240 + (cycleTimeMs / 40) * 680);
    const id = window.setInterval(() => {
      executeNextPhase();
    }, visualDelay);
    return () => window.clearInterval(id);
  }, [autoRun, cpuStopped, cycleTimeMs, executeNextPhase]);

  const handleInjectWatchdogFault = () => {
    setAutoRun(false);
    setPhase(2);
    setMeasuredScanMs(204);
    setCpuStopped(true);
    // In CPU STOP, physical outputs drop to substitute/safe 0 state
    setPhysOut({ motor: false, partLamp: false });
    setFaultLog(
      isMk
        ? 'Event 16#02:3501 — OB80 Cycle Time Exceeded (204 ms > 150 ms Watchdog). CPU премина во STOP! Блокирачки delay(200) / бесконечна while() јамка во OB1.'
        : 'Event 16#02:3501 — OB80 Cycle Time Exceeded (204 ms > 150 ms Watchdog). CPU entered STOP! Blocking delay(200) / infinite loop inside OB1.'
    );
  };

  const handleColdRestart = () => {
    setCpuStopped(false);
    setFaultLog(null);
    setPhase(1);
    setScanCount(1);
    setMeasuredScanMs(cycleTimeMs);
    setPii({ ...physIn });
    setPiq({ motor: false, partLamp: false });
    setPhysOut({ motor: false, partLamp: false });
  };

  const phasesMeta: { id: ScanPhase; label: string; short: string; desc: string }[] = [
    {
      id: 1,
      label: isMk ? '1. Читање влезови → PII' : '1. Read Inputs → PII',
      short: 'PII',
      desc: isMk
        ? 'Снимка на сите 24V влезови во Process Image Input'
        : 'Snapshots all 24V terminals into Process Image Input',
    },
    {
      id: 2,
      label: isMk ? '2. Извршување на OB1' : '2. Execute OB1 Program',
      short: 'OB1',
      desc: isMk
        ? 'Логиката чита само од PII и запишува во PIQ'
        : 'User logic reads frozen PII and writes results to PIQ',
    },
    {
      id: 3,
      label: isMk ? '3. Систем / Комуникација' : '3. System / Comms',
      short: 'SYS',
      desc: isMk
        ? 'PROFINET, HMI, дијагностика и Watchdog проверка'
        : 'PROFINET, HMI updates, diagnostics & watchdog check',
    },
    {
      id: 4,
      label: isMk ? '4. Запис PIQ → Излези' : '4. Write PIQ → Outputs',
      short: 'PIQ',
      desc: isMk
        ? 'Копирање на PIQ на физичките 24V излезни картички'
        : 'Flushes PIQ buffer onto physical 24V output terminals',
    },
  ];

  const watchdogPct = Math.min(100, Math.round((measuredScanMs / WATCHDOG_LIMIT_MS) * 100));

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Top Sticky / Live CPU Status Strip */}
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-sky-400 shrink-0" />
            <span className="font-display font-bold text-sm tracking-tight">
              CPU 1515-2 PN · {isMk ? 'Scan Cycle Симулатор' : 'Scan Cycle Simulator'}
            </span>
          </div>

          {/* Authentic Siemens CPU LEDs */}
          <div className="flex items-center gap-2.5 bg-slate-800/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-mono">
            <span className="flex items-center gap-1.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  cpuStopped
                    ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
                    : 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                }`}
              />
              <span>{cpuStopped ? 'STOP' : 'RUN'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  cpuStopped
                    ? 'bg-red-500 animate-ping'
                    : 'bg-slate-600'
                }`}
              />
              <span className={cpuStopped ? 'text-red-400 font-bold' : 'text-slate-400'}>
                ERROR
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              <span className="text-slate-400">MAINT</span>
            </span>
          </div>
        </div>

        {/* Scan Counter & Watchdog Meter */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-sky-300">
            Scan #{scanCount}
          </span>
          <div className="flex items-center gap-2">
            <span className={cpuStopped ? 'text-red-400 font-bold' : 'text-slate-300'}>
              {measuredScanMs} ms / {WATCHDOG_LIMIT_MS} ms
            </span>
            <div className="w-20 sm:w-28 h-2 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
              <div
                className={`h-full transition-all duration-300 ${
                  cpuStopped
                    ? 'bg-red-500'
                    : watchdogPct > 70
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
                style={{ width: `${watchdogPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* CPU STOP Watchdog Alert Banner */}
        {cpuStopped && faultLog && (
          <div className="rounded-xl border-2 border-red-500 bg-red-50 dark:bg-red-950/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <div className="font-extrabold text-sm text-red-700 dark:text-red-300">
                  {isMk
                    ? 'CPU STOP — Надминато време на циклус (OB80 Watchdog Fault)!'
                    : 'CPU STOP — Watchdog Cycle Limit Exceeded (OB80 Fault)!'}
                </div>
                <p className="text-xs font-mono text-red-800 dark:text-red-200">{faultLog}</p>
                <p className="text-xs text-red-700/90 dark:text-red-300/90">
                  {isMk
                    ? 'Сите физички излези (%Q) се исклучени во безбедна состојба. Во PLC никогаш не користиме delay() или бесконечни while() јамки — користиме IEC TON тајмери!'
                    : 'All physical outputs (%Q) have been forced to safe OFF. Never use blocking delay() or unbounded while() loops in a PLC — use non-blocking IEC TON timers!'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleColdRestart}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {isMk ? 'Ресетирај / Cold Restart → RUN' : 'Reset / Cold Restart → RUN'}
            </button>
          </div>
        )}

        {/* 4-Stage Scan Pipeline Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {phasesMeta.map((p) => {
            const isActive = phase === p.id;
            const isFaultPhase = cpuStopped && p.id === 2;
            return (
              <div
                key={p.id}
                className={`rounded-xl border p-3 transition-all ${
                  isFaultPhase
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/40 ring-2 ring-red-500/30'
                    : isActive
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 ring-2 ring-sky-500/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                      isFaultPhase
                        ? 'bg-red-600 text-white'
                        : isActive
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {p.short}
                  </span>
                  {isActive && !cpuStopped && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      {isMk ? 'АКТИВНО' : 'ACTIVE'}
                    </span>
                  )}
                  {isFaultPhase && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                      HALTED
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{p.label}</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                  {p.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={executeNextPhase}
              disabled={cpuStopped || autoRun}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-bold transition cursor-pointer"
            >
              <StepForward className="w-4 h-4" />
              {isMk ? 'Еден чекор (Phase)' : 'Single-Step Phase'}
            </button>

            <button
              type="button"
              onClick={() => setAutoRun((r) => !r)}
              disabled={cpuStopped}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                autoRun
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {autoRun ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {autoRun
                ? isMk
                  ? 'Паузирај Auto-Run'
                  : 'Pause Auto-Run'
                : isMk
                ? 'Автоматски циклус'
                : 'Auto-Run'}
            </button>

            <button
              type="button"
              onClick={handleInjectWatchdogFault}
              disabled={cpuStopped}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-bold transition cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              {isMk
                ? 'Вметни Arduino delay(200) / Loop!'
                : 'Inject Arduino delay(200) / Loop!'}
            </button>
          </div>

          {/* Cycle Time Slider */}
          <div className="flex items-center gap-2.5 text-xs">
            <label htmlFor="scan-cycle-slider" className="font-semibold text-slate-700 dark:text-slate-300">
              {isMk ? 'Време на циклус:' : 'Cycle Time:'}
            </label>
            <input
              id="scan-cycle-slider"
              type="range"
              min={2}
              max={40}
              step={2}
              value={cycleTimeMs}
              onChange={(e) => {
                const val = Number(e.target.value);
                setCycleTimeMs(val);
                if (!cpuStopped) setMeasuredScanMs(val);
              }}
              className="w-24 sm:w-28 accent-sky-600 cursor-pointer"
            />
            <span className="font-mono font-bold text-sky-700 dark:text-sky-400 w-12 text-right">
              {cycleTimeMs} ms
            </span>
          </div>
        </div>

        {/* Live Dataflow Grid: Physical In -> PII -> OB1 -> PIQ -> Physical Out */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          {/* 1. Physical Inputs */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isMk ? 'Физички влезови (24V)' : 'Physical Inputs (24V)'}
              </span>
              <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-bold">
                DI Card
              </span>
            </div>

            {(
              [
                {
                  key: 'start' as const,
                  addr: '%I0.0',
                  name: isMk ? 'Start (NO)' : 'Start (NO)',
                },
                {
                  key: 'stopNc' as const,
                  addr: '%I0.1',
                  name: isMk ? 'Stop (NC)' : 'Stop (NC)',
                },
                {
                  key: 'sensor' as const,
                  addr: '%I0.2',
                  name: isMk ? 'Сензор (Sensor)' : 'Part Sensor',
                },
              ]
            ).map((item) => {
              const active = physIn[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    setPhysIn((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                  }
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-left transition cursor-pointer ${
                    active
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div>
                    <div className="font-mono text-xs font-bold">{item.addr}</div>
                    <div className="text-[11px] opacity-85">{item.name}</div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      active
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {active ? '1 (24V)' : '0 (0V)'}
                  </span>
                </button>
              );
            })}

            {piiMismatch && !cpuStopped && (
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-300 leading-snug">
                {isMk
                  ? 'Промената чека! PII е замрзнат до следната Фаза 1.'
                  : 'Change pending! PII stays frozen until next Phase 1.'}
              </div>
            )}
          </div>

          {/* 2. PII Snapshot */}
          <div
            className={`rounded-xl border p-3.5 space-y-2.5 transition ${
              phase === 1 && !cpuStopped
                ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/30 ring-2 ring-sky-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                PII ({isMk ? 'Снимка' : 'Snapshot'})
              </span>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                Phase 1
              </span>
            </div>
            {(
              [
                { addr: '%I0.0', val: pii.start, phys: physIn.start },
                { addr: '%I0.1', val: pii.stopNc, phys: physIn.stopNc },
                { addr: '%I0.2', val: pii.sensor, phys: physIn.sensor },
              ]
            ).map((row) => (
              <div
                key={row.addr}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
              >
                <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                  {row.addr}
                </span>
                <div className="flex items-center gap-1.5">
                  {row.val !== row.phys && (
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                      {isMk ? 'старо' : 'stale'}
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                      row.val
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {row.val ? 'TRUE' : 'FALSE'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 3. OB1 User Logic */}
          <div
            className={`rounded-xl border p-3.5 space-y-2.5 transition ${
              cpuStopped
                ? 'border-red-500 bg-red-50/70 dark:bg-red-950/40'
                : phase === 2
                ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/30 ring-2 ring-sky-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Main [OB1]
              </span>
              <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 font-bold">
                Phase 2
              </span>
            </div>
            <div className="rounded-lg bg-slate-950 text-slate-100 p-2.5 font-mono text-[11px] space-y-2 border border-slate-800">
              <div className="text-slate-400">// Network 1: Latch</div>
              <div className={piq.motor ? 'text-emerald-400' : 'text-slate-300'}>
                %Q0.0 := (%I0.0 OR %Q0.0) AND %I0.1;
              </div>
              <div className="text-slate-400 pt-1">// Network 2: Lamp</div>
              <div className={piq.partLamp ? 'text-emerald-400' : 'text-slate-300'}>
                %Q0.1 := %I0.2 AND %Q0.0;
              </div>
              {cpuStopped && (
                <div className="mt-2 p-1.5 rounded bg-red-900/70 border border-red-500 text-red-200 font-bold">
                  delay(200); // &gt;150ms WATCHDOG TRIP!
                </div>
              )}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
              {isMk
                ? 'OB1 се извршува од горе надолу користејќи само PII и PIQ.'
                : 'OB1 solves top-to-bottom using only PII & PIQ memory.'}
            </p>
          </div>

          {/* 4. PIQ Buffer */}
          <div
            className={`rounded-xl border p-3.5 space-y-2.5 transition ${
              phase === 2 && !cpuStopped
                ? 'border-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                PIQ ({isMk ? 'Бафер' : 'Buffer'})
              </span>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                RAM
              </span>
            </div>
            {(
              [
                { addr: '%Q0.0', label: 'Motor', val: piq.motor },
                { addr: '%Q0.1', label: 'PartLamp', val: piq.partLamp },
              ]
            ).map((row) => (
              <div
                key={row.addr}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                    {row.addr}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">{row.label}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                    row.val
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {row.val ? 'TRUE' : 'FALSE'}
                </span>
              </div>
            ))}
            {piqMismatch && !cpuStopped && (
              <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-[11px] text-indigo-800 dark:text-indigo-300 leading-snug">
                {isMk
                  ? 'PIQ е променет! Физичкиот излез ќе се ажурира во Фаза 4.'
                  : 'PIQ updated! Physical lamps will update in Phase 4.'}
              </div>
            )}
          </div>

          {/* 5. Physical Outputs */}
          <div
            className={`rounded-xl border p-3.5 space-y-2.5 transition ${
              phase === 4 && !cpuStopped
                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 ring-2 ring-emerald-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isMk ? 'Физички излези (24V)' : 'Physical Outputs'}
              </span>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                Phase 4
              </span>
            </div>

            {(
              [
                {
                  addr: '%Q0.0',
                  label: isMk ? 'Мотор контактор' : 'Motor Contactor',
                  active: physOut.motor,
                },
                {
                  addr: '%Q0.1',
                  label: isMk ? 'Ламба за дел' : 'Part Indicator Lamp',
                  active: physOut.partLamp,
                },
              ]
            ).map((out) => (
              <div
                key={out.addr}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg border transition ${
                  out.active
                    ? 'border-emerald-500 bg-emerald-100/80 dark:bg-emerald-900/50'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                }`}
              >
                <div>
                  <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {out.addr}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">{out.label}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-3.5 h-3.5 rounded-full transition-all ${
                      out.active
                        ? 'bg-emerald-500 shadow-[0_0_12px_#10b981]'
                        : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                  <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    {out.active ? 'ON' : 'OFF'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 2: IoWiringExplorerLab (labId: 'io-wiring-explorer')
 * Tab 1: PNP vs NPN & Fail-Safe NC/NO Wiring Tester
 * Tab 2: Siemens Big-Endian Byte/Word/DWord Memory Overlap Visualizer
 * ============================================================================ */

export const IoWiringExplorerLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [activeTab, setActiveTab] = useState<'wiring' | 'memory'>('wiring');

  // --- Tab 1 State ---
  const [sensorType, setSensorType] = useState<'PNP' | 'NPN'>('PNP');
  const [sensorTriggered, setSensorTriggered] = useState<boolean>(true);
  const [estopContact, setEstopContact] = useState<'NC' | 'NO'>('NC');
  const [estopPressed, setEstopPressed] = useState<boolean>(false);
  const [wireBroken, setWireBroken] = useState<boolean>(false);

  // Sensor on Siemens standard sinking DI card (Common = M / 0V):
  // PNP sources +24V when triggered & wire intact -> PLC reads TRUE.
  // NPN sinks to 0V -> incompatible with Siemens M-common DI card -> PLC never sees 24V (FALSE).
  const sensorPlcBit = !wireBroken && sensorType === 'PNP' && sensorTriggered;

  // E-Stop circuit analysis:
  // If NC: Healthy = closed (+24V -> PLC reads TRUE). Pressed OR wireBroken -> 0V -> PLC reads FALSE -> Machine STOPS safely.
  // If NO: Healthy = open (0V -> PLC reads FALSE). Pressed & intact -> +24V -> PLC reads TRUE -> stop triggered.
  //        BUT if wireBroken with NO: PLC still sees 0V (FALSE) -> thinks E-stop is NOT pressed -> DANGEROUS! Machine keeps running!
  const estopTerminal24V =
    !wireBroken && (estopContact === 'NC' ? !estopPressed : estopPressed);
  const estopStopCommanded =
    estopContact === 'NC' ? !estopTerminal24V : estopTerminal24V;
  const dangerousWireBreak = wireBroken && estopContact === 'NO';

  // --- Tab 2 State: 4 bytes %MB0..%MB3 ---
  const [bytes, setBytes] = useState<[number, number, number, number]>([0x01, 0x2c, 0x00, 0x0a]);
  const [collisionAlert, setCollisionAlert] = useState<boolean>(false);
  const [mw0Input, setMw0Input] = useState<string>('300');
  const [mw2Input, setMw2Input] = useState<string>('10');
  const [mw1Input, setMw1Input] = useState<string>('');
  const [md0Input, setMd0Input] = useState<string>('');

  // Big-Endian computed values
  const mw0Val = ((bytes[0] << 8) | bytes[1]) >>> 0;
  const mw1Val = ((bytes[1] << 8) | bytes[2]) >>> 0;
  const mw2Val = ((bytes[2] << 8) | bytes[3]) >>> 0;
  const md0Val =
    (((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0);

  const toggleBit = (byteIdx: number, bitIdx: number) => {
    setCollisionAlert(false);
    setBytes((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[byteIdx] = next[byteIdx] ^ (1 << bitIdx);
      return next;
    });
  };

  const parseNumeric = (raw: string): number | null => {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const val = trimmed.toLowerCase().startsWith('0x')
      ? parseInt(trimmed, 16)
      : parseInt(trimmed, 10);
    return Number.isNaN(val) || val < 0 ? null : val;
  };

  const writeWordAt = (startByte: 0 | 1 | 2, raw: string) => {
    const num = parseNumeric(raw);
    if (num === null) return;
    const clamped = num & 0xffff;
    const hi = (clamped >> 8) & 0xff;
    const lo = clamped & 0xff;
    setBytes((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[startByte] = hi;
      next[startByte + 1] = lo;
      return next;
    });
    setCollisionAlert(startByte === 1);
  };

  const writeDWord = (raw: string) => {
    const num = parseNumeric(raw);
    if (num === null) return;
    const clamped = num >>> 0;
    setBytes([
      (clamped >>> 24) & 0xff,
      (clamped >>> 16) & 0xff,
      (clamped >>> 8) & 0xff,
      clamped & 0xff,
    ]);
    setCollisionAlert(false);
  };

  const triggerOverlapDemo = () => {
    setMw1Input('0xABCD');
    writeWordAt(1, '0xABCD');
  };

  const resetMemory = () => {
    setBytes([0x01, 0x2c, 0x00, 0x0a]);
    setMw0Input('300');
    setMw2Input('10');
    setMw1Input('');
    setMd0Input('');
    setCollisionAlert(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header + Tab Switcher */}
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Cable className="w-5 h-5 text-orange-400 shrink-0" />
          <span className="font-display font-bold text-sm">
            {isMk ? 'I/O Ожичување и Мемориска Мапа' : 'I/O Wiring & Memory Overlap Explorer'}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('wiring')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'wiring'
                ? 'bg-orange-500 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isMk ? '1. PNP/NPN & Fail-Safe' : '1. PNP/NPN & Fail-Safe'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('memory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'memory'
                ? 'bg-orange-500 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isMk ? '2. Byte/Word/DWord Преклопување' : '2. Byte/Word/DWord Overlap'}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {activeTab === 'wiring' ? (
          <div className="space-y-5">
            {/* Live Status Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {isMk ? 'Сензор влез %I0.2' : 'Sensor Input %I0.2'}
                  </div>
                  <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                    {sensorPlcBit ? 'TRUE (24V DC)' : 'FALSE (0V DC)'}
                  </div>
                </div>
                <span
                  className={`w-4 h-4 rounded-full ${
                    sensorPlcBit
                      ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {isMk ? 'E-Stop влез %I0.1' : 'E-Stop Input %I0.1'}
                  </div>
                  <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                    {estopTerminal24V ? 'TRUE (24V DC)' : 'FALSE (0V DC)'}
                  </div>
                </div>
                <span
                  className={`w-4 h-4 rounded-full ${
                    estopTerminal24V
                      ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              </div>

              <div
                className={`rounded-xl border p-3 flex items-center justify-between ${
                  dangerousWireBreak
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/60'
                    : estopStopCommanded
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                    : 'border-sky-400 bg-sky-50 dark:bg-sky-950/40'
                }`}
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    {isMk ? 'Статус на машина' : 'Machine State'}
                  </div>
                  <div
                    className={`text-xs font-extrabold ${
                      dangerousWireBreak
                        ? 'text-red-700 dark:text-red-300'
                        : estopStopCommanded
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-sky-700 dark:text-sky-300'
                    }`}
                  >
                    {dangerousWireBreak
                      ? isMk
                        ? 'ОПАСНО! РАБОТИ СО СКИНАТ КАБЕЛ!'
                        : 'DANGER! RUNNING WITH BROKEN WIRE!'
                      : estopStopCommanded
                      ? isMk
                        ? 'БЕЗБЕДЕН СТОП (SAFE STOP)'
                        : 'SAFE STOP'
                      : isMk
                      ? 'РАБОТИ (RUNNING)'
                      : 'RUNNING NORMALLY'}
                  </div>
                </div>
                {dangerousWireBreak ? (
                  <ShieldAlert className="w-6 h-6 text-red-600 dark:text-red-400 animate-pulse shrink-0" />
                ) : estopStopCommanded ? (
                  <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <Activity className="w-6 h-6 text-sky-600 dark:text-sky-400 shrink-0" />
                )}
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Left Card: PNP vs NPN Sensor Tester */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-3 bg-slate-50/60 dark:bg-slate-800/40">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {isMk ? 'A. PNP vs NPN Сензор (Siemens DI)' : 'A. PNP vs NPN Sensor (Siemens DI)'}
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    DI Common = M (0V)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSensorType('PNP')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      sensorType === 'PNP'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    PNP Sourcing
                    <div className="text-[10px] font-normal opacity-80">
                      {isMk ? 'Siemens Стандард (+24V)' : 'Siemens Standard (+24V)'}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSensorType('NPN')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      sensorType === 'NPN'
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    NPN Sinking
                    <div className="text-[10px] font-normal opacity-80">
                      {isMk ? 'Повлекува кон 0V' : 'Pulls Signal to 0V'}
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSensorTriggered((v) => !v)}
                  className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-between transition cursor-pointer ${
                    sensorTriggered
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>
                    {isMk ? 'Метален дел пред сензорот:' : 'Target in Front of Sensor:'}
                  </span>
                  <span className="font-mono">
                    {sensorTriggered ? (isMk ? 'ДЕТЕКТИРАН' : 'DETECTED') : (isMk ? 'НЕМА ДЕЛ' : 'CLEAR')}
                  </span>
                </button>

                {/* Mini Wire Diagram Summary */}
                <div className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-[11px] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400">BN (+24V)</span>
                    <span className="text-sky-400">BU (0V / M)</span>
                    <span className={wireBroken ? 'text-red-400 line-through' : 'text-emerald-400'}>
                      BK (Signal → %I0.2)
                    </span>
                  </div>
                  <div className="pt-1 border-t border-slate-800 text-[11px] font-sans text-slate-300">
                    {wireBroken
                      ? isMk
                        ? 'Кабелот е скинат — сигналот не стигнува до PLC влезот (0V).'
                        : 'Signal cable is broken — input terminal floats at 0V (FALSE).'
                      : sensorType === 'PNP'
                      ? isMk
                        ? 'PNP префрла +24V на црната жица → Siemens DI картичката (со M common) чита TRUE!'
                        : 'PNP switches +24V onto the black wire → Siemens DI card (M common) reads TRUE!'
                      : isMk
                      ? 'НЕСОГЛАСУВАЊЕ! NPN поврзува на 0V, па стандардна Siemens PNP DI картичка никогаш не гледа +24V (секогаш FALSE)!'
                      : 'WIRING MISMATCH! NPN pulls to 0V, so a standard Siemens M-common DI card never receives +24V (stuck FALSE)!'}
                  </div>
                </div>
              </div>

              {/* Right Card: Fail-Safe NC vs NO E-Stop + Wire Break */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-3 bg-slate-50/60 dark:bg-slate-800/40">
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {isMk ? 'B. E-Stop Контакт (NC vs NO) & Прекин на кабел' : 'B. E-Stop Contact (NC vs NO) & Wire Break'}
                </h4>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEstopContact('NC')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      estopContact === 'NC'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    NC (Normally Closed)
                    <div className="text-[10px] font-normal opacity-80">
                      {isMk ? 'Fail-Safe Индустриски стандард' : 'Fail-Safe Industry Standard'}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEstopContact('NO')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      estopContact === 'NO'
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    NO (Normally Open)
                    <div className="text-[10px] font-normal opacity-80">
                      {isMk ? 'Небезбедно за Stop/E-Stop!' : 'Unsafe for Stop / E-Stop!'}
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEstopPressed((p) => !p)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      estopPressed
                        ? 'bg-red-600 border-red-700 text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {estopPressed
                      ? isMk
                        ? 'E-Stop: ПРИТИСНАТО'
                        : 'E-Stop: PRESSED'
                      : isMk
                      ? 'Притисни E-Stop'
                      : 'Press E-Stop Button'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setWireBroken((b) => !b)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                      wireBroken
                        ? 'bg-amber-500 border-amber-600 text-slate-950'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    {wireBroken
                      ? isMk
                        ? 'Поправи скинат кабел'
                        : 'Repair Broken Wire'
                      : isMk
                      ? 'Скини кабел (Wire Break!)'
                      : 'Trigger Wire Break Fault!'}
                  </button>
                </div>

                <div
                  className={`rounded-xl p-3 text-xs leading-relaxed border ${
                    dangerousWireBreak
                      ? 'bg-red-100 dark:bg-red-950/70 border-red-400 text-red-900 dark:text-red-200'
                      : wireBroken && estopContact === 'NC'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {dangerousWireBreak ? (
                    <>
                      <strong>{isMk ? 'КРИТИЧНА ОПАСНОСТ: ' : 'CRITICAL HAZARD: '}</strong>
                      {isMk
                        ? 'Кабелот на NO E-Stop е скинат! PLC гледа 0V (исто како да не е притиснат), па машината продолжува да работи — и дури и ако операторот удри E-Stop, машината НЕМА да застане!'
                        : 'The NO E-Stop wire broke! The PLC sees 0V (identical to unpressed), so the machine keeps running — and even if the operator slams the E-Stop, it CANNOT stop!'}
                    </>
                  ) : wireBroken && estopContact === 'NC' ? (
                    <>
                      <strong>{isMk ? 'FAIL-SAFE УСПЕХ: ' : 'FAIL-SAFE SUCCESS: '}</strong>
                      {isMk
                        ? 'Кабелот на NC E-Stop се скина → напонот падна од 24V на 0V → PLC веднаш гледа FALSE и безбедно ја запира машината!'
                        : 'The NC E-Stop wire broke → voltage dropped from 24V to 0V → PLC immediately sees FALSE and halts the machine safely!'}
                    </>
                  ) : (
                    isMk
                      ? 'Пробајте да го скинете кабелот со NC, а потоа префрлете на NO за да видите зошто сите фабрички Stop и E-Stop тастери мора да бидат NC!'
                      : 'Try triggering a Wire Break with NC first, then switch to NO to see why every factory Stop & E-Stop button MUST be wired Normally Closed (NC)!'
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* TAB 2: Byte / Word / DWord Overlap & Big-Endian Visualizer */
          <div className="space-y-5">
            {/* Live Readout Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div
                className={`rounded-xl border p-3 ${
                  collisionAlert
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/40'
                    : 'border-sky-300 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30'
                }`}
              >
                <div className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-300">
                  %MW0 (%MB0 + %MB1)
                </div>
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {mw0Val}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  16#{mw0Val.toString(16).toUpperCase().padStart(4, '0')}
                </div>
              </div>

              <div
                className={`rounded-xl border p-3 ${
                  collisionAlert
                    ? 'border-red-500 bg-red-100/80 dark:bg-red-950/60 ring-2 ring-red-500/40'
                    : 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20'
                }`}
              >
                <div className="text-[10px] font-mono font-bold text-amber-700 dark:text-amber-300">
                  %MW1 (%MB1 + %MB2) {collisionAlert ? '⚠ OVERLAP!' : ''}
                </div>
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {mw1Val}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  16#{mw1Val.toString(16).toUpperCase().padStart(4, '0')}
                </div>
              </div>

              <div
                className={`rounded-xl border p-3 ${
                  collisionAlert
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/40'
                    : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                }`}
              >
                <div className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                  %MW2 (%MB2 + %MB3)
                </div>
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {mw2Val}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  16#{mw2Val.toString(16).toUpperCase().padStart(4, '0')}
                </div>
              </div>

              <div className="rounded-xl border border-violet-300 dark:border-violet-800 bg-violet-50/70 dark:bg-violet-950/30 p-3">
                <div className="text-[10px] font-mono font-bold text-violet-700 dark:text-violet-300">
                  %MD0 (%MB0..%MB3)
                </div>
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white mt-0.5 truncate">
                  {md0Val}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  16#{md0Val.toString(16).toUpperCase().padStart(8, '0')}
                </div>
              </div>
            </div>

            {/* Collision Warning */}
            {collisionAlert && (
              <div className="rounded-xl border-2 border-red-500 bg-red-50 dark:bg-red-950/50 p-3.5 flex items-start gap-3 animate-fade-in">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                <div className="text-xs text-red-900 dark:text-red-200 leading-relaxed">
                  <strong>
                    {isMk
                      ? 'КОЛИЗИЈА НА АДРЕСИ! Запишувањето во %MW1 ги корумпира и %MW0 и %MW2!'
                      : 'ADDRESS OVERLAP COLLISION! Writing to %MW1 corrupted both %MW0 and %MW2!'}
                  </strong>{' '}
                  {isMk
                    ? 'Затоа што %MW0 зафаќа %MB0+%MB1, а %MW2 зафаќа %MB2+%MB3, непарниот %MW1 се преклопува преку %MB1 и %MB2. Секогаш користете парни Word адреси (%MW0, %MW2, %MW4) или Optimized DB!'
                    : 'Because %MW0 uses %MB0+%MB1 and %MW2 uses %MB2+%MB3, odd-aligned %MW1 overlaps %MB1 and %MB2. Always space Words by 2 (%MW0, %MW2, %MW4) — or use Optimized Data Blocks!'}
                </div>
              </div>
            )}

            {/* 4-Byte Interactive 32-Bit Memory Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              {bytes.map((byteVal, bIdx) => {
                const isColliding = collisionAlert && (bIdx === 1 || bIdx === 2);
                const roleLabel =
                  bIdx === 0
                    ? isMk
                      ? 'MSB на %MW0 & %MD0'
                      : 'MSB of %MW0 & %MD0'
                    : bIdx === 1
                    ? isMk
                      ? 'LSB на %MW0 (MSB на %MW1)'
                      : 'LSB of %MW0 (MSB of %MW1)'
                    : bIdx === 2
                    ? isMk
                      ? 'MSB на %MW2 (LSB на %MW1)'
                      : 'MSB of %MW2 (LSB of %MW1)'
                    : isMk
                    ? 'LSB на %MW2 & %MD0'
                    : 'LSB of %MW2 & %MD0';

                return (
                  <div
                    key={bIdx}
                    className={`rounded-xl border p-3 space-y-2.5 transition ${
                      isColliding
                        ? 'border-red-500 bg-red-50 dark:bg-red-950/40 ring-2 ring-red-500/30'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-xs font-extrabold text-slate-900 dark:text-white">
                          %MB{bIdx}
                        </span>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {roleLabel}
                        </div>
                      </div>
                      <div className="text-right font-mono">
                        <div className="text-xs font-bold text-sky-700 dark:text-sky-400">
                          0x{byteVal.toString(16).toUpperCase().padStart(2, '0')}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          dec {byteVal}
                        </div>
                      </div>
                    </div>

                    {/* 8 clickable bits: 7 down to 0 */}
                    <div className="grid grid-cols-8 gap-1">
                      {[7, 6, 5, 4, 3, 2, 1, 0].map((bit) => {
                        const isSet = ((byteVal >> bit) & 1) === 1;
                        return (
                          <button
                            key={bit}
                            type="button"
                            onClick={() => toggleBit(bIdx, bit)}
                            title={`%M${bIdx}.${bit}`}
                            className={`flex flex-col items-center justify-center py-1.5 rounded-lg border font-mono transition cursor-pointer ${
                              isSet
                                ? isColliding
                                  ? 'bg-red-600 border-red-700 text-white'
                                  : 'bg-emerald-600 border-emerald-700 text-white'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-sky-400'
                            }`}
                          >
                            <span className="text-[9px] opacity-75">.{bit}</span>
                            <span className="text-xs font-extrabold">{isSet ? '1' : '0'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Write Controls + Big-Endian Explainer */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-2">
                <label className="block font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                  {isMk ? 'Запиши %MW0 (dec или 0x)' : 'Write %MW0 (dec or 0x)'}
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={mw0Input}
                    onChange={(e) => setMw0Input(e.target.value)}
                    placeholder="e.g. 300 or 0x012C"
                    className="w-full min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => writeWordAt(0, mw0Input)}
                    className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    Set
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-2">
                <label className="block font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {isMk ? 'Запиши %MW2 (dec или 0x)' : 'Write %MW2 (dec or 0x)'}
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={mw2Input}
                    onChange={(e) => setMw2Input(e.target.value)}
                    placeholder="e.g. 10 or 0x00FF"
                    className="w-full min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => writeWordAt(2, mw2Input)}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    Set
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-2">
                <label className="block font-mono text-xs font-bold text-violet-700 dark:text-violet-300">
                  {isMk ? 'Запиши %MD0 (32-bit)' : 'Write %MD0 (32-bit)'}
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={md0Input}
                    onChange={(e) => setMd0Input(e.target.value)}
                    placeholder="e.g. 0x12345678"
                    className="w-full min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => writeDWord(md0Input)}
                    className="px-2.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    Set
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/30 p-3 space-y-2">
                <label className="block font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                  {isMk ? 'Тест за преклопување (%MW1)' : 'Overlap Trap (%MW1)'}
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={mw1Input}
                    onChange={(e) => setMw1Input(e.target.value)}
                    placeholder="0xABCD"
                    className="w-full min-w-0 px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-700 bg-white dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => writeWordAt(1, mw1Input || '0xABCD')}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    Write
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <Binary className="w-4 h-4 text-sky-500 shrink-0" />
                <span>
                  {isMk
                    ? 'Siemens користи Big-Endian редослед: %MB0 е најзначајниот бајт (MSB), а %MB1 е најмалку значајниот бајт (LSB) на %MW0.'
                    : 'Siemens uses Big-Endian ordering: %MB0 holds the Most Significant Byte (MSB) and %MB1 holds the Least Significant Byte (LSB) of %MW0.'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={triggerOverlapDemo}
                  className="px-3 py-1.5 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800 text-xs font-bold hover:bg-rose-200 dark:hover:bg-rose-900/60 transition cursor-pointer"
                >
                  {isMk ? 'Демо: Запиши 0xABCD во %MW1' : 'Demo: Write 0xABCD to %MW1'}
                </button>
                <button
                  type="button"
                  onClick={resetMemory}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 3: TiaProjectTreeLab (labId: 'tia-project-tree')
 * Authentic TIA Portal Project Tree Explorer + Inspector + 3-Task Challenge
 * ============================================================================ */

interface TreeNodeItem {
  id: string;
  label: string;
  badge: string;
  badgeColor: string;
  icon: 'hw' | 'diag' | 'ob' | 'fob' | 'fb' | 'db' | 'tag' | 'udt' | 'watch' | 'trace' | 'hmi';
  path: string;
  shortcut: string;
  whatLivesHere: { en: string; mk: string };
  whenToOpen: { en: string; mk: string };
  preview: string;
}

interface TreeFolder {
  id: string;
  label: string;
  children: TreeNodeItem[];
}

const TREE_FOLDERS: TreeFolder[] = [
  {
    id: 'plc-root',
    label: 'PLC_Line04 [CPU 1515F-2 PN]',
    children: [
      {
        id: 'device-config',
        label: 'Device configuration',
        badge: 'HW',
        badgeColor: 'bg-slate-600 text-white',
        icon: 'hw',
        path: 'PLC_Line04 → Device configuration → Properties → System and clock memory',
        shortcut: 'Alt+Enter (Properties)',
        whatLivesHere: {
          en: 'Physical rack layout (CPU, DI/DQ/AI cards), PROFINET IP addresses, I/O address ranges, Watchdog cycle limit, and System/Clock Memory byte toggles (e.g., Clock_1Hz on %M0.5 and FirstScan on %M1.0).',
          mk: 'Физички распоред на модули (CPU, DI/DQ/AI картички), PROFINET IP адреси, I/O опсези, Watchdog лимит и активирање на System & Clock Memory бајтови (пр. Clock_1Hz на %M0.5 и FirstScan на %M1.0).',
        },
        whenToOpen: {
          en: 'Commissioning new hardware, enabling Clock_1Hz / FirstScan bits, checking a card’s %I/%Q start address, or changing PROFINET Device Names.',
          mk: 'При пуштање во работа на хардвер, вклучување на Clock_1Hz / FirstScan битови, проверка на %I/%Q адреси на картичка или промена на PROFINET Device Name.',
        },
        preview: `[CPU Properties → System and clock memory]
☑ Enable the use of system memory byte -> MB 1 (FirstScan = %M1.0)
☑ Enable the use of clock memory byte  -> MB 0 (Clock_1Hz = %M0.5)
PROFINET Interface [X1]: 192.168.10.10 / Device Name: plc-line04`,
      },
      {
        id: 'online-diag',
        label: 'Online & diagnostics',
        badge: 'DIAG',
        badgeColor: 'bg-amber-600 text-white',
        icon: 'diag',
        path: 'PLC_Line04 → Online & diagnostics → Diagnostics buffer',
        shortcut: 'Ctrl+D (Diagnostics)',
        whatLivesHere: {
          en: 'Live Diagnostics Buffer (timestamped fault history & exact reason for CPU STOP), Cycle Time min/cur/max, Memory usage, Assign IP / PROFINET name, and Format/MRES.',
          mk: 'Diagnostics Buffer во живо (хронолошка историја на дефекти и точна причина за CPU STOP), време на циклус (min/cur/max), зафатеност на меморија и поставување IP / PROFINET име.',
        },
        whenToOpen: {
          en: 'First click whenever a red ERROR LED blinks, a PROFINET station drops out, or the machine stops unexpectedly at 2 AM.',
          mk: 'Првото место што го отворате штом трепка црвена ERROR LED диода, падне PROFINET станица или машината застане неочекувано во ноќна смена.',
        },
        preview: `[Diagnostics Buffer — Latest Events]
#1  14:22:08.114  IO device failure — Station: ET200SP_Packer (Slot 2)
#2  14:21:55.002  Operating mode transition: STARTUP -> RUN
Cycle Time: Min 3.1 ms | Current 6.4 ms | Max 11.8 ms (Limit 150 ms)`,
      },
    ],
  },
  {
    id: 'program-blocks',
    label: 'Program blocks',
    children: [
      {
        id: 'ob1',
        label: 'Main [OB1]',
        badge: 'OB1',
        badgeColor: 'bg-purple-600 text-white',
        icon: 'ob',
        path: 'PLC_Line04 → Program blocks → Main [OB1]',
        shortcut: 'F11 (Cross-Reference)',
        whatLivesHere: {
          en: 'The cyclic entry point executed every PLC scan. Calls high-level station FBs (Conveyor, Packer, Vision, Alarms) in clean sequential order.',
          mk: 'Цикличната почетна точка што се извршува секој PLC scan. Ги повикува главните FBs на станиците (Conveyor, Packer, Vision, Alarms) по јасен редослед.',
        },
        whenToOpen: {
          en: 'When opening an unfamiliar factory project for the first time — trace from OB1 downward to map the whole machine architecture.',
          mk: 'Кога првпат отворате непознат фабрички проект — следете од OB1 надолу за да ја разберете архитектурата на целата машина.',
        },
        preview: `// Main [OB1] — High-Level Orchestrator
"iDB_Conveyor"(bEnable := "DB_HMI".bAutoMode, bEStopOK := "I_EStop_OK");
"iDB_CylClamp"(udtCtrl := "DB_HMI".ClampCtrl);
"FC_AlarmHandler"();`,
      },
      {
        id: 'ob123',
        label: 'Safety [OB123]',
        badge: 'F-OB',
        badgeColor: 'bg-yellow-500 text-slate-950',
        icon: 'fob',
        path: 'PLC_Line04 → Program blocks → Main_Safety_RTG1 [OB123]',
        shortcut: 'Ctrl+Alt+F (Safety Admin)',
        whatLivesHere: {
          en: 'Yellow Safety Program (F-PLC) running in a separate timed Runtime Group. Handles E-Stops, Light Curtains, Safety Doors (ESTOP1, SFDOOR), and Safe Torque Off (STO).',
          mk: 'Жолтата Safety програма (F-PLC) што се извршува во посебна временска Runtime група. Управува со E-Stop, светлосни завеси, заштитни врати (ESTOP1, SFDOOR) и STO.',
        },
        whenToOpen: {
          en: 'When an operator says "Safety won’t reset" — check which guard door or E-Stop channel is missing ACK_NEC or Q=FALSE (never bypass safety!).',
          mk: 'Кога операторот вели „Safety не се ресетира“ — проверете која врата или E-Stop канал чека ACK или дава Q=FALSE (никогаш не бајпасирајте Safety!).',
        },
        preview: `[F-LAD — Safety Runtime Group 1 (100 ms)]
ESTOP1(E_STOP := "F_I_EStop_Ch1_2", ACK := "I_SafetyReset") -> Q: "F_Q_MainContactor"
Safety Signature CRC: 16#8A4F_2C19 (Validated)`,
      },
      {
        id: 'fb-conveyor',
        label: 'FB_Conveyor [FB10]',
        badge: 'FB',
        badgeColor: 'bg-blue-600 text-white',
        icon: 'fb',
        path: 'PLC_Line04 → Program blocks → FB_Conveyor [FB10]',
        shortcut: 'Ctrl+Shift+G (Go to Definition)',
        whatLivesHere: {
          en: 'Stateful Function Block controlling the main belt motor, SINAMICS VFD speed setpoint, jam detection TON timer, and interlock checks.',
          mk: 'Function Block со меморија што управува со моторот на лентата, зададената брзина на SINAMICS фреквентниот регулатор, TON тајмер за застој и интерлоци.',
        },
        whenToOpen: {
          en: 'When the conveyor won’t start in Auto mode — click Monitor (eyeglasses) to see which interlock contact is blue/dashed.',
          mk: 'Кога лентата не тргнува во Auto режим — кликнете Monitor (очила) за да видите кој интерлок контакт е син/прекинат.',
        },
        preview: `FUNCTION_BLOCK "FB_Conveyor"
VAR_INPUT  bStart, bInterlockOK : Bool; rSpeedPct : Real; END_VAR
VAR_STATIC tJamTimer : TON_TIME; bRunning : Bool; END_VAR`,
      },
      {
        id: 'fb-cyl',
        label: 'FB_PneumaticCyl [FB12]',
        badge: 'FB',
        badgeColor: 'bg-blue-600 text-white',
        icon: 'fb',
        path: 'PLC_Line04 → Program blocks → FB_PneumaticCyl [FB12]',
        shortcut: 'F11 (Cross-Reference)',
        whatLivesHere: {
          en: 'Reusable cylinder driver block instantiated 8 times via Multi-Instance for every pneumatic actuator on Line 04. Includes Home/Work sensor monitoring & timeout alarms.',
          mk: 'Универзален блок за пневматски цилиндар повикан 8 пати преку Multi-Instance за сите цилиндри на Линија 04. Вклучува Home/Work сензори и timeout аларми.',
        },
        whenToOpen: {
          en: 'When a pneumatic cylinder throws a "Failed to Reach Work Position" alarm — inspect which instance call is timing out.',
          mk: 'Кога пневматски цилиндар јавува аларм „Не стигна до работна позиција“ — проверете која инстанца пријавува timeout.',
        },
        preview: `FUNCTION_BLOCK "FB_PneumaticCyl"
VAR_IN_OUT  ioData : "udt_Cylinder"; END_VAR
// Monitors Home/Work reed switches with 2.5s TON watchdog`,
      },
      {
        id: 'db-hmi',
        label: 'DB_HMI [DB100]',
        badge: 'DB',
        badgeColor: 'bg-sky-600 text-white',
        icon: 'db',
        path: 'PLC_Line04 → Program blocks → DB_HMI [DB100]',
        shortcut: 'Snapshot / Monitor Values',
        whatLivesHere: {
          en: 'Global Data Block shared with WinCC HMI_Panel01: recipe setpoints (Retentive!), manual jog buttons, production counters, and OEE KPIs.',
          mk: 'Глобален Data Block споделен со WinCC HMI_Panel01: рецепти и параметри (Retentive!), рачни копчиња, бројачи на производство и OEE показатели.',
        },
        whenToOpen: {
          en: 'BEFORE downloading changes to DB_HMI — always take a Snapshot of actual values so you don’t wipe factory recipes to zero!',
          mk: 'ПРЕД секој Download на измени во DB_HMI — секогаш направете Snapshot на актуелните вредности за да не ги избришете фабричките рецепти!',
        },
        preview: `DB_HMI [Optimized]
• rBeltSpeed_Setpoint : Real = 45.0  [Retain ☑]
• iGoodPartsCount     : DInt = 14820 [Retain ☑]
• bBtn_AutoStart      : Bool = FALSE`,
      },
      {
        id: 'db-alarms',
        label: 'DB_Alarms [DB101]',
        badge: 'DB',
        badgeColor: 'bg-rose-600 text-white',
        icon: 'db',
        path: 'PLC_Line04 → Program blocks → DB_Alarms [DB101]',
        shortcut: 'F11 (Trace who sets the bit)',
        whatLivesHere: {
          en: 'Centralized alarm trigger Words/Bits (e.g., Alarm_01_ConveyorJam, Alarm_02_ClampTimeout) mapped directly to HMI_Panel01 discrete alarms.',
          mk: 'Централизирани алармни битови и зборови (пр. Alarm_01_ConveyorJam, Alarm_02_ClampTimeout) директно мапирани во алармите на HMI_Panel01.',
        },
        whenToOpen: {
          en: 'When an alarm banner appears on the HMI — find the alarm bit in DB_Alarms, press F11 (Cross-Reference), and jump straight to the exact rung that triggered it!',
          mk: 'Кога ќе се појави аларм на HMI панелот — најдете го битот во DB_Alarms, притиснете F11 (Cross-Reference) и скокнете директно на линијата код што го активирала!',
        },
        preview: `DB_Alarms [Standard — Word-mapped for HMI]
• %DB101.DBX0.0  Al_01_ConveyorJam      : Bool
• %DB101.DBX0.1  Al_02_ClampTimeout     : Bool
• %DB101.DBX0.2  Al_03_AirPressureLow   : Bool`,
      },
    ],
  },
  {
    id: 'plc-tags-types',
    label: 'PLC tags & PLC data types',
    children: [
      {
        id: 'plc-tags',
        label: 'PLC tags → IO_Inputs_Outputs',
        badge: 'TAG',
        badgeColor: 'bg-emerald-600 text-white',
        icon: 'tag',
        path: 'PLC_Line04 → PLC tags → IO_Inputs_Outputs',
        shortcut: 'Ctrl+Space (Autocomplete)',
        whatLivesHere: {
          en: 'Symbolic names mapped to physical hardware addresses (%I0.0 "I_StartBtn", %Q0.0 "Q_ConveyorRun", %IW64 "AI_OvenTemp") and global M-flags.',
          mk: 'Симболични имиња поврзани со физичките адреси (%I0.0 "I_StartBtn", %Q0.0 "Q_ConveyorRun", %IW64 "AI_OvenTemp") и глобални M-флагови.',
        },
        whenToOpen: {
          en: 'When wiring a new sensor from an electrical schematic or checking which physical terminal corresponds to a symbolic tag name.',
          mk: 'Кога ожичувате нов сензор според електрична шема или проверувате која физичка клема одговара на симболичното име во кодот.',
        },
        preview: `I_StartBtn       Bool   %I0.0   "Operator Panel Green Start"
I_StopBtn_NC     Bool   %I0.1   "Panel Stop (Fail-Safe NC)"
Q_ConveyorRun    Bool   %Q0.0   "KM1 Main Conveyor Contactor"`,
      },
      {
        id: 'udt-cylinder',
        label: 'PLC data types → udt_Cylinder',
        badge: 'UDT',
        badgeColor: 'bg-teal-600 text-white',
        icon: 'udt',
        path: 'PLC_Line04 → PLC data types → udt_Cylinder',
        shortcut: 'Ctrl+Shift+G',
        whatLivesHere: {
          en: 'User-Defined Data Type (struct blueprint) defining every signal for a pneumatic cylinder once: CmdExtend, CmdRetract, HomeSensor, WorkSensor, Fault, TimeoutSec.',
          mk: 'User-Defined Data Type (структура / struct) што еднаш ги дефинира сите сигнали за пневматски цилиндар: CmdExtend, CmdRetract, HomeSensor, WorkSensor, Fault, TimeoutSec.',
        },
        whenToOpen: {
          en: 'When adding a new property (like CycleCount) to every cylinder across the PLC and HMI in one single edit!',
          mk: 'Кога сакате со една измена да додадете ново поле (пр. CycleCount) на сите цилиндри низ целиот PLC и HMI!',
        },
        preview: `TYPE "udt_Cylinder"
STRUCT
  CmdExtend   : Bool;
  CmdRetract  : Bool;
  HomeSensor  : Bool;
  WorkSensor  : Bool;
  FaultActive : Bool;
  TimeoutSec  : Time := T#2s500ms;
END_STRUCT;`,
      },
    ],
  },
  {
    id: 'diag-tools',
    label: 'Watch tables, Traces & HMI',
    children: [
      {
        id: 'watch-table',
        label: 'Watch and force tables → WT_Commissioning',
        badge: 'WATCH',
        badgeColor: 'bg-indigo-600 text-white',
        icon: 'watch',
        path: 'PLC_Line04 → Watch and force tables → WT_Commissioning',
        shortcut: 'Monitor All (Eyeglasses)',
        whatLivesHere: {
          en: 'Custom live dashboards to monitor and safely Modify tags from multiple DBs and I/O cards simultaneously (and Force Table for controlled physical I/O testing).',
          mk: 'Прилагодени табели за истовремено следење и Modify на тагови од повеќе DB и I/O картички (и Force Table за контролирано тестирање физички I/O).',
        },
        whenToOpen: {
          en: 'During I/O checkout, sensor testing, or watching 10 scattered tags side-by-side while the machine runs.',
          mk: 'За време на I/O проверка, тестирање сензори или истовремено следење на 10 расфрлани тагови додека машината работи.',
        },
        preview: `Tag Name                  Format    Monitor Value
"I_PartSensor"            Bool      TRUE
"DB_HMI".rBeltSpeed       Float     45.0
"iDB_Conveyor".tJamTimer  Time      T#420ms`,
      },
      {
        id: 'traces',
        label: 'Traces → Trace_ConveyorSpeed',
        badge: 'TRACE',
        badgeColor: 'bg-cyan-600 text-white',
        icon: 'trace',
        path: 'PLC_Line04 → Traces → Trace_ConveyorSpeed',
        shortcut: 'High-Speed Oscilloscope',
        whatLivesHere: {
          en: 'Built-in PLC oscilloscope that records variables inside the CPU every single scan (1–5 ms) — catching micro-glitches invisible to human eyes.',
          mk: 'Вграден PLC осцилоскоп што снима променливи внатре во CPU на секој scan (1–5 ms) — фаќа кратки прекини невидливи за човечко око.',
        },
        whenToOpen: {
          en: 'When hunting intermittent 10 ms sensor flickers, encoder slips, or PID oscillation spikes.',
          mk: 'Кога барате повремени 10 ms треперења на сензор, пролизгување на енкодер или PID осцилации.',
        },
        preview: `[Trace Config: Sample every OB1 cycle]
Trigger: Rising edge of "DB_Alarms".Al_01_ConveyorJam
Signals: I_BottleSensor, VFD_ActualRPM, PID_Output`,
      },
      {
        id: 'hmi-panel',
        label: 'HMI_Panel01 [TP1200 Comfort]',
        badge: 'HMI',
        badgeColor: 'bg-pink-600 text-white',
        icon: 'hmi',
        path: 'HMI_Panel01 → Screens / HMI alarms / Connections',
        shortcut: 'Ctrl+L (Simulate HMI)',
        whatLivesHere: {
          en: 'Operator touchscreens, faceplate popups, HMI alarm text definitions linked to DB_Alarms trigger bits, and PROFINET HMI connection settings.',
          mk: 'Екрани за операторот, faceplate прозорци, текстови на HMI аларми поврзани со битовите од DB_Alarms и PROFINET конекцијата со PLC.',
        },
        whenToOpen: {
          en: 'When editing operator screens, translating alarm messages, or tracing which PLC tag a touchscreen button writes to.',
          mk: 'Кога уредувате операторски екрани, преведувате алармни пораки или проверувате во кој PLC таг запишува некое копче на екранот.',
        },
        preview: `[HMI_Panel01 → HMI alarms]
ID 101 | Class: Errors | Trigger Tag: "DB_Alarms".Word0 (Bit 0)
Text: "Conveyor Jam Detected — Inspect Bottle Sensor %I0.2"`,
      },
    ],
  },
];

const ALL_NODES: TreeNodeItem[] = TREE_FOLDERS.flatMap((f) => f.children);

interface ChallengeTask {
  id: string;
  acceptedIds: string[];
  labelEn: string;
  labelMk: string;
}

const CHALLENGES: ChallengeTask[] = [
  {
    id: 'c1',
    acceptedIds: ['db-alarms', 'hmi-panel'],
    labelEn: 'Find where the HMI alarms live (DB_Alarms or HMI_Panel01)',
    labelMk: 'Најдете каде живеат HMI алармите (DB_Alarms или HMI_Panel01)',
  },
  {
    id: 'c2',
    acceptedIds: ['device-config'],
    labelEn: 'Find where the Clock_1Hz bit is enabled',
    labelMk: 'Најдете каде се вклучува Clock_1Hz битот',
  },
  {
    id: 'c3',
    acceptedIds: ['udt-cylinder'],
    labelEn: 'Find the Cylinder struct definition',
    labelMk: 'Најдете ја дефиницијата на Cylinder структурата (UDT)',
  },
];

export const TiaProjectTreeLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'plc-root': true,
    'program-blocks': true,
    'plc-tags-types': true,
    'diag-tools': true,
  });
  const [selectedId, setSelectedId] = useState<string>('ob1');
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [recentFeedback, setRecentFeedback] = useState<string | null>(null);

  const selectedNode = ALL_NODES.find((n) => n.id === selectedId) ?? ALL_NODES[0];
  const solvedCount = Object.values(solved).filter(Boolean).length;

  const handleSelectNode = (node: TreeNodeItem) => {
    setSelectedId(node.id);
    const newlySolved = CHALLENGES.find(
      (c) => !solved[c.id] && c.acceptedIds.includes(node.id)
    );
    if (newlySolved) {
      setSolved((prev) => ({ ...prev, [newlySolved.id]: true }));
      setRecentFeedback(
        isMk
          ? `Одлично! Решена задача: ${newlySolved.labelMk}`
          : `Nice find! Challenge solved: ${newlySolved.labelEn}`
      );
    }
  };

  const renderNodeIcon = (icon: TreeNodeItem['icon']) => {
    switch (icon) {
      case 'hw':
        return <Cpu className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />;
      case 'diag':
        return <Wrench className="w-4 h-4 text-amber-500 shrink-0" />;
      case 'ob':
        return <FileCode className="w-4 h-4 text-purple-500 shrink-0" />;
      case 'fob':
        return <ShieldCheck className="w-4 h-4 text-yellow-500 shrink-0" />;
      case 'fb':
        return <Box className="w-4 h-4 text-blue-500 shrink-0" />;
      case 'db':
        return <Database className="w-4 h-4 text-sky-500 shrink-0" />;
      case 'tag':
        return <Layers className="w-4 h-4 text-emerald-500 shrink-0" />;
      case 'udt':
        return <Layers className="w-4 h-4 text-teal-500 shrink-0" />;
      case 'watch':
        return <Activity className="w-4 h-4 text-indigo-500 shrink-0" />;
      case 'trace':
        return <Activity className="w-4 h-4 text-cyan-500 shrink-0" />;
      case 'hmi':
        return <Monitor className="w-4 h-4 text-pink-500 shrink-0" />;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FolderOpen className="w-5 h-5 text-sky-400 shrink-0" />
          <span className="font-display font-bold text-sm">
            TIA Portal V19 · {isMk ? 'Интерактивно Project Tree' : 'Interactive Project Tree'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span
            className={`px-2.5 py-1 rounded-lg font-bold ${
              solvedCount === CHALLENGES.length
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-slate-800 text-sky-300 border border-slate-700'
            }`}
          >
            {isMk ? 'Предизвик:' : 'Challenge:'} {solvedCount}/{CHALLENGES.length}
          </span>
          {solvedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setSolved({});
                setRecentFeedback(null);
              }}
              className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 3-Task Quick Challenge Strip */}
      <div className="px-4 py-3 bg-sky-50/80 dark:bg-sky-950/30 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-extrabold text-sky-900 dark:text-sky-200 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            {isMk
              ? 'Брз фабрички предизвик — кликнете ги точните ставки во Project Tree:'
              : '3-Task Quick Challenge — Click the right items in the Project Tree:'}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {CHALLENGES.map((task, i) => {
            const done = !!solved[task.id];
            return (
              <div
                key={task.id}
                className={`flex items-start gap-2 p-2 rounded-xl border text-xs transition ${
                  done
                    ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                )}
                <span className={done ? 'line-through opacity-85' : 'font-medium'}>
                  {isMk ? task.labelMk : task.labelEn}
                </span>
              </div>
            );
          })}
        </div>
        {recentFeedback && (
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {recentFeedback}
          </div>
        )}
      </div>

      {/* Split View: Tree (Left) + Inspector Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Project Tree */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-1.5 max-h-[460px] overflow-y-auto">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 pb-1">
            Project: Packaging_Line04.ap19
          </div>
          {TREE_FOLDERS.map((folder) => {
            const isOpen = !!expanded[folder.id];
            return (
              <div key={folder.id} className="space-y-0.5">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded((prev) => ({ ...prev, [folder.id]: !prev[folder.id] }))
                  }
                  className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-left text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                  {isOpen ? (
                    <FolderOpen className="w-4 h-4 text-amber-500 shrink-0" />
                  ) : (
                    <Folder className="w-4 h-4 text-amber-500 shrink-0" />
                  )}
                  <span className="truncate">{folder.label}</span>
                </button>

                {isOpen && (
                  <div className="pl-5 space-y-0.5">
                    {folder.children.map((item) => {
                      const active = selectedId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectNode(item)}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition cursor-pointer ${
                            active
                              ? 'bg-sky-600 text-white font-bold shadow-sm'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            {renderNodeIcon(item.icon)}
                            <span className="truncate font-mono text-[11px]">{item.label}</span>
                          </span>
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                              active ? 'bg-white/20 text-white' : item.badgeColor
                            }`}
                          >
                            {item.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Inspector Panel */}
        <div className="lg:col-span-7 p-4 sm:p-5 space-y-4 bg-white dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${selectedNode.badgeColor}`}
                >
                  {selectedNode.badge}
                </span>
                <h4 className="font-display font-extrabold text-base text-slate-900 dark:text-white">
                  {selectedNode.label}
                </h4>
              </div>
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {selectedNode.path}
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
              {selectedNode.shortcut}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                {isMk ? 'Што се наоѓа овде?' : 'What Lives Here?'}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {isMk ? selectedNode.whatLivesHere.mk : selectedNode.whatLivesHere.en}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                {isMk ? 'Кога го отвора инженер?' : 'When a Factory Engineer Opens It'}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {isMk ? selectedNode.whenToOpen.mk : selectedNode.whenToOpen.en}
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? 'Преглед во TIA Inspector' : 'TIA Portal Inspector Preview'}
            </div>
            <pre className="rounded-xl bg-slate-950 text-emerald-300 border border-slate-800 p-3.5 font-mono text-[11px] leading-relaxed overflow-x-auto">
              {selectedNode.preview}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
