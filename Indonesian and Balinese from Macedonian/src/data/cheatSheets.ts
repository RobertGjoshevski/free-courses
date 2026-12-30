import { CheatSheet } from '../types/course';

/**
 * 8 printable Macedonian quick-reference cheat sheets.
 * Sheet #8 keeps a clean introduction visible while placing explicit 18+ Kasar
 * vocabulary inside an `adultOnly: true` section so it stays safe when `showAdult` is OFF.
 */
export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'cs-1',
    title: '1. Изговор & Булеленг vs. Денпасар',
    subtitle: 'Брз водич за звуци и разлики меѓу Северно и Јужно Бали.',
    colorHex: '#0EA5E9',
    badge: 'М1 · Звуци',
    sections: [
      {
        heading: 'Клучни букви за Македонци',
        items: [
          'c = ч (cantik → ЧАН-тик, cicing → ЧИ-чинг)',
          'j = џ (jegeg → џе-ГЕГ, jalan → ЏА-лан)',
          'ny = њ (nyaman → ЊА-ман, nyepi → ње-ПИ)',
          'ng = нг (носно „н“, како анг. „sing“)',
          'sy = ш (syukur → ШУ-кур)',
          'e = „е“ (makan, besok) или краток „ə“ пепет (enam, beli)',
        ],
      },
      {
        heading: 'Булеленг (Север) vs. Денпасар (Југ)',
        items: [
          'Крајно -a: Булеленг чисто „те-КА“ | Денпасар меко „те-КƏ“',
          '„многу“: Булеленг „sajan“ | Денпасар „pesan“ | ID „banget“',
          '„јас/ти“ (друштво): Булеленг „wake / ci“ | Денпасар „cang / cai“',
          '„нема гајле“: Булеленг „sing kenken“ | Денпасар „sing kenapi“',
          'Извици: Булеленг „Beh! / Mih! / Uduh!“ | ID „Wah! / Aduh!“',
        ],
      },
    ],
  },
  {
    id: 'cs-2',
    title: '2. Sor Singgih (Учтивост) & Поздрави',
    subtitle: 'Кога да користиш Alus, Kepara, универзален ID — и што НИКОГАШ пред родители.',
    colorHex: '#10B981',
    badge: 'М2 · Регистар',
    sections: [
      {
        heading: 'Секојдневни и учтиви поздрави',
        items: [
          'Општ балиски поздрав: Om Swastyastu (одговор: исто)',
          'Утро / пладне / попладне / ноќ: Rahajeng semeng / tengai / sore / wengi',
          'Како си?: ID „Apa kabar?“ | Bali „Kenken kabare?“ | Alus „Punapi gatra?“',
          'Благодарам: ID „Terima kasih“ | Bali „Suksma (banget)“',
          'Извини / молам: ID „Maaf / Permisi“ | Bali „Ampura / Ngidih pelih“',
          'Учтиво „да / важи“: Nggih (Alus — секогаш спасува!)',
        ],
      },
      {
        heading: '3-ниво правило',
        items: [
          'ALUS (зелен): родители, постари, свештеници, храмови (tiang, ragane, nggih, suksma, ampura).',
          'KEPARA (син): девојката, врсници, пазар (cang, bli/mbok, sing, sajan/pesan).',
          'ID (жолт): секогаш безбеден штит кога не си сигурен!',
          'KASAR (црвен): само со блиски другари — НИКОГАШ пред родители!',
        ],
      },
    ],
  },
  {
    id: 'cs-3',
    title: '3. Семејство, Имиња & Посета кај нејзините',
    subtitle: 'Балиски редослед на раѓање и фрази за да те засакаат од првата вечер.',
    colorHex: '#EC4899',
    badge: 'М3 · Семејство',
    sections: [
      {
        heading: '4-те балиски имиња по ред',
        items: [
          '1-во (и 5-то) дете: Wayan / Putu / Gede',
          '2-ро (и 6-то) дете: Made / Kadek / Nengah',
          '3-то (и 7-мо) дете: Nyoman / Komang',
          '4-то (и 8-мо) дете: Ketut',
        ],
      },
      {
        heading: 'Обраќања & фрази за кај нејзините',
        items: [
          'Татко / мајка: Pak / Bapak (Bapa) · Bu / Ibu (Meme)',
          'Постар брат / сестра: Bli · Mbok | Помлад/а: Adi',
          'Млада девојка / момче: Gek · Gus',
          'Дедо / баба: Pekak · Dadong',
          '„Храната е превкусна, тетка!“ → Masakannya enak banget, Bu! / Jaen sajan, Bu!',
          '„Благодарам за гостопримството.“ → Suksma banget, Pak/Bu.',
        ],
      },
    ],
  },
  {
    id: 'cs-4',
    title: '4. Броеви, Рупии (IDR) & Време',
    subtitle: 'Брзо читање на илјадарки (K) и време со jam karet.',
    colorHex: '#EAB308',
    badge: 'М4 · Броеви',
    sections: [
      {
        heading: '1–10 (ID / Bali)',
        items: [
          '1 satu / besik (siki) · 2 dua / dua (kalih) · 3 tiga / telu',
          '4 empat / papat · 5 lima / lima · 6 enam / nem',
          '7 tujuh / pitu · 8 delapan / kutus · 9 sembilan / sia',
          '10 sepuluh / dasa · 100 seratus / satus · 200 dua ratus / satak',
          '1.000 seribu / siu · 1.000.000 sejuta / ayuta',
        ],
      },
      {
        heading: 'Банкноти и време',
        items: [
          '5K = lima ribu · 10K = sepuluh ribu · 20K = dua puluh ribu',
          '50K = lima puluh ribu · 100K = seratus ribu',
          'Денес / утре / вчера: hari ini (jani) · besok (mani) · kemarin (ibi)',
          'Утро / пладне / вечер / ноќ: pagi (semeng) · siang (tengai) · sore (sanja) · malam (peteng)',
          '„jam karet“ = гумен час (15–45 мин доцнење е нормално).',
        ],
      },
    ],
  },
  {
    id: 'cs-5',
    title: '5. Пазар, Warung, Храна & Лутина',
    subtitle: 'Сè за успешно пазарење и вкусна нарачка без изненадувања во стомакот.',
    colorHex: '#F97316',
    badge: 'М5–М6 · Храна',
    sections: [
      {
        heading: 'Пазарење & плаќање',
        items: [
          'Колку чини?: Berapa harganya? / Kuda ajine?',
          'Прескапо е!: Mahal banget! / Mael sajan (Buleleng) · Mael pesan (Denpasar)',
          'Може ли поевтино?: Boleh kurang sedikit? / Dados kirangin?',
          'За носење / овде: Bungkus ya / Makan di sini',
          'Кеш / картичка / QRIS: Cash / kartu / QRIS',
        ],
      },
      {
        heading: 'Храна, лутина и пијалаци',
        items: [
          'Не е луто / малку луто / луто: tidak pedas (sing lalah) · sedikit pedas · pedas (lalah)',
          'Без мраз / без шеќер: tanpa es · tanpa gula (sing nganggo gula)',
          'Многу вкусно!: Enak banget! / Jaen sajan! / Nyamleng!',
          'Балиски класици: Babi Guling · Nasi Campur · Lawar · Sate Lilit · Ayam Betutu',
          'Алергија: Saya alergi kacang / seafood.',
          'Кафе / ракија: Kopi Bali · Arak Bali · Tuak · „Cheers! / Bersulang!“',
        ],
      },
    ],
  },
  {
    id: 'cs-6',
    title: '6. Лесна граматика & Скутер компас (Kaja–Kelod)',
    subtitle: 'Негации, прашања, глаголи и НАЈВАЖНИОТ трик за Булеленг vs. Денпасар.',
    colorHex: '#3B82F6',
    badge: 'М7–М8 · Мост & Пат',
    sections: [
      {
        heading: 'Златни врски и прашања (ID ↔ Bali)',
        items: [
          'Не / уште не / немој: tidak / belum / jangan  ↔  sing / konden / de (eda)',
          'Што / кој / каде / куда: apa / siapa / di mana / ke mana  ↔  apa / nyen / dija / kija',
          'Зошто / кога / како: kenapa / kapan / bagaimana  ↔  ngudiang / pidan / kenken',
          'Време без конјугација: sudah (sube) = веќе · sedang = сега · akan (lakar) = ќе',
        ],
      },
      {
        heading: 'Скутер и Kaja–Kelod компас',
        items: [
          'kaja = кон ПЛАНИНА (во Денпасар = СЕВЕР · во Булеленг = ЈУГ!)',
          'kelod = кон МОРЕ (во Денпасар = ЈУГ · во Булеленг = СЕВЕР!)',
          'kangin = исток · kauh = запад',
          'Лево / десно / право: kiri / kanan / lurus',
          'Полн резервоар: Isi penuh Pertamax ya!',
          'Дупната гума: Ban bocor — барај „Tambal ban“!',
        ],
      },
    ],
  },
  {
    id: 'cs-7',
    title: '7. Романтика, WhatsApp, Здравје & Итно',
    subtitle: 'Чет-кратенки, нежни зборови, аптека и итни броеви на едно место.',
    colorHex: '#D97706',
    badge: 'М9–М10 · Живот',
    sections: [
      {
        heading: 'WhatsApp кратенки & нежност',
        items: [
          'yg (yang) · gk/ga (не) · bgt (многу) · krn (зашто) · dmn (каде) · kpn (кога)',
          'udh/blm (веќе/уште не) · otw (на пат) · gpp (нема гајле — пази точка!) · wkwk (хаха)',
          'Не се лути!: Jangan ngambek! / De ngambul!',
          'Убава / згоден / љубов: jegeg (cantik) · bagus (ganteng) · tresna (cinta)',
          'Ми недостигаш: Aku kangen kamu / Cang kangen jak ci',
        ],
      },
      {
        heading: 'Здравје & итни броеви',
        items: [
          '112 = Итен центар · 110 = Полиција · 118/119 = Брза помош · 113 = Пожарна',
          'Bali Belly: diare / mencret → барај Oralit & Norit во Apotek',
          'Масажа: lebih kuat (посилно) · lebih pelan (понежно) · pas! (таман!)',
          'Струја / вода: token listrik PLN (припејд) · galon air (19L)',
          'Повикај помош: Tolong! Panggil dokter! / Tulung!',
        ],
      },
    ],
  },
  {
    id: 'cs-8',
    title: '8. Сленг, Хумор & 18+ Kasar Декодер',
    subtitle: 'Чист уличен сленг и Булеленг хумор + заклучена 18+ Kasar секција.',
    colorHex: '#EF4444',
    badge: 'М11–М12 · Сленг & 18+',
    sections: [
      {
        heading: 'Чист сленг (ID gaul + Булеленг banyol)',
        items: [
          'Gaskeun! (ајде/гас) · Santuy (опуштено) · Mantap/Mantul (топ!)',
          'Baper (се навреди) · Kepo (љубопитен) · Mager (мрза) · Gabut (досада)',
          'Bucin (залибен до уши) · Bokek (шворц) · Tanggal tua (крај на месец)',
          'Булеленг печат: Beh! / Mih! · sajan · jeg · wake/ci · sing kenken · kedek ngakak',
          'Идиом: „Sing ada uyah“ (нема сол/досадно) · „Kadi cicing ngongkong“ (само лае)',
        ],
      },
      {
        heading: '18+ Kasar / Пцовки & улични изрази (САМО СО ДРУШТВО!)',
        adultOnly: true,
        items: [
          'naskeleng / nas kleng (Bali) — кралот на пцовките (со смеа = „будало!“, кон непознат = тепачка!)',
          'cicing (Bali) / anjing (ID) / asu (Jawa) — куче / џукела',
          'lengeh / belog / buduh (Bali) — глупак / будала / луд',
          'jancuk / cuk (Jawa) — еби се / леле брат!',
          'bangsat / bajingan / goblok / bego (ID) — гад / копиле / идиот',
          'ngentot (секс, грубо) · memek (пичка) · kontol/celak (кур) · coli (дркање) · sange (напален)',
          'tai kucing (глупости/срање) · otak mesum (перверзен мозок) · punyah (пијан)',
          'ПРАВИЛО: НИКОГАШ пред родители, во храм или кон непознати во сообраќај!',
        ],
      },
    ],
  },
];
