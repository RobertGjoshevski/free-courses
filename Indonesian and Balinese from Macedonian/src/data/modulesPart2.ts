import { CourseModule } from '../types/course';
import { MODULE_THEMES } from './vocabCategories';

export const MODULES_PART_2: CourseModule[] = [
  // =========================================================================
  // MODULE 5 — Продавници, Пазар & Warung Разговори
  // =========================================================================
  {
    id: 'm5',
    number: 5,
    shortTitle: 'Продавници & Пазар',
    title: 'Продавници, Пазар & Warung Разговори',
    subtitle: 'Indomaret/Alfamart, облека, традиционален пазар (pasar/peken), тежина, попуст и реални дијалози во Булеленг и Денпасар.',
    estimatedTime: '55 мин',
    heroImage: './images/m5-market.jpg',
    heroCaption: 'Традиционален балиски пазар (peken) наутро — свежо овошје, зачини, смеа и пазарење на два јазика.',
    theme: MODULE_THEMES[5],
    skillsGained: [
      'Лесно купување и плаќање во Indomaret, Alfamart и продавници за облека',
      'Прашување за тежина, количина, големини и проба на облека',
      'Културно пазарење (tawar-menawar) на традиционален пазар без навреда',
      'Разлики во тонот и зборовите меѓу продавачите во Булеленг и Денпасар',
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: '5.1 Мини-маркет (Indomaret / Alfamart) & облека',
        duration: '15 мин',
        summary: 'Како функционира секојдневното купување со фиксни цени, плаќање со QRIS или кеш, балиската забрана за пластични кеси и пробување облека.',
        keyTakeaways: [
          'Во Indomaret и Alfamart цените се фиксни (harga pas) — нема пазарење.',
          'На Бали има забрана за обични пластични кеси — носи торба или кажи „Bawa tas sendiri“.',
          'QRIS е универзалниот QR код за плаќање секаде во Индонезија (дури и во мали warung-и).',
          'За облека: „Ada ukuran lebih besar/kecil?“ и „Boleh coba?“ се двете фрази што те спасуваат.',
        ],
        sections: [
          {
            heading: 'Секојдневни продавници: од Indomaret до мал toko',
            paragraphs: [
              'На Бали речиси на секој агол има Indomaret, Alfamart или локален Mini Mart. Таму цените се фиксни и пишувани на рафтот, а касиерките секогаш те поздравуваат со насмевка („Selamat datang!“) и на крај прашуваат дали ти треба кеса или фискална сметка.',
              'Важен детаљ за Бали: островот официјално ги забрани пластичните кеси за еднократна употреба. Затоа во Indomaret ќе ти понудат платнена торба за доплата (околу 3.000–5.000 IDR) или картонска кутија — слободно кажи дека си носиш своја торба!',
            ],
            cards: [
              {
                title: 'Indomaret / Alfamart / Supermarket',
                badge: 'Фиксни цени',
                metric: 'Harga pas',
                points: [
                  'Не се пазари — цената на каса е конечна.',
                  'Прифаќаат кеш (tunai), картичка (kartu) и QRIS.',
                  'Прашуваат за доплата за кеса (kantong) и често нудат ситни промоции („Sekalian pulsa/promo, Kak?“).',
                  'Користи обичен Bahasa Indonesia — универзално и најбрзо.',
                ],
              },
              {
                title: 'Toko / Warung Kelontong',
                badge: 'Маалски дуќан',
                metric: 'Кеш + насмевка',
                points: [
                  'Мала семејна продавница пред куќа — продаваат вода, јајца, сапун, бензин во шише и грицки.',
                  'Плаќањето најчесто е со ситен кеш (10k, 20k, 50k).',
                  'Тука едно „Suksma“ или „Kenken kabare, Bu?“ веднаш ти носи топлина и локални цени.',
                  'Во Булеленг, сопствениците често обожаваат да те прашаат од каде си!',
                ],
              },
            ],
          },
          {
            heading: 'Клучни фрази за каса, плаќање и облека (ID + Bali)',
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar (Југ)', 'Buleleng (Север)'],
              rows: [
                ['Само разгледувам', 'Lihat-lihat saja (ли-ХАТ ли-ХАТ СА-џа)', 'Ningalin dogen (НИ-нга-лин ДО-ген)', 'Meliang/ningalin dogen (ни-НГА-лин ДО-ген)'],
                ['Колку чини ова?', 'Ini berapa? (И-ни бе-РА-па)', 'Kuda ne? (КУ-да не)', 'Kuda ne? (КУ-да не — чисто „а“!)'],
                ['Има поголем/помал број?', 'Ada ukuran lebih besar / kecil?', 'Ada ukuran gedean / cerikan?', 'Ada ukuran gedean / cerikan?'],
                ['Може да го пробам?', 'Boleh coba? (БО-ле ЧО-ба)', 'Dadi nyobain? (ДА-ди њо-БА-ин)', 'Dadi nyobain? (ДА-ди њо-БА-ин)'],
                ['Точно ми е / Голем е / Мал е', 'Pas / Kebesaran / Kekecilan', 'Pas / Kegedean / Kecerikan', 'Pas / Kegedean / Kecerikan'],
                ['Носам своја торба', 'Saya bawa tas sendiri', 'Tiang ngaba tas padidi', 'Tiang ngaba tas padidi'],
                ['Може сметка / фискална?', 'Minta struknya / notanya', 'Tunas notane (Alus) / Idih notane', 'Idih notane / Minta notanya'],
                ['Може со QRIS / картичка?', 'Bisa bayar pakai QRIS / kartu?', 'Dadi mayah aji QRIS / kartu?', 'Dadi mayah aji QRIS / kartu?'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Кога касиерката ќе рече „Sekalian, Kak?“',
              body: 'Во Indomaret и Alfamart касиерите речиси секогаш нудат нешто плус покрај каса (леб, кафе, кредит за телефон). Ако не сакаш ништо, само насмевни се и кажи:',
              bullets: [
                '„Nggak usah, terima kasih.“ — Не треба, фала. (секојдневно ID)',
                '„Itu saja, Kak.“ — Само тоа, брат/сестро.',
                '„Cukup, suksma.“ — Доволно е, фала. (опуштено ID + Bali микс)',
              ],
            },
          },
          {
            heading: 'Основни зборови за облека и додатоци',
            bullets: [
              { label: 'Baju / Kaos — маица, блуза', detail: 'Балиски: baju / kaos. За машка или женска горна облека.' },
              { label: 'Celana / Celana pendek — панталони / шорцеви', detail: 'Celana panjang = долги панталони; celana pendek = кратки панталони.' },
              { label: 'Sandal / Sepatu — апостолки / патики', detail: 'Популарно и „sendal“. Број на чевли се бара со „ukuran berapa?“ (пр. ukuran 42).' },
              { label: 'Kain / Sarung / Udeng — традиционална облека за храм', detail: 'Кога одиш во храм (pura) или на свадба со девојката, ќе ти треба sarung (ткаенина за околу нозе), selendang (појас) и udeng (балиска капа).' },
              { label: 'Pas banget! — точно по мерка!', detail: 'Најкорисен комплимент кога нешто убаво ти стои.' },
            ],
            callout: {
              variant: 'bali',
              title: 'Бонус за посета на храм со семејството',
              body: 'Ако купуваш sarung (kamen) или udeng за во храм во Булеленг или Денпасар, продавачите ќе бидат воодушевени ако кажеш: „Untuk ke pura“ (За во храм). Најчесто веднаш ти даваат подобра цена и ти помагаат да го врзеш правилно!',
            },
          },
        ],
      },
      {
        id: 'm5-l2',
        title: '5.2 Традиционален пазар (Pasar / Peken) — овошје, тежина, попуст',
        duration: '20 мин',
        summary: 'Како да купуваш свежо овошје и зеленчук на локалните пазари (како Pasar Banyuasri во Сингараџа или Pasar Badung во Денпасар), мерки за тежина и културно пазарење.',
        keyTakeaways: [
          'Најдобриот пазар е рано наутро (06:00–09:00) — сè е свежо, а продавачките се порасположени.',
          'Пазари со насмевка, никогаш агресивно: попусти барај за 10–30% на храна или облека на отворени тезги.',
          'Поздрави ја тетката со „Bu“ или „Mémé“ (во Булеленг/Бали) и заврши со „Suksma, Bu“.',
          'Знај ги тежините: satu kilo (1 kg), setengah kilo (0.5 kg), seperempat (250 g), sebungkus (1 пакетче).',
        ],
        sections: [
          {
            heading: 'Pasar во Индонезија vs. Peken на Бали',
            paragraphs: [
              'Традиционалниот пазар на индонезиски се вика pasar, а на балиски peken (ПЕ-кен). Тоа е срцето на секој град: во Денпасар најпознат е огромниот Pasar Badung (отворен речиси 24 часа), додека во Сингараџа (Булеленг) животот врие во Pasar Banyuasri рано наутро.',
              'На ваквите пазари речиси ништо нема залепена цена. Туристите често се плашат да прашаат за да не ги „преварат“, но со два-три балиски зборови и насмевка веднаш излегуваш од категоријата „тупав турист“ и добиваш нормална цена!',
            ],
            steps: [
              {
                step: 1,
                title: 'Прво поздрав со насмевка',
                detail: 'Никогаш не почнувај директно со „How much?“. Кажи „Pagi, Bu!“ или „Rahajeng semeng, Bu!“ и прашај мирно „Mangga ini berapa sekilo, Bu?“.',
                proTip: 'Ако ја прашаш продавачката на балиски „Kuda ajine, Bu?“, веднаш ѝ се шири насмевка!',
              },
              {
                step: 2,
                title: 'Побарај тежина или избор',
                detail: 'Кажи колку сакаш: „Setengah kilo aja“ (само пола кило) или „Pilih yang manis ya, Bu“ (избери ми слатки, тетке). За зрелост: „Yang matang“ (зрели).',
                proTip: 'На Бали за многу овошја можеш да земеш и 1–2 парчиња („dua buah aja“).',
              },
              {
                step: 3,
                title: 'Културно пазарење (tawar-menawar)',
                detail: 'Ако цената звучи превисока за овошје или маица на пазар, насмевни се и кажи „Boleh kurang, Bu?“ (Може малку пониско?) или на балиски „Dados kirangin, Bu?“. Не се карај околу 2.000 IDR (7 денари)!',
                proTip: 'Магичен трик за две парчиња: „Kalau ambil dua, berapa?“ (Ако земам две, колку е?)',
              },
              {
                step: 4,
                title: 'Купување и заминување со почит',
                detail: 'Предај ги парите со десна рака (или со двете раце кај постари жени), земи го кусурот (kembalian / susuk) и кажи „Terima kasih, Bu! Suksma!“.',
              },
            ],
          },
          {
            heading: 'Овошје, тежини и фрази за попуст (ID + Bali)',
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar (Југ)', 'Buleleng (Север)'],
              rows: [
                ['Едно кило / пола кило', 'Satu kilo / setengah kilo', 'Akilo / atenga kilo', 'Akilo / atenga kilo'],
                ['Четврт кило (250g)', 'Seperempat kilo (2.5 ons)', 'Seperempat / dua setengah ons', 'Seperempat'],
                ['Едно пакетче / една врзоп', 'Sebungkus / seikat', 'Abungkus / aikat', 'Abungkus / aikat'],
                ['Манго / банана / млад кокос', 'Mangga / pisang / kelapa muda', 'Poh / biu / kuud', 'Poh / biu / kuud'],
                ['Сладко е? / Зрело е?', 'Manis nggak? / Sudah matang?', 'Manis sing? / Suba tasak?', 'Manis sing? / Suba tasak? (чисто „а“!)'],
                ['Премногу скапо!', 'Mahal banget! (МА-хал БА-нгет)', 'Mael pesan! (МА-ел пə-САН)', 'Mael sajan! (МА-ел СА-џан)'],
                ['Може малку поевтино?', 'Boleh kurang sedikit, Bu?', 'Dados kirangin bedik, Bu?', 'Dadi kirangin bedik, Bu?'],
                ['Цена за пријател / локалец', 'Harga teman / harga lokal dong', 'Aji timpal / aji lokal', 'Aji timpal, Bu!'],
                ['Кусур (враќање пари)', 'Kembalian / uang kecil', 'Susuk / pipis cenik', 'Susuk / pipis cenik'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Кога НЕ треба да се пазариш',
              body: 'Во Indomaret, ресторани со мени, супермаркети, бензински и мали warung-и за храна од 15.000 IDR (45 денари) НИКОГАШ не се пазари. Пазарењето е нормално само на пазар за облека/сувенири или кога продавачот очигледно ти дал туристичка цена за овошје.',
            },
          },
          {
            heading: 'Важна културна ситница: „Penglaris“ (прв купувач)',
            paragraphs: [
              'Индонезијците и Балијците веруваат дека првиот купувач наутро носи среќа (penglaris) за целиот ден. Затоа, ако дојдеш на тезга рано наутро и продавачот те праша колку даваш, речиси секогаш ќе ти даде многу добра цена само за да ја „отвори“ продажбата за тој ден!',
              'Спротивно на тоа, ако си кажал своја цена и продавачот прифати („Oke, ambil!“), културно е да го купиш производот — немој да се повлечеш по договор.',
            ],
            callout: {
              variant: 'buleleng',
              title: 'Разлика во хумор при пазарење: Булеленг vs. Денпасар',
              body: 'Во Булеленг продавачките се многу подиректни и обожаваат да се задеваат: може да ти речат „Beh, mael? Murah sajan to!“ (Леле, скапо? Ептен е евтино тоа!) со широка насмевка. Не го сфаќај лично — врати им со шега „Aji timpal dong, Bu!“ и двете страни ќе се изнасмеат!',
            },
          },
        ],
      },
      {
        id: 'm5-l3',
        title: '5.3 Реални дијалози во Булеленг и Денпасар',
        duration: '20 мин',
        summary: 'Два целосни реални разговори од пазар во Сингараџа (Булеленг) и мал warung/бутик во Денпасар, плус интерактивна вежба.',
        keyTakeaways: [
          'Слободно мешај Bahasa Indonesia со 2–3 балиски зборови (suksma, mael sajan/pesan, dados) — тоа е најприродниот стил.',
          'Во Булеленг ќе слушнеш „sajan“, „beh!“, „sing kenken“ и отворено „-а“ на крај.',
          'Во Денпасар почесто се слуша „pesan“, „nggih“, „ampura“ и помек ритам со „-ə“.',
        ],
        sections: [
          {
            heading: 'Дијалог 1: На пазар (Pasar Banyuasri) во Сингараџа — Булеленг',
            paragraphs: [
              'Ситуација: Одиш со девојката наутро да купите манго и млади кокоси. Тетката на тезгата е весела и директна — типичен стил на Северен Бали!',
            ],
            dialogue: [
              {
                speaker: 'Ти',
                mk: 'Добро утро, тетке! Колку е кило од овие манго?',
                idText: 'Selamat pagi, Bu! Mangga ini berapa sekilo?',
                baliDenpasar: 'Rahajeng semeng, Bu! Poh ne kuda akilo?',
                baliBuleleng: 'Pagi, Bu! Poh ne kuda akilo?',
                register: 'kepara',
                noteMk: 'Забележи дека во Булеленг „kuda“ се чита КУ-да со чисто „а“.',
              },
              {
                speaker: 'Продавачка (Булеленг)',
                mk: 'Утро! Овие се 30.000 за кило, многу се слатки!',
                idText: 'Pagi! Ini tiga puluh ribu sekilo, manis banget!',
                baliDenpasar: 'Semeng! Ne telung dasa tali akilo, manis pesan!',
                baliBuleleng: 'Semeng! Ne telung dasa tali akilo, manis sajan!',
                register: 'kepara',
                noteMk: 'Класична разлика: „pesan“ (Денпасар) vs. „sajan“ (Булеленг).',
              },
              {
                speaker: 'Ти',
                mk: 'Леле, малку скапичко, тетке! Може 25.000? Земам две кила.',
                idText: 'Waduh, agak mahal, Bu! Boleh dua puluh lima ribu? Saya ambil dua kilo.',
                baliDenpasar: 'Beh, mael pesan, Bu! Dados selae tali? Tiang ngambil dua kilo.',
                baliBuleleng: 'Beh, mael sajan, Bu! Dadi selae tali? Tiang ngalap dua kilo.',
                register: 'kepara',
                noteMk: '„Beh!“ е типичен балиски извик на зачуденост — секогаш со насмевка!',
              },
              {
                speaker: 'Продавачка (Булеленг)',
                mk: 'Хаха, ајде добро, ти си прв купувач денес! Да ти ставам и зрели?',
                idText: 'Haha, ya sudah boleh, buat penglaris! Pilih yang matang ya?',
                baliDenpasar: 'Haha, nah dadi, anggon penglaris! Pilihang ane tasak nggih?',
                baliBuleleng: 'Haha, nah dadi, anggon penglaris! Alapin ane tasak nah?',
                register: 'kepara',
              },
              {
                speaker: 'Ти',
                mk: 'Да, тетке, фала многу! Повели 50.000.',
                idText: 'Iya, Bu, terima kasih banyak! Ini lima puluh ribu.',
                baliDenpasar: 'Nggih, Bu, suksma banget! Niki seket tali.',
                baliBuleleng: 'Nggih, Bu, suksma banget! Ne seket tali.',
                register: 'alus',
                noteMk: 'Со „nggih“ и „suksma banget“ завршуваш со максимална почит.',
              },
            ],
          },
          {
            heading: 'Дијалог 2: Купување маица/саронг во мал бутик во Денпасар',
            paragraphs: [
              'Ситуација: Бараш маица за секој ден и поголем број за подарок на татко ѝ (во Денпасар, поучтив и помек тон).',
            ],
            dialogue: [
              {
                speaker: 'Ти',
                mk: 'Извини, сестро, дали оваа црна маица ја има во XL?',
                idText: 'Permisi, Kak, kaos hitam ini ada ukuran XL?',
                baliDenpasar: 'Ampura, Mbok, kaos selem niki wenten ukuran XL?',
                baliBuleleng: 'Ampura, Mbok, kaos selem ne ada ukuran XL?',
                register: 'alus',
                noteMk: '„Permisi“ / „Ampura“ е златен клуч пред секое прашање. Во Денпасар „wenten“ е учтива форма за „ada“.',
              },
              {
                speaker: 'Продавачка (Денпасар)',
                mk: 'Има, почекај малку да проверам позади. Сакаш да ја пробаш?',
                idText: 'Ada, Kak, tunggu sebentar saya cek di belakang. Mau coba?',
                baliDenpasar: 'Wenten, Bli, antos jebos tiang cek di duri. Kayun nyobain?',
                baliBuleleng: 'Ada, Bli, antos kejep cang cek di duri. Nyak nyobain?',
                register: 'alus',
                noteMk: 'Денпасар сака „jebos“ (момент) и „kayun“ (сака — Alus). Во Булеленг почесто „kejep“ и „nyak“.',
              },
              {
                speaker: 'Ти',
                mk: 'Не треба, ми изгледа точно. Можам да платам со QRIS?',
                idText: 'Nggak usah, kelihatannya pas. Bisa bayar pakai QRIS?',
                baliDenpasar: 'Ten usah, sampun pas kanten. Dados mayah aji QRIS?',
                baliBuleleng: 'Sing usah, suba pas. Dadi mayah aji QRIS?',
                register: 'universal',
              },
              {
                speaker: 'Продавачка (Денпасар)',
                mk: 'Може, повели скенирај овде. Ти треба торба?',
                idText: 'Bisa, silakan scan di sini. Perlu tas belanja?',
                baliDenpasar: 'Dados, durus scan iriki. Perlu tas?',
                baliBuleleng: 'Dadi, mai scan dini. Perlu tas?',
                register: 'alus',
              },
              {
                speaker: 'Ти',
                mk: 'Фала, имам своја торба во скутерот. Убав ден!',
                idText: 'Terima kasih, saya bawa tas sendiri di motor. Selamat siang!',
                baliDenpasar: 'Suksma, tiang ngaba tas padidi di motor. Rahajeng tengai!',
                baliBuleleng: 'Suksma, tiang ngaba tas padidi di motor. Tengai!',
                register: 'alus',
              },
            ],
          },
          {
            heading: 'Интерактивна вежба: Продавница & Warung Roleplay',
            paragraphs: [
              'Пробај реални сценарија од Indomaret, традиционален пазар и бутик — бирај природен одговор меѓу Bahasa Indonesia, Denpasar и Buleleng!',
            ],
            labId: 'shop-warung-roleplay',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm5-q1',
        moduleId: 'm5',
        question: 'Што значи „harga pas“ кога купуваш во Indomaret или Alfamart?',
        scenario: 'Стоиш пред каса со две шишиња вода и чипс.',
        options: [
          'Фиксна цена — нема пазарење',
          'Половина цена поради акција',
          'Цена само за локалци',
          'Плаќање само во кеш',
        ],
        correctIndex: 0,
        explanation: '„Harga pas“ буквално значи „точна/фиксна цена“ — во Indomaret, Alfamart и супермаркетите не се пазари.',
      },
      {
        id: 'm5-q2',
        moduleId: 'm5',
        question: 'Која фраза е најприродна во Булеленг за да кажеш „Многу е скапо!“ со насмевка на пазар?',
        scenario: 'Тетката на Pasar Banyuasri ти бара 80.000 IDR за кило манго.',
        options: [
          'Mael sajan, Bu!',
          'Harga pas sekali!',
          'Tidak usah, Bu!',
          'Pas banget, Bu!',
        ],
        correctIndex: 0,
        explanation: 'Во Булеленг (Северен Бали) за „многу“ се користи „sajan“, па „Mael sajan!“ звучи 100% локално. Во Денпасар почесто би кажал „Mael pesan!“.',
      },
      {
        id: 'm5-q3',
        moduleId: 'm5',
        question: 'Касиерката во Indomaret те прашува дали сакаш торба за доплата, а ти имаш свој ранец. Што ќе кажеш?',
        options: [
          'Minta struknya.',
          'Boleh coba?',
          'Saya bawa tas sendiri, terima kasih.',
          'Boleh kurang sedikit?',
        ],
        correctIndex: 2,
        explanation: '„Saya bawa tas sendiri“ значи „Носам своја торба“ — на Бали пластичните кеси се забранети, па оваа фраза ја користиш секој ден.',
      },
      {
        id: 'm5-q4',
        moduleId: 'm5',
        question: 'Сакаш да купиш ПОЛА кило рамбутан на пазарот. Како се вика „пола кило“ на ID и Bali?',
        options: [
          'Satu kilo / akilo',
          'Seperempat / dua setengah ons',
          'Setengah kilo / atenga kilo',
          'Seikat / aikat',
        ],
        correctIndex: 2,
        explanation: 'Setengah (ID) и atenga (Bali) значат „половина“, па „setengah kilo / atenga kilo“ е 500 грама.',
      },
      {
        id: 'm5-q5',
        moduleId: 'm5',
        question: 'Ја пробуваш маицата и ти е преголема. Кој збор ќе го кажеш?',
        scenario: 'Во мал бутик во Денпасар бараш помал број.',
        options: [
          'Kekecilan',
          'Kebesaran',
          'Pas banget',
          'Sudah matang',
        ],
        correctIndex: 1,
        explanation: '„Kebesaran“ (од besar = голем) значи „преголемо“. Обратно, „kekecilan“ значи „премало“, а „pas banget“ значи „точно по мерка“.',
      },
      {
        id: 'm5-q6',
        moduleId: 'm5',
        question: 'Зошто продавачката рано наутро може да ти даде подобра цена ако рече „buat penglaris“?',
        options: [
          'Бидејќи овошјето е расипано',
          'Бидејќи пазарот се затвора за 5 минути',
          'Бидејќи нема кусур да ти врати',
          'Бидејќи веруваат дека првиот купувач носи среќа за продажбата цел ден',
        ],
        correctIndex: 3,
        explanation: '„Penglaris“ е традиционално верување дека првата утринска продажба „отвора“ среќа и промет за целиот ден.',
      },
      {
        id: 'm5-q7',
        moduleId: 'm5',
        question: 'Што значи локалниот балиски збор „peken“?',
        options: [
          'Пластична кеса',
          'Кусур',
          'Фискална сметка',
          'Традиционален пазар',
        ],
        correctIndex: 3,
        explanation: '„Pasar“ е индонезискиот збор, а „peken“ е балискиот збор за традиционален пазар.',
      },
      {
        id: 'm5-q8',
        moduleId: 'm5',
        question: 'Во кое место НИКОГАШ не треба да пробуваш да се пазариш?',
        options: [
          'Тезга со сувенири на отворен пазар',
          'Продажба на маици без цена на плажа',
          'Indomaret или мал warung со фиксна цена на менито од 15.000 IDR',
          'При купување 3 кила манго на утрински пазар',
        ],
        correctIndex: 2,
        explanation: 'Супермаркетите и малите warung-и со напишани цени (како јадење од 15.000 IDR / 45 денари) имаат фиксни и веќе фер цени.',
      },
    ],
  },

  // =========================================================================
  // MODULE 6 — Храна, Warung, Пијалаци & Лутина
  // =========================================================================
  {
    id: 'm6',
    number: 6,
    shortTitle: 'Храна & Warung',
    title: 'Храна, Warung, Пијалаци & Лутина',
    subtitle: 'Babi Guling, Nasi Campur, Lawar, Sate Lilit, контрола на лутина (pedas/lalah), кафе, Arak, Tuak и наздравување со друштво.',
    estimatedTime: '60 мин',
    heroImage: './images/m6-warung.jpg',
    heroCaption: 'Топол локален warung со Nasi Campur, Sate Lilit и ладен Es Teh — тука се раѓаат најдобрите муабети на Бали.',
    theme: MODULE_THEMES[6],
    skillsGained: [
      'Препознавање и нарачување на најпознатите балиски и булеленшки специјалитети',
      'Прецизна контрола на лутина, шеќер, мраз и алергии без недоразбирања',
      'Нарачка за носење (bungkus) наспроти јадење таму (makan di sini)',
      'Познавање на кафе, Arak Bali, Tuak и култура на наздравување со другари',
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: '6.1 Локални јадења: од Babi Guling до Siobak Singaraja',
        duration: '20 мин',
        summary: 'Што точно јадеш на Бали — познатите јадења во Денпасар и скриените бисери на Булеленг (Сингараџа), плус основи за нарачка во warung.',
        keyTakeaways: [
          '„Nasi“ е ориз — на Бали, ако не си јадел ориз, локалците се шегуваат дека „уште не си јадел“.',
          'Babi Guling (печено прасе со крцкава кожа), Lawar и Sate Lilit се кралското балиско трио.',
          'Во Булеленг задолжително пробај Siobak Singaraja и Blayag — гордоста на северот!',
          'Соберете се на „makan bersama“ со малку „sambal matah“ на страна.',
        ],
        sections: [
          {
            heading: 'Големите балиски класици (што секое семејство ги обожава)',
            paragraphs: [
              'Балиската кујна е експлозија од лук, галангал, куркума, лимонска трева и чили (bumbu bali). За разлика од поголемиот дел на Индонезија (кој е претежно муслимански), Бали е хиндуистички, па свинското месо (babi) е главна ѕвезда на празниците и неделните ручеци!',
              'Кога ќе влезеш во локален warung, речиси секогаш има стаклена витрина со 10–15 садови — само покажуваш со прст и ти составуваат порција Nasi Campur.',
            ],
            cards: [
              {
                title: 'Babi Guling (Be Guling)',
                badge: 'Кралот на Бали',
                points: [
                  'Цело прасе полнето со зачини и печено бавно на жар.',
                  'Доаѓа со ориз, крцкава кожа (kulit), колбас (urutan), Lawar и лут sambal.',
                  'Најдобар е наутро и на пладне (по 14:00 често се распродава).',
                ],
              },
              {
                title: 'Nasi Campur',
                badge: 'Секојдневен хит',
                points: [
                  '„Мешан ориз“ — топка бел ориз со 4–6 мали прилози (месо, темпе, зеленчук, јајце, сате).',
                  'Идеален за почетници: бираш точно што сакаш од витрината.',
                  'Локална цена во обичен warung: околу 15.000–25.000 IDR.',
                ],
              },
              {
                title: 'Lawar & Sate Lilit',
                badge: 'Традиционално',
                points: [
                  'Lawar: ситно сечкан зеленчук (или млад џекфрут), рендан кокос, зачини и месо.',
                  'Sate Lilit: мелено месо/риба со кокос и зачини замотано околу стапче од лимонска трева.',
                  'Одличен избор за прв оброк кај родителите на девојката!',
                ],
              },
              {
                title: 'Ayam / Bebek Betutu',
                badge: 'Бавно печено',
                points: [
                  'Кокошка или патка обложена со густа паста од балиски зачини, печена со часови.',
                  'Месото се топи во уста, но внимавај: често е доста луто (lalah)!',
                  'Оригиналниот рецепт доаѓа од западно/северно Бали и Gilimanuk.',
                ],
              },
            ],
          },
          {
            heading: 'Северен Бали (Булеленг) бонус: 2 јадења што мора да ги спомнеш',
            callout: {
              variant: 'buleleng',
              title: 'Ако ги спомнеш овие во Булеленг, веднаш те сметаат за „свој“!',
              body: 'Секој во Сингараџа е горд на локалната храна што ретко ја има во туристичкиот југ:',
              bullets: [
                'Siobak Singaraja — сечкано свинско, крекери, крцкава кожа и густ слатко-солен сос. Легендарно!',
                'Blayag — оризови колачиња завиткани во лист од кокос, со пилешко, сос од зачини и крцкави кикирики.',
                'Sudang Lepet — солена сушена риба од Булеленг со свеж домашен sambal.',
              ],
            },
          },
          {
            heading: 'Основни состојки и нарачка во warung (ID + Bali)',
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar (Југ)', 'Buleleng (Север)'],
              rows: [
                ['Ориз (бел ориз)', 'Nasi / nasi putih', 'Nasi / nasi putih', 'Nasi / nasi putih'],
                ['Пилешко / Свинско / Риба', 'Ayam / babi / ikan', 'Siap / babi (celeng) / be pasih', 'Siap / celeng / be pasih'],
                ['Јајце / Зеленчук / Супа', 'Telur / sayur / kuah', 'Taluh / jukut / kuah', 'Taluh / jukut / kuah'],
                ['Сакам да јадам тука', 'Makan di sini', 'Makan dini (Alus: ngajeng iriki)', 'Makan dini'],
                ['Спакувај за носење', 'Bungkus / bawa pulang', 'Bungkus / aba mulih', 'Bungkus / aba mulih'],
                ['Многу е вкусно!', 'Enak banget! (Е-нак БА-нгет)', 'Jaen pesan! / Nyamleng!', 'Jaen sajan! (ЏА-ен СА-џан)'],
                ['Гладен сум / Сит сум', 'Saya lapar / sudah kenyang', 'Tiang seduk / suba wareg', 'Cang seduk / suba wareg'],
                ['Сметка, ве молам', 'Minta bonnya / bayar', 'Tunas notane / mayah', 'Minta bonnya / mayah'],
              ],
            },
          },
        ],
      },
      {
        id: 'm6-l2',
        title: '6.2 Контрола на лутина (pedas/lalah), шеќер, мраз & алергии',
        duration: '20 мин',
        summary: 'Златните фрази што ти го спасуваат стомакот (и вечерта): како точно да нарачаш без луто, без шеќер, без мраз и да нагласиш алергија.',
        keyTakeaways: [
          '„Tidak pedas“ (ID) / „Sing lalah“ (Bali) — иако понекогаш и тогаш има 2% лутина!',
          'Балијците обожаваат многу шеќер во чај и сокови: секогаш барај „tanpa gula“ или „sedikit gula“.',
          'Барај „sambal pisah“ (сосот од страна) за сам да си дозираш.',
          'Изразувај алергии кратко и јасно: „Saya alergi kacang / udang / susu.“',
        ],
        sections: [
          {
            heading: 'Скала на лутина: од бебешко до „здивено балиско“',
            paragraphs: [
              'Внимавај на една класична замка: кога Балиец ќе рече „sedikit pedas“ (малку луто), за просечен Македонец тоа може да биде прилично жестоко! Најбезбедно првиот пат е секогаш да побараш sambal-от да ти го стават од страна (pisahin sambalnya) за сам да пробаш капка.',
            ],
            table: {
              headers: ['Ниво на лутина (МК)', 'Bahasa Indonesia', 'Denpasar (Југ)', 'Buleleng (Север)'],
              rows: [
                ['Без луто (0%)', 'Tidak pedas / tanpa sambal', 'Sing lalah / tan sambal', 'Sing lalah / de misi sambal'],
                ['Малку луто (1–2)', 'Sedikit pedas / pedas dikit', 'Bedik lalah', 'Bedik gen lalahne'],
                ['Средно луто (3–5)', 'Pedas sedang', 'Lalah sedang', 'Lalah sedang'],
                ['Многу луто (8–10!)', 'Pedas banget!', 'Lalah pesan! (ЛА-лах пə-САН)', 'Lalah sajan! (ЛА-лах СА-џан)'],
                ['Лутото од страна', 'Sambalnya dipisah ya', 'Sambalne pisahang nggih', 'Sambalne pisahang nah'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Внимавај на „Sambal Matah“ и „Cabe Rawit“',
              body: 'Sambal Matah изгледа свежо и невино (сечкан кромид, лимонска трева, кокосово масло), но внатре има ситни црвени чили пиперчиња (cabe rawit) што горат за 3 секунди! Пробај мал залак пред да го измешаш целиот.',
            },
          },
          {
            heading: 'Шеќер, мраз, сол и алергии',
            bullets: [
              { label: 'Без шеќер: Tanpa gula / Gula dikit (малку шеќер)', detail: 'Во Индонезија „Es Teh“ по автоматизам значи МНОГУ благ ладен чај. Ако сакаш неблаг, нарачај „Es teh tawar“ (та-ВАР = без шеќер)!' },
              { label: 'Без мраз: Tanpa es / Jangan pakai es', detail: 'Во поголеми места мразот е од фабрички кеси со дупка (сигурен), но во мали улични тезги е попаметно да кажеш „tanpa es“ или „air biasa“ (на собна температура).' },
              { label: 'Без MSG / вегета: Tanpa micin / tanpa MSG', detail: 'Балиски: „Sing misi micin“. Многу warung-и без проблем готват без него ако прашаш љубезно.' },
              { label: 'Алергии: Saya alergi [несоодветна храна]', detail: 'Кикирики = kacang (КА-чанг) • Ракчиња/морски плодови = udang / seafood • Млеко = susu • Јајца = telur • Глутен/пченица = terigu.' },
              { label: 'Не јадам свинско / Halal', detail: 'Saya tidak makan babi (Не јадам свинско) или Ada yang halal? (Има ли халал опција?).' },
              { label: 'Не јадам месо (Вегетаријанец)', detail: 'Saya vegetarian — hanya sayur, tahu, tempe ya! (Само зеленчук, тофу и темпе.)' },
            ],
            callout: {
              variant: 'script',
              title: 'Готов шаблон за сигурна нарачка во warung',
              body: '„Permisi, Bu! Saya pesan satu Nasi Campur ayam. Jangan pedas ya, sambalnya dipisah. Sama satu es teh tawar tanpa es. Terima kasih!“ — Со оваа една реченица добиваш точно што сакаш без ниту една грешка!',
            },
          },
        ],
      },
      {
        id: 'm6-l3',
        title: '6.3 Кафе, Arak, Tuak & наздравување со друштво',
        duration: '20 мин',
        summary: 'Како се пие вистинско Kopi Bali, што се Arak и Tuak, правилата на кружното наздравување со другари и важното безбедносно предупредување.',
        keyTakeaways: [
          'Kopi Bali (kopi tubruk) има талог на дното — исто како македонско/турско кафе, не го пиј последниот гол!',
          'Arak Bali е традиционална палмова/оризова ракија — јако пиење, многу слично по дух на нашата ракија!',
          'Tuak е свежо ферментирано палмово вино (слаткасто или киселкасто) — се пие разладено со другари.',
          'БЕЗБЕДНОСТ: Пиј Arak само од доверливо семејство, лиценциран производител или официјално шише — никогаш сумњив домашен микс во бар!',
        ],
        sections: [
          {
            heading: 'Кафе и безалкохолни пијалаци (ID + Bali)',
            paragraphs: [
              'Ако сакаш македонско кафе, веднаш ќе се чувствуваш дома на Бали: традиционалното Kopi Bali (се вика и kopi tubruk) е ситно мелено кафе прелиено со врела вода — талогот паѓа на дно, па само оставаш последните 2 см во шолјата! Разликата е што често ти го служат со планина од шеќер, освен ако не кажеш „tanpa gula“ или „pahit“ (горко).',
            ],
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar (Југ)', 'Buleleng (Север)'],
              rows: [
                ['Обична вода (флаширана)', 'Air putih / air mineral', 'Yeh putih', 'Yeh putih'],
                ['Балиско кафе (без шеќер)', 'Kopi Bali tanpa gula / pahit', 'Kopi Bali sing misi gula', 'Kopi Bali pait'],
                ['Ладен чај (без шеќер)', 'Es teh tawar', 'Es teh sing manis', 'Es teh tawar'],
                ['Млад кокос (директно од плод)', 'Kelapa muda (es kelapa)', 'Kuud (КУ-уд)', 'Kuud (КУ-уд)'],
                ['Пиво (најчесто Bintang)', 'Bir Bintang (dingin)', 'Bir Bintang dingin', 'Bir Bintang dingin'],
                ['Жеден сум', 'Saya haus', 'Tiang bedak', 'Cang bedak (чанг БЕ-дак)'],
                ['На здравје! / Ајде да пиеме!', 'Bersulang! / Cheers! / Ayo minum!', 'Rahayu! / Mai nginem!', 'Mai nginem arak! / Suksma!'],
              ],
            },
          },
          {
            heading: 'Arak Bali & Tuak — балиската „ракија“ култура',
            paragraphs: [
              'Во Булеленг и Источен Бали (Karangasem), Arak е повеќе од пијалак — тоа е традиција за дружење после работа, слави и вечери под тремот (bale). Понекогаш локалците го викаат „arak api“ (огнен арак) затоа што чистиот има 35–45% алкохол. Често се пие на интересна традиција со една чашка што кружи во круг: еден сипува, пие, па ја предава на следниот!',
              'Tuak е поблаг, бел/заматен пијалак од сок од палма — кога е свеж е благ (tuak manis), а кога ќе постои малку станува газиран и благо киселкаст (tuak wayah). Совршено оди со печена риба или Sate Babi!',
            ],
            callout: {
              variant: 'safety',
              title: 'КРИТИЧНО БЕЗБЕДНОСНО ПРАВИЛО ЗА ARAK',
              body: 'Секогаш знај од каде доаѓа Arak-от! Неисправно дестилирани или евтини коктели во сомнителни улични барови може да содржат метанол (тоа е многу опасно). Пиј само:',
              bullets: [
                'Официјално запечатени, регистрирани брендови (пр. Arak Bali со акцизна/легално етикета).',
                'Домашен Arak директно од семејството на девојката или доверлив роднина што самите го пијат.',
                'Никогаш не нарачувај сомнителни преевтини „jungle juice / free shot“ коктели од непознати клубови.',
              ],
            },
          },
          {
            heading: 'Дијалог: Вечерен муабет и Arak со друштво во Булеленг',
            dialogue: [
              {
                speaker: 'Другар од Булеленг (Wayan)',
                mk: 'Еј, брат! Имам добар домашен арак од вујко ми. Сакаш една чашка?',
                idText: 'Eh, Bro! Aku punya arak rumahan bagus dari paman. Mau satu sloki?',
                baliDenpasar: 'Eh, Bli! Cang ngelah arak asli uli paman. Nyak aseloki?',
                baliBuleleng: 'Beh, Bli! Wake ngelah arak asli sajan. Nyak nyicipin ci?',
                register: 'slang',
                noteMk: 'Во Булеленг меѓу другари ќе слушнеш „wake“ (јас) и „ci“ (ти) — звучи директно, но со насмевка значи блиско другарство!',
              },
              {
                speaker: 'Ти',
                mk: 'Охо! Фала многу, ама само една мала, утре рано возам скутер!',
                idText: 'Wah, mantap! Terima kasih, tapi sedikit saja ya, besok pagi naik motor!',
                baliDenpasar: 'Beh, jaen pesan! Suksma, kewala bedik dogen, mani semeng nyetir motor!',
                baliBuleleng: 'Beh, mantap sajan! Suksma, bedik gen nah, mani semeng cang ngaba motor!',
                register: 'kepara',
              },
              {
                speaker: 'Другар од Булеленг',
                mk: 'Без гајле! Еве и малку ладен туак и печени кикирики. На здравје!',
                idText: 'Santai aja! Ini ada tuak dingin sama kacang goreng. Bersulang!',
                baliDenpasar: 'Sing kenken! Ne ada tuak dingin jak kacang goreng. Cheers!',
                baliBuleleng: 'Sing kenken! Ne ada tuak dingin jak kacang. Mai nginem!',
                register: 'kepara',
              },
              {
                speaker: 'Ти',
                mk: 'Ух, силен е, исто како македонска ракија! Ама одличен е!',
                idText: 'Wah, kuat banget, kayak rakija Makedonia! Tapi enak banget!',
                baliDenpasar: 'Mih, keras pesan, patuh rakija Makedonia! Kewala jaen!',
                baliBuleleng: 'Mih, keras sajan, patuh rakija Makedonia! Jaen sajan!',
                register: 'kepara',
                noteMk: '„Mih!“ е уште еден супер-природен балиски извик на воодушевување или шок!',
              },
            ],
          },
          {
            heading: 'Интерактивна вежба: Warung Order Builder',
            paragraphs: [
              'Состави ја својата совршена нарачка во балиски warung — од главно јадење и ниво на лутина до шеќер, мраз и пијалак — на Bahasa Indonesia и Basa Bali!',
            ],
            labId: 'warung-order-builder',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm6-q1',
        moduleId: 'm6',
        question: 'Сакаш ладен чај БЕЗ шеќер. Што точно треба да нарачаш?',
        scenario: 'Седнуваш во warung на 32 степени и не сакаш шеќерна бомба.',
        options: [
          'Es teh manis',
          'Es teh tawar',
          'Es kopi susu',
          'Air panas',
        ],
        correctIndex: 1,
        explanation: '„Tawar“ значи незаблажен / без шеќер. Ако кажеш само „es teh“, речиси секаде ќе добиеш многу благ чај!',
      },
      {
        id: 'm6-q2',
        moduleId: 'm6',
        question: 'Што е најпаметно да додадеш на нарачката ако не си сигурен колку луто ќе биде јадењето?',
        options: [
          'Sambalnya dipisah ya (лутото од страна)',
          'Pedas banget ya (многу луто)',
          'Tanpa nasi (без ориз)',
          'Makan di sini (јадам тука)',
        ],
        correctIndex: 0,
        explanation: '„Sambalnya dipisah“ значи да ти го стават чили сосот од страна за сам да си дозираш по вкус.',
      },
      {
        id: 'm6-q3',
        moduleId: 'm6',
        question: 'Кое јадење е познато како гордоста на Сингараџа (Булеленг)?',
        options: [
          'Siobak Singaraja',
          'Es teh tawar',
          'Kopi tubruk',
          'Tipat Bakso Jakarta',
        ],
        correctIndex: 0,
        explanation: 'Siobak Singaraja (и Blayag) се легендарни локални специјалитети на Булеленг/Сингараџа — спомни ги и веднаш ќе добиеш аплауз од локалците!',
      },
      {
        id: 'm6-q4',
        moduleId: 'm6',
        question: 'Што значи балискиот израз „Jaen sajan!“ (во Булеленг)?',
        options: [
          'Многу е луто!',
          'Многу е скапо!',
          'Многу сум жеден!',
          'Многу е вкусно!',
        ],
        correctIndex: 3,
        explanation: '„Jaen“ = вкусно (ID: enak), „sajan“ = многу (во Булеленг; во Денпасар би било „Jaen pesan!“).',
      },
      {
        id: 'm6-q5',
        moduleId: 'm6',
        question: 'Сакаш да го земеш јадењето за дома (не да јадеш во warung-от). Кој збор се користи?',
        options: [
          'Makan di sini',
          'Bungkus / bawa pulang',
          'Kenyang',
          'Bersulang',
        ],
        correctIndex: 1,
        explanation: '„Bungkus“ (буквален превод: замотај/спакувај) или „bawa pulang“ (донеси дома) значи take-away.',
      },
      {
        id: 'm6-q6',
        moduleId: 'm6',
        question: 'Како се вели „Јас сум алергичен на кикирики“ на Bahasa Indonesia?',
        options: [
          'Saya suka kacang',
          'Saya alergi kacang',
          'Saya tidak makan nasi',
          'Saya minta kacang',
        ],
        correctIndex: 1,
        explanation: '„Alergi“ + име на намирница (kacang = кикирики, udang = ракчиња, susu = млеко). Кратко, јасно и животоспасувачко.',
      },
      {
        id: 'm6-q7',
        moduleId: 'm6',
        question: 'Кое е најважното безбедносно правило кога пиеш Arak Bali?',
        options: [
          'Секогаш мешај го со многу мраз од улица',
          'Пиј само од официјално запечатено шише или доверливо семејство, никогаш сомнителни евтини миксови',
          'Секогаш пиј на празен стомак',
          'По мешање со Tuak нема никаква опасност',
        ],
        correctIndex: 1,
        explanation: 'Поради ризикот од метанол кај нелегално мешани евтини алкохоли, секогаш пиј само проверен/официјален или домашен семеен Arak.',
      },
      {
        id: 'm6-q8',
        moduleId: 'm6',
        question: 'Како се пие традиционалното Kopi Bali (kopi tubruk)?',
        options: [
          'Обавезно се пие со сламка од дното',
          'Секогаш е без кофеин',
          'Се служи секогаш со газирана вода и сол',
          'Талогот останува на дното, па не го пиеш последниот гол — исто како македонско кафе',
        ],
        correctIndex: 3,
        explanation: 'Kopi Bali се подготвува без филтер: ситното кафе паѓа на дно, па уживаш во кафето и го оставаш талогот, точно како кај нас дома.',
      },
    ],
  },

  // =========================================================================
  // MODULE 7 — Лесна Граматика (ID + Bali)
  // =========================================================================
  {
    id: 'm7',
    number: 7,
    shortTitle: 'Лесна Граматика',
    title: 'Лесна Граматика (ID + Bali)',
    subtitle: 'Зошто индонезискиот и балискиот се многу полесни од македонскиот: без род, падежи и конјугации, заменки, негации и прашања.',
    estimatedTime: '60 мин',
    heroImage: './images/m7-grammar.jpg',
    heroCaption: 'Мост меѓу јазиците: научи една структура и истовремено зборувај Bahasa Indonesia и Basa Bali!',
    theme: MODULE_THEMES[7],
    skillsGained: [
      'Слободно градење реченици без промена на глаголите по лица и времиња',
      'Точен избор на заменки (saya/aku vs. tiang/cang/wake/ci) според соговорникот',
      'Правилна употреба на негациите tidak/belum/bukan/jangan (sing/konden/boya/de)',
      'Поставување прашања со apa/kenken, di mana/dija, ke mana/kija и топ-10 глаголи',
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: '7.1 Зошто ID & Bali се полесни од македонскиот!',
        duration: '15 мин',
        summary: 'Одличен поттик за самодоверба: нема граматички род, нема падежи, нема конјугации по лице, а времето се кажува со само еден мал збор!',
        keyTakeaways: [
          'Еден глагол = сите лица: saya makan, kamu makan, dia makan, mereka makan (јадам, јадеш, јаде, јадат).',
          'Нема род: „dia“ (ID) и „ia“ (Bali) значат и ТОЈ и ТАА.',
          'Нема промена за време — само додади зборче пред глаголот: sudah/suba (веќе), sedang/sedek (сега), akan/lakar (ќе).',
          'Придавката стои ПОСЛЕ именката: „kopi panas“ (кафе топло), „rumah besar“ (куќа голема).',
        ],
        sections: [
          {
            heading: 'Големото олеснување за Македонец',
            paragraphs: [
              'Ако си научил македонски со сите глаголски завршетоци (-ам, -аш, -а, -аме, -ате, -аат), минато определено/неопределено, членови (-от, -та, -то, -те) и родови — Bahasa Indonesia и Basa Bali ќе ти изгледаат како лесен Lego комплет!',
              'Сè се состои од едноставни блокови што не се менуваат. Наместо да меморираш табели, само редиш зборче до зборче.',
            ],
            cards: [
              {
                title: '1. Нема конјугација',
                badge: 'Огромна победа',
                points: [
                  'MK: јас јадам, ти јадеш, тој јаде, ние јадеме.',
                  'ID: saya makan, kamu makan, dia makan, kita makan.',
                  'Bali: tiang makan, cai makan, ia makan, iraga makan.',
                  'Истиот глагол секогаш!',
                ],
              },
              {
                title: '2. Нема род',
                badge: '0% главоболки',
                points: [
                  'MK: тој / таа / тоа; убав / убава / убаво.',
                  'ID: dia (и тој и таа!); bagus (за сè!).',
                  'Bali: ia (и тој и таа!); luung / jegeg (само за жена/убаво) vs. bagus (маж/убаво).',
                  'Никогаш нема да згрешиш род на предмет!',
                ],
              },
              {
                title: '3. Нема множина со наставски',
                badge: 'Супер просто',
                points: [
                  'Стави број пред именката: dua kopi (две кафиња), tiga orang (тројца луѓе).',
                  'Или повтори го зборот за „многу/разни“: anak-anak (деца), buku-buku (книги).',
                ],
              },
              {
                title: '4. Време со 1 мал збор',
                badge: 'Како прекинувач',
                points: [
                  'Веќе/минато: sudah (ID) / suba (BL) / sampun (Alus).',
                  'Во моментов: sedang / lagi (ID) / sedek (Bali).',
                  'Иднина („ќе“): akan / mau (ID) / lakar (Bali).',
                  'Пр. „Saya sudah makan“ = Веќе јадев.',
                ],
              },
            ],
          },
          {
            heading: 'Единствениот трик со редоследот: Придавка ПОСЛЕ именка',
            paragraphs: [
              'На македонски велиме „ладно пиво“ и „голема куќа“. На индонезиски и балиски буквално се вели „пиво ладно“ и „куќа голема“! Запамти го правилото: ГЛАВНАТА РАБОТА СЕКОГАШ ПРВА, ОПИСОТ ВТОР.',
            ],
            table: {
              headers: ['Македонски (Опис → Предмет)', 'Bahasa Indonesia (Предмет → Опис)', 'Denpasar / Buleleng Bali'],
              rows: [
                ['Ладно пиво', 'Bir dingin (пиво ладно)', 'Bir dingin'],
                ['Топло кафе', 'Kopi panas (кафе топло)', 'Kopi kebus / panas'],
                ['Голема куќа', 'Rumah besar (куќа голема)', 'Umah gede'],
                ['Убава девојка', 'Cewek cantik (девојка убава)', 'Anak luh jegeg'],
                ['Нов скутер', 'Motor baru (скутер нов)', 'Motor baru'],
                ['Црна маица', 'Kaos hitam (маица црна)', 'Kaos selem'],
              ],
            },
            callout: {
              variant: 'example',
              title: 'Зошто „saya pergi besok“ е 100% точна реченица',
              body: 'Во ID и Bali нема ни „akan“ ако веќе имаш „besok“ (утре) или „kemarin“ (вчера): „Besok saya pergi ke Ubud“ = Утре одам во Убуд. „Kemarin saya ke Singaraja“ = Вчера бев во Сингараџа. Само стави го временскиот збор!',
            },
          },
        ],
      },
      {
        id: 'm7-l2',
        title: '7.2 Заменки (saya/tiang/wake/ci) & негации (tidak/belum vs. sing/konden)',
        duration: '25 мин',
        summary: 'Како да зборуваш со родители, со девојката и со другари во Булеленг без гафови — плус четирите најважни негации.',
        keyTakeaways: [
          'Во ID: „saya“ е учтиво, „aku“ е блиско (со девојка/другари).',
          'Во Bali: „tiang“ е секогаш сигурно/учтиво; „cang/icang“ е секојдневно; „wake/ci“ се само за блиски другари (посебно во Булеленг)!',
          '„tidak/sing“ = НЕ (за глаголи/придавки); „bukan/boya“ = НЕ Е (за именки).',
          '„belum/konden“ = СÈ УШТЕ НЕ. Ако те прашаат „Sudah makan?“, одговори „belum“, НЕ „tidak“!',
        ],
        sections: [
          {
            heading: 'Заменки: Кој збор пред кого?',
            paragraphs: [
              'Ако има една табела што вреди злато на Бали, тоа е оваа. Грешка кај заменките е единственото нешто што може да звучи дрско — на пример, НИКОГАШ не му кажувај „ci“ на татко ѝ на девојката! Затоа секогаш почнувај со saya (ID) или tiang (Bali).',
            ],
            table: {
              headers: ['Македонски', 'Bahasa Indonesia', 'Denpasar (Kepara / Alus)', 'Buleleng (Другарски / Популарно)'],
              rows: [
                ['Јас (учтиво)', 'Saya (СА-ја)', 'Tiang (ТИ-јанг — секогаш безбедно!)', 'Tiang (ТИ-јанг — со постари)'],
                ['Јас (опуштено)', 'Aku (А-ку)', 'Cang / Icang (чанг / И-чанг)', 'Cang / Wake (ва-КЕ — со другари!)'],
                ['Ти (учтиво / име)', 'Anda / Bapak / Ibu / Kak', 'Ragane / Bli / Mbok / Pak / Bu', 'Ragane / Bli / Mbok / Pak / Bu'],
                ['Ти (девојка / врсник)', 'Kamu (КА-му)', 'Ci (м/другар) / Nyai (ж — внимавај)', 'Ci / Cai (м) / Nyai (ж — почесто!)'],
                ['Ние (заедно со тебе)', 'Kita (КИ-та)', 'Iraga (и-РА-га)', 'Iraga / Raga (и-РА-га)'],
                ['Ние (без тебе)', 'Kami (КА-ми)', 'Tiang ajak makejang', 'Tiang ajak makejang'],
                ['Тој / Таа', 'Dia (ДИ-ја)', 'Ia / Dane (Alus)', 'Ia (И-ја)'],
                ['Тие', 'Mereka (ме-РЕ-ка)', 'Ia ajak makejang / Dane', 'Ia ajak makejang'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Правило број 1 за „Wake“ и „Ci“',
              body: 'Во Булеленг ќе ги слушнеш „wake“ и „ci“ во секоја втора реченица меѓу пријатели, браќа или момче-девојка (посебно ако се израснати заедно). Тоа е супер забавно и блиско со другари на пиво/арак — НО пред родители, постари и непознати секогаш користи tiang и Pak/Bu/Bli/Mbok!',
            },
          },
          {
            heading: 'Четирите златни негации (немој да ги мешаш!)',
            table: {
              headers: ['Значење (МК)', 'Bahasa Indonesia', 'Denpasar Bali', 'Buleleng Bali', 'Пример / Употреба'],
              rows: [
                ['НЕ (глагол / придавка)', 'Tidak / nggak / ga', 'Sing / tusing (Alus: tan)', 'Sing / tusing', 'Tidak pedas / Sing lalah (не е луто)'],
                ['НЕ Е (именка / идентитет)', 'Bukan (БУ-кан)', 'Boya / tusing (Alus: boya)', 'Sing / boya', 'Bukan saya! (Не сум јас!)'],
                ['СÈ УШТЕ НЕ', 'Belum (бе-ЛУМ)', 'Konden (Alus: dereng)', 'Konden (КОН-ден)', 'Belum makan / Konden makan'],
                ['НЕМОЈ! (забрана)', 'Jangan (ЏА-нган)', 'Eda / da (е-ДА / да)', 'De! (де — кратко!)', 'Jangan marah / De gedeg!'],
              ],
            },
            callout: {
              variant: 'bali',
              title: 'Културен трик: „Sudah“ & „Belum“',
              body: 'Наместо „Како си?“, на Бали често ќе те прашаат „Sudah makan?“ (Веќе јаде?) или „Sudah mandi?“ (Се истушира?). Одговорот е:\n• „Sudah!“ / „Suba!“ (Веќе, да!)\n• „Belum!“ / „Konden!“ (Сè уште не — ама можеби подоцна!)\nАко кажеш „Tidak“, звучи како „Не, и никогаш нема!“.',
            },
          },
        ],
      },
      {
        id: 'm7-l3',
        title: '7.3 Прашања (apa/kenken, di mana/dija, ke mana/kija) & глаголи',
        duration: '20 мин',
        summary: 'Сите прашални зборови, топ-10 глаголи што ги покриваат 80% од секојдневните муабети, реален мини-дијалог и Sentence Bridge Lab!',
        keyTakeaways: [
          'Најчестите прашања на улица: „Mau ke mana?“ (ID) / „Lakar kija?“ (Bali) — не е шпиунирање, туку „Здраво!“.',
          'Балиското „dija“ (каде) и „kija“ (накаде) се кратки и лесни — запомни ги заедно со „uli dija“ (од каде).',
          'Топ-10 глаголи (оди, дојди, јади, пиј, спиј, купи, знај, сака, може, дај) работат без никаква промена!',
        ],
        sections: [
          {
            heading: 'Прашални зборови (ID + Denpasar + Buleleng)',
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar (Југ)', 'Buleleng (Север)'],
              rows: [
                ['Што?', 'Apa? (А-па)', 'Apa? (А-пə) / Alus: Napi?', 'Apa? (А-па — чисто „а“!)'],
                ['Кој?', 'Siapa? (си-А-па)', 'Nyen? / Alus: Sira?', 'Nyen? (њен)'],
                ['Каде? (место)', 'Di mana? (ди МА-на)', 'Dija? (ДИ-џə) / Alus: Ring dija?', 'Dija? (ДИ-џа)'],
                ['Накаде? (правец)', 'Ke mana? (ке МА-на)', 'Kija? (КИ-џə)', 'Kija? (КИ-џа)'],
                ['Од каде?', 'Dari mana? (ДА-ри МА-на)', 'Uli dija? (у-ли ДИ-џə)', 'Uli dija? (у-ли ДИ-џа)'],
                ['Кога?', 'Kapan? (КА-пан)', 'Pidan? (ПИ-дан)', 'Pidan? (ПИ-дан)'],
                ['Колку?', 'Berapa? (бе-РА-па)', 'Kuda? (КУ-дə)', 'Kuda? (КУ-да)'],
                ['Зошто?', 'Kenapa? (ке-НА-па)', 'Ngudiang? (нгу-ДИ-јанг)', 'Ngudiang? (нгу-ДИ-јанг)'],
                ['Како?', 'Bagaimana? / Gimana?', 'Kenken? (КЕН-кен) / Alus: Punapi?', 'Kenken? (КЕН-кен)'],
              ],
            },
          },
          {
            heading: 'Топ-10 секојдневни глаголи (без конјугација!)',
            table: {
              headers: ['Македонски', 'Bahasa Indonesia', 'Bali (Kepara)', 'Bali (Alus — за родители)'],
              rows: [
                ['Оди', 'Pergi', 'Luas (лу-АС)', 'Lunga (ЛУ-нга)'],
                ['Дојди', 'Datang', 'Teka (ТЕ-ка)', 'Rawuh (РА-вух)'],
                ['Јади', 'Makan', 'Makan / naar', 'Ngajeng (НГА-џенг)'],
                ['Пиј', 'Minum', 'Nginem (НГИ-нем)', 'Nginum / nunas'],
                ['Спиј', 'Tidur', 'Pules (ПУ-лес)', 'Sirep (СИ-реп)'],
                ['Купи', 'Beli', 'Meli (МЕ-ли)', 'Numbas / tumbas'],
                ['Знае', 'Tahu', 'Tawang (ТА-ванг)', 'Uning (У-нинг)'],
                ['Сака / има желба', 'Mau / ingin', 'Dot / nyak', 'Kayun (КА-јун)'],
                ['Може', 'Bisa', 'Nyidang / dadi', 'Mrasidayang / dados'],
                ['Зборува', 'Bicara / ngomong', 'Ngomong (НГО-монг)', 'Ngraos (НГРА-ос)'],
              ],
            },
          },
          {
            heading: 'Дијалог: Наједноставното утринско прашање на Бали',
            dialogue: [
              {
                speaker: 'Сосед (Денпасар / Булеленг)',
                mk: 'Еј, каде одиш? Веќе јадеше?',
                idText: 'Eh, mau ke mana? Sudah makan?',
                baliDenpasar: 'Eh, lakar kija? Suba makan?',
                baliBuleleng: 'Beh, lakar kija? Suba makan ci?',
                register: 'kepara',
                noteMk: 'Соседите прашуваат „каде одиш?“ наместо „како си?“ — не очекуваат детален извештај!',
              },
              {
                speaker: 'Ти',
                mk: 'Одам на пазар да купам кафе. Сè уште не сум јадел!',
                idText: 'Mau ke pasar beli kopi. Belum makan!',
                baliDenpasar: 'Lakar ke peken meli kopi. Konden makan!',
                baliBuleleng: 'Lakar ke peken meli kopi. Konden makan!',
                register: 'kepara',
              },
              {
                speaker: 'Сосед',
                mk: 'Немој да брзаш, внимавај на патот!',
                idText: 'Jangan buru-buru, hati-hati di jalan!',
                baliDenpasar: 'Eda ngebut, alon-alon di jalan!',
                baliBuleleng: 'De ngebut, alon-alon di jalan!',
                register: 'kepara',
                noteMk: 'Забележи: Денпасар „eda“, Булеленг кратко и енергично „de“!',
              },
            ],
          },
          {
            heading: 'Интерактивна вежба: Sentence Bridge Lab',
            paragraphs: [
              'Претворај македонски мисли директно во чисти реченици на Bahasa Indonesia и Basa Bali — бирај заменка, време, негација и прашален збор!',
            ],
            labId: 'sentence-bridge-lab',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm7-q1',
        moduleId: 'm7',
        question: 'Како правилно се вели „ладно кафе“ на Bahasa Indonesia?',
        options: [
          'Dingin kopi',
          'Kopi dingin',
          'Dinginnya kopi satu',
          'Kopi yang tidak panas banget sekali',
        ],
        correctIndex: 1,
        explanation: 'Во ID и Bali придавката секогаш доаѓа ПОСЛЕ именката: предмет + опис = „kopi dingin“.',
      },
      {
        id: 'm7-q2',
        moduleId: 'm7',
        question: 'Соседот те прашува „Sudah makan?“ (Веќе јаде?), а ти уште не си јадел но планираш за 10 минути. Што е НАЈТОЧЕН одговор?',
        options: [
          'Tidak! / Sing!',
          'Bukan! / Boya!',
          'Belum! / Konden!',
          'Jangan! / De!',
        ],
        correctIndex: 2,
        explanation: '„Belum“ (ID) / „Konden“ (Bali) значи „Сè уште не“. „Tidak“ би звучело премногу строго/финално.',
      },
      {
        id: 'm7-q3',
        moduleId: 'm7',
        question: 'Зошто НЕ смееш да му кажеш „ci“ или „wake“ на татко ѝ на девојката?',
        options: [
          'Бидејќи тие зборови значат „храна“',
          'Бидејќи се зборови за броеви',
          'Бидејќи постојат само во Џакарта',
          'Бидејќи се премногу неформални/другарски — пред родители се користи „tiang“ и „Pak/Bapak“',
        ],
        correctIndex: 3,
        explanation: '„Wake/ci“ се забавни меѓу врсници и другари во Булеленг, но со постари и родители секогаш користи Alus/учтиво: „tiang“ и „Pak/Bu“.',
      },
      {
        id: 'm7-q4',
        moduleId: 'm7',
        question: 'Која е точната двојка за „НЕ Е“ (пред именка, пр. „Тоа не е кафе“)?',
        options: [
          'Belum / konden',
          'Jangan / eda',
          'Bukan / boya',
          'Sudah / suba',
        ],
        correctIndex: 2,
        explanation: '„Bukan“ (ID) и „boya“ (Bali) се користат за негација на именки/идентитет (Bukan kopi = Не е кафе). „Tidak/sing“ е за глаголи и придавки.',
      },
      {
        id: 'm7-q5',
        moduleId: 'm7',
        question: 'Што значи вообичаеното прашање „Lakar kija?“ на Basa Bali?',
        options: [
          'Како си денес?',
          'Од каде си?',
          'Колку чини ова?',
          'Накаде одиш?',
        ],
        correctIndex: 3,
        explanation: '„Lakar“ (ќе) + „kija“ (накаде) = „Mau ke mana?“ (ID). Се користи како пријателски поздрав на улица.',
      },
      {
        id: 'm7-q6',
        moduleId: 'm7',
        question: 'Како се менува глаголот „makan“ (јади) кога преминуваш од „јас“ (saya) на „ние“ (kita) и „тие“ (mereka)?',
        options: [
          'Се додава -ing на крај',
          'Се менува самогласката во „o“',
          'Воопшто не се менува — секогаш е „makan“!',
          'Се повторува три пати',
        ],
        correctIndex: 2,
        explanation: 'Во Bahasa Indonesia и Basa Bali нема глаголски конјугации по лице — еден глагол важи за сите!',
      },
      {
        id: 'm7-q7',
        moduleId: 'm7',
        question: 'Како на Булеленг дијалект се вели „Немој да се лутиш!“?',
        options: [
          'De gedeg!',
          'Suba gedeg!',
          'Konden gedeg!',
          'Kuda gedeg!',
        ],
        correctIndex: 0,
        explanation: 'Во Булеленг „de“ е скратена форма од „eda“ (= jangan, немој!). Во Денпасар почесто е „Eda gedeg!“.',
      },
      {
        id: 'm7-q8',
        moduleId: 'm7',
        question: 'Која е разликата меѓу „dia“ (ID) и македонските „тој / таа“?',
        options: [
          '„Dia“ се користи само за мажи',
          '„Dia“ се користи само за жени',
          '„Dia“ значи и ТОЈ и ТАА — нема граматички род',
          '„Dia“ значи само „ние“',
        ],
        correctIndex: 2,
        explanation: 'И во Bahasa Indonesia (dia) и во Basa Bali (ia) третото лице еднина нема род — важи и за маж и за жена.',
      },
    ],
  },

  // =========================================================================
  // MODULE 8 — Скутер, Патишта & Kaja–Kelod Насоки
  // =========================================================================
  {
    id: 'm8',
    number: 8,
    shortTitle: 'Скутер & Насоки',
    title: 'Скутер, Патишта & Kaja–Kelod Насоки',
    subtitle: 'Балискиот компас (зошто kaja е југ во Булеленг, а север во Денпасар!), скутер, бензин, дупната гума, Grab/Gojek, полиција и пат Денпасар ↔ Булеленг.',
    estimatedTime: '60 мин',
    heroImage: './images/m8-scooter.jpg',
    heroCaption: 'Скутер низ планинскиот пат меѓу Бедугул, Денпасар и Булеленг — со јасен компас и мирна глава.',
    theme: MODULE_THEMES[8],
    skillsGained: [
      'Сфаќање на балискиот компас kaja–kelod–kangin–kauh и разликата меѓу Северен и Јужен Бали',
      'Комуникација на бензинска, вулканизер (tambal ban) и со чувари на паркинг',
      'Водење Grab/Gojek возач до точна локација без стрес',
      'Безбедно возење преку Бедугул и смирен разговор на полициска контрола (tilang)',
    ],
    lessons: [
      {
        id: 'm8-l1',
        title: '8.1 Балиски компас: Kaja / Kelod (внимавај на Булеленг!)',
        duration: '20 мин',
        summary: 'Зошто Балијците ретко велат „север/југ“, туку „кон планината“ (kaja) и „кон морето“ (kelod) — и како тоа буквално се ПРЕВРТУВА меѓу Денпасар и Булеленг!',
        keyTakeaways: [
          'Kaja = кон светите планини • Kelod = кон морето (pasih).',
          'ВО ДЕНПАСАР / КУТА / УБУД (Јужен Бали): kaja = СЕВЕР, kelod = ЈУГ!',
          'ВО БУЛЕЛЕНГ / СИНГАРАЏА / ЛОВИНА (Северен Бали): kaja = ЈУГ, kelod = СЕВЕР!',
          'Kangin (исток — изгрејсонце) и Kauh (запад — зајдисонце) се исти секаде на островот.',
        ],
        sections: [
          {
            heading: 'Една од најфасцинантните работи на светот: Kaja–Kelod превртот!',
            paragraphs: [
              'Ако на Бали некој ти каже „куќата е малку kaja“ или „сврти накај kelod“, Google Maps нема да ти помогне додека не ја разбереш тајната: балиската ориентација се темели на планината наспроти морето, а не на магнетен север!',
              'Бидејќи планините се наоѓаат во средината на островот, кога ќе го преминеш Бедугул од Денпасар кон Булеленг (Сингараџа), kaja и kelod се превртуваат за 180 степени!',
            ],
            table: {
              headers: ['Балиски правец', 'Свето значење', 'Во Денпасар / Кута / Убуд (Југ)', 'Во Булеленг / Сингараџа / Ловина (Север)'],
              rows: [
                ['Kaja (КА-џа)', 'Кон планината (Gunung)', 'СЕВЕР (Utara)', 'ЈУГ (Selatan) — СПРОТИВНО!'],
                ['Kelod (КЕ-лод)', 'Кон морето (Pasih)', 'ЈУГ (Selatan)', 'СЕВЕР (Utara) — СПРОТИВНО!'],
                ['Kangin (КА-нгин)', 'Изгрејсонце (исток)', 'ИСТОК (Timur)', 'ИСТОК (Timur)'],
                ['Kauh (КА-ух)', 'Зајдисонце (запад)', 'ЗАПАД (Barat)', 'ЗАПАД (Barat)'],
              ],
            },
            callout: {
              variant: 'buleleng',
              title: 'Вистински момент во Сингараџа!',
              body: 'Ако девојка ти од Булеленг ти каже „Pantai Lovina ada di kelod“ (Плажата Ловина е на kelod), а ти мислиш дека kelod е југ, ќе тргнеш право нагоре кон планините наместо кон морето! Едноставен трик за паметење: секогаш погледни каде е морето = таму е kelod; погледни каде е планината = таму е kaja!',
            },
          },
          {
            heading: 'Секојдневни насоки за возење (ID + Bali)',
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar Bali', 'Buleleng Bali'],
              rows: [
                ['Лево / Десно', 'Kiri / kanan', 'Kebot / tengawan', 'Kebot / tengawan'],
                ['Право напред', 'Lurus terus', 'Lurus dogen', 'Lurus gen'],
                ['Сврти лево / десно', 'Belok kiri / kanan', 'Belok kebot / tengawan', 'Belok kebot / tengawan'],
                ['Сврти назад (U-turn)', 'Putar balik', 'Malik', 'Malik'],
                ['Застани тука!', 'Berhenti di sini / stop!', 'Reren dini!', 'Reren dini!'],
                ['Блиску / Далеку', 'Dekat / jauh', 'Paek / joh', 'Paek / joh'],
                ['Напред / Позади', 'Di depan / di belakang', 'Di arep / di duri', 'Di arep / di duri'],
                ['Полека! / Внимавај!', 'Pelan-pelan! / Hati-hati!', 'Alon-alon! / Adeng-adeng!', 'Alon-alon! / Adeng-adeng!'],
              ],
            },
          },
        ],
      },
      {
        id: 'm8-l2',
        title: '8.2 Скутер, бензин (Pertamax), дупната гума (tambal ban) & паркинг',
        duration: '20 мин',
        summary: 'Целосниот водич за живот на две тркала: гориво на бензинска, поправка на дупната гума за 15.000 IDR, чувари на паркинг и безбедност.',
        keyTakeaways: [
          'Секогаш проверувај дали под седиштето го имаш документот STNK (сообраќајна).',
          'Pertamax (син/зелен) е почист и подобар за скутер од Pertalite.',
          'Барај знак „Tambal Ban“ за дупната гума — го има на секој километар и е супер евтин!',
          'Држи ситни 2.000 и 5.000 IDR во џеб за tukang parkir (чувар на паркинг).',
        ],
        sections: [
          {
            heading: 'Бензин, гуми и мали поправки',
            paragraphs: [
              'На Бали скутерот е слобода. Не ти требаат комплицирани технички реченици — само 5–6 клучни изрази за бензинска (SPBU / Pertamina), локален механичар (bengkel) и дупната гума (tambal ban).',
            ],
            table: {
              headers: ['Македонски (МК)', 'Bahasa Indonesia', 'Denpasar / Buleleng Bali'],
              rows: [
                ['Бензин / Полн резервоар', 'Bensin / isi penuh (full tank)', 'Bensin / misi penuh'],
                ['Pertamax за 50.000, молам', 'Pertamax lima puluh ribu, Pak', 'Pertamax seket tali, Pak'],
                ['Дупната гума! / Вулканизер', 'Ban bocor! / Tambal ban', 'Ban bocor! / Tambal ban'],
                ['Механичар / Сервис', 'Bengkel motor', 'Bengkel motor'],
                ['Не работат кочниците / светлото', 'Remnya / lampunya rusak', 'Remne / lampune rusak'],
                ['Има место за паркинг?', 'Boleh parkir di sini?', 'Dadi parkir dini?'],
                ['Кацига / Клуч / Документи', 'Helm / kunci / STNK & SIM', 'Helm / kunci / STNK & SIM'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Колку се плаќа на „tukang parkir“?',
              body: 'Кога излегуваш со скутер од Indomaret, плажа или warung, често ќе ти свирне човек со елек (tukang parkir) што ти помага да се извлечеш од сообраќајот. Нормалната цена за скутер е 2.000 IDR (околу 7 денари), а на туристички плажи понекогаш 5.000 IDR. За автомобил обично е 5.000 IDR. Имај секогаш ситни!',
            },
          },
          {
            heading: 'Безбедност на балиските патишта',
            bullets: [
              { label: 'Секогаш носи кацига (helm)!', detail: 'Не само поради полиција и казна — на Бали има ненадеен дожд, песок на асфалтот и тесни кривини.' },
              { label: 'Внимавај на кучиња (anjing) и дупки!', detail: 'Навечер и во помали села кучињата често спијат на сред пат. Намали брзина кога е темно.' },
              { label: 'Македонската возачка НЕ е доволна сама', detail: 'Законски ти треба Меѓународна возачка дозвола (SIM Internasional) за категорија А (мотоцикл) — плус секогаш носи ја STNK (под седиштето).' },
              { label: 'Не вози по пиење Arak или Bintang', detail: 'За малку пари викни Grab/Gojek — и безбеден си ти, и сите околу тебе!' },
            ],
            callout: {
              variant: 'safety',
              title: 'Pertamini vs. официјална Pertamina (SPBU)',
              body: 'Крај патот ќе видиш мали кабини „Pertamini“ или стаклени шишиња со жолт/зелен бензин. Добри се само за итен случај кога ти снемува гориво на планина — за редовно полнење секогаш бирај официјална бензинска станица (SPBU Pertamina) за подобар квалитет и точна мерка.',
            },
          },
        ],
      },
      {
        id: 'm8-l3',
        title: '8.3 Grab/Gojek, полиција & пат Денпасар ↔ Булеленг',
        duration: '20 мин',
        summary: 'Како да комуницираш со Grab/Gojek возач, што да правиш на полициска контрола и како безбедно да го поминеш спектакуларниот пат преку Бедугул.',
        keyTakeaways: [
          'Во апликациите Grab/Gojek користи кратки пораки: „Sesuai titik ya“, „Pakai jaket/helm“, „Saya tunggu di depan“.',
          'На полициска контрола (razia): секогаш учтиво, смирено, без викање — поздрави со „Selamat siang, Pak“.',
          'Патот Денпасар ↔ Сингараџа преку Бедугул е 2–3 часа: земи јакна за дожд/студ и не ги држи кочниците постојано на спуштање!',
        ],
        sections: [
          {
            heading: 'Патот Денпасар ↔ Сингараџа (Булеленг) преку Бедугул',
            paragraphs: [
              'Ако имаш девојка од Булеленг а живееш или слетуваш во Денпасар, оваа рута ќе стане твојот омилен пат на Бали! Поминува покрај езерото Бератан (Ulun Danu), терасите на Wanagiri, водопадот Gitgit и острите серпентини што те спуштаат директно кон Сингараџа и Ловина.',
            ],
            steps: [
              {
                step: 1,
                title: 'Провери време и облечи се слоевито',
                detail: 'Во Денпасар е 31°C, а горе во Бедугул (на 1.200–1.500 m висина) лесно паѓа на 16–18°C со магла и дожд! Секогаш земи тенка јакна и кабаница (jas hujan).',
              },
              {
                step: 2,
                title: 'Забави на долгите удолници (turunan)',
                detail: 'После Бедугул кон Сингараџа има долги стрмни свиоци. Користи пулсно кочење (моторно кочење) — ако постојано ги стискаш кочниците може да се прегреат (rem blong).',
              },
              {
                step: 3,
                title: 'Локална зона со „kaja/kelod“ промена',
                detail: 'Штом го минеш превојот кај Wanagiri и почнеш да се спушташ надолу, морето пред тебе (на север) сега станува kelod, а планината зад тебе (на југ) станува kaja!',
              },
            ],
          },
          {
            heading: 'Дијалог 1: На вулканизер (Tambal Ban) + Полициска контрола',
            dialogue: [
              {
                speaker: 'Ти (кај вулканизер)',
                mk: 'Здраво мајсторе! Ми се дупна задната гума. Може да ја залепиш?',
                idText: 'Halo, Mas! Ban belakang saya bocor. Bisa ditambal?',
                baliDenpasar: 'Om Swastyastu, Bli! Ban duri tiange bocor. Dadi tambal?',
                baliBuleleng: 'Bli! Ban duri tiange bocor. Dadi tambal?',
                register: 'kepara',
              },
              {
                speaker: 'Мајстор',
                mk: 'Може, почекај десет минути. Задна гума — 20.000 рупии.',
                idText: 'Bisa, tunggu sepuluh menit ya. Ban belakang dua puluh ribu.',
                baliDenpasar: 'Dados, antos dasa menit nggih. Ban duri duang dasa tali.',
                baliBuleleng: 'Dadi, antos dasa menit nah. Ban duri duang dasa tali.',
                register: 'kepara',
              },
              {
                speaker: 'Ти (на полициска контрола)',
                mk: 'Добар ден, господине! Повелете документите: STNK и меѓународна дозвола.',
                idText: 'Selamat siang, Pak! Ini surat-surat saya: STNK dan SIM Internasional.',
                baliDenpasar: 'Rahajeng tengai, Pak! Niki STNK lan SIM Internasional tiange.',
                baliBuleleng: 'Selamat siang, Pak! Niki STNK lan SIM Internasional tiange.',
                register: 'alus',
                noteMk: 'Со полицијата секогаш користи учтив Bahasa Indonesia и мирно однесување („Bapak / Pak“).',
              },
              {
                speaker: 'Полицаец',
                mk: 'Одлично, сè е во ред! Само внимавај на патот, има магла накај Бедугул.',
                idText: 'Bagus, lengkap semua! Hati-hati di jalan ya, di Bedugul ada kabut.',
                baliDenpasar: 'Becik, lengkap sami! Alon-alon di jalan nggih, di Bedugul wenten kabut.',
                baliBuleleng: 'Becik, lengkap! Alon-alon di jalan nah, di Bedugul ada kabut.',
                register: 'universal',
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Grab / Gojek брзи пораки (Copy-Paste)',
              body: 'Кога чекаш возач (ojol):',
              bullets: [
                '„Sesuai titik ya, Pak.“ — Според точката на мапата.',
                '„Saya tunggu di depan Indomaret.“ — Чекам пред Indomaret.',
                '„Saya pakai baju hitam.“ — Носам црна маица (за да те види одма!).',
                '„Pelan-pelan ya, Pak.“ — Полека, ве молам (ако вози пребрзо).',
              ],
            },
          },
          {
            heading: 'Интерактивна вежба: Bali Compass & Scooter Lab',
            paragraphs: [
              'Префрлај го компасот меѓу Денпасар (Југ) и Булеленг (Север) за да го совладаш  превртот и реши реални ситуации со скутер, бензин и Grab/Gojek!',
            ],
            labId: 'bali-compass-scooter-lab',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm8-q1',
        moduleId: 'm8',
        question: 'Се наоѓаш во СИНГАРАЏА (Булеленг, Северен Бали) и некој ти вели „Сврти накај kelod“. Кон каде одиш?',
        scenario: 'Планините се зад тебе на југ, а Јаванското Море е пред тебе на север.',
        options: [
          'Кон планините (на југ)',
          'Кон морето (на север)',
          'Кон исток (kangin)',
          'Кон запад (kauh)',
        ],
        correctIndex: 1,
        explanation: 'Kelod секогаш значи „кон морето“. Во Северен Бали (Булеленг/Сингараџа/Ловина), морето е на СЕВЕР, па kelod = север (спротивно од Денпасар)!',
      },
      {
        id: 'm8-q2',
        moduleId: 'm8',
        question: 'Во Денпасар (Јужен Бали), што значи „kaja“?',
        options: [
          'Север (кон планините)',
          'Југ (кон океанот)',
          'Исток',
          'Запад',
        ],
        correctIndex: 0,
        explanation: 'Kaja секогаш значи „кон планините“. Од Денпасар, Кута или Убуд планините се на СЕВЕР.',
      },
      {
        id: 'm8-q3',
        moduleId: 'm8',
        question: 'Ти се дупна гумата на скутерот! Кој натпис го бараш покрај патот?',
        options: [
          'Warung Makan',
          'Apotek',
          'Tambal Ban',
          'Pasar Pagi',
        ],
        correctIndex: 2,
        explanation: '„Tambal ban“ значи „лепење/поправка на гума“ — го има на секој чекор на Бали и кошта околу 15.000–25.000 IDR.',
      },
      {
        id: 'm8-q4',
        moduleId: 'm8',
        question: 'Што значи пораката „Saya tunggu di depan Indomaret“ што му ја праќаш на Grab/Gojek возачот?',
        options: [
          'Не ми треба превоз веќе',
          'Вози побрзо, брзам!',
          'Плаќам само со картичка',
          'Чекам пред Indomaret',
        ],
        correctIndex: 3,
        explanation: '„Tunggu“ = чекам, „di depan“ = пред. Совршена порака за возачот веднаш да те најде.',
      },
      {
        id: 'm8-q5',
        moduleId: 'm8',
        question: 'Колку е нормалната сума што ја плаќаш на „tukang parkir“ за паркиран скутер?',
        options: [
          '2.000 IDR (понекогаш 5.000 IDR на туристичка плажа)',
          '50.000 IDR',
          '100.000 IDR',
          '150.000 IDR',
        ],
        correctIndex: 0,
        explanation: 'За скутер стандардно е 2.000 IDR (околу 7 денари) или до 5.000 IDR на големи туристички паркинзи.',
      },
      {
        id: 'm8-q6',
        moduleId: 'm8',
        question: 'Кој документ за скутерот секогаш треба да се наоѓа под седиштето?',
        options: [
          'Пасошот на сопственикот',
          'STNK (сообраќајната дозвола на скутерот)',
          'Фискалната сметка од бензин',
          'Списокот за пазар',
        ],
        correctIndex: 1,
        explanation: 'STNK е регистрацијата/сообраќајната на скутерот. Заедно со твојата SIM Internasional се задолжителни при полициска контрола.',
      },
      {
        id: 'm8-q7',
        moduleId: 'm8',
        question: 'Зошто е важно да земеш јакна и кабаница кога возиш од Денпасар кон Булеленг преку Бедугул?',
        options: [
          'Затоа што горе на планина е многу поладно (често 16–18°C), има магла и ненадеен дожд',
          'Затоа што е забрането да носиш маица',
          'Затоа што таму има снег цела година',
          'Затоа што е пожешко отколку на плажа',
        ],
        correctIndex: 0,
        explanation: 'Иако на плажа е 31°C, планинскиот превој кај Бедугул е висок и влажен — температурата нагло паѓа и лесно заврнува.',
      },
      {
        id: 'm8-q8',
        moduleId: 'm8',
        question: 'Што значи предупредувањето „Alon-alon di jalan!“ (Bali) / „Hati-hati di jalan!“ (ID)?',
        options: [
          'Оди право преку раскрсницата!',
          'Тргни ја кацигата!',
          'Бензинската е затворена!',
          'Полека и внимавај на патот!',
        ],
        correctIndex: 3,
        explanation: '„Alon-alon“ (Bali) значи „полека/мирно“, а „hati-hati di jalan“ (ID) е најтоплата фраза за „внимавај на патот / среќен пат!“.',
      },
    ],
  },
];
