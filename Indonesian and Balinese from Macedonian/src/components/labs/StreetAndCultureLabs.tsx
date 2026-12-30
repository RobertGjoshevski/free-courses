import React, { useState } from 'react';
import {
  MessageCircleHeart,
  HeartPulse,
  Laugh,
  Flame,
  Lock,
  Unlock,
  Phone,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { LabShell, SpeakButton, CopyButton, DialectPill } from './labShared';
import { useCourse } from '../../context/CourseContext';

/* ============================================================================
 * 9. CHAT & ROMANCE SIMULATOR (`chat-romance-simulator`)
 * ============================================================================ */

interface ChatReply {
  text: string;
  mk: string;
  gloss: string;
  sweetDelta: number;
  herReply: string;
  herMk: string;
  tone: 'sweet' | 'funny' | 'oops';
}

interface ChatStage {
  herMsg: string;
  herMk: string;
  replies: ChatReply[];
}

const CHAT_STAGES: ChatStage[] = [
  {
    herMsg: 'Sygg, lagi ngapain? Udah makan blm? 🥺',
    herMk: 'Душо, што правиш? Дали веќе јадеше?',
    replies: [
      {
        text: 'Udah mkn sayang, skrg kangen bgt sm yg jegeg di Buleleng wkwk 😘',
        mk: 'Веќе јадев душо, сега ептен ми фали убавата во Булеленг хаха',
        gloss: 'mkn=makan, skrg=sekarang, bgt=banget, yg=yang, jegeg=убава (Bali), wkwk=хаха',
        sweetDelta: 25,
        herReply: 'Ih gombal bgt sih!! Wkwk tp seneng dengernya 🥰',
        herMk: 'Еј колку си слаткоречив!! Хаха ама мило ми е да го слушнам',
        tone: 'sweet',
      },
      {
        text: 'Blm. Lagi mager bgt nih, gk mau gerak',
        mk: 'Уште не. Многу ме мрзи, не ми се станува',
        gloss: 'blm=belum, mager=мрзелив, gk=nggak (не)',
        sweetDelta: 5,
        herReply: 'Yaudah ntr jgn lupa mkn ya, jgn sakit 😔',
        herMk: 'Добро, подоцна не заборавај да јадеш, да не се разболиш',
        tone: 'funny',
      },
      {
        text: 'Gk tau, terserah.',
        mk: 'Не знам, сеедно.',
        gloss: 'Сув одговор — опасен во секоја врска!',
        sweetDelta: -25,
        herReply: 'Kok dingin bgt sih? Yaudah deh...',
        herMk: 'Зошто си толку ладен? Добро де… (аларм за ngambek!)',
        tone: 'oops',
      },
    ],
  },
  {
    herMsg: 'Besok km jd dtg ke rumah? Bapak sm Meme nanyain lho! Nggih pak? 😅',
    herMk: 'Утре сигурно доаѓаш дома? Тато и мама прашуваат! (nggih = учтиво „да“ на балиски)',
    replies: [
      {
        text: 'Nggih jegeg! Pasti dtg, aku bawa oleh-oleh buat Bapak & Meme ya ❤️',
        mk: 'Да, убава! Сигурно доаѓам, ќе донесам подарок за тато и мама!',
        gloss: 'nggih=учтиво да (Alus!), oleh-oleh=подарок/храна',
        sweetDelta: 30,
        herReply: 'Yeayy!! Meme pasti seneng bgt! Hati-hati di jalan yaa 💖',
        herMk: 'Јееј! Мама сигурно ептен ќе се израдува! Внимателно по пат!',
        tone: 'sweet',
      },
      {
        text: 'Otw besok jam karet wkwk, de ngambul nah!',
        mk: 'Тргнувам утре по балиско „гумено време“ хаха, не се лути!',
        gloss: 'otw=на пат, jam karet=гумено време, de ngambul=не се лути (Buleleng!)',
        sweetDelta: 15,
        herReply: 'Wkwkwk bisa aja km pake bahasa Buleleng! Jgn telat bgt yaa 😂',
        herMk: 'Хахаха браво што користиш булеленшки! Ама не доцни многу',
        tone: 'funny',
      },
      {
        text: 'Liat nanti deh, males ketemu org tua',
        mk: 'Ќе видиме, ме мрзи да ги гледам твоите',
        gloss: 'Многу неучтиво кон балиско семејство!',
        sweetDelta: -30,
        herReply: 'Beneran gitu? Aku sedih bgt dengernya… 😢',
        herMk: 'Навистина така? Ептен ме растажи…',
        tone: 'oops',
      },
    ],
  },
  {
    herMsg: 'Sori ya td aku agak ngambek dikit… 🥺',
    herMk: 'Извини што прееска малку се налутив/надурив…',
    replies: [
      {
        text: 'Gpp sayangku, jangan ngambek ya. Sini aku peluk online 🤗',
        mk: 'Нема гајле душо, не се лути. Еве онлајн прегратка!',
        gloss: 'gpp=tidak apa-apa, jangan ngambek=не се дури, peluk=прегратка',
        sweetDelta: 25,
        herReply: 'Makasih sayang!! Cinta bgt sm km! Good night 💞',
        herMk: 'Фала душо! Те сакам многу! Добра ноќ!',
        tone: 'sweet',
      },
      {
        text: 'Baper bgt sih km wkwk, untung cantik!',
        mk: 'Ептен си чувствителна хаха, среќа што си убава!',
        gloss: 'baper=пречувствителен, wkwk=хаха',
        sweetDelta: 5,
        herReply: 'Ishh! Yaudah maafin dikit wkwk 😆',
        herMk: 'Еј! Добро ајде ти простувам малку хаха',
        tone: 'funny',
      },
    ],
  },
];

export const ChatRomanceSimulatorLab: React.FC = () => {
  const [stageIdx, setStageIdx] = useState(0);
  const [sweet, setSweet] = useState(50);
  const [messages, setMessages] = useState<{ who: 'her' | 'me'; text: string; mk: string; gloss?: string }[]>([
    { who: 'her', text: CHAT_STAGES[0].herMsg, mk: CHAT_STAGES[0].herMk },
  ]);
  const [done, setDone] = useState(false);

  const stage = CHAT_STAGES[stageIdx];

  const choose = (r: ChatReply) => {
    const nextSweet = Math.max(0, Math.min(100, sweet + r.sweetDelta));
    setSweet(nextSweet);

    const updated = [
      ...messages,
      { who: 'me' as const, text: r.text, mk: r.mk, gloss: r.gloss },
      { who: 'her' as const, text: r.herReply, mk: r.herMk },
    ];

    if (stageIdx + 1 < CHAT_STAGES.length) {
      const nextStage = CHAT_STAGES[stageIdx + 1];
      updated.push({ who: 'her', text: nextStage.herMsg, mk: nextStage.herMk });
      setStageIdx(stageIdx + 1);
    } else {
      setDone(true);
    }
    setMessages(updated);
  };

  const reset = () => {
    setStageIdx(0);
    setSweet(50);
    setDone(false);
    setMessages([{ who: 'her', text: CHAT_STAGES[0].herMsg, mk: CHAT_STAGES[0].herMk }]);
  };

  const meterLabel =
    sweet >= 80
      ? '💖 Топење срце! (sayang max)'
      : sweet >= 50
      ? '😊 Супер атмосфера'
      : sweet >= 25
      ? '😐 Внимавај, blm aman…'
      : '⚠️ АЛАРМ: jangan ngambek!';

  return (
    <LabShell
      badge="WhatsApp симулатор · Модул 9"
      title="Chat & Romance Simulator (девојка од Булеленг)"
      subtitle="Одговарај со природни кратенки (yg, gk, bgt, wkwk, nggih) и чувај го „sayang / jangan ngambek“ метарот високо!"
      accentGradient="from-amber-600 to-pink-600"
      icon={<MessageCircleHeart className="h-5 w-5" />}
    >
      {/* Meter */}
      <div className="mb-4 rounded-2xl border border-pink-200 bg-pink-50/70 p-3 dark:border-pink-900/50 dark:bg-pink-950/30">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <span className="text-pink-800 dark:text-pink-200">Sayang / Jegeg метар: {sweet}%</span>
          <span className="text-rose-700 dark:text-rose-300">{meterLabel}</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-white dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 transition-all duration-500"
            style={{ width: `${sweet}%` }}
          />
        </div>
      </div>

      {/* Chat Thread */}
      <div className="mb-4 max-h-72 space-y-2.5 overflow-y-auto rounded-2xl border border-slate-200 bg-emerald-50/40 p-3 sm:p-4 dark:border-slate-700 dark:bg-slate-950/70">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.who === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm sm:max-w-[78%] sm:text-sm ${
                m.who === 'me'
                  ? 'rounded-tr-sm bg-emerald-600 text-white'
                  : 'rounded-tl-sm border border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
              }`}
            >
              <div className="mb-0.5 text-[10px] font-bold opacity-75">
                {m.who === 'me' ? 'Ти' : 'Putu (📍 Buleleng)'}
              </div>
              <div className="font-semibold leading-snug">{m.text}</div>
              <div className={`mt-1 text-[11px] ${m.who === 'me' ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}`}>
                МК: {m.mk}
              </div>
              {m.gloss && (
                <div className="mt-1 rounded-lg bg-black/15 px-2 py-1 text-[10px] text-emerald-50">
                  {m.gloss}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Reply choices */}
      {!done ? (
        <div>
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Избери одговор:
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {stage.replies.map((r) => (
              <button
                key={r.text}
                type="button"
                onClick={() => choose(r)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3 text-left transition hover:border-pink-400 hover:bg-pink-50/40 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:hover:border-pink-500"
              >
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">{r.text}</span>
                <span className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {r.mk}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-100/80 p-3.5 text-xs font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
          <span>Завршен разговор! Краен Sayang резултат: {sweet}% — {meterLabel}</span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Почни од почеток
          </button>
        </div>
      )}
    </LabShell>
  );
};

/* ============================================================================
 * 10. HEALTH, MASSAGE & EMERGENCY LAB (`health-emergency-lab`)
 * ============================================================================ */

const SYMPTOMS = [
  { id: 'belly', mk: 'Стомак / Bali Belly', idText: 'sakit perut dan diare (Bali Belly)', bali: 'sakit basang' },
  { id: 'head', mk: 'Главоболка / Вртоглавица', idText: 'sakit kepala / pusing', bali: 'sakit sirah / tendas' },
  { id: 'fever', mk: 'Температура / Треска', idText: 'demam dan panas dingin', bali: 'gelem panas' },
  { id: 'sunburn', mk: 'Изгореница од сонце', idText: 'kulit terbakar matahari', bali: 'kulit puun kena ai' },
  { id: 'mosquito', mk: 'Убод од комарец / чешање', idText: 'digigit nyamuk, gatal sekali', bali: 'gatel kena legu' },
  { id: 'cut', mk: 'Рана / Посекотина', idText: 'luka berdarah', bali: 'tatu / metu getih' },
];

const MASSAGE_LEVELS = [
  { lvl: 0, mk: 'Многу нежно', id: 'Lebih pelan ya, jangan kuat.', bali: 'Alon-alon gen nah.' },
  { lvl: 1, mk: 'Нежно / опуштено', id: 'Sedang pelan saja, nyaman.', bali: 'Sedeng alon, jaen.' },
  { lvl: 2, mk: 'Среден притисок', id: 'Cukup sedang, pas sekali.', bali: 'Pas suba.' },
  { lvl: 3, mk: 'Посилно', id: 'Lebih kuat sedikit ya.', bali: 'Kerasan bedik nah.' },
  { lvl: 4, mk: 'Максимално силно!', id: 'Kuat sekali ya Bu, pegal banget!', bali: 'Keras sajan Bu, pegel!' },
];

export const HealthEmergencyLab: React.FC = () => {
  const [selected, setSelected] = useState<string[]>(['belly']);
  const [pressure, setPressure] = useState(2);

  const toggleSymptom = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const activeSymptoms = SYMPTOMS.filter((s) => selected.includes(s.id));
  const cardId =
    activeSymptoms.length > 0
      ? `Permisi Dokter / Apoteker. Saya merasa: ${activeSymptoms.map((s) => s.idText).join(', ')}. Tolong bantu obat yang cocok. Terima kasih.`
      : 'Permisi Dokter / Apoteker. Tolong bantu saya. Terima kasih.';

  const cardBali =
    activeSymptoms.length > 0
      ? `Ampura Dokter. Tiang ngerasa: ${activeSymptoms.map((s) => s.bali).join(', ')}. Tulung tiang. Suksma.`
      : 'Ampura Dokter. Tulung tiang. Suksma.';

  const massage = MASSAGE_LEVELS[pressure];

  return (
    <LabShell
      badge="Итна картичка & масажа · Модул 10"
      title="Health & Emergency Lab (112 / 110 / 118)"
      subtitle="Означи симптоми за да создадеш голема картичка „Покажи на доктор / аптекар“ и намести притисок за балиска масажа."
      accentGradient="from-cyan-500 to-sky-600"
      icon={<HeartPulse className="h-5 w-5" />}
    >
      {/* Emergency Strip */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        {[
          { num: '112', label: 'Итен центар (сè)' },
          { num: '110', label: 'Полиција' },
          { num: '118', label: 'Брза помош' },
        ].map((em) => (
          <div
            key={em.num}
            className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-center dark:border-red-900/60 dark:bg-red-950/40"
          >
            <div className="flex items-center justify-center gap-1 font-display text-lg font-black text-red-700 dark:text-red-300">
              <Phone className="h-4 w-4" />
              {em.num}
            </div>
            <div className="text-[11px] font-bold text-red-800/80 dark:text-red-200/80">{em.label}</div>
          </div>
        ))}
      </div>

      {/* Symptom Chips */}
      <div className="mb-3">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Допри што те боли / ти треба:
        </div>
        <div className="flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => {
            const active = selected.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSymptom(s.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-cyan-600 bg-cyan-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-cyan-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {active ? '✓ ' : ''}
                {s.mk}
              </button>
            );
          })}
        </div>
      </div>

      {/* Big Show-to-Doctor Card */}
      <div className="mb-4 rounded-2xl border-2 border-cyan-300 bg-gradient-to-br from-cyan-50 via-white to-sky-50 p-4 dark:border-cyan-800 dark:from-slate-900 dark:via-slate-900 dark:to-cyan-950/35">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
            🩺 Покажи го овој екран на доктор / аптекар
          </span>
          <div className="flex gap-2">
            <SpeakButton text={cardId} label="Слушни ID" />
            <CopyButton text={cardId} />
          </div>
        </div>
        <p className="text-base font-extrabold leading-relaxed text-slate-900 sm:text-lg dark:text-white">
          {cardId}
        </p>
        <p className="mt-2 rounded-xl bg-white/90 px-3 py-2 text-sm font-bold text-sky-800 dark:bg-slate-800 dark:text-sky-200">
          Basa Bali: {cardBali}
        </p>
      </div>

      {/* Massage Slider */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <span className="text-slate-800 dark:text-slate-100">
            💆 Притисок на масажа (понежно ↔ посилно)
          </span>
          <span className="text-cyan-700 dark:text-cyan-300">{massage.mk}</span>
        </div>
        <input
          type="range"
          min={0}
          max={4}
          step={1}
          value={pressure}
          onChange={(e) => setPressure(Number(e.target.value))}
          aria-label="Притисок на масажа"
          className="my-2 h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-cyan-200 accent-cyan-600 dark:bg-cyan-900"
        />
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs dark:bg-slate-900">
            <span>
              <strong className="text-amber-700 dark:text-amber-400">ID:</strong> {massage.id}
            </span>
            <SpeakButton text={massage.id} />
          </div>
          <div className="rounded-xl bg-white px-3 py-2 text-xs dark:bg-slate-900">
            <strong className="text-sky-700 dark:text-sky-400">Bali:</strong> {massage.bali}
          </div>
        </div>
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 11. SLANG & HUMOR DECODER (`slang-humor-decoder`)
 * ============================================================================ */

interface SlangRow {
  id: string;
  gaul: string;
  dps: string;
  buleleng: string;
  mkLiteral: string;
  mkReal: string;
  vibeMk: string;
}

const SLANG_ROWS: SlangRow[] = [
  {
    id: 'very',
    gaul: 'gila / banget',
    dps: 'pesan / saja',
    buleleng: 'sajan / jeg',
    mkLiteral: 'ептен / многу',
    mkReal: '„Јeg jaen sajan!“ = Ама е превкусно, леле!',
    vibeMk: 'Најбрзиот начин да препознаеш дали некој е од Булеленг (sajan) или Денпасар (pesan)!',
  },
  {
    id: 'shock',
    gaul: 'anjay / parah sih!',
    dps: 'aduh / beh!',
    buleleng: 'beh! / mih! / uduh!',
    mkLiteral: 'леле! / уф!',
    mkReal: 'Универзален восклик за шок, изненадување или смешна приказна.',
    vibeMk: 'Кога другар од Булеленг ќе слушне нешто лудо: „Mih, sajan ci?!“ (Сериозно бе?!)',
  },
  {
    id: 'no-worries',
    gaul: 'santuy / gpp',
    dps: 'sing kenapi / santai',
    buleleng: 'sing kenken / de ribet',
    mkLiteral: 'опуштено / нема гајле',
    mkReal: 'Не се нервирај, сè ќе се среди!',
    vibeMk: 'Точно како македонското „уживај бе, нема гајле“.',
  },
  {
    id: 'bro',
    gaul: 'bro / cuy',
    dps: 'bli / nyame / cang',
    buleleng: 'ci / wake / banyol',
    mkLiteral: 'брат / другар',
    mkReal: 'Другарско задевање со насмевка — „wake“ (јас) и „ci“ (ти).',
    vibeMk: 'Само со другари на твоја возраст! Никогаш кон татко ѝ!',
  },
  {
    id: 'lazy',
    gaul: 'mager / gabut',
    dps: 'males / sing ngelah gae',
    buleleng: 'males sajan / bengong',
    mkLiteral: 'мрза / досада',
    mkReal: '„Mager“ = malas gerak (ме мрзи да се помрднам). „Gabut“ = досадно ми е до немајкаде.',
    vibeMk: 'Супер корисно за WhatsApp и шегување на жешко време.',
  },
];

const TEASERS = [
  {
    id: 't1',
    region: 'buleleng' as const,
    line: '„Sing ngelah pipis, nanging gaya boss!“',
    idLine: 'Gak punya uang, tapi gaya bos!',
    meaningMk: 'Нема скршена пара в џеб, ама се прави газда! (Класично булеленшко задевање меѓу другари.)',
  },
  {
    id: 't2',
    region: 'denpasar' as const,
    line: '„Beli kopi satu, nongkrong lima jam!“',
    idLine: 'Beli kopi satu, nongkrong lima jam!',
    meaningMk: 'Купил едно кафе од 10.000 Rp, а седи на Wi-Fi пет саати — универзално балканско-балиско правило!',
  },
  {
    id: 't3',
    region: 'buleleng' as const,
    line: '„De ngambul ci, nak banyol dogen!“',
    idLine: 'Jangan marah bro, cuma bercanda kok!',
    meaningMk: 'Не се лути бе, само се зезам! Златна реченица после секоја шега на Север.',
  },
];

export const SlangHumorDecoderLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState(SLANG_ROWS[0].id);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const row = SLANG_ROWS.find((r) => r.id === selectedId) ?? SLANG_ROWS[0];

  return (
    <LabShell
      badge="Уличен декодер · Модул 11"
      title="Slang & Humor Decoder: Gaul · Denpasar · Buleleng Banyol"
      subtitle="Спореди како звучи истиот уличен сленг во Џакарта/ID, Денпасар и Булеленг — и отклучи ги локалните шеги."
      accentGradient="from-violet-500 to-purple-600"
      icon={<Laugh className="h-5 w-5" />}
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {SLANG_ROWS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelectedId(r.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              r.id === selectedId
                ? 'border-violet-600 bg-violet-600 text-white shadow-sm'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {r.mkLiteral}
          </button>
        ))}
      </div>

      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-400">
              Indonesian Gaul
            </span>
            <SpeakButton text={row.gaul} />
          </div>
          <div className="font-display text-lg font-black text-slate-900 dark:text-white">{row.gaul}</div>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="mb-1">
            <DialectPill region="denpasar" />
          </div>
          <div className="font-display text-lg font-black text-slate-900 dark:text-white">{row.dps}</div>
        </div>
        <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50/70 p-3.5 dark:border-fuchsia-900/50 dark:bg-fuchsia-950/30">
          <div className="mb-1">
            <DialectPill region="buleleng" />
          </div>
          <div className="font-display text-lg font-black text-slate-900 dark:text-white">{row.buleleng}</div>
        </div>
        <div className="md:col-span-3 rounded-2xl bg-violet-50 p-3.5 text-xs leading-relaxed text-violet-950 dark:bg-violet-950/40 dark:text-violet-200">
          <strong>Пример:</strong> {row.mkReal} <br />
          <span className="opacity-85">💡 {row.vibeMk}</span>
        </div>
      </div>

      {/* Teasing reveal cards */}
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
        Досетки & задевање — допри за да го откриеш значењето:
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {TEASERS.map((t) => {
          const isOpen = !!revealed[t.id];
          return (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/70"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <DialectPill region={t.region} />
                  <SpeakButton text={t.idLine} />
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {t.line}
                </div>
              </div>
              <div className="mt-3">
                {isOpen ? (
                  <p className="rounded-xl bg-violet-50 p-2.5 text-xs leading-relaxed text-violet-900 dark:bg-violet-950/60 dark:text-violet-200">
                    {t.meaningMk}
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={() => setRevealed((r) => ({ ...r, [t.id]: !r[t.id] }))}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-violet-300 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300"
                >
                  {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {isOpen ? 'Сокриј значење' : 'Откриј значење'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </LabShell>
  );
};

/* ============================================================================
 * 12. CULTURE & 18+ KASAR ARENA (`culture-kasar-arena`)
 * ============================================================================ */

const ETIQUETTE_QUIZ = [
  {
    q: 'Гледаш мала корпичка со цвеќе и стапче (Canang Sari) на тротоарот. Што правиш?',
    options: [
      'Ја прескокнувам или заобиколувам со почит',
      'Ја тргам со нога за да не пречи',
      'Земам паричката ако има внатре',
    ],
    correct: 0,
    explain: 'Canang Sari е дневна молитва! Никогаш не ја гази, не ја шутирај и не земај ништо од неа.',
  },
  {
    q: 'На Nyepi (Балиска Нова Година / Ден на тишината) што е задолжително?',
    options: [
      'Голема улична забава со гласна музика',
      'Остануваш дома, без светла, без скутер, без бучава 24 часа',
      'Бесплатно патување со авион од Денпасар',
    ],
    correct: 1,
    explain: 'На Nyepi цел остров замолкнува 24h — дури и аеродромот се затвора! „Pecalang“ патролираат за редот.',
  },
  {
    q: 'Што е задолжително кога влегуваш во балиски храм (Pura)?',
    options: [
      'Куси панталони и без маица',
      'Kamen (саронг) и Selendang (појас околу половина)',
      'Само бела капа',
    ],
    correct: 1,
    explain: 'И мажите и жените носат саронг + појас, а рамената треба да бидат покриени.',
  },
  {
    q: 'Кој е локалниот совет на селото што ги организира сите церемонии и редот во Бали?',
    options: ['Indomaret', 'Banjar', 'Kantin'],
    correct: 1,
    explain: '„Banjar“ е срцето на балиската заедница — од свадби до погреби и безбедност.',
  },
];

interface KasarItem {
  word: string;
  lang: 'Bali' | 'ID / Java';
  mkMeaning: string;
  risk: number; // 1 = friendly laugh, 2 = risky, 3 = instant fight
  parents: string;
  bros: string;
  noteMk: string;
}

const KASAR_ITEMS: KasarItem[] = [
  {
    word: 'Cicing / Anjing',
    lang: 'Bali',
    mkMeaning: 'куче! (ама и „леле / ти луд!“ меѓу другари)',
    risk: 2,
    parents: '🚫 НИКОГАШ пред родители!',
    bros: '😅 Поминува само со блиски другари кога се смеете',
    noteMk: 'Кажано со луто лице е навреда („куче!“). Кажано со смеа меѓу другари е како балканското „а бе будало!“.',
  },
  {
    word: 'Naskeleng (nas kleng)',
    lang: 'Bali',
    mkMeaning: 'најпознатата балиска пцовка (вулгарна)',
    risk: 3,
    parents: '☢️ КАТАСТРОФА пред родители!',
    bros: '⚠️ Само со екстремно блиски другари во Булеленг/Денпасар кога пцуете за глупост',
    noteMk: 'Ако ја упатиш кон странец или нервозен локалец — моментална тепачка. Во друштво некогаш се користи како изненадување „о мајко…“.',
  },
  {
    word: 'Lengeh / Belog',
    lang: 'Bali',
    mkMeaning: 'глупав / блесав / чуден',
    risk: 1,
    parents: '🚫 Избегнувај пред постари',
    bros: '😂 Супер често за шегување со другари!',
    noteMk: '„Lengeh ci!“ во Булеленг со смеење значи „а бе ненормален си!“ — еден од најбезопасните локални шега-зборови.',
  },
  {
    word: 'Bangkung / Celeng',
    lang: 'Bali',
    mkMeaning: 'свиња / вепар',
    risk: 3,
    parents: '🚫 НИКОГАШ!',
    bros: '⚠️ Груба навреда — само тешка кавга',
    noteMk: 'За разлика од „lengeh“, ова звучи навистина навредливо. Препознај го за да знаеш кога некој е лут!',
  },
  {
    word: 'Jancuk / Bangsat / Goblok',
    lang: 'ID / Java',
    mkMeaning: 'е*ате / гад / идиот (често се слуша и на Бали)',
    risk: 2,
    parents: '🚫 НИКОГАШ пред родители!',
    bros: '😅 „Goblok/Jancuk“ меѓу другари од Јава е честа шега',
    noteMk: 'Тонoт е сè! Истиот збор со насмевка значи „брат ме уби од смеење“, а со намуртено лице значи конфликт.',
  },
  {
    word: 'Punyah / Sange / Bacot',
    lang: 'Bali',
    mkMeaning: 'дрво пијан (punyah) · напален (sange) · доста тресеш зелени (bacot)',
    risk: 2,
    parents: '🚫 НИКОГАШ пред родители / деца!',
    bros: '🍻 Класичен кафански / Arak муабет!',
    noteMk: 'На вечерна собиранка со Bintang и Arak во Булеленг, овие зборови 100% ќе ги чуеш — сега ќе ги разбереш веднаш.',
  },
];

export const CultureKasarArenaLab: React.FC = () => {
  const { prefs, updatePrefs } = useCourse();
  const [tab, setTab] = useState<'culture' | 'kasar'>('culture');
  const [qIdx, setQIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [selectedKasar, setSelectedKasar] = useState<KasarItem>(KASAR_ITEMS[0]);

  const quiz = ETIQUETTE_QUIZ[qIdx];

  return (
    <LabShell
      badge="Култура & реалност · Модул 12"
      title="Culture & 18+ Kasar Reality Arena"
      subtitle="Научи ги светите правила на Бали (Canang Sari, Nyepi, Banjar) — или отклучи го 18+ Kasar мерачот за вистинскиот уличен речник."
      accentGradient="from-red-500 to-rose-600"
      icon={<Flame className="h-5 w-5" />}
    >
      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('culture')}
          className={`rounded-2xl border px-4 py-2 text-xs font-extrabold transition ${
            tab === 'culture'
              ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          🌺 Церемонии & Етика квиз
        </button>
        <button
          type="button"
          onClick={() => setTab('kasar')}
          className={`inline-flex items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-extrabold transition ${
            tab === 'kasar'
              ? 'border-red-600 bg-red-600 text-white shadow-sm'
              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {prefs.showAdult ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
          18+ / Kasar Reality Meter
        </button>
      </div>

      {tab === 'culture' ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-300">
            <span>Прашање {qIdx + 1} од {ETIQUETTE_QUIZ.length}</span>
            <Sparkles className="h-4 w-4" />
          </div>
          <h4 className="mb-3 font-display text-base font-extrabold text-slate-900 dark:text-white">
            {quiz.q}
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {quiz.options.map((opt, idx) => {
              const isPicked = pickedOpt === idx;
              const isRight = idx === quiz.correct;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPickedOpt(idx)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                    pickedOpt === null
                      ? 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                      : isRight
                      ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                      : isPicked
                      ? 'border-red-500 bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-red-200'
                      : 'border-slate-200 bg-white/60 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {pickedOpt !== null && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 text-xs shadow-sm dark:bg-slate-900">
              <div className="flex items-start gap-2 text-slate-800 dark:text-slate-100">
                {pickedOpt === quiz.correct ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <span>{quiz.explain}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQIdx((q) => (q + 1) % ETIQUETTE_QUIZ.length);
                  setPickedOpt(null);
                }}
                className="rounded-xl bg-emerald-600 px-3 py-1.5 font-bold text-white"
              >
                {qIdx + 1 < ETIQUETTE_QUIZ.length ? 'Следно →' : 'Одново ↺'}
              </button>
            </div>
          )}
        </div>
      ) : !prefs.showAdult ? (
        <div className="rounded-2xl border-2 border-dashed border-red-300 bg-red-50/70 p-6 text-center dark:border-red-800 dark:bg-red-950/35">
          <Lock className="mx-auto mb-2 h-8 w-8 text-red-600 dark:text-red-400" />
          <h4 className="font-display text-lg font-extrabold text-red-900 dark:text-red-200">
            18+ / Kasar содржината е заклучена
          </h4>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-red-800 dark:text-red-300 sm:text-sm">
            Овој дел содржи реални балиски и индонезиски пцовки, навреди и кафански жаргон — корисни за да разбереш што ти викаат или кога се шегуваат другарите во Булеленг.
          </p>
          <button
            type="button"
            onClick={() => updatePrefs({ showAdult: true })}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-red-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-red-700 active:scale-95 sm:text-sm"
          >
            <Unlock className="h-4 w-4" /> Отклучи 18+ / Kasar содржина
          </button>
        </div>
      ) : (
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-100/80 px-3 py-2 text-xs text-red-900 dark:bg-red-950/60 dark:text-red-200">
            <span className="font-bold">⚠️ 18+ режим е вклучен — НИКОГАШ не ги користи овие зборови пред родители!</span>
            <button
              type="button"
              onClick={() => updatePrefs({ showAdult: false })}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-red-700 dark:bg-slate-900 dark:text-red-300"
            >
              <Lock className="h-3 w-3" /> Скриј повторно
            </button>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {KASAR_ITEMS.map((k) => (
              <button
                key={k.word}
                type="button"
                onClick={() => setSelectedKasar(k)}
                className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  selectedKasar.word === k.word
                    ? 'border-red-600 bg-red-600 text-white shadow-sm'
                    : 'border-red-200 bg-white text-red-900 hover:bg-red-50 dark:border-red-900 dark:bg-slate-900 dark:text-red-200'
                }`}
              >
                {k.word}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-red-200 bg-white p-4 shadow-sm dark:border-red-900/60 dark:bg-slate-900">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  <MapPin className="h-3 w-3" /> {selectedKasar.lang}
                </span>
                <h4 className="font-display text-xl font-black text-slate-900 dark:text-white">
                  {selectedKasar.word}
                </h4>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                  selectedKasar.risk === 1
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                    : selectedKasar.risk === 2
                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                }`}
              >
                {selectedKasar.risk === 1
                  ? 'Ризик 1/3 · Смеа со другари'
                  : selectedKasar.risk === 2
                  ? 'Ризик 2/3 · Внимавај на тон!'
                  : 'Ризик 3/3 · Опасно / Тепачка!'}
              </span>
            </div>

            <div className="mb-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  selectedKasar.risk === 1
                    ? 'w-1/3 bg-amber-500'
                    : selectedKasar.risk === 2
                    ? 'w-2/3 bg-orange-500'
                    : 'w-full bg-red-600'
                }`}
              />
            </div>

            <div className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
              Значење (МК): {selectedKasar.mkMeaning}
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <div className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-800 dark:bg-red-950/50 dark:text-red-200">
                {selectedKasar.parents}
              </div>
              <div className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
                {selectedKasar.bros}
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedKasar.noteMk}
            </p>
          </div>
        </div>
      )}
    </LabShell>
  );
};
