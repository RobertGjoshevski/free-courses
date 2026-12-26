import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Archive,
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileSearch,
  Gauge,
  GitCompare,
  Lock,
  Power,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

/* ============================================================================
 * LAB 10: ProjectDetectiveLab (project-detective)
 * Interactive Factory Project Detective (F11 Cross-Reference & Schematic Tracer)
 * ============================================================================ */

type DetectiveTab = 'schematic' | 'io' | 'xref' | 'network';

interface DetectiveCase {
  id: string;
  ticketEn: string;
  ticketMk: string;
  shortTitleEn: string;
  shortTitleMk: string;
  schematicTitle: string;
  schematicDetailEn: string;
  schematicDetailMk: string;
  schematicAddress: string;
  ioCardName: string;
  ioLeds: { addr: string; tag: string; on: boolean; highlight?: boolean; noteEn?: string; noteMk?: string }[];
  xrefTarget: string;
  xrefRows: {
    block: string;
    network: string;
    access: 'Read' | 'Write';
    address: string;
    overlapping?: boolean;
  }[];
  hasOverlapToggle?: boolean;
  networkBlock: string;
  networkRung: { label: string; value: boolean; isCoil?: boolean; isBox?: boolean; boxDetail?: string }[];
  questionEn: string;
  questionMk: string;
  options: { en: string; mk: string }[];
  correctIdx: number;
  explainEn: string;
  explainMk: string;
}

const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'case-1',
    shortTitleEn: 'Case 1: Cylinder Y12',
    shortTitleMk: 'Случај 1: Цилиндар Y12',
    ticketEn: 'Operator reports: Cylinder Y12 (Reject Pusher) will not extend during auto run!',
    ticketMk: 'Операторот пријавува: Цилиндарот Y12 (Reject Pusher) не се извлекува во автоматски режим!',
    schematicTitle: 'EPLAN Page =L1+ST03 / 14.2',
    schematicDetailEn:
      'Solenoid valve coil -Y12 (Reject Pusher Extend) is wired to PLC Output Module Slot 4, Terminal 3 → Address %Q4.2 ("Q_CylY12_Extend"). Safety door switch -B08 feeds F-DI input mapped to "DB_Safety".bDoorClosed.',
    schematicDetailMk:
      'Електромагнетниот вентил -Y12 (Reject Pusher) е поврзан на PLC излезен модул Слот 4, клема 3 → адреса %Q4.2 ("Q_CylY12_Extend"). Прекинувачот на вратата -B08 го напојува "DB_Safety".bDoorClosed.',
    schematicAddress: '=L1+ST03-Y12  →  %Q4.2',
    ioCardName: 'Slot 4 · DQ 16x24VDC/0.5A',
    ioLeds: [
      { addr: '%Q4.0', tag: 'Q_ConvRun', on: true },
      { addr: '%Q4.1', tag: 'Q_AirSupply', on: true },
      {
        addr: '%Q4.2',
        tag: 'Q_CylY12_Extend',
        on: false,
        highlight: true,
        noteEn: 'LED is OFF → PLC is NOT commanding the valve (logic interlock blocked!)',
        noteMk: 'LED е ИСКЛУЧЕН → PLC НЕ дава команда (блокирано од логика / интерлок!)',
      },
      { addr: '%Q4.3', tag: 'Q_GreenLamp', on: true },
    ],
    xrefTarget: '"Q_CylY12_Extend" (%Q4.2)',
    xrefRows: [
      { block: 'FC_HmiStatus', network: 'NW 2', access: 'Read', address: '%Q4.2' },
      { block: 'FB_CycleStats', network: 'NW 5', access: 'Read', address: '%Q4.2' },
      { block: 'FB_RejectStation', network: 'NW 7', access: 'Write', address: '%Q4.2' },
    ],
    networkBlock: 'FB_RejectStation · Network 7 (Online Monitoring)',
    networkRung: [
      { label: '"bAutoMode"', value: true },
      { label: '"bRejectReq"', value: true },
      { label: '"DB_Safety".bDoorClosed', value: false },
      { label: '"I_CylY12_Home"', value: true },
      { label: '"Q_CylY12_Extend" (%Q4.2)', value: false, isCoil: true },
    ],
    questionEn: 'What is the verified root cause blocking Cylinder Y12?',
    questionMk: 'Која е потврдената вистинска причина што го блокира цилиндарот Y12?',
    options: [
      { en: 'Solenoid coil -Y12 is burned out mechanically', mk: 'Шпулната на вентилот -Y12 е механички изгорена' },
      {
        en: 'Guard door switch -B08 is open ("DB_Safety".bDoorClosed = FALSE) in FB_RejectStation NW 7',
        mk: 'Прекинувачот на вратата -B08 е отворен ("DB_Safety".bDoorClosed = FALSE) во FB_RejectStation NW 7',
      },
      { en: 'The PLC CPU is in STOP mode', mk: 'PLC CPU е во STOP режим' },
    ],
    correctIdx: 1,
    explainEn:
      'Textbook 4-step trace: Schematic (-Y12 → %Q4.2) → Output LED OFF (not a broken valve!) → F11 Write access (FB_RejectStation NW 7) → Online power flow pinpointed "DB_Safety".bDoorClosed = FALSE immediately!',
    explainMk:
      'Школско 4-чекорно следење: Шема (-Y12 → %Q4.2) → Излезен LED OFF (не е вентилот!) → F11 Write пристап (FB_RejectStation NW 7) → Online мониторот веднаш го откри "DB_Safety".bDoorClosed = FALSE!',
  },
  {
    id: 'case-2',
    shortTitleEn: 'Case 2: HMI Alarm #042',
    shortTitleMk: 'Случај 2: HMI Аларм #042',
    ticketEn: 'HMI displays Alarm #042: "Conveyor Jam Timeout" — even though the conveyor belt looks empty!',
    ticketMk: 'HMI прикажува Аларм #042: "Conveyor Jam Timeout" — иако транспортната лента изгледа празна!',
    schematicTitle: 'WinCC HMI Alarm Table + EPLAN Page =L1+ST02 / 08.4',
    schematicDetailEn:
      'HMI Alarm #042 triggers on Tag DB_Alarms.wAlarm[2] Bit 10 (byte-swapped PLC bit: DB_Alarms.DBX4.2). Outfeed photo-eye -B15 is wired to Slot 1 Digital Input %I1.5 ("I_PE_ConvOut").',
    schematicDetailMk:
      'HMI Аларм #042 се активира од тагот DB_Alarms.wAlarm[2] Бит 10 (со byte-swap: DB_Alarms.DBX4.2). Фотоќелијата на излез -B15 е поврзана на влез %I1.5 ("I_PE_ConvOut").',
    schematicAddress: 'HMI Alarm #042 → DB_Alarms.wAlarm[2].%X10 · Sensor -B15 → %I1.5',
    ioCardName: 'Slot 1 · DI 16x24VDC',
    ioLeds: [
      { addr: '%I1.3', tag: 'I_PE_ConvIn', on: false },
      { addr: '%I1.4', tag: 'I_MotorOk', on: true },
      {
        addr: '%I1.5',
        tag: 'I_PE_ConvOut',
        on: true,
        highlight: true,
        noteEn: 'LED is SOLID ON even with an empty belt! (Dirty lens / misaligned reflector)',
        noteMk: 'LED свети ПОСТОЈАНО иако лентата е празна! (Валкана леќа / изместен рефлектор)',
      },
      { addr: '%I1.6', tag: 'I_EStopOk', on: true },
    ],
    xrefTarget: '"DB_Alarms".wAlarm[2].%X10',
    xrefRows: [
      { block: 'HMI_AlarmView', network: 'Trigger #042', access: 'Read', address: 'DB10.DBW4' },
      { block: 'FB_Conveyor', network: 'NW 4', access: 'Write', address: 'DB10.DBX4.2' },
    ],
    networkBlock: 'FB_Conveyor · Network 4 (Online Monitoring)',
    networkRung: [
      { label: '"Q_ConvRun"', value: true },
      { label: '"I_PE_ConvOut" (%I1.5)', value: true },
      { label: 'TON_JamTimer', value: true, isBox: true, boxDetail: 'PT := T#3s | ET := T#3s' },
      { label: '(S) "DB_Alarms".wAlarm[2].%X10', value: true, isCoil: true },
    ],
    questionEn: 'Why did Alarm #042 latch on an empty conveyor?',
    questionMk: 'Зошто се активираше Аларм #042 на празна лента?',
    options: [
      { en: 'WinCC HMI has a corrupt alarm text list', mk: 'WinCC HMI има оштетена листа со аларми' },
      {
        en: 'Photo-eye %I1.5 is stuck TRUE (dirty lens/misaligned), causing TON_JamTimer (3s) to expire',
        mk: 'Фотоќелијата %I1.5 е заглавена на TRUE (валкана леќа/рефлектор), па TON_JamTimer (3s) истекува',
      },
      { en: 'Conveyor motor VFD tripped on overcurrent', mk: 'Моторот на лентата испадна на прекумерна струја' },
    ],
    correctIdx: 1,
    explainEn:
      'Cross-Reference took you from HMI Alarm #042 straight to FB_Conveyor NW 4, where TON_JamTimer timed out after 3s because photo-eye %I1.5 was stuck TRUE. Clean/realign sensor -B15 and acknowledge the alarm!',
    explainMk:
      'Cross-Reference ве однесе од HMI Аларм #042 директно во FB_Conveyor NW 4, каде TON_JamTimer истече по 3s затоа што фотоќелијата %I1.5 е заглавена TRUE. Исчистете/насочете го сензорот -B15!',
  },
  {
    id: 'case-3',
    shortTitleEn: 'Case 3: Phantom Motor M04',
    shortTitleMk: 'Случај 3: Фантомски мотор M04',
    ticketEn: 'Motor M04 (%Q0.4) starts unexpectedly whenever Station 2 switches to Manual Mode — why?!',
    ticketMk: 'Моторот M04 (%Q0.4) стартува неочекувано секогаш кога Станица 2 е во Manual режим — зошто?!',
    schematicTitle: 'EPLAN Page =L1+ST04 / 21.1',
    schematicDetailEn:
      'Contactor -K04 for Motor M04 is wired to Output %Q0.4 ("Q_MotorM04_Run"). Notice %Q0.4 is bit 4 inside Output Byte %QB0 and Output Word %QW0 (16#0010 = bit 4)!',
    schematicDetailMk:
      'Контакторот -K04 за Мотор M04 е поврзан на излез %Q0.4 ("Q_MotorM04_Run"). Внимавајте: %Q0.4 е бит 4 внатре во Output Byte %QB0 и Output Word %QW0 (16#0010 = бит 4)!',
    schematicAddress: '=L1+ST04-K04  →  %Q0.4  (Inside %QW0!)',
    ioCardName: 'Slot 2 · DQ 16x24VDC',
    ioLeds: [
      { addr: '%Q0.2', tag: 'Q_St2_Lamp', on: false },
      { addr: '%Q0.3', tag: 'Q_St2_Valve', on: false },
      {
        addr: '%Q0.4',
        tag: 'Q_MotorM04_Run',
        on: true,
        highlight: true,
        noteEn: 'LED is ON even though FB_MotorM04 Network 3 shows FALSE!',
        noteMk: 'LED е ON иако FB_MotorM04 Network 3 покажува FALSE!',
      },
      { addr: '%Q0.5', tag: 'Q_CoolFan', on: false },
    ],
    xrefTarget: '"Q_MotorM04_Run" (%Q0.4)',
    hasOverlapToggle: true,
    xrefRows: [
      { block: 'FB_MotorM04', network: 'NW 3', access: 'Write', address: '%Q0.4' },
      { block: 'FC_HmiDiag', network: 'NW 1', access: 'Read', address: '%Q0.4' },
      { block: 'FC_LegacyTest', network: 'NW 12', access: 'Write', address: '%QW0 (OVERLAP!)', overlapping: true },
    ],
    networkBlock: 'FC_LegacyTest · Network 12 (Hidden Overlapping Access!)',
    networkRung: [
      { label: '"bSt2_ManualMode"', value: true },
      { label: 'MOVE', value: true, isBox: true, boxDetail: 'IN := 16#0010 → OUT := %QW0' },
      { label: '%Q0.4 forced TRUE!', value: true, isCoil: true },
    ],
    questionEn: 'What hidden programming bug caused Motor M04 to start?',
    questionMk: 'Која скриена грешка во кодот предизвика Мотор M04 да стартува?',
    options: [
      { en: 'Contactor -K04 has welded contacts', mk: 'Контакторот -K04 има залепени контакти' },
      {
        en: 'Overlapping word access: FC_LegacyTest NW 12 writes 16#0010 to %QW0, clobbering bit %Q0.4',
        mk: 'Преклопувачки пристап (Overlapping Access): FC_LegacyTest NW 12 запишува 16#0010 во %QW0 и го пребришува %Q0.4',
      },
      { en: 'FB_MotorM04 was not called in OB1', mk: 'FB_MotorM04 не е повикан во OB1' },
    ],
    correctIdx: 1,
    explainEn:
      'Classic factory "ghost coil" bug! Normal Cross-Reference only showed FB_MotorM04 writing %Q0.4, but enabling "Show Overlapping Access" exposed FC_LegacyTest writing the entire word %QW0 (where 16#0010 sets bit 4 = %Q0.4)!',
    explainMk:
      'Класичен фабрички „фантомски“ баг! Обичниот Cross-Reference го покажа само FB_MotorM04 на %Q0.4, но вклучувањето на "Show Overlapping Access" откри дека FC_LegacyTest го пребришува целиот збор %QW0 (16#0010 го пали бит 4 = %Q0.4)!',
  },
];

export const ProjectDetectiveLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<DetectiveTab>('schematic');
  const [showOverlap, setShowOverlap] = useState<boolean>(false);
  const [solvedCases, setSolvedCases] = useState<Record<string, boolean>>({});
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  const cur = DETECTIVE_CASES[caseIdx];
  const isSolved = !!solvedCases[cur.id];

  const switchCase = (idx: number) => {
    setCaseIdx(idx);
    setActiveTab('schematic');
    setShowOverlap(false);
    setSelectedChoice(null);
  };

  const handleAnswer = (optIdx: number) => {
    setSelectedChoice(optIdx);
    if (optIdx === cur.correctIdx) {
      setSolvedCases((prev) => ({ ...prev, [cur.id]: true }));
    }
  };

  const visibleXrefRows = cur.xrefRows.filter((r) => !r.overlapping || showOverlap);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-violet-600/10 via-indigo-600/10 to-sky-600/10 dark:from-violet-500/15 dark:via-indigo-500/10 dark:to-sky-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <FileSearch className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'Фабрички детектив: F11 Cross-Reference и шема → PLC'
                : 'Factory Project Detective: F11 Cross-Reference & Schematic Tracer'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Истражете 3 реални застои низ шема, I/O LED диоди, F11 и Online монитор'
                : 'Trace 3 real factory tickets across Schematic, I/O LEDs, F11 Cross-Reference, and Live Network'}
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
          {isMk
            ? `Затворени тикети: ${Object.values(solvedCases).filter(Boolean).length} / 3`
            : `Tickets Closed: ${Object.values(solvedCases).filter(Boolean).length} / 3`}
        </span>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Case selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {DETECTIVE_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => switchCase(idx)}
              className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                idx === caseIdx
                  ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/50 text-violet-900 dark:text-violet-100 ring-2 ring-violet-500/20'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span>{isMk ? c.shortTitleMk : c.shortTitleEn}</span>
              {solvedCases[c.id] ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              ) : (
                <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
            </button>
          ))}
        </div>

        {/* Ticket prompt */}
        <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <div>
            <span className="font-bold mr-1.5">{isMk ? 'ПРИЈАВА ОД ОПЕРАТОР:' : 'FACTORY TICKET:'}</span>
            {isMk ? cur.ticketMk : cur.ticketEn}
          </div>
        </div>

        {/* Investigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          {(
            [
              { id: 'schematic', en: '1. Electrical Schematic', mk: '1. Ел. шема / HMI' },
              { id: 'io', en: '2. I/O Card LEDs', mk: '2. I/O картичка LED' },
              { id: 'xref', en: '3. F11 Cross-Reference', mk: '3. F11 Cross-Reference' },
              { id: 'network', en: '4. Live Online Network', mk: '4. Online LAD мрежа' },
            ] as { id: DetectiveTab; en: string; mk: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isMk ? tab.mk : tab.en}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4">
          {activeTab === 'schematic' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-violet-700 dark:text-violet-300">
                  {cur.schematicTitle}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-cyan-300 font-mono text-xs font-bold">
                  {cur.schematicAddress}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {isMk ? cur.schematicDetailMk : cur.schematicDetailEn}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('io')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline cursor-pointer"
              >
                {isMk ? 'Следно: Провери физички I/O LED на орманот' : 'Next: Inspect Physical I/O Card LEDs'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {activeTab === 'io' && (
            <div className="space-y-3">
              <div className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">{cur.ioCardName}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cur.ioLeds.map((led) => (
                  <div
                    key={led.addr}
                    className={`rounded-lg border p-3 flex items-start gap-3 ${
                      led.highlight
                        ? 'border-amber-400 dark:border-amber-600 bg-amber-50/70 dark:bg-amber-950/30'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full mt-0.5 shrink-0 ${
                        led.on
                          ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                          : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {led.addr} · {led.tag} ({led.on ? 'ON' : 'OFF'})
                      </div>
                      {(led.noteEn || led.noteMk) && (
                        <div className="text-xs text-amber-800 dark:text-amber-200 mt-1 font-medium">
                          {isMk ? led.noteMk : led.noteEn}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('xref')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline cursor-pointer"
              >
                {isMk ? 'Следно: Притисни F11 Cross-Reference во TIA Portal' : 'Next: Press F11 Cross-Reference in TIA Portal'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {activeTab === 'xref' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                  F11 Cross-Reference → <span className="text-violet-600 dark:text-violet-400">{cur.xrefTarget}</span>
                </div>
                {cur.hasOverlapToggle && (
                  <button
                    type="button"
                    onClick={() => setShowOverlap((v) => !v)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      showOverlap
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-700'
                    }`}
                  >
                    {showOverlap
                      ? isMk
                        ? '✓ Overlapping Access: ВКЛУЧЕНО'
                        : '✓ Show Overlapping Access: ON'
                      : isMk
                        ? 'Прикажи Overlapping Access (%QW0)'
                        : 'Enable "Show Overlapping Access"'}
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-slate-500 dark:text-slate-400">
                      <th className="py-1.5 pr-2">{isMk ? 'Блок' : 'Block'}</th>
                      <th className="py-1.5 pr-2">Network</th>
                      <th className="py-1.5 pr-2">{isMk ? 'Пристап' : 'Access'}</th>
                      <th className="py-1.5 pr-2">{isMk ? 'Адреса' : 'Address'}</th>
                      <th className="py-1.5">{isMk ? 'Акција' : 'Jump'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700 font-mono">
                    {visibleXrefRows.map((row, idx) => (
                      <tr
                        key={idx}
                        className={row.overlapping ? 'bg-rose-50 dark:bg-rose-950/35' : ''}
                      >
                        <td className="py-2 pr-2 font-bold text-slate-900 dark:text-white">{row.block}</td>
                        <td className="py-2 pr-2 text-slate-600 dark:text-slate-300">{row.network}</td>
                        <td className="py-2 pr-2">
                          <span
                            className={`px-2 py-0.5 rounded font-bold ${
                              row.access === 'Write'
                                ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {row.access}
                          </span>
                        </td>
                        <td className="py-2 pr-2 text-slate-700 dark:text-slate-300">{row.address}</td>
                        <td className="py-2">
                          {row.access === 'Write' && (
                            <button
                              type="button"
                              onClick={() => setActiveTab('network')}
                              className="px-2 py-0.5 rounded bg-violet-600 text-white font-sans font-bold hover:bg-violet-700 cursor-pointer"
                            >
                              {isMk ? 'Отвори →' : 'Go To →'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {cur.hasOverlapToggle && !showOverlap && (
                <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                  {isMk
                    ? 'Совет: FB_MotorM04 NW 3 е FALSE, а моторот сепак врти! Кликнете "Прикажи Overlapping Access" за да видите дали некој запишува во целиот збор %QW0!'
                    : 'Hint: FB_MotorM04 NW 3 is FALSE, yet Motor M04 is running! Toggle "Show Overlapping Access" to check if another block writes to %QB0 or %QW0!'}
                </p>
              )}
            </div>
          )}

          {activeTab === 'network' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {cur.networkBlock}
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                  ONLINE · RUN
                </span>
              </div>

              {/* LAD Power-Flow Visualization */}
              <div className="overflow-x-auto pb-2">
                <div className="min-w-[540px] flex items-center gap-1 py-4 px-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="w-1.5 h-12 bg-emerald-500 rounded-full shrink-0" />
                  {cur.networkRung.map((el, i) => (
                    <React.Fragment key={i}>
                      <div
                        className={`h-0.5 flex-1 min-w-4 ${
                          el.value ? 'bg-emerald-500' : 'border-t-2 border-dashed border-sky-400/70'
                        }`}
                      />
                      <div
                        className={`px-2.5 py-2 rounded-lg border text-center shrink-0 ${
                          el.value
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                            : 'border-sky-500/70 border-dashed bg-sky-950/50 text-sky-300'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-bold">
                          {el.isCoil ? `( ) ${el.label}` : el.isBox ? `[ ${el.label} ]` : `—| |— ${el.label}`}
                        </div>
                        {el.boxDetail && (
                          <div className="font-mono text-[10px] text-amber-300 mt-0.5">{el.boxDetail}</div>
                        )}
                        <div className="font-mono text-[10px] mt-0.5 font-extrabold">
                          {el.value ? 'TRUE (1)' : 'FALSE (0)'}
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Root Cause Decision Quiz */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
            {isMk ? cur.questionMk : cur.questionEn}
          </div>
          <div className="grid grid-cols-1 gap-2">
            {cur.options.map((opt, idx) => {
              const picked = selectedChoice === idx;
              const isCorrect = idx === cur.correctIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAnswer(idx)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    picked
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:border-violet-400'
                  }`}
                >
                  <span>{isMk ? opt.mk : opt.en}</span>
                  {picked &&
                    (isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    ))}
                </button>
              );
            })}
          </div>
          {isSolved && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-300 dark:border-emerald-800 p-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
              <span className="font-bold mr-1.5">{isMk ? 'Тикетот е затворен!' : 'Ticket Closed!'}</span>
              {isMk ? cur.explainMk : cur.explainEn}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 11: OnlineDownloadSimLab (online-download-sim)
 * Safe Online Download & DB Snapshot Trap Simulator
 * ============================================================================ */

export const OnlineDownloadSimLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [backedUp, setBackedUp] = useState(false);
  const [snapshotted, setSnapshotted] = useState(false);
  const [copiedToStart, setCopiedToStart] = useState(false);
  const [compared, setCompared] = useState(false);
  const [outcome, setOutcome] = useState<'idle' | 'disaster' | 'safe-success'>('idle');
  const [warnMsg, setWarnMsg] = useState<string | null>(null);

  const liveActual =
    outcome === 'disaster'
      ? { temp: '0.0 °C', batch: '0', cal: '0.00 mm' }
      : { temp: '185.0 °C', batch: '4,820', cal: '1.42 mm' };

  const startVals = copiedToStart
    ? { temp: '185.0 °C', batch: '4,820', cal: '1.42 mm' }
    : { temp: '0.0 °C', batch: '0', cal: '0.00 mm' };

  const snapVals = snapshotted
    ? { temp: '185.0 °C', batch: '4,820', cal: '1.42 mm' }
    : { temp: '—', batch: '—', cal: '—' };

  const resetSim = () => {
    setBackedUp(false);
    setSnapshotted(false);
    setCopiedToStart(false);
    setCompared(false);
    setOutcome('idle');
    setWarnMsg(null);
  };

  const handleDangerousDownload = () => {
    setWarnMsg(null);
    setOutcome('disaster');
  };

  const handleSafeDownload = () => {
    if (!copiedToStart) {
      setWarnMsg(
        isMk
          ? 'СТОП! Сè уште не сте направиле "Copy Snapshots to Start Values"! Ако преземете сега, DB_Recipe ќе се реиницијализира на 0.0 и ќе ја уништи серијата!'
          : 'HOLD ON! Offline Start Values are still 0.0! Complete Steps 2 & 3 (Snapshot → Copy to Start Values) before downloading, or the DB will wipe live production data!'
      );
      return;
    }
    if (!backedUp || !compared) {
      setWarnMsg(
        isMk
          ? 'Препорачано: Направете и Archive (.zap) и Compare Offline/Online пред финалниот Download за 100% безбедна фабричка процедура.'
          : 'Complete Archive Backup (.zap) and Compare Offline/Online first so you follow the full zero-risk factory SOP!'
      );
      return;
    }
    setWarnMsg(null);
    setOutcome('safe-success');
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-amber-600/10 via-rose-600/10 to-emerald-600/10 dark:from-amber-500/15 dark:via-rose-500/10 dark:to-emerald-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'Симулатор за безбеден Online Download и DB Snapshot стапица'
                : 'Safe Online Download & DB Snapshot Trap Simulator'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Додадовте 1 нов BOOL таг во DB_Recipe на активна фармацевтска линија. Преземете без да ги избришете рецептите!'
                : 'You added 1 new BOOL tag to DB_Recipe on a live pharma line. Download without wiping live values!'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetSim}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {isMk ? 'Ресетирај' : 'Reset'}
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Live Line Banner */}
        <div
          className={`rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm ${
            outcome === 'disaster'
              ? 'bg-rose-50 dark:bg-rose-950/45 border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-100'
              : outcome === 'safe-success'
                ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100'
                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                outcome === 'disaster' ? 'bg-rose-500 animate-ping' : 'bg-emerald-500 animate-pulse'
              }`}
            />
            {outcome === 'disaster'
              ? isMk
                ? 'КАТАСТРОФА: DB_Recipe реиницијализиран! Линијата ја фрли серијата во шкарт!'
                : 'CATASTROPHIC REINIT: DB_Recipe wiped to 0.0! Heater off — Pharma batch scrapped!'
              : outcome === 'safe-success'
                ? isMk
                  ? 'УСПЕШЕН DOWNLOAD: 0 секунди застој, 0 загубени вредности!'
                  : 'SAFE DOWNLOAD COMPLETE: ZERO DOWNTIME & ZERO DATA LOSS!'
                : isMk
                  ? 'CPU 1516-3 PN/DP: RUN · Производна линија активна (Batch #2026-084)'
                  : 'CPU 1516-3 PN/DP: RUN · Live Packaging/Pharma Line Running (Batch #2026-084)'}
          </div>
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700">
            DB12 · DB_Recipe
          </span>
        </div>

        {/* Live DB Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/80 text-left text-slate-600 dark:text-slate-300">
                <th className="py-2.5 px-3">{isMk ? 'Таг во DB_Recipe' : 'DB_Recipe Tag'}</th>
                <th className="py-2.5 px-3">{isMk ? 'Тип' : 'Type'}</th>
                <th className="py-2.5 px-3">{isMk ? 'Offline Start Value' : 'Offline Start Value'}</th>
                <th className="py-2.5 px-3">Snapshot</th>
                <th className="py-2.5 px-3">{isMk ? 'Online (Во PLC)' : 'Live Online Actual'}</th>
              </tr>
            </thead>
            <tbody className="font-mono divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">TempSetpoint</td>
                <td className="py-2.5 px-3 text-slate-500">REAL</td>
                <td className={`py-2.5 px-3 font-bold ${copiedToStart ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {startVals.temp}
                </td>
                <td className="py-2.5 px-3 text-cyan-700 dark:text-cyan-300 font-bold">{snapVals.temp}</td>
                <td className={`py-2.5 px-3 font-extrabold ${outcome === 'disaster' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {liveActual.temp}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">BatchCounter</td>
                <td className="py-2.5 px-3 text-slate-500">DINT</td>
                <td className={`py-2.5 px-3 font-bold ${copiedToStart ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {startVals.batch}
                </td>
                <td className="py-2.5 px-3 text-cyan-700 dark:text-cyan-300 font-bold">{snapVals.batch}</td>
                <td className={`py-2.5 px-3 font-extrabold ${outcome === 'disaster' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {liveActual.batch}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">CalOffset</td>
                <td className="py-2.5 px-3 text-slate-500">REAL</td>
                <td className={`py-2.5 px-3 font-bold ${copiedToStart ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {startVals.cal}
                </td>
                <td className="py-2.5 px-3 text-cyan-700 dark:text-cyan-300 font-bold">{snapVals.cal}</td>
                <td className={`py-2.5 px-3 font-extrabold ${outcome === 'disaster' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {liveActual.cal}
                </td>
              </tr>
              <tr className="bg-indigo-50/50 dark:bg-indigo-950/25">
                <td className="py-2.5 px-3 font-bold text-indigo-700 dark:text-indigo-300">
                  + bEnablePreHeat <span className="font-sans text-[10px] uppercase ml-1 px-1.5 py-0.5 rounded bg-indigo-500/20">NEW</span>
                </td>
                <td className="py-2.5 px-3 text-slate-500">BOOL</td>
                <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">FALSE</td>
                <td className="py-2.5 px-3 text-slate-400">—</td>
                <td className="py-2.5 px-3 text-indigo-600 dark:text-indigo-400">
                  {outcome === 'idle' ? (isMk ? 'Не е преземено' : 'Not in PLC yet') : 'FALSE'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Action Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Safe 5-Step Workflow */}
          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {isMk ? 'Безбедна фабричка процедура (5 чекори)' : 'Safe Engineering Sequence (5 Steps)'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                disabled={outcome !== 'idle'}
                onClick={() => {
                  setBackedUp(true);
                  setWarnMsg(null);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer disabled:opacity-50 ${
                  backedUp
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-slate-800 dark:text-slate-100'
                }`}
              >
                <Archive className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{isMk ? '1. Archive Backup (.zap)' : '1. Archive Backup (.zap)'}</span>
                {backedUp && <CheckCircle2 className="w-4 h-4 ml-auto text-emerald-500 shrink-0" />}
              </button>

              <button
                type="button"
                disabled={outcome !== 'idle'}
                onClick={() => {
                  setSnapshotted(true);
                  setWarnMsg(null);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer disabled:opacity-50 ${
                  snapshotted
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-cyan-400 text-slate-800 dark:text-slate-100'
                }`}
              >
                <Camera className="w-4 h-4 shrink-0 text-cyan-600" />
                <span>{isMk ? '2. Snapshot на Actual Values' : '2. Take Snapshot of Actual Values'}</span>
                {snapshotted && <CheckCircle2 className="w-4 h-4 ml-auto text-emerald-500 shrink-0" />}
              </button>

              <button
                type="button"
                disabled={outcome !== 'idle'}
                onClick={() => {
                  if (!snapshotted) {
                    setWarnMsg(
                      isMk
                        ? 'Прво направете Чекор 2 (Take Snapshot) за да ги снимите живите вредности од PLC!'
                        : 'Run Step 2 (Take Snapshot) first to capture live values from the PLC!'
                    );
                    return;
                  }
                  setCopiedToStart(true);
                  setWarnMsg(null);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer disabled:opacity-50 ${
                  copiedToStart
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-slate-800 dark:text-slate-100'
                }`}
              >
                <ClipboardCheck className="w-4 h-4 shrink-0 text-indigo-600" />
                <span>{isMk ? '3. Copy Snapshots → Start Values' : '3. Copy Snapshots → Start Values'}</span>
                {copiedToStart && <CheckCircle2 className="w-4 h-4 ml-auto text-emerald-500 shrink-0" />}
              </button>

              <button
                type="button"
                disabled={outcome !== 'idle'}
                onClick={() => {
                  setCompared(true);
                  setWarnMsg(null);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer disabled:opacity-50 ${
                  compared
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-violet-400 text-slate-800 dark:text-slate-100'
                }`}
              >
                <GitCompare className="w-4 h-4 shrink-0 text-violet-600" />
                <span>{isMk ? '4. Compare Offline / Online' : '4. Compare Offline / Online'}</span>
                {compared && <CheckCircle2 className="w-4 h-4 ml-auto text-emerald-500 shrink-0" />}
              </button>
            </div>

            <button
              type="button"
              disabled={outcome !== 'idle'}
              onClick={handleSafeDownload}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isMk ? '5. Безбеден Download во PLC' : '5. Execute Safe Download to PLC'}
            </button>
          </div>

          {/* Danger Trap Button */}
          <div className="lg:col-span-4 rounded-xl border border-rose-300 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/25 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4" />
                {isMk ? 'Тестирај ја стапицата!' : 'Test the Novice Trap!'}
              </div>
              <p className="text-xs text-rose-900/80 dark:text-rose-200/80 mt-1.5 leading-relaxed">
                {isMk
                  ? 'Погледнете што се случува ако почетник кликне Download веднаш без Snapshot (или без Download Without Reinitialization / Memory Reserve).'
                  : 'See what happens when someone clicks Download immediately without a Snapshot (or without Memory Reserve / Download Without Reinit).'}
              </p>
            </div>
            <button
              type="button"
              disabled={outcome !== 'idle'}
              onClick={handleDangerousDownload}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-extrabold bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {isMk ? '⚡ Download Веднаш! (Без Snapshot)' : '⚡ Download Immediately! (Skip Snapshot)'}
            </button>
          </div>
        </div>

        {/* Warning / Result Banner */}
        {warnMsg && (
          <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{warnMsg}</span>
          </div>
        )}

        {outcome === 'disaster' && (
          <div className="rounded-xl border border-rose-400 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 p-4 text-xs sm:text-sm text-rose-900 dark:text-rose-100 space-y-1.5">
            <div className="font-extrabold flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-600" />
              {isMk
                ? 'Зошто се случи ова? (TIA Portal DB Reinitialization)'
                : 'Why Did This Happen? (TIA Portal DB Reinitialization)'}
            </div>
            <p>
              {isMk
                ? 'Бидејќи додадовте таг во DB_Recipe, неговата мемориска структура се смени. Без Snapshot → Start Values (или Memory Reserve), TIA Portal го пребриша целиот DB со Offline Start Values (0.0 °C, 0, 0.00 mm). Кликнете Ресетирај и пробајте ја безбедната 5-чекорна процедура!'
                : 'Adding a tag altered DB_Recipe memory layout. Without copying a Snapshot to Start Values (or enabling Memory Reserve), TIA Portal reinitialized the entire DB from its Offline Start Values (0.0 °C, 0, 0.00 mm). Click Reset and run the safe 5-step sequence!'}
            </p>
          </div>
        )}

        {outcome === 'safe-success' && (
          <div className="rounded-xl border border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-xs sm:text-sm text-emerald-900 dark:text-emerald-100">
            <span className="font-extrabold mr-1.5">{isMk ? 'Одлично!' : 'Flawless Execution!'}</span>
            {isMk
              ? 'Иако DB_Recipe се реиницијализираше при Download, Start Values веќе ги содржеа свежите Snapshot вредности (185.0 °C, 4,820, 1.42 mm). Дополнително, за идни промени можете да вклучите "Download without reinitialization" (Memory Reserve) во DB Properties!'
              : 'When DB_Recipe loaded, its Start Values matched the live Snapshot (185.0 °C, 4,820, 1.42 mm), preserving every recipe parameter with zero downtime. Pro tip: enable "Download without reinitialization" (Memory Reserve) in DB Properties for future live additions!'}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 12: DiagnosticsDecoderLab (diagnostics-decoder)
 * Authentic TIA Portal Diagnostics Buffer & S7-1500 CPU LED Decoder
 * ============================================================================ */

interface DiagEvent {
  id: string;
  eventId: string;
  time: string;
  shortEn: string;
  shortMk: string;
  detailEn: string;
  detailMk: string;
  leds: {
    runStop: 'green' | 'amber';
    error: 'off' | 'blink-red';
    maint: 'off' | 'amber';
  };
  obCalled: string;
  options: { en: string; mk: string }[];
  correctIdx: number;
  fixExplainEn: string;
  fixExplainMk: string;
}

const DIAG_EVENTS: DiagEvent[] = [
  {
    id: 'area-length',
    eventId: '16#02:2522',
    time: '14:12:08.412',
    shortEn: 'Temporary CPU error: Area length error in FB_Recipe (OB1)',
    shortMk: 'Temporary CPU error: Area length error во FB_Recipe (OB1)',
    detailEn:
      'Volatile DB area access error. Attempted read/write at index [20] on "DB_Recipes".Step[0..19] inside FB_Recipe. CPU stayed in RUN (S7-1500 default), ERROR LED blinking red.',
    detailMk:
      'Грешка при пристап надвор од опсег во DB. Обид за читање/пишување на индекс [20] во "DB_Recipes".Step[0..19] во FB_Recipe. CPU остана во RUN, ERROR LED трепка црвено.',
    leds: { runStop: 'green', error: 'blink-red', maint: 'off' },
    obCalled: 'OB1 (FB_Recipe NW 9)',
    options: [
      {
        en: 'Clamp the array index to 0..19 (bounds check) before accessing "DB_Recipes".Step[i]',
        mk: 'Додај проверка на граници (0..19) пред пристап до низата "DB_Recipes".Step[i]',
      },
      { en: 'Replace the S7-1500 memory card', mk: 'Замени ја мемориската картичка на S7-1500' },
      { en: 'Increase OB1 maximum cycle time to 500 ms', mk: 'Зголеми го максималниот циклус на OB1 на 500 ms' },
    ],
    correctIdx: 0,
    fixExplainEn:
      'Area length error almost always means an out-of-bounds ARRAY index (e.g., index 20 on ARRAY[0..19]). Click "Open in Editor" from the Diagnostics Buffer and add IF #i >= 0 AND #i <= 19 THEN bounds guards!',
    fixExplainMk:
      'Area length error речиси секогаш значи индекс надвор од границите на ARRAY (пр. 20 на ARRAY[0..19]). Кликнете "Open in Editor" во Diagnostics Buffer и додадете проверка IF #i >= 0 AND #i <= 19!',
  },
  {
    id: 'io-failure',
    eventId: '16#02:39CB',
    time: '14:18:44.019',
    shortEn: 'IO device failure — Station et200sp-st04 (OB86 called)',
    shortMk: 'IO device failure — Станица et200sp-st04 (повикан OB86)',
    detailEn:
      'PROFINET IO device "et200sp-st04" (Hardware ID 264) is no longer reachable. Incoming event triggered Rack/Station Failure OB86.',
    detailMk:
      'PROFINET IO уредот "et200sp-st04" (Hardware ID 264) не е достапен. Настанот го активираше OB86 (Rack/Station Failure).',
    leds: { runStop: 'green', error: 'blink-red', maint: 'off' },
    obCalled: 'OB86 (Rack Failure)',
    options: [
      { en: 'Rewrite FB_Recipe in Ladder instead of SCL', mk: 'Препиши го FB_Recipe во Ladder наместо SCL' },
      {
        en: 'Check 24V power supply breaker & PROFINET Ethernet cable at remote rack et200sp-st04',
        mk: 'Провери 24V напојување/осигурувач и PROFINET кабел на remote орманот et200sp-st04',
      },
      { en: 'Download Hardware Config with factory reset', mk: 'Направи Factory Reset на PLC-то' },
    ],
    correctIdx: 1,
    fixExplainEn:
      'OB86 IO Device Failure means the entire remote station vanished from PROFINET — 90% of the time it is a tripped 24V breaker or unplugged/damaged Ethernet patch cable at that exact cabinet!',
    fixExplainMk:
      'OB86 IO Device Failure значи дека целата далечинска станица исчезнала од PROFINET — во 90% од случаите е паднат 24V осигурувач или исклучен/оштетен Ethernet кабел на тој орман!',
  },
  {
    id: 'cycle-time',
    eventId: '16#02:3501',
    time: '14:25:11.904',
    shortEn: 'Maximum cycle time exceeded (150 ms) — CPU went to STOP',
    shortMk: 'Maximum cycle time exceeded (150 ms) — CPU премина во STOP',
    detailEn:
      'Scan cycle monitoring time (150 ms) exceeded twice or without OB80 handling. CPU transitioned from RUN to STOP to protect the machine.',
    detailMk:
      'Максималното време на циклус (150 ms) е надминато. CPU премина од RUN во STOP за да ја заштити машината.',
    leds: { runStop: 'amber', error: 'blink-red', maint: 'off' },
    obCalled: 'OB80 → CPU STOP',
    options: [
      { en: 'Unplug the HMI panel from PROFINET', mk: 'Исклучи го HMI панелот од PROFINET' },
      { en: 'Force all outputs to TRUE in the Force Table', mk: 'Форсирај ги сите излези на TRUE во Force Table' },
      {
        en: 'Find and fix the infinite WHILE/REPEAT loop in SCL (never block the PLC scan cycle!)',
        mk: 'Пронајди и поправи бесконечна WHILE/REPEAT јамка во SCL (никогаш не го блокирај scan циклусот!)',
      },
    ],
    correctIdx: 2,
    fixExplainEn:
      'A PLC scan must finish in a few milliseconds. An infinite WHILE loop (e.g., waiting for a sensor inside one scan) freezes OB1 until the 150 ms watchdog trips and drops the CPU to STOP (solid amber RUN/STOP LED)!',
    fixExplainMk:
      'PLC циклусот мора да заврши за неколку милисекунди. Бесконечна WHILE јамка (чекање сензор во ист циклус) го замрзнува OB1 додека 150 ms watchdog не го префрли CPU во STOP (портокалов RUN/STOP LED)!',
  },
  {
    id: 'force-active',
    eventId: '16#02:4550',
    time: '14:31:02.115',
    shortEn: 'Force job active on CPU — MAINT LED solid amber',
    shortMk: 'Force job active на CPU — MAINT LED свети портокалово',
    detailEn:
      'One or more peripheral addresses (%Q2.1:P) are permanently forced via Force Table. CPU remains in RUN, MAINT LED is solid amber.',
    detailMk:
      'Една или повеќе периферни адреси (%Q2.1:P) се трајно форсирани преку Force Table. CPU е во RUN, MAINT LED свети постојано портокалово.',
    leds: { runStop: 'green', error: 'off', maint: 'amber' },
    obCalled: 'System Maintenance',
    options: [
      {
        en: 'Open the Force Table online, verify with operators, and click "Stop Forcing"',
        mk: 'Отвори Force Table online, провери со операторите и кликни "Stop Forcing"',
      },
      { en: 'Ignore it because ERROR LED is off', mk: 'Игнорирај го затоа што ERROR LED е изгаснат' },
      { en: 'Replace the CPU battery', mk: 'Замени ја батеријата на CPU' },
    ],
    correctIdx: 0,
    fixExplainEn:
      'Solid amber MAINT LED with green RUN is the classic sign of an active Force left behind from a previous shift! Forces survive power cycles and override your PLC code — always inspect and clear them safely.',
    fixExplainMk:
      'Постојано портокалов MAINT LED со зелен RUN е класичен знак за заборавен Force од претходна смена! Форсирањето опстанува и по рестарт и го прегазува кодот — секогаш проверете и исклучете го безбедно.',
  },
  {
    id: 'hw-mismatch',
    eventId: '16#02:3942',
    time: '14:39:50.770',
    shortEn: 'Hardware component not available due to type mismatch (Slot 3)',
    shortMk: 'Hardware component mismatch — Несовпаѓање на модул (Слот 3)',
    detailEn:
      'Expected module 6ES7 521-1BH00-0AB0 (DI 16x24VDC HF) in Slot 3, but found 6ES7 521-1BH10-0AA0 (DI 16x24VDC BA) inserted physically.',
    detailMk:
      'Во Слот 3 се очекуваше 6ES7 521-1BH00-0AB0 (HF), но физички е вметнат 6ES7 521-1BH10-0AA0 (BA).',
    leds: { runStop: 'green', error: 'blink-red', maint: 'amber' },
    obCalled: 'OB83 (Insert/Remove)',
    options: [
      { en: 'Swap the PROFINET cables between Slot 1 and Slot 2', mk: 'Замени ги PROFINET каблите меѓу Слот 1 и Слот 2' },
      {
        en: 'Install the matching MLFB card (HF) OR update Slot 3 in TIA Device Configuration and download HW Config',
        mk: 'Вметни ист MLFB модул (HF) ИЛИ ажурирај го Слот 3 во TIA Device Configuration и направи HW Download',
      },
      { en: 'Change the OB1 priority to 15', mk: 'Промени го приоритетот на OB1 на 15' },
    ],
    correctIdx: 1,
    fixExplainEn:
      'Siemens hardware order numbers (MLFB) and feature classes (BA vs ST vs HF) must match between the physical rack and TIA Portal Device Configuration. Either insert the exact spare MLFB or update & download Hardware Config.',
    fixExplainMk:
      'Siemens каталошките броеви (MLFB) и класите (BA vs ST vs HF) мора точно да се совпаѓаат меѓу физичкиот модул и TIA Device Configuration. Вметнете ист резервен модул или ажурирајте ја HW конфигурацијата.',
  },
];

export const DiagnosticsDecoderLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const ev = DIAG_EVENTS[selectedIdx];
  const picked = answers[ev.id];
  const isCorrect = picked === ev.correctIdx;
  const decodedCount = DIAG_EVENTS.filter((e) => answers[e.id] === e.correctIdx).length;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-rose-600/10 via-amber-600/10 to-slate-600/10 dark:from-rose-500/15 dark:via-amber-500/10 dark:to-slate-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'TIA Portal Diagnostics Buffer и S7-1500 LED декодер'
                : 'TIA Portal Diagnostics Buffer & S7-1500 LED Decoder'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Кликнете на секој настан, прочитајте ги CPU LED диодите и изберете точна поправка'
                : 'Inspect 5 real Siemens faults, decode CPU LED patterns, and choose the right fix'}
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
          {isMk ? `Декодирани: ${decodedCount} / 5` : `Decoded: ${decodedCount} / 5`}
        </span>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* S7-1500 Front Panel LEDs */}
          <div className="lg:col-span-4 rounded-xl border border-slate-700 bg-slate-900 text-slate-100 p-4 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-2">
                <span>SIEMENS SIMATIC S7-1500</span>
                <span className="text-cyan-400 font-bold">CPU 1515-2 PN</span>
              </div>

              <div className="mt-4 space-y-3">
                {/* RUN/STOP */}
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="font-mono text-xs font-bold text-slate-300">RUN / STOP</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      {ev.leds.runStop === 'green' ? 'RUN (Green)' : 'STOP (Amber)'}
                    </span>
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        ev.leds.runStop === 'green'
                          ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                          : 'bg-amber-400 shadow-[0_0_10px_#fbbf24]'
                      }`}
                    />
                  </div>
                </div>

                {/* ERROR */}
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="font-mono text-xs font-bold text-slate-300">ERROR</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      {ev.leds.error === 'blink-red' ? 'Blink Red' : 'Off'}
                    </span>
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        ev.leds.error === 'blink-red'
                          ? 'bg-rose-500 animate-ping shadow-[0_0_10px_#f43f5e]'
                          : 'bg-slate-700'
                      }`}
                    />
                  </div>
                </div>

                {/* MAINT */}
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="font-mono text-xs font-bold text-slate-300">MAINT</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      {ev.leds.maint === 'amber' ? 'Solid Amber' : 'Off'}
                    </span>
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        ev.leds.maint === 'amber'
                          ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]'
                          : 'bg-slate-700'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-slate-950 border border-slate-800 p-2.5 font-mono text-[11px] text-slate-300 space-y-1">
              <div>
                <span className="text-slate-500">Event ID:</span> <span className="text-amber-300">{ev.eventId}</span>
              </div>
              <div>
                <span className="text-slate-500">Time:</span> {ev.time}
              </div>
              <div>
                <span className="text-slate-500">Context:</span> <span className="text-cyan-300">{ev.obCalled}</span>
              </div>
            </div>
          </div>

          {/* Diagnostics Buffer Table */}
          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
              {isMk ? 'Diagnostics Buffer · Настани (кликни за детали)' : 'Diagnostics Buffer · Events (click to inspect)'}
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {DIAG_EVENTS.map((item, idx) => {
                const active = idx === selectedIdx;
                const solved = answers[item.id] === item.correctIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full px-3.5 py-2.5 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-rose-50/80 dark:bg-rose-950/40'
                        : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        <span className="font-bold text-rose-600 dark:text-rose-400">#{idx + 1}</span>
                        <span>{item.time}</span>
                        <span>{item.eventId}</span>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                        {isMk ? item.shortMk : item.shortEn}
                      </div>
                    </div>
                    {solved ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                        {isMk ? 'Отвори' : 'Inspect'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Event Detail & Fix Quiz */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-3">
          <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            <span className="font-bold text-rose-700 dark:text-rose-400 mr-1.5">
              {isMk ? 'Детали за настанот:' : 'Event Details:'}
            </span>
            {isMk ? ev.detailMk : ev.detailEn}
          </div>

          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-1">
            {isMk ? 'Избери точна инженерска акција:' : 'Select the Correct Engineering Fix:'}
          </div>
          <div className="grid grid-cols-1 gap-2">
            {ev.options.map((opt, idx) => {
              const isPicked = picked === idx;
              const optCorrect = idx === ev.correctIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [ev.id]: idx }))}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    isPicked
                      ? optCorrect
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-rose-400'
                  }`}
                >
                  <span>{isMk ? opt.mk : opt.en}</span>
                  {isPicked &&
                    (optCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    ))}
                </button>
              );
            })}
          </div>

          {picked !== undefined && (
            <div
              className={`rounded-xl border p-3 text-xs sm:text-sm ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
              }`}
            >
              <span className="font-bold mr-1.5">
                {isCorrect ? (isMk ? 'Точно!' : 'Correct!') : isMk ? 'Обидете се повторно:' : 'Try Again:'}
              </span>
              {isCorrect
                ? isMk
                  ? ev.fixExplainMk
                  : ev.fixExplainEn
                : isMk
                  ? 'Проверете го контекстот (OB и LED шемата) во Diagnostics Buffer и изберете ја вистинската причина.'
                  : 'Re-read the Diagnostics Buffer detail and CPU LED pattern carefully to find the direct root cause.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 13: HmiDriveLab (hmi-drive-lab)
 * Tab 1: SINAMICS G120 Telegram 1 (STW1) & Speed Lab
 * Tab 2: WinCC HMI Alarm Word Byte-Swap Translator
 * ============================================================================ */

interface StwBitMeta {
  bit: number;
  name: string;
  descEn: string;
  descMk: string;
}

const STW_KEY_BITS: StwBitMeta[] = [
  { bit: 0, name: 'ON / OFF1', descEn: 'Ramp start (1) / stop (0)', descMk: 'Старт (1) / Стоп со рампа (0)' },
  { bit: 1, name: 'OFF2 (No Coast)', descEn: 'Must be 1 (0 = Coast Stop!)', descMk: 'Мора да е 1 (0 = слободно запирање!)' },
  { bit: 2, name: 'OFF3 (No QuickStop)', descEn: 'Must be 1 (0 = Fast Stop!)', descMk: 'Мора да е 1 (0 = брз стоп!)' },
  { bit: 3, name: 'Enable Operation', descEn: 'Enables inverter pulses', descMk: 'Дозвола за работа на инвертор' },
  { bit: 7, name: 'Fault Ack', descEn: 'Rising edge clears drive fault', descMk: 'Растечки раб брише грешка' },
  { bit: 10, name: 'Control by PLC', descEn: 'MUST be 1 for PROFINET control!', descMk: 'МОРА да е 1 за PROFINET контрола!' },
];

export const HmiDriveLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [activeTab, setActiveTab] = useState<'drive' | 'byteswap'>('drive');

  // Tab 1: SINAMICS G120 STW1 (base bits 4,5,6 = 1 -> 0x0070 so Ready = 0x047E, Run = 0x047F, FaultAck = 0x04FE)
  const [bits, setBits] = useState<Record<number, boolean>>({
    0: false,
    1: true,
    2: true,
    3: true,
    7: false,
    10: true,
  });
  const [speedPct, setSpeedPct] = useState<number>(60);
  const [faultActive, setFaultActive] = useState<boolean>(false);

  // Tab 2: WinCC Byte-Swap Translator
  const [selectedHmiBit, setSelectedHmiBit] = useState<number>(10);

  const stw1Word =
    0x0070 |
    (bits[0] ? 1 << 0 : 0) |
    (bits[1] ? 1 << 1 : 0) |
    (bits[2] ? 1 << 2 : 0) |
    (bits[3] ? 1 << 3 : 0) |
    (bits[7] ? 1 << 7 : 0) |
    (bits[10] ? 1 << 10 : 0);

  const stw1Hex = '16#' + stw1Word.toString(16).toUpperCase().padStart(4, '0');

  const toggleBit = (bitNum: number) => {
    setBits((prev) => {
      const nextVal = !prev[bitNum];
      // Rising edge on Bit 7 while Bit 0 is OFF and Bit 10 is ON clears fault!
      if (bitNum === 7 && nextVal && prev[10] && !prev[0] && faultActive) {
        setFaultActive(false);
      }
      return { ...prev, [bitNum]: nextVal };
    });
  };

  const applyCommand = (cmd: 'ready' | 'run' | 'ack' | 'off') => {
    if (cmd === 'ready') {
      setBits({ 0: false, 1: true, 2: true, 3: true, 7: false, 10: true });
    } else if (cmd === 'run') {
      setBits({ 0: true, 1: true, 2: true, 3: true, 7: false, 10: true });
    } else if (cmd === 'ack') {
      setBits({ 0: false, 1: true, 2: true, 3: true, 7: true, 10: true });
      if (faultActive) setFaultActive(false);
    } else {
      setBits({ 0: false, 1: false, 2: false, 3: false, 7: false, 10: false });
    }
  };

  const isRunning = !faultActive && bits[10] && bits[1] && bits[2] && bits[3] && bits[0];
  const nsollRaw = Math.round((speedPct / 100) * 16384);
  const nsollHex = '16#' + nsollRaw.toString(16).toUpperCase().padStart(4, '0');
  const actualHz = isRunning ? (speedPct / 100) * 50.0 : 0.0;
  const actualRpm = isRunning ? Math.round((speedPct / 100) * 1450) : 0;

  let driveStateEn = 'READY TO SWITCH ON';
  let driveStateMk = 'ПОДГОТВЕН ЗА СТАРТ (READY)';
  let stateTone: 'emerald' | 'amber' | 'rose' | 'slate' = 'slate';

  if (faultActive) {
    driveStateEn = 'FAULT F07801 (OVERCURRENT) — Drop Bit 0, Pulse Bit 7 (16#04FE)';
    driveStateMk = 'ГРЕШКА F07801 (ПРЕКУМЕРНА СТРУЈА) — Исклучи Бит 0, кликни 16#04FE';
    stateTone = 'rose';
  } else if (!bits[10]) {
    driveStateEn = 'PLC CONTROL IGNORED (Bit 10 = 0!)';
    driveStateMk = 'PLC КОНТРОЛАТА Е ИГНОРИРАНА (Бит 10 = 0!)';
    stateTone = 'amber';
  } else if (!bits[1] || !bits[2]) {
    driveStateEn = !bits[1] ? 'COAST STOP ACTIVE (OFF2 = 0)' : 'QUICK STOP ACTIVE (OFF3 = 0)';
    driveStateMk = !bits[1] ? 'СЛОБОДНО ЗАПИРАЊЕ (OFF2 = 0)' : 'БРЗ СТОП (OFF3 = 0)';
    stateTone = 'amber';
  } else if (isRunning) {
    driveStateEn = 'OPERATION ENABLED · MOTOR RUNNING';
    driveStateMk = 'ВО РАБОТА · МОТОРОТ ВРТИ';
    stateTone = 'emerald';
  }

  // Byte-Swap math for WinCC HMI WORD DB_Alarms.wWord0 (at DBW0 = DBB0 + DBB1)
  // Low Byte (DBB1) = HMI Bits 0..7; High Byte (DBB0) = HMI Bits 8..15
  const plcByteOffset = selectedHmiBit < 8 ? 1 : 0;
  const plcBitOffset = selectedHmiBit % 8;
  const bitMaskHex = '16#' + (1 << selectedHmiBit).toString(16).toUpperCase().padStart(4, '0');

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-orange-600/10 via-amber-600/10 to-indigo-600/10 dark:from-orange-500/15 dark:via-amber-500/10 dark:to-indigo-500/15 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'SINAMICS G120 Telegram 1 & WinCC Byte-Swap Лабораторија'
                : 'SINAMICS G120 Telegram 1 & WinCC Alarm Byte-Swap Lab'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isMk
                ? 'Управувајте со STW1 (16#047E / 16#047F) и декодирајте WinCC HMI byte-swap'
                : 'Control STW1 (16#047E / 16#047F), clear fault F07801, and master WinCC byte-swapping'}
            </p>
          </div>
        </div>

        <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('drive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'drive'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {isMk ? '1. SINAMICS STW1' : '1. SINAMICS G120 STW1'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('byteswap')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'byteswap'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {isMk ? '2. WinCC Byte-Swap' : '2. WinCC Byte-Swap'}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {activeTab === 'drive' ? (
          <div className="space-y-5">
            {/* Drive Status Strip */}
            <div
              className={`rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                stateTone === 'emerald'
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                  : stateTone === 'rose'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-100'
                    : stateTone === 'amber'
                      ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-100'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold flex items-center gap-2">
                <Power className="w-4 h-4 shrink-0" />
                {isMk ? driveStateMk : driveStateEn}
              </div>
              <div className="flex items-center gap-3 font-mono text-xs sm:text-sm font-extrabold">
                <span>STW1: {stw1Hex}</span>
                <span>{actualHz.toFixed(1)} Hz</span>
                <span>{actualRpm} RPM</span>
              </div>
            </div>

            {/* Quick Telegram 1 Commands + Inject Fault */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyCommand('ready')}
                className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-orange-500 cursor-pointer"
              >
                16#047E ({isMk ? 'Подготвен' : 'Ready'})
              </button>
              <button
                type="button"
                onClick={() => applyCommand('run')}
                className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
              >
                16#047F ({isMk ? 'Старт / Run' : 'Run'})
              </button>
              <button
                type="button"
                onClick={() => applyCommand('ack')}
                className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-amber-500 hover:bg-amber-600 text-white cursor-pointer"
              >
                16#04FE ({isMk ? 'Ресет грешка' : 'Fault Reset'})
              </button>
              <button
                type="button"
                onClick={() => setFaultActive(true)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white ml-auto cursor-pointer flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                {isMk ? 'Симулирај грешка F07801' : 'Inject Overcurrent Fault F07801'}
              </button>
            </div>

            {/* STW1 Key Bit Switches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {STW_KEY_BITS.map((b) => {
                const active = !!bits[b.bit];
                return (
                  <button
                    key={b.bit}
                    type="button"
                    onClick={() => toggleBit(b.bit)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        Bit {b.bit} · {b.name}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        {isMk ? b.descMk : b.descEn}
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold shrink-0 ${
                        active
                          ? 'bg-orange-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {active ? '1' : '0'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Speed Reference (NSOLL_A) */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {isMk ? 'Референца на брзина · NSOLL_A (0..16384 = 16#4000)' : 'Speed Reference · NSOLL_A (0..16384 = 16#4000)'}
                </span>
                <span className="font-mono font-bold text-orange-600 dark:text-orange-400">
                  {speedPct}% ↔ {nsollRaw} ({nsollHex}) ↔ {((speedPct / 100) * 50).toFixed(1)} Hz
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={speedPct}
                onChange={(e) => setSpeedPct(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isMk
                  ? 'Запомнете: Кај SINAMICS, 100% брзина е 16384 (16#4000), НЕ 27648! (27648 е за аналогни модули!)'
                  : 'Key Siemens fact: SINAMICS 100% speed reference is 16384 (16#4000), NOT 27648 (which is for analog I/O)!'}
              </p>
            </div>
          </div>
        ) : (
          /* Tab 2: WinCC HMI Alarm Word Byte-Swap Translator */
          <div className="space-y-5">
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-3.5 text-xs sm:text-sm text-indigo-950 dark:text-indigo-100">
              <span className="font-bold mr-1.5">
                {isMk ? 'Зошто се случува Byte-Swap?' : 'Why Does Byte-Swap Happen?'}
              </span>
              {isMk
                ? 'Siemens S7 PLC користи Big-Endian меморија за WORD (DBW0 = висок бајт DBB0 + низок бајт DBB1). Затоа во WinCC HMI, алармните битови 0..7 лежат во DBX1.0..DBX1.7, а битовите 8..15 лежат во DBX0.0..DBX0.7!'
                : 'Siemens S7 PLCs store WORDs in Big-Endian order (DBW0 = High Byte DBB0 + Low Byte DBB1). Therefore WinCC HMI Trigger Bits 0..7 map to PLC DBX1.0..DBX1.7, while Bits 8..15 map to DBX0.0..DBX0.7!'}
            </div>

            {/* Visual 2-Byte Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* High Byte: DBB0 (HMI Bits 15..8) */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="text-violet-700 dark:text-violet-300">High Byte · DBB0</span>
                  <span className="text-slate-500">HMI Bits 15 .. 8</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {[15, 14, 13, 12, 11, 10, 9, 8].map((hmiBit) => {
                    const active = selectedHmiBit === hmiBit;
                    return (
                      <button
                        key={hmiBit}
                        type="button"
                        onClick={() => setSelectedHmiBit(hmiBit)}
                        className={`py-2 rounded-lg font-mono text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-violet-400'
                        }`}
                      >
                        <div>B{hmiBit}</div>
                        <div className={`text-[9px] ${active ? 'text-violet-100' : 'text-slate-400'}`}>
                          0.{hmiBit - 8}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Low Byte: DBB1 (HMI Bits 7..0) */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="text-cyan-700 dark:text-cyan-300">Low Byte · DBB1</span>
                  <span className="text-slate-500">HMI Bits 7 .. 0</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {[7, 6, 5, 4, 3, 2, 1, 0].map((hmiBit) => {
                    const active = selectedHmiBit === hmiBit;
                    return (
                      <button
                        key={hmiBit}
                        type="button"
                        onClick={() => setSelectedHmiBit(hmiBit)}
                        className={`py-2 rounded-lg font-mono text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-400'
                        }`}
                      >
                        <div>B{hmiBit}</div>
                        <div className={`text-[9px] ${active ? 'text-cyan-100' : 'text-slate-400'}`}>
                          1.{hmiBit}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Translation Result Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-3.5">
                <div className="text-[11px] font-bold uppercase text-slate-500">WinCC HMI Trigger Bit</div>
                <div className="mt-1 font-mono text-xl font-extrabold text-indigo-700 dark:text-indigo-300">
                  DB_Alarms.wWord0 · Bit {selectedHmiBit}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5">
                <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  {isMk ? 'Точна PLC бајт/бит адреса' : 'Exact Siemens PLC Byte.Bit'}
                </div>
                <div className="mt-1 font-mono text-xl font-extrabold text-emerald-700 dark:text-emerald-300">
                  DBX{plcByteOffset}.{plcBitOffset}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-3.5">
                <div className="text-[11px] font-bold uppercase text-slate-500">
                  {isMk ? 'SCL Slice (Без Byte-Swap!)' : 'SCL Slice (Swap-Proof!)'}
                </div>
                <div className="mt-1 font-mono text-base font-extrabold text-cyan-700 dark:text-cyan-300">
                  "DB_Alarms".wWord0.%X{selectedHmiBit}
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-0.5">Mask: {bitMaskHex}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * LAB 14: SafetyInterlockLab (safety-interlock-lab)
 * Fail-Safe F-PLC (PROFIsafe) E-Stop, Light Curtain & ACK_GL Simulator
 * ============================================================================ */

export const SafetyInterlockLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';

  const [estopPressed, setEstopPressed] = useState<boolean>(false);
  const [discrepancyFault, setDiscrepancyFault] = useState<boolean>(false);
  const [curtainBroken, setCurtainBroken] = useState<boolean>(false);
  const [doorOpen, setDoorOpen] = useState<boolean>(false);

  // F-PLC Latched Internal Safety State
  const [estopQ, setEstopQ] = useState<boolean>(true);
  const [passivated, setPassivated] = useState<boolean>(false);
  const [curtainQ, setCurtainQ] = useState<boolean>(true);
  const [log, setLog] = useState<string[]>([
    'System energized: Safe Torque Off (STO) contactors K1/K2 CLOSED. Machine ready.',
  ]);

  const pushLog = (en: string, mk: string) => {
    setLog((prev) => [isMk ? mk : en, ...prev].slice(0, 5));
  };

  // Dual-channel 1oo2 readings
  const chA = !estopPressed;
  const chB = !estopPressed && !discrepancyFault;

  const handleToggleEstop = () => {
    if (!estopPressed) {
      setEstopPressed(true);
      setEstopQ(false);
      pushLog(
        'E-Stop PRESSED! Ch A & Ch B opened → ESTOP1.Q dropped to FALSE, STO contactors dropped immediately!',
        'E-Stop ПРИТИСНАТ! Ch A и Ch B отворени → ESTOP1.Q = FALSE, STO контакторите веднаш исклучија!'
      );
    } else {
      setEstopPressed(false);
      pushLog(
        'E-Stop RELEASED — Machine stays STOPPED! ESTOP1.ACK_REQ is blinking yellow waiting for physical Blue Reset.',
        'E-Stop ОСЛОБОДЕН — Машината останува ЗАПРЕНА! ESTOP1.ACK_REQ трепка жолто и чека физичко Сино Reset копче.'
      );
    }
  };

  const handleToggleDiscrepancy = () => {
    if (!discrepancyFault) {
      setDiscrepancyFault(true);
      setPassivated(true);
      setEstopQ(false);
      pushLog(
        'DISCREPANCY FAULT (Ch A = 1, Ch B = 0)! F-DI module PASSIVATED (PASS_OUT = TRUE). Machine halted safely!',
        'DISCREPANCY ГРЕШКА (Ch A = 1, Ch B = 0)! F-DI модулот е ПАСИВИРАН (PASS_OUT = TRUE). Машината безбедно запре!'
      );
    } else {
      setDiscrepancyFault(false);
      pushLog(
        'Wiring fault repaired (Ch A = Ch B = 1). Reintegration ACK_GL required to clear PASS_OUT passivation!',
        'Ожичувањето е поправено (Ch A = Ch B = 1). Потребен е ACK_GL за реинтеграција и бришење на PASS_OUT!'
      );
    }
  };

  const handleToggleCurtain = () => {
    if (!curtainBroken) {
      setCurtainBroken(true);
      setCurtainQ(false);
      pushLog(
        'Safety Light Curtain BEAM BROKEN! STO dropped immediately.',
        'Светлосната завеса е ПРЕКИНАТА! STO контакторите веднаш исклучија.'
      );
    } else {
      setCurtainBroken(false);
      pushLog(
        'Light Curtain clear — Automatic restart BLOCKED until operator presses Blue Reset (ACK_GL)!',
        'Светлосната завеса е чиста — Автоматскиот рестарт е БЛОКИРАН додека операторот не притисне Reset (ACK_GL)!'
      );
    }
  };

  const handleToggleDoor = () => {
    if (!doorOpen) {
      setDoorOpen(true);
      setCurtainQ(false);
      pushLog(
        'Guard Door OPENED! Safety interlock opened STO contactors.',
        'Заштитната врата е ОТВОРЕНА! Безбедносниот интерлок ги исклучи STO контакторите.'
      );
    } else {
      setDoorOpen(false);
      pushLog(
        'Guard Door closed & locked — Waiting for deliberate Blue Reset (ACK_GL).',
        'Заштитната врата е затворена — Чека намерно притискање на Сино Reset (ACK_GL).'
      );
    }
  };

  const allInputsHealthy = !estopPressed && !discrepancyFault && !curtainBroken && !doorOpen;
  const stoEnergized = estopQ && curtainQ && !passivated && allInputsHealthy;
  const ackRequired = allInputsHealthy && !stoEnergized;

  const handleBlueReset = () => {
    if (discrepancyFault) {
      pushLog(
        'RESET REJECTED! Single-channel discrepancy still active on F-DI (Ch A ≠ Ch B). Repair wiring first!',
        'RESET ОДБИЕН! Сè уште има discrepancy грешка на F-DI (Ch A ≠ Ch B). Прво поправете го кабелот!'
      );
      return;
    }
    if (!allInputsHealthy) {
      pushLog(
        'RESET REJECTED! Release E-Stop, clear Light Curtain, and close Guard Door before pressing Reset.',
        'RESET ОДБИЕН! Ослободете E-Stop, исчистете ја светлосната завеса и затворете ја вратата пред Reset.'
      );
      return;
    }
    setPassivated(false);
    setEstopQ(true);
    setCurtainQ(true);
    pushLog(
      'Rising-Edge ACK_GL accepted! F-DI reintegrated, ESTOP1.Q = TRUE → STO Contactors K1/K2 ENERGIZED!',
      'Растечки раб на ACK_GL прифатен! F-DI реинтегриран, ESTOP1.Q = TRUE → STO контакторите K1/K2 се ВКЛУЧЕНИ!'
    );
  };

  return (
    <div className="rounded-2xl border-2 border-amber-400/70 dark:border-amber-500/50 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Safety Yellow Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-amber-400/25 via-yellow-400/20 to-amber-500/20 dark:from-amber-500/20 dark:via-yellow-500/15 dark:to-amber-600/20 border-b border-amber-300 dark:border-amber-700/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-sm shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
              {isMk
                ? 'Fail-Safe F-PLC (PROFIsafe) E-Stop и Светлосна завеса'
                : 'Fail-Safe F-PLC (PROFIsafe) E-Stop & Light Curtain Simulator'}
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              {isMk
                ? 'Тестирајте 1oo2 двоканален E-Stop, Discrepancy пасивација и обврзен ACK_GL Reset'
                : 'Test 1oo2 dual-channel E-Stop, discrepancy passivation, and mandatory rising-edge ACK_GL reset'}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border ${
            stoEnergized
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40'
          }`}
        >
          {stoEnergized ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          {stoEnergized
            ? isMk
              ? 'STO ВКЛУЧЕНО · МАШИНА СПРЕМНА'
              : 'STO ENERGIZED · MACHINE ENABLED'
            : isMk
              ? 'SAFE STATE · STO ИСКЛУЧЕНО'
              : 'SAFE STATE · STO DE-ENERGIZED'}
        </span>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Field Safety Devices */}
          <div className="lg:col-span-6 space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isMk ? '1. Теренски безбедносни уреди (PROFIsafe F-DI)' : '1. Field Safety Devices (PROFIsafe F-DI)'}
            </div>

            {/* Dual-Channel E-Stop */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {isMk ? 'Двоканален 1oo2 E-Stop (-S01)' : 'Dual-Channel 1oo2 E-Stop (-S01)'}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                    Ch A: <span className={chA ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>{chA ? '1 (Closed)' : '0 (Open)'}</span>
                    {' · '}
                    Ch B: <span className={chB ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>{chB ? '1 (Closed)' : '0 (Open)'}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleEstop}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-all ${
                    estopPressed
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-700'
                  }`}
                >
                  {estopPressed
                    ? isMk
                      ? 'Ослободи E-Stop'
                      : 'Release E-Stop'
                    : isMk
                      ? 'Притисни E-Stop'
                      : 'Press E-Stop'}
                </button>
              </div>
              <button
                type="button"
                onClick={handleToggleDiscrepancy}
                className={`w-full px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  discrepancyFault
                    ? 'bg-amber-500 text-slate-950 border-amber-500'
                    : 'bg-slate-50 dark:bg-slate-800 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                }`}
              >
                {discrepancyFault
                  ? isMk
                    ? '✓ Поправи Discrepancy (краток спој на Ch B)'
                    : '✓ Repair Single-Channel Discrepancy Fault'
                  : isMk
                    ? '⚡ Симулирај Discrepancy грешка (1 канал отворен!)'
                    : '⚡ Inject Single-Channel Short / Discrepancy Fault!'}
              </button>
            </div>

            {/* Light Curtain & Guard Door */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleToggleCurtain}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  curtainBroken
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {isMk ? 'Светлосна завеса (-B10)' : 'Light Curtain (-B10)'}
                </div>
                <div
                  className={`text-[11px] font-bold mt-1 ${
                    curtainBroken ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {curtainBroken
                    ? isMk
                      ? 'ПРЕКИНАТА (0) · Кликни за чиста'
                      : 'BEAM BROKEN (0) · Click to clear'
                    : isMk
                      ? 'ЧИСТА (1) · Кликни за прекин'
                      : 'BEAM CLEAR (1) · Click to break'}
                </div>
              </button>

              <button
                type="button"
                onClick={handleToggleDoor}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  doorOpen
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {isMk ? 'Заштитна врата (-S02)' : 'Guard Door (-S02)'}
                </div>
                <div
                  className={`text-[11px] font-bold mt-1 ${
                    doorOpen ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {doorOpen
                    ? isMk
                      ? 'ОТВОРЕНА (0) · Кликни за затвори'
                      : 'OPEN (0) · Click to close'
                    : isMk
                      ? 'ЗАТВОРЕНА (1) · Кликни за отвори'
                      : 'CLOSED (1) · Click to open'}
                </div>
              </button>
            </div>

            {/* Physical Blue Reset Button */}
            <button
              type="button"
              onClick={handleBlueReset}
              className={`w-full py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm text-white transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm ${
                ackRequired
                  ? 'bg-blue-600 hover:bg-blue-700 ring-4 ring-blue-500/35 animate-pulse'
                  : 'bg-blue-600/85 hover:bg-blue-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isMk
                ? 'Физичко СИНО Reset копче (ACK_GL / ESTOP1.ACK)'
                : 'Press Physical BLUE Reset Pushbutton (ACK_GL / ESTOP1.ACK)'}
            </button>
          </div>

          {/* Yellow F-Block Status Panel */}
          <div className="lg:col-span-6 space-y-3 rounded-xl border-2 border-amber-300 dark:border-amber-600/60 bg-amber-50/40 dark:bg-amber-950/20 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                2. Main_Safety_RTG1 · Yellow F-Blocks
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold">
                SAFETY PROGRAM
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="rounded-lg bg-white dark:bg-slate-900 border border-amber-300/70 dark:border-amber-700/60 p-3">
                <div className="text-[10px] text-slate-500">ESTOP1.Q</div>
                <div className={`text-base font-extrabold mt-0.5 ${estopQ ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {estopQ ? 'TRUE (1)' : 'FALSE (0)'}
                </div>
              </div>

              <div className="rounded-lg bg-white dark:bg-slate-900 border border-amber-300/70 dark:border-amber-700/60 p-3">
                <div className="text-[10px] text-slate-500">F_DB.PASS_OUT</div>
                <div className={`text-base font-extrabold mt-0.5 ${passivated ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {passivated ? 'PASSIVATED!' : 'FALSE (OK)'}
                </div>
              </div>

              <div className="rounded-lg bg-white dark:bg-slate-900 border border-amber-300/70 dark:border-amber-700/60 p-3">
                <div className="text-[10px] text-slate-500">ESTOP1.ACK_REQ</div>
                <div
                  className={`text-base font-extrabold mt-0.5 ${
                    ackRequired ? 'text-amber-600 dark:text-amber-400 animate-pulse' : 'text-slate-400'
                  }`}
                >
                  {ackRequired ? (isMk ? 'ЧЕКА RESET!' : 'BLINKING (1)') : 'FALSE (0)'}
                </div>
              </div>

              <div className="rounded-lg bg-white dark:bg-slate-900 border border-amber-300/70 dark:border-amber-700/60 p-3">
                <div className="text-[10px] text-slate-500">STO (-K1 / -K2)</div>
                <div className={`text-base font-extrabold mt-0.5 ${stoEnergized ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {stoEnergized ? 'ENERGIZED' : 'SAFE OFF'}
                </div>
              </div>
            </div>

            {/* Live Safety Event Log */}
            <div className="rounded-lg bg-slate-950 text-slate-100 p-3 border border-slate-800 space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                {isMk ? 'Дневник на безбедносни настани' : 'Live F-PLC Safety Event Log'}
              </div>
              <ul className="space-y-1 text-[11px] font-mono text-slate-300">
                {log.map((entry, i) => (
                  <li key={i} className={i === 0 ? 'text-white font-semibold' : 'text-slate-400'}>
                    › {entry}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
