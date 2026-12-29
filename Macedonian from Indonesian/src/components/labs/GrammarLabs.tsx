import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Coffee,
  Compass,
  Croissant,
  Lightbulb,
  MapPin,
  Navigation,
  RotateCcw,
  Shuffle,
  Utensils,
  XCircle,
  Zap,
} from 'lucide-react';
import { CopyInlineButton, MkSpeakButton } from './ScriptAndSoundLabs';

/* -------------------------------------------------------------------------- */
/*  LAB 5: verb-conjugation-studio                                            */
/* -------------------------------------------------------------------------- */

type TenseKey = 'present' | 'negative' | 'future' | 'past';

interface VerbForms {
  jas: string;
  ti: string;
  toj: string;
  nie: string;
  vie: string;
  tie: string;
}

interface CoreVerb {
  mk: string;
  latin: string;
  phonetic: string;
  id: string;
  groupTag: string;
  tip: string;
  tenses: Record<TenseKey, VerbForms>;
}

const PERSON_META: { key: keyof VerbForms; pronoun: string; id: string; color: string }[] = [
  { key: 'jas', pronoun: 'јас', id: 'saya', color: 'border-sky-400 bg-sky-50/70 dark:bg-sky-950/40' },
  { key: 'ti', pronoun: 'ти', id: 'kamu', color: 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40' },
  { key: 'toj', pronoun: 'тој / таа / тоа', id: 'dia', color: 'border-violet-400 bg-violet-50/70 dark:bg-violet-950/40' },
  { key: 'nie', pronoun: 'ние', id: 'kami / kita', color: 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/40' },
  { key: 'vie', pronoun: 'вие', id: 'Anda / kalian', color: 'border-orange-400 bg-orange-50/70 dark:bg-orange-950/40' },
  { key: 'tie', pronoun: 'тие', id: 'mereka', color: 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40' },
];

const CORE_VERBS: CoreVerb[] = [
  {
    mk: 'сум',
    latin: 'sum',
    phonetic: 'sum',
    id: 'ada / adalah (to be)',
    groupTag: 'Tidak beraturan',
    tip: 'Dipakai untuk memperkenalkan diri: "Јас сум од Индонезија." Masa depan memakai bentuk "бидам".',
    tenses: {
      present: { jas: 'сум', ti: 'си', toj: 'е', nie: 'сме', vie: 'сте', tie: 'се' },
      negative: { jas: 'не сум', ti: 'не си', toj: 'не е', nie: 'не сме', vie: 'не сте', tie: 'не се' },
      future: {
        jas: 'ќе бидам',
        ti: 'ќе бидеш',
        toj: 'ќе биде',
        nie: 'ќе бидеме',
        vie: 'ќе бидете',
        tie: 'ќе бидат',
      },
      past: { jas: 'бев', ti: 'беше', toj: 'беше', nie: 'бевме', vie: 'бевте', tie: 'беа' },
    },
  },
  {
    mk: 'има',
    latin: 'ima',
    phonetic: 'I-ma',
    id: 'punya / ada',
    groupTag: 'Grup -а',
    tip: 'JEBAKAN PENTING: negasi dari "има" BUKAN "не има", melainkan menyatu menjadi "немам / немаш / нема"!',
    tenses: {
      present: { jas: 'имам', ti: 'имаш', toj: 'има', nie: 'имаме', vie: 'имате', tie: 'имаат' },
      negative: { jas: 'немам', ti: 'немаш', toj: 'нема', nie: 'немаме', vie: 'немате', tie: 'немаат' },
      future: {
        jas: 'ќе имам',
        ti: 'ќе имаш',
        toj: 'ќе има',
        nie: 'ќе имаме',
        vie: 'ќе имате',
        tie: 'ќе имаат',
      },
      past: { jas: 'имав', ti: 'имаше', toj: 'имаше', nie: 'имавме', vie: 'имавте', tie: 'имаа' },
    },
  },
  {
    mk: 'зборува',
    latin: 'zboruva',
    phonetic: 'ZBO-ru-va',
    id: 'berbicara',
    groupTag: 'Grup -а',
    tip: 'Kata kerja Makedonia didaftarkan dalam bentuk orang ke-3 tunggal (dia): "зборува".',
    tenses: {
      present: {
        jas: 'зборувам',
        ti: 'зборуваш',
        toj: 'зборува',
        nie: 'зборуваме',
        vie: 'зборувате',
        tie: 'зборуваат',
      },
      negative: {
        jas: 'не зборувам',
        ti: 'не зборуваш',
        toj: 'не зборува',
        nie: 'не зборуваме',
        vie: 'не зборувате',
        tie: 'не зборуваат',
      },
      future: {
        jas: 'ќе зборувам',
        ti: 'ќе зборуваш',
        toj: 'ќе зборува',
        nie: 'ќе зборуваме',
        vie: 'ќе зборувате',
        tie: 'ќе зборуваат',
      },
      past: {
        jas: 'зборував',
        ti: 'зборуваше',
        toj: 'зборуваше',
        nie: 'зборувавме',
        vie: 'зборувавте',
        tie: 'зборуваа',
      },
    },
  },
  {
    mk: 'купува',
    latin: 'kupuva',
    phonetic: 'KU-pu-va',
    id: 'membeli (rutin/sedang)',
    groupTag: 'Grup -а',
    tip: 'Bentuk lampau di sini adalah progresif/kebiasaan ("dulu sering membeli"). Untuk sekali beli tuntas: "купив".',
    tenses: {
      present: {
        jas: 'купувам',
        ti: 'купуваш',
        toj: 'купува',
        nie: 'купуваме',
        vie: 'купувате',
        tie: 'купуваат',
      },
      negative: {
        jas: 'не купувам',
        ti: 'не купуваш',
        toj: 'не купува',
        nie: 'не купуваме',
        vie: 'не купувате',
        tie: 'не купуваат',
      },
      future: {
        jas: 'ќе купувам',
        ti: 'ќе купуваш',
        toj: 'ќе купува',
        nie: 'ќе купуваме',
        vie: 'ќе купувате',
        tie: 'ќе купуваат',
      },
      past: {
        jas: 'купував',
        ti: 'купуваше',
        toj: 'купуваше',
        nie: 'купувавме',
        vie: 'купувавте',
        tie: 'купуваа',
      },
    },
  },
  {
    mk: 'јаде',
    latin: 'jade',
    phonetic: 'YA-de',
    id: 'makan',
    groupTag: 'Grup -е',
    tip: 'Perhatikan akhiran "јас": bukan -ем, tetapi selalu -ам (јадам)!',
    tenses: {
      present: { jas: 'јадам', ti: 'јадеш', toj: 'јаде', nie: 'јадеме', vie: 'јадете', tie: 'јадат' },
      negative: {
        jas: 'не јадам',
        ti: 'не јадеш',
        toj: 'не јаде',
        nie: 'не јадеме',
        vie: 'не јадете',
        tie: 'не јадат',
      },
      future: {
        jas: 'ќе јадам',
        ti: 'ќе јадеш',
        toj: 'ќе јаде',
        nie: 'ќе јадеме',
        vie: 'ќе јадете',
        tie: 'ќе јадат',
      },
      past: { jas: 'јадев', ti: 'јадеше', toj: 'јадеше', nie: 'јадевме', vie: 'јадевте', tie: 'јадеа' },
    },
  },
  {
    mk: 'пие',
    latin: 'pie',
    phonetic: 'PI-e',
    id: 'minum',
    groupTag: 'Grup -е',
    tip: 'Huruf "ј" disisipkan pada јас/тие: пијам & пијат supaya vokal lebih mudah diucapkan!',
    tenses: {
      present: { jas: 'пијам', ti: 'пиеш', toj: 'пие', nie: 'пиеме', vie: 'пиете', tie: 'пијат' },
      negative: {
        jas: 'не пијам',
        ti: 'не пиеш',
        toj: 'не пие',
        nie: 'не пиеме',
        vie: 'не пиете',
        tie: 'не пијат',
      },
      future: {
        jas: 'ќе пијам',
        ti: 'ќе пиеш',
        toj: 'ќе пие',
        nie: 'ќе пиеме',
        vie: 'ќе пиете',
        tie: 'ќе пијат',
      },
      past: { jas: 'пиев', ti: 'пиеше', toj: 'пиеше', nie: 'пиевме', vie: 'пиевте', tie: 'пиеја' },
    },
  },
  {
    mk: 'оди',
    latin: 'odi',
    phonetic: 'O-di',
    id: 'pergi / berjalan',
    groupTag: 'Grup -и',
    tip: 'Contoh kalimat cepat: "Одам на работа" (saya pergi kerja), "Одам дома" (pulang ke rumah).',
    tenses: {
      present: { jas: 'одам', ti: 'одиш', toj: 'оди', nie: 'одиме', vie: 'одите', tie: 'одат' },
      negative: {
        jas: 'не одам',
        ti: 'не одиш',
        toj: 'не оди',
        nie: 'не одиме',
        vie: 'не одите',
        tie: 'не одат',
      },
      future: {
        jas: 'ќе одам',
        ti: 'ќе одиш',
        toj: 'ќе оди',
        nie: 'ќе одиме',
        vie: 'ќе одите',
        tie: 'ќе одат',
      },
      past: { jas: 'одев', ti: 'одеше', toj: 'одеше', nie: 'одевме', vie: 'одевте', tie: 'одеа' },
    },
  },
  {
    mk: 'работи',
    latin: 'raboti',
    phonetic: 'RA-bo-ti',
    id: 'bekerja',
    groupTag: 'Grup -и',
    tip: 'Sangat sering dipakai di kontrak, kantor, dan hotel: "Работам во хотел."',
    tenses: {
      present: {
        jas: 'работам',
        ti: 'работиш',
        toj: 'работи',
        nie: 'работиме',
        vie: 'работите',
        tie: 'работат',
      },
      negative: {
        jas: 'не работам',
        ti: 'не работиш',
        toj: 'не работи',
        nie: 'не работиме',
        vie: 'не работите',
        tie: 'не работат',
      },
      future: {
        jas: 'ќе работам',
        ti: 'ќе работиш',
        toj: 'ќе работи',
        nie: 'ќе работиме',
        vie: 'ќе работите',
        tie: 'ќе работат',
      },
      past: {
        jas: 'работев',
        ti: 'работеше',
        toj: 'работеше',
        nie: 'работевме',
        vie: 'работевте',
        tie: 'работеа',
      },
    },
  },
  {
    mk: 'сака',
    latin: 'saka',
    phonetic: 'SA-ka',
    id: 'suka / mau',
    groupTag: 'Grup -а',
    tip: 'Untuk memesan sopan, cukup katakan "Сакам кафе, ве молам" (Saya mau kopi, tolong).',
    tenses: {
      present: { jas: 'сакам', ti: 'сакаш', toj: 'сака', nie: 'сакаме', vie: 'сакате', tie: 'сакаат' },
      negative: {
        jas: 'не сакам',
        ti: 'не сакаш',
        toj: 'не сака',
        nie: 'не сакаме',
        vie: 'не сакате',
        tie: 'не сакаат',
      },
      future: {
        jas: 'ќе сакам',
        ti: 'ќе сакаш',
        toj: 'ќе сака',
        nie: 'ќе сакаме',
        vie: 'ќе сакате',
        tie: 'ќе сакаат',
      },
      past: { jas: 'сакав', ti: 'сакаше', toj: 'сакаше', nie: 'сакавме', vie: 'сакавте', tie: 'сакаа' },
    },
  },
  {
    mk: 'живее',
    latin: 'zhivee',
    phonetic: 'ZHI-ve-e',
    id: 'tinggal / hidup',
    groupTag: 'Grup -е',
    tip: 'Digunakan dengan preposisi "во": "Живеам во Скопје" (Saya tinggal di Skopje).',
    tenses: {
      present: {
        jas: 'живеам',
        ti: 'живееш',
        toj: 'живее',
        nie: 'живееме',
        vie: 'живеете',
        tie: 'живеат',
      },
      negative: {
        jas: 'не живеам',
        ti: 'не живееш',
        toj: 'не живее',
        nie: 'не живееме',
        vie: 'не живеете',
        tie: 'не живеат',
      },
      future: {
        jas: 'ќе живеам',
        ti: 'ќе живееш',
        toj: 'ќе живее',
        nie: 'ќе живееме',
        vie: 'ќе живеете',
        tie: 'ќе живеат',
      },
      past: {
        jas: 'живеев',
        ti: 'живееше',
        toj: 'живееше',
        nie: 'живеевме',
        vie: 'живеевте',
        tie: 'живееја',
      },
    },
  },
];

const TENSE_META: { id: TenseKey; label: string; desc: string }[] = [
  { id: 'present', label: 'Sekarang (Present)', desc: 'Fakta, rutinitas, atau kejadian saat ini.' },
  { id: 'negative', label: 'Negasi (не / нема)', desc: 'Tambahkan "не" di depan (kecuali "има" -> "немам"!).' },
  { id: 'future', label: 'Masa Depan (ќе)', desc: 'Cukup taruh partikel "ќе" (kye) sebelum kata kerja.' },
  { id: 'past', label: 'Masa Lalu (-в)', desc: 'Bentuk lampau sederhana/kebiasaan (imperfect).' },
];

export const VerbConjugationStudioLab: React.FC = () => {
  const [verbMk, setVerbMk] = useState<string>('зборува');
  const [tense, setTense] = useState<TenseKey>('present');

  const verb = useMemo(() => CORE_VERBS.find((v) => v.mk === verbMk) ?? CORE_VERBS[0], [verbMk]);
  const forms = verb.tenses[tense];
  const tenseInfo = TENSE_META.find((t) => t.id === tense)!;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-800 dark:bg-violet-900/50 dark:text-violet-300">
            <Zap className="h-3.5 w-3.5" /> Lab Interaktif · Modul 5
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Studio Konjugasi 10 Kata Kerja Inti
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pilih kata kerja dan ubah waktu (Sekarang, Negasi, Masa Depan <em>ќе</em>, Masa Lalu <em>-в</em>).
          </p>
        </div>
      </div>

      {/* Verb picker */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {CORE_VERBS.map((v) => {
          const active = v.mk === verb.mk;
          return (
            <button
              key={v.mk}
              type="button"
              onClick={() => setVerbMk(v.mk)}
              className={`shrink-0 rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                active
                  ? 'border-violet-600 bg-violet-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="text-sm font-extrabold">{v.mk}</div>
              <div className={`text-[11px] ${active ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {v.id.split(' / ')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Tense switcher */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TENSE_META.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTense(t.id)}
            className={`rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tense === t.id
                ? 'border-violet-500 bg-violet-50 text-violet-900 ring-2 ring-violet-200 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-200 dark:ring-violet-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Selected verb header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">{verb.mk}</span>
            <span className="font-mono text-xs font-semibold text-violet-700 dark:text-violet-400">
              {verb.latin} · {verb.phonetic}
            </span>
            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-bold text-violet-800 dark:bg-violet-900/50 dark:text-violet-300">
              {verb.groupTag}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
            Arti: <strong>{verb.id}</strong> — {tenseInfo.desc}
          </p>
        </div>
        <MkSpeakButton text={forms.jas} label="Dengar (јас)" compact />
      </div>

      {/* 6-person conjugation cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {PERSON_META.map((p) => (
          <div key={p.key} className={`rounded-xl border-l-4 p-3.5 shadow-xs ${p.color}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {p.pronoun} <span className="font-normal text-slate-500 dark:text-slate-400">({p.id})</span>
              </span>
              <MkSpeakButton text={`${p.pronoun.split(' / ')[0]} ${forms[p.key]}`} compact />
            </div>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">{forms[p.key]}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        <strong>Tips tata bahasa:</strong> {verb.tip}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 6: food-dietary-builder                                               */
/* -------------------------------------------------------------------------- */

type VenueType = 'kafana' | 'pekara' | 'kafule';

interface DishItem {
  id: string;
  venue: VenueType;
  mk: string;
  latin: string;
  idLabel: string;
  warningTags?: string[];
  warningNote?: string;
}

const DISHES: DishItem[] = [
  { id: 'shopska', venue: 'kafana', mk: 'шопска салата', latin: 'shopska salata', idLabel: 'Salad tomat-timun-keju putih' },
  {
    id: 'gravche',
    venue: 'kafana',
    mk: 'гравче на тавче',
    latin: 'gravche na tavche',
    idLabel: 'Kacang panggang khas Makedonia',
    warningTags: ['pork', 'halal', 'veg'],
    warningNote: 'Versi tradisional kadang dimasak dengan daging asap atau lemak babi — selalu pastikan versi tanpa daging/babi!',
  },
  {
    id: 'kjevapi',
    venue: 'kafana',
    mk: 'ќевапи',
    latin: 'kjevapi',
    idLabel: 'Sosis daging cincang panggang Balkan',
    warningTags: ['pork', 'halal', 'veg'],
    warningNote: 'Beberapa tempat mencampur daging sapi dan babi. Tanyakan dulu: "Дали има свинско?"',
  },
  {
    id: 'razhnich',
    venue: 'kafana',
    mk: 'пилешки ражнич',
    latin: 'pileshki razhnich',
    idLabel: 'Sate ayam panggang',
    warningTags: ['veg'],
    warningNote: 'Ini hidangan ayam (bukan vegetarian). Untuk jaminan halal, konfirmasi ke pelayan.',
  },
  { id: 'ajvar', venue: 'kafana', mk: 'ајвар и леб', latin: 'ajvar i leb', idLabel: 'Ajvar paprika panggang & roti' },
  {
    id: 'pastrmka',
    venue: 'kafana',
    mk: 'пастрмка',
    latin: 'pastrmka',
    idLabel: 'Ikan trout danau Ohrid',
    warningTags: ['veg'],
    warningNote: 'Mengandung ikan (bukan vegetarian ketat).',
  },
  { id: 'burek-cheese', venue: 'pekara', mk: 'бурек со сирење', latin: 'burek so sirenje', idLabel: 'Burek keju (gurih)' },
  {
    id: 'burek-meat',
    venue: 'pekara',
    mk: 'бурек со месо',
    latin: 'burek so meso',
    idLabel: 'Burek daging cincang',
    warningTags: ['pork', 'halal', 'veg'],
    warningNote: 'Biasanya daging sapi, tetapi tetap tanyakan apakah bebas babi & halal.',
  },
  { id: 'gjevrek', venue: 'pekara', mk: 'ѓеврек', latin: 'gjevrek', idLabel: 'Roti cincin wijen' },
  { id: 'banichka', venue: 'pekara', mk: 'баничка со спанаќ', latin: 'banichka so spanakj', idLabel: 'Pastry bayam' },
  { id: 'jogurt', venue: 'pekara', mk: 'јогурт', latin: 'jogurt', idLabel: 'Yogurt cair segar pendamping burek' },
  { id: 'tursko', venue: 'kafule', mk: 'турско кафе', latin: 'tursko kafe', idLabel: 'Kopi hitam khas Balkan' },
  { id: 'espreso', venue: 'kafule', mk: 'еспресо', latin: 'espreso', idLabel: 'Espresso' },
  { id: 'chaj', venue: 'kafule', mk: 'чај', latin: 'chaj', idLabel: 'Teh hangat' },
  { id: 'voda', venue: 'kafule', mk: 'негазирана вода', latin: 'negazirana voda', idLabel: 'Air mineral tanpa soda' },
  { id: 'limonada', venue: 'kafule', mk: 'лимонада', latin: 'limonada', idLabel: 'Limun segar' },
];

const DIETARY_TAGS = [
  { id: 'pork', label: 'Без свинско (Tanpa babi)', phraseMk: 'Без свинско месо, ве молам.' },
  { id: 'halal', label: 'Халал (Halal)', phraseMk: 'Дали е ова халал?' },
  { id: 'veg', label: 'Вегетаријанско (Vegetarian)', phraseMk: 'Јадам само вегетаријанско.' },
  { id: 'spicy', label: 'Луто (Pedas)', phraseMk: 'Дали имате нешто луто?' },
  { id: 'no-alcohol', label: 'Без алкохол (Tanpa alkohol)', phraseMk: 'Без алкохол, ве молам.' },
  { id: 'nuts', label: 'Алергија на ореви (Alergi kacang)', phraseMk: 'Имам алергија на ореви и кикирики.' },
];

export const FoodDietaryBuilderLab: React.FC = () => {
  const [venue, setVenue] = useState<VenueType>('kafana');
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>(['shopska', 'kjevapi']);
  const [activeTags, setActiveTags] = useState<string[]>(['pork', 'no-alcohol']);
  const [takeaway, setTakeaway] = useState<boolean>(false);

  const venueDishes = useMemo(() => DISHES.filter((d) => d.venue === venue), [venue]);
  const selectedDishes = useMemo(
    () => DISHES.filter((d) => selectedDishIds.includes(d.id)),
    [selectedDishIds]
  );

  const toggleDish = (id: string) => {
    setSelectedDishIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleTag = (id: string) => {
    setActiveTags((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const warnings = useMemo(() => {
    const out: string[] = [];
    for (const d of selectedDishes) {
      if (d.warningTags && d.warningNote && d.warningTags.some((wt) => activeTags.includes(wt))) {
        out.push(`${d.mk}: ${d.warningNote}`);
      }
    }
    return out;
  }, [selectedDishes, activeTags]);

  const orderScript = useMemo(() => {
    const parts: string[] = ['Добар ден!'];
    if (selectedDishes.length > 0) {
      const list = selectedDishes.map((d) => d.mk).join(' и ');
      parts.push(`Ве молам, сакам ${list}${takeaway ? ', за носење' : ''}.`);
    } else {
      parts.push('Може ли менито, ве молам?');
    }
    for (const tagId of activeTags) {
      const found = DIETARY_TAGS.find((t) => t.id === tagId);
      if (found) parts.push(found.phraseMk);
    }
    parts.push('Благодарам!');
    return parts.join(' ');
  }, [selectedDishes, activeTags, takeaway]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-100 px-2.5 py-0.5 text-xs font-bold text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300">
          <Utensils className="h-3.5 w-3.5" /> Lab Interaktif · Modul 6
        </span>
        <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Pembuat Kartu Pesanan Кафана &amp; Пекара + Diet
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Susun pesanan lengkap dengan kebutuhan diet/halal/alergi, lalu tunjukkan atau salin ke pelayan!
        </p>
      </div>

      {/* Venue tabs */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'kafana', label: 'Кафана (Restoran)', icon: Utensils },
            { id: 'pekara', label: 'Пекара (Toko Roti)', icon: Croissant },
            { id: 'kafule', label: 'Кафуле (Kafe)', icon: Coffee },
          ] as const
        ).map((v) => {
          const Icon = v.icon;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setVenue(v.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                venue === v.id
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{v.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {/* Dish choices */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              1. Pilih menu yang ingin dipesan (boleh lebih dari satu)
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {venueDishes.map((d) => {
                const picked = selectedDishIds.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDish(d.id)}
                    className={`rounded-xl border-2 p-2.5 text-left transition cursor-pointer ${
                      picked
                        ? 'border-cyan-500 bg-cyan-50 dark:border-cyan-400 dark:bg-cyan-950/50'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">{d.mk}</p>
                    <p className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">{d.latin}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{d.idLabel}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dietary tags */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              2. Tambahkan catatan diet / alergi
            </p>
            <div className="flex flex-wrap gap-2">
              {DIETARY_TAGS.map((t) => {
                const active = activeTags.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTag(t.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-400 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setTakeaway((p) => !p)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  takeaway
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Bungkus / Takeaway (за носење)
              </button>
            </div>
          </div>
        </div>

        {/* Generated order card */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-cyan-300 bg-cyan-50/70 p-4 lg:col-span-5 dark:border-cyan-800 dark:bg-cyan-950/40">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-cyan-800 dark:text-cyan-300">
                Kartu Siap Tunjuk Pelayan
              </span>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {selectedDishes.length} menu
              </span>
            </div>
            <p className="rounded-xl bg-white p-3.5 text-base font-extrabold leading-relaxed text-slate-900 shadow-xs sm:text-lg dark:bg-slate-900 dark:text-white">
              {orderScript}
            </p>
            {warnings.length > 0 && (
              <div className="mt-3 space-y-1.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>Cek kembali sebelum memesan!</span>
                </div>
                {warnings.map((w) => (
                  <p key={w} className="leading-snug">
                    • {w}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <CopyInlineButton text={orderScript} label="Salin Pesanan" />
            <MkSpeakButton text={orderScript} label="Dengar" />
            <button
              type="button"
              onClick={() => {
                setSelectedDishIds([]);
                setActiveTags([]);
                setTakeaway(false);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 7: city-directions-compass                                            */
/* -------------------------------------------------------------------------- */

interface MapCell {
  row: number;
  col: number;
  mk: string;
  latin: string;
  id: string;
  isStart?: boolean;
  prepPhrase: string;
}

const SKOPJE_GRID: MapCell[] = [
  { row: 0, col: 0, mk: 'Болница', latin: 'bolnica', id: 'Rumah Sakit', prepPhrase: 'до болницата' },
  { row: 0, col: 1, mk: 'Пошта', latin: 'poshta', id: 'Kantor Pos', prepPhrase: 'пред поштата' },
  { row: 0, col: 2, mk: 'Аптека', latin: 'apteka', id: 'Apotek', prepPhrase: 'во аптеката' },
  { row: 0, col: 3, mk: 'Парк', latin: 'park', id: 'Taman Kota', prepPhrase: 'до паркот' },

  { row: 1, col: 0, mk: 'Банка', latin: 'banka', id: 'Bank', prepPhrase: 'пред банката' },
  { row: 1, col: 1, mk: 'Плоштад', latin: 'ploshtad', id: 'Alun-alun', prepPhrase: 'на плоштадот' },
  { row: 1, col: 2, mk: 'Ресторан', latin: 'restoran', id: 'Restoran', prepPhrase: 'во ресторанот' },
  { row: 1, col: 3, mk: 'Пекара', latin: 'pekara', id: 'Toko Roti', prepPhrase: 'пред пекарата' },

  { row: 2, col: 0, mk: 'Музеј', latin: 'muzej', id: 'Museum', prepPhrase: 'до музејот' },
  { row: 2, col: 1, mk: 'Улица', latin: 'ulica', id: 'Jalan Utama', prepPhrase: 'право по улицата' },
  { row: 2, col: 2, mk: 'Маркет', latin: 'market', id: 'Supermarket', prepPhrase: 'во маркетот' },
  { row: 2, col: 3, mk: 'Школа', latin: 'shkola', id: 'Sekolah', prepPhrase: 'до школата' },

  { row: 3, col: 0, mk: 'Автобуска', latin: 'avtobuska', id: 'Halte Bus', prepPhrase: 'на автобуската' },
  { row: 3, col: 1, mk: 'Камени мост', latin: 'Kameni most', id: 'TITIK AWAL ↑', isStart: true, prepPhrase: 'кај Камениот мост' },
  { row: 3, col: 2, mk: 'Кафуле', latin: 'kafule', id: 'Kafe', prepPhrase: 'до кафулето' },
  { row: 3, col: 3, mk: 'Хотел', latin: 'hotel', id: 'Hotel', prepPhrase: 'во хотелот' },
];

interface DirectionChallenge {
  id: string;
  cueMk: string;
  cueLatin: string;
  cueId: string;
  targetKey: string;
  pathKeys: string[];
  explain: string;
}

const DIRECTION_CHALLENGES: DirectionChallenge[] = [
  {
    id: 'd1',
    cueMk: 'Одете право еден блок, па свртете десно.',
    cueLatin: 'Odete pravo eden blok, pa svrtete desno.',
    cueId: 'Jalan lurus satu blok, lalu belok kanan.',
    targetKey: '2-2',
    pathKeys: ['3-1', '2-1', '2-2'],
    explain: 'Dari Камени мост (utara ↑), lurus 1 blok ke Улица, lalu belok kanan = Маркет!',
  },
  {
    id: 'd2',
    cueMk: 'Одете право два блока до плоштадот, па свртете лево.',
    cueLatin: 'Odete pravo dva bloka do ploshtadot, pa svrtete levo.',
    cueId: 'Jalan lurus dua blok ke alun-alun, lalu belok kiri.',
    targetKey: '1-0',
    pathKeys: ['3-1', '2-1', '1-1', '1-0'],
    explain: 'Lurus 2 blok sampai Плоштад, lalu belok kiri = Банка!',
  },
  {
    id: 'd3',
    cueMk: 'Одете право три блока по улицата, сè до крајот.',
    cueLatin: 'Odete pravo tri bloka po ulicata, se do krajot.',
    cueId: 'Jalan lurus tiga blok mengikuti jalan, sampai ujung.',
    targetKey: '0-1',
    pathKeys: ['3-1', '2-1', '1-1', '0-1'],
    explain: 'Lurus 3 blok dari Камени мост ke utara = Пошта (kantor pos)!',
  },
  {
    id: 'd4',
    cueMk: 'Се наоѓа помеѓу поштата и паркот.',
    cueLatin: 'Se naogja pomegju poshtata i parkot.',
    cueId: 'Terletak di antara kantor pos dan taman kota.',
    targetKey: '0-2',
    pathKeys: ['0-1', '0-2', '0-3'],
    explain: 'Di baris paling utara, di antara Пошта dan Парк = Аптека (apotek)!',
  },
  {
    id: 'd5',
    cueMk: 'Пред банката (на југ), до улицата и музејот.',
    cueLatin: 'Pred bankata (na jug), do ulicata i muzejot.',
    cueId: 'Tepat di depan/selatan bank (antara bank dan halte).',
    targetKey: '2-0',
    pathKeys: ['1-0', '2-0'],
    explain: 'Satu petak di selatan Банка dan di atas Автобуска = Музеј!',
  },
  {
    id: 'd6',
    cueMk: 'Одете право до плоштадот, па десно два блока покрај ресторанот.',
    cueLatin: 'Odete pravo do ploshtadot, pa desno dva bloka pokraj restoranot.',
    cueId: 'Lurus ke alun-alun, lalu kanan dua blok melewati restoran.',
    targetKey: '1-3',
    pathKeys: ['3-1', '2-1', '1-1', '1-2', '1-3'],
    explain: 'Melewati Ресторан ke kanan sampai ujung timur = Пекара (toko roti)!',
  },
];

export const CityDirectionsCompassLab: React.FC = () => {
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [tappedKey, setTappedKey] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<Record<string, boolean>>({});
  const [showPath, setShowPath] = useState<boolean>(false);

  const challenge = DIRECTION_CHALLENGES[challengeIdx];
  const tappedCell = useMemo(
    () => SKOPJE_GRID.find((c) => `${c.row}-${c.col}` === tappedKey) ?? null,
    [tappedKey]
  );

  const handleTap = (cell: MapCell) => {
    const key = `${cell.row}-${cell.col}`;
    setTappedKey(key);
    if (key === challenge.targetKey) {
      setSolvedIds((prev) => ({ ...prev, [challenge.id]: true }));
      setShowPath(true);
    }
  };

  const nextChallenge = () => {
    setChallengeIdx((prev) => (prev + 1) % DIRECTION_CHALLENGES.length);
    setTappedKey(null);
    setShowPath(false);
  };

  const isCorrect = tappedKey === challenge.targetKey;
  const solvedCount = Object.values(solvedIds).filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
            <Compass className="h-3.5 w-3.5" /> Lab Interaktif · Modul 7
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Kompas &amp; Peta Mini Skopje (4×4)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Baca petunjuk arah Makedonia dari titik awal <strong>Камени мост (menghadap Utara ↑)</strong> lalu ketuk
            bangunan tujuan!
          </p>
        </div>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          Skor: {solvedCount}/{DIRECTION_CHALLENGES.length}
        </span>
      </div>

      {/* Prompt bar */}
      <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-800 dark:bg-amber-950/40">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
              Misi {challengeIdx + 1} dari {DIRECTION_CHALLENGES.length}
            </span>
            <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">{challenge.cueMk}</p>
            <p className="font-mono text-xs text-amber-900 dark:text-amber-300">{challenge.cueLatin}</p>
          </div>
          <div className="flex items-center gap-2">
            <MkSpeakButton text={challenge.cueMk} compact />
            <button
              type="button"
              onClick={() => setShowPath((p) => !p)}
              className="rounded-xl border border-amber-300 bg-white px-2.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 cursor-pointer dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
            >
              {showPath ? 'Sembunyi Jalur' : 'Lihat Bantuan'}
            </button>
          </div>
        </div>
      </div>

      {/* Compass header */}
      <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <span>← Запад (Barat / Kiri)</span>
        <span className="text-amber-700 dark:text-amber-400">↑ Север (Utara / Lurus)</span>
        <span>Исток (Timur / Kanan) →</span>
      </div>

      {/* 4x4 grid */}
      <div className="overflow-x-auto pb-1">
        <div className="grid min-w-[340px] grid-cols-4 gap-2">
          {SKOPJE_GRID.map((cell) => {
            const key = `${cell.row}-${cell.col}`;
            const isPicked = tappedKey === key;
            const isRightCell = key === challenge.targetKey;
            const onPath = showPath && challenge.pathKeys.includes(key);

            let cls =
              'border-slate-200 bg-slate-50 text-slate-900 hover:border-amber-400 hover:bg-amber-50/60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100';
            if (cell.isStart) {
              cls =
                'border-sky-500 bg-sky-50 text-sky-900 ring-2 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:ring-sky-800';
            }
            if (onPath && !isPicked) {
              cls = 'border-amber-400 bg-amber-100/80 text-amber-950 dark:bg-amber-900/40 dark:text-amber-100';
            }
            if (isPicked && isRightCell) {
              cls =
                'border-emerald-500 bg-emerald-500 text-white shadow-md';
            } else if (isPicked && !isRightCell) {
              cls = 'border-rose-500 bg-rose-100 text-rose-900 dark:bg-rose-900/60 dark:text-rose-100';
            }

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleTap(cell)}
                className={`flex min-h-[76px] flex-col items-center justify-center rounded-xl border-2 p-2 text-center transition cursor-pointer ${cls}`}
              >
                {cell.isStart ? (
                  <Navigation className="mb-0.5 h-4 w-4 text-sky-600 dark:text-sky-400" />
                ) : (
                  <Building2
                    className={`mb-0.5 h-4 w-4 ${
                      isPicked && isRightCell ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                )}
                <span className="text-xs font-extrabold leading-tight sm:text-sm">{cell.mk}</span>
                <span
                  className={`mt-0.5 text-[10px] leading-tight ${
                    isPicked && isRightCell ? 'text-emerald-50' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cell.id}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        ↓ Југ (Selatan)
      </p>

      {/* Result feedback */}
      {tappedCell && (
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-xs sm:text-sm ${
            isCorrect
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
          }`}
        >
          <div className="flex items-start gap-2">
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            )}
            <div>
              <p className="font-bold">
                {isCorrect
                  ? `Tepat! Itu ${tappedCell.mk} (${tappedCell.id}).`
                  : `Anda mengetuk ${tappedCell.mk} (${tappedCell.id}) — belum cocok.`}
              </p>
              <p className="mt-0.5">
                {isCorrect ? `${challenge.cueId} · ${challenge.explain}` : `Arti petunjuk: "${challenge.cueId}" · Coba lagi atau tekan "Lihat Bantuan".`}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 rounded-md bg-white/70 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                <MapPin className="h-3 w-3" /> Frasa lokasi: <strong>{tappedCell.prepPhrase}</strong>
              </p>
            </div>
          </div>
          {isCorrect && (
            <button
              type="button"
              onClick={nextChallenge}
              className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              Misi Berikutnya →
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 8: sentence-builder-lab                                               */
/* -------------------------------------------------------------------------- */

interface SentenceChallenge {
  id: string;
  tag: string;
  promptId: string;
  words: string[];
  scrambledOrder: number[];
  latin: string;
  hint: string;
  explanation: string;
}

const SENTENCE_CHALLENGES: SentenceChallenge[] = [
  {
    id: 's1',
    tag: 'Kalimat Positif',
    promptId: 'Saya minum kopi hangat.',
    words: ['Јас', 'пијам', 'топло', 'кафе.'],
    scrambledOrder: [2, 0, 3, 1],
    latin: 'Jas pijam toplo kafe.',
    hint: 'Susunan normal Makedonia: Subjek + Kata Kerja + Kata Sifat + Objek.',
    explanation: '"топло" (hangat, bentuk netral) cocok dengan "кафе" (netral, berakhiran -е).',
  },
  {
    id: 's2',
    tag: 'Tanya Дали',
    promptId: 'Apakah Anda berbicara bahasa Makedonia?',
    words: ['Дали', 'зборувате', 'македонски', 'јазик?'],
    scrambledOrder: [3, 0, 2, 1],
    latin: 'Dali zboruvate makedonski jazik?',
    hint: 'Awali pertanyaan ya/tidak dengan kata tanya "Дали".',
    explanation: '"Дали" selalu di posisi paling depan dan mengubah pernyataan menjadi pertanyaan sopan.',
  },
  {
    id: 's3',
    tag: 'Tanya ли',
    promptId: 'Apakah Anda mau air dengan lemon?',
    words: ['Сакате', 'ли', 'вода', 'со', 'лимон?'],
    scrambledOrder: [2, 4, 0, 3, 1],
    latin: 'Sakate li voda so limon?',
    hint: 'Partikel "ли" langsung menempel sesudah kata kerja yang ditanyakan.',
    explanation: '"ли" ditaruh tepat setelah kata fokus (Сакате ли...?), terdengar lebih alami & pendek daripada Дали.',
  },
  {
    id: 's4',
    tag: 'Negasi не',
    promptId: 'Saya tidak mau daging babi.',
    words: ['Не', 'сакам', 'свинско', 'месо.'],
    scrambledOrder: [3, 1, 0, 2],
    latin: 'Ne sakam svinsko meso.',
    hint: 'Taruh "Не" persis sebelum kata kerja.',
    explanation: '"свинско месо" = daging babi; kalimat wajib hafal saat makan di luar bagi muslim/vegetarian.',
  },
  {
    id: 's5',
    tag: 'Negasi немам',
    promptId: 'Maaf, saya tidak punya uang receh.',
    words: ['Извинете,', 'немам', 'ситни', 'пари.'],
    scrambledOrder: [2, 0, 3, 1],
    latin: 'Izvinete, nemam sitni pari.',
    hint: 'Awali dengan permintaan maaf sopan, diikuti bentuk menyatu "немам".',
    explanation: 'Di Makedonia "не + имам" selalu menyatu menjadi "немам" (bukan "не имам").',
  },
  {
    id: 's6',
    tag: 'Klitik Ми се',
    promptId: 'Saya suka kota ini.',
    words: ['Ми', 'се', 'допаѓа', 'овој', 'град.'],
    scrambledOrder: [4, 2, 0, 3, 1],
    latin: 'Mi se dopagja ovoj grad.',
    hint: 'Keunikan Makedonia: klitik "Ми се" boleh berdiri di awal kalimat!',
    explanation: 'Secara harfiah: "Kepada-saya diri-menyukai ini kota". Ini struktur alami paling umum untuk "suka"!',
  },
  {
    id: 's7',
    tag: 'Klitik Objek Го',
    promptId: 'Saya sedang mencari alun-alun utama.',
    words: ['Го', 'барам', 'главниот', 'плоштад.'],
    scrambledOrder: [2, 0, 3, 1],
    latin: 'Go baram glavniot ploshtad.',
    hint: 'Klitik maskulin "Го" menggandakan objek tertentu ("главниот плоштад") di depan kata kerja.',
    explanation: 'Khas Makedonia (object doubling): kata benda maskulin tertentu diberi penanda klitik "го" sebelum kata kerja.',
  },
  {
    id: 's8',
    tag: 'Permintaan Sopan',
    promptId: 'Tolong ulangi lebih pelan.',
    words: ['Повторете', 'побавно,', 'ве', 'молам.'],
    scrambledOrder: [3, 1, 0, 2],
    latin: 'Povtorete pobavno, ve molam.',
    hint: 'Taruh kata perintah sopan di awal, tutup dengan frasa "tolong" formal.',
    explanation: 'Kalimat penyelamat nomor satu bagi pemula di Makedonia! Gunakan bentuk sopan "ве молам".',
  },
];

export const SentenceBuilderLab: React.FC = () => {
  const [idx, setIdx] = useState<number>(0);
  const [pickedPositions, setPickedPositions] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});

  const item = SENTENCE_CHALLENGES[idx];
  const displayOrder = item.scrambledOrder;

  const bankPositions = displayOrder.filter((pos) => !pickedPositions.includes(pos));
  const assembledWords = pickedPositions.map((pos) => item.words[pos]);
  const isAllPlaced = pickedPositions.length === item.words.length;
  const isExact =
    isAllPlaced && pickedPositions.every((pos, i) => pos === i);

  const handleSelectSentence = (nextIdx: number) => {
    setIdx(nextIdx);
    setPickedPositions([]);
    setChecked(false);
    setShowHint(false);
  };

  const handlePickFromBank = (wordPos: number) => {
    if (checked) setChecked(false);
    setPickedPositions((prev) => [...prev, wordPos]);
  };

  const handleRemoveFromTray = (trayIdx: number) => {
    if (checked) setChecked(false);
    setPickedPositions((prev) => prev.filter((_, i) => i !== trayIdx));
  };

  const handleCheck = () => {
    setChecked(true);
    if (isExact) {
      setSolvedMap((prev) => ({ ...prev, [item.id]: true }));
    }
  };

  const solvedCount = Object.values(solvedMap).filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-bold text-teal-800 dark:bg-teal-900/50 dark:text-teal-300">
            <Shuffle className="h-3.5 w-3.5" /> Lab Interaktif · Modul 8
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
            Perakit Kalimat (8 Pola Harian)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Ketuk kepingan kata untuk merangkai kalimat Makedonia alami — pernyataan, tanya <em>дали/ли</em>, negasi, dan klitik.
          </p>
        </div>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
          Selesai: {solvedCount}/{SENTENCE_CHALLENGES.length}
        </span>
      </div>

      {/* Challenge pills */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {SENTENCE_CHALLENGES.map((s, i) => {
          const solved = Boolean(solvedMap[s.id]);
          const active = i === idx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSentence(i)}
              className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : solved
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {solved && <CheckCircle2 className="h-3 w-3" />}
              <span>
                #{i + 1} {s.tag}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
        <div>
          <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-900/50 dark:text-teal-300">
            {item.tag}
          </span>
          <p className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
            Susun kalimat untuk: &ldquo;{item.promptId}&rdquo;
          </p>
        </div>

        {/* Answer tray */}
        <div className="min-h-[64px] rounded-xl border-2 border-dashed border-teal-300 bg-white p-3 dark:border-teal-700 dark:bg-slate-900">
          {pickedPositions.length === 0 ? (
            <p className="text-center text-xs text-slate-400">Ketuk kepingan kata di bawah untuk menyusun kalimat...</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {pickedPositions.map((pos, trayIdx) => {
                const wrongHere = checked && pos !== trayIdx;
                const rightHere = checked && pos === trayIdx;
                return (
                  <button
                    key={`${pos}-${trayIdx}`}
                    type="button"
                    onClick={() => handleRemoveFromTray(trayIdx)}
                    className={`rounded-xl border px-3 py-1.5 text-sm font-extrabold transition cursor-pointer ${
                      rightHere
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : wrongHere
                        ? 'border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                        : 'border-teal-400 bg-teal-50 text-teal-900 hover:bg-teal-100 dark:border-teal-600 dark:bg-teal-900/50 dark:text-teal-100'
                    }`}
                  >
                    {item.words[pos]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Word bank */}
        <div className="flex flex-wrap gap-2">
          {bankPositions.map((pos) => (
            <button
              key={pos}
              type="button"
              onClick={() => handlePickFromBank(pos)}
              className="rounded-xl border-2 border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50 cursor-pointer dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:border-teal-400"
            >
              {item.words[pos]}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!isAllPlaced}
            onClick={handleCheck}
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            Periksa Urutan
          </button>
          <button
            type="button"
            onClick={() => {
              setPickedPositions([]);
              setChecked(false);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Ulangi
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
          >
            <Lightbulb className="h-3.5 w-3.5" /> Petunjuk
          </button>
        </div>

        {showHint && (
          <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>Petunjuk:</strong> {item.hint} Kata pertama: <strong>{item.words[0]}</strong>
          </p>
        )}

        {checked && (
          <div
            className={`rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${
              isExact
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-bold">
                  {isExact
                    ? 'Hebat! Urutan kata Anda tepat.'
                    : `Belum tepat — jawaban natural: "${item.words.join(' ')}"`}
                </p>
                <p className="mt-0.5 font-mono text-xs">{item.latin}</p>
                <p className="mt-1">{item.explanation}</p>
                {!isExact && (
                  <p className="mt-1 text-xs opacity-80">Susunan Anda: {assembledWords.join(' ')}</p>
                )}
              </div>
              <MkSpeakButton text={item.words.join(' ')} compact />
            </div>
            {idx < SENTENCE_CHALLENGES.length - 1 && isExact && (
              <button
                type="button"
                onClick={() => handleSelectSentence(idx + 1)}
                className="mt-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Kalimat Berikutnya →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
