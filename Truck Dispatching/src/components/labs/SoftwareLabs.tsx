import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Kanban,
  ArrowRight,
  PhoneCall,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { GlossaryText } from '../GlossaryPopup';
import { useLanguage } from '../../i18n/LanguageContext';

interface MockLoad {
  id: string;
  age: string;
  origin: string;
  dh: number;
  destination: string;
  miles: number;
  equip: 'V' | 'R' | 'F';
  weight: number;
  postedRate: number;
  rateViewAvg: number;
  broker: string;
  creditScore: number;
  daysToPay: number;
  notes: string;
  notesMk: string;
  grade: 'gold' | 'trap' | 'ok';
  feedback: string;
  feedbackMk: string;
}

const MOCK_LOADS: MockLoad[] = [
  {
    id: 'LD-4091',
    age: '3m',
    origin: 'Chicago, IL',
    dh: 22,
    destination: 'Atlanta, GA',
    miles: 716,
    equip: 'V',
    weight: 34000,
    postedRate: 1950,
    rateViewAvg: 2150,
    broker: 'Apex National Logistics',
    creditScore: 97,
    daysToPay: 26,
    notes: 'Palletized packaging · FCFS 08:00–14:00 · Drop into strong ATL market',
    notesMk: 'Палетизирана амбалажа · FCFS 08:00–14:00 · Истовар во силен ATL пазар',
    grade: 'gold',
    feedback: 'EXCELLENT PICK! Low deadhead (22 mi), light weight (34k lbs = great MPG), 97 credit score, delivers into Atlanta (strong reload hub), AND posted $200 below DAT RateView avg—negotiate this up to $2,200+!',
    feedbackMk: 'ОДЛИЧЕН ИЗБОР! Мал Deadhead (22 mi), лесен товар (34k lbs = одлична потрошувачка/MPG), 97 Credit Score, истовар во Atlanta (силен центар за нов товар) И објавен $200 под DAT RateView просекот — испреговарај го до $2,200+!',
  },
  {
    id: 'LD-4092',
    age: '18m',
    origin: 'Chicago, IL',
    dh: 15,
    destination: 'Miami, FL',
    miles: 1380,
    equip: 'V',
    weight: 43500,
    postedRate: 3450,
    rateViewAvg: 3900,
    broker: 'Sunbelt Freight Co.',
    creditScore: 93,
    daysToPay: 31,
    notes: 'Beverages · Heavy 43.5k lbs · Strict appt in Miami',
    notesMk: 'Пијалоци · Тежок товар 43.5k lbs · Строг термин во Miami',
    grade: 'trap',
    feedback: 'DEAD-ZONE TRAP! $3,450 looks tempting ($2.47 True RPM), BUT Miami outbound dry van pays ~$1.25/mi! You will lose all your profit trying to escape Florida. Only go to Miami for $4,100+.',
    feedbackMk: 'СТАПИЦА ВО МРТВА ЗОНА! $3,450 изгледа примамливо ($2.47 True RPM), НО излезот од Miami со Dry Van плаќа околу ~$1.25/mi! Ќе го изгубиш целиот профит додека излезеш од Florida. Вози за Miami само за $4,100+.',
  },
  {
    id: 'LD-4093',
    age: '45m',
    origin: 'Joliet, IL',
    dh: 40,
    destination: 'Columbus, OH',
    miles: 355,
    equip: 'V',
    weight: 28000,
    postedRate: 1180,
    rateViewAvg: 1220,
    broker: 'Midwest Direct Brokers',
    creditScore: 96,
    daysToPay: 22,
    notes: 'Short-haul consumer goods · Fast 45-min live load · Same-day/next-AM delivery',
    notesMk: 'Кратка релација, стока за широка потрошувачка · Брз утовар 45 мин · Истовар ист ден / следно утро',
    grade: 'gold',
    feedback: 'PRO SHORT-HAUL GOLDMINE! True RPM is $2.99/mi ($1,180 / 395 total mi), light weight (28k lbs), fast 1-day turnaround, and Columbus OH reloads immediately. Stacking 3 runs like this beats most long hauls!',
    feedbackMk: 'ПРОФЕСИОНАЛЕН ЗЛАТЕН РУДНИК НА КРАТКА РЕЛАЦИЈА! True RPM е $2.99/mi ($1,180 / 395 вкупно mi), лесен товар (28k lbs), брз обрт од 1 ден, а Columbus, OH веднаш има нови товари. Три вакви тури победуваат повеќето долги релации!',
  },
  {
    id: 'LD-4094',
    age: '9m',
    origin: 'Chicago, IL',
    dh: 10,
    destination: 'Newark, NJ',
    miles: 790,
    equip: 'V',
    weight: 45800,
    postedRate: 2650,
    rateViewAvg: 2950,
    broker: 'FastLane Freight LLC',
    creditScore: 71,
    daysToPay: 64,
    notes: 'Paper rolls · 45,800 lbs · Heavy PA/NJ tolls ($195)',
    notesMk: 'Ролни хартија · 45,800 lbs · Скапи патарини низ PA/NJ ($195)',
    grade: 'trap',
    feedback: 'TRIPLE RED FLAG! (1) 71 Credit Score & 64 days-to-pay — your factoring company will REJECT this broker! (2) 45,800 lbs is likely overweight on a standard Dry Van. (3) ~$195 in NJ/PA tolls eats your margin.',
    feedbackMk: 'ТРОЈНО ЦРВЕНО СВЕТЛО! (1) 71 Credit Score и 64 Days-to-Pay — твојата Factoring компанија ќе го ОДБИЕ овој брокер! (2) 45,800 lbs веројатно е претоварено за стандарден Dry Van. (3) ~$195 патарини низ NJ/PA ја јадат целата маржа.',
  },
  {
    id: 'LD-4095',
    age: '6m',
    origin: 'Chicago, IL',
    dh: 28,
    destination: 'Dallas, TX',
    miles: 925,
    equip: 'R',
    weight: 39000,
    postedRate: 2780,
    rateViewAvg: 2900,
    broker: 'ColdChain Partners',
    creditScore: 98,
    daysToPay: 24,
    notes: 'Fresh dairy · 34°F Continuous · Pre-cool required · MacroPoint',
    notesMk: 'Свежи млечни производи · 34°F Continuous · Задолжително претходно ладење · MacroPoint',
    grade: 'gold',
    feedback: 'SOLID REEFER PICK! 98 Credit Score, safe weight (39k lbs for a heavier reefer trailer), delivers into Dallas (huge hub), and room to counter at $3,000+.',
    feedbackMk: 'ОДЛИЧЕН REEFER ИЗБОР! 98 Credit Score, безбедна тежина (39k lbs за потешка Reefer приколка), истовар во Dallas (огромен транспортен центар) и простор за контра-понуда од $3,000+.',
  },
  {
    id: 'LD-4096',
    age: '2m',
    origin: 'Gary, IN',
    dh: 32,
    destination: 'Charlotte, NC',
    miles: 730,
    equip: 'F',
    weight: 44000,
    postedRate: 2550,
    rateViewAvg: 2700,
    broker: 'IronHaul Brokerage',
    creditScore: 95,
    daysToPay: 28,
    notes: 'Steel beams · Chains & binders · 6ft Lumber Tarps required',
    notesMk: 'Челични греди · Синџири и затегнувачи · Потребни 6ft церади (Lumber Tarps)',
    grade: 'gold',
    feedback: 'GREAT FLATBED LANE! $3.35 True RPM before negotiation, strong 95 credit, delivers into Charlotte NC. Remember to ask for an extra $150 tarp fee when you call!',
    feedbackMk: 'ОДЛИЧНА FLATBED РЕЛАЦИЈА! $3.35 True RPM уште пред преговарање, силен 95 Credit Score, истовар во Charlotte, NC. Не заборавај да побараш плус $150 надомест за церада (tarp fee) кога ќе се јавиш!',
  },
];

export const MockLoadBoardLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [equipFilter, setEquipFilter] = useState<'ALL' | 'V' | 'R' | 'F'>('ALL');
  const [minCredit, setMinCredit] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<string>('LD-4091');
  const [pickedIds, setPickedIds] = useState<string[]>([]);

  const filtered = MOCK_LOADS.filter(
    (l) => (equipFilter === 'ALL' || l.equip === equipFilter) && l.creditScore >= minCredit
  );

  const selected = MOCK_LOADS.find((l) => l.id === selectedId) || MOCK_LOADS[0];
  const trueRpm = selected.postedRate / (selected.miles + selected.dh);

  const handleTestPick = (id: string) => {
    if (!pickedIds.includes(id)) {
      setPickedIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {tr(
              'Hands-On Software Lab · Simulated DAT One / Truckstop UI',
              'Практична софтверска вежба · Симулиран DAT One / Truckstop интерфејс'
            )}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-indigo-500" />
            {tr(
              'Interactive Load Board — Filter, Audit & Pick Profitable Freight',
              'Интерактивен Load Board — Филтрирај, провери и избери профитабилен товар'
            )}
          </h4>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-bold">
          {tr('Truck Empty In: Chicago, IL', 'Камионот е празен во: Chicago, IL')}
        </span>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-slate-900 text-white text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 font-semibold">{tr('Equipment:', 'Опрема:')}</span>
          {(['ALL', 'V', 'R', 'F'] as const).map((eq) => (
            <button
              key={eq}
              type="button"
              onClick={() => setEquipFilter(eq)}
              className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                equipFilter === eq ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {eq === 'ALL'
                ? tr('All', 'Сите')
                : eq === 'V'
                ? 'Dry Van (V)'
                : eq === 'R'
                ? 'Reefer (R)'
                : 'Flatbed (F)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <span className="text-slate-400 font-semibold">{tr('Credit Filter:', 'Кредитен филтер:')}</span>
          <button
            type="button"
            onClick={() => setMinCredit((c) => (c === 90 ? 0 : 90))}
            className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer ${
              minCredit === 90 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {minCredit === 90
              ? tr('Credit ≥ 90 ON', 'Credit ≥ 90 ВКЛ.')
              : tr('Filter Credit ≥ 90', 'Филтрирај Credit ≥ 90')}
          </button>
        </div>
      </div>

      {/* Mobile: Expandable Load Cards (Inspector opens directly inside the tapped load) */}
      <div className="md:hidden space-y-2.5">
        {filtered.map((load) => {
          const rpm = load.postedRate / (load.miles + load.dh);
          const isSelected = load.id === selectedId;
          return (
            <div
              key={load.id}
              className={`rounded-xl border-2 overflow-hidden transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30 shadow-md'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
              }`}
            >
              <button
                type="button"
                aria-expanded={isSelected}
                onClick={() => setSelectedId(isSelected ? '' : load.id)}
                className="w-full p-3.5 text-left space-y-2 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {load.origin} → {load.destination}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {load.miles} mi + {load.dh} mi DH ·{' '}
                      {isMk ? `пред ${load.age.replace('m', ' мин')}` : `${load.age} ago`} · {load.broker}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                      ${load.postedRate.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-slate-500 font-semibold">${rpm.toFixed(2)}/mi</div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-bold text-slate-800 dark:text-slate-100">
                      {load.equip === 'V' ? 'Dry Van' : load.equip === 'R' ? 'Reefer' : 'Flatbed'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        load.weight > 45000
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {(load.weight / 1000).toFixed(1)}k lbs
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold ${
                        load.creditScore >= 90
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
                      }`}
                    >
                      Credit {load.creditScore} · {load.daysToPay}{tr('d', 'д')}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                    }`}
                  />
                </div>
              </button>

              {isSelected && (
                <div className="px-3.5 pb-3.5 pt-2.5 border-t border-indigo-200/80 dark:border-indigo-800/70 space-y-3 animate-fade-in">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="text-[11px] text-slate-500">{tr('True RPM (w/ DH)', 'True RPM (со DH)')}</div>
                      <div className="text-sm font-extrabold text-slate-900 dark:text-white">${rpm.toFixed(2)}/mi</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="text-[11px] text-slate-500">{tr('DAT RateView Avg', 'DAT RateView просек')}</div>
                      <div className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                        ${load.rateViewAvg.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <strong>{tr('Broker Notes:', 'Белешки од брокер:')}</strong>{' '}
                    <GlossaryText text={isMk ? load.notesMk : load.notes} />
                  </p>

                  <button
                    type="button"
                    onClick={() => handleTestPick(load.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    {tr('Evaluate This Load Pick', 'Оцени го овој избор')}
                  </button>

                  {pickedIds.includes(load.id) && (
                    <div
                      className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
                        load.grade === 'gold'
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      {load.grade === 'gold' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      )}
                      <span><GlossaryText text={isMk ? load.feedbackMk : load.feedback} /></span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop: Load Table */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase text-[11px]">
            <tr>
              <th className="py-2.5 px-3">{tr('Age', 'Старост')}</th>
              <th className="py-2.5 px-3">{tr('Origin (DH)', 'Поаѓање (DH)')}</th>
              <th className="py-2.5 px-3">{tr('Destination', 'Дестинација')}</th>
              <th className="py-2.5 px-3">{tr('Eq / Wt', 'Опр. / Теж.')}</th>
              <th className="py-2.5 px-3">{tr('Trip', 'Милји')}</th>
              <th className="py-2.5 px-3">{tr('Posted / True RPM', 'Цена / True RPM')}</th>
              <th className="py-2.5 px-3">{tr('Broker Credit', 'Кредит на брокер')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((load) => {
              const rpm = load.postedRate / (load.miles + load.dh);
              const isSelected = load.id === selected.id;
              return (
                <tr
                  key={load.id}
                  onClick={() => setSelectedId(load.id)}
                  className={`cursor-pointer transition ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/50'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="py-2.5 px-3 font-mono text-slate-500">{load.age}</td>
                  <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                    {load.origin} <span className="text-slate-400 font-normal">({load.dh}m DH)</span>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{load.destination}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-bold mr-1">{load.equip}</span>
                    <span className={load.weight > 45000 ? 'text-rose-600 font-bold' : 'text-slate-600 dark:text-slate-300'}>
                      {(load.weight / 1000).toFixed(1)}k
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{load.miles} mi</td>
                  <td className="py-2.5 px-3">
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                      ${load.postedRate.toLocaleString()}
                    </span>{' '}
                    <span className="text-slate-500">(${rpm.toFixed(2)}/mi)</span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold ${
                        load.creditScore >= 90
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'
                      }`}
                    >
                      {load.creditScore} · {load.daysToPay}{tr('d', 'д')}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Desktop Inspector Drawer */}
      <div className="hidden md:block rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/30 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {tr('INSPECTING', 'ПРЕГЛЕД НА')} {selected.id} · {selected.broker}
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white">
              {selected.origin} → {selected.destination} ({selected.miles} mi + {selected.dh} mi DH)
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleTestPick(selected.id)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            {tr('Evaluate This Load Pick', 'Оцени го овој избор')}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="text-slate-500">{tr('True RPM (w/ DH)', 'True RPM (со DH)')}</div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">${trueRpm.toFixed(2)}/mi</div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="text-slate-500">{tr('DAT RateView 15d Avg', 'DAT RateView 15-дн. просек')}</div>
            <div className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
              ${selected.rateViewAvg.toLocaleString()}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="text-slate-500">Credit / Days-to-Pay</div>
            <div className={`text-sm font-extrabold ${selected.creditScore >= 90 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {selected.creditScore} / {selected.daysToPay} {tr('days', 'дена')}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="text-slate-500">{tr('Cargo Weight', 'Тежина на товар')}</div>
            <div className={`text-sm font-extrabold ${selected.weight > 45000 ? 'text-rose-600' : 'text-slate-900 dark:text-white'}`}>
              {selected.weight.toLocaleString()} lbs
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          <strong>{tr('Broker Notes:', 'Белешки од брокер:')}</strong>{' '}
          <GlossaryText text={isMk ? selected.notesMk : selected.notes} />
        </p>

        {pickedIds.includes(selected.id) && (
          <div
            className={`p-3 rounded-xl text-xs sm:text-sm flex items-start gap-2 border ${
              selected.grade === 'gold'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
            }`}
          >
            {selected.grade === 'gold' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            )}
            <span><GlossaryText text={isMk ? selected.feedbackMk : selected.feedback} /></span>
          </div>
        )}
      </div>
    </div>
  );
};

interface TmsCard {
  id: string;
  driver: string;
  lane: string;
  rate: number;
  stage: number; // 0..4
}

const TMS_STAGES = [
  {
    name: 'Booked / Pre-Plan',
    nameMk: 'Резервирано / Pre-Plan',
    action: 'Verify MacroPoint + Send Dispatch Text',
    actionMk: 'Провери MacroPoint + испрати диспечерска порака до возачот',
  },
  {
    name: 'At Shipper',
    nameMk: 'На утовар (At Shipper)',
    action: 'Confirm On-Time Arrival + Watch 2-Hr Detention',
    actionMk: 'Потврди навремено пристигнување + следи 2-часовен Detention',
  },
  {
    name: 'In Transit',
    nameMk: 'Во транзит (In Transit)',
    action: 'Send Morning Check-Call to Broker + Monitor ELD',
    actionMk: 'Испрати утрински Check Call до брокерот + следи ELD',
  },
  {
    name: 'Delivered (POD)',
    nameMk: 'Истоварено (POD)',
    action: 'Inspect Clear Signed POD + Lumper Receipt',
    actionMk: 'Провери читлив потпишан POD + сметка за Lumper',
  },
  {
    name: 'Invoiced & Paid',
    nameMk: 'Фактурирано и исплатено',
    action: 'Submitted to Factoring (24-hr Cash!)',
    actionMk: 'Поднесено во Factoring (исплата за 24 часа!)',
  },
];

export const MockTmsBoardLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [loads, setLoads] = useState<TmsCard[]>([
    { id: 'TMS-101', driver: 'Marcus T. (Dry Van #14)', lane: 'Chicago IL → Atlanta GA', rate: 2250, stage: 0 },
    { id: 'TMS-102', driver: 'Elena R. (Reefer #08)', lane: 'Dallas TX → Memphis TN', rate: 1750, stage: 1 },
    { id: 'TMS-103', driver: 'Devon K. (Flatbed #22)', lane: 'Gary IN → Charlotte NC', rate: 2700, stage: 2 },
  ]);

  const advanceLoad = (id: string) => {
    setLoads((prev) =>
      prev.map((l) => (l.id === id && l.stage < TMS_STAGES.length - 1 ? { ...l, stage: l.stage + 1 } : l))
    );
  };

  const resetBoard = () => {
    setLoads([
      { id: 'TMS-101', driver: 'Marcus T. (Dry Van #14)', lane: 'Chicago IL → Atlanta GA', rate: 2250, stage: 0 },
      { id: 'TMS-102', driver: 'Elena R. (Reefer #08)', lane: 'Dallas TX → Memphis TN', rate: 1750, stage: 1 },
      { id: 'TMS-103', driver: 'Devon K. (Flatbed #22)', lane: 'Gary IN → Charlotte NC', rate: 2700, stage: 2 },
    ]);
  };

  const invoicedGross = loads.filter((l) => l.stage === 4).reduce((sum, l) => sum + l.rate, 0);
  const totalGross = loads.reduce((sum, l) => sum + l.rate, 0);

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {tr(
              'Hands-On TMS Simulator · AscendTMS / Alvys / Rose Rocket Workflow',
              'Практичен TMS симулатор · AscendTMS / Alvys / Rose Rocket тек на работа'
            )}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Kanban className="w-5 h-5 text-indigo-500" />
            {tr(
              'Interactive Dispatch Board — Advance Every Load to Cash',
              'Интерактивна TMS Kanban табла — Доведи го секој товар до исплата'
            )}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
            {tr('Invoiced Cash:', 'Фактурирана исплата:')} ${invoicedGross.toLocaleString()} / ${totalGross.toLocaleString()}
          </span>
          <button
            type="button"
            onClick={resetBoard}
            className="text-xs px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {tr('Reset', 'Ресетирај')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {loads.map((load) => {
          const st = TMS_STAGES[load.stage];
          const done = load.stage === TMS_STAGES.length - 1;
          return (
            <div
              key={load.id}
              className={`rounded-xl p-4 border-2 flex flex-col justify-between gap-3 transition ${
                done
                  ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{load.id}</span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400">${load.rate.toLocaleString()}</span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{load.lane}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">{load.driver}</div>

                {/* Progress dots */}
                <div className="flex items-center gap-1 mb-2">
                  {TMS_STAGES.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 flex-1 rounded-full ${
                        idx <= load.stage ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {tr('Status:', 'Статус:')} {isMk ? st.nameMk : st.name}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {tr('Action:', 'Следен чекор:')} <GlossaryText text={isMk ? st.actionMk : st.action} />
                </div>
              </div>

              <button
                type="button"
                disabled={done}
                onClick={() => advanceLoad(load.id)}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                  done
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                }`}
              >
                {done ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5" /> {tr('Funded & Settled!', 'Исплатено и затворено!')}
                  </>
                ) : (
                  <>
                    {tr('Complete Step & Advance', 'Заврши чекор и продолжи')} <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
