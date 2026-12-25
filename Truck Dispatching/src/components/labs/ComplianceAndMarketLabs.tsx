import React, { useState } from 'react';
import {
  Clock,
  AlertOctagon,
  CheckCircle2,
  MapPin,
  TrendingUp,
  Mountain,
  DollarSign,
  ChevronDown,
} from 'lucide-react';
import { GlossaryText } from '../GlossaryPopup';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

export const HosSimulatorLab: React.FC = () => {
  const [preTripHrs, setPreTripHrs] = useState<number>(0.5);
  const [leg1Drive, setLeg1Drive] = useState<number>(5);
  const [dockWaitHrs, setDockWaitHrs] = useState<number>(3);
  const [useSplitSleeper, setUseSplitSleeper] = useState<boolean>(true);
  const [leg2Drive, setLeg2Drive] = useState<number>(5.5);

  const totalDrive = preTripHrs * 0 + leg1Drive + leg2Drive;
  // Standard 14-hr window includes dock wait. With 7/3 or 8/2 Split Sleeper, a qualifying >=2hr or >=3hr sleeper/off-duty pause freezes the 14-hr clock!
  const splitQualifies = useSplitSleeper && dockWaitHrs >= 2;
  const breakSatisfied = dockWaitHrs >= 0.5 || leg1Drive <= 8;
  const effective14Clock = splitQualifies
    ? preTripHrs + leg1Drive + leg2Drive
    : preTripHrs + leg1Drive + dockWaitHrs + leg2Drive;

  const driveViolation = totalDrive > 11;
  const clock14Violation = effective14Clock > 14;
  const breakViolation = totalDrive > 8 && !breakSatisfied;
  const isLegal = !driveViolation && !clock14Violation && !breakViolation;

  const estMiles = Math.round(totalDrive * 57); // Realistic 57 mph average OTR speed

  return (
    <div className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
            Interactive Compliance Lab · FMCSA 11/14 & Split Sleeper
          </span>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-red-500" />
            Live ELD & Split Sleeper (7/3 & 8/2) Trip Planner
          </h4>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold ${
            isLegal
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
              : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
          }`}
        >
          {isLegal ? `LEGAL TRIP (~${estMiles} MI)` : 'HOS VIOLATION DETECTED'}
        </span>
      </div>

      {/* Mobile Sticky Live HOS Clocks */}
      <div
        className={`sm:hidden sticky top-[4.25rem] z-20 -mx-1 px-3 py-2.5 rounded-xl border shadow-md backdrop-blur-md flex items-center justify-between gap-2 text-xs ${
          isLegal
            ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-100'
            : 'bg-rose-950/95 border-rose-500/60 text-rose-100'
        }`}
      >
        <div className="min-w-0">
          <div className="font-extrabold truncate">
            {isLegal ? `LEGAL (~${estMiles} mi)` : 'HOS VIOLATION'}
          </div>
          <div className="text-[11px] opacity-90 truncate">
            Drive {totalDrive.toFixed(1)}/11h · 14h: {effective14Clock.toFixed(1)}/14h
          </div>
        </div>
        <span className="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-lg bg-white/15">
          {splitQualifies ? `Split -${dockWaitHrs}h` : 'Std Clock'}
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Pre-Trip Inspection (On-Duty)</span>
              <span className="text-red-600 dark:text-red-400">{preTripHrs} hrs</span>
            </div>
            <input
              type="range"
              min={0.25}
              max={1.5}
              step={0.25}
              value={preTripHrs}
              onChange={(e) => setPreTripHrs(Number(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Leg 1 Driving (To Shipper / Midpoint)</span>
              <span className="text-red-600 dark:text-red-400">{leg1Drive} hrs</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={leg1Drive}
              onChange={(e) => setLeg1Drive(Number(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Shipper Dock Delay / Rest Break</span>
              <span className="text-red-600 dark:text-red-400">{dockWaitHrs} hrs</span>
            </div>
            <input
              type="range"
              min={0}
              max={6}
              step={0.5}
              value={dockWaitHrs}
              onChange={(e) => setDockWaitHrs(Number(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Leg 2 Driving (To Receiver)</span>
              <span className="text-red-600 dark:text-red-400">{leg2Drive} hrs</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={leg2Drive}
              onChange={(e) => setLeg2Drive(Number(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Split Sleeper Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30">
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Activate Split Sleeper Strategy (2+ hr Off-Duty/Sleeper Pause)
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Toggle ON to see how logging a ≥ 2 hr dock wait in Sleeper/Off-Duty pauses the 14-hr clock (paired later with a 7–8 hr Sleeper Berth).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUseSplitSleeper((v) => !v)}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
            useSplitSleeper
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          {useSplitSleeper ? 'Split Sleeper: ON' : 'Split Sleeper: OFF'}
        </button>
      </div>

      {/* Visual Timeline Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
          <span>Shift Timeline (Total Wall Time: {(preTripHrs + leg1Drive + dockWaitHrs + leg2Drive).toFixed(1)} hrs)</span>
          <span>Max Legal Driving: 11.0 hrs · Max 14-Hr Clock: 14.0 hrs</span>
        </div>
        <div className="h-9 w-full rounded-xl overflow-hidden flex bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[11px] font-bold text-white">
          <div
            className="bg-amber-500 flex items-center justify-center truncate px-1"
            style={{ width: `${(preTripHrs / 18) * 100}%` }}
            title="Pre-Trip"
          >
            PT
          </div>
          <div
            className="bg-emerald-600 flex items-center justify-center truncate px-1"
            style={{ width: `${(leg1Drive / 18) * 100}%` }}
          >
            Drive {leg1Drive}h
          </div>
          {dockWaitHrs > 0 && (
            <div
              className={`${splitQualifies ? 'bg-sky-500' : 'bg-slate-500'} flex items-center justify-center truncate px-1`}
              style={{ width: `${(dockWaitHrs / 18) * 100}%` }}
            >
              {splitQualifies ? `Paused ${dockWaitHrs}h` : `Dock ${dockWaitHrs}h`}
            </div>
          )}
          <div
            className={`${isLegal ? 'bg-emerald-500' : 'bg-rose-600'} flex items-center justify-center truncate px-1`}
            style={{ width: `${(leg2Drive / 18) * 100}%` }}
          >
            Drive {leg2Drive}h
          </div>
        </div>
      </div>

      {/* Clock Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className={`p-3.5 rounded-xl border ${driveViolation ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
          <div className="text-xs text-slate-500 dark:text-slate-400">11-Hour Driving Used</div>
          <div className={`text-xl font-extrabold mt-0.5 ${driveViolation ? 'text-rose-600' : 'text-slate-900 dark:text-white'}`}>
            {totalDrive.toFixed(1)} / 11.0 hrs
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {driveViolation ? 'Exceeds 11-hr legal max!' : `${(11 - totalDrive).toFixed(1)} hrs driving left`}
          </div>
        </div>

        <div className={`p-3.5 rounded-xl border ${clock14Violation ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
          <div className="text-xs text-slate-500 dark:text-slate-400">14-Hour Window Counted</div>
          <div className={`text-xl font-extrabold mt-0.5 ${clock14Violation ? 'text-rose-600' : 'text-slate-900 dark:text-white'}`}>
            {effective14Clock.toFixed(1)} / 14.0 hrs
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {splitQualifies ? `Saved ${dockWaitHrs} hrs via Split Sleeper!` : 'Dock wait burned 14-hr clock'}
          </div>
        </div>

        <div className={`p-3.5 rounded-xl border ${breakViolation ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
          <div className="text-xs text-slate-500 dark:text-slate-400">30-Min Break Rule (at 8h)</div>
          <div className={`text-xl font-extrabold mt-0.5 ${breakViolation ? 'text-rose-600' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {breakViolation ? 'MISSING BREAK' : 'COMPLIANT'}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Est. safe legal distance: ~{estMiles} miles
          </div>
        </div>
      </div>

      {/* Verdict */}
      <div
        className={`p-3.5 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 ${
          isLegal
            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
            : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
        }`}
      >
        {isLegal ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" /> : <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />}
        <div>
          {isLegal ? (
            <>
              <strong>Clean Dispatch Plan!</strong> Notice how trying <strong>6 hrs Leg 1 + 4 hrs dock wait + 5 hrs Leg 2</strong> fails with Split Sleeper OFF (15.5 hrs on 14-hr clock) — but turns 100% legal with Split Sleeper ON! Always verify the driver takes the remaining 7–8 hr Sleeper Berth at delivery.
            </>
          ) : (
            <>
              <strong>Violation Warning!</strong>{' '}
              {driveViolation && 'Total driving exceeds 11 hours. '}
              {clock14Violation && 'Driver runs out of the 14-hour window—either reschedule the appointment or instruct the driver to log a ≥ 2 hr Off-Duty/Sleeper Split pause at the dock! '}
              {breakViolation && 'Driver must take at least a 30-minute break before exceeding 8 cumulative driving hours.'}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface RegionInfo {
  id: string;
  name: string;
  hubs: string;
  avgRpm: string;
  ltr: string;
  status: 'Hot Headhaul' | 'Balanced Hub' | 'Dead Zone Risk' | 'High Toll / Tough';
  statusColor: string;
  commodities: string;
  dispatchTip: string;
}

const US_REGIONS: RegionInfo[] = [
  {
    id: 'midwest',
    name: 'Midwest (IL, IN, OH, MI, WI)',
    hubs: 'Chicago, Indianapolis, Columbus, Detroit',
    avgRpm: '$2.45 – $3.15',
    ltr: '4.8 : 1 (Strong)',
    status: 'Hot Headhaul',
    statusColor: '#10B981',
    commodities: 'Auto parts, steel coils (flatbed), food/beverage, paper rolls, packaging',
    dispatchTip: 'The Golden Triangle (Chicago–Columbus–Atlanta) gives year-round reloads and short deadheads. Watch Chicago winter storms!',
  },
  {
    id: 'southeast',
    name: 'Southeast (GA, NC, SC, TN, AL)',
    hubs: 'Atlanta, Savannah Port, Charlotte, Memphis',
    avgRpm: '$2.30 – $3.00',
    ltr: '4.2 : 1 (Strong)',
    status: 'Hot Headhaul',
    statusColor: '#10B981',
    commodities: 'Port containers (Savannah), poultry/produce, lumber, building materials, e-commerce',
    dispatchTip: 'Atlanta & Memphis are two of the safest drop cities in America—you can almost always reload same-day.',
  },
  {
    id: 'southcentral',
    name: 'South Central (TX, OK, LA, AR)',
    hubs: 'Dallas-Fort Worth, Houston, Laredo, San Antonio',
    avgRpm: '$2.20 – $2.95',
    ltr: '3.9 : 1 (Active)',
    status: 'Balanced Hub',
    statusColor: '#0EA5E9',
    commodities: 'Cross-border Mexico freight (Laredo), oil & gas pipe, plastics, produce, retail',
    dispatchTip: 'Laredo & Houston boom during spring produce & cross-border surges, but beware long Texas deadheads—Texas is huge!',
  },
  {
    id: 'northeast',
    name: 'Northeast (NJ, PA, NY, MA, CT)',
    hubs: 'Elizabeth/Newark NJ, Allentown PA, Harrisburg PA',
    avgRpm: '$2.60 – $3.65 (Inbound) / $1.85–$2.30 (Out)',
    ltr: '2.9 : 1 (Mixed)',
    status: 'High Toll / Tough',
    statusColor: '#F59E0B',
    commodities: 'Port imports, pharmaceuticals, apparel, retail distribution',
    dispatchTip: 'ALWAYS price in $150–$250 in tolls (GW Bridge alone is ~$105+ for 5 axles!) and severe NYC/NJ parking & traffic delays.',
  },
  {
    id: 'westcoast',
    name: 'West Coast (CA, OR, WA, AZ)',
    hubs: 'Ontario/LA CA, Stockton, Phoenix, Seattle/Tacoma',
    avgRpm: '$2.35 – $3.35 (Seasonal)',
    ltr: '5.1 : 1 (Peak Produce)',
    status: 'Balanced Hub',
    statusColor: '#0EA5E9',
    commodities: 'Port of LA/Long Beach imports, Salinas/Fresno produce (Reefer gold!), wine, timber',
    dispatchTip: 'California requires CARB-compliant trucks, 55 mph truck speed limit (slower transit!), and strict 40-ft kingpin bridge law.',
  },
  {
    id: 'deadzones',
    name: 'Classic Dead Zones (FL, CO, ME, MT, ID)',
    hubs: 'Miami/Orlando FL, Denver CO, Portland ME, Billings MT',
    avgRpm: '$1.15 – $1.65 (Outbound)',
    ltr: '1.1 : 1 (Oversupplied)',
    status: 'Dead Zone Risk',
    statusColor: '#EF4444',
    commodities: 'High consumer inbound, minimal manufacturing outbound (except FL/ID produce peak)',
    dispatchTip: 'GOLDEN RULE: Going INTO a Dead Zone? Charge enough on the inbound load to subsidize a weak outbound reload or 200+ mile deadhead!',
  },
];

const SEASONAL_DATA = [
  { month: 'Jan', dryVan: 2.02, reefer: 2.38, flatbed: 2.45 },
  { month: 'Feb', dryVan: 1.98, reefer: 2.28, flatbed: 2.52 },
  { month: 'Mar', dryVan: 2.08, reefer: 2.42, flatbed: 2.75 },
  { month: 'Apr', dryVan: 2.15, reefer: 2.65, flatbed: 2.95 },
  { month: 'May', dryVan: 2.32, reefer: 2.98, flatbed: 3.12 },
  { month: 'Jun', dryVan: 2.44, reefer: 3.18, flatbed: 3.18 },
  { month: 'Jul', dryVan: 2.36, reefer: 2.95, flatbed: 3.02 },
  { month: 'Aug', dryVan: 2.28, reefer: 2.76, flatbed: 2.88 },
  { month: 'Sep', dryVan: 2.34, reefer: 2.82, flatbed: 2.84 },
  { month: 'Oct', dryVan: 2.42, reefer: 2.90, flatbed: 2.78 },
  { month: 'Nov', dryVan: 2.58, reefer: 3.15, flatbed: 2.68 },
  { month: 'Dec', dryVan: 2.68, reefer: 3.28, flatbed: 2.60 },
];

export const UsMarketMapLab: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState<string>('midwest');
  const activeRegion = US_REGIONS.find((r) => r.id === activeRegionId) || US_REGIONS[0];

  return (
    <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Interactive Market Intelligence · Tap Any US Freight Region
        </span>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MapPin className="w-5 h-5 text-emerald-500" />
          US Freight Regions, Dead Zones & Seasonal Rate Waves
        </h4>
      </div>

      {/* Mobile: Inline Accordion Region Cards (details open right beneath tapped region) */}
      <div className="sm:hidden space-y-2.5">
        {US_REGIONS.map((reg) => {
          const isSelected = reg.id === activeRegionId;
          return (
            <div
              key={reg.id}
              className={`rounded-xl border-2 overflow-hidden transition-all ${
                isSelected
                  ? 'shadow-md'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40'
              }`}
              style={
                isSelected
                  ? { borderColor: reg.statusColor, backgroundColor: `${reg.statusColor}0E` }
                  : undefined
              }
            >
              <button
                type="button"
                aria-expanded={isSelected}
                onClick={() => setActiveRegionId(isSelected ? '' : reg.id)}
                className="w-full p-3.5 text-left flex items-start justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: reg.statusColor }}
                    >
                      {reg.status}
                    </span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{reg.ltr}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{reg.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Avg RPM: {reg.avgRpm}</div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                    isSelected ? 'rotate-180 text-slate-700 dark:text-white' : ''
                  }`}
                />
              </button>

              {isSelected && (
                <div className="px-3.5 pb-3.5 pt-2.5 space-y-2.5 border-t border-slate-200/70 dark:border-slate-700/70 text-xs animate-fade-in">
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[11px] mb-0.5">Key Freight Hubs</div>
                    <div className="font-semibold text-slate-900 dark:text-white">{reg.hubs}</div>
                  </div>
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[11px] mb-0.5">Primary Commodities</div>
                    <div className="text-slate-800 dark:text-slate-200"><GlossaryText text={reg.commodities} /></div>
                  </div>
                  <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 border border-slate-200/70 dark:border-slate-700">
                    <div className="font-bold text-emerald-700 dark:text-emerald-400 uppercase text-[11px] mb-0.5 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" /> Pro Dispatcher Playbook
                    </div>
                    <div className="text-slate-800 dark:text-slate-200 font-medium"><GlossaryText text={reg.dispatchTip} /></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop/Tablet: Region Selector Grid */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {US_REGIONS.map((reg) => {
          const isSelected = reg.id === activeRegion.id;
          return (
            <button
              key={reg.id}
              type="button"
              onClick={() => setActiveRegionId(reg.id)}
              className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                isSelected
                  ? 'shadow-md'
                  : 'border-slate-200 dark:border-slate-700 hover:border-emerald-300 bg-slate-50/70 dark:bg-slate-800/40'
              }`}
              style={
                isSelected
                  ? { borderColor: reg.statusColor, backgroundColor: `${reg.statusColor}12` }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: reg.statusColor }}
                >
                  {reg.status}
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{reg.ltr}</span>
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{reg.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Avg RPM: {reg.avgRpm}</div>
            </button>
          );
        })}
      </div>

      {/* Desktop/Tablet: Selected Region Detail */}
      <div
        className="hidden sm:block rounded-xl p-4 border"
        style={{
          borderColor: `${activeRegion.statusColor}66`,
          backgroundColor: `${activeRegion.statusColor}0E`,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div>
            <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[11px] mb-1">Key Freight Hubs</div>
            <div className="font-semibold text-slate-900 dark:text-white">{activeRegion.hubs}</div>
          </div>
          <div>
            <div className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[11px] mb-1">Primary Commodities</div>
            <div className="text-slate-800 dark:text-slate-200"><GlossaryText text={activeRegion.commodities} /></div>
          </div>
          <div>
            <div className="font-bold text-emerald-700 dark:text-emerald-400 uppercase text-[11px] mb-1 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5" /> Pro Dispatcher Playbook
            </div>
            <div className="text-slate-800 dark:text-slate-200 font-medium"><GlossaryText text={activeRegion.dispatchTip} /></div>
          </div>
        </div>
      </div>

      {/* Seasonal Recharts Graph */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <h5 className="text-sm font-bold text-slate-900 dark:text-white">
              US Seasonal Spot Rate Cycle (Illustrative Avg USD/Mile)
            </h5>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Mountain className="w-3.5 h-3.5" /> Peak: May–Jun (Produce + Roadcheck) & Nov–Dec (Retail)
          </span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SEASONAL_DATA} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis domain={[1.6, 3.5]} tickFormatter={(v) => `$${v}`} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(val: number) => [`$${val.toFixed(2)}/mi`, '']}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area type="monotone" dataKey="flatbed" name="Flatbed" stroke="#F97316" fill="#F9731622" strokeWidth={2.5} />
              <Area type="monotone" dataKey="reefer" name="Reefer" stroke="#0EA5E9" fill="#0EA5E922" strokeWidth={2.5} />
              <Area type="monotone" dataKey="dryVan" name="Dry Van" stroke="#10B981" fill="#10B98122" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
