import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  CloudRain,
  FileBadge2,
  HeartPulse,
  Home,
  Landmark,
  Leaf,
  Luggage,
  Phone,
  Pill,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Snowflake,
  Stethoscope,
  Sun,
  Users,
  XCircle,
} from 'lucide-react';
import { CopyInlineButton, MkSpeakButton } from './ScriptAndSoundLabs';

/* -------------------------------------------------------------------------- */
/*  Shared branching roleplay step engine                                     */
/* -------------------------------------------------------------------------- */

interface RoleplayOption {
  mk: string;
  latin: string;
  id: string;
  isBest: boolean;
  feedback: string;
}

interface RoleplayStep {
  speaker: string;
  lineMk: string;
  lineLatin: string;
  lineId: string;
  options: RoleplayOption[];
}

const BranchingRoleplay: React.FC<{
  accentClass: string;
  steps: RoleplayStep[];
}> = ({ accentClass, steps }) => {
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [selected, setSelected] = useState<Record<number, number>>({});

  const step = steps[stepIdx];
  const pickedIdx = selected[stepIdx];
  const pickedOpt = pickedIdx !== undefined ? step.options[pickedIdx] : null;
  const correctTotal = steps.reduce((acc, s, i) => {
    const p = selected[i];
    return acc + (p !== undefined && s.options[p].isBest ? 1 : 0);
  }, 0);
  const allDone = Object.keys(selected).length === steps.length;

  return (
    <div className="space-y-4">
      {/* Progress dots */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {steps.map((_, i) => {
            const p = selected[i];
            const ok = p !== undefined && steps[i].options[p].isBest;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`h-8 rounded-lg px-3 text-xs font-bold transition cursor-pointer ${
                  i === stepIdx
                    ? `${accentClass} text-white shadow-sm`
                    : p !== undefined
                    ? ok
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                    : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                Langkah {i + 1}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            setSelected({});
            setStepIdx(0);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <RotateCcw className="h-3 w-3" /> Ulangi
        </button>
      </div>

      {/* Incoming line */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {step.speaker}
            </span>
            <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">{step.lineMk}</p>
            <p className="font-mono text-xs text-slate-600 dark:text-slate-400">{step.lineLatin}</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Arti: {step.lineId}</p>
          </div>
          <MkSpeakButton text={step.lineMk} compact />
        </div>
      </div>

      {/* Choices */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Pilih balasan paling tepat:
        </p>
        {step.options.map((opt, idx) => {
          const isPicked = pickedIdx === idx;
          let cls =
            'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900';
          if (isPicked && opt.isBest) {
            cls = 'border-emerald-500 bg-emerald-50/90 dark:border-emerald-600 dark:bg-emerald-950/50';
          } else if (isPicked && !opt.isBest) {
            cls = 'border-rose-500 bg-rose-50/90 dark:border-rose-600 dark:bg-rose-950/50';
          }
          return (
            <button
              key={opt.mk}
              type="button"
              onClick={() => setSelected((prev) => ({ ...prev, [stepIdx]: idx }))}
              className={`w-full rounded-xl border-2 p-3 text-left transition cursor-pointer ${cls}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">{opt.mk}</p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{opt.latin}</p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{opt.id}</p>
                </div>
                {isPicked &&
                  (opt.isBest ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  ))}
              </div>
            </button>
          );
        })}
      </div>

      {pickedOpt && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-xs sm:text-sm ${
            pickedOpt.isBest
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          <p className="flex-1 font-medium">{pickedOpt.feedback}</p>
          <div className="flex items-center gap-2">
            <MkSpeakButton text={pickedOpt.mk} compact />
            {stepIdx < steps.length - 1 && (
              <button
                type="button"
                onClick={() => setStepIdx((p) => p + 1)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700 cursor-pointer dark:bg-white dark:text-slate-900"
              >
                Lanjut →
              </button>
            )}
          </div>
        </div>
      )}

      {allDone && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-center text-xs font-bold text-emerald-900 sm:text-sm dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200">
          Dialog selesai! Skor tepat: {correctTotal}/{steps.length}. Anda bisa mengulang atau mencoba skenario lain.
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 9: home-shopping-roleplay                                             */
/* -------------------------------------------------------------------------- */

const APARTMENT_STEPS: RoleplayStep[] = [
  {
    speaker: 'Pemilik Apartemen (Газда)',
    lineMk: 'Добар ден! Станот е 300 евра месечно.',
    lineLatin: 'Dobar den! Stanot e 300 evra mesechno.',
    lineId: 'Selamat siang! Sewa apartemennya 300 euro per bulan.',
    options: [
      {
        mk: 'Дали сметките и парното се вклучени во киријата?',
        latin: 'Dali smetkite i parnoto se vklucheni vo kirijata?',
        id: 'Apakah tagihan dan pemanas ruangan sudah termasuk dalam sewa?',
        isBest: true,
        feedback: 'Pertanyaan emas sebelum sewa di Makedonia! Tagihan pemanas musim dingin (парно) bisa besar.',
      },
      {
        mk: 'Сакам еден бурек, ве молам.',
        latin: 'Sakam eden burek, ve molam.',
        id: 'Saya mau satu burek, tolong.',
        isBest: false,
        feedback: 'Itu kalimat di toko roti (пекара), bukan untuk pemilik apartemen.',
      },
      {
        mk: 'Здраво, ти си супер!',
        latin: 'Zdravo, ti si super!',
        id: 'Hai, kamu keren!',
        isBest: false,
        feedback: 'Terlalu akrab (Ти) dan tidak menjawab informasi penting soal biaya sewa.',
      },
    ],
  },
  {
    speaker: 'Pemilik Apartemen (Газда)',
    lineMk: 'Не, сметките се посебно. Треба и депозит.',
    lineLatin: 'Ne, smetkite se posebno. Treba i depozit.',
    lineId: 'Tidak, tagihan terpisah. Juga diperlukan uang deposit.',
    options: [
      {
        mk: 'Колку е депозитот и кога се плаќа киријата?',
        latin: 'Kolku e depozitot i koga se plakja kirijata?',
        id: 'Berapa depositnya dan kapan uang sewa dibayar?',
        isBest: true,
        feedback: 'Tepat! Menanyakan besaran deposit dan jatuh tempo menghindari salah paham di awal.',
      },
      {
        mk: 'Немам пасош.',
        latin: 'Nemam pasosh.',
        id: 'Saya tidak punya paspor.',
        isBest: false,
        feedback: 'Paspor justru sangat dibutuhkan untuk kontrak sewa & pendaftaran alamat.',
      },
      {
        mk: 'Каде е болницата?',
        latin: 'Kade e bolnicata?',
        id: 'Di mana rumah sakitnya?',
        isBest: false,
        feedback: 'Tidak relevan dengan pembahasan deposit & tagihan sewa.',
      },
    ],
  },
  {
    speaker: 'Pemilik Apartemen (Газда)',
    lineMk: 'Депозитот е една кирија. Дали сакате договор?',
    lineLatin: 'Depozitot e edna kirija. Dali sakate dogovor?',
    lineId: 'Depositnya sebesar satu bulan sewa. Apakah Anda mau kontrak?',
    options: [
      {
        mk: 'Да, сакам писмен договор и пријава за бел картон.',
        latin: 'Da, sakam pismen dogovor i prijava za bel karton.',
        id: 'Ya, saya mau kontrak tertulis dan registrasi alamat (bel karton).',
        isBest: true,
        feedback: 'Sangat bijak! Kontrak tertulis (договор) & registrasi polisi (бел картон) melindungi hak penyewa asing.',
      },
      {
        mk: 'Не, ништо не сакам.',
        latin: 'Ne, nishto ne sakam.',
        id: 'Tidak, saya tidak mau apa-apa.',
        isBest: false,
        feedback: 'Menyewa tanpa kontrak tertulis berisiko saat butuh bukti alamat resmi.',
      },
      {
        mk: 'Ми се допаѓа водата.',
        latin: 'Mi se dopagja vodata.',
        id: 'Saya suka airnya.',
        isBest: false,
        feedback: 'Tidak nyambung dengan pertanyaan kontrak sewa.',
      },
    ],
  },
  {
    speaker: 'Pemilik Apartemen (Газда)',
    lineMk: 'Одлично! Може да се вселите во понеделник.',
    lineLatin: 'Odlichno! Mozhe da se vselite vo ponedelnik.',
    lineId: 'Bagus! Anda bisa mulai pindah hari Senin.',
    options: [
      {
        mk: 'Ви благодарам многу! Се гледаме во понеделник.',
        latin: 'Vi blagodaram mnogu! Se gledame vo ponedelnik.',
        id: 'Terima kasih banyak! Sampai jumpa hari Senin.',
        isBest: true,
        feedback: 'Sopan, hangat, dan akurat — "Ви благодарам" memakai bentuk hormat Вие!',
      },
      {
        mk: 'Фала, чао бе!',
        latin: 'Fala, chao be!',
        id: 'Makasih, dadah dong!',
        isBest: false,
        feedback: 'Terlalu santai untuk kesepakatan sewa dengan pemilik rumah baru.',
      },
      {
        mk: 'Добра ноќ!',
        latin: 'Dobra nokj!',
        id: 'Selamat malam (tidur)!',
        isBest: false,
        feedback: 'Hanya digunakan saat akan tidur / larut malam.',
      },
    ],
  },
];

const MARKET_STEPS: RoleplayStep[] = [
  {
    speaker: 'Penjual Pasar (Продавач)',
    lineMk: 'Повелете, што сакате денес?',
    lineLatin: 'Povelete, shto sakate denes?',
    lineId: 'Silakan, mau beli apa hari ini?',
    options: [
      {
        mk: 'Добар ден! Колку чинат доматите и пиперките?',
        latin: 'Dobar den! Kolku chinat domatite i piperkite?',
        id: 'Selamat siang! Berapa harga tomat dan paprika itu?',
        isBest: true,
        feedback: 'Bagus! Bentuk jamak "чинат" (bukan чини) tepat karena menanyakan 2 jenis sayur.',
      },
      {
        mk: 'Дај ми сметката!',
        latin: 'Daj mi smetkata!',
        id: 'Kasih saya bill-nya!',
        isBest: false,
        feedback: 'Terlalu kasar (Ти) dan dipakai untuk minta struk di restoran, bukan bertanya harga sayur.',
      },
      {
        mk: 'Соблечете ги чевлите.',
        latin: 'Soblechete gi chevlite.',
        id: 'Tolong lepas sepatunya.',
        isBest: false,
        feedback: 'Itu ungkapan saat bertamu ke rumah orang, bukan di pasar!',
      },
    ],
  },
  {
    speaker: 'Penjual Pasar (Продавач)',
    lineMk: 'Доматите се 70 денари, а пиперките 90 за кило.',
    lineLatin: 'Domatite se 70 denari, a piperkite 90 za kilo.',
    lineId: 'Tomatnya 70 denar, paprikanya 90 per kilo.',
    options: [
      {
        mk: 'Ве молам, половина килограм домати и еден килограм пиперки.',
        latin: 'Ve molam, polovina kilogram domati i eden kilogram piperki.',
        id: 'Tolong setengah kilo tomat dan satu kilo paprika.',
        isBest: true,
        feedback: 'Mantap! "половина килограм" = ½ kg — sering disebut juga "пол кило".',
      },
      {
        mk: 'Јас живеам во хотелот.',
        latin: 'Jas zhiveam vo hotelot.',
        id: 'Saya tinggal di hotel.',
        isBest: false,
        feedback: 'Tidak menjawab jumlah belanja yang diinginkan.',
      },
      {
        mk: 'Ми треба доктор.',
        latin: 'Mi treba doktor.',
        id: 'Saya butuh dokter.',
        isBest: false,
        feedback: 'Itu kalimat kesehatan darurat, bukan transaksi belanja.',
      },
    ],
  },
  {
    speaker: 'Penjual Pasar (Продавач)',
    lineMk: 'Еве, свежи се! Вкупно 125 денари. Сакате ли кеса?',
    lineLatin: 'Eve, svezhi se! Vkupno 125 denari. Sakate li kesa?',
    lineId: 'Ini, masih segar! Total 125 denar. Mau kantong plastik?',
    options: [
      {
        mk: 'Не, благодарам, имам моја торба. Повелете 150 денари.',
        latin: 'Ne, blagodaram, imam moja torba. Povelete 150 denari.',
        id: 'Tidak, terima kasih, saya bawa tas sendiri. Ini 150 denar.',
        isBest: true,
        feedback: 'Sangat natural dan ramah! "Повелете" juga dipakai saat menyerahkan uang dengan sopan.',
      },
      {
        mk: 'Не, не сакам пари.',
        latin: 'Ne, ne sakam pari.',
        id: 'Tidak, saya tidak mau uang.',
        isBest: false,
        feedback: 'Salah maksud — penjual menawarkan kantong ("кеса"), bukan uang.',
      },
      {
        mk: 'Повторете, јас сум гладен.',
        latin: 'Povtorete, jas sum gladen.',
        id: 'Ulangi, saya lapar.',
        isBest: false,
        feedback: 'Hanya pakai "повторете" jika benar-benar tidak terdengar jelas.',
      },
    ],
  },
  {
    speaker: 'Penjual Pasar (Продавач)',
    lineMk: 'Еве 25 денари кусур. Пријатен ден!',
    lineLatin: 'Eve 25 denari kusur. Prijaten den!',
    lineId: 'Ini kembalian 25 denar. Semoga harimu menyenangkan!',
    options: [
      {
        mk: 'Ви благодарам! И вам пријатен ден!',
        latin: 'Vi blagodaram! I vam prijaten den!',
        id: 'Terima kasih! Semoga hari Anda menyenangkan juga!',
        isBest: true,
        feedback: 'Penutup super manis dan fasih — "и вам" = dan untuk Anda juga!',
      },
      {
        mk: 'Среќна Нова Година!',
        latin: 'Srekjna Nova Godina!',
        id: 'Selamat Tahun Baru!',
        isBest: false,
        feedback: 'Hanya tepat di musim Tahun Baru.',
      },
      {
        mk: 'Ме боли главата.',
        latin: 'Me boli glavata.',
        id: 'Kepala saya sakit.',
        isBest: false,
        feedback: 'Bukan balasan untuk ucapan "пријатен ден".',
      },
    ],
  },
];

export const HomeShoppingRoleplayLab: React.FC = () => {
  const [mode, setMode] = useState<'apartment' | 'market'>('apartment');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-900/50 dark:text-rose-300">
          <Home className="h-3.5 w-3.5" /> Lab Interaktif · Modul 9
        </span>
        <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Roleplay Sewa Apartemen &amp; Belanja di <em>Пазар</em>
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Latih percakapan nyata untuk menanyakan <em>кирија, парно, сметки</em> maupun belanja sayur segar!
        </p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('apartment')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
            mode === 'apartment'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Home className="h-4 w-4" /> Sewa Apartemen
        </button>
        <button
          type="button"
          onClick={() => setMode('market')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
            mode === 'market'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <ShoppingBag className="h-4 w-4" /> Belanja di Пазар
        </button>
      </div>

      {mode === 'apartment' ? (
        <BranchingRoleplay key="apt" accentClass="bg-rose-600" steps={APARTMENT_STEPS} />
      ) : (
        <BranchingRoleplay key="mkt" accentClass="bg-emerald-600" steps={MARKET_STEPS} />
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 10: health-emergency-card                                             */
/* -------------------------------------------------------------------------- */

interface SymptomItem {
  id: string;
  labelId: string;
  mkNoun: string;
  latin: string;
  kind: 'pain' | 'have';
  sentenceMk: string;
}

const SYMPTOMS: SymptomItem[] = [
  { id: 'head', labelId: 'Sakit kepala', mkNoun: 'глава', latin: 'glava', kind: 'pain', sentenceMk: 'главата' },
  { id: 'stomach', labelId: 'Sakit perut', mkNoun: 'стомак', latin: 'stomak', kind: 'pain', sentenceMk: 'стомакот' },
  { id: 'tooth', labelId: 'Sakit gigi', mkNoun: 'заб', latin: 'zab', kind: 'pain', sentenceMk: 'забот' },
  { id: 'throat', labelId: 'Sakit tenggorokan', mkNoun: 'грло', latin: 'grlo', kind: 'pain', sentenceMk: 'грлото' },
  { id: 'back', labelId: 'Sakit punggung', mkNoun: 'грб', latin: 'grb', kind: 'pain', sentenceMk: 'грбот' },
  { id: 'fever', labelId: 'Demam / panas', mkNoun: 'температура', latin: 'temperatura', kind: 'have', sentenceMk: 'температура' },
  { id: 'cough', labelId: 'Batuk', mkNoun: 'кашлица', latin: 'kashlica', kind: 'have', sentenceMk: 'кашлица' },
  { id: 'dizzy', labelId: 'Pusing berputar', mkNoun: 'вртоглавица', latin: 'vrtoglavica', kind: 'have', sentenceMk: 'вртоглавица' },
  { id: 'allergy', labelId: 'Reaksi alergi', mkNoun: 'алергија', latin: 'alergija', kind: 'have', sentenceMk: 'алергија' },
];

const DURATIONS = [
  { id: 'today', label: 'Sejak hari ini', mk: 'од денес' },
  { id: 'yesterday', label: 'Sejak kemarin', mk: 'од вчера' },
  { id: 'three', label: 'Sudah 3 hari', mk: 'веќе три дена' },
];

export const HealthEmergencyCardLab: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['head', 'fever']);
  const [durationId, setDurationId] = useState<string>('today');
  const [place, setPlace] = useState<'doctor' | 'pharmacy'>('doctor');
  const [hasDrugAllergy, setHasDrugAllergy] = useState<boolean>(false);

  const toggleSymptom = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const cardTextMk = useMemo(() => {
    const picked = SYMPTOMS.filter((s) => selectedIds.includes(s.id));
    const painParts = picked.filter((s) => s.kind === 'pain').map((s) => s.sentenceMk);
    const haveParts = picked.filter((s) => s.kind === 'have').map((s) => s.sentenceMk);
    const dur = DURATIONS.find((d) => d.id === durationId)?.mk ?? 'од денес';

    const lines: string[] = ['Добар ден.'];
    if (painParts.length === 1) {
      lines.push(`Ме боли ${painParts[0]} (${dur}).`);
    } else if (painParts.length > 1) {
      lines.push(`Ме болат ${painParts.join(' и ')} (${dur}).`);
    }
    if (haveParts.length > 0) {
      lines.push(`Имам ${haveParts.join(' и ')} (${dur}).`);
    }
    if (picked.length === 0) {
      lines.push('Не се чувствувам добро.');
    }
    lines.push(
      hasDrugAllergy
        ? 'Имам алергија на лекови (ве молам проверете!).'
        : 'Немам позната алергија на лекови.'
    );
    lines.push(
      place === 'pharmacy'
        ? 'Што можете да ми препорачате?'
        : 'Може ли да ме прегледа доктор, ве молам?'
    );
    return lines.join(' ');
  }, [selectedIds, durationId, place, hasDrugAllergy]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800 dark:bg-red-900/50 dark:text-red-300">
          <HeartPulse className="h-3.5 w-3.5" /> Lab Interaktif · Modul 10
        </span>
        <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Kartu Kesehatan, Gejala &amp; Nomor Darurat Makedonia
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pilih keluhan tubuh untuk membuat kartu Makedonia siap tunjuk ke dokter atau apoteker.
        </p>
      </div>

      {/* Emergency numbers strip */}
      <div className="mb-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          { num: '112', label: 'Darurat Terpadu', sub: 'Eropa / Umum', bg: 'bg-red-600 text-white' },
          { num: '192', label: 'Polisi', sub: 'Полиција', bg: 'bg-sky-700 text-white' },
          { num: '193', label: 'Pemadam', sub: 'Пожарна', bg: 'bg-orange-600 text-white' },
          { num: '194', label: 'Ambulans', sub: 'Итна помош', bg: 'bg-rose-700 text-white' },
        ].map((e) => (
          <div key={e.num} className={`rounded-2xl p-3 shadow-sm ${e.bg}`}>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black tracking-tight">{e.num}</span>
              <Phone className="h-4 w-4 opacity-85" />
            </div>
            <p className="mt-0.5 text-xs font-bold">{e.label}</p>
            <p className="text-[11px] opacity-90">{e.sub}</p>
          </div>
        ))}
      </div>

      <p className="mb-4 flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        <ShieldAlert className="h-4 w-4 shrink-0" />
        <span>
          Kartu ini alat bantu komunikasi bahasa saja (bukan diagnosis medis). Dalam keadaan darurat, hubungi langsung{' '}
          <strong>112</strong> atau <strong>194</strong> dari ponsel Anda.
        </span>
      </p>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {/* Place toggle */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPlace('doctor')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                place === 'doctor'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Stethoscope className="h-4 w-4" /> Dokter / RS (Болница)
            </button>
            <button
              type="button"
              onClick={() => setPlace('pharmacy')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                place === 'pharmacy'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Pill className="h-4 w-4" /> Apotek (Аптека)
            </button>
          </div>

          {/* Symptoms */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Pilih keluhan / bagian tubuh:
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SYMPTOMS.map((s) => {
                const active = selectedIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleSymptom(s.id)}
                    className={`rounded-xl border-2 p-2.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-red-500 bg-red-50 dark:border-red-400 dark:bg-red-950/60'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">{s.mkNoun}</p>
                    <p className="font-mono text-[10px] text-red-700 dark:text-red-400">{s.latin}</p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">{s.labelId}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration & allergy */}
          <div className="flex flex-wrap gap-2">
            {DURATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDurationId(d.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                  durationId === d.id
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {d.label} ({d.mk})
              </button>
            ))}
            <button
              type="button"
              onClick={() => setHasDrugAllergy((p) => !p)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                hasDrugAllergy
                  ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {hasDrugAllergy ? '✓ Ada alergi obat' : 'Tidak ada alergi obat'}
            </button>
          </div>
        </div>

        {/* Ready-to-show card */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-red-300 bg-red-50/70 p-4 lg:col-span-5 dark:border-red-800 dark:bg-red-950/40">
          <div>
            <span className="text-xs font-bold uppercase tracking-wide text-red-800 dark:text-red-300">
              Kartu Siap Tunjuk ({place === 'doctor' ? 'Dokter / RS' : 'Apotek'})
            </span>
            <p className="mt-2 rounded-xl bg-white p-4 text-lg font-extrabold leading-relaxed text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white">
              {cardTextMk}
            </p>
            <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
              Tip tata bahasa: 1 bagian sakit pakai <strong>&quot;Ме боли...&quot;</strong>, lebih dari 1 pakai{' '}
              <strong>&quot;Ме болат...&quot;</strong>.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <CopyInlineButton text={cardTextMk} label="Salin Kartu" />
            <MkSpeakButton text={cardTextMk} label="Dengar" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 11: work-admin-roleplay                                               */
/* -------------------------------------------------------------------------- */

const POLICE_STEPS: RoleplayStep[] = [
  {
    speaker: 'Petugas Polisi (Полиција)',
    lineMk: 'Добар ден! Повелете, како можам да ви помогнам?',
    lineLatin: 'Dobar den! Povelete, kako mozham da vi pomognam?',
    lineId: 'Selamat siang! Silakan, ada yang bisa saya bantu?',
    options: [
      {
        mk: 'Добар ден. Сакам да ја пријавам мојата адреса за бел картон.',
        latin: 'Dobar den. Sakam da ja prijavam mojata adresa za bel karton.',
        id: 'Selamat siang. Saya ingin mendaftarkan alamat saya untuk bel karton.',
        isBest: true,
        feedback: 'Jelas dan resmi! Pendaftaran alamat (бел картон) wajib dicek sesuai ketentuan terbaru MVR (lazimnya 12 jam untuk hotel / 48 jam untuk hunian pribadi).',
      },
      {
        mk: 'Каде е маркетот?',
        latin: 'Kade e marketot?',
        id: 'Di mana supermarketnya?',
        isBest: false,
        feedback: 'Bukan tujuan utama di loket registrasi polisi.',
      },
      {
        mk: 'Здраво друже, имаш ли кафе?',
        latin: 'Zdravo druzhe, imash li kafe?',
        id: 'Hai bro, punya kopi nggak?',
        isBest: false,
        feedback: 'Sangat tidak pantas untuk petugas kepolisian resmi.',
      },
    ],
  },
  {
    speaker: 'Petugas Polisi (Полиција)',
    lineMk: 'Дајте ми го пасошот и договорот за станот, ве молам.',
    lineLatin: 'Dajte mi go pasoshot i dogovorot za stanot, ve molam.',
    lineId: 'Tolong berikan paspor dan kontrak apartemen Anda.',
    options: [
      {
        mk: 'Повелете, еве ги документите. Повторете побавно, ве молам.',
        latin: 'Povelete, eve gi dokumentite. Povtorete pobavno, ve molam.',
        id: 'Silakan, ini dokumen-dokumennya. Tolong ulangi lebih pelan ya.',
        isBest: true,
        feedback: 'Sempurna! Sopan menyerahkan dokumen sekaligus meminta bicara pelan jika belum paham detail.',
      },
      {
        mk: 'Немам ништо, чао!',
        latin: 'Nemam nishto, chao!',
        id: 'Saya nggak punya apa-apa, dadah!',
        isBest: false,
        feedback: 'Tanpa paspor, registrasi tidak bisa diproses.',
      },
      {
        mk: 'Колку чини ова?',
        latin: 'Kolku chini ova?',
        id: 'Berapa harganya ini?',
        isBest: false,
        feedback: 'Pastikan menyerahkan dokumen yang diminta terlebih dahulu.',
      },
    ],
  },
  {
    speaker: 'Petugas Polisi (Полиција)',
    lineMk: 'Во ред е, потпишете тука. Еве го вашиот бел картон.',
    lineLatin: 'Vo red e, potpishete tuka. Eve go vashiot bel karton.',
    lineId: 'Baik, tanda tangan di sini. Ini bel karton Anda.',
    options: [
      {
        mk: 'Ви благодарам многу! Дали треба копија?',
        latin: 'Vi blagodaram mnogu! Dali treba kopija?',
        id: 'Terima kasih banyak! Apakah saya perlu menyimpan salinan/kopian?',
        isBest: true,
        feedback: 'Cerdas! Selalu simpan foto/salinan бел картон Anda selama berada di Makedonia.',
      },
      {
        mk: 'Не сакам хартија.',
        latin: 'Ne sakam hartija.',
        id: 'Saya tidak mau kertas.',
        isBest: false,
        feedback: 'Jangan pernah menolak bukti registrasi resmi Anda!',
      },
      {
        mk: 'Добро утро!',
        latin: 'Dobro utro!',
        id: 'Selamat pagi!',
        isBest: false,
        feedback: 'Waktu menutup urusan lebih pas mengucapkan "Ви благодарам многу!".',
      },
    ],
  },
];

const BANK_SIM_STEPS: RoleplayStep[] = [
  {
    speaker: 'Staf Toko Telekom / Bank',
    lineMk: 'Добар ден! Што ви треба денес?',
    lineLatin: 'Dobar den! Shto vi treba denes?',
    lineId: 'Selamat siang! Apa yang Anda perlukan hari ini?',
    options: [
      {
        mk: 'Сакам припејд СИМ-картичка со интернет, ве молам.',
        latin: 'Sakam pripejd SIM-kartichka so internet, ve molam.',
        id: 'Saya mau kartu SIM prabayar dengan paket internet, tolong.',
        isBest: true,
        feedback: 'Langsung tepat sasaran! Ingat membawa paspor saat membeli SIM lokal.',
      },
      {
        mk: 'Ме боли забот.',
        latin: 'Me boli zabot.',
        id: 'Gigi saya sakit.',
        isBest: false,
        feedback: 'Salah tempat — untuk sakit gigi, pergi ke dokter gigi (стоматолог)!',
      },
      {
        mk: 'Сакам пилешки ражнич.',
        latin: 'Sakam pileshki razhnich.',
        id: 'Saya mau sate ayam.',
        isBest: false,
        feedback: 'Itu menu restoran (кафана).',
      },
    ],
  },
  {
    speaker: 'Staf Bank',
    lineMk: 'За сметка во банка, потребен е пасош и адреса на живеење.',
    lineLatin: 'Za smetka vo banka, potreben e pasosh i adresa na zhiveenje.',
    lineId: 'Untuk rekening bank, perlu paspor dan alamat tempat tinggal.',
    options: [
      {
        mk: 'Извинете, може ли да повторите побавно? Дали прифаќате бел картон?',
        latin: 'Izvinete, mozhe li da povtorite pobavno? Dali prifakjate bel karton?',
        id: 'Maaf, boleh ulangi lebih pelan? Apakah Anda menerima bel karton?',
        isBest: true,
        feedback: 'Mantap! Menanyakan dokumen bukti alamat menghindari bolak-balik ke bank.',
      },
      {
        mk: 'Не, немам пари никогаш.',
        latin: 'Ne, nemam pari nikogash.',
        id: 'Tidak, saya tidak pernah punya uang.',
        isBest: false,
        feedback: 'Kurang tepat secara konteks administrasi bank.',
      },
      {
        mk: 'Каде е плажата?',
        latin: 'Kade e plazhata?',
        id: 'Di mana pantainya?',
        isBest: false,
        feedback: 'Tidak nyambung dengan pembukaan rekening bank.',
      },
    ],
  },
  {
    speaker: 'Staf Bank',
    lineMk: 'Картичката ќе биде готова за пет работни дена.',
    lineLatin: 'Kartichkata kje bide gotova za pet rabotni dena.',
    lineId: 'Kartunya akan siap dalam lima hari kerja.',
    options: [
      {
        mk: 'Одлично, ви благодарам! Ќе дојдам следната недела.',
        latin: 'Odlichno, vi blagodaram! Kje dojdam slednata nedela.',
        id: 'Bagus sekali, terima kasih! Saya akan datang minggu depan.',
        isBest: true,
        feedback: 'Mantap — memakai bentuk masa depan "ќе дојдам" (saya akan datang)!',
      },
      {
        mk: 'Дојдов вчера.',
        latin: 'Dojdov vchera.',
        id: 'Saya datang kemarin.',
        isBest: false,
        feedback: 'Kontras waktu salah — itu masa lampau.',
      },
      {
        mk: 'Ајвар и леб!',
        latin: 'Ajvar i leb!',
        id: 'Ajvar dan roti!',
        isBest: false,
        feedback: 'Tidak relevan di loket bank.',
      },
    ],
  },
];

const WORK_STEPS: RoleplayStep[] = [
  {
    speaker: 'Rekan Kerja (Колега)',
    lineMk: 'Утре наутро сме во прва смена од седум часот.',
    lineLatin: 'Utre nautro sme vo prva smena od sedum chasot.',
    lineId: 'Besok pagi kita masuk shift pertama mulai jam tujuh.',
    options: [
      {
        mk: 'Повторете побавно, ве молам. Во колку часот почнуваме?',
        latin: 'Povtorete pobavno, ve molam. Vo kolku chasot pochnuvame?',
        id: 'Tolong ulangi lebih pelan. Kita mulai jam berapa?',
        isBest: true,
        feedback: 'Bagus! Mengonfirmasi jam kerja mencegah salah jadwal shift.',
      },
      {
        mk: 'Јас не знам ништо, спијам.',
        latin: 'Jas ne znam nishto, spijam.',
        id: 'Saya nggak tahu apa-apa, saya tidur.',
        isBest: false,
        feedback: 'Terdengar kurang profesional untuk koordinasi kerja.',
      },
      {
        mk: 'Без свинско, ве молам.',
        latin: 'Bez svinsko, ve molam.',
        id: 'Tanpa babi, tolong.',
        isBest: false,
        feedback: 'Itu catatan diet makanan, bukan balasan jadwal shift.',
      },
    ],
  },
  {
    speaker: 'Rekan Kerja (Колега)',
    lineMk: 'Почнуваме во 07:00. Кога имаш пауза денес?',
    lineLatin: 'Pochnuvame vo 07:00. Koga imash pauza denes?',
    lineId: 'Kita mulai jam 07.00. Kapan jam istirahat kamu hari ini?',
    options: [
      {
        mk: 'Паузата ми е во дванаесет и пол.',
        latin: 'Pauzata mi e vo dvanaeset i pol.',
        id: 'Istirahat saya jam setengah satu (12:30).',
        isBest: true,
        feedback: 'Fasih! "дванаесет и пол" = 12:30!',
      },
      {
        mk: 'Барам болница.',
        latin: 'Baram bolnica.',
        id: 'Saya mencari rumah sakit.',
        isBest: false,
        feedback: 'Tidak menjawab pertanyaan jam istirahat.',
      },
      {
        mk: 'Соблечете ги чевлите.',
        latin: 'Soblechete gi chevlite.',
        id: 'Lepas sepatunya.',
        isBest: false,
        feedback: 'Hanya relevan di pintu masuk rumah pribadi.',
      },
    ],
  },
  {
    speaker: 'Manajer Shift',
    lineMk: 'Можете ли да останете еден час подолго во петок?',
    lineLatin: 'Mozhete li da ostanete eden chas podolgo vo petok?',
    lineId: 'Bisakah Anda tinggal satu jam lebih lama hari Jumat?',
    options: [
      {
        mk: 'Може ли да го запишете ова и да проверам со распоредот?',
        latin: 'Mozhe li da go zapishete ova i da proveram so rasporedot?',
        id: 'Boleh tolong dituliskan dulu supaya saya cek jadwal saya?',
        isBest: true,
        feedback: 'Sangat profesional dan aman! Meminta catatan tertulis menghindari miskomunikasi bahasa.',
      },
      {
        mk: 'Да, чао!',
        latin: 'Da, chao!',
        id: 'Ya, dadah!',
        isBest: false,
        feedback: 'Terlalu singkat tanpa memastikan jadwal tertulis.',
      },
      {
        mk: 'Колку чини пиперка?',
        latin: 'Kolku chini piperka?',
        id: 'Berapa harga paprika?',
        isBest: false,
        feedback: 'Tidak nyambung dengan percakapan jadwal kerja.',
      },
    ],
  },
];

const RESCUE_PHRASES = [
  { mk: 'Повторете побавно, ве молам.', latin: 'Povtorete pobavno, ve molam.', id: 'Tolong ulangi lebih pelan.' },
  { mk: 'Не разбирам добро, ученик сум.', latin: 'Ne razbiram dobro, uchenik sum.', id: 'Saya belum paham betul, saya masih belajar.' },
  { mk: 'Можете ли да го запишете ова?', latin: 'Mozhete li da go zapishete ova?', id: 'Bisakah Anda menuliskan ini?' },
];

export const WorkAdminRoleplayLab: React.FC = () => {
  const [tab, setTab] = useState<'police' | 'bank' | 'work'>('police');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
          <Briefcase className="h-3.5 w-3.5" /> Lab Interaktif · Modul 11
        </span>
        <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Roleplay Kantor, Bank, SIM &amp; <em>Бел Картон</em>
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Latih situasi resmi di Makedonia Utara — selalu cek aturan imigrasi &amp; perbankan terbaru di kedutaan/MVR.
        </p>
      </div>

      {/* Rescue communication bar */}
      <div className="mb-4 grid grid-cols-1 gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 p-3 md:grid-cols-3 dark:border-sky-800 dark:bg-sky-950/40">
        {RESCUE_PHRASES.map((r) => (
          <div
            key={r.mk}
            className="flex flex-col justify-between rounded-xl bg-white p-2.5 shadow-xs dark:bg-slate-900"
          >
            <div>
              <p className="text-xs font-extrabold text-slate-900 dark:text-white">{r.mk}</p>
              <p className="font-mono text-[10px] text-sky-700 dark:text-sky-400">{r.latin}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{r.id}</p>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <CopyInlineButton text={r.mk} label="Salin" />
              <MkSpeakButton text={r.mk} compact />
            </div>
          </div>
        ))}
      </div>

      {/* Scenario tabs */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'police', label: 'Registrasi Polisi (бел картон)', icon: FileBadge2 },
            { id: 'bank', label: 'Bank & SIM Card', icon: Landmark },
            { id: 'work', label: 'Shift Kerja & Rekan', icon: Users },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                tab === t.id
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === 'police' && <BranchingRoleplay key="pol" accentClass="bg-amber-600" steps={POLICE_STEPS} />}
      {tab === 'bank' && <BranchingRoleplay key="bnk" accentClass="bg-teal-600" steps={BANK_SIM_STEPS} />}
      {tab === 'work' && <BranchingRoleplay key="wrk" accentClass="bg-indigo-600" steps={WORK_STEPS} />}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  LAB 12: culture-season-challenge                                          */
/* -------------------------------------------------------------------------- */

type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

interface SeasonMeta {
  id: SeasonId;
  mk: string;
  latin: string;
  labelId: string;
  tempSkopje: string;
  recommended: string[];
  avoid: string[];
  tip: string;
}

const SEASONS: SeasonMeta[] = [
  {
    id: 'spring',
    mk: 'Пролет',
    latin: 'Prolet',
    labelId: 'Musim Semi',
    tempSkopje: '±10–22°C (berubah cepat & kadang hujan)',
    recommended: ['light-jacket', 'umbrella', 'layers', 'tshirt'],
    avoid: ['winter-boots', 'gloves'],
    tip: 'Cuaca pagi di Skopje masih sejuk walau siang hangat — sistem pakaian berlapis ("слоевита облека") paling aman!',
  },
  {
    id: 'summer',
    mk: 'Лето',
    latin: 'Leto',
    labelId: 'Musim Panas',
    tempSkopje: '±28–38°C (kering & terik!)',
    recommended: ['tshirt', 'sunglasses', 'sunscreen', 'sandals'],
    avoid: ['heavy-coat', 'scarf', 'gloves', 'winter-boots'],
    tip: 'Musim panas Skopje bahkan bisa lebih terik dari Bali! Bawa kacamata hitam, tabir surya, dan botol air.',
  },
  {
    id: 'autumn',
    mk: 'Есен',
    latin: 'Esen',
    labelId: 'Musim Gugur',
    tempSkopje: '±8–18°C (angin sejuk & hujan)',
    recommended: ['light-jacket', 'raincoat', 'umbrella', 'layers'],
    avoid: ['sandals'],
    tip: 'Di akhir Oktober–November malam sudah menggigil bagi pendatang Bali. Siapkan jas hujan dan sepatu tertutup.',
  },
  {
    id: 'winter',
    mk: 'Зима',
    latin: 'Zima',
    labelId: 'Musim Dingin',
    tempSkopje: '±-5 s.d. +5°C (salju & es)',
    recommended: ['heavy-coat', 'scarf', 'gloves', 'winter-boots', 'layers'],
    avoid: ['sandals', 'tshirt'],
    tip: 'Sangat berbeda dari Bali (26–32°C)! Jangan lupakan sarung tangan, kupluk, dan sepatu bot anti-selip.',
  },
];

const PACK_ITEMS = [
  { id: 'heavy-coat', mk: 'дебела јакна', label: 'Jaket tebal musim dingin' },
  { id: 'scarf', mk: 'шал и капа', label: 'Syal & kupluk hangat' },
  { id: 'gloves', mk: 'ракавици', label: 'Sarung tangan' },
  { id: 'winter-boots', mk: 'зимски чизми', label: 'Sepatu bot salju' },
  { id: 'umbrella', mk: 'чадор', label: 'Payung lipat' },
  { id: 'raincoat', mk: 'мантил за дожд', label: 'Jas hujan' },
  { id: 'light-jacket', mk: 'лесна јакна', label: 'Jaket ringan / windbreaker' },
  { id: 'layers', mk: 'слоевита облека', label: 'Pakaian berlapis' },
  { id: 'tshirt', mk: 'маица', label: 'Kaus tipis katun' },
  { id: 'sunglasses', mk: 'очила за сонце', label: 'Kacamata hitam' },
  { id: 'sunscreen', mk: 'крема за сонце', label: 'Tabir surya' },
  { id: 'sandals', mk: 'сандали', label: 'Sandal terbuka' },
];

const ETIQUETTE_SCENARIOS = [
  {
    id: 'shoes',
    title: '1. Masuk ke Rumah Teman (Lepas Sepatu)',
    prompt: 'Saat tiba di rumah warga Makedonia, Anda melihat rak sandal rumah di dekat pintu.',
    options: [
      { label: 'Lepas sepatu & pakai влечки (sandal rumah) yang ditawarkan', ok: true, why: 'Tepat! Melepas sepatu adalah norma kesopanan kuat di Makedonia — mirip di rumah Indonesia/Bali.' },
      { label: 'Tetap pakai sepatu bot basah ke ruang tamu', ok: false, why: 'Kurang sopan dan mengotori karpet rumah tuan rumah.' },
      { label: 'Langsung buka kulkas sendiri', ok: false, why: 'Tunggu tuan rumah mempersilakan duduk & makan.' },
    ],
  },
  {
    id: 'toast',
    title: '2. Bersulang "На здравје!"',
    prompt: 'Semua orang mengangkat gelas (jus/air/minuman) dan berkata "На здравје!". Apa yang Anda lakukan?',
    options: [
      { label: 'Balas "На здравје!" sambil menatap mata singkat', ok: true, why: 'Hangat & sesuai adat lokal! "На здравје!" juga berarti "semoga sehat" saat seseorang bersin atau selesai makan.' },
      { label: 'Menoleh ke samping dan diam saja', ok: false, why: 'Menghindari kontak mata saat bersulang sering dianggap canggung secara budaya.' },
      { label: 'Berdiri di kursi dan berteriak "Добра ноќ!"', ok: false, why: '"Добра ноќ" artinya selamat tidur!' },
    ],
  },
  {
    id: 'slava',
    title: '3. Diundang ke Perayaan Keluarga (Слава)',
    prompt: 'Rekan Anda mengundang ke pesta rumah/Слава. Hadiah kecil apa yang paling aman dibawa?',
    options: [
      { label: 'Kopi bubuk bagus, cokelat, atau buah-buahan', ok: true, why: 'Klasik dan aman — bahkan cocok untuk tamu non-alkohol! Tuan rumah akan sangat senang.' },
      { label: 'Datang dengan tangan kosong lalu minta dibayar transport', ok: false, why: 'Membawa buah tangan kecil menunjukkan penghargaan hangat kepada tuan rumah.' },
      { label: 'Kartu kosong tanpa salam', ok: false, why: 'Lebih bermakna membawa bingkisan sederhana (kopi/cokelat/kue).' },
    ],
  },
  {
    id: 'flowers',
    title: '4. Membawa Buket Bunga untuk Tuan Rumah',
    prompt: 'Anda ingin membeli bunga mawar sebagai ucapan terima kasih di toko bunga Skopje.',
    options: [
      { label: 'Pilih jumlah GANJIL (mis. 3, 5, atau 7 tangkai)', ok: true, why: 'Benar! Di Makedonia & banyak negara Balkan/Slavia, jumlah genap lazimnya untuk pemakaman.' },
      { label: 'Pilih tepat 6 atau 8 tangkai biar rata', ok: false, why: 'Hati-hati — buket berjumlah genap biasanya dikaitkan dengan suasana duka.' },
      { label: 'Cabut bunga dari taman kota', ok: false, why: 'Tentu tidak sopan dan melanggar aturan kota.' },
    ],
  },
  {
    id: 'address',
    title: '5. Sapaan ke Orang yang Baru Dikenal',
    prompt: 'Anda bertemu ibu teman Anda untuk pertama kalinya. Sapaan mana yang tepat?',
    options: [
      { label: '"Добар ден, мило ми е!" (pakai Вие)', ok: true, why: 'Sopan, hangat, dan selaras dengan adat hormat orang Bali kepada yang lebih tua!' },
      { label: '"Како си ти?" sambil menepuk pundak', ok: false, why: 'Terlalu santai pada pertemuan pertama dengan orang tua.' },
      { label: '"Еј, што има?"', ok: false, why: 'Itu slang teman sebaya.' },
    ],
  },
  {
    id: 'nod',
    title: '6. Menghindari Salah Paham Anggukan Kepala',
    prompt: 'Seorang kakek di desa menggerakkan kepalanya miring ke atas/samping dengan ekspresi datar saat menjawab pertanyaan Anda.',
    options: [
      { label: 'Konfirmasi pelan secara verbal: "Да или не?" (Ya atau tidak?)', ok: true, why: 'Paling aman! Gerakan kepala di beberapa wilayah Balkan berbeda dengan kebiasaan Indonesia — selalu cek jawaban verbal.' },
      { label: 'Langsung yakin pasti jawabannya "ya"', ok: false, why: 'Risiko salah paham tinggi jika hanya mengandalkan gerakan kepala singkat.' },
      { label: 'Langsung marah karena merasa dicuekin', ok: false, why: 'Biasanya hanya perbedaan gerak tubuh budaya.' },
    ],
  },
];

export const CultureSeasonChallengeLab: React.FC = () => {
  const [subTab, setSubTab] = useState<'packer' | 'etiquette'>('packer');
  const [seasonId, setSeasonId] = useState<SeasonId>('winter');
  const [packedIds, setPackedIds] = useState<string[]>(['heavy-coat', 'scarf', 'gloves']);
  const [etiqAnswers, setEtiqAnswers] = useState<Record<string, number>>({});

  const season = useMemo(() => SEASONS.find((s) => s.id === seasonId) ?? SEASONS[3], [seasonId]);

  const toggleItem = (id: string) => {
    setPackedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const goodCount = packedIds.filter((id) => season.recommended.includes(id)).length;
  const badItems = packedIds.filter((id) => season.avoid.includes(id));
  const missingItems = season.recommended.filter((id) => !packedIds.includes(id));

  const etiqCorrect = ETIQUETTE_SCENARIOS.reduce((acc, sc) => {
    const picked = etiqAnswers[sc.id];
    return acc + (picked !== undefined && sc.options[picked].ok ? 1 : 0);
  }, 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
          <Snowflake className="h-3.5 w-3.5" /> Lab Interaktif · Modul 12
        </span>
        <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Koper 4 Musim (Bali vs Makedonia) &amp; Tantangan Etiket
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Siapkan pakaian yang tepat tanpa seret-dan-lepas (cukup ketuk!), lalu uji 6 situasi etiket bertamu.
        </p>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSubTab('packer')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer sm:text-sm ${
            subTab === 'packer'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Luggage className="h-4 w-4" /> Koper 4 Musim
        </button>
        <button
          type="button"
          onClick={() => setSubTab('etiquette')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer sm:text-sm ${
            subTab === 'etiquette'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" /> 6 Tantangan Etiket ({etiqCorrect}/6)
        </button>
      </div>

      {subTab === 'packer' && (
        <div className="space-y-4">
          {/* Season picker */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { id: 'spring' as SeasonId, icon: Leaf, label: 'Пролет (Semi)' },
              { id: 'summer' as SeasonId, icon: Sun, label: 'Лето (Panas)' },
              { id: 'autumn' as SeasonId, icon: CloudRain, label: 'Есен (Gugur)' },
              { id: 'winter' as SeasonId, icon: Snowflake, label: 'Зима (Dingin)' },
            ].map((s) => {
              const Icon = s.icon;
              const active = seasonId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSeasonId(s.id);
                    setPackedIds([]);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* Climate compare strip */}
          <div className="grid grid-cols-1 gap-2 rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-xs sm:grid-cols-2 dark:border-blue-800 dark:bg-blue-950/40">
            <div>
              <span className="font-bold text-orange-700 dark:text-orange-400">Bali / Tropis:</span> ±26–32°C sepanjang tahun (panas &amp; lembap).
            </div>
            <div>
              <span className="font-bold text-blue-800 dark:text-blue-300">
                Skopje ({season.mk} · {season.labelId}):
              </span>{' '}
              {season.tempSkopje}
            </div>
          </div>

          {/* Tap-to-pack grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {PACK_ITEMS.map((item) => {
              const packed = packedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`rounded-xl border-2 p-2.5 text-left transition cursor-pointer ${
                    packed
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200 dark:border-blue-400 dark:bg-blue-950/60 dark:ring-blue-800'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">{item.mk}</span>
                    <span
                      className={`h-4 w-4 shrink-0 rounded-full text-center text-[10px] font-bold leading-4 ${
                        packed ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500 dark:bg-slate-700'
                      }`}
                    >
                      {packed ? '✓' : '+'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">{item.label}</p>
                </button>
              );
            })}
          </div>

          {/* Verdict */}
          <div
            className={`space-y-2 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
              missingItems.length === 0 && badItems.length === 0
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-extrabold">
                Skor Koper {season.mk}: {goodCount}/{season.recommended.length} perlengkapan penting
              </span>
              {missingItems.length === 0 && badItems.length === 0 && (
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  Siap Berangkat!
                </span>
              )}
            </div>
            {missingItems.length > 0 && (
              <p>
                <strong>Masih perlu ditambah:</strong>{' '}
                {missingItems
                  .map((id) => PACK_ITEMS.find((p) => p.id === id)?.label)
                  .filter(Boolean)
                  .join(', ')}
                .
              </p>
            )}
            {badItems.length > 0 && (
              <p className="flex items-start gap-1.5 text-amber-800 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>Kurang cocok untuk {season.labelId}:</strong>{' '}
                  {badItems
                    .map((id) => PACK_ITEMS.find((p) => p.id === id)?.label)
                    .filter(Boolean)
                    .join(', ')}
                  .
                </span>
              </p>
            )}
            <p className="text-xs opacity-90">
              <strong>Tips {season.mk}:</strong> {season.tip}
            </p>
          </div>
        </div>
      )}

      {subTab === 'etiquette' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ETIQUETTE_SCENARIOS.map((sc) => {
            const picked = etiqAnswers[sc.id];
            const pickedOpt = picked !== undefined ? sc.options[picked] : null;
            return (
              <div
                key={sc.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50"
              >
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{sc.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{sc.prompt}</p>
                <div className="mt-3 space-y-1.5">
                  {sc.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
                    if (isPicked && opt.ok) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (isPicked && !opt.ok) {
                      cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                    }
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setEtiqAnswers((prev) => ({ ...prev, [sc.id]: idx }))}
                        className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${cls}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {pickedOpt && (
                  <p
                    className={`mt-2.5 rounded-lg p-2 text-[11px] leading-snug ${
                      pickedOpt.ok
                        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                        : 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                    }`}
                  >
                    <strong>{pickedOpt.ok ? 'Tepat!' : 'Perhatikan:'}</strong> {pickedOpt.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
