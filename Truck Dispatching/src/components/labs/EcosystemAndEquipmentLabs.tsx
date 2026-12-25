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

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'shipper',
    role: '1. Shipper (Manufacturer / Distributor)',
    subtitle: 'Owns the freight & pays the freight bill',
    color: '#0284C7',
    icon: <Building2 className="w-5 h-5" />,
    moneyFlow: 'Pays $2,500–$3,000 total to the Broker (or directly to a contracted Carrier).',
    documents: ['Issues Bill of Lading (BOL)', 'Sets pickup appointment & seal number'],
    responsibility: 'Produces goods, schedules dock loading, ensures freight matches declared weight & pallet count.',
    proNote: 'Large shippers rarely deal with 1–5 truck owner-operators directly—they hire Freight Brokers to manage capacity.',
  },
  {
    id: 'broker',
    role: '2. Freight Broker / 3PL',
    subtitle: 'Licensed middleman ($75k surety bond)',
    color: '#6366F1',
    icon: <Briefcase className="w-5 h-5" />,
    moneyFlow: 'Keeps ~12%–20% margin ($350–$550) and pays Carrier $2,100–$2,500.',
    documents: ['Posts load on DAT/Truckstop', 'Sends Carrier Packet & Rate Confirmation', 'Pays Carrier / Factoring'],
    responsibility: 'Vets carrier authority & insurance, negotiates rate, monitors delivery tracking, handles customer updates.',
    proNote: 'NEVER forget: Brokers are paid by Shippers and pay Carriers. They have hidden margin—always negotiate!',
  },
  {
    id: 'dispatcher',
    role: '3. Truck Dispatcher (YOU)',
    subtitle: 'Carrier’s operations, sales & profit engine',
    color: '#0EA5E9',
    icon: <Headphones className="w-5 h-5" />,
    moneyFlow: 'Paid by the Carrier: Salary + bonus (company) OR 5%–10% of gross (independent).',
    documents: ['Signs Rate Con via POA/Carrier authority', 'Sends load instructions to driver', 'Submits POD & Invoices'],
    responsibility: 'Finds high-RPM loads, checks broker credit, negotiates rates, guards HOS compliance, solves road problems.',
    proNote: 'LEGAL RULE: Independent dispatchers represent the CARRIER only—never collect money directly from brokers.',
  },
  {
    id: 'carrier',
    role: '4. Motor Carrier / Owner-Operator',
    subtitle: 'Owns USDOT/MC authority, truck & insurance',
    color: '#10B981',
    icon: <Truck className="w-5 h-5" />,
    moneyFlow: 'Receives 100% of Rate Con gross ($2,100–$2,500) via Factoring or Direct Pay.',
    documents: ['Holds MC/DOT, $1M Liability, $100k Cargo', 'Driver logs ELD & collects signed POD'],
    responsibility: 'Safely hauls freight legally within HOS & weight limits, maintains truck, communicates delays early.',
    proNote: 'Your #1 job is keeping the driver’s wheels turning profitably with zero stress and clear communication.',
  },
  {
    id: 'receiver',
    role: '5. Receiver (Consignee / DC)',
    subtitle: 'Unloads freight & signs clean POD',
    color: '#8B5CF6',
    icon: <PackageCheck className="w-5 h-5" />,
    moneyFlow: 'May charge a Lumper Fee ($150–$350) at grocery warehouses (broker reimburses!).',
    documents: ['Inspects freight for OS&D', 'Signs & timestamps Proof of Delivery (POD)'],
    responsibility: 'Unloads pallets within free time (2 hrs standard) and confirms intact delivery on the BOL.',
    proNote: 'Always instruct drivers to write arrival & departure times on the BOL and get the receiver to initial them for detention claims!',
  },
];

const LEGAL_SCENARIOS = [
  {
    text: 'Signing a Rate Con under your carrier’s MC# with a written Dispatch Agreement & Limited POA, and invoicing the carrier 7% weekly.',
    isLegal: true,
    reason: '100% Legal Dispatching: You represent one specific carrier under their authority and invoice the carrier directly.',
  },
  {
    text: 'Posting a broker’s load onto DAT under your own company name and paying another carrier $300 less than the broker paid you.',
    isLegal: false,
    reason: 'ILLEGAL Double-Brokering / Unlicensed Brokering! Moving freight between shippers/brokers and multiple competing carriers for a spread requires an FMCSA Broker MC & $75,000 bond.',
  },
  {
    text: 'Having a broker pay your dispatch LLC directly so you can take your 8% cut before sending the rest to the truck driver.',
    isLegal: false,
    reason: 'ILLEGAL under FMCSA rules: A bona fide dispatch agent must NEVER touch or split broker freight funds. The broker pays the Carrier (or Carrier’s Factoring), and the Carrier pays you.',
  },
];

export const EcosystemFlowLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('dispatcher');
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<number, boolean | null>>({});

  const selected = ECOSYSTEM_NODES.find((n) => n.id === selectedId) || ECOSYSTEM_NODES[2];

  return (
    <div className="rounded-2xl border border-sky-200 dark:border-sky-800/60 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Interactive Lab · Tap Any Role to Inspect
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
            US Freight Ecosystem & Money-Flow Explorer
          </h4>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 font-semibold">
          Example Load: $2,750 Shipper Budget
        </span>
      </div>

      {/* Mobile: Inline Accordion Cards (details expand directly under the tapped role) */}
      <div className="sm:hidden space-y-2.5">
        {ECOSYSTEM_NODES.map((node) => {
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
                      Money Flow
                    </div>
                    <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed"><GlossaryText text={node.moneyFlow} /></p>
                  </div>
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
                      Key Paperwork
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                      {node.documents.map((doc) => (
                        <li key={doc}>• <GlossaryText text={doc} /></li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                      Pro Insider Note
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
        {ECOSYSTEM_NODES.map((node, idx) => {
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
              {idx < ECOSYSTEM_NODES.length - 1 && (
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
              Money Flow
            </div>
            <p className="text-slate-700 dark:text-slate-200 text-xs leading-relaxed"><GlossaryText text={selected.moneyFlow} /></p>
          </div>
          <div className="bg-white/80 dark:bg-slate-800/80 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
              Key Paperwork
            </div>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
              {selected.documents.map((doc) => (
                <li key={doc}>• <GlossaryText text={doc} /></li>
              ))}
            </ul>
          </div>
          <div className="bg-white/80 dark:bg-slate-800/80 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
              Pro Insider Note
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
            Quick Legal Check: Dispatcher vs. Illegal Broker
          </h5>
        </div>
        <div className="space-y-2.5">
          {LEGAL_SCENARIOS.map((sc, i) => {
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
                      Legal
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
                      Illegal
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
                      <strong>{correct ? 'Spot on!' : 'Watch out!'}</strong> <GlossaryText text={sc.reason} />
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

const TRAILER_SPECS: TrailerSpec[] = [
  { id: 'dryvan', name: "53' Dry Van", tareWeight: 34500, maxGross: 80000, typicalPayload: 45000, dims: "53'L × 102\"W × 110\"H", rpmRange: '$2.10–$2.85/mi' },
  { id: 'reefer', name: "53' Reefer", tareWeight: 36500, maxGross: 80000, typicalPayload: 43000, dims: "53'L × 102\"W × 106\"H", rpmRange: '$2.45–$3.40/mi' },
  { id: 'flatbed', name: "48'/53' Flatbed", tareWeight: 32500, maxGross: 80000, typicalPayload: 47500, dims: "48'–53'L × 102\"W × 8.5'H load", rpmRange: '$2.65–$3.80/mi' },
  { id: 'stepdeck', name: "53' Step Deck", tareWeight: 34000, maxGross: 80000, typicalPayload: 46000, dims: "11' upper + 42' lower (10'2\" tall freight)", rpmRange: '$2.85–$4.20/mi' },
  { id: 'hotshot', name: "40' CDL Hotshot", tareWeight: 16500, maxGross: 40000, typicalPayload: 20000, dims: "40'L × 102\"W gooseneck", rpmRange: '$1.85–$3.10/mi' },
];

export const AxleWeightSimulator: React.FC = () => {
  const [trailerId, setTrailerId] = useState<string>('dryvan');
  const [cargoWeight, setCargoWeight] = useState<number>(42000);
  const [loadBalance, setLoadBalance] = useState<number>(50); // 0 = Nose-heavy (Drives), 50 = Balanced, 100 = Tail-heavy (Tandems)

  const spec = TRAILER_SPECS.find((t) => t.id === trailerId) || TRAILER_SPECS[0];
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
            Interactive Simulator · Federal Weight & Axle Math
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-orange-500" />
            Payload & Axle Distribution Simulator
          </h4>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold ${
            isLegal
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
              : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
          }`}
        >
          {isLegal ? 'LEGAL FOR US INTERSTATES' : 'OVERWEIGHT VIOLATION — DO NOT ROLL!'}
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
            {isLegal ? 'LEGAL' : 'OVERWEIGHT'} · {grossWeight.toLocaleString()} lbs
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
        {TRAILER_SPECS.map((t) => (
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
            <span className="text-slate-700 dark:text-slate-300">Broker Declared Cargo Weight</span>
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
            <span>Empty Tare: {spec.tareWeight.toLocaleString()} lbs</span>
            <span>Typical Safe Max: {spec.typicalPayload.toLocaleString()} lbs</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-700 dark:text-slate-300">Weight Distribution / Tandem Slide</span>
            <span className="text-orange-600 dark:text-orange-400">
              {loadBalance < 40 ? 'Nose-Heavy (Over Drives)' : loadBalance > 60 ? 'Tail-Heavy (Over Tandems)' : 'Balanced Center'}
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
            <span>← Heavy on Drives</span>
            <span>Balanced</span>
            <span>Heavy on Trailer →</span>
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
            CARGO: {cargoWeight.toLocaleString()} LBS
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
            <div className="text-[11px] text-slate-400">Steer Axle {isSemi ? '(Max 12,000)' : ''}</div>
            <div className={`text-base font-extrabold ${steerOver ? 'text-rose-400' : 'text-sky-400'}`}>
              {steerWeight.toLocaleString()} lbs
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${driveOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">Drive Axles {isSemi ? '(Max 34,000)' : ''}</div>
            <div className={`text-base font-extrabold ${driveOver ? 'text-rose-400' : 'text-emerald-400'}`}>
              {driveWeight.toLocaleString()} lbs
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${tandemOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">Trailer Tandems {isSemi ? '(Max 34,000)' : ''}</div>
            <div className={`text-base font-extrabold ${tandemOver ? 'text-rose-400' : 'text-emerald-400'}`}>
              {tandemWeight.toLocaleString()} lbs
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${grossOver ? 'border-rose-500 bg-rose-950/50' : 'border-slate-700 bg-slate-800/80'}`}>
            <div className="text-[11px] text-slate-400">Gross GVW (Max {spec.maxGross.toLocaleString()})</div>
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
          <>
            <strong>Gross Overweight Alert!</strong> At {grossWeight.toLocaleString()} lbs, this truck cannot legally cross any US weigh station without an overweight permit (which standard vans/reefers cannot get for divisible freight). Remember: <strong>Reefers weigh ~2,000 lbs more empty than Dry Vans</strong> because of the cooling unit and insulation! Tell the shipper to pull 1–2 pallets off before leaving the dock.
          </>
        ) : driveOver || tandemOver || steerOver ? (
          <>
            <strong>Axle Overweight Alert!</strong> Gross weight is legal ({grossWeight.toLocaleString()} lbs), but one axle group exceeds federal limits! Have the driver weigh at a <strong>CAT Scale</strong> and <strong>slide the trailer tandems</strong> toward the heavy end (or return to shipper for rework). Remember California & bridge laws restrict kingpin-to-rear-axle length to 40 feet!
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
