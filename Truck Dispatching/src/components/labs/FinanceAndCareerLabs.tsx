import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Landmark,
  Briefcase,
  Building,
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
  LineChart,
  Line,
  Legend,
} from 'recharts';

export const FactoringComparisonLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [monthlyGross, setMonthlyGross] = useState<number>(24000);
  const [factorRate, setFactorRate] = useState<number>(2.5);
  const [quickPayRate, setQuickPayRate] = useState<number>(3.5);

  const annualGross = monthlyGross * 12;
  const factoringAnnualCost = Math.round(annualGross * (factorRate / 100));
  const quickPayAnnualCost = Math.round(annualGross * (quickPayRate / 100));
  const directAnnualCost = 0;

  const data = [
    { name: tr('Direct Net-30', 'Директно Net-30'), annualCost: directAnnualCost, daysToCash: 32 },
    { name: `Factoring (${factorRate}%)`, annualCost: factoringAnnualCost, daysToCash: 1 },
    { name: `${tr('Broker QuickPay', 'Брокерски QuickPay')} (${quickPayRate}%)`, annualCost: quickPayAnnualCost, daysToCash: 2 },
  ];

  return (
    <div className="rounded-2xl border border-teal-200 dark:border-teal-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          {tr(
            'Interactive Cash-Flow Calculator · Factoring vs. QuickPay vs. Net-30',
            'Интерактивен калкулатор за готовински тек · Factoring наспроти QuickPay и Net-30'
          )}
        </span>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Landmark className="w-5 h-5 text-teal-500" />
          {tr(
            'Annual Payment Fee & Cash-Flow Comparison (Per Truck)',
            'Годишна споредба на трошоци за наплата и готовински тек (по камион)'
          )}
        </h4>
      </div>

      {/* Mobile Sticky Live Fee Summary */}
      <div className="sm:hidden sticky top-[4.25rem] z-20 -mx-1 px-3 py-2.5 rounded-xl border border-teal-500/40 bg-slate-950/92 text-white shadow-md backdrop-blur-md grid grid-cols-2 gap-2 text-center text-xs">
        <div>
          <div className="text-[10px] text-teal-300">Factoring ({factorRate}%)</div>
          <div className="font-extrabold">
            ${factoringAnnualCost.toLocaleString()}
            {tr('/yr', '/год')}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-amber-300">QuickPay ({quickPayRate}%)</div>
          <div className="font-extrabold">
            ${quickPayAnnualCost.toLocaleString()}
            {tr('/yr', '/год')}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs">
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Monthly Truck Gross', 'Месечен бруто-приход по камион')}</span>
            <span className="text-teal-600">
              ${monthlyGross.toLocaleString()}
              {tr('/mo', '/мес')}
            </span>
          </div>
          <input type="range" min={12000} max={40000} step={1000} value={monthlyGross} onChange={(e) => setMonthlyGross(Number(e.target.value))} className="w-full accent-teal-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Factoring Fee %', 'Factoring провизија %')}</span>
            <span className="text-teal-600">{factorRate.toFixed(1)}%</span>
          </div>
          <input type="range" min={1.5} max={4.5} step={0.25} value={factorRate} onChange={(e) => setFactorRate(Number(e.target.value))} className="w-full accent-teal-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Avg Broker QuickPay %', 'Просечен брокерски QuickPay %')}</span>
            <span className="text-teal-600">{quickPayRate.toFixed(1)}%</span>
          </div>
          <input type="range" min={1.5} max={5.0} step={0.5} value={quickPayRate} onChange={(e) => setQuickPayRate(Number(e.target.value))} className="w-full accent-teal-500 cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800">
          <div className="font-bold text-teal-700 dark:text-teal-300">
            {tr('Factoring (24-Hr Cash)', 'Factoring (исплата за 24 ч.)')}
          </div>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            ${factoringAnnualCost.toLocaleString()}
            {tr('/yr', '/год')}
          </div>
          <div className="text-slate-500 mt-1">
            {tr(
              'Includes free broker credit checks & collections!',
              'Вклучува бесплатна кредитна проверка на брокери и наплата на побарувања!'
            )}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
          <div className="font-bold text-amber-700 dark:text-amber-300">
            {tr('Broker QuickPay (2–3 Days)', 'Брокерски QuickPay (2–3 дена)')}
          </div>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            ${quickPayAnnualCost.toLocaleString()}
            {tr('/yr', '/год')}
          </div>
          <div className="text-slate-500 mt-1">
            {tr(
              'No factoring contract, but you chase unpaid brokers yourself.',
              'Без договор за Factoring, но сами ги бркате брокерите за неплатени фактури.'
            )}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
          <div className="font-bold text-emerald-700 dark:text-emerald-300">
            {tr('Direct Net-30 (0% Fee)', 'Директно Net-30 (0% провизија)')}
          </div>
          <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
            {tr('$0 / yr', '$0 / год')}
          </div>
          <div className="text-slate-500 mt-1">
            {tr(
              'Requires $15k–$25k fuel cash reserve per truck to float 30 days.',
              'Потребна е готовинска резерва од $15k–$25k по камион за гориво и трошоци додека чекате 30 дена.'
            )}
          </div>
        </div>
      </div>

      <div className="h-52 w-full bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 border border-slate-200 dark:border-slate-700">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
            <YAxis tickFormatter={(v) => `$${v}`} tick={{ fontSize: 11, fill: '#64748b' }} />
            <Tooltip
              formatter={(val: number) => [
                `$${val.toLocaleString()}${tr('/year', '/год')}`,
                tr('Annual Cost', 'Годишен трошок'),
              ]}
            />
            <Bar dataKey="annualCost" fill="#14B8A6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const SCAM_CASES = [
  {
    id: 'sc1',
    title: 'Case 1: The "Too Good To Be True" Email',
    titleMk: 'Случај 1: Е-пошта „премногу добра за да биде вистинита“',
    details:
      'Load posted at $3,600 (market average is $2,200). Email comes from dispatch@tql-freight-loads.gmail.com. Broker rushes you: "Send packet now, don’t call the main office line, my phone is broken."',
    detailsMk:
      'Турата е објавена за $3,600 (пазарниот просек е $2,200). Е-поштата доаѓа од dispatch@tql-freight-loads.gmail.com. Брокерот те брза: „Прати Carrier Packet веднаш, не се јавувај во главната канцеларија, телефонот ми е расипан.“',
    isScam: true,
    reason: '100% SCAM / SPOOFED BROKER! Real major brokerages (TQL, CHR, Coyote) NEVER use Gmail or hyphenated fake domains. Always verify the domain & phone number directly in FMCSA SAFER or DAT!',
    reasonMk:
      '100% ИЗМАМА / ЛАЖЕН БРОКЕР! Големите и легитимни брокерски куќи (TQL, CHR, Coyote) НИКОГАШ не користат Gmail или лажни домени со цртички. Секогаш проверувај го доменот и телефонскиот број директно во FMCSA SAFER или DAT!',
  },
  {
    id: 'sc2',
    title: 'Case 2: The Clean Repeat Mid-Size Broker',
    titleMk: 'Случај 2: Проверен среден брокер за повторна соработка',
    details:
      'Rate is $2,300 (5% above DAT average). Domain matches SAFER record exactly, 96 DAT Credit Score, 25 Days-to-Pay, factoring company shows "APPROVED", onboarding runs through Highway.',
    detailsMk:
      'Цената е $2,300 (5% над DAT просекот). Доменот целосно се совпаѓа со записот во SAFER, има 96 DAT Credit Score, 25 дена рок на исплата (Days-to-Pay), Factoring компанијата покажува „APPROVED“, а регистрацијата оди преку Highway.',
    isScam: false,
    reason: 'SAFE & LEGITIMATE! All 4 pillars match: SAFER identity, Highway verification, Factoring credit approval, and realistic market pricing.',
    reasonMk:
      'БЕЗБЕДНО И ЛЕГИТИМНО! Сите 4 столбови се поклопуваат: идентитет во SAFER, верификација преку Highway, кредитно одобрување од Factoring и реална пазарна цена.',
  },
  {
    id: 'sc3',
    title: 'Case 3: The "Don’t Tell the Shipper" Load',
    titleMk: 'Случај 3: Турата „Не му кажувај на испраќачот“',
    details:
      'Caller has a brand-new MC# activated 3 weeks ago with 0 trucks and NO broker authority on SAFER, yet offers you a load and asks your driver to sign in as "J&K Carrier Services" at the shipper.',
    detailsMk:
      'Лицето што се јавува има сосема нов MC# активиран пред 3 недели со 0 камиони и БЕЗ брокерска дозвола (Broker Authority) во SAFER, а сепак ти нуди тура и бара твојот возач да се потпише кај испраќачот како „J&K Carrier Services“.',
    isScam: true,
    reason: 'CLASSIC DOUBLE-BROKERING SCAM! A carrier with no Broker Authority cannot legally broker freight to you. They booked the load from a real broker and plan to steal the payment when you deliver!',
    reasonMk:
      'КЛАСИЧНА DOUBLE BROKERING ИЗМАМА! Превозник без Broker Authority законски не смее да ти препродава тури. Тие ја земале турата од вистински брокер и планираат да ја присвојат исплатата откако ти ќе ја завршиш испораката!',
  },
];

export const ScamDetectorLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  return (
    <div className="rounded-2xl border border-teal-200 dark:border-teal-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          {tr(
            'Interactive Security Drill · Protect Your Carrier From Non-Payment',
            'Интерактивна безбедносна вежба · Заштити го превозникот од неплаќање'
          )}
        </span>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-500" />
          {tr(
            'Freight Fraud & Double-Brokering Detector',
            'Детектор на измами со товари и Double Brokering'
          )}
        </h4>
      </div>

      <div className="space-y-3">
        {SCAM_CASES.map((c) => {
          const picked = answers[c.id];
          const answered = picked !== undefined;
          const correct = answered && picked === c.isScam;
          return (
            <div key={c.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {isMk ? c.titleMk : c.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    <GlossaryText text={isMk ? c.detailsMk : c.details} />
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, [c.id]: false }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      picked === false ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {tr('Book Load', 'Прифати тура')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, [c.id]: true }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      picked === true ? 'bg-rose-600 text-white border-rose-600' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {tr('Reject Scam', 'Одбиј измама')}
                  </button>
                </div>
              </div>
              {answered && (
                <div
                  className={`p-2.5 rounded-lg text-xs flex items-start gap-2 ${
                    correct
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {correct ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                  <span>
                    <GlossaryText text={isMk ? c.reasonMk : c.reason} />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CAREER_DATA = [
  { role: 'Junior Co. Dispatch', roleMk: 'Јуниор диспечер', year1: 44000, year2: 54000, year3: 65000 },
  { role: 'Senior Carrier Ops', roleMk: 'Сениор Carrier Ops', year1: 58000, year2: 74000, year3: 90000 },
  { role: 'Broker Carrier Sales', roleMk: 'Брокер Carrier Sales', year1: 52000, year2: 85000, year3: 125000 },
  { role: 'Independent (4 Trucks)', roleMk: 'Самостоен (4 камиони)', year1: 68000, year2: 92000, year3: 112000 },
  { role: 'Small Agency (12 Trucks)', roleMk: 'Мала агенција (12 кам.)', year1: 95000, year2: 165000, year3: 240000 },
];

export const CareerIncomeChartLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const chartData = CAREER_DATA.map((item) => ({
    ...item,
    label: isMk ? item.roleMk : item.role,
  }));

  return (
    <div className="rounded-2xl border border-pink-200 dark:border-pink-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
          {tr(
            'Interactive Career Benchmarks · US Market Compensation',
            'Интерактивни кариерни показатели · Заработувачка на американскиот пазар'
          )}
        </span>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-pink-500" />
          {tr(
            '3-Year Income Progression: Employed vs. Independent Dispatch',
            '3-годишен раст на приходи: Вработен наспроти самостоен диспечер'
          )}
        </h4>
      </div>
      <div className="h-64 w-full bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 border border-slate-200 dark:border-slate-700">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#64748b' }} />
            <YAxis tickFormatter={(v) => `$${v / 1000}k`} tick={{ fontSize: 11, fill: '#64748b' }} />
            <Tooltip formatter={(val: number) => [`$${val.toLocaleString()}${tr('/yr', '/год')}`, '']} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="year1" name={tr('Year 1', 'Година 1')} fill="#F472B6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="year2" name={tr('Year 2', 'Година 2')} fill="#EC4899" radius={[4, 4, 0, 0]} />
            <Bar dataKey="year3" name={tr('Year 3', 'Година 3')} fill="#9D174D" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {tr(
          '*Note: Remote international dispatchers hired by US fleets commonly start at $1,200–$2,200/mo base + 1%–3% gross commission ($2,500–$5,500+/mo once managing 4–6 trucks). US-based W-2 dispatchers average $45k–$85k+ with bonuses.',
          '*Забелешка: Меѓународните remote диспечери ангажирани од американски компании обично почнуваат со $1,200–$2,200/мес фиксна плата + 1%–3% провизија од бруто ($2,500–$5,500+/мес кога водат 4–6 камиони). Вработените W-2 диспечери во САД заработуваат просечно $45k–$85k+ со бонуси.'
        )}
      </p>
    </div>
  );
};

export const AgencyScalingCalculator: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [trucks, setTrucks] = useState<number>(4);
  const [weeklyGrossPerTruck, setWeeklyGrossPerTruck] = useState<number>(6200);
  const [feePct, setFeePct] = useState<number>(7);
  const [monthlyOverhead, setMonthlyOverhead] = useState<number>(380); // DAT + Truckstop + TMS + VoIP

  const weeklyRev = trucks * weeklyGrossPerTruck * (feePct / 100);
  const monthlyGrossRev = Math.round(weeklyRev * 4.33);
  const monthlyNet = monthlyGrossRev - monthlyOverhead;
  const annualNet = monthlyNet * 12;

  const scalingCurve = [1, 2, 3, 5, 7, 10, 15].map((count) => {
    const rev = Math.round(count * weeklyGrossPerTruck * (feePct / 100) * 4.33);
    const staffCost = count > 6 ? Math.floor((count - 1) / 6) * 2800 : 0;
    return {
      trucks: `${count} ${tr('Trucks', count === 1 ? 'камион' : 'камиони')}`,
      monthlyNet: Math.max(0, rev - monthlyOverhead - staffCost),
    };
  });

  return (
    <div className="rounded-2xl border border-amber-300 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          {tr(
            'Interactive Business Blueprint · Solo Dispatcher to Multi-Truck Agency',
            'Интерактивен бизнис план · Од соло диспечер до агенција со повеќе камиони'
          )}
        </span>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Building className="w-5 h-5 text-amber-600" />
          {tr(
            'Independent Dispatch Income & Scaling Simulator',
            'Симулатор за приходи и скалирање на независен диспеч'
          )}
        </h4>
      </div>

      {/* Mobile Sticky Live Agency Net Summary */}
      <div className="sm:hidden sticky top-[4.25rem] z-20 -mx-1 px-3 py-2.5 rounded-xl border border-amber-500/40 bg-slate-950/92 text-white shadow-md backdrop-blur-md grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <div className="text-[10px] text-amber-300">{tr('Weekly', 'Неделно')}</div>
          <div className="font-extrabold">${Math.round(weeklyRev).toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[10px] text-emerald-300">{tr('Monthly Net', 'Месечно нето')}</div>
          <div className="font-extrabold">${monthlyNet.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-300">{tr('Annual Net', 'Годишно нето')}</div>
          <div className="font-extrabold">${(annualNet / 1000).toFixed(0)}k</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs">
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Active Trucks', 'Активни камиони')}</span>
            <span className="text-amber-700 dark:text-amber-400">
              {trucks} {tr('trucks', trucks === 1 ? 'камион' : 'камиони')}
            </span>
          </div>
          <input type="range" min={1} max={12} step={1} value={trucks} onChange={(e) => setTrucks(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Avg Weekly Gross / Truck', 'Просечен неделен бруто / камион')}</span>
            <span className="text-amber-700 dark:text-amber-400">${weeklyGrossPerTruck.toLocaleString()}</span>
          </div>
          <input type="range" min={3500} max={9000} step={250} value={weeklyGrossPerTruck} onChange={(e) => setWeeklyGrossPerTruck(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Your Dispatch Fee %', 'Твој Dispatch Fee %')}</span>
            <span className="text-amber-700 dark:text-amber-400">{feePct}%</span>
          </div>
          <input type="range" min={4} max={10} step={0.5} value={feePct} onChange={(e) => setFeePct(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>{tr('Monthly Software Stack', 'Месечен трошок за софтвер')}</span>
            <span className="text-amber-700 dark:text-amber-400">
              ${monthlyOverhead}
              {tr('/mo', '/мес')}
            </span>
          </div>
          <input type="range" min={150} max={1200} step={25} value={monthlyOverhead} onChange={(e) => setMonthlyOverhead(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
            {tr('Weekly Dispatch Revenue', 'Неделен приход од диспеч')}
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            ${Math.round(weeklyRev).toLocaleString()}
            {tr('/wk', '/нед')}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {tr('Monthly Net Profit', 'Месечна нето-добивка')}
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
            ${monthlyNet.toLocaleString()}
            {tr('/mo', '/мес')}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-700">
          <div className="text-xs font-bold text-amber-400">
            {tr('Projected Annual Net', 'Проектирана годишна нето-добивка')}
          </div>
          <div className="text-2xl font-extrabold mt-0.5">
            ${annualNet.toLocaleString()}
            {tr('/yr', '/год')}
          </div>
        </div>
      </div>

      <div className="h-52 w-full bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 border border-slate-200 dark:border-slate-700">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={scalingCurve} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
            <XAxis dataKey="trucks" tick={{ fontSize: 11, fill: '#64748b' }} />
            <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#64748b' }} />
            <Tooltip
              formatter={(val: number) => [
                `$${val.toLocaleString()}${tr('/mo', '/мес')}`,
                tr('Est. Net Profit', 'Проценета нето-добивка'),
              ]}
            />
            <Line type="monotone" dataKey="monthlyNet" stroke="#D97706" strokeWidth={3} dot={{ r: 4, fill: '#D97706' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {isMk ? (
          <>
            *Златно правило за капацитет: Еден самостоен диспечер може да пружи врвна услуга за{' '}
            <strong>4–6 камиони</strong>. Над 6 камиони, ангажирај асистент-диспечер (~$2,800/мес веќе вкалкулирано погоре) за RPM и задоволството на превозниците да останат на највисоко ниво.
          </>
        ) : (
          <>
            *Pro capacity rule: One solo dispatcher can deliver elite service for{' '}
            <strong>4–6 trucks</strong>. Beyond 6 trucks, hire an assistant dispatcher (~$2,800/mo factored above) so RPM and carrier retention stay sky-high.
          </>
        )}
      </p>
    </div>
  );
};
