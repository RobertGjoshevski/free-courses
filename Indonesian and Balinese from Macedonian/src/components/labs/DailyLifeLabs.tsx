import React, { useState } from 'react';
import {
  ShoppingBag,
  Utensils,
  GitBranch,
  Compass,
  RotateCcw,
  Flame,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Wrench,
} from 'lucide-react';
import { LabShell, SpeakButton, CopyButton, LangPairCard, RegisterBadge } from './labShared';
import { useCourse } from '../../context/CourseContext';

/* ============================================================================
 * 5. SHOP & WARUNG ROLEPLAY (`shop-warung-roleplay`)
 * ============================================================================ */

type ShopScenarioId = 'indomaret' | 'pasar' | 'clothing';

interface DialogueChoice {
  labelMk: string;
  idText: string;
  baliText: string;
  quality: 'best' | 'ok' | 'bad';
  feedbackMk: string;
}

interface DialogueStep {
  sellerMk: string;
  sellerId: string;
  sellerBali: string;
  choices: DialogueChoice[];
}

const SHOP_SCENARIOS: Record<
  ShopScenarioId,
  { title: string; emoji: string; badge: string; steps: DialogueStep[] }
> = {
  indomaret: {
    title: 'Indomaret / Alfamart',
    emoji: '🏪',
    badge: 'Фиксна цена — НЕ се пазари!',
    steps: [
      {
        sellerMk: 'Добар ден! Имате ли картичка за поени / дали сакате ќеса?',
        sellerId: 'Selamat siang! Ada membernya? Mau pakai kantong?',
        sellerBali: 'Rahajeng tengai! Ngangge tas/kresek?',
        choices: [
          {
            labelMk: 'Немам картичка и не ми треба ќеса, фала.',
            idText: 'Tidak ada, tidak usah kantong. Terima kasih.',
            baliText: 'Sing ada, sing perlu kresek. Suksma.',
            quality: 'best',
            feedbackMk: 'Перфектно! На Бали често се наплаќа ќеса или е забранета пластика — со ова звучиш како искусен локалец.',
          },
          {
            labelMk: 'Може ли попуст?',
            idText: 'Boleh kurang harganya?',
            baliText: 'Dados kirangin?',
            quality: 'bad',
            feedbackMk: 'Хаха не! Во Indomaret/Alfamart цените се 100% фиксни — пазарење има само на традиционален пазар.',
          },
        ],
      },
      {
        sellerMk: 'Дали плаќате со кеш или QRIS?',
        sellerId: 'Bayar pakai cash atau QRIS, Kak?',
        sellerBali: 'Mayah ngangge tunai napi QRIS?',
        choices: [
          {
            labelMk: 'Со кеш. Повелете 50.000.',
            idText: 'Pakai cash aja. Ini lima puluh ribu.',
            baliText: 'Tunai gen. Niki seket tali.',
            quality: 'best',
            feedbackMk: 'Браво! Во Бали секогаш се плаќа и подава пари со ДЕСНАТА рака.',
          },
          {
            labelMk: 'Плаќам со QRIS.',
            idText: 'Pakai QRIS ya.',
            baliText: 'Ngangge QRIS nah.',
            quality: 'ok',
            feedbackMk: 'Одлично — QRIS работи речиси насекаде во Индонезија.',
          },
        ],
      },
      {
        sellerMk: 'Еве го кусурот и фискалната. Фала!',
        sellerId: 'Ini kembaliannya dan struknya. Terima kasih!',
        sellerBali: 'Niki susukne lan notane. Suksma!',
        choices: [
          {
            labelMk: 'Фала многу, пријатно!',
            idText: 'Terima kasih banyak!',
            baliText: 'Suksma banget!',
            quality: 'best',
            feedbackMk: 'Со насмевка и „Suksma!“ — 10/10 излегуваш од продавницата.',
          },
          {
            labelMk: 'Купи ми го сам',
            idText: 'Tidak usah, terserah.',
            baliText: 'Depang suba.',
            quality: 'bad',
            feedbackMk: 'Не е природно и може да ги збуни.',
          },
        ],
      },
    ],
  },
  pasar: {
    title: 'Pasar Buleleng (Пазар)',
    emoji: '🧺',
    badge: '📍 Север — учтиво пазарење!',
    steps: [
      {
        sellerMk: 'Ајде, што бараш дечко? Манго, банани?',
        sellerId: 'Ayo Bli, cari apa? Mangga? Pisang?',
        sellerBali: 'Mai Bli, ngalih apa? Poh? Biu?',
        choices: [
          {
            labelMk: 'Учтиво: Колку е кило манго, тетка?',
            idText: 'Permisi Bu, mangga sekilo berapa?',
            baliText: 'Permisi Bu, poh sekilo kuda ajine?',
            quality: 'best',
            feedbackMk: 'Топ! Во Булеленг „poh“ = манго, „biu“ = банана, „Bu“ = тетка/госпоѓо.',
          },
          {
            labelMk: 'Дај ми ова, колку пари?',
            idText: 'Kasih ini, berapa?',
            baliText: 'Baang ne, kuda?',
            quality: 'bad',
            feedbackMk: 'Без поздрав и „Bu“ звучи грубо — и ќе добиеш повисока цена!',
          },
        ],
      },
      {
        sellerMk: 'Кило е 35.000, многу благо!',
        sellerId: 'Sekilo tiga puluh lima ribu, manis sekali!',
        sellerBali: 'Sekilo telung dasa lima tali, manis sajan!',
        choices: [
          {
            labelMk: 'Учтиво пазари: Може ли 25.000, тетка?',
            idText: 'Boleh kurang sedikit, Bu? Dua puluh lima ribu ya?',
            baliText: 'Dados kirangin, Bu? Selae tali nah?',
            quality: 'best',
            feedbackMk: 'Мајсторски! „Selae tali“ (25k) е стар, вистински балиски збор што секогаш импресионира.',
          },
          {
            labelMk: 'Прескапо, ти си измамник!',
            idText: 'Mahal sekali! Kamu nipu!',
            baliText: 'Mael sajan, ci nipu!',
            quality: 'bad',
            feedbackMk: 'Никогаш навреда! Насмевката во Бали секогаш купува подобра цена.',
          },
        ],
      },
      {
        sellerMk: 'Ајде, за тебе 28.000! Колку да ставам?',
        sellerId: 'Ya sudah, dua puluh delapan ribu buat kamu! Mau berapa?',
        sellerBali: 'Nah, duang dasa kutus tali buat Bli!',
        choices: [
          {
            labelMk: 'Супер! Стави едно кило, фала многу!',
            idText: 'Oke boleh, satu kilo ya. Terima kasih Bu!',
            baliText: 'Nah dadi, akilo nah. Suksma sajan Bu!',
            quality: 'best',
            feedbackMk: 'Браво! Постигна фер цена, употреби „sajan“ (Булеленг!) и остави супер впечаток.',
          },
          {
            labelMk: 'Фала, само разгледувам.',
            idText: 'Maaf Bu, lihat-lihat saja dulu.',
            baliText: 'Ampura Bu, ningalin dogen malu.',
            quality: 'ok',
            feedbackMk: 'Сосема учтиво ако не сакаш да купиш.',
          },
        ],
      },
    ],
  },
  clothing: {
    title: 'Продавница за облека',
    emoji: '👕',
    badge: 'Големина & пробување',
    steps: [
      {
        sellerMk: 'Повели, бараш маица или саронг?',
        sellerId: 'Silakan, cari baju atau kain sarung?',
        sellerBali: 'Nunasang, ngalih baju napi kamen?',
        choices: [
          {
            labelMk: 'Дали имате поголема големина? (L/XL)',
            idText: 'Ada ukuran lebih besar? Ukuran XL?',
            baliText: 'Wenten ukuran sane agengan?',
            quality: 'best',
            feedbackMk: 'Многу корисно! Азиските броеви често се 1 број помали од македонските.',
          },
          {
            labelMk: 'Колку чини оваа боја?',
            idText: 'Yang warna ini berapa?',
            baliText: 'Ane warna ne kuda?',
            quality: 'ok',
            feedbackMk: 'Добро прашање за старт, ама провери ја и големината.',
          },
        ],
      },
      {
        sellerMk: 'Имаме! Дали сакаш да пробаш?',
        sellerId: 'Ada! Boleh dicoba di sana.',
        sellerBali: 'Wenten! Dados cobain drika.',
        choices: [
          {
            labelMk: 'Оваа ми е преголема, дали има M?',
            idText: 'Ini kebesaran, ada ukuran M?',
            baliText: 'Ne bes gede, ada ukuran M?',
            quality: 'best',
            feedbackMk: 'Супер! „kebesaran“ = преголемо, „kekecilan“ = премало, „pas“ = таман!',
          },
          {
            labelMk: 'Не знам, сеедно.',
            idText: 'Terserah saja.',
            baliText: 'Kewala gen.',
            quality: 'bad',
            feedbackMk: 'Малку пасивно — подобро кажи „pas“ или „kebesaran“.',
          },
        ],
      },
    ],
  },
};

export const ShopWarungRoleplayLab: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<ShopScenarioId>('pasar');
  const [stepIdx, setStepIdx] = useState(0);
  const [picked, setPicked] = useState<DialogueChoice | null>(null);
  const [score, setScore] = useState(0);

  const scenario = SHOP_SCENARIOS[scenarioId];
  const step = scenario.steps[stepIdx];
  const isLast = stepIdx >= scenario.steps.length - 1;

  const switchScenario = (id: ShopScenarioId) => {
    setScenarioId(id);
    setStepIdx(0);
    setPicked(null);
    setScore(0);
  };

  const handlePick = (c: DialogueChoice) => {
    if (picked) return;
    setPicked(c);
    if (c.quality === 'best') setScore((s) => s + 2);
    else if (c.quality === 'ok') setScore((s) => s + 1);
  };

  return (
    <LabShell
      badge="Чекор-по-чекор дијалог · Модул 5"
      title="Shop & Warung Roleplay"
      subtitle="Избери сценарио, одговори природно и добиј веднаш повратна информација за учтивост и пазарење."
      accentGradient="from-teal-500 to-emerald-600"
      icon={<ShoppingBag className="h-5 w-5" />}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(SHOP_SCENARIOS) as ShopScenarioId[]).map((id) => {
          const s = SHOP_SCENARIOS[id];
          const active = id === scenarioId;
          return (
            <button
              key={id}
              type="button"
              onClick={() => switchScenario(id)}
              className={`inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-bold transition ${
                active
                  ? 'border-teal-500 bg-teal-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <span>{s.emoji}</span>
              <span>{s.title}</span>
            </button>
          );
        })}
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="rounded-full bg-teal-100 px-3 py-1 font-bold text-teal-800 dark:bg-teal-900/50 dark:text-teal-300">
          {scenario.badge}
        </span>
        <span className="font-bold text-slate-600 dark:text-slate-300">
          Чекор {stepIdx + 1}/{scenario.steps.length} · Поени: {score}
        </span>
      </div>

      {/* Seller prompt */}
      <div className="mb-4 rounded-2xl border border-teal-200 bg-teal-50/60 p-4 dark:border-teal-900/50 dark:bg-teal-950/25">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            🗣️ Продавачот вели:
          </span>
          <SpeakButton text={step.sellerId} />
        </div>
        <div className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
          „{step.sellerId}“
        </div>
        <div className="mt-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
          Bali: „{step.sellerBali}“
        </div>
        <div className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
          МК: {step.sellerMk}
        </div>
      </div>

      {/* Choices */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {step.choices.map((c) => {
          const isPicked = picked?.idText === c.idText;
          return (
            <button
              key={c.idText}
              type="button"
              onClick={() => handlePick(c)}
              className={`rounded-2xl border p-3.5 text-left transition active:scale-[0.99] ${
                isPicked
                  ? c.quality === 'best'
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400/40 dark:bg-emerald-950/50'
                    : c.quality === 'ok'
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40'
                    : 'border-red-500 bg-red-50 dark:bg-red-950/40'
                  : 'border-slate-200 bg-white hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800/80'
              }`}
            >
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">{c.labelMk}</div>
              <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                {c.idText}
              </div>
              <div className="mt-0.5 text-xs font-medium text-sky-700 dark:text-sky-300">
                Bali: {c.baliText}
              </div>
            </button>
          );
        })}
      </div>

      {picked && (
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 text-xs sm:text-sm ${
            picked.quality === 'best'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              : picked.quality === 'ok'
              ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
              : 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200'
          }`}
        >
          <div className="flex items-start gap-2">
            {picked.quality === 'bad' ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{picked.feedbackMk}</span>
          </div>
          {!isLast ? (
            <button
              type="button"
              onClick={() => {
                setStepIdx((i) => i + 1);
                setPicked(null);
              }}
              className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
            >
              Следен чекор →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => switchScenario(scenarioId)}
              className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Повтори дијалог
            </button>
          )}
        </div>
      )}
    </LabShell>
  );
};

/* ============================================================================
 * 6. WARUNG ORDER BUILDER (`warung-order-builder`)
 * ============================================================================ */

const DISHES = [
  { id: 'babi-guling', mk: 'Babi Guling (печено прасе)', idName: 'Babi Guling', dps: 'Babi Guling', bul: 'Be Guling' },
  { id: 'nasi-campur', mk: 'Nasi Campur (мешан ориз)', idName: 'Nasi Campur', dps: 'Nasi Campur', bul: 'Nasi Campur' },
  { id: 'sate-lilit', mk: 'Sate Lilit (балиски ражничи)', idName: 'Sate Lilit', dps: 'Sate Lilit', bul: 'Sate Lilit' },
  { id: 'mie-goreng', mk: 'Mie Goreng (пржени нудли)', idName: 'Mie Goreng', dps: 'Mie Goreng', bul: 'Mie Goreng' },
];

const SPICE_LEVELS = [
  { lvl: 0, mk: 'Без луто (0/4)', id: 'tidak pedas sama sekali', dps: 'sing lalah pesan', bul: 'sing lalah sajan' },
  { lvl: 1, mk: 'Малку луто (1/4)', id: 'sedikit pedas saja', dps: 'lalah bedik gen', bul: 'lalah bedik dogen' },
  { lvl: 2, mk: 'Средно (2/4)', id: 'pedas sedang', dps: 'lalah sedeng', bul: 'lalah sedeng' },
  { lvl: 3, mk: 'Луто (3/4)', id: 'pedas', dps: 'lalah', bul: 'lalah' },
  { lvl: 4, mk: 'Локално оган! (4/4)', id: 'pedas banget!', dps: 'lalah pesan!', bul: 'lalah sajan!' },
];

const DRINKS = [
  { id: 'es-teh', mk: 'Леден чај', idName: 'Es Teh', bali: 'Es Teh' },
  { id: 'air', mk: 'Обична вода', idName: 'Air Putih', bali: 'Yeh Putih' },
  { id: 'bintang', mk: 'Bintang пиво', idName: 'Bir Bintang dingin', bali: 'Bir Bintang dingin' },
  { id: 'arak', mk: 'Arak Bali', idName: 'Arak Bali', bali: 'Arak Bali' },
  { id: 'tuak', mk: 'Tuak (палмино вино)', idName: 'Tuak Bali', bali: 'Tuak' },
];

export const WarungOrderBuilderLab: React.FC = () => {
  const [dishId, setDishId] = useState('babi-guling');
  const [spice, setSpice] = useState(1);
  const [drinkId, setDrinkId] = useState('es-teh');
  const [noIce, setNoIce] = useState(false);
  const [noSugar, setNoSugar] = useState(false);
  const [noPeanut, setNoPeanut] = useState(false);
  const [takeaway, setTakeaway] = useState(false);

  const dish = DISHES.find((d) => d.id === dishId)!;
  const sp = SPICE_LEVELS[spice];
  const drink = DRINKS.find((d) => d.id === drinkId)!;

  const extrasId: string[] = [];
  const extrasDps: string[] = [];
  const extrasBul: string[] = [];
  const extrasMk: string[] = [];

  if (noIce) {
    extrasId.push('tanpa es');
    extrasDps.push('sing nganggo es');
    extrasBul.push('sing nganggo es');
    extrasMk.push('без мраз');
  }
  if (noSugar) {
    extrasId.push('tanpa gula');
    extrasDps.push('sing nganggo gula');
    extrasBul.push('sing nganggo gula');
    extrasMk.push('без шеќер');
  }
  if (noPeanut) {
    extrasId.push('alergi kacang (tanpa kacang!)');
    extrasDps.push('sing dadi kacang!');
    extrasBul.push('sing dadi kacang!');
    extrasMk.push('алергија на кикирики!');
  }
  if (takeaway) {
    extrasId.push('bungkus bawa pulang');
    extrasDps.push('bungkus mulih');
    extrasBul.push('bungkus mulih');
    extrasMk.push('за носење');
  }

  const orderId = `Permisi Bu/Bli, pesan ${dish.idName} ${sp.id}, sama ${drink.idName}${
    extrasId.length ? `, ${extrasId.join(', ')}` : ''
  }. Terima kasih!`;

  const orderDps = `Permisi, tiang mesen ${dish.dps} ${sp.dps}, jak ${drink.bali}${
    extrasDps.length ? `, ${extrasDps.join(', ')}` : ''
  }. Suksma!`;

  const orderBul = `Permisi Bli/Bu, mesen ${dish.bul} ${sp.bul}, ajak ${drink.bali}${
    extrasBul.length ? `, ${extrasBul.join(', ')}` : ''
  }. Suksma sajan!`;

  const orderMk = `Еден ${dish.mk}, ${sp.mk.toLowerCase()}, и ${drink.mk.toLowerCase()}${
    extrasMk.length ? ` (${extrasMk.join(', ')})` : ''
  }. Фала!`;

  return (
    <LabShell
      badge="Генератор на нарачка · Модул 6"
      title="Warung Order Builder"
      subtitle="Склопи вистински балиски оброк и добиј готова картичка што можеш директно да ја прочиташ или покажеш во warung."
      accentGradient="from-orange-500 to-amber-600"
      icon={<Utensils className="h-5 w-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Јадење
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DISHES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDishId(d.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                    dishId === d.id
                      ? 'border-orange-500 bg-orange-50 text-orange-900 ring-2 ring-orange-400/40 dark:bg-orange-950/60 dark:text-orange-100'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {d.mk}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-orange-500" /> 2. Лутина (Level {spice}/4)
              </span>
              <span className="text-orange-700 dark:text-orange-300">{sp.mk}</span>
            </div>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={spice}
              onChange={(e) => setSpice(Number(e.target.value))}
              aria-label="Ниво на лутина"
              className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-orange-200 accent-orange-600 dark:bg-orange-900"
            />
          </div>

          <div>
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              3. Пијалак
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DRINKS.map((dr) => (
                <button
                  key={dr.id}
                  type="button"
                  onClick={() => setDrinkId(dr.id)}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                    drinkId === dr.id
                      ? 'border-amber-500 bg-amber-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {dr.mk}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              4. Посебни барања
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Без мраз', val: noIce, set: setNoIce },
                { label: 'Без шеќер', val: noSugar, set: setNoSugar },
                { label: '⚠️ Алергија кикирики', val: noPeanut, set: setNoPeanut },
                { label: 'За носење (bungkus)', val: takeaway, set: setTakeaway },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => t.set(!t.val)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    t.val
                      ? 'border-orange-500 bg-orange-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {t.val ? '✓ ' : ''}
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Order Card */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-orange-300 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4 dark:border-orange-800 dark:from-slate-900 dark:via-slate-900 dark:to-orange-950/30">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                📋 Готова нарачка (покажи во warung)
              </span>
              <CopyButton text={orderId} />
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl border border-amber-200 bg-white p-3 dark:border-amber-900/60 dark:bg-slate-800/80">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-400">
                    Bahasa Indonesia
                  </span>
                  <SpeakButton text={orderId} />
                </div>
                <p className="text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                  {orderId}
                </p>
              </div>

              <div className="rounded-xl border border-sky-200 bg-white p-3 dark:border-sky-900/60 dark:bg-slate-800/80">
                <span className="text-[10px] font-bold uppercase text-sky-700 dark:text-sky-400">
                  Basa Bali · Денпасар
                </span>
                <p className="mt-0.5 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                  {orderDps}
                </p>
              </div>

              <div className="rounded-xl border border-fuchsia-200 bg-white p-3 dark:border-fuchsia-900/60 dark:bg-slate-800/80">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-fuchsia-700 dark:text-fuchsia-400">
                  <MapPin className="h-3 w-3" /> Basa Bali · Булеленг (Север)
                </span>
                <p className="mt-0.5 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                  {orderBul}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-orange-100/80 px-3 py-2 text-xs text-orange-950 dark:bg-orange-950/60 dark:text-orange-200">
            <strong>МК:</strong> {orderMk}
          </div>
        </div>
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 7. SENTENCE BRIDGE LAB (`sentence-bridge-lab`)
 * ============================================================================ */

const SUBJECTS = [
  { id: 'saya', mk: 'Јас', idT: 'Saya', dps: 'Tiang', bul: 'Wake' },
  { id: 'kamu', mk: 'Ти', idT: 'Kamu', dps: 'Cai / Ragane', bul: 'Ci / Nyai' },
  { id: 'kami', mk: 'Ние', idT: 'Kita', dps: 'Iraga', bul: 'Iraga' },
  { id: 'dia', mk: 'Тој/Таа', idT: 'Dia', dps: 'Ia', bul: 'Ia' },
];

const MARKERS = [
  { id: 'none', mk: '(сега)', idT: '', dps: '', bul: '' },
  { id: 'sudah', mk: 'веќе', idT: 'sudah', dps: 'suba', bul: 'suba' },
  { id: 'mau', mk: 'сакам', idT: 'mau', dps: 'dot', bul: 'dot' },
  { id: 'belum', mk: 'уште не', idT: 'belum', dps: 'konden', bul: 'konden' },
  { id: 'tidak', mk: 'не', idT: 'tidak', dps: 'sing', bul: 'sing' },
];

const VERBS = [
  { id: 'makan', mk: 'јадам', idT: 'makan', dps: 'makan', bul: 'makan' },
  { id: 'minum', mk: 'пијам', idT: 'minum', dps: 'nginem', bul: 'nginem' },
  { id: 'beli', mk: 'купувам', idT: 'beli', dps: 'meli', bul: 'meli' },
  { id: 'pergi', mk: 'одам во', idT: 'pergi ke', dps: 'luas ke', bul: 'luas ke' },
];

const OBJECTS = [
  { id: 'nasi', mk: 'ориз', idT: 'nasi', dps: 'nasi', bul: 'nasi' },
  { id: 'kopi', mk: 'балиско кафе', idT: 'kopi Bali', dps: 'kopi Bali', bul: 'kopi Bali' },
  { id: 'pantai', mk: 'плажа', idT: 'pantai', dps: 'pasih', bul: 'pasih' },
  { id: 'buleleng', mk: 'Булеленг', idT: 'Buleleng', dps: 'Buleleng', bul: 'Buleleng' },
];

export const SentenceBridgeLab: React.FC = () => {
  const [sIdx, setSIdx] = useState(0);
  const [mIdx, setMIdx] = useState(1);
  const [vIdx, setVIdx] = useState(0);
  const [oIdx, setOIdx] = useState(0);
  const [isQ, setIsQ] = useState(false);
  const { prefs } = useCourse();

  const subj = SUBJECTS[sIdx];
  const mark = MARKERS[mIdx];
  const verb = VERBS[vIdx];
  const obj = OBJECTS[oIdx];

  const joinParts = (parts: string[]) => parts.filter(Boolean).join(' ') + (isQ ? '?' : '.');
  const idSentence = joinParts([subj.idT, mark.idT, verb.idT, obj.idT]);
  const dpsSentence = joinParts([subj.dps, mark.dps, verb.dps, obj.dps]);
  const bulSentence = joinParts([subj.bul, mark.bul, verb.bul, obj.bul]);
  const mkSentence = `${subj.mk} ${mark.id !== 'none' ? mark.mk + ' ' : ''}${verb.mk} ${obj.mk}${isQ ? '?' : '.'}`;

  return (
    <LabShell
      badge="Граматички мост · Модул 7"
      title="Sentence Bridge Lab: Без родови и без конјугација!"
      subtitle="Допри зборчиња за да составиш реченица — види колку е лесен редот на зборови во Bahasa Indonesia и Basa Bali."
      accentGradient="from-indigo-500 to-violet-600"
      icon={<GitBranch className="h-5 w-5" />}
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {[
          { label: '1. Подмет', list: SUBJECTS, idx: sIdx, set: setSIdx },
          { label: '2. Време / Негација', list: MARKERS, idx: mIdx, set: setMIdx },
          { label: '3. Глагол (ист за сите!)', list: VERBS, idx: vIdx, set: setVIdx },
          { label: '4. Предмет / Место', list: OBJECTS, idx: oIdx, set: setOIdx },
        ].map((group) => (
          <div
            key={group.label}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/50"
          >
            <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {group.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.list.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => group.set(i)}
                  className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    group.idx === i
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-indigo-50 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {item.mk}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIsQ((q) => !q)}
          className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
            isQ
              ? 'border-violet-500 bg-violet-600 text-white'
              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {isQ ? '❓ Прашална форма (интонација ↑)' : '➕ Претвори во прашање (?)'}
        </button>
        <span className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
          ✨ Истиот глагол за „јас, ти, ние, вчера и утре“!
        </span>
      </div>

      <div className="mt-4">
        <LangPairCard
          mk={`МК: ${mkSentence}`}
          idText={idSentence}
          baliDenpasar={dpsSentence}
          baliBuleleng={bulSentence}
          register={subj.id === 'kamu' ? 'kepara' : 'universal'}
          noteMk={
            prefs.showDialectNotes
              ? 'Забележи: во Булеленг „Wake/Ci“ се другарски; со родителите користи „Tiang“ и учтиво „Pak/Bu“!'
              : undefined
          }
        />
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 8. BALI COMPASS & SCOOTER LAB (`bali-compass-scooter-lab`)
 * ============================================================================ */

const SCOOTER_CARDS = [
  {
    mk: 'Дупната ми е гумата / каде има вулканизер?',
    id: 'Ban saya bocor. Di mana tambal ban?',
    idPh: 'бан СА-ја БО-чор. ди МА-на ТАМ-бал бан?',
    bali: 'Ban tiange bocor. Dija ada tambal ban?',
    reg: 'universal' as const,
  },
  {
    mk: 'Наполни до горе, Pertamax молам.',
    id: 'Isi penuh ya, Pertamax.',
    idPh: 'И-си пъ-НУХ ја, пър-ТА-макс.',
    bali: 'Isi full nah, Pertamax.',
    reg: 'universal' as const,
  },
  {
    mk: 'Еве ги документите од скутерот (STNK) и возачка.',
    id: 'Ini STNK dan SIM saya, Pak.',
    idPh: 'И-ни ес-те-ен-КА дан СИМ СА-ја, Пак.',
    bali: 'Niki STNK lan SIM tiange, Pak.',
    reg: 'alus' as const,
  },
  {
    mk: 'Паркинг чувар (секогаш имај ситни 2.000 Rp!)',
    id: 'Ini uang parkirnya, Pak. Terima kasih.',
    idPh: 'И-ни У-анг пар-КИР-ња, Пак.',
    bali: 'Niki pipis parkirne, Pak. Suksma.',
    reg: 'universal' as const,
  },
];

export const BaliCompassScooterLab: React.FC = () => {
  const [region, setRegion] = useState<'buleleng' | 'denpasar'>('buleleng');
  const [cardIdx, setCardIdx] = useState(0);

  // In Buleleng (North Bali), mountains are SOUTH (kaja = DOWN on map), sea is NORTH (kelod = UP).
  // In Denpasar (South Bali), mountains are NORTH (kaja = UP on map), sea is SOUTH (kelod = DOWN).
  const isBuleleng = region === 'buleleng';
  const topLabel = isBuleleng ? 'KELOD (Север · Море 🌊)' : 'KAJA (Север · Планина 🌋)';
  const bottomLabel = isBuleleng ? 'KAJA (Југ · Планина 🌋)' : 'KELOD (Југ · Море 🌊)';
  const card = SCOOTER_CARDS[cardIdx];

  return (
    <LabShell
      badge="Балиски компас & скутер · Модул 8"
      title="Bali Compass Flip & Scooter Trouble Card"
      subtitle="Префрли меѓу Булеленг и Денпасар и гледај како „KAJA“ буквално се врти наопаку! Плус брзи фрази за скутер."
      accentGradient="from-blue-500 to-indigo-600"
      icon={<Compass className="h-5 w-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Compass Flip */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/25">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
              Каде се наоѓаш сега?
            </span>
            <div className="inline-flex rounded-xl bg-white p-1 shadow-sm dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setRegion('buleleng')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  isBuleleng ? 'bg-fuchsia-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                📍 Buleleng
              </button>
              <button
                type="button"
                onClick={() => setRegion('denpasar')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  !isBuleleng ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Denpasar
              </button>
            </div>
          </div>

          {/* Visual Compass Grid */}
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
            <div
              className={`w-full rounded-xl px-3 py-2 text-center text-xs font-extrabold transition ${
                isBuleleng
                  ? 'bg-cyan-100 text-cyan-900 dark:bg-cyan-900/50 dark:text-cyan-200'
                  : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
              }`}
            >
              ↑ {topLabel}
            </div>
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex-1 rounded-xl bg-slate-100 px-2 py-2 text-center text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                ← KAUH<br />(Запад)
              </div>
              <div
                className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-4 text-xs font-black transition ${
                  isBuleleng
                    ? 'border-fuchsia-500 bg-fuchsia-50 text-fuchsia-800 dark:bg-fuchsia-950/60 dark:text-fuchsia-200'
                    : 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-200'
                }`}
              >
                <Compass className={`h-6 w-6 transition-transform duration-500 ${isBuleleng ? 'rotate-180' : ''}`} />
                <span className="text-[9px]">KAJA</span>
              </div>
              <div className="flex-1 rounded-xl bg-slate-100 px-2 py-2 text-center text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                KANGIN →<br />(Исток)
              </div>
            </div>
            <div
              className={`w-full rounded-xl px-3 py-2 text-center text-xs font-extrabold transition ${
                isBuleleng
                  ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                  : 'bg-cyan-100 text-cyan-900 dark:bg-cyan-900/50 dark:text-cyan-200'
              }`}
            >
              ↓ {bottomLabel}
            </div>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong>Златно правило:</strong> <span className="font-bold">kaja</span> секогаш покажува кон планината (Gunung Agung), а{' '}
            <span className="font-bold">kelod</span> кон морето! Затоа во <strong>Булеленг (Север)</strong>, kaja = <strong>ЈУГ</strong>!
          </p>
        </div>

        {/* Scooter Trouble Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <Wrench className="h-3.5 w-3.5 text-blue-600" />
              Итна картичка за скутер
            </div>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {['Гуми', 'Pertamax', 'STNK', 'Паркинг 2k'].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setCardIdx(i)}
                  className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    cardIdx === i
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-blue-50 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <LangPairCard
              mk={card.mk}
              idText={card.id}
              idPhonetic={card.idPh}
              baliDenpasar={card.bali}
              register={card.reg}
              compact
            />
          </div>

          <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            <RegisterBadge register="universal" compact /> Секогаш имај неколку ситни банкноти од <strong>Rp 2.000</strong> за <em>tukang parkir</em>!
          </div>
        </div>
      </div>
    </LabShell>
  );
};
