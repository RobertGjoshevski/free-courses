import { SoundGuideItem } from '../types/course';

/**
 * Водич за изговор (20 клучни гласови и правила) за:
 * - Bahasa Indonesia (универзално)
 * - Basa Bali — Денпасар / Јужно Бали (финално -a → ə / „ъ“)
 * - Basa Bali — Булеленг / Сингараџа / Северно Бали (чисто отворено -a)
 */
export const SOUND_GUIDE_ITEMS: SoundGuideItem[] = [
  // ── EASY (5): Лесни гласови — речиси исти како во македонски ──────────────
  {
    symbol: 'a, i, u, o',
    name: 'Чисти самогласки',
    lang: 'both',
    mkSound: 'а, и, у, о',
    group: 'easy',
    denpasarNote:
      'И, У и О секогаш се читаат чисто. Внимавај само на крајното -a во Денпасар — тоа преоѓа во „ъ“ (види го делот за дијалекти).',
    bulelengNote:
      'Во Булеленг (Северно Бали) сите четири самогласки се кристално чисти дури и на крајот на зборот — баш како во македонскиот јазик!',
    exampleId: 'pagi / satu / toko',
    exampleBali: 'semeng / pitu / bapa',
    exampleMk: 'утро / еден / продавница • утро / седум / татко',
    tipMk:
      'Како Македонец веќе имаш огромна предност пред Англичаните: не ги „издолжуваш“ и не ги вртиш самогласките во дифтонзи.',
  },
  {
    symbol: 'r',
    name: 'Јасно македонско „р“',
    lang: 'both',
    mkSound: 'р',
    group: 'easy',
    denpasarNote:
      'Благо затреперено „р“ — секогаш се слуша, и на крајот од зборот (pasar, lapar, kamar).',
    bulelengNote:
      'Во Булеленг „р“ е подеднакво чисто и звучно; во брз говор звучи живо и ритмично.',
    exampleId: 'rumah / pasar / terima kasih',
    exampleBali: 'iraga / ragane / matur suksma',
    exampleMk: 'куќа / пазар / фала • ние / вие / ви благодарам',
    tipMk:
      'Изговорај го исто како нашето „р“ во „ручек“ или „брат“ — никогаш не го голтај како во британски англиски.',
  },
  {
    symbol: 'p, t, b, d',
    name: 'Согласки без воздух',
    lang: 'both',
    mkSound: 'п, т, б, д',
    group: 'easy',
    denpasarNote:
      'Чисти и неаспирирани (без оној англиски издив „пх/тх“). Балиските т/д се малку потврди во некои зборови, но се лесни за разбирање.',
    bulelengNote:
      'Исти чисти согласки без воздух; во секојдневен говор во Сингараџа кратките согласки се изговараат многу одсечно.',
    exampleId: 'bapak / tidak / pagi / dua',
    exampleBali: 'bapa / tiang / dadong / peteng',
    exampleMk: 'татко/господин / не / утро / два • татко / јас / баба / ноќ',
    tipMk:
      'Словените природно го погодуваат ова! Само задржи го природниот македонски изговор на п, т, б, д.',
  },
  {
    symbol: 'g',
    name: 'Секогаш тврдо „г“',
    lang: 'both',
    mkSound: 'г (никогаш „џ“)',
    group: 'easy',
    denpasarNote:
      'Буквата g е СЕКОГАШ тврдо „г“ дури и пред e или i — како во „гел“ или „гитара“. На пример: jegeg = ЏЕ-гег.',
    bulelengNote:
      'Исто: секогаш тврдо „г“. Во Булеленг зборот „gedeg“ (лут) и „gigi“ имаат кристално тврди „г“ гласови.',
    exampleId: 'gigi / pergi / pagi / goreng',
    exampleBali: 'jegeg / gedeg / gatra',
    exampleMk: 'заби / оди / утро / пржено • убава / лут / вест',
    tipMk:
      'Не се буни со англиското „g“ во „gym“ — за гласот „џ“ во индонезиски и балиски секогаш се користи буквата j!',
  },
  {
    symbol: 'y',
    name: 'Македонско „ј“',
    lang: 'both',
    mkSound: 'ј',
    group: 'easy',
    denpasarNote:
      'Буквата y е секогаш согласката „ј“ (saya = СА-ја, ya = ја), никогаш „и“ или „ипсилон“.',
    bulelengNote:
      'Исто и во Булеленг: „yen“ (ако) е јен, „nyen“ (кој) е њен, „sayang“ е СА-јанг.',
    exampleId: 'saya / sayang / ya / kaya',
    exampleBali: 'yen / nyai / kayu / boya',
    exampleMk: 'јас / мил/љубов / да / богат • ако / ти(ж) / дрво / не е',
    tipMk:
      'Читај го y како нашето „ј“ во „јаболко“ или „моја“ — апсолутно без исклучоци.',
  },

  // ── TRICKY (9): Замки на кои треба да се навикнеш ─────────────────────────
  {
    symbol: 'e (pepet)',
    name: 'Темно „е“ (шва / ə)',
    lang: 'both',
    mkSound: 'ъ / кратко нејасно „е“',
    group: 'tricky',
    denpasarNote:
      'Во Денпасар швата (pepet) е насекаде — не само во зборовите со e (beli = бъ-ЛИ „купи“, semeng = СЪ-менг), туку и кај крајното -a!',
    bulelengNote:
      'Во Булеленг швата ја има кај вистинското pepet e (kenken НЕ, туку „peteng“ = ПЪ-тенг, „telu“ = ТЪ-лу), но крајното -a останува чисто „а“.',
    exampleId: 'teman / beli / sekarang / senang',
    exampleBali: 'peteng / semeng / kenyel / gedeg',
    exampleMk: 'другар / купи / сега / среќен • ноќ / утро / уморен / лут',
    tipMk:
      'Најголем трик: правописот НЕ разликува темно „e“ од отворено „e“. Кога имаш темно e (pepet), акцентот често бега на следниот слог: te-MAN, be-LI.',
  },
  {
    symbol: 'e (taling)',
    name: 'Отворено „е“',
    lang: 'both',
    mkSound: 'е (како македонско „е“)',
    group: 'tricky',
    denpasarNote:
      'Јасно македонско „е“ во зборови како enak (Е-нак), sore (СО-ре), kenken (КЕН-кен), jegeg (ЏЕ-гег).',
    bulelengNote:
      'Во Булеленг отвореното „е“ е многу јасно, особено во „jegeg sajan!“ и „kenken kabare?“.',
    exampleId: 'enak / sore / meja / besok',
    exampleBali: 'kenken / jegeg / jaen / meme',
    exampleMk: 'вкусно / попладне / маса / утре • како / убава / вкусно / мајка',
    tipMk:
      'Спореди: beli (купи, темно e) = бъ-ЛИ, но Bli (постар брат) = бли; sate = СА-те (отворено e), tidak = ТИ-дак.',
  },
  {
    symbol: 'c',
    name: 'Меко „ч“ (никогаш „ц“ ни „к“!)',
    lang: 'both',
    mkSound: 'ч (меко, близу до „ќ“)',
    group: 'tricky',
    denpasarNote:
      'Во индонезиски и балиски c е СЕКОГАШ „ч“: cantik = ЧАН-тик, cinta = ЧИН-та, cai = ЧА-и.',
    bulelengNote:
      'Во Булеленг многу често ќе чуеш „ci“ (ЧИ) — скратената форма од „cai“ за „ти“ меѓу другари.',
    exampleId: 'cantik / cinta / capek / cium',
    exampleBali: 'cai / cang / cerik / cemburu',
    exampleMk: 'убава / љубов / уморен / бакнеж • ти(м) / јас / мал / љубоморен',
    tipMk:
      'Ова е #1 грешка кај Македонците: „pacar“ НЕ е „пацар“, туку „ПА-чар“ (дечко/девојка)!',
  },
  {
    symbol: 'j',
    name: 'Како македонско „џ“',
    lang: 'both',
    mkSound: 'џ',
    group: 'tricky',
    denpasarNote:
      'Буквата j секогаш е „џ“: jangan = ЏА-нган, jegeg = ЏЕ-гег, dija = ДИ-џъ.',
    bulelengNote:
      'Во Булеленг „dija“ е ДИ-џа, „kija“ е КИ-џа, а „jaen sajan“ е ЏА-ен СА-џан — со звучно, чисто „џ“.',
    exampleId: 'jangan / jalan / jam / jujur',
    exampleBali: 'dija / kija / jaen / jengah',
    exampleMk: 'немој / улица/оди / час / искрен • каде / накај каде / вкусно / љубоморен/лут',
    tipMk:
      'Никогаш не го читај j како „ј“! Запомни: Jakarta = Џакарта, Bali jegeg = Бали ЏЕ-гег.',
  },
  {
    symbol: 'ny',
    name: 'Како македонско „њ“',
    lang: 'both',
    mkSound: 'њ',
    group: 'tricky',
    denpasarNote:
      'Еден глас, исто како нашето „њ“: nyaman = ЊА-ман, nyen = њен, banyak = БА-њак.',
    bulelengNote:
      'Во Булеленг често се слуша во „nyak“ (сака/да), „nyidang“ (може), „nyai“ (ти — женски род).',
    exampleId: 'banyak / tanya / nyanyi / nyaman',
    exampleBali: 'nyen / nyak / nyai / kenyel',
    exampleMk: 'многу / прашува / пее / удобно • кој / сака / ти(ж) / уморен',
    tipMk:
      'Изговорај го споено како „њ“ во „коњ“ или „бања“ — никогаш како „н-ј“.',
  },
  {
    symbol: 'ng',
    name: 'Носно „нг“ (и на почеток на збор!)',
    lang: 'both',
    mkSound: 'нг (меко, преку нос — ŋ)',
    group: 'tricky',
    denpasarNote:
      'Во англискиот „ng“ доаѓа само на крај (sing), но во балиски е НАСЕКАДЕ на почеток: ngidih, ngudiang, nggih, ngajak!',
    bulelengNote:
      'Во Булеленг го слушаш постојано во „ngudiang ci?“ (што правиш/зошто?), „ngoyong“ (остани), „ngorta“ (муабет).',
    exampleId: 'orang / sayang / bangun / mungkin',
    exampleBali: 'ngudiang / ngidih / tiang / nggih',
    exampleMk: 'човек / мил/љубов / стани / можеби • зошто / молам/барам / јас / да(учтиво)',
    tipMk:
      'Трикот: кажи „синг“ и замрзни го крајното „нг“, па од таа положба на грлото почни го „ngudiang“ (нгУ-ди-анг). Не кажувај тврдо „н-г“.',
  },
  {
    symbol: 'ngg',
    name: 'Носно „нг“ + тврдо „г“',
    lang: 'both',
    mkSound: 'нг-г',
    group: 'tricky',
    denpasarNote:
      'Кога гледаш ДВОЈНО g по n (ngg), прво го правиш носното „нг“, а потоа пука тврдо „г“ — како во „ан-гар“.',
    bulelengNote:
      'Најважен пример во цело Бали (и север и југ): „nggih“ = „да“ (учтиво, пред нејзините родители) = нг-ГИ(х)!',
    exampleId: 'tinggal / minggu / mangga / tunggu',
    exampleBali: 'nggih / anggo / linggih / tanggung',
    exampleMk: 'живее / недела / манго / чека • да(учтиво) / за/користи / седи(Alus) / одговорност',
    tipMk:
      'Спореди: „tangan“ (рака) = ТА-нган (без пукање г) vs „tanggal“ (датум) = ТАНГ-гал (со пукање г).',
  },
  {
    symbol: '-k',
    name: 'Глотален стоп (скратено „к“ на крај)',
    lang: 'both',
    mkSound: 'кʔ (полунемо, се прекинува во грлото)',
    group: 'tricky',
    denpasarNote:
      'На крајот од зборот (tidak, bapak, enak, anak, mbok) „к“-то не пука силно како во македонскиот „пак“ — туку здивот се „запира“ во грлото.',
    bulelengNote:
      'Исто и во Булеленг: „tidak“ звучи речиси „ТИ-да(к)“, а „bapak“ → „БА-па(к)“. Во балиски „nyak“ има меко скратено к.',
    exampleId: 'tidak / bapak / kakak / enak',
    exampleBali: 'anak / mbok / nyak / pekak',
    exampleMk: 'не / татко / постар брат/сестра / вкусно • човек / сестра / сака / дедо',
    tipMk:
      'Пробај да кажеш „а-а“ (како кога некој ќе ти пресече реченица). Тој мал „стоп“ во грлото е точното финално -k!',
  },
  {
    symbol: 'h',
    name: 'Тивко и меко „х“',
    lang: 'both',
    mkSound: 'х (мек издив, често нечуен)',
    group: 'tricky',
    denpasarNote:
      'Меѓу исти самогласки или на почеток е многу меко „х“ (hati, mahal, tahun). На крајот на зборот (rumah, terima kasih, sudah) често едвај се слуша.',
    bulelengNote:
      'Во брз говор во Булеленг „tahu“ се слуша „та-У“, „udah“ → „У-да“, но во учтиви зборови како „nggih“ крајното -h е мек издив.',
    exampleId: 'hati / mahal / rumah / terima kasih',
    exampleBali: 'nggih / ngidih / aluh / lalah',
    exampleMk: 'срце / скапо / куќа / фала • да(учт.) / барам / лесно / луто',
    tipMk:
      'Не го „греби“ македонското тврдо „х“ — пушти само мал, благ издив како англиското h во „hi“.',
  },

  // ── DIALECT & PROSODY (6): Булеленг vs Денпасар и ритам ──────────────────
  {
    symbol: '-a (крајно)',
    name: 'Балиски тест #1: Денпасар vs Булеленг',
    lang: 'bali',
    mkSound: 'Денп: „-ъ“ (ə) • Бул: „-а“',
    group: 'dialect',
    denpasarNote:
      'ВО ДЕНПАСАР (Јужно Бали) секое крајно -a се чита како шва „ъ“ (/ə/): apa → А-пъ, dija → ДИ-џъ, iraga → и-РА-гъ, suba → СУ-бъ, bapa → БА-пъ.',
    bulelengNote:
      'ВО БУЛЕЛЕНГ (Северно Бали / Сингараџа) крајното -a останува ОТВОРЕНО, ЧИСТО „а“: apa → А-па, dija → ДИ-џа, iraga → и-РА-га, suba → СУ-ба, bapa → БА-па!',
    exampleId: 'apa / di mana / sudah / kita',
    exampleBali: 'apa / dija / suba (sube) / iraga',
    exampleMk: 'што / каде / веќе / ние',
    tipMk:
      'Ова е најбрзиот начин локалците да погодат од каде е нејзиното семејство! Ако пред нејзините во Булеленг зборуваш со чисто „а“, одма ќе те засакаат.',
  },
  {
    symbol: 'sajan / pesan',
    name: 'Зборови-потписи: Булеленг vs Денпасар',
    lang: 'bali',
    mkSound: 'СА-џан (север) • ПЪ-сан (југ)',
    group: 'dialect',
    denpasarNote:
      'Во Денпасар за „многу / баш“ се вика „pesan“ (ПЪ-сан): suksma pesan, jegeg pesan, mael pesan. За „јас/ти“ се користи cang/cai.',
    bulelengNote:
      'Во Булеленг за „многу / баш“ се вика „sajan“ (СА-џан): suksma sajan, jegeg sajan, mael sajan! А за „јас/ти“ меѓу другари: wake / ci!',
    exampleId: 'terima kasih banyak / cantik banget',
    exampleBali: 'suksma pesan ↔ suksma sajan',
    exampleMk: 'фала многу / преубава си',
    tipMk:
      'Кажи „Jegeg sajan!“ на девојка од Булеленг и гледај како ѝ светнуваат очите — звучи 100% локално.',
  },
  {
    symbol: 'ci / de / jak',
    name: 'Брзи кратенки во Булеленг',
    lang: 'bali',
    mkSound: 'чи • де • џак',
    group: 'dialect',
    denpasarNote:
      'Во Денпасар почесто ќе слушнеш подолги форми: cai (ЧА-и), eda (Э-дъ), ajak (А-џак).',
    bulelengNote:
      'Во Сингараџа/Булеленг се крати речиси сè: cai → ci (ЧИ), eda → de (ДЕ — „немој!“), ngajak → jak (ЏАК), icang → cang или wake (ВА-ке).',
    exampleId: 'kamu / jangan / dengan',
    exampleBali: 'cai/eda/ngajak ↔ ci/de/jak',
    exampleMk: 'ти / немој / со',
    tipMk:
      'ВНИМАНИЕ: wake/ci и de се само за другари и врсници (или ептен опуштено). Пред нејзините родители СЕКОГАШ tiang / ragane / sampunang!',
  },
  {
    symbol: 'Акцент',
    name: 'Акцент на претпоследниот слог',
    lang: 'both',
    mkSound: 'хх-ХА-ха',
    group: 'dialect',
    denpasarNote:
      'Речиси секој збор има акцент на претпоследниот слог: te-ri-MA KA-sih, ma-KAN, suks-MA → СУКС-ма, se-MENG (кај pepet бега на крај).',
    bulelengNote:
      'Во Булеленг интонацијата е малку порамна, побрза и поотсечна, со чисто завршно „а“, но акцентот останува на претпоследниот слог.',
    exampleId: 'terima kasih / selamat pagi / bagaimana',
    exampleBali: 'kenken kabare / suksma banget / punapi gatra',
    exampleMk: 'фала / добро утро / како си',
    tipMk:
      'Кога ќе се двоумиш каде да удриш, удри го вториот слог од крајот — 85% од патиштата ќе погодиш!',
  },
  {
    symbol: 'aa / ai / au',
    name: 'Двојни самогласки и пауза',
    lang: 'both',
    mkSound: 'ма-АФ • ба-ИК • ПУ-лау',
    group: 'dialect',
    denpasarNote:
      'Кога има две исти самогласки една до друга (maaf), се изговараат посебно со мала пауза: „ма-АФ“. Ai и au на крај се лизгаат меко: baik = ба-ИК, mau = МА-у.',
    bulelengNote:
      'Во балиски внимавај на „jaen“ (ЏА-ен — вкусно) и „maid/mait“; секоја самогласка си го држи своето место.',
    exampleId: 'maaf / baik / mau / tau',
    exampleBali: 'jaen / mai / cai / suud',
    exampleMk: 'извини / добро / сака / знае • вкусно / дојди / ти / престани',
    tipMk:
      'Никогаш не го читај „maaf“ како долго „маф“ — чуј ја малата пауза меѓу двете „а“: ма-АФ.',
  },
  {
    symbol: 'sy / f / v / z',
    name: 'Заемки и „Om Swastyastu“',
    lang: 'both',
    mkSound: 'sy = ш • sw = св • f/v/z = ф/в/з',
    group: 'dialect',
    denpasarNote:
      'sy се чита „ш“ (syukur = ШУ-кур). Во балиски нема класични f/v/z — доаѓаат од индонезиски/англиски заемки (foto, favorit, zaman). „Om Swastyastu“ се чита: ом сва-сти-ЈАС-ту.',
    bulelengNote:
      'Во цел Бали (и во Булеленг и во Денпасар) „Om Swastyastu“ се изговара исто, учтиво, со споени дланки пред градите (Anjali Mudra).',
    exampleId: 'syukur / foto / favorit / maaf',
    exampleBali: 'Om Swastyastu / Om Shanti Shanti Om',
    exampleMk: 'фала му на бога / фото / омилено • нека има мир и благосостојба',
    tipMk:
      'Мала тајна за „Swastyastu“: трито „т“ пред „у“ се слуша чисто — сва-сти-ЈАС-ту (не „свастиату“!). И „suksma“ е СУКС-ма, со јасно „кс“.',
  },
];
