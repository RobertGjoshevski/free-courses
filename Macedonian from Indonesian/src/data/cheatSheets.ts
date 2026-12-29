import { CheatSheet } from '../types/course';

/**
 * 8 kartu contekan (cheat sheet) siap cetak berbahasa Indonesia
 * untuk pelajar Indonesia/Bali yang baru tiba di Makedonia Utara.
 */
export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'cs-cyrillic',
    title: 'Tabel 31 Huruf Sirilik & Bunyi Indonesia',
    subtitle: 'Teman setia, jebakan "teman palsu", huruf khas Makedonia & catatan ISO',
    colorHex: '#0EA5E9',
    badge: 'Modul 1 · Aksara',
    sections: [
      {
        heading: '1. Teman Setia (6 huruf — Bentuk & Bunyi Sama)',
        items: [
          'А а = a ("ayah") — ајвар (ajvar, AY-var)',
          'Е е = e terbuka ("ember") — еден (eden, E-den) [bukan "ye"!]',
          'К к = k ("kopi") — кафе (kafe, KA-fe)',
          'М м = m ("makan") — млеко (mleko, MLE-ko)',
          'О о = o jelas ("toko") — овошје (ovoshje, O-vosh-ye)',
          'Т т = t ("tahu") — такси (taksi, TAK-si)',
        ],
      },
      {
        heading: '2. Teman Palsu / Jebakan Utama! (7 huruf)',
        items: [
          'В в = v ("villa"), BUKAN B! — вода (voda, VO-da)',
          'Ј ј = y ("ya/sayur"), BUKAN J! — јас (jas, yas)',
          'Н н = n ("nasi"), BUKAN H! — не (ne, ne)',
          'Р р = r bergetar ("rumah"), BUKAN P! — ресторан (restoran, res-to-RAN)',
          'С с = s ("satu"), BUKAN C! — сол (sol, sol)',
          'У у = u ("susu"), BUKAN Y! — утре (utre, U-tre)',
          'Х х = h lembut ("hari"), BUKAN X! — хотел (hotel, HO-tel)',
        ],
      },
      {
        heading: '3. Huruf Baru (18 huruf — Analogi Bunyi Indonesia)',
        items: [
          'Б б = b (банка / banka) · Г г = g (град / grad) · Д д = d (ден / den)',
          'Ѓ ѓ = gj/dy lembut (ѓеврек / gjevrek, GYEV-rek)',
          'Ж ж = zh ("measure") (жена / zhena, ZHE-na) · З з = z (здраво / zdravo)',
          'Ѕ ѕ = dz ("kids") — unik Makedonia! (ѕвезда / dzvezda, DZVEZ-da)',
          'И и = i ("ini") (име / ime) · Л л = l (леб / leb)',
          'Љ љ = lj/ly ("milyar") (љубов / ljubov, LYU-bov)',
          'Њ њ = nj/ny ("nyanyi") (коњ / konj, kony)',
          'П п = p (bentuk π) (пазар / pazar)',
          'Ќ ќ = kj/ky lembut (ќевапи / kjevapi, kye-VA-pi)',
          'Ф ф = f (фала / fala) · Ц ц = c/ts ("tsunami") (цена / cena, TSE-na)',
          'Ч ч = ch/c ("cari"!) (чај / chaj, cay)',
          'Џ џ = dzh/j ("jalan"!) (џамија / dzhamija, ja-MI-ya)',
          'Ш ш = sh/sy ("syarat") (школа / shkola, SYKO-la)',
        ],
      },
      {
        heading: '4. Catatan ISO Diakritik & Aturan Tekanan Kata',
        items: [
          'Di papan jalan & paspor dipakai digraf ASCII (ch, dzh, sh, zh, kj, gj, lj, nj, dz). Di kamus/buku teks akademik ISO, mungkin Anda melihat: č (ч), dž (џ), š (ш), ž (ж), ќ/ḱ (ќ), ѓ/ǵ (ѓ).',
          'Aturan emas tekanan suara: untuk kata 3 suku kata atau lebih, tekanan hampir selalu di suku kata KE-3 DARI BELAKANG: ma-ke-DO-ni-ja, pro-DA-vni-ca, re-pu-BLI-ka.',
          'Kata 2 suku kata ditekankan pada suku kata pertama: ZDRA-vo, VO-da, KA-fe.',
        ],
      },
    ],
  },
  {
    id: 'cs-gender-articles',
    title: 'Peta Warna Gender & Artikel Akhir',
    subtitle: 'Sistem M / F / N / PL dan akhiran -от / -та / -то / -те (-ов/-он)',
    colorHex: '#6366F1',
    badge: 'Modul 3 · Tata Bahasa',
    sections: [
      {
        heading: '1. Kode Warna Gender & Akhiran Artikel Tertentu',
        items: [
          '[BIRU #0EA5E9] Maskulin (M) → akhiran -от: biasanya berakhir konsonan (град → градот, леб → лебот, ден → денот).',
          '[MERAH MUDA #EC4899] Feminin (F) → akhiran -та: hampir semua berakhir -а (куќа → куќата, вода → водата, книга → книгата).',
          '[HIJAU #10B981] Netral (N) → akhiran -то: berakhir -о atau -е (село → селото, кафе → кафето, име → името).',
          '[UNGU #8B5CF6] Jamak (PL) → -те (akhiran -и/-е) atau -та (akhiran -а): книги → книгите, села → селата, пари → парите.',
        ],
      },
      {
        heading: '2. Pengecualian Wajib Hafal',
        items: [
          'Feminin berakhir konsonan tetap memakai -та: ноќ → ноќта (malam), сол → солта (garam), вечер → вечерта (petang), љубов → љубовта (cinta).',
          'Maskulin berakhir -о/-а: bentuk dasar mengikuti akhiran huruf (татко → таткото, судија → судијата), tapi kata sifat tetap Maskulin (мојот татко, добриот судија).',
          'Jamak berakhir -а memakai -та: деца → децата (anak-anak), места → местата (tempat-tempat).',
          'Pengecualian unik "orang-orang": луѓе → луѓето (bukan луѓете!).',
        ],
      },
      {
        heading: '3. Artikel Penunjuk Dekat (-ов) vs Jauh (-он)',
        codeBlock: `Gender  | Umum ("itu") | Dekat Saya ("ini") | Jauh di Sana ("itu")
--------+--------------+--------------------+----------------------
M       | град-от      | град-ов            | град-он
F       | куќа-та      | куќа-ва            | куќа-на
N       | кафе-то      | кафе-во            | кафе-но
PL (-и) | книги-те     | книги-ве           | книги-не
PL (-а) | села-та      | села-ва            | села-на`,
        items: [
          'Contoh: Кафево е топло (Kopi di tangan saya ini panas). Планинана е висока (Gunung jauh di sana itu tinggi).',
        ],
      },
      {
        heading: '4. Aturan Emas Kata Sifat + Artikel',
        items: [
          'Artikel tertentu hanya dipasang SATU kali pada KATA PERTAMA frasa (yaitu kata sifatnya), bukan pada kata bendanya!',
          'M: голем град → големиот град (bukan "голем градот"!)',
          'F: нова куќа → новата куќа · N: вкусно кафе → вкусното кафе',
          'PL: добри пријатели → добрите пријатели',
        ],
      },
    ],
  },
  {
    id: 'cs-verbs',
    title: 'Konjugasi Kata Kerja, Negasi & Waktu',
    subtitle: 'сум, има/нема, pola -а/-е/-и, masa depan ќе & masa lalu praktis',
    colorHex: '#8B5CF6',
    badge: 'Modul 5 · Verba',
    sections: [
      {
        heading: '1. Kata Kerja Fondasi: сум (adalah) & имам (punya/ada)',
        codeBlock: `Subjek      | сум (neg: не ...) | имам (neg: нем...)
------------+-------------------+--------------------
јас (saya)  | сум  (не сум)     | имам  (немам)
ти (kamu)   | си   (не си)      | имаш  (немаш)
тој/таа/тоа | е    (не е)       | има   (нема)
ние (kami)  | сме  (не сме)     | имаме (немаме)
вие (Anda)  | сте  (не сте)     | имате (немате)
тие (mereka)| се   (не се)      | имаат (немаат)`,
        items: [
          'Untuk menyatakan "ada / tidak ada" secara umum selalu pakai bentuk tunggal: Има вода (Ada air) / Нема свинско (Tidak ada babi).',
        ],
      },
      {
        heading: '2. Tiga Pola Present Tense: -а, -е, -и',
        codeBlock: `Subjek | -а: зборувам (bicara) | -е: јадам (makan) | -и: работам (kerja)
-------+-----------------------+-------------------+--------------------
јас    | зборувам              | јадам             | работам
ти     | зборуваш              | јадеш             | работиш
тој/таа| зборува               | јаде              | работи
ние    | зборуваме             | јадеме            | работиме
вие    | зборувате             | јадете            | работите
тие    | зборуваат             | јадат             | работат`,
        items: [
          'Trik cepat: semua subjek "јас" dalam present tense selalu berakhir -ам!',
          'Contoh lain -е: пијам / пиеш / пие / пиеме / пиете / пијат (minum); живеам / живее (tinggal).',
          'Contoh lain -и: одам / одиш / оди (pergi); учам / учиш / учи (belajar).',
        ],
      },
      {
        heading: '3. Negasi "не" & Masa Depan "ќе"',
        items: [
          'Negasi present: letakkan "не" tepat sebelum kata kerja → Не зборувам македонски. Не јадам свинско.',
          'Masa depan (+): "ќе" (tidak pernah berubah) + kata kerja present → Утре ќе одам во Охрид. Ние ќе јадеме таму.',
          'Masa depan (-): paling alami pakai "нема да" + present → Вечерва нема да работам.',
        ],
      },
      {
        heading: '4. Masa Lalu Praktis (1st Person "јас") & Pasangan Aspek',
        items: [
          'бев (saya dulu/kemarin berada) · купив (membeli) · видов (melihat) · отидов (pergi) · дојдов (datang)',
          'јадев (makan) · пиев (minum) · работев (bekerja) · зборував (berbicara) · имав (mempunyai)',
          'Info Aspek: kata kerja berpasangan imperfektif (proses/rutin) ↔ perfektif (selesai 1x): купувам↔купам (beli), гледам↔видам (lihat), одам↔отидам (pergi).',
          'Catatan pengenalan: masa lalu tak langsung (bentuk "сум + -л") juga muncul di berita/cerita — di level A1 cukup kenali saja, pakai bentuk sederhana di atas.',
        ],
      },
    ],
  },
  {
    id: 'cs-register',
    title: 'Panduan Ти vs Вие & Klitik Sopan',
    subtitle: 'Register kesopanan (+ paralel Kepara/Alus Bali), kata tanya & klitik',
    colorHex: '#F97316',
    badge: 'Modul 2 & 8 · Etika',
    sections: [
      {
        heading: '1. Kapan Pakai Вие (Sopan) vs Ти (Akrab)?',
        items: [
          'Вие (akhiran -те): WAJIB untuk orang baru dikenal, lansia, petugas bank/polisi/imigrasi, dokter, atasan, dosen, dan saat menyapa lebih dari satu orang.',
          'Ти (akhiran -ш / dasar): untuk teman akrab sebaya, saudara muda, anak-anak, dan sesama teman dekat setelah saling setuju akrab.',
          'Jika ragu, selalu mulai dari Вие — orang Makedonia sangat menghargai kesopanan.',
        ],
      },
      {
        heading: '2. Perbandingan Register dengan Bahasa Bali Selatan',
        codeBlock: `Situasi              | Makedonia: Ти (Akrab)  | Makedonia: Вие (Sopan)   | Paralel Bali (Kepara vs Alus)
---------------------+------------------------+--------------------------+--------------------------------------
Apa kabar?           | Како си?               | Како сте?                | Santai vs Punapi gatra? (Alus)
Terima kasih         | Фала                   | Ви благодарам            | Suksma vs Matur suksma (Alus)
Permisi / Maaf       | Извини                 | Извинете                 | Maaf santai vs Ampura (Alus)
Siapa nama?          | Како се викаш?         | Како се викате?          | Kepara (akrab) vs Alus (hormat)
Silakan / Mari       | Повели!                | Повелете!                | Santai vs Ngiring (Alus)
Selamat pagi         | Добро утро!            | Добро утро!              | Rahajeng semeng`,
        items: [
          'Catatan budaya: di Makedonia perbedaannya ada pada kata kerja & pronomina (Ти = akrab ↔ Kepara; Вие = hormat ↔ Alus), tanpa sistem kasta kompleks.',
        ],
      },
      {
        heading: '3. Kata Tanya (дали / ли & 5W+1H)',
        items: [
          'Дали (awal kalimat): Дали зборувате англиски? (Apakah Anda berbahasa Inggris?)',
          'ли (enklitik sesudah kata pertama): Зборувате ли англиски? Имате ли свинско? (Jangan pernah digabung "дали ли"!)',
          'Кој (siapa) · Што (apa) · Каде (di mana) · Кога (kapan) · Зошто (mengapa) · Како (bagaimana) · Колку (berapa)',
        ],
      },
      {
        heading: '4. Pronomina Singkat / Klitik Sehari-hari',
        codeBlock: `Orang           | Objek Langsung (Akusatif) | Penerima / Merasa (Datif)
----------------+---------------------------+--------------------------
Saya            | ме (Не ме разбирате)      | ми (Ми се спие / Ми треба)
Kamu (akrab)    | те (Те чекам)             | ти (Ти давам)
Dia M / N       | го (Не го гледам)         | му (Му кажувам)
Dia F           | ја (Ја читам книгата)     | ѝ  (Ѝ реков — pakai aksen!)
Kami / Kita     | нѐ (Не нѐ гледаат)        | ни (Ни помага)
Anda / Kalian   | ве (Ве молам / Ве чекам)  | ви (Ви благодарам)
Mereka          | ги (Ги купувам)           | им (Им зборувам)`,
        items: [
          'Aksen wajib diingat: "ѝ" = kepadanya (F), berbeda dari "и" = dan; "нѐ" = kami (akusatif), berbeda dari "не" = tidak.',
          'Urutan bila muncul berdua: Datif dulu, baru Akusatif (Ми го даде = Ia memberikannya kepada saya).',
        ],
      },
    ],
  },
  {
    id: 'cs-food-diet',
    title: 'Kartu Darurat Makanan, Babi & Halal',
    subtitle: 'Tunjukkan kartu ini ke pelayan atau kasir saat memesan di Makedonia',
    colorHex: '#06B6D4',
    badge: 'Modul 6 · Kuliner',
    sections: [
      {
        heading: '1. Jenis Daging (Cek Label & Tanya Sebelum Makan!)',
        items: [
          'свинско (svinsko) = DAGING BABI [WASPADA: sering ada di burek, sup, atau sosis!]',
          'пилешко (pileshko) = daging ayam · мисиркино = daging kalkun',
          'говедско (govedsko) / јунешко = daging sapi · телешко = daging sapi muda',
          'јагнешко (jagneshko) = daging kambing/domba · риба (riba) = ikan',
        ],
      },
      {
        heading: '2. Kalimat Siap Tunjuk (Halal, Vegetarian, Pedas & Alergi)',
        items: [
          'Јас не јадам свинско месо. — Saya tidak makan daging babi.',
          'Има ли свинско месо внатре? — Apakah ada daging babi di dalamnya?',
          'Дали е ова халал? — Apakah ini halal?',
          'Јас сум вегетаријанец. Имате ли јадење без месо? — Saya vegetarian. Ada menu tanpa daging?',
          'Ве молам, без алкохол. — Tolong, tanpa alkohol.',
          'Ве молам, без луто. — Tolong, tanpa pedas. (малку луто = sedikit pedas; paralel *lalah* Bali!)',
          'Имам алергија на ореви / кикирики / млеко / глутен. — Saya alergi kacang / susu / gluten.',
        ],
      },
      {
        heading: '3. Menu Khas Makedonia & Status Umum',
        items: [
          'Шопска салата (shopska salata) — salad tomat, timun, paprika & keju putih (biasanya vegetarian, cek tanpa ham).',
          'Ајвар (ajvar) — selai paprika panggang khas Balkan (nabati).',
          'Таратор (tarator) — sup dingin yogurt, timun & bawang putih (nabati).',
          'Гравче тавче (gravche tavche) — kacang panggang tanah liat (tanyakan: "Има ли свинско внатре?" karena kadang diberi sosis/daging asap!).',
          'Ќевапи (kjevapi) — daging cincang panggang (tanyakan campuran daging: sapi murni atau ada babi!).',
          'Бурек (burek) — pastri berlapis (pilih "со сирење" keju atau "со спанаќ" bayam, hindari "со месо" bila ragu).',
        ],
      },
      {
        heading: '4. Frasa Praktis di Кафана & Пекара',
        items: [
          'Едно турско кафе / еспресо / чај, ве молам. — Satu kopi Turki / espresso / teh, tolong.',
          'Може ли сметка, ве молам? — Boleh minta tagihannya?',
          'Вкусно е! Благодарам! — Enak! Terima kasih!',
        ],
      },
    ],
  },
  {
    id: 'cs-numbers-market',
    title: 'Angka, Denar, Waktu & Frasa Pasar',
    subtitle: 'Uang MKD, bentuk hitungan, jam, hari, musim & transaksi di пазар',
    colorHex: '#10B981',
    badge: 'Modul 4 & 9 · Pasar',
    sections: [
      {
        heading: '1. Angka Inti (0–20, Puluhan, Ratusan & Ribuan)',
        items: [
          '0 нула · 1 еден/една/едно (M/F/N!) · 2 два (M) / две (F/N) · 3 три · 4 четири · 5 пет',
          '6 шест · 7 седум · 8 осум · 9 девет · 10 десет',
          '11 единаесет · 12 дванаесет · 13 тринаесет · 14 четиринаесет · 15 петнаесет',
          '16 шеснаесет · 17 седумнаесет · 18 осумнаесет · 19 деветнаесет · 20 дваесет',
          '30 триесет · 40 четириесет · 50 педесет · 60 шеесет · 70 седумдесет · 80 осумдесет · 90 деведесет',
          '100 сто · 200 двесте · 500 петстотини · 1.000 илјада · 1.000.000 милион',
        ],
      },
      {
        heading: '2. Mata Uang Denar (MKD) & Bentuk Hitungan Maskulin',
        items: [
          'Mata uang resmi: денар (MKD / ден.). Di pasar lokal selalu bawa uang tunai (во готово).',
          'Aturan hitungan maskulin non-manusia: setelah angka (2, 3, 5...) sering memakai akhiran -а: два дена (2 hari), три часа (3 jam), два килограма (2 kg), два леба (2 roti).',
          'Untuk harga Denar: 50 денари, 100 денари (biasa terdengar juga bentuk -а seperti два денара).',
          'со картичка = pakai kartu · кусур = uang kembalian · фискална сметка = struk resmi.',
        ],
      },
      {
        heading: '3. Hari dalam Seminggu, Waktu & Kata Relatif',
        items: [
          'понеделник (Senin) · вторник (Selasa) · среда (Rabu) · четврток (Kamis)',
          'петок (Jumat) · сабота (Sabtu) · недела (Minggu)',
          'завчера (kemarin lusa) · вчера (kemarin) · денес (hari ini) · утре (besok) · задутре (lusa)',
          'Колку е часот? (Jam berapa?) · Во осум часот (Pukul 8) · половина (setengah) · наутро / попладне / навечер.',
        ],
      },
      {
        heading: '4. Frasa Andalan di Пазар (Pasar Tradisional)',
        items: [
          'Колку чини ова? / Колку чинат доматите? — Berapa harga ini? / tomat itu? (Paralel *Kuda?* di Bali).',
          'Едно кило / половина кило (пола кило), ве молам. — Satu kilo / setengah kilo, tolong.',
          'Дали е свежо? — Apakah masih segar? · Многу е скапо! (Terlalu mahal!) · Евтино е (Murah).',
          'Може ли кеса, ве молам? — Boleh minta kantong belanja?',
        ],
      },
    ],
  },
  {
    id: 'cs-medical-emergency',
    title: 'Kartu Darurat Medis & Nomor 112/192/193/194',
    subtitle: 'Simpan di ponsel atau dompet: nomor 24/7 & frasa sakit "Ме боли..."',
    colorHex: '#EF4444',
    badge: 'Modul 10 · Darurat',
    sections: [
      {
        heading: '1. Nomor Darurat Resmi Makedonia Utara (Gratis 24/7)',
        codeBlock: `112  →  DARURAT UMUM EROPA (terpadu, operator lebih siap bahasa Inggris)
192  →  POLISI (Полиција) — pencurian, kehilangan paspor, ancaman keamanan
193  →  PEMADAM KEBAKARAN (Пожарна) — kebakaran & penyelamatan
194  →  AMBULANS (Брза помош) — kondisi medis kritis / kecelakaan
195  →  Pusat Manajemen Krisis (bencana alam) · 196 → Bantuan Jalan AMSM`,
        items: [
          'Saat menelepon sebutkan: "Помош!" (Tolong!), lokasi/alamat ("Адресата е..."), dan apakah Anda bisa bicara Inggris ("Зборувате ли англиски?").',
        ],
      },
      {
        heading: '2. Pola "Ме боли..." (Bagian Tubuh & Gejala Utama)',
        items: [
          'Ме боли главата. — Kepala saya sakit.',
          'Ме боли стомакот. — Perut saya sakit.',
          'Ме боли забот. — Gigi saya sakit.',
          'Ме боли грлото. — Tenggorokan saya sakit.',
          'Ме боли грбот / раката / ногата. — Punggung / lengan / kaki saya sakit.',
          'Имам температура (demam) · кашлица (batuk) · настинка (masuk angin/pilek) · вртоглавица (pusing).',
          'Повраќам (muntah) · Имам дијареја (diare) · Не можам да дишам! (Saya tidak bisa bernapas! — segera 194/112!).',
        ],
      },
      {
        heading: '3. Di Apotek (аптека) & Dokter (лекар / болница)',
        items: [
          'Каде е најблиската аптека / дежурна аптека? — Di mana apotek terdekat / apotek jaga 24 jam?',
          'Имам алергија на овој лек. — Saya alergi terhadap obat ini.',
          'Дали ми треба рецепт? — Apakah saya butuh resep dokter?',
          'Имам патничко осигурување. — Saya punya asuransi perjalanan.',
          'Не ми е добро. Треба да одам во болница. — Saya tidak enak badan. Perlu ke rumah sakit.',
        ],
      },
      {
        heading: '4. Kalimat Mendesak Siap Tunjuk',
        items: [
          'ПОМОШ! — TOLONG!',
          'Викнете брза помош! — Panggil ambulans!',
          'Викнете полиција! — Panggil polisi!',
          'Го изгубив пасошот. — Paspor saya hilang.',
          'Ве молам, јавете се во амбасадата на Индонезија. — Tolong hubungi Kedutaan Besar Indonesia.',
        ],
      },
    ],
  },
  {
    id: 'cs-arrival-checklist',
    title: 'Daftar Kedatangan Indonesia → Makedonia',
    subtitle: 'Wajib Бел картон, bank, SIM, sewa rumah, kerja & etika musim dingin',
    colorHex: '#D97706',
    badge: 'Modul 11 & 12 · Tiba',
    sections: [
      {
        heading: '1. WAJIB HUKUM: Registrasi Polisi (бел картон)',
        items: [
          'Hotel / hostel / penginapan berbayar: wajib mendaftarkan Anda dalam 12 JAM setelah check-in — minta & simpan slip konfirmasinya (потврда)!',
          'Apartemen sewa / rumah pribadi / teman: pemilik (газда) wajib mendaftarkan Anda di kantor polisi setempat (сектор за странци) dalam 48 JAM sejak tiba!',
          'Kalimat penting ke pemilik: "Може ли да направиме пријава за бел картон во полиција?"',
          'Jangan pernah menghilangkan бел картон — sering diperiksa saat keluar negara atau mengurus izin tinggal (denda bisa besar!).',
        ],
      },
      {
        heading: '2. Checklist Minggu Pertama (Dokumen, Uang & Komunikasi)',
        items: [
          '[ ] Kartu SIM prabayar (припејд СИМ-картичка) — bawa paspor asli untuk registrasi.',
          '[ ] Rekening Bank & ATM (банка, банкомат, сметка, потпис, формулар, фотокопија).',
          '[ ] Kartu bus kota Skopje ("ЈСП картичка") & cek argo resmi taksi ("Вклучете го таксиметарот").',
          '[ ] Kontrak apartemen ("договор за кирија"): cek listrik (струја), air (вода), pemanas musim dingin (парно), internet, dan kunci (клуч).',
          '[ ] Simpan nomor darurat 112 / 192 / 194 & alamat KBRI terdekat di kontak cepat ponsel.',
        ],
      },
      {
        heading: '3. Komunikasi Kerja & Strategi Bertahan Bahasa',
        items: [
          'Istilah shift & kantor: смена (shift), пауза (istirahat), плата (gaji), договор (kontrak), шеф (atasan), колега (rekan kerja), состанок (rapat), рок (tenggat).',
          'Kalimat penyelamat: "Извинете, не разбрав. Може ли поспоро да повторите?" (Maaf saya belum paham, boleh ulangi lebih pelan?)',
          'Latihan mandiri: matikan teks latin di pengaturan kursus untuk membiasakan mata membaca Sirilik langsung seperti papan jalan di Skopje.',
        ],
      },
      {
        heading: '4. Iklim 4 Musim & Etika Sosial Makedonia',
        items: [
          'Dari tropis Bali/Indonesia ke salju Balkan: siapkan јакна (jaket tebal), капа (kupluk), шал (syal), ракавици (sarung tangan), dan чизми (sepatu bot anti-salju).',
          'Adat bertamu: selalu tanyakan "Дали да ги соблечам чевлите?" (lepas sepatu saat masuk rumah — sangat akrab dengan adat Indonesia & Bali!).',
          'Hari raya besar: Слава (hari santa keluarga, mirip hangatnya kumpul adat/odalan di Bali), Божиќ (Natal Ortodoks, Januari), Велигден (Paskah).',
          'Ucapan bersulang / kesehatan: "На здравје!" (untuk kesehatan Anda — bisa juga diucapkan setelah bersin atau selesai makan!).',
        ],
      },
    ],
  },
];
