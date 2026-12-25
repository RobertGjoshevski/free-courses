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
  value: string;
  isTrap: boolean;
  explanation: string;
}

const RATE_CON_ITEMS: TrapItem[] = [
  {
    id: 'broker',
    label: 'Broker / Load #',
    value: 'Summit Logistics LLC (MC# 884120) · Rate: $2,150.00 All-In',
    isTrap: false,
    explanation: 'Clean: Matches your verbal quote ($2,150) and verified MC number.',
  },
  {
    id: 'weight',
    label: 'Commodity & Weight',
    value: 'Bottled Water — 46,200 lbs (53’ Dry Van)',
    isTrap: true,
    explanation: 'TRAP #1 (OVERWEIGHT!): 46,200 lbs + ~34,500 lb truck/trailer = 80,700 lbs! Illegal over 80,000 lbs GVW. Never sign until weight is verified ≤ 44,500 lbs!',
  },
  {
    id: 'schedule',
    label: 'Pickup & Delivery Schedule',
    value: 'PU: Chicago IL 08:00 AM → DEL: Dallas TX (930 mi) SAME DAY 10:00 PM (Strict Appt)',
    isTrap: true,
    explanation: 'TRAP #2 (IMPOSSIBLE HOS!): 930 miles in 14 hours requires 66+ mph nonstop with zero loading/fuel time — physically & legally impossible for a solo driver (max ~600–650 mi/shift).',
  },
  {
    id: 'unloading',
    label: 'Special Handling Clause',
    value: 'Driver must break down pallets and hand-unload inside receiver dock at no extra charge.',
    isTrap: true,
    explanation: 'TRAP #3 (UNPAID DRIVER ASSIST!): Never let your driver do free manual labor! Strike this clause or demand $200+ driver-assist pay / lumper reimbursement.',
  },
  {
    id: 'tracking',
    label: 'GPS Tracking Fine Print',
    value: 'MacroPoint mandatory 2 hrs prior to pickup. Automatic $250 rate deduction if tracking drops.',
    isTrap: true,
    explanation: 'TRAP #4 (TRACKING PENALTY!): Either ensure your driver accepts MacroPoint early OR negotiate this fine down / cross out automatic deductions for cell dead zones.',
  },
  {
    id: 'detention',
    label: 'Detention & Layover Policy',
    value: 'No detention or layover paid unless pre-approved in writing 24 hours in advance.',
    isTrap: true,
    explanation: 'TRAP #5 (NO DETENTION PROTECTION!): You can’t predict a dock delay 24 hours before it happens! Insist on standard "$50–$75/hr after 2 hrs free with timestamps on BOL".',
  },
  {
    id: 'blind',
    label: 'Shipper Instructions',
    value: 'Tell shipper you are driving for "Titan Express MC# 991042" and do NOT show this Rate Con.',
    isTrap: true,
    explanation: 'TRAP #6 (DOUBLE-BROKERING SCAM!): Asking a driver to lie about their carrier name/MC at the shipper is the #1 hallmark of illegal double brokering. Walk away immediately!',
  },
  {
    id: 'pod',
    label: 'Billing Instructions',
    value: 'Email signed POD + Invoice to billing@summitlogistics.com for Net-30 / Factoring payment.',
    isTrap: false,
    explanation: 'Clean: Standard invoicing requirement (just verify domain matches SAFER!).',
  },
];

export const RateConAuditGame: React.FC = () => {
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
            Interactive Audit Game · Click Every Hidden Red Flag
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileWarning className="w-5 h-5 text-violet-500" />
            Spot the {totalTraps} Expensive Traps on This Rate Confirmation
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300">
            Traps Found: {foundTraps} / {totalTraps}
          </span>
          {clicked.length > 0 && (
            <button
              type="button"
              onClick={() => setClicked([])}
              className="text-xs px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-2.5">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-mono text-slate-500">
          <span>CARRIER RATE CONFIRMATION AGREEMENT — #RC-78421</span>
          <span>CLICK CLAUSES TO AUDIT</span>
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
                      {item.label}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                      <GlossaryText text={item.value} />
                    </div>
                  </div>
                  {revealed && (
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                        item.isTrap ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {item.isTrap ? 'RED FLAG!' : 'SAFE'}
                    </span>
                  )}
                </div>
                {revealed && (
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      item.isTrap ? 'text-rose-800 dark:text-rose-200' : 'text-emerald-800 dark:text-emerald-200'
                    }`}
                  >
                    <GlossaryText text={item.explanation} />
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
          Master Auditor! You caught all 6 Rate Confirmation traps that cost rookie dispatchers thousands of dollars.
        </div>
      )}
    </div>
  );
};

export const ProfitRpmCalculator: React.FC = () => {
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
    { name: 'Fuel', amount: Math.round(fuelCost), color: '#EF4444' },
    { name: 'Fixed/Maint', amount: Math.round(fixedAndMaintCost), color: '#F97316' },
    { name: 'Dispatch', amount: Math.round(dispatchFee), color: '#6366F1' },
    { name: 'Factor+Tolls', amount: Math.round(factoringFee + tolls), color: '#8B5CF6' },
    { name: 'Net Profit', amount: Math.max(0, Math.round(netProfit)), color: netProfit >= 0 ? '#10B981' : '#DC2626' },
  ];

  return (
    <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Interactive Money Tool · True-RPM & Break-Even CPM Engine
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-500" />
            Load Profitability & True-RPM Calculator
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
          {netProfit >= 450 ? 'HIGH-PROFIT LOAD' : netProfit > 0 ? 'THIN MARGIN — NEGOTIATE HIGHER!' : 'LOSING MONEY — REJECT!'}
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
          <div className="text-[10px] opacity-80">Break-Even</div>
          <div className="font-extrabold">${breakEvenRpm.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] opacity-80">Net Profit</div>
          <div className="font-extrabold">${Math.round(netProfit).toLocaleString()}</div>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs">
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Gross Rate</span>
            <span className="text-amber-600">${grossRate.toLocaleString()}</span>
          </div>
          <input type="range" min={600} max={5500} step={50} value={grossRate} onChange={(e) => setGrossRate(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Loaded Miles</span>
            <span className="text-amber-600">{loadedMiles} mi</span>
          </div>
          <input type="range" min={150} max={2000} step={25} value={loadedMiles} onChange={(e) => setLoadedMiles(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Deadhead Miles</span>
            <span className="text-amber-600">{deadheadMiles} mi</span>
          </div>
          <input type="range" min={0} max={300} step={5} value={deadheadMiles} onChange={(e) => setDeadheadMiles(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Diesel Price ($/gal)</span>
            <span className="text-amber-600">${fuelPrice.toFixed(2)}</span>
          </div>
          <input type="range" min={2.8} max={5.5} step={0.05} value={fuelPrice} onChange={(e) => setFuelPrice(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1">
            <span>Truck MPG</span>
            <span className="text-amber-600">{mpg.toFixed(1)} mpg</span>
          </div>
          <input type="range" min={4.8} max={9.0} step={0.1} value={mpg} onChange={(e) => setMpg(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between gap-2 font-bold mb-1">
            <span>Fixed + Maint/mi</span>
            <span className="text-amber-600 shrink-0">${fixedPerMile.toFixed(2)}/mi</span>
          </div>
          <input type="range" min={0.4} max={1.4} step={0.02} value={fixedPerMile} onChange={(e) => setFixedPerMile(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between gap-2 font-bold mb-1">
            <span>Tolls / Scales</span>
            <span className="text-amber-600 shrink-0">${tolls}</span>
          </div>
          <input type="range" min={0} max={350} step={5} value={tolls} onChange={(e) => setTolls(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between gap-2 font-bold mb-1">
            <span>Dispatch / Factor</span>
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
          <div className="text-[11px] text-slate-500">Illusion RPM (Loaded)</div>
          <div className="text-lg font-extrabold text-slate-700 dark:text-slate-200">${loadedRpm.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
          <div className="text-[11px] text-amber-700 dark:text-amber-300 font-bold">True RPM (All Miles)</div>
          <div className="text-lg font-extrabold text-amber-700 dark:text-amber-300">${trueRpm.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] text-slate-500">Break-Even CPM</div>
          <div className="text-lg font-extrabold text-rose-600 dark:text-rose-400">${breakEvenRpm.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
          <div className="text-[11px] text-indigo-700 dark:text-indigo-300 font-bold">Your Dispatch Cut</div>
          <div className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300">${Math.round(dispatchFee)}</div>
        </div>
        <div
          className={`p-3 rounded-xl border ${
            netProfit >= 0
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700'
          }`}
        >
          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Carrier Net Profit</div>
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
            <Tooltip formatter={(val: number) => [`$${val.toLocaleString()}`, 'Amount']} />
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
  currentOffer: number;
  choices?: {
    text: string;
    tag: string;
    nextId: string;
  }[];
  summary?: string;
  rating?: 'Elite' | 'Good' | 'Rookie';
}

const NEG_TREE: Record<string, NegNode> = {
  start: {
    brokerLine:
      '“Hey, thanks for calling Apex Freight! Yeah, that Chicago to Atlanta 53’ Dry Van load is still open—716 miles, 42,000 lbs of beverages. I’ve got it posted at $1,650. Can you cover it?”',
    currentOffer: 1650,
    choices: [
      {
        text: '“Sure, $1,650 works, send over the Rate Con!”',
        tag: 'Accept First Offer',
        nextId: 'fold_early',
      },
      {
        text: '“Thanks! Before we talk rate, what are the exact pickup/delivery windows, and is it live load or drop?”',
        tag: 'Gather Leverage First (Pro)',
        nextId: 'gather_info',
      },
      {
        text: '“$1,650 is way too cheap, I need $2,900 or I’m hanging up.”',
        tag: 'Hostile Over-Anchor',
        nextId: 'hostile',
      },
    ],
  },
  fold_early: {
    brokerLine:
      '“Awesome! Sending the Rate Con at $1,650 right now!” (Broker celebrates silently—their customer budget was $2,450 and they just kept $800 margin!)',
    currentOffer: 1650,
    rating: 'Rookie',
    summary: 'Never accept a posted rate! You left $450–$550 on the table on a single load. Always check DAT RateView, gather weight/time leverage, and anchor higher.',
  },
  hostile: {
    brokerLine:
      '“Whoa, $2,900 is $800 over the market average on DAT. I’ve got 10 other carriers calling me—good luck out there.” *Click.*',
    currentOffer: 0,
    rating: 'Rookie',
    summary: 'Being rude or anchoring way outside reality kills the deal. Anchor 15%–25% above realistic market value with calm, data-backed justification.',
  },
  gather_info: {
    brokerLine:
      '“Good question—it picks up TODAY at 2:00 PM sharp (live load, must be on MacroPoint) and delivers tomorrow 10:00 AM in Atlanta. Honestly my last truck just fell off so I really need someone reliable.”',
    currentOffer: 1650,
    choices: [
      {
        text: '“Got it. My truck is empty 25 miles away right now, clean SAFER, MacroPoint ready. Because it’s a heavy 42k lb same-day recovery load, I need $2,350 all-in.”',
        tag: 'Strong Data Anchor ($2,350)',
        nextId: 'anchor_pro',
      },
      {
        text: '“Could you maybe bump it up to $1,800?”',
        tag: 'Weak Ask ($1,800)',
        nextId: 'weak_ask',
      },
    ],
  },
  weak_ask: {
    brokerLine:
      '“Alright, I can stretch to $1,800 if you roll immediately. Deal?”',
    currentOffer: 1800,
    rating: 'Good',
    summary: 'You made +$150 over posting, which is better than nothing—but the broker admitted they had a fall-off recovery load! You had enough leverage to easily clear $2,100–$2,200.',
  },
  anchor_pro: {
    brokerLine:
      '“Oof, $2,350 is over my customer rate! Look, I like that your driver is right there and ready to roll—let me ask my manager... best I can get approved right now is $2,000.”',
    currentOffer: 2000,
    choices: [
      {
        text: '“I appreciate you going to bat for me! Meet me right in the middle at $2,200, include $60/hr detention after 2 hrs, and my driver accepts MacroPoint in 5 minutes.”',
        tag: 'Split Difference + Lock Accessorials',
        nextId: 'elite_close',
      },
      {
        text: '“Okay, $2,000 works, send it.”',
        tag: 'Accept $2,000 Counter',
        nextId: 'good_close',
      },
    ],
  },
  good_close: {
    brokerLine:
      '“Deal at $2,000! Sending the Rate Con over right now—thanks for saving me!”',
    currentOffer: 2000,
    rating: 'Good',
    summary: 'Solid +$350 gain over the posted rate! Next time, try one final polite split-the-difference counter AND lock in detention terms before saying yes.',
  },
  elite_close: {
    brokerLine:
      '“You drive a hard bargain, haha—okay, $2,175 all-in plus $60/hr detention after 2 hours free, and you’ve got yourself a deal. Sending the Rate Con now, and hey—I have 3 more of these lanes next week if your driver nails this!”',
    currentOffer: 2175,
    rating: 'Elite',
    summary: 'MASTER NEGOTIATOR! You turned a $1,650 posted load into $2,175 (+$525 extra profit = +32%!), protected detention pay, AND opened the door to repeat dedicated freight!',
  },
};

export const NegotiationSimulator: React.FC = () => {
  const [nodeId, setNodeId] = useState<string>('start');
  const [history, setHistory] = useState<{ speaker: 'Broker' | 'You'; text: string }[]>([]);
  const dialogueRef = useRef<HTMLDivElement>(null);

  const node = NEG_TREE[nodeId];
  const gain = node.currentOffer > 0 ? node.currentOffer - 1650 : 0;

  const choose = (choiceText: string, nextId: string) => {
    setHistory((prev) => [
      ...prev,
      { speaker: 'Broker', text: node.brokerLine },
      { speaker: 'You', text: choiceText },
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

  return (
    <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Interactive Roleplay Game · Live Broker Call
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-amber-500" />
            Negotiation Simulator: Turn $1,650 into $2,175+
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            Offer: {node.currentOffer > 0 ? `$${node.currentOffer.toLocaleString()}` : 'Lost Deal'}
            {gain > 0 ? ` (+$${gain})` : ''}
          </span>
          <button
            type="button"
            onClick={restart}
            className="text-xs px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restart
          </button>
        </div>
      </div>

      {/* Transcript History */}
      {history.length > 0 && (
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {history.map((msg, idx) => (
            <div
              key={idx}
              className={`p-2.5 rounded-xl text-xs ${
                msg.speaker === 'Broker'
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mr-8'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 ml-8 border border-amber-200 dark:border-amber-800'
              }`}
            >
              <span className="font-extrabold mr-1.5">{msg.speaker}:</span>
              {msg.text}
            </div>
          ))}
        </div>
      )}

      {/* Active Broker Dialogue */}
      <div ref={dialogueRef} className="p-4 rounded-xl bg-slate-900 text-white border border-slate-700 scroll-mt-24">
        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
          Broker (Apex Freight — Live Call)
        </div>
        <p className="text-sm leading-relaxed"><GlossaryText text={node.brokerLine} /></p>
      </div>

      {/* Choices or Final Verdict */}
      {node.choices ? (
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Choose your response:</div>
          {node.choices.map((ch, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => choose(ch.text, ch.nextId)}
              className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-950/30 transition cursor-pointer"
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-0.5">
                Option {idx + 1} · {ch.tag}
              </div>
              <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">{ch.text}</div>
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
            Negotiation Result: {node.rating} ({node.currentOffer > 0 ? `$${node.currentOffer.toLocaleString()} booked` : 'No Deal'})
          </div>
          <p className="text-xs sm:text-sm leading-relaxed"><GlossaryText text={node.summary || ''} /></p>
          <button
            type="button"
            onClick={restart}
            className="mt-1 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            Try Another Strategy
          </button>
        </div>
      )}
    </div>
  );
};
