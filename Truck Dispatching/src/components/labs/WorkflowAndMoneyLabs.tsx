import React, { useState, useRef } from 'react';
import {
  FileWarning,
  CheckCircle2,
  Calculator,
  PhoneCall,
  RotateCcw,
  Award,
  TrendingUp,
} from 'lucide-react';
import { GlossaryText } from '../GlossaryPopup';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

interface TrapItem {
  id: string;
  label: string;
  labelMk: string;
  value: string;
  valueMk: string;
  isTrap: boolean;
  explanation: string;
  explanationMk: string;
}

const RATE_CON_ITEMS: TrapItem[] = [
  {
    id: 'broker',
    label: 'Broker / Load #',
    labelMk: 'Брокер / Број на тура (Load #)',
    value: 'Summit Logistics LLC (MC# 884120) · Rate: $2,150.00 All-In',
    valueMk: 'Summit Logistics LLC (MC# 884120) · Цена: $2,150.00 All-In',
    isTrap: false,
    explanation: 'Clean: Matches your verbal quote ($2,150) and verified MC number.',
    explanationMk: 'Чисто: Се совпаѓа со договорената цена ($2,150) и проверениот MC# број.',
  },
  {
    id: 'weight',
    label: 'Commodity & Weight',
    labelMk: 'Стока и тежина',
    value: 'Bottled Water — 46,200 lbs (53’ Dry Van)',
    valueMk: 'Флаширана вода — 46,200 lbs (53’ Dry Van)',
    isTrap: true,
    explanation: 'TRAP #1 (OVERWEIGHT!): 46,200 lbs + ~34,500 lb truck/trailer = 80,700 lbs! Illegal over 80,000 lbs GVW. Never sign until weight is verified ≤ 44,500 lbs!',
    explanationMk: 'СТАПИЦА #1 (ПРЕТОВАРЕНО!): 46,200 lbs + ~34,500 lbs камион и приколка = 80,700 lbs! Тоа е нелегално над 80,000 lbs GVW. Никогаш не потпишувај додека не се потврди тежина ≤ 44,500 lbs!',
  },
  {
    id: 'schedule',
    label: 'Pickup & Delivery Schedule',
    labelMk: 'Распоред за утовар и истовар',
    value: 'PU: Chicago IL 08:00 AM → DEL: Dallas TX (930 mi) SAME DAY 10:00 PM (Strict Appt)',
    valueMk: 'Утовар (PU): Chicago IL 08:00 AM → Истовар (DEL): Dallas TX (930 mi) ИСТИОТ ДЕН 10:00 PM (Strict Appt)',
    isTrap: true,
    explanation: 'TRAP #2 (IMPOSSIBLE HOS!): 930 miles in 14 hours requires 66+ mph nonstop with zero loading/fuel time — physically & legally impossible for a solo driver (max ~600–650 mi/shift).',
    explanationMk: 'СТАПИЦА #2 (НЕВОЗМОЖЕН HOS!): 930 милји за 14 часа бараат 66+ mph без пауза и без време за утовар и гориво — физички и законски невозможно за соло возач (макс. ~600–650 mi по смена).',
  },
  {
    id: 'unloading',
    label: 'Special Handling Clause',
    labelMk: 'Посебни услови за ракување',
    value: 'Driver must break down pallets and hand-unload inside receiver dock at no extra charge.',
    valueMk: 'Возачот мора рачно да ги расклопи палетите и да истовари на рампа кај примачот без дополнителен надомест.',
    isTrap: true,
    explanation: 'TRAP #3 (UNPAID DRIVER ASSIST!): Never let your driver do free manual labor! Strike this clause or demand $200+ driver-assist pay / lumper reimbursement.',
    explanationMk: 'СТАПИЦА #3 (НЕПЛАТЕН DRIVER ASSIST!): Никогаш не дозволувај возачот да работи физичка работа бесплатно! Избриши ја оваа клаузула или барај $200+ за driver assist / надомест за Lumper.',
  },
  {
    id: 'tracking',
    label: 'GPS Tracking Fine Print',
    labelMk: 'Ситни букви за GPS следење',
    value: 'MacroPoint mandatory 2 hrs prior to pickup. Automatic $250 rate deduction if tracking drops.',
    valueMk: 'MacroPoint е задолжителен 2 часа пред утовар. Автоматско одбивање од $250 од цената ако падне сигналот.',
    isTrap: true,
    explanation: 'TRAP #4 (TRACKING PENALTY!): Either ensure your driver accepts MacroPoint early OR negotiate this fine down / cross out automatic deductions for cell dead zones.',
    explanationMk: 'СТАПИЦА #4 (КАЗНА ЗА СЛЕДЕЊЕ!): Осигурај се дека возачот ќе прифати MacroPoint навреме ИЛИ испреговарај да се намали казната / прецртај автоматски одбивања при губење мобилен сигнал.',
  },
  {
    id: 'detention',
    label: 'Detention & Layover Policy',
    labelMk: 'Политика за Detention и Layover',
    value: 'No detention or layover paid unless pre-approved in writing 24 hours in advance.',
    valueMk: 'Не се плаќа Detention ниту Layover освен ако не е писмено одобрено 24 часа однапред.',
    isTrap: true,
    explanation: 'TRAP #5 (NO DETENTION PROTECTION!): You can’t predict a dock delay 24 hours before it happens! Insist on standard "$50–$75/hr after 2 hrs free with timestamps on BOL".',
    explanationMk: 'СТАПИЦА #5 (БЕЗ ЗАШТИТА ЗА DETENTION!): Не можеш да предвидиш застој на рампа 24 часа однапред! Инсистирај на стандардно: „$50–$75/час по 2 бесплатни часа со впишани времиња на BOL“.',
  },
  {
    id: 'blind',
    label: 'Shipper Instructions',
    labelMk: 'Инструкции за испраќачот (Shipper)',
    value: 'Tell shipper you are driving for "Titan Express MC# 991042" and do NOT show this Rate Con.',
    valueMk: 'Кажи му на испраќачот дека возиш за „Titan Express MC# 991042“ и НЕ го покажувај овој Rate Con.',
    isTrap: true,
    explanation: 'TRAP #6 (DOUBLE-BROKERING SCAM!): Asking a driver to lie about their carrier name/MC at the shipper is the #1 hallmark of illegal double brokering. Walk away immediately!',
    explanationMk: 'СТАПИЦА #6 (ИЗМАМА СО DOUBLE BROKERING!): Кога некој бара од возачот да лаже за името на компанијата или MC# на утовар, тоа е главен знак за нелегален double brokering. Веднаш откажи се!',
  },
  {
    id: 'pod',
    label: 'Billing Instructions',
    labelMk: 'Инструкции за фактурирање',
    value: 'Email signed POD + Invoice to billing@summitlogistics.com for Net-30 / Factoring payment.',
    valueMk: 'Испрати потпишан POD + фактура на billing@summitlogistics.com за исплата на Net-30 / Factoring.',
    isTrap: false,
    explanation: 'Clean: Standard invoicing requirement (just verify domain matches SAFER!).',
    explanationMk: 'Чисто: Стандардно барање за фактурирање (само провери дали домејнот се совпаѓа со SAFER!).',
  },
];

export const RateConAuditGame: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [clicked, setClicked] = useState<string[]>([]);

  const totalTraps = RATE_CON_ITEMS.filter((i) => i.isTrap).length;
  const foundTraps = RATE_CON_ITEMS.filter((i) => i.isTrap && clicked.includes(i.id)).length;

  const toggleItem = (id: string) => {
    setClicked((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="rounded-2xl border border-violet-200 dark:border-violet-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            {tr(
              'Interactive Audit Game · Click Every Hidden Red Flag',
              'Интерактивна проверка · Кликни на секоја скриена стапица'
            )}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileWarning className="w-5 h-5 text-violet-500" />
            {tr(
              `Spot the ${totalTraps} Expensive Traps on This Rate Confirmation`,
              `Пронајди ги ${totalTraps}-те скапи стапици на овој Rate Confirmation`
            )}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300">
            {tr(
              `Traps Found: ${foundTraps} / ${totalTraps}`,
              `Пронајдени стапици: ${foundTraps} / ${totalTraps}`
            )}
          </span>
          {clicked.length > 0 && (
            <button
              type="button"
              onClick={() => setClicked([])}
              className="text-xs px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {tr('Reset', 'Ресетирај')}
            </button>
          )}
        </div>
      </div>

      <div className="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-2.5">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-mono text-slate-500">
          <span>
            {tr(
              'CARRIER RATE CONFIRMATION AGREEMENT — #RC-78421',
              'ДОГОВОР ЗА RATE CONFIRMATION — #RC-78421'
            )}
          </span>
          <span>{tr('CLICK CLAUSES TO AUDIT', 'КЛИКНИ НА КЛАУЗУЛИТЕ ЗА ПРОВЕРКА')}</span>
        </div>

        {RATE_CON_ITEMS.map((item) => {
          const revealed = clicked.includes(item.id);
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                  !revealed
                    ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-violet-400'
                    : item.isTrap
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-700'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {isMk ? item.labelMk : item.label}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                      <GlossaryText text={isMk ? item.valueMk : item.value} />
                    </div>
                  </div>
                  {revealed && (
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                        item.isTrap ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {item.isTrap ? tr('RED FLAG!', 'СТАПИЦА!') : tr('SAFE', 'БЕЗБЕДНО')}
                    </span>
                  )}
                </div>
                {revealed && (
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      item.isTrap ? 'text-rose-800 dark:text-rose-200' : 'text-emerald-800 dark:text-emerald-200'
                    }`}
                  >
                    <GlossaryText text={isMk ? item.explanationMk : item.explanation} />
                  </p>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {foundTraps === totalTraps && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 text-sm flex items-center gap-2 font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          {tr(
            'Master Auditor! You caught all 6 Rate Confirmation traps that cost rookie dispatchers thousands of dollars.',
            'Одлично око! Ги фати сите 6 стапици во Rate Confirmation што ги чинат почетниците диспечери илјадници долари.'
          )}
        </div>
      )}
    </div>
  );
};

export const ProfitRpmCalculator: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [loadedMiles, setLoadedMiles] = useState<number>(680);
  const [deadheadMiles, setDeadheadMiles] = useState<number>(45);
  const [grossRate, setGrossRate] = useState<number>(2250);
  const [fuelPrice, setFuelPrice] = useState<number>(3.85);
  const [mpg, setMpg] = useState<number>(6.8);
  const [tolls, setTolls] = useState<number>(65);
  const [dispatchPct, setDispatchPct] = useState<number>(7);
  const [factoringPct, setFactoringPct] = useState<number>(2.5);
  const [fixedPerMile, setFixedPerMile] = useState<number>(0.68); // Truck payment + insurance + maintenance + driver pay baseline

  const totalMiles = Math.max(1, loadedMiles + deadheadMiles);
  const loadedRpm = grossRate / Math.max(1, loadedMiles);
  const trueRpm = grossRate / totalMiles;

  const fuelCost = (totalMiles / mpg) * fuelPrice;
  const fixedAndMaintCost = totalMiles * fixedPerMile;
  const dispatchFee = grossRate * (dispatchPct / 100);
  const factoringFee = grossRate * (factoringPct / 100);
  const totalExpenses = fuelCost + fixedAndMaintCost + tolls + dispatchFee + factoringFee;
  const netProfit = grossRate - totalExpenses;
  const breakEvenRpm = totalExpenses / totalMiles;
  const marginPct = (netProfit / Math.max(1, grossRate)) * 100;

  const chartData = [
    { name: tr('Fuel', 'Гориво'), amount: Math.round(fuelCost), color: '#EF4444' },
    { name: tr('Fixed/Maint', 'Фиксни/Одрж.'), amount: Math.round(fixedAndMaintCost), color: '#F97316' },
    { name: tr('Dispatch', 'Диспечер'), amount: Math.round(dispatchFee), color: '#6366F1' },
    { name: tr('Factor+Tolls', 'Factor+Патар.'), amount: Math.round(factoringFee + tolls), color: '#8B5CF6' },
    { name: tr('Net Profit', 'Нето профит'), amount: Math.max(0, Math.round(netProfit)), color: netProfit >= 0 ? '#10B981' : '#DC2626' },
  ];

  return (
    <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            {tr(
              'Interactive Money Tool · True-RPM & Break-Even CPM Engine',
              'Интерактивен калкулатор · True RPM и Break-Even CPM'
            )}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-500" />
            {tr(
              'Load Profitability & True-RPM Calculator',
              'Калкулатор за профитабилност на тура и True RPM'
            )}
          </h4>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold ${
            netProfit >= 450
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
              : netProfit > 0
              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
              : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
          }`}
        >
          {netProfit >= 450
            ? tr('HIGH-PROFIT LOAD', 'ВИСОКОПРОФИТАБИЛНА ТУРА')
            : netProfit > 0
            ? tr('THIN MARGIN — NEGOTIATE HIGHER!', 'ТЕНКА МАРЖА — ПРЕГОВАРАЈ ПОВИСОКО!')
            : tr('LOSING MONEY — REJECT!', 'ГУБИШ ПАРИ — ОДБИЈ ЈА ТУРАТА!')}
        </span>
      </div>

      {/* Mobile Sticky Live Profit Summary */}
      <div
        className={`sm:hidden sticky top-[4.25rem] z-20 -mx-1 px-3 py-2.5 rounded-xl border shadow-md backdrop-blur-md grid grid-cols-3 gap-2 text-center text-xs ${
          netProfit >= 450
            ? 'bg-emerald-950/92 border-emerald-500/50 text-emerald-100'
            : netProfit > 0
            ? 'bg-amber-950/92 border-amber-500/50 text-amber-100'
            : 'bg-rose-950/95 border-rose-500/60 text-rose-100'
        }`}
      >
        <div>
          <div className="text-[10px] opacity-80">True RPM</div>
          <div className="font-extrabold">${trueRpm.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] opacity-80">{tr('Break-Even', 'Праг (CPM)')}</div>
          <div className="font-extrabold">${breakEvenRpm.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] opacity-80">{tr('Net Profit', 'Нето профит')}</div>
          <div className="font-extrabold">${Math.round(netProfit).toLocaleString()}</div>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs">
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Gross Rate', 'Бруто цена (Gross Rate)')}</span>
            <span className="text-amber-600">${grossRate.toLocaleString()}</span>
          </div>
          <input type="range" min={600} max={5500} step={50} value={grossRate} onChange={(e) => setGrossRate(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Loaded Miles', 'Натоварени милји')}</span>
            <span className="text-amber-600">{loadedMiles} mi</span>
          </div>
          <input type="range" min={150} max={2000} step={25} value={loadedMiles} onChange={(e) => setLoadedMiles(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Deadhead Miles', 'Deadhead милји')}</span>
            <span className="text-amber-600">{deadheadMiles} mi</span>
          </div>
          <input type="range" min={0} max={300} step={5} value={deadheadMiles} onChange={(e) => setDeadheadMiles(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Diesel Price ($/gal)', 'Цена на дизел ($/gal)')}</span>
            <span className="text-amber-600">${fuelPrice.toFixed(2)}</span>
          </div>
          <input type="range" min={2.8} max={5.5} step={0.05} value={fuelPrice} onChange={(e) => setFuelPrice(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Truck MPG', 'Потрошувачка (MPG)')}</span>
            <span className="text-amber-600">{mpg.toFixed(1)} mpg</span>
          </div>
          <input type="range" min={4.8} max={9.0} step={0.1} value={mpg} onChange={(e) => setMpg(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between gap-2 font-bold mb-1">
            <span>{tr('Fixed + Maint/mi', 'Фиксни + одржување/mi')}</span>
            <span className="text-amber-600 shrink-0">${fixedPerMile.toFixed(2)}/mi</span>
          </div>
          <input type="range" min={0.4} max={1.4} step={0.02} value={fixedPerMile} onChange={(e) => setFixedPerMile(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between gap-2 font-bold mb-1">
            <span>{tr('Tolls / Scales', 'Патарини / Ваги')}</span>
            <span className="text-amber-600 shrink-0">${tolls}</span>
          </div>
          <input type="range" min={0} max={350} step={5} value={tolls} onChange={(e) => setTolls(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between gap-2 font-bold mb-1">
            <span>{tr('Dispatch / Factor', 'Диспечер / Factoring')}</span>
            <span className="text-amber-600 shrink-0">{dispatchPct}% / {factoringPct}%</span>
          </div>
          <div className="flex gap-2">
            <input type="range" min={0} max={10} step={1} value={dispatchPct} onChange={(e) => setDispatchPct(Number(e.target.value))} className="w-1/2 accent-amber-500 cursor-pointer" />
            <input type="range" min={0} max={5} step={0.5} value={factoringPct} onChange={(e) => setFactoringPct(Number(e.target.value))} className="w-1/2 accent-indigo-500 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* KPI Output Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">{tr('Illusion RPM (Loaded)', 'Привиден RPM (натоварени)')}</div>
          <div className="text-lg font-extrabold text-slate-700 dark:text-slate-200">${loadedRpm.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
          <div className="text-[11px] text-amber-700 dark:text-amber-300 font-bold">{tr('True RPM (All Miles)', 'True RPM (сите милји)')}</div>
          <div className="text-lg font-extrabold text-amber-700 dark:text-amber-300">${trueRpm.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">{tr('Break-Even CPM', 'Break-Even CPM (праг)')}</div>
          <div className="text-lg font-extrabold text-rose-600 dark:text-rose-400">${breakEvenRpm.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
          <div className="text-[11px] text-indigo-700 dark:text-indigo-300 font-bold">{tr('Your Dispatch Cut', 'Твоја диспечерска провизија')}</div>
          <div className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300">${Math.round(dispatchFee)}</div>
        </div>
        <div
          className={`p-3 rounded-xl border ${
            netProfit >= 0
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700'
          }`}
        >
          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{tr('Carrier Net Profit', 'Нето профит за превозникот')}</div>
          <div className={`text-lg font-extrabold ${netProfit >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600'}`}>
            ${Math.round(netProfit).toLocaleString()} ({marginPct.toFixed(0)}%)
          </div>
        </div>
      </div>

      {/* Breakdown Chart */}
      <div className="h-52 w-full bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 border border-slate-200 dark:border-slate-700">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
            <YAxis tickFormatter={(v) => `$${v}`} tick={{ fontSize: 11, fill: '#64748b' }} />
            <Tooltip formatter={(val: number) => [`$${val.toLocaleString()}`, tr('Amount', 'Износ')]} />
            <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

interface NegNode {
  brokerLine: string;
  brokerLineMk: string;
  currentOffer: number;
  choices?: {
    text: string;
    textMk: string;
    tag: string;
    tagMk: string;
    nextId: string;
  }[];
  summary?: string;
  summaryMk?: string;
  rating?: 'Elite' | 'Good' | 'Rookie';
}

const NEG_TREE: Record<string, NegNode> = {
  start: {
    brokerLine:
      '“Hey, thanks for calling Apex Freight! Yeah, that Chicago to Atlanta 53’ Dry Van load is still open—716 miles, 42,000 lbs of beverages. I’ve got it posted at $1,650. Can you cover it?”',
    brokerLineMk:
      '„Еј, фала што се јави во Apex Freight! Да, турата од Chicago до Atlanta за 53’ Dry Van е сè уште слободна — 716 милји, 42,000 lbs пијалаци. Објавена е на $1,650. Можеш да ја покриеш?“',
    currentOffer: 1650,
    choices: [
      {
        text: '“Sure, $1,650 works, send over the Rate Con!”',
        textMk: '„Важи, $1,650 е супер, прати ми го Rate Con-от!“',
        tag: 'Accept First Offer',
        tagMk: 'Прифаќање прва понуда',
        nextId: 'fold_early',
      },
      {
        text: '“Thanks! Before we talk rate, what are the exact pickup/delivery windows, and is it live load or drop?”',
        textMk: '„Фала! Пред да зборуваме за цена, кои се точните термини за утовар и истовар, и дали е Live Load или Drop & Hook?“',
        tag: 'Gather Leverage First (Pro)',
        tagMk: 'Собери предност прво (Про)',
        nextId: 'gather_info',
      },
      {
        text: '“$1,650 is way too cheap, I need $2,900 or I’m hanging up.”',
        textMk: '„$1,650 е премногу евтино, ми требаат $2,900 или спуштам слушалка.“',
        tag: 'Hostile Over-Anchor',
        tagMk: 'Агресивно претерување',
        nextId: 'hostile',
      },
    ],
  },
  fold_early: {
    brokerLine:
      '“Awesome! Sending the Rate Con at $1,650 right now!” (Broker celebrates silently—their customer budget was $2,450 and they just kept $800 margin!)',
    brokerLineMk:
      '„Одлично! Ти го праќам Rate Con-от на $1,650 веднаш!“ (Брокерот слави во себе — буџетот од клиентот му бил $2,450 и штотуку си задржа $800 маржа!)',
    currentOffer: 1650,
    rating: 'Rookie',
    summary:
      'Never accept a posted rate! You left $450–$550 on the table on a single load. Always check DAT RateView, gather weight/time leverage, and anchor higher.',
    summaryMk:
      'Никогаш не ја прифаќај објавената цена! Остави $450–$550 на маса на само една тура. Секогаш провери DAT RateView, собери информации за тежината и термините и постави повисока почетна цена.',
  },
  hostile: {
    brokerLine:
      '“Whoa, $2,900 is $800 over the market average on DAT. I’ve got 10 other carriers calling me—good luck out there.” *Click.*',
    brokerLineMk:
      '„Уф, $2,900 е $800 над пазарниот просек на DAT. Имам уште 10 превозници што ми ѕвонат — со среќа.“ *Ту-ту-ту.*',
    currentOffer: 0,
    rating: 'Rookie',
    summary:
      'Being rude or anchoring way outside reality kills the deal. Anchor 15%–25% above realistic market value with calm, data-backed justification.',
    summaryMk:
      'Грубиот тон и нереално високата цена го уништуваат договорот. Постави почетна цена 15%–25% над реалниот пазар со смирени аргументи поткрепени со податоци.',
  },
  gather_info: {
    brokerLine:
      '“Good question—it picks up TODAY at 2:00 PM sharp (live load, must be on MacroPoint) and delivers tomorrow 10:00 AM in Atlanta. Honestly my last truck just fell off so I really need someone reliable.”',
    brokerLineMk:
      '„Добро прашање — утоварот е ДЕНЕС точно во 2:00 PM (Live Load, задолжителен MacroPoint), а истоварот утре во 10:00 AM во Atlanta. Искрено, претходниот камион ми откажа во последен момент, па навистина ми треба некој сигурен.“',
    currentOffer: 1650,
    choices: [
      {
        text: '“Got it. My truck is empty 25 miles away right now, clean SAFER, MacroPoint ready. Because it’s a heavy 42k lb same-day recovery load, I need $2,350 all-in.”',
        textMk: '„Разбрано. Мојот камион е празен на 25 милји од таму во моментов, чист SAFER, спремен за MacroPoint. Бидејќи е тешка тура од 42k lbs за итен утовар денес (recovery load), ми требаат $2,350 all-in.“',
        tag: 'Strong Data Anchor ($2,350)',
        tagMk: 'Силен аргумент и цена ($2,350)',
        nextId: 'anchor_pro',
      },
      {
        text: '“Could you maybe bump it up to $1,800?”',
        textMk: '„Може ли барем да ја качиш на $1,800?“',
        tag: 'Weak Ask ($1,800)',
        tagMk: 'Слабо барање ($1,800)',
        nextId: 'weak_ask',
      },
    ],
  },
  weak_ask: {
    brokerLine:
      '“Alright, I can stretch to $1,800 if you roll immediately. Deal?”',
    brokerLineMk:
      '„Во ред, можам да се истегнам до $1,800 ако тргнете веднаш. Договорено?“',
    currentOffer: 1800,
    rating: 'Good',
    summary:
      'You made +$150 over posting, which is better than nothing—but the broker admitted they had a fall-off recovery load! You had enough leverage to easily clear $2,100–$2,200.',
    summaryMk:
      'Доби +$150 над објавената цена, што е подобро од ништо — но брокерот сам призна дека му откажал камион! Имаше доволно силна позиција лесно да извлечеш $2,100–$2,200.',
  },
  anchor_pro: {
    brokerLine:
      '“Oof, $2,350 is over my customer rate! Look, I like that your driver is right there and ready to roll—let me ask my manager... best I can get approved right now is $2,000.”',
    brokerLineMk:
      '„Уф, $2,350 ми е над цената од клиентот! Види, ми се допаѓа што возачот ти е блиску и спремен — да го прашам менаџерот... најмногу што можам да добијам одобрено сега е $2,000.“',
    currentOffer: 2000,
    choices: [
      {
        text: '“I appreciate you going to bat for me! Meet me right in the middle at $2,200, include $60/hr detention after 2 hrs, and my driver accepts MacroPoint in 5 minutes.”',
        textMk: '„Ценам што се потруди за нас! Ајде да се најдеме на средина на $2,200, вклучи $60/час Detention по 2 бесплатни часа и возачот прифаќа MacroPoint за 5 минути.“',
        tag: 'Split Difference + Lock Accessorials',
        tagMk: 'Подели ја разликата + заштити Accessorials',
        nextId: 'elite_close',
      },
      {
        text: '“Okay, $2,000 works, send it.”',
        textMk: '„Океј, $2,000 е во ред, праќај.“',
        tag: 'Accept $2,000 Counter',
        tagMk: 'Прифати $2,000 контрапонуда',
        nextId: 'good_close',
      },
    ],
  },
  good_close: {
    brokerLine:
      '“Deal at $2,000! Sending the Rate Con over right now—thanks for saving me!”',
    brokerLineMk:
      '„Договорено за $2,000! Го праќам Rate Con-от веднаш — фала што ме спаси!“',
    currentOffer: 2000,
    rating: 'Good',
    summary:
      'Solid +$350 gain over the posted rate! Next time, try one final polite split-the-difference counter AND lock in detention terms before saying yes.',
    summaryMk:
      'Солидна добивка од +$350 над објавената цена! Следниот пат пробај уште една љубезна контрапонуда „на средина“ И задолжително договори ги условите за Detention пред да кажеш да.',
  },
  elite_close: {
    brokerLine:
      '“You drive a hard bargain, haha—okay, $2,175 all-in plus $60/hr detention after 2 hours free, and you’ve got yourself a deal. Sending the Rate Con now, and hey—I have 3 more of these lanes next week if your driver nails this!”',
    brokerLineMk:
      '„Тежок преговарач си, хаха — во ред, $2,175 all-in плус $60/час Detention по 2 бесплатни часа и имаме договор. Го праќам Rate Con-от сега, а и патем — имам уште 3 вакви тури следната недела ако возачот ја одработи оваа топ!“',
    currentOffer: 2175,
    rating: 'Elite',
    summary:
      'MASTER NEGOTIATOR! You turned a $1,650 posted load into $2,175 (+$525 extra profit = +32%!), protected detention pay, AND opened the door to repeat dedicated freight!',
    summaryMk:
      'МАЈСТОР ЗА ПРЕГОВАРАЊЕ! Претвори тура објавена за $1,650 во $2,175 (+$525 екстра профит = +32%!), го заштити Detention надоместот И отвори врата за редовни повторувачки тури!',
  },
};

export const NegotiationSimulator: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [nodeId, setNodeId] = useState<string>('start');
  const [history, setHistory] = useState<{ speaker: 'Broker' | 'You'; nodeId: string; choiceIdx?: number }[]>([]);
  const dialogueRef = useRef<HTMLDivElement>(null);

  const node = NEG_TREE[nodeId];
  const gain = node.currentOffer > 0 ? node.currentOffer - 1650 : 0;

  const choose = (choiceIdx: number, nextId: string) => {
    setHistory((prev) => [
      ...prev,
      { speaker: 'Broker', nodeId },
      { speaker: 'You', nodeId, choiceIdx },
    ]);
    setNodeId(nextId);
    setTimeout(() => {
      dialogueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const restart = () => {
    setNodeId('start');
    setHistory([]);
  };

  const ratingLabel =
    node.rating === 'Elite'
      ? tr('Elite', 'Елитно')
      : node.rating === 'Good'
      ? tr('Good', 'Добро')
      : tr('Rookie', 'Почетнички');

  return (
    <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            {tr(
              'Interactive Roleplay Game · Live Broker Call',
              'Интерактивна симулација · Повик во живо со брокер'
            )}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-amber-500" />
            {tr(
              'Negotiation Simulator: Turn $1,650 into $2,175+',
              'Симулатор за преговарање: Претвори $1,650 во $2,175+'
            )}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            {tr('Offer:', 'Понуда:')}{' '}
            {node.currentOffer > 0
              ? `$${node.currentOffer.toLocaleString()}`
              : tr('Lost Deal', 'Изгубена тура')}
            {gain > 0 ? ` (+$${gain})` : ''}
          </span>
          <button
            type="button"
            onClick={restart}
            className="text-xs px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {tr('Restart', 'Одново')}
          </button>
        </div>
      </div>

      {/* Transcript History */}
      {history.length > 0 && (
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {history.map((msg, idx) => {
            const histNode = NEG_TREE[msg.nodeId];
            const msgText =
              msg.speaker === 'Broker'
                ? isMk
                  ? histNode.brokerLineMk
                  : histNode.brokerLine
                : msg.choiceIdx !== undefined && histNode.choices?.[msg.choiceIdx]
                ? isMk
                  ? histNode.choices[msg.choiceIdx].textMk
                  : histNode.choices[msg.choiceIdx].text
                : '';

            return (
              <div
                key={idx}
                className={`p-2.5 rounded-xl text-xs ${
                  msg.speaker === 'Broker'
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mr-8'
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 ml-8 border border-amber-200 dark:border-amber-800'
                }`}
              >
                <span className="font-extrabold mr-1.5">
                  {msg.speaker === 'Broker' ? tr('Broker:', 'Брокер:') : tr('You:', 'Ти:')}
                </span>
                {msgText}
              </div>
            );
          })}
        </div>
      )}

      {/* Active Broker Dialogue */}
      <div ref={dialogueRef} className="p-4 rounded-xl bg-slate-900 text-white border border-slate-700 scroll-mt-24">
        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
          {tr('Broker (Apex Freight — Live Call)', 'Брокер (Apex Freight — Повик во живо)')}
        </div>
        <p className="text-sm leading-relaxed">
          <GlossaryText text={isMk ? node.brokerLineMk : node.brokerLine} />
        </p>
      </div>

      {/* Choices or Final Verdict */}
      {node.choices ? (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {tr('Choose your response:', 'Избери го твојот одговор:')}
          </div>
          {node.choices.map((ch, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => choose(idx, ch.nextId)}
              className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-950/30 transition cursor-pointer"
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-0.5">
                {tr(`Option ${idx + 1}`, `Опција ${idx + 1}`)} · {isMk ? ch.tagMk : ch.tag}
              </div>
              <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                {isMk ? ch.textMk : ch.text}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div
          className={`p-4 rounded-xl border space-y-2 ${
            node.rating === 'Elite'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
              : node.rating === 'Good'
              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2 font-extrabold text-sm">
            <Award className="w-5 h-5" />
            {tr('Negotiation Result:', 'Резултат од преговорите:')} {ratingLabel} (
            {node.currentOffer > 0
              ? tr(
                  `$${node.currentOffer.toLocaleString()} booked`,
                  `$${node.currentOffer.toLocaleString()} договорено`
                )
              : tr('No Deal', 'Без договор')}
            )
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">
            <GlossaryText text={(isMk ? node.summaryMk : node.summary) || ''} />
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-1 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            {tr('Try Another Strategy', 'Пробај друга стратегија')}
          </button>
        </div>
      )}
    </div>
  );
};
