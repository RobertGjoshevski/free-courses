import React, { useState } from 'react';
import {
  Building2,
  Briefcase,
  Headphones,
  Truck,
  PackageCheck,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Scale,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { GlossaryText } from '../GlossaryPopup';
import { useLanguage } from '../../i18n/LanguageContext';

interface EcosystemNode {
  id: string;
  role: string;
  subtitle: string;
  color: string;
  icon: React.ReactNode;
  moneyFlow: string;
  documents: string[];
  responsibility: string;
  proNote: string;
}

function getEcosystemNodes(isMk: boolean): EcosystemNode[] {
  const tr = (en: string, mk: string) => (isMk ? mk : en);
  return [
    {
      id: 'shipper',
      role: tr('1. Shipper (Manufacturer / Distributor)', '1. Shipper (Производител / Дистрибутер)'),
      subtitle: tr('Owns the freight & pays the freight bill', 'Сопственик на стоката — го плаќа превозот'),
      color: '#0284C7',
      icon: <Building2 className="w-5 h-5" />,
      moneyFlow: tr(
        'Pays $2,500–$3,000 total to the Broker (or directly to a contracted Carrier).',
        'Плаќа вкупно $2,500–$3,000 на Broker (или директно на договорен Carrier).'
      ),
      documents: isMk
        ? ['Издава Bill of Lading (BOL)', 'Одредува термин за утовар и број на пломба']
        : ['Issues Bill of Lading (BOL)', 'Sets pickup appointment & seal number'],
      responsibility: tr(
        'Produces goods, schedules dock loading, ensures freight matches declared weight & pallet count.',
        'Произведува стока, закажува утовар на рампа и гарантира дека тежината и бројот на палети се точни.'
      ),
      proNote: tr(
        'Large shippers rarely deal with 1–5 truck owner-operators directly—they hire Freight Brokers to manage capacity.',
        'Големите Shipper компании ретко работат директно со мали превозници со 1–5 камиони — тие ангажираат Freight Broker за да им обезбеди капацитет.'
      ),
    },
    {
      id: 'broker',
      role: '2. Freight Broker / 3PL',
      subtitle: tr('Licensed middleman ($75k surety bond)', 'Лиценциран посредник ($75k гаранција / bond)'),
      color: '#6366F1',
      icon: <Briefcase className="w-5 h-5" />,
      moneyFlow: tr(
        'Keeps ~12%–20% margin ($350–$550) and pays Carrier $2,100–$2,500.',
        'Задржува ~12%–20% маржа ($350–$550) и му плаќа на Carrier $2,100–$2,500.'
      ),
      documents: isMk
        ? ['Објавува товари на DAT/Truckstop', 'Испраќа Carrier Packet и Rate Con', 'Исплаќа на Carrier / Factoring']
        : ['Posts load on DAT/Truckstop', 'Sends Carrier Packet & Rate Confirmation', 'Pays Carrier / Factoring'],
      responsibility: tr(
        'Vets carrier authority & insurance, negotiates rate, monitors delivery tracking, handles customer updates.',
        'Проверува лиценца и осигурување на Carrier, преговара цена, следи испорака и го информира клиентот.'
      ),
      proNote: tr(
        'NEVER forget: Brokers are paid by Shippers and pay Carriers. They have hidden margin—always negotiate!',
        'НИКОГАШ не заборавајте: Broker-от наплаќа од Shipper, а му плаќа на Carrier. Секогаш има скриена маржа — секогаш преговарајте!'
      ),
    },
    {
      id: 'dispatcher',
      role: tr('3. Truck Dispatcher (YOU)', '3. Truck Dispatcher (ВИЕ)'),
      subtitle: tr('Carrier’s operations, sales & profit engine', 'Оперативен, продажен и профитен мотор на Carrier-от'),
      color: '#0EA5E9',
      icon: <Headphones className="w-5 h-5" />,
      moneyFlow: tr(
        'Paid by the Carrier: Salary + bonus (company) OR 5%–10% of gross (independent).',
        'Ве плаќа Carrier-от: плата + бонус (во компанија) ИЛИ 5%–10% од бруто прометот (независен).'
      ),
      documents: isMk
        ? ['Потпишува Rate Con преку POA / лиценца на Carrier', 'Испраќа инструкции за турата до возачот', 'Доставува POD и фактури']
        : ['Signs Rate Con via POA/Carrier authority', 'Sends load instructions to driver', 'Submits POD & Invoices'],
      responsibility: tr(
        'Finds high-RPM loads, checks broker credit, negotiates rates, guards HOS compliance, solves road problems.',
        'Наоѓа товари со висок RPM, проверува кредибилитет на Broker, преговара цени, пази на HOS и решава проблеми на пат.'
      ),
      proNote: tr(
        'LEGAL RULE: Independent dispatchers represent the CARRIER only—never collect money directly from brokers.',
        'ПРАВНО ПРАВИЛО: Независниот Dispatcher го застапува исклучиво CARRIER-от — никогаш не наплаќајте пари директно од Broker.'
      ),
    },
    {
      id: 'carrier',
      role: '4. Motor Carrier / Owner-Operator',
      subtitle: tr('Owns USDOT/MC authority, truck & insurance', 'Поседува USDOT/MC лиценца, камион и осигурување'),
      color: '#10B981',
      icon: <Truck className="w-5 h-5" />,
      moneyFlow: tr(
        'Receives 100% of Rate Con gross ($2,100–$2,500) via Factoring or Direct Pay.',
        'Добива 100% од бруто сумата на Rate Con ($2,100–$2,500) преку Factoring или директна уплата.'
      ),
      documents: isMk
        ? ['Има MC/USDOT, $1M Liability и $100k Cargo осигурување', 'Возачот води ELD и зема потпишан POD']
        : ['Holds MC/DOT, $1M Liability, $100k Cargo', 'Driver logs ELD & collects signed POD'],
      responsibility: tr(
        'Safely hauls freight legally within HOS & weight limits, maintains truck, communicates delays early.',
        'Безбедно и легално превезува товар во рамки на HOS и дозволените тежини, го одржува камионот и навреме пријавува доцнења.'
      ),
      proNote: tr(
        'Your #1 job is keeping the driver’s wheels turning profitably with zero stress and clear communication.',
        'Вашата задача број 1 е камионот да вози профитабилно, без стрес за возачот и со јасна комуникација.'
      ),
    },
    {
      id: 'receiver',
      role: tr('5. Receiver (Consignee / DC)', '5. Receiver (Примач / Дистрибутивен центар)'),
      subtitle: tr('Unloads freight & signs clean POD', 'Го истовара товарот и потпишува чист POD'),
      color: '#8B5CF6',
      icon: <PackageCheck className="w-5 h-5" />,
      moneyFlow: tr(
        'May charge a Lumper Fee ($150–$350) at grocery warehouses (broker reimburses!).',
        'Во магацини за храна може да наплати Lumper такса ($150–$350), но Broker-от ја рефундира!'
      ),
      documents: isMk
        ? ['Го проверува товарот за штета/кусок (OS&D)', 'Потпишува и запишува време на Proof of Delivery (POD)']
        : ['Inspects freight for OS&D', 'Signs & timestamps Proof of Delivery (POD)'],
      responsibility: tr(
        'Unloads pallets within free time (2 hrs standard) and confirms intact delivery on the BOL.',
        'Ги истовара палетите во бесплатниот рок (стандардно 2 часа) и потврдува уредна испорака на BOL.'
      ),
      proNote: tr(
        'Always instruct drivers to write arrival & departure times on the BOL and get the receiver to initial them for detention claims!',
        'Секогаш кажете му на возачот да ги запише времето на пристигнување и заминување на BOL и Receiver-от да ги парафира — тоа е клучно за наплата на Detention!'
      ),
    },
  ];
}

function getLegalScenarios(isMk: boolean) {
  const tr = (en: string, mk: string) => (isMk ? mk : en);
  return [
    {
      text: tr(
        'Signing a Rate Con under your carrier’s MC# with a written Dispatch Agreement & Limited POA, and invoicing the carrier 7% weekly.',
        'Потпишувате Rate Con под MC# на вашиот Carrier со писмен Dispatch договор и Limited POA, и му фактурирате на Carrier-от 7% неделно.'
      ),
      isLegal: true,
      reason: tr(
        '100% Legal Dispatching: You represent one specific carrier under their authority and invoice the carrier directly.',
        '100% легално диспечирање: Застапувате конкретен Carrier под неговата лиценца и наплаќате директно од него.'
      ),
    },
    {
      text: tr(
        'Posting a broker’s load onto DAT under your own company name and paying another carrier $300 less than the broker paid you.',
        'Објавувате товар од Broker на DAT под името на вашата фирма и му плаќате на друг Carrier $300 помалку од сумата што ви ја платил Broker-от.'
      ),
      isLegal: false,
      reason: tr(
        'ILLEGAL Double-Brokering / Unlicensed Brokering! Moving freight between shippers/brokers and multiple competing carriers for a spread requires an FMCSA Broker MC & $75,000 bond.',
        'НЕЛЕГАЛНО Double-Brokering / брокерство без лиценца! Посредување за разлика во цена меѓу Shipper/Broker и други превозници бара FMCSA Broker MC# и гаранција (bond) од $75,000.'
      ),
    },
    {
      text: tr(
        'Having a broker pay your dispatch LLC directly so you can take your 8% cut before sending the rest to the truck driver.',
        'Барате Broker-от да уплати директно на вашата диспечерска фирма (LLC) за да си ги задржите вашите 8% пред да го префрлите остатокот на возачот.'
      ),
      isLegal: false,
      reason: tr(
        'ILLEGAL under FMCSA rules: A bona fide dispatch agent must NEVER touch or split broker freight funds. The broker pays the Carrier (or Carrier’s Factoring), and the Carrier pays you.',
        'НЕЛЕГАЛНО според FMCSA правилата: Диспечерот НИКОГАШ не смее да ги прима или дели парите од Broker-от. Broker-от му плаќа на Carrier (или на неговиот Factoring), а потоа Carrier-от ве плаќа вас.'
      ),
    },
  ];
}

export const EcosystemFlowLab: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [selectedId, setSelectedId] = useState<string>('dispatcher');
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<number, boolean | null>>({});

  const ecosystemNodes = getEcosystemNodes(isMk);
  const legalScenarios = getLegalScenarios(isMk);
  const selected = ecosystemNodes.find((n) => n.id === selectedId) || ecosystemNodes[2];

  return (
    <div className="rounded-2xl border border-sky-200 dark:border-sky-800/60 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            {tr('Interactive Lab · Tap Any Role to Inspect', 'Интерактивна вежба · Допрете улога за детали')}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
            {tr('US Freight Ecosystem & Money-Flow Explorer', 'Екосистем на САД транспортот и тек на парите')}
          </h4>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 font-semibold">
          {tr('Example Load: $2,750 Shipper Budget', 'Пример товар: $2,750 буџет на Shipper')}
        </span>
      </div>

      {/* Mobile: Inline Accordion Cards (details expand directly under the tapped role) */}
      <div className="sm:hidden space-y-2.5">
        {ecosystemNodes.map((node) => {
          const active = node.id === selectedId;
          return (
            <div
              key={node.id}
              className={`rounded-xl border-2 overflow-hidden transition-all ${
                active ? 'shadow-md' : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40'
              }`}
              style={
                active
                  ? {
                      borderColor: node.color,
                      backgroundColor: `${node.color}0D`,
                    }
                  : undefined
              }
            >
              <button
                type="button"
                aria-expanded={active}
                onClick={() => setSelectedId(active ? '' : node.id)}
                className="w-full text-left p-3.5 flex items-center gap-3 cursor-pointer"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: node.color }}
                >
                  {node.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {node.role}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {node.subtitle}
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    active ? 'rotate-180 text-slate-700 dark:text-white' : ''
                  }`}
                />
              </button>

              {active && (
                <div className="px-3.5 pb-3.5 pt-1 space-y-2.5 border-t border-slate-200/70 dark:border-slate-700/70 animate-fade-in">
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                      {tr('Money Flow', 'Тек на парите')}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed"><GlossaryText text={node.moneyFlow} /></p>
                  </div>
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
                      {tr('Key Paperwork', 'Клучна документација')}
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                      {node.documents.map((doc) => (
                        <li key={doc}>• <GlossaryText text={doc} /></li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                      {tr('Pro Insider Note', 'Про совет од пракса')}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed"><GlossaryText text={node.proNote} /></p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop/Tablet: Horizontal 5-step chain + detail panel */}
      <div className="hidden sm:grid sm:grid-cols-5 gap-2 items-stretch">
        {ecosystemNodes.map((node, idx) => {
          const active = node.id === selected.id;
          return (
            <div key={node.id} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`w-full h-full text-left p-3 rounded-xl border-2 transition-all cursor-pointer ${
                  active
                    ? 'shadow-md scale-[1.02]'
                    : 'border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 bg-slate-50/70 dark:bg-slate-800/40'
                }`}
                style={
                  active
                    ? {
                        borderColor: node.color,
                        backgroundColor: `${node.color}14`,
                      }
                    : undefined
                }
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white mb-2"
                  style={{ backgroundColor: node.color }}
                >
                  {node.icon}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                  {node.role.replace(/^\d+\.\s/, '')}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {node.subtitle}
                </div>
              </button>
              {idx < ecosystemNodes.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop/Tablet Selected Detail Panel */}
      <div
        className="hidden sm:block rounded-xl p-4 md:p-5 border transition-all"
        style={{
          borderColor: `${selected.color}55`,
          backgroundColor: `${selected.color}0D`,
        }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: selected.color }}
          >
            {selected.icon}
          </div>
          <div>
            <h5 className="font-bold text-slate-900 dark:text-white">{selected.role}</h5>
            <p className="text-xs text-slate-600 dark:text-slate-300">{selected.subtitle}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/80 dark:bg-slate-800/80 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              {tr('Money Flow', 'Тек на парите')}
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed"><GlossaryText text={selected.moneyFlow} /></p>
          </div>
          <div className="bg-white/80 dark:bg-slate-800/80 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
              {tr('Key Paperwork', 'Клучна документација')}
            </div>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
              {selected.documents.map((doc) => (
                <li key={doc}>• <GlossaryText text={doc} /></li>
              ))}
            </ul>
          </div>
          <div className="bg-white/80 dark:bg-slate-800/80 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
              {tr('Pro Insider Note', 'Про совет од пракса')}
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed"><GlossaryText text={selected.proNote} /></p>
          </div>
        </div>
      </div>

      {/* Mini Legal Check */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className="w-4 h-4 text-rose-500" />
          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
            {tr('Quick Legal Check: Dispatcher vs. Illegal Broker', 'Брза правна проверка: Dispatcher наспроти нелегален Broker')}
          </h5>
        </div>
        <div className="space-y-2.5">
          {legalScenarios.map((sc, i) => {
            const ans = scenarioAnswers[i];
            const answered = ans !== undefined && ans !== null;
            const correct = answered && ans === sc.isLegal;
            return (
              <div
                key={i}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium"><GlossaryText text={sc.text} /></p>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setScenarioAnswers((p) => ({ ...p, [i]: true }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        ans === true
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-emerald-500'
                      }`}
                    >
                      {tr('Legal', 'Легално')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScenarioAnswers((p) => ({ ...p, [i]: false }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        ans === false
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-rose-500'
                      }`}
                    >
                      {tr('Illegal', 'Нелегално')}
                    </button>
                  </div>
                </div>
                {answered && (
                  <div
                    className={`mt-2 text-xs p-2.5 rounded-lg flex items-start gap-2 ${
                      correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      <strong>{correct ? tr('Spot on!', 'Точно така!') : tr('Watch out!', 'Внимание!')}</strong> <GlossaryText text={sc.reason} />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface TrailerSpec {
  id: string;
  name: string;
  tareWeight: number;
  maxGross: number;
  typicalPayload: number;
  dims: string;
  rpmRange: string;
}

function getTrailerSpecs(isMk: boolean): TrailerSpec[] {
  const tr = (en: string, mk: string) => (isMk ? mk : en);
  return [
    { id: 'dryvan', name: "53' Dry Van", tareWeight: 34500, maxGross: 80000, typicalPayload: 45000, dims: "53'L × 102\"W × 110\"H", rpmRange: '$2.10–$2.85/mi' },
    { id: 'reefer', name: "53' Reefer", tareWeight: 36500, maxGross: 80000, typicalPayload: 43000, dims: "53'L × 102\"W × 106\"H", rpmRange: '$2.45–$3.40/mi' },
    { id: 'flatbed', name: "48'/53' Flatbed", tareWeight: 32500, maxGross: 80000, typicalPayload: 47500, dims: tr("48'–53'L × 102\"W × 8.5'H load", "48'–53'L × 102\"W × 8.5'H товар"), rpmRange: '$2.65–$3.80/mi' },
    { id: 'stepdeck', name: "53' Step Deck", tareWeight: 34000, maxGross: 80000, typicalPayload: 46000, dims: tr("11' upper + 42' lower (10'2\" tall freight)", "11' горен + 42' долен дел (товар до 10'2\" висина)"), rpmRange: '$2.85–$4.20/mi' },
    { id: 'hotshot', name: "40' CDL Hotshot", tareWeight: 16500, maxGross: 40000, typicalPayload: 20000, dims: "40'L × 102\"W gooseneck", rpmRange: '$1.85–$3.10/mi' },
  ];
}

export const AxleWeightSimulator: React.FC = () => {
  const { lang } = useLanguage();
  const isMk = lang === 'mk';
  const tr = (en: string, mk: string) => (isMk ? mk : en);

  const [trailerId, setTrailerId] = useState<string>('dryvan');
  const [cargoWeight, setCargoWeight] = useState<number>(42000);
  const [loadBalance, setLoadBalance] = useState<number>(50); // 0 = Nose-heavy (Drives), 50 = Balanced, 100 = Tail-heavy (Tandems)

  const trailerSpecs = getTrailerSpecs(isMk);
  const spec = trailerSpecs.find((t) => t.id === trailerId) || trailerSpecs[0];
  const isSemi = spec.id !== 'hotshot';
  const grossWeight = spec.tareWeight + cargoWeight;

  // Calculate realistic axle distribution for Class 8 semi
  const steerWeight = isSemi ? Math.round(11200 + (50 - loadBalance) * 28) : Math.round(grossWeight * 0.2);
  const remaining = grossWeight - steerWeight;
  const driveShare = 0.5 + ((50 - loadBalance) / 100) * 0.28;
  const driveWeight = Math.round(remaining * driveShare);
  const tandemWeight = grossWeight - steerWeight - driveWeight;

  const steerOver = isSemi && steerWeight > 12000;
  const driveOver = isSemi && driveWeight > 34000;
  const tandemOver = isSemi && tandemWeight > 34000;
  const grossOver = grossWeight > spec.maxGross;
  const isLegal = !grossOver && !steerOver && !driveOver && !tandemOver;

  return (
    <div className="rounded-2xl border border-orange-200 dark:border-orange-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            {tr('Interactive Simulator · Federal Weight & Axle Math', 'Интерактивен симулатор · Федерални тежини и осовини')}
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-orange-500" />
            {tr('Payload & Axle Distribution Simulator', 'Симулатор за носивост и распределба по осовини')}
          </h4>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold ${
            isLegal
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
              : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
          }`}
        >
          {isLegal
            ? tr('LEGAL FOR US INTERSTATES', 'ЛЕГАЛНО ЗА САД АВТОПАТИ')
            : tr('OVERWEIGHT VIOLATION — DO NOT ROLL!', 'ПРЕТЕШКО — НЕ ТРГНУВАЈ НА ПАТ!')}
        </span>
      </div>

      {/* Mobile Sticky Live Axle Summary */}
      <div
        className={`sm:hidden sticky top-[4.25rem] z-20 -mx-1 px-3 py-2.5 rounded-xl border shadow-md backdrop-blur-md flex items-center justify-between gap-2 text-xs ${
          isLegal
            ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-100'
            : 'bg-rose-950/95 border-rose-500/60 text-rose-100'
        }`}
      >
        <div className="min-w-0">
          <div className="font-extrabold truncate">
            {isLegal ? tr('LEGAL', 'ЛЕГАЛНО') : tr('OVERWEIGHT', 'ПРЕТЕШКО')} · {grossWeight.toLocaleString()} lbs
          </div>
          <div className="text-[11px] opacity-85 truncate">
            Drives {(driveWeight / 1000).toFixed(1)}k · Tandems {(tandemWeight / 1000).toFixed(1)}k · {spec.name}
          </div>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-bold px-2 py-0.5 rounded-lg bg-white/15">
          {spec.rpmRange}
        </span>
      </div>

      {/* Equipment Selector: single-row horizontal scroll on mobile, 5-col grid on desktop */}
      <div className="flex sm:grid sm:grid-cols-5 gap-2 overflow-x-auto pb-1 -mx-1 px-1 snap-x">
        {trailerSpecs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTrailerId(t.id);
              if (t.id === 'hotshot' && cargoWeight > 24000) setCargoWeight(16000);
              if (t.id !== 'hotshot' && cargoWeight < 25000) setCargoWeight(42000);
            }}
            className={`shrink-0 w-36 sm:w-auto snap-start p-2.5 rounded-xl border text-left transition cursor-pointer ${
              trailerId === t.id
                ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 ring-2 ring-orange-500/20'
                : 'border-slate-200 dark:border-slate-700 hover:border-orange-300'
            }`}
          >
            <div className="text-xs font-bold text-slate-900 dark:text-white">{t.name}</div>
            <div className="text-[11px] text-orange-600 dark:text-orange-400 font-semibold mt-0.5">{t.rpmRange}</div>
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
        <div>
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-700 dark:text-slate-300">
              {tr('Broker Declared Cargo Weight', 'Пријавена тежина на товар од Broker')}
            </span>
            <span className="text-orange-600 dark:text-orange-400">{cargoWeight.toLocaleString()} lbs</span>
          </div>
          <input
            type="range"
            min={5000}
            max={isSemi ? 50000 : 28000}
            step={500}
            value={cargoWeight}
            onChange={(e) => setCargoWeight(Number(e.target.value))}
            className="w-full accent-orange-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 mt-1">
            <span>{tr('Empty Tare:', 'Празна тежина (Tare):')} {spec.tareWeight.toLocaleString()} lbs</span>
            <span>{tr('Typical Safe Max:', 'Безбеден максимум:')} {spec.typicalPayload.toLocaleString()} lbs</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-700 dark:text-slate-300">
              {tr('Weight Distribution / Tandem Slide', 'Распределба на тежина / Поместување Tandem')}
            </span>
            <span className="text-orange-600 dark:text-orange-400">
              {loadBalance < 40
                ? tr('Nose-Heavy (Over Drives)', 'Претешко напред (врз Drive Axles)')
                : loadBalance > 60
                  ? tr('Tail-Heavy (Over Tandems)', 'Претешко назад (врз Tandem Axles)')
                  : tr('Balanced Center', 'Избалансирано во средина')}
            </span>
          </div>
          <input
            type="range"
            min={10}
            max={90}
            step={2}
            value={loadBalance}
            onChange={(e) => setLoadBalance(Number(e.target.value))}
            className="w-full accent-orange-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 mt-1">
            <span>{tr('← Heavy on Drives', '← Потешко на Drive Axles')}</span>
            <span>{tr('Balanced', 'Балансирано')}</span>
            <span>{tr('Heavy on Trailer →', 'Потешко на приколка →')}</span>
          </div>
        </div>
      </div>

      {/* Visual SVG Semi Diagram + Live Axle Readouts */}
      <div className="bg-slate-900 rounded-xl p-4 text-white">
        <svg viewBox="0 0 640 135" className="w-full h-auto max-h-36">
          {/* Road */}
          <line x1="10" y1="112" x2="630" y2="112" stroke="#475569" strokeWidth="3" strokeDasharray="10 6" />
          {/* Cab */}
          <path d="M40 95 L40 58 L72 34 L128 34 L128 95 Z" fill="#F97316" />
          <rect x="76" y="42" width="42" height="24" rx="4" fill="#0F172A" />
          {/* Frame */}
          <rect x="128" y="82" width="465" height="11" rx="2" fill="#94A3B8" />
          {/* Trailer Body */}
          <rect x="148" y="20" width="440" height="62" rx="4" fill="#1E293B" stroke="#F97316" strokeWidth="2.5" />
          {/* Cargo block shifting visually */}
          <rect
            x={160 + ((loadBalance - 10) / 80) * 180}
            y="30"
            width="230"
            height="42"
            rx="4"
            fill={isLegal ? '#10B981' : '#EF4444'}
            fillOpacity="0.35"
            stroke={isLegal ? '#34D399' : '#F87171'}
            strokeWidth="2"
          />
          <text
            x={275 + ((loadBalance - 10) / 80) * 180}
            y="55"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
          >
            {tr('CARGO:', 'ТОВАР:')} {cargoWeight.toLocaleString()} LBS
          </text>
          {/* Steer Wheel */}
          <circle cx="72" cy="99" r="13" fill={steerOver ? '#EF4444' : '#38BDF8'} stroke="#0F172A" strokeWidth="3" />
          {/* Drive Tandems */}
          <circle cx="170" cy="99" r="13" fill={driveOver ? '#EF4444' : '#34D399'} stroke="#0F172A" strokeWidth="3" />
          <circle cx="202" cy="99" r="13" fill={driveOver ? '#EF4444' : '#34D399'} stroke="#0F172A" strokeWidth="3" />
          {/* Trailer Tandems */}
          <circle cx="510" cy="99" r="13" fill={tandemOver ? '#EF4444' : '#34D399'} stroke="#0F172A" strokeWidth="3" />
          <circle cx="542" cy="99" r="13" fill={tandemOver ? '#EF4444' : '#34D399'} stroke="#0F172A" strokeWidth="3" />
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
          <div className={`p-3 rounded-lg border ${steerOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">Steer Axle {isSemi ? tr('(Max 12,000)', '(Макс 12,000)') : ''}</div>
            <div className={`text-base font-extrabold ${steerOver ? 'text-rose-400' : 'text-sky-400'}`}>
              {steerWeight.toLocaleString()} lbs
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${driveOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">Drive Axles {isSemi ? tr('(Max 34,000)', '(Макс 34,000)') : ''}</div>
            <div className={`text-base font-extrabold ${driveOver ? 'text-rose-400' : 'text-emerald-400'}`}>
              {driveWeight.toLocaleString()} lbs
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${tandemOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">Trailer Tandems {isSemi ? tr('(Max 34,000)', '(Макс 34,000)') : ''}</div>
            <div className={`text-base font-extrabold ${tandemOver ? 'text-rose-400' : 'text-emerald-400'}`}>
              {tandemWeight.toLocaleString()} lbs
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${grossOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">
              {tr(`Gross GVW (Max ${spec.maxGross.toLocaleString()})`, `Вкупно GVW (Макс ${spec.maxGross.toLocaleString()})`)}
            </div>
            <div className={`text-base font-extrabold ${grossOver ? 'text-rose-400' : 'text-amber-400'}`}>
              {grossWeight.toLocaleString()} lbs
            </div>
          </div>
        </div>
      </div>

      {/* Actionable Advice */}
      <div
        className={`p-3.5 rounded-xl text-xs sm:text-sm border ${
          isLegal
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
        }`}
      >
        {grossOver ? (
          isMk ? (
            <>
              <strong>Предупредување за вкупна тежина (GVW)!</strong> Со {grossWeight.toLocaleString()} lbs, камионот не смее легално да помине ниту една вага во САД без специјална дозвола (која стандардни Dry Van/Reefer приколки не можат да ја добијат за делив товар). Запомнете: <strong>Reefer празен е ~2,000 lbs потежок од Dry Van</strong> поради разладниот уред и изолацијата! Побарајте од Shipper-от да извади 1–2 палети пред возачот да тргне од рампа.
            </>
          ) : (
            <>
              <strong>Gross Overweight Alert!</strong> At {grossWeight.toLocaleString()} lbs, this truck cannot legally cross any US weigh station without an overweight permit (which standard vans/reefers cannot get for divisible freight). Remember: <strong>Reefers weigh ~2,000 lbs more empty than Dry Vans</strong> because of the cooling unit and insulation! Tell the shipper to pull 1–2 pallets off before leaving the dock.
            </>
          )
        ) : driveOver || tandemOver || steerOver ? (
          isMk ? (
            <>
              <strong>Предупредување за осовинска тежина!</strong> Вкупната тежина (GVW) е легална ({grossWeight.toLocaleString()} lbs), но една група осовини го надминува федералниот лимит! Упатете го возачот на <strong>CAT Scale</strong> и нека ги <strong>помести Trailer Tandems</strong> кон потешкиот крај (или нека се врати кај Shipper на преутовар). Запомнете: Калифорнија и Bridge Formula ја ограничуваат должината од kingpin до задната осовина на 40 стапки!
            </>
          ) : (
            <>
              <strong>Axle Overweight Alert!</strong> Gross weight is legal ({grossWeight.toLocaleString()} lbs), but one axle group exceeds federal limits! Have the driver weigh at a <strong>CAT Scale</strong> and <strong>slide the trailer tandems</strong> toward the heavy end (or return to shipper for rework). Remember California & bridge laws restrict kingpin-to-rear-axle length to 40 feet!
            </>
          )
        ) : isMk ? (
          <>
            <strong>Легално и спремно за пат!</strong> Димензии: {spec.dims}. Секогаш потсетувајте ги возачите да измерат секој товар над 35,000 lbs на CAT Scale во круг од 15 милји од Shipper-от за да може да се вратат на преутовар ако има потреба.
          </>
        ) : (
          <>
            <strong>Legal & Ready to Roll!</strong> Spec: {spec.dims}. Always remind drivers to scale any load over 35,000 lbs at a CAT Scale within 15 miles of the shipper so rework is still possible.
          </>
        )}
      </div>
    </div>
  );
};
