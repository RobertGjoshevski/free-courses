import { JokeOrBanterItem } from '../types/course';

/**
 * 20 автентични, смешни и безобразни (18+) шеги и досетки:
 * - 10 чисти шеги (isAdult: false) — Булеленг, Денпасар, ID, и културни „лажни пријатели“
 * - 10 нецензурирани 18+ шеги (isAdult: true) — пијански, другарски и безобразни досетки
 */
export const JOKES_BANK: JokeOrBanterItem[] = [
  // ===========================================================================
  // 10 CLEAN / SAFE JOKES (isAdult: false)
  // ===========================================================================
  {
    id: 'joke-clean-kaja-flip',
    titleMk: 'Север или југ? (Компас-шок во Булеленг)',
    region: 'buleleng',
    isAdult: false,
    setupMk:
      'Македонецот штотуку се преселил од Денпасар во Сингараџа. Бара продавница и прашува чичко на улица:',
    lineId: 'Pak, Indomaret di mana? — Lurus ke utara! — Loh, itu arah selatan!',
    lineBali: 'Pak, Indomaret dija? — Kaja dogen!',
    lineBaliBuleleng: 'Pak, Indomaret dija? — Jeg kaja gen!',
    punchlineMk:
      '„Брат, јас сум од Денпасар, а ти ме прати накај планината… а овде планината е НА ЈУГ!“',
    meaningNoteMk:
      'Класичен балиски парадокс: kaja значи „кон планината (Gunung Agung)“. Во Денпасар kaja = север, а во Булеленг kaja = југ! Секој странец (и многу туристи од југот!) еднаш се губи така.',
  },
  {
    id: 'joke-clean-jam-karet',
    titleMk: 'Балиско време (Jam Karet)',
    region: 'both',
    isAdult: false,
    setupMk:
      'Се договараш со балискиот другар во 19:00 на кафе. Во 19:45 му праќаш порака каде е, а тој одговара:',
    lineId: 'OTW bro, 5 menit lagi sampai! (Baru keluar kamar mandi.)',
    lineBali: 'OTW bli, malukon buin 5 menit! (Mara suud manjus.)',
    lineBaliBuleleng: 'OTW ci, jeg paek ba! (Mara nganggo baju.)',
    punchlineMk:
      'Во 20:15 се појавува насмеан со мокра коса: „Па ти реков дека сум на пат!“',
    meaningNoteMk:
      'jam karet буквално значи „гумен час“ — времето се тегне! Во Индонезија и Бали, „OTW“ (On The Way) многу често значи „само што станав од кревет и барам кацига“.',
  },
  {
    id: 'joke-clean-pipis-false-friend',
    titleMk: 'Што сакаш во ресторан — пари или ВЦ?',
    region: 'both',
    isAdult: false,
    setupMk:
      'На вечера кај родителите на девојката во Булеленг, странецот научил малку индонезиски и сака да праша каде е тоалетот:',
    lineId: 'Pak, maaf, saya mau pipis dulu. — Loh, kamu mau uang?',
    lineBali: 'Pak, ampura, tiang dot pipis malu. — Beh, ngudiang nagih pipis?',
    lineBaliBuleleng: 'Pak, tiang nagih pipis! — Beh, dadi ngidih pipis di jumah wake?',
    punchlineMk:
      'Таткото го гледа зачудено: „Чекај синко, ти си ми зет, а уште на прва вечера ми бараш пари?!“',
    meaningNoteMk:
      'Еден од најсмешните лажни пријатели: на индонезиски pipis значи „мала нужда / мочам“ (учтиво). На балиски pipis значи ПАРИ! Кај родители секогаш кажи: „ke toilet / ka WC“!',
  },
  {
    id: 'joke-clean-sajan-pesan',
    titleMk: 'Како да откриеш дали е од Булеленг',
    region: 'buleleng',
    isAdult: false,
    setupMk:
      'Двајца другари пробуваат екстра лут Babi Guling на пазар. Едниот е од Денпасар, другиот од Сингараџа:',
    lineId: 'Duh pedas banget nih! — Iya, enak tapi bikin keringetan!',
    lineBali: 'Beh lalah pesan! (Denpasar)',
    lineBaliBuleleng: 'Mih, jeg lalah sajan ne! (Buleleng)',
    punchlineMk:
      'Продавачката се смее: „Јасно ми е кој е од север — само дечково од Булеленг го изеде и со гордост побара уште самбал!“',
    meaningNoteMk:
      'Сржта на разликата Север vs Југ: Денпасар вели „pesan“ (многу), а Булеленг вели „sajan“ (многу/ептен) и често го додава „jeg“ напред!',
  },
  {
    id: 'joke-clean-malu-confusion',
    titleMk: 'Јади прво или срами се?',
    region: 'denpasar',
    isAdult: false,
    setupMk:
      'Тетката му подава полна чинија Nasi Campur на Македонецот и му вели со насмевка: „Ngajeng malu!“ Тој се збунува:',
    lineId: 'Jangan malu-malu ya! (ID) vs. Ngajeng malu! (Bali)',
    lineBali: 'De kimud-kimud, ngajeng malu!',
    punchlineMk:
      'Македонецот ѝ одговара: „Не ми е срам бе тетке, само чекав вилицата да ми се опушти од лутиот самбал!“',
    meaningNoteMk:
      'Уште еден комичен лажен пријател! На индонезиски „malu“ = срам/срамежливост. На балиски „malu“ = прво/пред сè! Вистинскиот балиски збор за срам е „kimud“.',
  },
  {
    id: 'joke-clean-wayan-village',
    titleMk: 'Кога ќе викнеш „Wayan!“ во Булеленг',
    region: 'buleleng',
    isAdult: false,
    setupMk:
      'Странецот стои на преполн пазар во Сингараџа и сака да го повика својот другар Wayan. Вика гласно: „Bli Wayan!“',
    lineId: 'Satu pasar menoleh: "Ya, ada apa?"',
    lineBali: 'Wayan, mai malu! — Nyen ane kaukin? Makejang Wayan dini!',
    lineBaliBuleleng: 'Wayan! — Beh, dasa anak mesaut!',
    punchlineMk:
      'Осум луѓе се вртат истовремено: тројца продавачи, двајца возачи на скутер, чичкото со Babi Guling и едно дете на велосипед!',
    meaningNoteMk:
      'На Бали првороденото дете (машко или женско) скоро секогаш се вика Wayan / Putu / Gede! Затоа секогаш се додава и прекар или професија (на пр. „Wayan Kopi“).',
  },
  {
    id: 'joke-clean-tidak-pedas',
    titleMk: '„Не луто“ на балиски начин',
    region: 'id',
    isAdult: false,
    setupMk:
      'Турист доаѓа во локален warung и три пати нагласува дека има осетлив стомак и сака храна без ич луто:',
    lineId: 'Bu, satu Nasi Goreng, TIDAK PEDAS ya! Nol cabai! — Siap, sedikit aja!',
    lineBali: 'Bu, nasi goreng asiki, sing lalah nggih! — Nah, bedik dogen cabene.',
    punchlineMk:
      'Му носат чинија што светка црвено како вулкан. Тетката гордо се смешка: „Ти ставив само 3 лути пиперчиња наместо 10!“',
    meaningNoteMk:
      'Урок за преживување: „sedikit pedas“ на Бали значи средно-луто за Балканец. Ако навистина не сакаш луто, кажи „jangan pakai cabe sama sekali!“ (без ич пиперче!).',
  },
  {
    id: 'joke-clean-kopi-bali',
    titleMk: 'Истиот принцип како турско кафе!',
    region: 'both',
    isAdult: false,
    setupMk:
      'Македонецот и дедото на девојката седат на тераса. Дедото му вари Kopi Bali и загрижено чека да види дали странецот ќе се збуни од талогот:',
    lineId: 'Jangan diminum sampai habis, ada ampasnya! — Santai Pak, saya orang Makedonia!',
    lineBali: 'De telahang yehne, ada tainge di beten! — Sing kenken Pak, di Makedonia patuh!',
    punchlineMk:
      'Дедото му се смее до уши: „Ооо, па ти знаеш и на шолја да гледаш?!“',
    meaningNoteMk:
      'Kopi Bali (или Kopi Tubruk) се вари исто како нашето турско/македонско кафе — со талог на дното! Најдобриот начин да се зближиш со нејзиниот татко.',
  },
  {
    id: 'joke-clean-bintang-mengkeb',
    titleMk: 'Најбрзиот човек во Денпасар',
    region: 'denpasar',
    isAdult: false,
    setupMk:
      'Пет другари цела вечер пијат Bintang и се фалат кој има најмногу пари („sultan“!). Во 23:30 келнерот ја носи сметката:',
    lineId: 'Mas, tagihannya ya! — Aduh bentar, saya ke toilet dulu!',
    lineBali: 'Bli, nota ne! — Beh, tiang mengkeb ka WC malu!',
    punchlineMk:
      'Одеднаш сите четворица имаат „итен“ проблем со стомакот, а петтиот „нема сигнал за QRIS“!',
    meaningNoteMk:
      'Урнебесна секојдневна шега: зборот „mengkeb“ (се крие) и „bokek“ (шворц) одат рака под рака кога ќе дојде сметката!',
  },
  {
    id: 'joke-clean-bule-discount',
    titleMk: 'Ценкање на пазар: турист vs. дечко што знае балиски',
    region: 'buleleng',
    isAdult: false,
    setupMk:
      'Продавачот на пазар во Ловина гледа странец и одма вика цена 300.000 рупии за саронг. Македонецот го спушта шлемчето и мирно враќа на Булеленг дијалект:',
    lineId: 'Harga bule 300 ribu! — Aduh Pak, mahal banget, harga lokal dong!',
    lineBali: 'Aji satus seket? — Beh mael pesan Bu!',
    lineBaliBuleleng: 'Beh mael sajan Bu! Kurangin bedik nggih, wake tinggal dini!',
    punchlineMk:
      'Продавачката се фаќа за стомак од смеење: „Абе ти си зет тука! Еве ти 60.000 и еден кокос гратис!“',
    meaningNoteMk:
      'Вистинска магија на Бали: штом продавачката ќе чуе „mael sajan!“ (Булеленг) или „mael pesan!“ (Денпасар), „bule price“ веднаш исчезнува!',
  },

  // ===========================================================================
  // 10 UNCENSORED 18+ JOKES & BANTER (isAdult: true)
  // ===========================================================================
  {
    id: 'joke-18-naskeleng-chili',
    titleMk: 'Две пати гори (18+ класика за Babi Guling)',
    region: 'buleleng',
    isAdult: true,
    setupMk:
      'Другар од Сингараџа го наговара Македонецот да стави „само уште малку“ самбал во Babi Guling:',
    lineId: 'Anjir pedasnya bikin nangis! — Tenang bro, nanti di WC juga nangis!',
    lineBali: 'Beh naskeleng, lalah pesan!',
    lineBaliBuleleng: 'Beh nas kleng! Nyanan meju nangis sajan ci!',
    punchlineMk:
      '„Брат, прво ти гори устата, а сабајле газот ти пее балиска церемонијална песна!“',
    meaningNoteMk:
      'naskeleng (главна балиска пцовка) + meju (серење). Типичен машки муабет по прелут ручек — НИКОГАШ не го повторувај на трпеза кај нејзините родители!',
  },
  {
    id: 'joke-18-susu-order',
    titleMk: 'Најопасната нарачка за кафе (18+)',
    region: 'id',
    isAdult: true,
    setupMk:
      'На плажа со другари, дечко штотуку научил што значи „susu“ во безобразен сленг. Оди кај млада келнерка и целиот збунет нарачува:',
    lineId: 'Mbak, saya mau kopi pakai susu kamu… eh, susu sapi! Maksudnya es kopi susu!',
    lineBali: 'Mbok, tiang dot susu… eh kopi susu dingin nggih!',
    punchlineMk:
      'Другарите паѓаат од столче: „Брат, полека, сакаш ладно кафе или да те избрка газдата со метла?!“',
    meaningNoteMk:
      'susu = млеко, но во 18+ сленг значи и цицки! Многу лесен лапсус со урнебесни последици во друштво.',
  },
  {
    id: 'joke-18-arak-confidence',
    titleMk: 'Ефектот на три чаши Arak Bali (18+)',
    region: 'buleleng',
    isAdult: true,
    setupMk:
      'После 1 чаша домашен Arak, Македонецот е срамежлив. После 3 чаши Arak од Булеленг:',
    lineId: '1 gelas: "Permisi Pak." — 3 gelas: "Anjing, gue raja Bali nih!"',
    lineBali: '1 sloki: "Ampura." — 3 sloki: "Punyah cang, mai magelut!"',
    lineBaliBuleleng: '3 sloki Arak: "Beh nas kleng, wake jani jago sajan!"',
    punchlineMk:
      'Во 01:00 по полноќ почнува да ѝ пее балиски балади на мачката пред продавницата, убеден дека е локална ѕвезда!',
    meaningNoteMk:
      'punyah = тапа пијан (балиски). Во Булеленг се пие домашен Arak Karangasem/Buleleng во круг од една чашка (tajen / arak round) — пази, мава без предупредување!',
  },
  {
    id: 'joke-18-sange-massage',
    titleMk: '„Посилно“ или „понежно“ на масажа? (18+)',
    region: 'denpasar',
    isAdult: true,
    setupMk:
      'Двајца другари зборат после „нормална“ масажа. Едниот се жали дека му се скрутила половината:',
    lineId: 'Gue bilang "lebih kuat", eh dia malah pijat pantat gue sejam!',
    lineBali: 'Cang ngorahang "kerasan", jit cange pencetne kanti menjerit!',
    punchlineMk:
      'Другарот му умира од смеа: „Па добро бе брат, отиде на масажа на грб, а се врати црвен како напален тинејџер!“',
    meaningNoteMk:
      'pantat / jit = газ. sange = напален. Класична другарска шега кога некој ќе се жали на „пресилна“ балиска масажа!',
  },
  {
    id: 'joke-18-jancuk-surabaya',
    titleMk: 'Што мислиш дека значи „Jancuk!“?',
    region: 'id',
    isAdult: true,
    setupMk:
      'Македонецот се спријателува со момци од Јава (Сурабаја) што работат во Чангу. По цела вечер слушање „Cok! Jancuk!“, прашува дали значи „брат“:',
    lineId: 'Oh, "Jancuk" artinya "bro" ya? — Betul! Coba bilang ke bos kamu besok!',
    lineBali: 'Bisa coba ngorahang "Jancuk!" teken bapa pacarmu? (DE SAJAN!)',
    punchlineMk:
      'Другарите плачат од смеа: „Да да, супер е, само прво купи си карта во еден правец назад за Скопје!“',
    meaningNoteMk:
      'jancuk (или кратко cok) буквално е најострата јаванска пцовка („ебати/у пичку матер“), ама меѓу другари од Сурабаја се користи и како „брат/човече“. НИКОГАШ не му ја кажувај на шефот или татко ѝ!',
  },
  {
    id: 'joke-18-jomblo-coli',
    titleMk: 'Професија: сингл на Бали (18+)',
    region: 'both',
    isAdult: true,
    setupMk:
      'Вечен сингл другар се фали дека има ептен зафатен ноќен живот и дека не му треба девојка:',
    lineId: 'Aku sibuk banget tiap malam! — Iya, sibuk coli ya? Haha goblok!',
    lineBali: 'Cang sibuk pesan peteng-peteng! — Beh, sibuk coli dogen ci, jomblo!',
    punchlineMk:
      'Му се смее цела маса: „Секако бе брат, ти си светски шампион за кревање тегови… со десната рака!“',
    meaningNoteMk:
      'Типично грубо машко пецкање меѓу најблиски другари: jomblo (сингл) + coli (дркање). Користи го само со другари што те знаат добро!',
  },
  {
    id: 'joke-18-kencan-ngentot',
    titleMk: 'Романтика vs. Брутална искреност (18+)',
    region: 'id',
    isAdult: true,
    setupMk:
      'Двајца дечковци дискутираат како да ја поканат девојката на викенд во вила во Убуд:',
    lineId: 'Ajakin "healing ke Ubud" dong! — Alah modus, bilang aja mau ngentot!',
    lineBali: 'Ajak "healing" konen! — Beh, otak mesum pesan ci!',
    punchlineMk:
      '„‘Брат, се вика „романтичен одмор во природа“… не мораш да го читаш на глас мојот валкан памет!’“',
    meaningNoteMk:
      'Во Индонезија сите велат „healing“ за бегство од град за викенд. mesum = перверзен/прљав ум; ngentot = вулгарен збор за секс.',
  },
  {
    id: 'joke-18-bokep-wifi',
    titleMk: 'Зошто нема интернет во куќата? (18+)',
    region: 'denpasar',
    isAdult: true,
    setupMk:
      'Wi-Fi во вилата наеднаш кочи и видеото на YouTube врти во круг. Дечкото го обвинува цимерот:',
    lineId: 'Woy, wifi lemot banget! Lu lagi download bokep ya? — Tai lu, gue lagi kerja!',
    lineBali: 'Beh wifi lemot pesan! Ci nonton bokep di kamar? — Ndasmu!',
    punchlineMk:
      'Цимерот отвора врата испотен: „Не сери бе, работам… (а лаптопот има отворено 4 таба со ‘бизнис’ видеа)!“',
    meaningNoteMk:
      'bokep = порно. ndasmu! = „мало морген / ај не сери!“. Класична цимерска препирка на Бали.',
  },
  {
    id: 'joke-18-ngenceh-scooter',
    titleMk: 'Итен стоп на патот Сингараџа ↔ Денпасар (18+)',
    region: 'buleleng',
    isAdult: true,
    setupMk:
      'Возат скутер преку планините кај Bedugul. Патникот постојано го боцка возачот:',
    lineId: 'Stop dulu anjing, mau kencing! — Tahan dikit, dingin nih!',
    lineBali: 'Reren malu cicing, dot ngenceh!',
    lineBaliBuleleng: 'Reren malu nas kleng, dot ngenceh wake!',
    punchlineMk:
      'Кога конечно застанува покрај шумата на 12°C, треперејќи вика: „Брат, толку е ладно што едвај го најдов!“',
    meaningNoteMk:
      'Bedugul е високо во планините и знае да биде ептен ладно навечер! ngenceh = мочам (уличен балиски).',
  },
  {
    id: 'joke-18-bodo-amat-ex',
    titleMk: 'Најкраткиот совет после раскинување (18+)',
    region: 'both',
    isAdult: true,
    setupMk:
      'Другарот цел час плаче по бившата и прашува што да ѝ пише во 2 сабајле:',
    lineId: 'Bro, mantan gue nge-chat lagi nih, bales apa? — Bodo amat! Blokir aja, dasar bangsat!',
    lineBali: 'Bli, mantan cange nge-chat buin, kenken? — Bodo amat! Pesen Arak buin!',
    punchlineMk:
      '„Брат, не ѝ враќај романтика — врати ѝ само ‘Тишина, веќе нарачав ново шише Arak!’“',
    meaningNoteMk:
      'bodo amat = баш ми е гајле / кур ме боли! bangsat = копиле/ѓубре (за некој што те нервира). Златна пијанска филозофија со другарите.',
  },
];
