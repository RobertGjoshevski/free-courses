import React, { useState, useMemo } from 'react';
import {
  AudioLines,
  ShieldCheck,
  AlertTriangle,
  Users,
  Banknote,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import { useCourse } from '../../context/CourseContext';
import { LabShell, SpeakButton, LangPairCard, RegisterBadge, DialectPill } from './labShared';
import type { SpeechRegister } from '../../types/course';

/* ============================================================================
 * 1. SOUND & DIALECT STUDIO (`sound-dialect-studio`)
 * ============================================================================ */

interface SoundPadItem {
  id: string;
  symbol: string;
  title: string;
  mkApprox: string;
  group: 'consonant' | 'vowel' | 'dialect';
  ruleMk: string;
  idWord: string;
  idPhonetic: string;
  denpasarWord: string;
  denpasarPhonetic: string;
  bulelengWord: string;
  bulelengPhonetic: string;
  meaningMk: string;
  tipMk: string;
}

const SOUND_PADS: SoundPadItem[] = [
  {
    id: 'c',
    symbol: 'c',
    title: 'Буква C → Ч',
    mkApprox: 'секогаш како „Ч“ (чаша)',
    group: 'consonant',
    ruleMk: 'Никогаш не е „Ц“ ниту „К“! И во индонезиски и во балиски секогаш се чита чисто македонско „Ч“.',
    idWord: 'cantik',
    idPhonetic: 'ЧАН-тик',
    denpasarWord: 'cacing / cerik',
    denpasarPhonetic: 'ЧА-чинг / че-РИК',
    bulelengWord: 'cai / cerik',
    bulelengPhonetic: 'ЧА-и / че-РИК',
    meaningMk: 'убава (ID) · мал / ти (Bali)',
    tipMk: 'Не вели „Цантик“ — звучи смешно! Секогаш „ЧАН-тик“.',
  },
  {
    id: 'j',
    symbol: 'j',
    title: 'Буква J → Џ',
    mkApprox: 'секогаш како „Џ“ (џем)',
    group: 'consonant',
    ruleMk: 'Никогаш не е „Ј“! За македонско „Ј“ се користи буквата „y“.',
    idWord: 'jalan-jalan',
    idPhonetic: 'ЏА-лан ЏА-лан',
    denpasarWord: 'jegeg',
    denpasarPhonetic: 'џе-ГЕГ',
    bulelengWord: 'jaen sajan',
    bulelengPhonetic: 'ЏА-ен СА-џан',
    meaningMk: 'шетање (ID) · убава / многу вкусно (Bali)',
    tipMk: '„Jegeg“ (убава девојка) се чита „џе-ГЕГ“, не „јегег“!',
  },
  {
    id: 'ny',
    symbol: 'ny',
    title: 'Група NY → Њ',
    mkApprox: 'точен еквивалент на „Њ“ (коњ)',
    group: 'consonant',
    ruleMk: 'Супер лесно за Македонци! Како нашето Њ во „коњ“, „њива“ и „Бања“.',
    idWord: 'nyaman',
    idPhonetic: 'ЊА-ман',
    denpasarWord: 'nyame',
    denpasarPhonetic: 'ЊА-ме',
    bulelengWord: 'nyai',
    bulelengPhonetic: 'ЊА-и',
    meaningMk: 'удобно (ID) · роднина / ти за женско (Bali)',
    tipMk: 'Името „Nyoman“ се чита „ЊО-ман“.',
  },
  {
    id: 'ng',
    symbol: 'ng',
    title: 'Група NG → НГ (носно)',
    mkApprox: 'споено носно „н(г)“ без тврдо Г',
    group: 'consonant',
    ruleMk: 'На крај на збор и пред самогласка, „ng“ е мек носен звук (како англиско sing). „ngg“ има тврдо Г!',
    idWord: 'ngopi dulu',
    idPhonetic: 'НГО-пи ДУ-лу',
    denpasarWord: 'ngajeng',
    denpasarPhonetic: 'НГА-џенг',
    bulelengWord: 'ngalih demen',
    bulelengPhonetic: 'НГА-лих ДЕ-мен',
    meaningMk: 'на кафе (ID) · јадење / барање радост (Bali)',
    tipMk: 'Вежбај: „ng“ = пеење (sing), „ngg“ = сингел (sing-ga).',
  },
  {
    id: 'e',
    symbol: 'e',
    title: 'Буква E (двојна)',
    mkApprox: '„Ъ/ə“ (краток темнен звук) или „Е“',
    group: 'vowel',
    ruleMk: 'Во пишувањето нема акцент, но „e“ е или темно „ə“ (како втората буква во „мрзлив“ / темниот шва звук) или јасно „е“.',
    idWord: 'besar / enak',
    idPhonetic: 'бъ-САР / Е-нак',
    denpasarWord: 'bener / gede',
    denpasarPhonetic: 'бъ-НЕР / гъ-ДЕ',
    bulelengWord: 'bener / kenken',
    bulelengPhonetic: 'бъ-НЕР / кен-КЕН',
    meaningMk: 'голем / вкусно · точно / како',
    tipMk: '„Terima kasih“ = „тър-и-МА КА-си“ (брзо, без нагласено „е“).',
  },
  {
    id: 'final-a',
    symbol: '-a → ə',
    title: 'Крајно -A (Денпасар vs Булеленг)',
    mkApprox: 'Денпасар: „-Ъ“ · Булеленг: чисто „-А“!',
    group: 'dialect',
    ruleMk: 'Најпознатата разлика во цел Бали! Во Југ (Денпасар/Убуд) крајното „-a“ звучи придушено како „ə/ъ“. Во Север (Булеленг/Сингараџа) звучи чисто и отворено „-а“!',
    idWord: 'apa kabar',
    idPhonetic: 'а-ПА ка-БАР',
    denpasarWord: 'apa / tiang / suba',
    denpasarPhonetic: 'А-пъ / ТИ-анг / СУ-бъ',
    bulelengWord: 'apa / wake / suba',
    bulelengPhonetic: 'А-па / ВА-ке / СУ-ба',
    meaningMk: 'што / јас / веќе',
    tipMk: 'Ако кажеш чисто „-а“ во Булеленг, веднаш ќе те сакаат — звучиш како локален од Север!',
  },
  {
    id: 'k-glottal',
    symbol: '-k',
    title: 'Тивко крајно -K',
    mkApprox: 'прекинато „к“ во грлото',
    group: 'consonant',
    ruleMk: 'На крај на збор не се испушта силно „КХ“ како во македонски — само се „запира“ воздухот в грло.',
    idWord: 'enak / tidak',
    idPhonetic: 'Е-на(к) / ТИ-да(к)',
    denpasarWord: 'bapak / nak',
    denpasarPhonetic: 'БА-па(к) / на(к)',
    bulelengWord: 'pake / jelek',
    bulelengPhonetic: 'ПА-ке / џе-ЛЕ(к)',
    meaningMk: 'вкусно / не · татко / човек',
    tipMk: 'Запри го „k“ меко — така звучиш природно и опуштено.',
  },
  {
    id: 'r',
    symbol: 'r',
    title: 'Буква R (македонско Р)',
    mkApprox: 'чисто тркалено „Р“!',
    group: 'vowel',
    ruleMk: 'Одлично за Македонци: „r“ е речиси идентично на нашето Р. Американците се мачат, ние не!',
    idWord: 'rumah / murah',
    idPhonetic: 'РУ-мах / МУ-рах',
    denpasarWord: 'raga / rara',
    denpasarPhonetic: 'РА-га / РА-ра',
    bulelengWord: 'ruwet / kereng',
    bulelengPhonetic: 'РУ-вет / КЕ-ренг',
    meaningMk: 'куќа / евтино · тело / силно',
    tipMk: 'Кажи го јасно и ритмички, без англиски акцент.',
  },
];

const DIALECT_COMPARE_ROWS = [
  { mk: 'многу (најчестиот знак на Север!)', id: 'banget / sekali', dps: 'pesan', dpsPh: 'ПЪ-сан', bul: 'sajan', bulPh: 'СА-џан' },
  { mk: 'веќе (завршено)', id: 'sudah', dps: 'suba', dpsPh: 'СУ-бъ', bul: 'suba', bulPh: 'СУ-ба' },
  { mk: 'што? / нема што', id: 'apa / tidak ada', dps: 'apa / sing ada', dpsPh: 'А-пъ / синг А-дъ', bul: 'apa / sing ada', bulPh: 'А-па / синг А-да' },
  { mk: 'немој!', id: 'jangan', dps: 'eda', dpsPh: 'Ъ-дъ', bul: 'de', bulPh: 'де' },
  { mk: 'јас ↔ ти (другарски)', id: 'aku ↔ kamu', dps: 'cang ↔ ci', dpsPh: 'чанг ↔ чи', bul: 'wake ↔ ci', bulPh: 'ВА-ке ↔ чи' },
  { mk: 'нема гајле / не е важно', id: 'tidak apa-apa', dps: 'sing kenapi', dpsPh: 'синг къ-НА-пи', bul: 'sing kenken', bulPh: 'синг КЕН-кен' },
];

export const SoundDialectStudioLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('final-a');
  const [regionFocus, setRegionFocus] = useState<'compare' | 'buleleng' | 'denpasar'>('compare');
  const { prefs } = useCourse();

  const current = SOUND_PADS.find((s) => s.id === selectedId) ?? SOUND_PADS[0];

  return (
    <LabShell
      badge="Интерактивно студио · Модул 1"
      title="Sound & Dialect Studio: Денпасар vs. Булеленг"
      subtitle="Допри звук или буква за да го слушнеш индонезискиот изговор и да ја видиш точната разлика меѓу јужен (Denpasar -a→ə) и северен (Buleleng чисто -a) Бали."
      accentGradient="from-sky-500 to-cyan-600"
      icon={<AudioLines className="h-5 w-5" />}
    >
      {/* Sound Pad Grid */}
      <div className="mb-4 flex flex-wrap gap-2">
        {SOUND_PADS.map((pad) => {
          const active = pad.id === selectedId;
          return (
            <button
              key={pad.id}
              type="button"
              onClick={() => setSelectedId(pad.id)}
              className={`flex min-w-[74px] flex-col items-center rounded-2xl border px-3 py-2.5 text-center transition active:scale-95 ${
                active
                  ? 'border-sky-500 bg-sky-50 text-sky-900 shadow-sm ring-2 ring-sky-400/40 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono text-lg font-black leading-none">{pad.symbol}</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wide opacity-75">
                {pad.group === 'dialect' ? 'Дијалект' : pad.group === 'vowel' ? 'Самогл.' : 'Согл.'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Sound Inspector */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-sky-600 px-2.5 py-1 font-mono text-base font-black text-white">
                {current.symbol}
              </span>
              <h4 className="font-display text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                {current.title}
              </h4>
            </div>
            <p className="mt-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
              Македонски клуч: {current.mkApprox}
            </p>
          </div>
          <SpeakButton text={current.idWord} label="Слушни ID" size="md" />
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {current.ruleMk}
        </p>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-amber-200 bg-white p-3.5 dark:border-amber-900/60 dark:bg-slate-900">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Bahasa Indonesia
              </span>
              <SpeakButton text={current.idWord} />
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white">
              {current.idWord}
            </div>
            {prefs.showPhonetic && (
              <div className="mt-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                /{current.idPhonetic}/
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-sky-200 bg-white p-3.5 dark:border-sky-900/60 dark:bg-slate-900">
            <div className="mb-1">
              <DialectPill region="denpasar" />
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white">
              {current.denpasarWord}
            </div>
            {prefs.showPhonetic && (
              <div className="mt-0.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
                /{current.denpasarPhonetic}/
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-fuchsia-200 bg-white p-3.5 dark:border-fuchsia-900/60 dark:bg-slate-900">
            <div className="mb-1">
              <DialectPill region="buleleng" />
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white">
              {current.bulelengWord}
            </div>
            {prefs.showPhonetic && (
              <div className="mt-0.5 text-xs font-semibold text-fuchsia-700 dark:text-fuchsia-300">
                /{current.bulelengPhonetic}/
              </div>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sky-100/70 px-3.5 py-2.5 text-xs text-sky-900 dark:bg-sky-950/60 dark:text-sky-200">
          <span>
            <strong>Значење:</strong> {current.meaningMk}
          </span>
          <span>
            <strong>Совет:</strong> {current.tipMk}
          </span>
        </div>
      </div>

      {/* Live Region Switch Comparison */}
      <div className="mt-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-sm font-extrabold text-slate-900 dark:text-white">
            Споредба во живо: Denpasar (-a → ə) vs. Buleleng (чисто -a)
          </h4>
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            {(
              [
                { k: 'compare', label: 'Спореди' },
                { k: 'denpasar', label: 'Denpasar' },
                { k: 'buleleng', label: '📍 Buleleng' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.k}
                type="button"
                onClick={() => setRegionFocus(opt.k)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  regionFocus === opt.k
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {DIALECT_COMPARE_ROWS.map((row) => (
            <div
              key={row.mk}
              className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/70"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{row.mk}</span>
                <SpeakButton text={row.id} />
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {(regionFocus === 'compare' || regionFocus === 'denpasar') && (
                  <div className="flex-1 min-w-[120px] rounded-xl bg-sky-50 px-2.5 py-1.5 dark:bg-sky-950/50">
                    <span className="block text-[10px] font-bold text-sky-700 dark:text-sky-400">
                      Денпасар
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{row.dps}</span>
                    {prefs.showPhonetic && (
                      <span className="ml-1 text-[11px] text-sky-700/80 dark:text-sky-300/80">
                        /{row.dpsPh}/
                      </span>
                    )}
                  </div>
                )}
                {(regionFocus === 'compare' || regionFocus === 'buleleng') && (
                  <div className="flex-1 min-w-[120px] rounded-xl bg-fuchsia-50 px-2.5 py-1.5 dark:bg-fuchsia-950/50">
                    <span className="block text-[10px] font-bold text-fuchsia-700 dark:text-fuchsia-400">
                      📍 Булеленг
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{row.bul}</span>
                    {prefs.showPhonetic && (
                      <span className="ml-1 text-[11px] text-fuchsia-700/80 dark:text-fuchsia-300/80">
                        /{row.bulPh}/
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 2. REGISTER & POLITENESS LAB (`register-politeness-lab`)
 * ============================================================================ */

type PersonId = 'dad' | 'grandma' | 'girlfriend' | 'vendor' | 'friend';
type SituationId = 'greet' | 'ask-eat' | 'thank' | 'sorry' | 'no-thanks';

const PEOPLE: { id: PersonId; label: string; emoji: string; defaultReg: SpeechRegister; noteMk: string }[] = [
  { id: 'dad', label: 'Татко на девојката', emoji: '👨', defaultReg: 'alus', noteMk: 'Секогаш Alus или учтив Bahasa Indonesia!' },
  { id: 'grandma', label: 'Баба / Постара тетка', emoji: '👵', defaultReg: 'alus', noteMk: 'Насмевка, блага почит и Alus / Om Swastyastu.' },
  { id: 'girlfriend', label: 'Девојката', emoji: '💕', defaultReg: 'kepara', noteMk: 'Топло, опуштено — мешај ID, Kepara и сладок Buleleng шмек!' },
  { id: 'vendor', label: 'Продавач на пазар', emoji: '🧺', defaultReg: 'universal', noteMk: 'Учтив ID + пар балиски зборови носат најдобра цена.' },
  { id: 'friend', label: 'Другар од Булеленг', emoji: '🤙', defaultReg: 'slang', noteMk: 'Овде wake / ci / banyol поминуваат со смеа!' },
];

const SITUATIONS: { id: SituationId; label: string }[] = [
  { id: 'greet', label: 'Поздрав' },
  { id: 'ask-eat', label: 'Јадење' },
  { id: 'thank', label: 'Благодарност' },
  { id: 'sorry', label: 'Извинување' },
  { id: 'no-thanks', label: 'Учтиво „Не, фала“' },
];

interface RegResult {
  safeId: string;
  idPh: string;
  bali: string;
  baliPh: string;
  buleleng?: string;
  register: SpeechRegister;
  whyMk: string;
  mistakeWord: string;
  mistakeWhyMk: string;
}

const REG_MATRIX: Record<PersonId, Record<SituationId, RegResult>> = {
  dad: {
    greet: {
      safeId: 'Selamat sore, Pak. Apa kabar?',
      idPh: 'съ-ЛА-мат СО-ре, Пак. А-па КА-бар?',
      bali: 'Om Swastyastu, Pak. Punapi gatra?',
      baliPh: 'Ом Свас-тјас-ТУ, Пак. Пу-НА-пи ГА-тра?',
      register: 'alus',
      whyMk: 'Го ословуваш со Pak (татко/господин) и користиш чист Alus балиски. Одличен прв впечаток!',
      mistakeWord: '„Kenken, ci?“ / „Cang dateng!“',
      mistakeWhyMk: 'Огромна грешка! „ci“ и „cang“ се за врсници или караница — пред татко и звучи безобразно.',
    },
    'ask-eat': {
      safeId: 'Sudah makan, Pak?',
      idPh: 'СУ-дах МА-кан, Пак?',
      bali: 'Sampun ngajeng, Pak?',
      baliPh: 'САМ-пун НГА-џенг, Пак?',
      register: 'alus',
      whyMk: 'Глаголот „ngajeng“ е учтивиот Alus израз за јадење — многу попочитувано од обичното „makan/neda“.',
      mistakeWord: '„Suba madaar, ci?“',
      mistakeWhyMk: '„madaar“ (а особено „ngamah“!) е прегрубо за постар човек — користи исклучиво „ngajeng“.',
    },
    thank: {
      safeId: 'Terima kasih banyak, Pak.',
      idPh: 'тър-и-МА КА-си БА-њак, Пак.',
      bali: 'Suksma pisan, Pak.',
      baliPh: 'СУКС-ма ПИ-сан, Пак.',
      register: 'alus',
      whyMk: '„Suksma pisan“ значи „многу Ви благодарам“ во учтив тон.',
      mistakeWord: '„Makasih bro / sip lah“',
      mistakeWhyMk: 'Премногу улично за родител на девојката. Сочувај го „bro“ за другарите!',
    },
    sorry: {
      safeId: 'Mohon maaf, Pak. Saya tidak sengaja.',
      idPh: 'мо-ХОН МА-аф, Пак. СА-ја ТИ-да(к) съ-НГА-џа.',
      bali: 'Ampura pisan, Pak. Tiang nunas ampura.',
      baliPh: 'АМ-пу-ра ПИ-сан, Пак. ТИ-анг НУ-нас АМ-пу-ра.',
      register: 'alus',
      whyMk: '„Ampura“ е клучниот балиски збор за почит и извинување кон постари.',
      mistakeWord: '„Sori ya / santai aja“',
      mistakeWhyMk: 'Звучи несериозно и без почит пред семејството.',
    },
    'no-thanks': {
      safeId: 'Tidak apa-apa, Pak. Terima kasih.',
      idPh: 'ТИ-да(к) а-ПА а-ПА, Пак. тър-и-МА КА-си.',
      bali: 'Ten kenapi, Pak. Suksma.',
      baliPh: 'тен къ-НА-пи, Пак. СУКС-ма.',
      register: 'alus',
      whyMk: 'Со насмевка и десна рака на гради — најкултурното одбивање во Бали.',
      mistakeWord: '„Sing nyak!“ / „Ogah!“',
      mistakeWhyMk: 'Звучи тврдо, арогантно и одбивачки.',
    },
  },
  grandma: {
    greet: {
      safeId: 'Selamat pagi, Bu / Nenek. Sehat selalu?',
      idPh: 'съ-ЛА-мат ПА-ги, Бу. СЕ-хат съ-ЛА-лу?',
      bali: 'Om Swastyastu, Dadong. Kenak?',
      baliPh: 'Ом Свас-тјас-ТУ, ДА-донг. КЕ-нак?',
      register: 'alus',
      whyMk: '„Dadong“ е баба, а „Kenak?“ е учтивото прашање „Дали сте добро/здрави?“.',
      mistakeWord: '„Woy, Dong!“',
      mistakeWhyMk: 'Никогаш „woy“ кон постар — веднаш изгледаш невоспитан.',
    },
    'ask-eat': {
      safeId: 'Nenek sudah makan?',
      idPh: 'НЕ-не(к) СУ-дах МА-кан?',
      bali: 'Dadong sampun ngajeng?',
      baliPh: 'ДА-донг САМ-пун НГА-џенг?',
      register: 'alus',
      whyMk: 'Прашувањето „Дали јадевте?“ е балиски начин да кажеш „Мило ми е што ве гледам“.',
      mistakeWord: '„Suba ngamah?“',
      mistakeWhyMk: '„Ngamah“ е kasar (се користи за животни или караница)!',
    },
    thank: {
      safeId: 'Terima kasih banyak, Nenek.',
      idPh: 'тър-и-МА КА-си БА-њак, НЕ-не(к).',
      bali: 'Suksma banget, Dadong.',
      baliPh: 'СУКС-ма БА-нгет, ДА-донг.',
      register: 'alus',
      whyMk: 'Топло, природно и со почит.',
      mistakeWord: '„Suksma, ci“',
      mistakeWhyMk: '„ci“ е само за врсници — со баба е табу.',
    },
    sorry: {
      safeId: 'Maaf ya, Nenek. Permisi.',
      idPh: 'МА-аф ја, НЕ-не(к). пър-МИ-си.',
      bali: 'Ampura, Dadong. Tabé / Permisi.',
      baliPh: 'АМ-пу-ра, ДА-донг.',
      register: 'alus',
      whyMk: 'Кога поминуваш пред постар човек, поднаведни се малку и кажи „Permisi“!',
      mistakeWord: 'Поминување без збор пред лицето',
      mistakeWhyMk: 'Во балиската култура тоа е некултурно — секогаш кажи „Permisi“.',
    },
    'no-thanks': {
      safeId: 'Sudah kenyang, terima kasih Nenek.',
      idPh: 'СУ-дах къ-ЊАНГ, тър-и-МА КА-си.',
      bali: 'Sampun wareg, suksma Dadong.',
      baliPh: 'САМ-пун ВА-рег, СУКС-ма ДА-донг.',
      register: 'alus',
      whyMk: 'Бабите сакаат да те нахранат — ако кажеш дека си сит („wareg“) со насмевка, ќе ја испочитуваш.',
      mistakeWord: '„Sing demen!“',
      mistakeWhyMk: '„Не ми се допаѓа!“ ќе ја навреди домаќинката.',
    },
  },
  girlfriend: {
    greet: {
      safeId: 'Hai sayang, lagi ngapain?',
      idPh: 'хај СА-јанг, ЛА-ги нга-ПА-ин?',
      bali: 'Halo jegeg, lagi ngudiang?',
      baliPh: 'ХА-ло џе-ГЕГ, ЛА-ги НГУ-ди-анг?',
      buleleng: 'Halo nyai jegeg, ngudiang?',
      register: 'kepara',
      whyMk: '„Jegeg“ (убава девојка) на балиски секогаш топи срце. „Lagi ngudiang?“ = „Што правиш сега?“',
      mistakeWord: '„Selamat siang, Nona“',
      mistakeWhyMk: 'Премногу формално — звучи како банкарски службеник, не како дечко!',
    },
    'ask-eat': {
      safeId: 'Sayang udah makan belum?',
      idPh: 'СА-јанг У-дах МА-кан бъ-ЛУМ?',
      bali: 'Suba makan, jegeg?',
      baliPh: 'СУ-ба МА-кан, џе-ГЕГ?',
      buleleng: 'Suba makan, nyai?',
      register: 'kepara',
      whyMk: 'Класично романтично прашање во Индонезија и Бали — покажува грижа!',
      mistakeWord: '„Buruan makan!“ (наредбено)',
      mistakeWhyMk: 'Без „sayang“ или мек тон звучи нервозно и може да направи „ngambek“.',
    },
    thank: {
      safeId: 'Makasih ya sayangku!',
      idPh: 'ма-КА-си ја са-ЈАНГ-ку!',
      bali: 'Suksma sajan, jegeg!',
      baliPh: 'СУКС-ма СА-џан, џе-ГЕГ!',
      buleleng: 'Suksma sajan, nyai!',
      register: 'kepara',
      whyMk: 'Со „sajan“ (Булеленг „многу“) ѝ кажуваш дека навистина го слушаш нејзиниот дијалект.',
      mistakeWord: '„Terserah“ (сеедно ми е)',
      mistakeWhyMk: 'Најопасниот збор во врска — често значи „не ми е гајле“.',
    },
    sorry: {
      safeId: 'Maafin aku ya sayang, jangan ngambek.',
      idPh: 'ма-А-фин А-ку ја СА-јанг, ЏА-нган НГАМ-бек.',
      bali: 'Ampura ya sayang, de ngambul.',
      baliPh: 'АМ-пу-ра ја СА-јанг, де НГАМ-бул.',
      buleleng: 'Ampura nyai, de ngambul nah!',
      register: 'kepara',
      whyMk: '„De ngambul“ (Булеленг: не се лути/дури) + насмевка = брзо смирување.',
      mistakeWord: '„Baper banget sih!“',
      mistakeWhyMk: '„Премногу си чувствителна!“ — гаранција за уште 2 саати тишина!',
    },
    'no-thanks': {
      safeId: 'Aku masih kenyang, nanti aja ya.',
      idPh: 'А-ку МА-си къ-ЊАНГ, НАН-ти А-џа ја.',
      bali: 'Nyanan gen nah, sayang.',
      baliPh: 'ЊА-нан ген нах, СА-јанг.',
      register: 'kepara',
      whyMk: '„Nanti aja / nyanan gen“ значи „подоцна“ — меко и слатко.',
      mistakeWord: '„Gk mau. Titik.“',
      mistakeWhyMk: 'Сув и студен одговор — особено во WhatsApp звучи луто.',
    },
  },
  vendor: {
    greet: {
      safeId: 'Permisi Bu/Pak, mau tanya.',
      idPh: 'пър-МИ-си Бу/Пак, ма-У ТА-ња.',
      bali: 'Permisi Bu/Pak, tiang mataken.',
      baliPh: 'пър-МИ-си Бу/Пак, ТИ-анг ма-ТА-кен.',
      register: 'universal',
      whyMk: 'Почни учтиво со „Permisi“ и „Bu/Pak“ — продавачот веднаш го намалува „туристичкиот“ став.',
      mistakeWord: '„Berapa? Mahal!“ (веднаш)',
      mistakeWhyMk: 'Без поздрав и насмевка те третираат како нервозен турист.',
    },
    'ask-eat': {
      safeId: 'Yang enak apa, Bu?',
      idPh: 'јанг Е-нак А-па, Бу?',
      bali: 'Ane jaen apa, Bu?',
      baliPh: 'А-не ЏА-ен А-па, Бу?',
      register: 'kepara',
      whyMk: '„Ane jaen apa?“ (Што е највкусно?) — продавачките обожаваат странец што го знае „jaen“!',
      mistakeWord: '„Cepat ya!“ (побрзај!)',
      mistakeWhyMk: 'Во Бали никој не сака да му се вика „побрзај“ — ќе те игнорираат.',
    },
    thank: {
      safeId: 'Terima kasih banyak, Bu!',
      idPh: 'тър-и-МА КА-си БА-њак, Бу!',
      bali: 'Suksma banget, Bu!',
      baliPh: 'СУКС-ма БА-нгет, Бу!',
      buleleng: 'Suksma sajan, Bu!',
      register: 'universal',
      whyMk: 'Секогаш благодари — и на паркинг чувар и во warung.',
      mistakeWord: 'Да заминеш без збор',
      mistakeWhyMk: 'Изгледа ладно; едно „suksma“ отвора насмевка секаде.',
    },
    sorry: {
      safeId: 'Maaf Bu, tidak jadi dulu.',
      idPh: 'МА-аф Бу, ТИ-да(к) ЏА-ди ДУ-лу.',
      bali: 'Ampura Bu, ten jadi dumun.',
      baliPh: 'АМ-пу-ра Бу, тен ЏА-ди ДУ-мун.',
      register: 'universal',
      whyMk: 'Најдоброто учтиво излегување од продавница ако не ти одговара цената!',
      mistakeWord: '„Terlalu mahal, penipu!“',
      mistakeWhyMk: 'Никогаш не навредувај („измамник“) — само насмевни се и замини.',
    },
    'no-thanks': {
      safeId: 'Tidak, terima kasih. Lihat-lihat saja.',
      idPh: 'ТИ-да(к), тър-и-МА КА-си. ЛИ-хат ЛИ-хат СА-џа.',
      bali: 'Sing, suksma. Ningalin dogen.',
      baliPh: 'синг, СУКС-ма. ни-НГА-лин ДО-ген.',
      register: 'universal',
      whyMk: 'Магична фраза за секој пазар во Бали: „Само разгледувам, фала!“',
      mistakeWord: 'Груб жест со рака',
      mistakeWhyMk: 'Неучтиво. Подобро тивко „Tidak, terima kasih“.',
    },
  },
  friend: {
    greet: {
      safeId: 'Eh bro, gimana kabarnya?',
      idPh: 'ех бро, ги-МА-на ка-БАР-ња?',
      bali: 'Kenken kabare, bli?',
      baliPh: 'кен-КЕН ка-БА-ре, бли?',
      buleleng: 'Kenken wake/ci, sehat?',
      register: 'slang',
      whyMk: 'Во Булеленг „wake“ (јас) и „ci“ (ти) со широка насмевка значи вистинско другарство!',
      mistakeWord: '„Om Swastyastu Bapak yang terhormat“',
      mistakeWhyMk: 'Ќе пукнат од смеење — звучи како телевизиски дневник!',
    },
    'ask-eat': {
      safeId: 'Udah makan belum, bro? Yuk nongkrong!',
      idPh: 'У-дах МА-кан бъ-ЛУМ, бро? јук НОНГ-кронг!',
      bali: 'Suba makan, bli? Mai ngopi!',
      baliPh: 'СУ-ба МА-кан, бли? мај НГО-пи!',
      buleleng: 'Suba makan ci? Mai ngopi malu!',
      register: 'slang',
      whyMk: '„Mai ngopi malu!“ = „Ајде прво на кафе!“ — универзален балиски повик.',
      mistakeWord: '„Silakan makan, Tuan“',
      mistakeWhyMk: 'Премногу круто за другар од Север.',
    },
    thank: {
      safeId: 'Mantap bro, makasih banyak!',
      idPh: 'МАН-тап бро, ма-КА-си БА-њак!',
      bali: 'Mantap bli, suksma pesan!',
      baliPh: 'МАН-тап бли, СУКС-ма ПЪ-сан!',
      buleleng: 'Mantap sajan, suksma ci!',
      register: 'slang',
      whyMk: '„Mantap“ = топ / браво! Одличен другарски израз.',
      mistakeWord: 'Ладно „terima kasih“ без емоција',
      mistakeWhyMk: 'Не е грешка, ама звучи како на деловен состанок.',
    },
    sorry: {
      safeId: 'Sori banget bro, telat dikit!',
      idPh: 'СО-ри БА-нгет бро, тъ-ЛАТ ди-КИТ!',
      bali: 'Ampura bli, telat!',
      baliPh: 'АМ-пу-ра бли, тъ-ЛАТ!',
      buleleng: 'Sori ci, wake telat sajan!',
      register: 'slang',
      whyMk: 'Опуштено и искрено — тие и самите знаат за „jam karet“ (гумено време).',
      mistakeWord: 'Предолги формални изговори',
      mistakeWhyMk: 'Кажи кратко „sori telat“, части кафе и готово!',
    },
    'no-thanks': {
      safeId: 'Santai aja bro, lain kali ya.',
      idPh: 'САН-тај А-џа бро, ЛА-ин КА-ли ја.',
      bali: 'Sing kenapi, buin pidan gen.',
      baliPh: 'синг къ-НА-пи, бу-ИН ПИ-дан ген.',
      buleleng: 'Sing kenken ci, santai!',
      register: 'slang',
      whyMk: '„Sing kenken ci!“ (Булеленг: нема гајле бе!) е звукот на пријателството.',
      mistakeWord: 'Преостро „Diam!“ (молчи!)',
      mistakeWhyMk: 'Може да се сфати како почеток на конфликт.',
    },
  },
};

export const RegisterPolitenessLab: React.FC = () => {
  const [person, setPerson] = useState<PersonId>('dad');
  const [situation, setSituation] = useState<SituationId>('greet');

  const activePerson = PEOPLE.find((p) => p.id === person)!;
  const result = REG_MATRIX[person][situation];

  return (
    <LabShell
      badge="Интерактивна лабораторија · Модул 2"
      title="Register & Politeness Lab (Alus vs. Kepara vs. Kasar)"
      subtitle="Избери со кого зборуваш и во која ситуација — добиј го најбезбедниот точен израз и предупредување што НИКОГАШ да не кажеш."
      accentGradient="from-emerald-500 to-teal-600"
      icon={<ShieldCheck className="h-5 w-5" />}
    >
      {/* Person selector */}
      <div className="mb-3">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          1. Со кого зборуваш?
        </div>
        <div className="flex flex-wrap gap-2">
          {PEOPLE.map((p) => {
            const active = p.id === person;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPerson(p.id)}
                className={`inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-bold transition active:scale-95 ${
                  active
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400/40 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <span>{p.emoji}</span>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Situation selector */}
      <div className="mb-4">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          2. Ситуација
        </div>
        <div className="flex flex-wrap gap-2">
          {SITUATIONS.map((s) => {
            const active = s.id === situation;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSituation(s.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
                  active
                    ? 'border-teal-500 bg-teal-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Safe Answer Card */}
      <div className="mb-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/25">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          <span>✅ Безбедно решение: {activePerson.label}</span>
          <RegisterBadge register={result.register} />
        </div>
        <LangPairCard
          idText={result.safeId}
          idPhonetic={result.idPh}
          baliDenpasar={result.bali}
          baliPhonetic={result.baliPh}
          baliBuleleng={result.buleleng}
          noteMk={result.whyMk}
        />
      </div>

      {/* Warning Card */}
      <div className="rounded-2xl border border-red-200 bg-red-50/80 p-3.5 dark:border-red-900/60 dark:bg-red-950/35">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide text-red-700 dark:text-red-300">
              Избегнувај го ова ({activePerson.label})
            </div>
            <div className="mt-0.5 font-mono text-sm font-bold text-red-900 dark:text-red-100">
              {result.mistakeWord}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-red-800 dark:text-red-200">
              {result.mistakeWhyMk}
            </p>
          </div>
        </div>
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 3. FAMILY & ADDRESSING LAB (`family-addressing-lab`)
 * ============================================================================ */

const BIRTH_ORDER = [
  {
    order: 1,
    label: '1-во дете',
    male: ['Wayan', 'Putu', 'Gede'],
    female: ['Wayan', 'Putu', 'Luh'],
    noteMk: '„Wayan“ буквално значи „најстар“. Во Булеленг (Север) многу често се користат „Putu“ и „Gede“ (машко) / „Luh“ (женско).',
  },
  {
    order: 2,
    label: '2-ро дете',
    male: ['Made', 'Kadek', 'Nengah'],
    female: ['Made', 'Kadek', 'Nengah'],
    noteMk: '„Made“ значи „средина“. „Kadek“ е многу популарно во Север (Булеленг/Сингараџа) и звучи топло и младешки.',
  },
  {
    order: 3,
    label: '3-то дете',
    male: ['Nyoman', 'Komang'],
    female: ['Nyoman', 'Komang'],
    noteMk: 'Читај „ЊО-ман“ (ny = њ)! „Komang“ е омилена пократка верзија во Булеленг.',
  },
  {
    order: 4,
    label: '4-то дете',
    male: ['Ketut'],
    female: ['Ketut'],
    noteMk: '„Ketut“ е најмалото во циклусот. По 4-то дете, 5-тото пак станува Wayan/Putu („Wayan Balik“)!',
  },
];

const TITLES = [
  { id: 'Bli', label: 'Bli', who: 'постар брат / дечко / маж на слични години', safe: true, noteMk: 'Златниот збор во Бали! Секој маж од 20–40 год. ќе се насмевне.' },
  { id: 'Mbok', label: 'Mbok', who: 'постара сестра / млада жена', safe: true, noteMk: 'Читај „МБОК“. Почит и блискост за продавачки и сестри.' },
  { id: 'Gek', label: 'Gek', who: 'симпатично за помлада девојка / ќерка', safe: true, noteMk: 'Нежно балиско обраќање за помлади девојки (често „Gek“ во Денпасар, „Luh“ во Булеленг).' },
  { id: 'Gus', label: 'Gus', who: 'момче од повисока каста (Ida Bagus)', safe: true, noteMk: 'Скратено од „Ida Bagus“ — учтиво и традиционално.' },
  { id: 'Pak', label: 'Pak / Bapa', who: 'татко на девојката / постар маж', safe: true, noteMk: 'Секогаш безбедно! „Pak“ на ID, „Bapa“ (или Ajung кај повисоки касти) на балиски.' },
  { id: 'Bu', label: 'Bu / Mémé', who: 'мајка на девојката / постар женски роднина', safe: true, noteMk: '„Bu“ (Ibu) е универзален израз за почит. На балиски „Mémé“ значи мајка.' },
];

const DINNER_DECK = [
  {
    mk: 'Добра вечер, мило ми е што ве запознав.',
    id: 'Selamat malam, senang bertemu Bapak dan Ibu.',
    idPh: 'съ-ЛА-мат МА-лам, съ-НАНГ бър-тъ-МУ БА-пак дан И-бу.',
    bali: 'Rahajeng wengi, tiang liang pisan ketemu.',
    baliPh: 'ра-ХА-џенг ВЕ-нги, ТИ-анг ЛИ-анг ПИ-сан къ-ТЪ-му.',
    reg: 'alus' as SpeechRegister,
  },
  {
    mk: 'Храната е превкусна, мајко!',
    id: 'Makanannya enak sekali, Bu!',
    idPh: 'ма-ка-НАН-ња Е-нак съ-КА-ли, Бу!',
    bali: 'Ajengane jaen pesan, Bu!',
    buleleng: 'Ajengane jaen sajan, Bu!',
    baliPh: 'а-џе-НГА-не ЏА-ен ПЪ-сан, Бу!',
    reg: 'alus' as SpeechRegister,
  },
  {
    mk: 'Донесов малку подарок / овошје од Македонија.',
    id: 'Saya bawa sedikit oleh-oleh dari Makedonia.',
    idPh: 'СА-ја БА-ва съ-ДИ-кит О-лех О-лех ДА-ри Ма-ке-ДО-ни-ја.',
    bali: 'Tiang makta oleh-oleh saking Makedonia.',
    baliPh: 'ТИ-анг МАК-та О-лех О-лех СА-кинг Ма-ке-ДО-ни-ја.',
    reg: 'alus' as SpeechRegister,
  },
  {
    mk: 'Ви благодарам за гостопримството.',
    id: 'Terima kasih banyak sudah menerima saya.',
    idPh: 'тър-и-МА КА-си БА-њак СУ-дах мъ-нър-И-ма СА-ја.',
    bali: 'Suksma pisan sampun nampi tiang.',
    baliPh: 'СУКС-ма ПИ-сан САМ-пун НАМ-пи ТИ-анг.',
    reg: 'alus' as SpeechRegister,
  },
];

export const FamilyAddressingLab: React.FC = () => {
  const [childIdx, setChildIdx] = useState(0);
  const [gender, setGender] = useState<'male' | 'female'>('female');
  const [titleId, setTitleId] = useState('Bli');
  const [deckIdx, setDeckIdx] = useState(0);

  const info = BIRTH_ORDER[childIdx];
  const names = gender === 'male' ? info.male : info.female;
  const activeTitle = TITLES.find((t) => t.id === titleId) ?? TITLES[0];
  const card = DINNER_DECK[deckIdx];

  return (
    <LabShell
      badge="Интерактивен генератор · Модул 3"
      title="Family & Addressing Lab: Балиски имиња & Вечера кај нејзините"
      subtitle="Кликни ред на раѓање и пол за да видиш како функционираат балиските имиња (Wayan–Ketut), избери правилно обраќање и извежбај фрази за кај родителите."
      accentGradient="from-pink-500 to-rose-600"
      icon={<Users className="h-5 w-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Birth Order Generator */}
        <div className="rounded-2xl border border-pink-200 bg-pink-50/50 p-4 dark:border-pink-900/50 dark:bg-pink-950/25">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-pink-700 dark:text-pink-300">
            Генератор на балиски имиња
          </div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {BIRTH_ORDER.map((b, i) => (
              <button
                key={b.order}
                type="button"
                onClick={() => setChildIdx(i)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  i === childIdx
                    ? 'bg-pink-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-pink-100 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <div className="mb-3 inline-flex rounded-xl bg-white p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                gender === 'female' ? 'bg-rose-500 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              👩 Женско
            </button>
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                gender === 'male' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              👨 Машко
            </button>
          </div>
          <div className="rounded-2xl bg-white p-3.5 shadow-sm dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {info.label} · {gender === 'female' ? 'Женско' : 'Машко'} (префикс + име):
            </div>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {names.map((n) => (
                <span
                  key={n}
                  className="rounded-xl border border-pink-200 bg-pink-50 px-3 py-1 font-display text-base font-extrabold text-pink-900 dark:border-pink-800 dark:bg-pink-950/60 dark:text-pink-200"
                >
                  {gender === 'female' ? 'Ni ' : 'I '}
                  {n}
                </span>
              ))}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {info.noteMk}
            </p>
          </div>
        </div>

        {/* Title Selector */}
        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            Селектор на обраќања (Titles)
          </div>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {TITLES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTitleId(t.id)}
                className={`rounded-xl border px-2 py-2 text-xs font-extrabold transition ${
                  t.id === titleId
                    ? 'border-rose-500 bg-rose-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="rounded-2xl bg-white p-3.5 shadow-sm dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-lg font-extrabold text-rose-700 dark:text-rose-300">
                „{activeTitle.label} {names[0]}“
              </span>
              <SpeakButton text={`${activeTitle.label === 'Pak / Bapa' ? 'Pak' : activeTitle.label === 'Bu / Mémé' ? 'Bu' : activeTitle.label} ${names[0]}`} />
            </div>
            <div className="mt-1 text-xs font-bold text-slate-800 dark:text-slate-100">
              За кого: {activeTitle.who}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {activeTitle.noteMk}
            </p>
          </div>
        </div>
      </div>

      {/* Dinner with parents phrase deck */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            🍽️ Шпил фрази: Вечера кај нејзините ({deckIdx + 1}/{DINNER_DECK.length})
          </div>
          <div className="flex gap-1.5">
            {DINNER_DECK.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setDeckIdx(idx)}
                className={`h-7 w-7 rounded-lg text-xs font-bold transition ${
                  idx === deckIdx
                    ? 'bg-pink-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
        <LangPairCard
          mk={card.mk}
          idText={card.id}
          idPhonetic={card.idPh}
          baliDenpasar={card.bali}
          baliPhonetic={card.baliPh}
          baliBuleleng={card.buleleng}
          register={card.reg}
        />
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 4. RUPIAH & BARGAIN LAB (`rupiah-bargain-lab`)
 * ============================================================================ */

const IDR_PRESETS = [5000, 10000, 20000, 50000, 75000, 100000, 250000, 500000];

const BANKNOTES = [
  { value: 100000, label: '100k', color: 'bg-rose-500', note: 'црвена (Soekarno-Hatta)' },
  { value: 50000, label: '50k', color: 'bg-sky-500', note: 'сина (Ngurah Rai — Бали!)' },
  { value: 20000, label: '20k', color: 'bg-emerald-500', note: 'зелена' },
  { value: 10000, label: '10k', color: 'bg-purple-500', note: 'виолетова' },
  { value: 5000, label: '5k', color: 'bg-amber-600', note: 'кафеава' },
  { value: 2000, label: '2k', color: 'bg-slate-500', note: 'сива (паркинг!)' },
];

const ID_UNDER_20 = [
  'nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh',
  'sebelas', 'dua belas', 'tiga belas', 'empat belas', 'lima belas', 'enam belas', 'tujuh belas',
  'delapan belas', 'sembilan belas',
];

function numToIndonesian(n: number): string {
  if (n < 20) return ID_UNDER_20[n];
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const rem = n % 10;
    return `${ID_UNDER_20[tens]} puluh${rem ? ` ${ID_UNDER_20[rem]}` : ''}`;
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    const prefix = h === 1 ? 'seratus' : `${ID_UNDER_20[h]} ratus`;
    return rem ? `${prefix} ${numToIndonesian(rem)}` : prefix;
  }
  const k = Math.floor(n / 1000);
  const rem = n % 1000;
  const prefix = k === 1 ? 'seribu' : `${numToIndonesian(k)} ribu`;
  return rem ? `${prefix} ${numToIndonesian(rem)}` : prefix;
}

const BALI_RIBU_WORDS: Record<number, string> = {
  5: 'limang tali',
  10: 'dasa tali',
  15: 'limolas tali',
  20: 'duang dasa tali',
  25: 'selae tali',
  30: 'telung dasa tali',
  35: 'telung dasa lima tali',
  40: 'petang dasa tali',
  50: 'seket tali',
  75: 'pitung dasa lima tali',
  100: 'satus tali',
  150: 'satus seket tali',
  200: 'satak tali',
  250: 'satak seket tali',
  300: 'telung atus tali',
  400: 'samas tali',
  500: 'limang atus tali',
};

function getBaliPriceLabel(amount: number): string {
  const k = Math.round(amount / 1000);
  if (BALI_RIBU_WORDS[k]) return `${BALI_RIBU_WORDS[k]} rupiah`;
  return `${k} ribu (${k} tali — локално)`;
}

function makeBanknotes(amount: number): { label: string; color: string; count: number }[] {
  let rem = amount;
  const out: { label: string; color: string; count: number }[] = [];
  for (const note of BANKNOTES) {
    const count = Math.floor(rem / note.value);
    if (count > 0) {
      out.push({ label: note.label, color: note.color, count });
      rem -= count * note.value;
    }
  }
  return out;
}

export const RupiahBargainLab: React.FC = () => {
  const [amount, setAmount] = useState<number>(50000);
  // Mini bargaining simulator (starting price Rp 250.000, fair price ~Rp 130.000–150.000)
  const [sellerPrice, setSellerPrice] = useState<number>(250000);
  const [round, setRound] = useState<number>(0);
  const [status, setStatus] = useState<'active' | 'won' | 'walked'>('active');
  const [feedback, setFeedback] = useState<string>(
    'Продавачот бара Rp 250.000 (≈ 875 МКД) за рачно ткана торба на пазарот во Булеленг. Колку ќе понудиш?'
  );

  // Approximate mental shortcut: 10.000 IDR ≈ 35 MKD (rounded nicely)
  const approxMkd = Math.round((amount / 10000) * 35);
  const kVal = Math.round(amount / 1000);
  const idWords = `${numToIndonesian(amount)} rupiah`;
  const baliWords = getBaliPriceLabel(amount);
  const notes = useMemo(() => makeBanknotes(amount), [amount]);

  const submitOffer = (offer: number) => {
    const nextRound = round + 1;
    setRound(nextRound);
    if (offer < 90000) {
      setFeedback('„Waduh, terlalu murah Pak! Rugi saya…“ — Премалку! Ќе го навредиш продавачот. Пробај ~50–60% од цената.');
      return;
    }
    if (offer >= 130000 && offer <= sellerPrice) {
      setSellerPrice(offer);
      setStatus('won');
      setFeedback(`„Oke boleh, khusus buat kamu! Boleh!“ — СУПЕР! Купи за Rp ${offer.toLocaleString('de-DE')} (заштеди Rp ${(250000 - offer).toLocaleString('de-DE')})!`);
      return;
    }
    const counter = Math.max(140000, Math.round((sellerPrice + offer) / 2 / 10000) * 10000);
    setSellerPrice(counter);
    setFeedback(
      `„Belum bisa segitu… Kalau Rp ${counter.toLocaleString('de-DE')}, gimana?“ — Продавачот се спушти! Уште една учтива насмевка и „Boleh kurang sedikit?“`
    );
  };

  const resetBargain = () => {
    setSellerPrice(250000);
    setRound(0);
    setStatus('active');
    setFeedback('Продавачот бара Rp 250.000 (≈ 875 МКД) за рачно ткана торба на пазарот во Булеленг. Колку ќе понудиш?');
  };

  return (
    <LabShell
      badge="Интерактивен калкулатор & пазар · Модул 4"
      title="Rupiah & Bargain Lab: Банкноти, броеви & пазарење"
      subtitle="Влечи го слајдерот за да го научиш трикот „тргни 3 нули = K“, точните зборови на ID и балиски, и извежбај пазарење на пазар."
      accentGradient="from-yellow-500 to-amber-600"
      icon={<Banknote className="h-5 w-5" />}
    >
      {/* Presets */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {IDR_PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setAmount(p)}
            className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
              amount === p
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-amber-50 text-amber-900 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-200'
            }`}
          >
            {p / 1000}K
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/25">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Износ во индонезиски рупии (IDR)
            </span>
            <div className="font-display text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
              Rp {amount.toLocaleString('de-DE')}
            </div>
          </div>
          <div className="text-right">
            <div className="rounded-xl bg-white px-3 py-1.5 text-sm font-extrabold text-amber-800 shadow-sm dark:bg-slate-900 dark:text-amber-300">
              ≈ {approxMkd} МКД
            </div>
            <div className="mt-1 text-[11px] font-semibold text-amber-900/80 dark:text-amber-300/80">
              Скратено: <strong>{kVal} ribu / {kVal}K</strong>
            </div>
          </div>
        </div>

        <input
          type="range"
          min={5000}
          max={500000}
          step={5000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          aria-label="Избери износ во рупии"
          className="mt-4 h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-amber-200 accent-amber-600 dark:bg-amber-900"
        />

        {/* Banknotes visualization */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">Банкноти:</span>
          {notes.map((n) => (
            <span
              key={n.label}
              className={`inline-flex items-center gap-1 rounded-xl ${n.color} px-2.5 py-1 text-xs font-extrabold text-white shadow-sm`}
            >
              {n.count}× {n.label}
            </span>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-white p-3 dark:border-amber-900/50 dark:bg-slate-900">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-400">
                Bahasa Indonesia
              </span>
              <SpeakButton text={idWords} />
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">{idWords}</div>
          </div>
          <div className="rounded-xl border border-sky-200 bg-white p-3 dark:border-sky-900/50 dark:bg-slate-900">
            <div className="mb-1 text-[10px] font-bold uppercase text-sky-700 dark:text-sky-400">
              Basa Bali (број + tali/rupiah)
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">{baliWords}</div>
          </div>
        </div>
        <div className="mt-2 text-[11px] text-amber-900/80 dark:text-amber-200/80">
          💡 Брз трик во глава: <strong>10.000 Rp ≈ 35 МКД</strong> · <strong>100.000 Rp ≈ 350 МКД</strong> (ориентациски, секогаш провери тековен курс!).
        </div>
      </div>

      {/* Mini Bargaining Simulator */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Мини симулатор: Пазарење во Булеленг
          </div>
          <button
            type="button"
            onClick={resetBargain}
            className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-100 dark:bg-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="h-3 w-3" /> Ресетирај
          </button>
        </div>

        <div className="mb-3 rounded-xl bg-white p-3 text-sm text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-100">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-bold text-amber-700 dark:text-amber-400">
              Моментална цена: Rp {sellerPrice.toLocaleString('de-DE')}
            </span>
            <span className="text-slate-500 dark:text-slate-400">Рунда: {round}</span>
          </div>
          <p className="text-xs leading-relaxed sm:text-sm">{feedback}</p>
        </div>

        {status === 'active' ? (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4">
            <button
              type="button"
              onClick={() => submitOffer(70000)}
              className="rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50 dark:border-red-900 dark:bg-slate-900 dark:text-red-300"
            >
              Rp 70.000 (прениско!)
            </button>
            <button
              type="button"
              onClick={() => submitOffer(120000)}
              className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-50 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-300"
            >
              „Boleh 120 ribu?“
            </button>
            <button
              type="button"
              onClick={() => submitOffer(140000)}
              className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              „140 ribu ya Bu?“
            </button>
            <button
              type="button"
              onClick={() => {
                setStatus('walked');
                setFeedback('„Maaf Bu, tidak jadi dulu. Suksma!“ — Учтиво замина со насмевка (некогаш ќе те викнат назад по подобра цена!).');
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Замини учтиво
            </button>
          </div>
        ) : (
          <div
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
              status === 'won'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                : 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200'
            }`}
          >
            {status === 'won' ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            {status === 'won'
              ? `Одлично испазарено за Rp ${sellerPrice.toLocaleString('de-DE')}! Не заборавај „Terima kasih / Suksma!“`
              : 'Учтиво одбивање — точно како локалец!'}
          </div>
        )}
      </div>

    </LabShell>
  );
};
