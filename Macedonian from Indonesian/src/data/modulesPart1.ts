import { CourseModule } from '../types/course';
import { MODULE_THEMES } from './vocabCategories';

export const MODULES_PART_1: CourseModule[] = [
  // =========================================================================
  // MODULE 1 — AKSARA SIRILIK & BUNYI
  // =========================================================================
  {
    id: 'm1',
    number: 1,
    shortTitle: 'Aksara Sirilik',
    title: 'Menaklukkan Aksara Sirilik & Tekanan Suara',
    subtitle:
      'Dari rasa asing menjadi percaya diri dalam hitungan jam: kenali 31 huruf Makedonia lewat teman setia, jebakan huruf "palsu", dan analogi bunyi Indonesia.',
    estimatedTime: '45–60 menit',
    heroImage: './images/m1-cyrillic.jpg',
    heroCaption: 'Papan nama jalan & toko beraksara Sirilik di pusat kota Skopje',
    theme: MODULE_THEMES[1],
    skillsGained: [
      'Membedakan 6 huruf teman setia dan 7 huruf "palsu" (В, Н, Р, С, У, Х, Ј) tanpa ragu',
      'Membaca huruf baru khas Makedonia (Ч, Џ, Ш, Њ, Љ, Ж, Ц, Ѓ, Ќ, Ѕ) memakai analogi bunyi Indonesia',
      'Mengenali aksara diakritik ISO (č, dž, š, ž, ǵ, ḱ) saat muncul di buku teks atau peta',
      'Menerapkan aturan tekanan suku kata ke-3 dari belakang untuk bunyi alami',
      'Membaca papan tanda penting kota seperti АПТЕКА, ПЕКАРА, ПОШТА, dan БОЛНИЦА',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // m1-l1
      // ---------------------------------------------------------------------
      {
        id: 'm1-l1',
        title: 'Teman Setia & 7 Huruf "Palsu" (В, Н, Р, С, У, Х, Ј)',
        duration: '15 menit',
        summary:
          'Sebelum menghafal huruf baru, kamu sudah menguasai hampir setengah aksara Makedonia — sekaligus menghindari 7 huruf yang bentuknya menipu mata penutur Latin.',
        keyTakeaways: [
          'Huruf А, Е, К, М, О, Т adalah teman setia: bentuk dan bunyinya identik dengan alfabet Latin.',
          'Tujuh huruf В, Н, Р, С, У, Х, Ј adalah jebakan "teman palsu": bentuknya akrab, tetapi bunyinya berbeda (V, N, R, S, U, H, Y).',
          'Bahasa Makedonia dibaca persis seperti yang ditulis — tidak ada huruf bisu atau bunyi yang berubah seperti pada bahasa Inggris.',
        ],
        sections: [
          {
            heading: 'Kabar Baik untuk Penutur Indonesia: Satu Huruf, Satu Bunyi',
            paragraphs: [
              'Banyak pendatang dari Indonesia langsung ciut melihat papan bertuliskan РЕСТОРАН atau БАНКА di bandara Skopje. Padahal, aksara Sirilik Makedonia hanya memiliki 31 huruf dan prinsipnya sangat akrab bagi kita: seperti Bahasa Indonesia, satu huruf hampir selalu mewakili satu bunyi yang konsisten.',
              'Artinya, setelah kamu melewati dua pelajaran pertama ini, kamu tidak perlu menebak-nebak cara membaca kata baru seperti saat belajar bahasa Inggris. Huruf О selalu dibaca "o" bulat seperti "toko", huruf Е selalu "e" terang seperti "ember", dan huruf Р selalu bergetar tegas seperti "rumah".',
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Jembatan Bahasa Indonesia',
              body: 'Sama seperti Bahasa Indonesia yang fonetis (tulis "makan", baca "ma-kan"), bahasa Makedonia tidak memakan huruf vokal. Jika di bahasa Rusia huruf "о" kadang dibaca "а", di Makedonia "о" tetap jelas "o"!',
            },
          },
          {
            heading: '6 Teman Setia (А, Е, К, М, О, Т)',
            paragraphs: [
              'Mulailah dari enam huruf yang langsung bisa kamu baca tanpa usaha sedikit pun. Kapan pun enam huruf ini muncul, otakmu bisa beristirahat sejenak karena bunyinya identik dengan alfabet Latin sehari-hari.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Analogi Bunyi Indonesia', 'Contoh & Arti'],
              rows: [
                ['А / а', 'a', '"a" terbuka seperti "ayah"', 'кафе (kafe · KA-fe) — kopi'],
                ['Е / е', 'e', '"e" terang seperti "enak / ember"', 'тема (tema · TE-ma) — topik / tema'],
                ['К / к', 'k', '"k" tegas seperti "kami"', 'како (kako · KA-ko) — bagaimana'],
                ['М / м', 'm', '"m" seperti "makan"', 'мама (mama · MA-ma) — ibu'],
                ['О / о', 'o', '"o" bulat seperti "toko"', 'око (oko · O-ko) — mata'],
                ['Т / т', 't', '"t" seperti "tahu"', 'тата (tata · TA-ta) — ayah (akrab)'],
              ],
            },
          },
          {
            heading: 'Awas Jebakan! 7 Huruf "Palsu" (В, Н, Р, С, У, Х, Ј)',
            paragraphs: [
              'Di sinilah sebagian besar pemula tersandung di minggu pertama: tujuh huruf Sirilik ini tampak persis seperti huruf Latin B, H, P, C, Y, X, J, tetapi bunyinya berbeda jauh. Sekali kamu sadar trik visualnya, rasa bingung akan berubah jadi senyum.',
            ],
            table: {
              headers: ['Sirilik', 'Terlihat Seperti', 'Bunyi Asli (Latin)', 'Analogi Indonesia', 'Contoh Nyata'],
              rows: [
                ['В / в', 'B', 'v', '"v" di "villa" atau "video"', 'вода (voda · VO-da) — air'],
                ['Н / н', 'H', 'n', '"n" di "nasi" atau "nama"', 'не (ne · ne) — tidak'],
                ['Р / р', 'P', 'r', '"r" bergetar di "rumah"', 'ресторан (restoran · res-to-RAN) — restoran'],
                ['С / с', 'C', 's', '"s" desis di "satu"', 'сол (sol · sol) — garam'],
                ['У / у', 'Y', 'u', '"u" bulat di "susu"', 'утре (utre · U-tre) — besok'],
                ['Х / х', 'X', 'h', '"h" agak serak di "hari"', 'хотел (hotel · HO-tel) — hotel'],
                ['Ј / ј', 'J', 'j (dibaca y)', '"y" di "ya / sayur", BUKAN "j" jalan!', 'јас (jas · yas) — saya'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Jebakan Terbesar untuk Orang Indonesia: Huruf Ј',
              body: 'Dalam paspor dan papan jalan Makedonia, huruf Sirilik Ј ditulis sebagai "j" Latin (contoh: јас → jas, Скопје → Skopje). Namun, bunyinya selalu "Y" seperti "ya"! Jadi Скопје dibaca "SKOP-ye", bukan "skop-je", dan јас dibaca "yas", bukan "jas" seperti jaket.',
            },
          },
          {
            heading: 'Uji Mata: 4 Kata Pertama yang Sering Kamu Lihat',
            paragraphs: [
              'Tanpa sadar, gabungan 6 teman setia dan 7 huruf palsu sudah cukup untuk membaca banyak kata di sekitar kota. Coba baca empat kartu berikut sebelum melihat kolom Latin-nya.',
            ],
            cards: [
              {
                title: 'РЕСТОРАН',
                badge: 'Jebakan Р',
                metric: 'res-to-RAN',
                points: [
                  'Р = r, Е = e, С = s, Т = t, О = o, Р = r, А = a, Н = n',
                  'Latin paspor: restoran (bukan "pectopah"!)',
                  'Arti: restoran — papan paling mudah ditemukan saat lapar.',
                ],
              },
              {
                title: 'КАФЕ',
                badge: 'Teman Setia',
                metric: 'KA-fe',
                points: [
                  'К, А, Е sudah akrab; huruf baru hanya Ф = f.',
                  'Latin paspor: kafe',
                  'Arti: kopi atau kedai kopi.',
                ],
              },
              {
                title: 'ХОТЕЛ',
                badge: 'Jebakan Х',
                metric: 'HO-tel',
                points: [
                  'Х = h, О = o, Т = t, Е = e, Л = l (tenda segitiga).',
                  'Latin paspor: hotel',
                  'Arti: hotel — sering muncul di dekat stasiun dan bandara.',
                ],
              },
              {
                title: 'МАКАРОНИ',
                badge: 'Bonus Н = n',
                metric: 'ma-ka-RO-ni',
                points: [
                  'Н dibaca "n", И (huruf N terbalik) dibaca "i".',
                  'Latin paspor: makaroni',
                  'Arti: makaroni / pasta — menu aman di supermarket.',
                ],
              },
            ],
          },
          {
            heading: 'Ritual 3 Hari Agar Huruf Palsu Tidak Lagi Menipu',
            steps: [
              {
                step: 1,
                title: 'Hari 1 — Fokus pada Р, С, Н saja',
                detail:
                  'Saat berjalan di luar, cari papan kata yang mengandung Р (=r), С (=s), dan Н (=n). Ucapkan pelan: "РЕСТОРАН = restoran, ЦЕНТАР = tsentar, КАСА = kasa."',
                proTip: 'Cetak stiker kecil "Р=R · С=S · Н=N · В=V · У=U · Х=H · Ј=Y" di layar HP.',
              },
              {
                step: 2,
                title: 'Hari 2 — Kunci В = v, У = u, Х = h',
                detail:
                  'Bedakan В (berbentuk B tapi bunyi V) dari Б (punya topi datar di atas, bunyi B). Latih dengan kata вода (air) dan банка (bank).',
              },
              {
                step: 3,
                title: 'Hari 3 — Biasakan Mata pada Ј = y',
                detail:
                  'Baca nama kota seperti Скопје (SKOP-ye), serta kata јас (yas, saya) dan мај (may, bulan Mei) sampai bunyi "y" keluar otomatis.',
              },
              {
                step: 4,
                title: 'Uji Diri Tanpa Teks Latin',
                detail:
                  'Di pojok pengaturan kursus ini, kamu bisa menyalakan atau mematikan tampilan Latin nanti di Modul 12. Mulailah melirik teks Sirilik dulu sebelum mencontek Latin!',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m1-l2
      // ---------------------------------------------------------------------
      {
        id: 'm1-l2',
        title: 'Huruf Baru & Analogi Bunyi Indonesia (ч=c, џ=j, ш=sy, њ=ny, ѓ/ќ, ѕ)',
        duration: '18 menit',
        summary:
          'Lengkapi seluruh 31 huruf Sirilik Makedonia dengan trik visual dan keunggulan alami lidah Indonesia, ditambah tabel ringkas pengenalan diakritik ISO.',
        keyTakeaways: [
          'Lidah Indonesia sangat diuntungkan karena bunyi Ч ("c"), Џ ("j"), Ш ("sy"), dan Њ ("ny") sudah kita pakai setiap hari.',
          'Tiga huruf khas Makedonia adalah Ѓ (gj/gy lembut), Ќ (kj/ky lembut), dan Ѕ (dz menyatu).',
          'Kursus ini memakai ejaan Latin paspor ASCII (ch, dzh, sh, zh, kj, gj, lj, nj, dz); diakritik ISO hanya perlu dikenali secara pasif.',
        ],
        sections: [
          {
            heading: '8 Huruf Baru Berbunyi Akrab (Б, Г, Д, З, И, Л, П, Ф)',
            paragraphs: [
              'Delapan huruf berikut bentuknya baru, tetapi bunyinya persis sama dengan konsonan dan vokal harian Bahasa Indonesia. Gunakan asosiasi bentuk sederhana supaya langsung menempel di ingatan.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Trik Mengingat Bentuk', 'Contoh & Bacaan'],
              rows: [
                ['Б / б', 'b', 'Punya "topi datar" di atas (beda dari В!)', 'банка (banka · BAN-ka) — bank'],
                ['Г / г', 'g', 'Seperti tiang lampu / L terbalik', 'град (grad · grad) — kota'],
                ['Д / д', 'd', 'Seperti pintu rumah berkaki dua (Door)', 'ден (den · den) — hari'],
                ['З / з', 'z', 'Mirip angka 3', 'здраво (zdravo · ZDRA-vo) — halo'],
                ['И / и', 'i', 'Mirip huruf N terbalik', 'име (ime · I-me) — nama'],
                ['Л / л', 'l', 'Seperti atap tenda segitiga', 'леб (leb · leb) — roti'],
                ['П / п', 'p', 'Seperti gawang atau simbol π (pi)', 'пазар (pazar · PA-zar) — pasar'],
                ['Ф / ф', 'f', 'Seperti simbol Φ (phi)', 'фала (fala · FA-la) — makasih'],
              ],
            },
          },
          {
            heading: 'Keunggulan Penutur Indonesia: Ч, Џ, Ш, Њ, Љ, Ж, Ц',
            paragraphs: [
              'Penutur bahasa Inggris sering kewalahan melafalkan huruf Њ atau Ц, tetapi orang Indonesia justru diuntungkan. Hampir semua huruf ini mempunyai kembaran bunyi langsung di kata-kata Indonesia sehari-hari.',
            ],
            bullets: [
              {
                label: 'Ч / ч → Latin: ch → Bunyi Indonesia: "c" (cari, cuaca)',
                detail: 'Bentuknya mirip angka 4. Contoh: чај (chaj · cay) = teh, четири (chetiri · CE-ti-ri) = empat.',
              },
              {
                label: 'Џ / џ → Latin: dzh → Bunyi Indonesia: "j" (jalan, jam)',
                detail: 'Jangan tertukar dengan Ј (bunyi "y")! Contoh: џамија (dzhamija · ja-MI-ya) = masjid.',
              },
              {
                label: 'Ш / ш → Latin: sh → Bunyi Indonesia: "sy" (syarat, syukur)',
                detail: 'Seperti garpu tiga gigi yang mendesis "syhhh". Contoh: школа (shkola · SYKO-la) = sekolah.',
              },
              {
                label: 'Њ / њ → Latin: nj → Bunyi Indonesia: "ny" (nyanyi, banyak)',
                detail: 'Langsung pas di lidah kita! Contoh: коњ (konj · kony) = kuda, бања (banja · BA-nya) = pemandian / kamar mandi.',
              },
              {
                label: 'Љ / љ → Latin: lj → Bunyi Indonesia: "ly" (milyar cepat)',
                detail: 'Gabungan л yang dilembutkan. Contoh: љубов (ljubov · LYU-bov) = cinta, љубезен (ljubezen · LYU-be-zen) = ramah. Perhatikan: илјада (seribu) memakai л+ј terpisah (IL-ya-da).',
              },
              {
                label: 'Ж / ж → Latin: zh → Bunyi: "zh" (seperti "s" pada Inggris "measure")',
                detail: 'Bentuknya mirip kumbang atau bintang. Contoh: жена (zhena · ZHE-na) = wanita / istri.',
              },
              {
                label: 'Ц / ц → Latin: c → Bunyi Indonesia: "ts" (tsunami)',
                detail: 'Hati-hati! Dalam ejaan paspor Makedonia, huruf Latin "c" dibaca TS, bukan "c" seperti "cari". Contoh: цена (cena · TSE-na) = harga.',
              },
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Pasangan yang Paling Sering Tertukar',
              body: 'Ingat dua pasang emas ini: (1) Ј = "y" vs Џ = "j", dan (2) Ц = "ts" vs Ч = "c". Kalau melihat nama makanan "kjevapi" atau "чај", ingat "ч" = "c" (teh = cay).',
            },
          },
          {
            heading: '3 Huruf Khas Makedonia: Ѓ, Ќ, dan Ѕ',
            paragraphs: [
              'Tiga huruf inilah tanda tangan unik aksara Makedonia yang membedakannya dari bahasa Rusia maupun Bulgaria. Menguasainya membuat telingamu terasa langsung dekat dengan warga lokal.',
            ],
            cards: [
              {
                title: 'Ѓ / ѓ (gj)',
                badge: 'Khas Makedonia',
                metric: 'gy / dy lembut',
                points: [
                  'Huruf Г yang diberi garis miring (aksen) di atas.',
                  'Bunyinya "gy/dy" lembut dengan tengah lidah menyentuh langit-langit.',
                  'Contoh wajib tahu: ѓеврек (gjevrek · GYEV-rek) — roti cincin wijen khas sarapan!',
                ],
              },
              {
                title: 'Ќ / ќ (kj)',
                badge: 'Khas Makedonia',
                metric: 'ky / ty lembut',
                points: [
                  'Huruf К yang diberi garis miring di atas.',
                  'Bunyinya lembut di antara "k" dan "c", seperti "ky" cepat pada "kios".',
                  'Contoh wajib tahu: ќевапи (kjevapi · kye-VA-pi) dan куќа (kukja · KU-kya, rumah).',
                ],
              },
              {
                title: 'Ѕ / ѕ (dz)',
                badge: 'Huruf Unik',
                metric: 'dz menyatu',
                points: [
                  'Terlihat seperti huruf S Latin, tetapi bunyinya "dz" cepat (seperti "ds" di "kids").',
                  'Tidak terlalu banyak kata memakainya, tetapi sering muncul di papan nama.',
                  'Contoh: ѕвезда (dzvezda · DZVEZ-da) — bintang.',
                ],
              },
            ],
          },
          {
            heading: 'Tabel Singkat Pengenalan Diakritik ISO (Untuk Membaca Buku & Peta)',
            paragraphs: [
              'Sepanjang kursus ini kita konsisten memakai romanisasi paspor/rambu jalan ASCII (ch, dzh, sh, zh, kj, gj, lj, nj, dz) karena itulah yang tampil di SIM, kartu bank, dan papan arah jalan di Makedonia. Namun, di kamus akademik, buku pelajaran, atau Wikipedia kadang kamu melihat tanda diakritik ISO. Cukup kenali secara pasif lewat tabel ringkas ini.',
            ],
            table: {
              headers: ['Sirilik', 'ASCII Paspor (Dipakai di Kursus Ini)', 'ISO / Akademik', 'Bunyi Indonesia'],
              rows: [
                ['Ч / ч', 'ch', 'č', '"c" (cari)'],
                ['Џ / џ', 'dzh', 'dž', '"j" (jalan)'],
                ['Ш / ш', 'sh', 'š', '"sy" (syarat)'],
                ['Ж / ж', 'zh', 'ž', '"zh" (measure)'],
                ['Ѓ / ѓ', 'gj', 'ǵ', '"gy/dy" lembut (ѓеврек)'],
                ['Ќ / ќ', 'kj', 'ḱ', '"ky/ty" lembut (ќевапи)'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Tidak Perlu Menghafal Tanda Diakritik!',
              body: 'Saat mengetik di HP atau membaca alamat paket di Skopje, kamu akan lebih sering bertemu ejaan ASCII seperti "kjevapi", "dzhamija", atau "shkola" — bahkan kadang orang lokal langsung mengetik Sirilik.',
            },
          },
          {
            heading: 'Lab Interaktif: Jelajahi 31 Huruf & Konverter Sirilik',
            paragraphs: [
              'Ketuk huruf untuk mendengar analoginya, filter hanya huruf "teman palsu", atau coba ketik kata seperti "skopje", "kjevapi", atau "burek" pada konverter mini di bawah ini.',
            ],
            labId: 'cyrillic-trainer',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m1-l3
      // ---------------------------------------------------------------------
      {
        id: 'm1-l3',
        title: 'Tekanan Suku Kata ke-3 dari Belakang & Membaca Papan Tanda',
        duration: '15 menit',
        summary:
          'Pelajari rahasia irama bahasa Makedonia — aturan tekanan suku kata ke-3 dari belakang (antepenultimate) — lalu terapkan langsung untuk membaca rambu kota yang menyelamatkan harimu.',
        keyTakeaways: [
          'Untuk kata bersuku kata 3 atau lebih, tekanan suara hampir selalu jatuh pada suku kata ke-3 dari belakang (antepenultimate).',
          'Kata 2 suku kata ditekankan pada suku kata pertama, sedangkan saat akhiran artikel menempel di belakang, tekanan ikut bergeser maju.',
          'Huruf р di antara konsonan dapat berlaku seperti vokal satu suku kata (misalnya прв, четврток, грб).',
        ],
        sections: [
          {
            heading: 'Aturan Emas: Hitung 3 dari Belakang!',
            paragraphs: [
              'Bahasa Makedonia memiliki ritme yang sangat rapi dibanding bahasa Slavia lain. Di dalam panduan fonetik kursus ini, suku kata yang ditekan selalu ditulis dengan HURUF KAPITAL supaya matamu langsung menangkap iramanya.',
              'Aturannya sederhana: hitung dari belakang kata. Kata 1 suku kata diucapkan apa adanya, kata 2 suku kata ditekan di suku pertama, dan kata 3 suku kata atau lebih ditekan tepat pada suku kata ke-3 dari belakang.',
            ],
            table: {
              headers: ['Panjang Kata', 'Aturan', 'Contoh Sirilik', 'Fonetik Tekanan', 'Arti'],
              rows: [
                ['1 suku kata', 'Tanpa pilihan lain', 'леб · ден', 'leb · den', 'roti · hari'],
                ['2 suku kata', 'Suku ke-1', 'здраво · вода', 'ZDRA-vo · VO-da', 'halo · air'],
                ['3 suku kata', 'Suku ke-1 (= ke-3 dr belakang)', 'фабрика · аптека', 'FAB-ri-ka · AP-te-ka', 'pabrik · apotek'],
                ['4 suku kata', 'Suku ke-2 (= ke-3 dr belakang)', 'благодарам · извинете', 'bla-GO-da-ram · iz-VI-ne-te', 'terima kasih · maaf'],
                ['5 suku kata', 'Suku ke-3 (= ke-3 dr belakang)', 'Македонија · довидување', 'ma-ke-DO-ni-ya · do-vi-DU-va-nye', 'Makedonia · sampai jumpa'],
              ],
            },
            callout: {
              variant: 'example',
              title: 'Vokal Tersembunyi "р" & Beberapa Pengecualian Kata Serapan',
              body: 'Huruf р di antara dua konsonan berbunyi seperti "er/r" bertenaga dan dihitung 1 suku kata, contohnya четврток (CET-vr-tok = Kamis, 3 suku kata) dan прв (prv = pertama). Sementara itu, beberapa kata serapan modern tetap menaruh tekanan di belakang: ресторан (res-to-RAN), телефон (te-le-FON), автобус (av-to-BUS), dan милион (mi-li-ON).',
            },
          },
          {
            heading: 'Keajaiban Bahasa Makedonia: Tekanan Ikut Bergeser!',
            paragraphs: [
              'Begitu kamu menambahkan akhiran artikel tertentu (-от, -та, -то, -те) atau jamak di belakang kata, jumlah suku kata bertambah sehingga tekanan ikut melangkah ke kanan agar tetap berada di posisi ke-3 dari belakang. Ini akan sangat terasa di Modul 3!',
            ],
            table: {
              headers: ['Kata Dasar', 'Fonetik Dasar', 'Dengan Artikel', 'Fonetik Baru'],
              rows: [
                ['фамилија (keluarga)', 'fa-MI-li-ya', 'фамилијата', 'fa-mi-LI-ya-ta'],
                ['продавница (toko)', 'pro-DAV-ni-tsa', 'продавницата', 'pro-dav-NI-tsa-ta'],
                ['учител (guru)', 'U-ci-tel', 'учителот', 'u-CI-te-lot'],
                ['тетратка (buku tulis)', 'TE-trat-ka', 'тетратката', 'te-TRAT-ka-ta'],
                ['работник (pekerja)', 'RA-bot-nik', 'работникот', 'ra-BOT-ni-kot'],
              ],
            },
          },
          {
            heading: 'Latihan Dunia Nyata: 6 Papan Tanda Wajib Kenal di Kota',
            paragraphs: [
              'Bayangkan kamu baru turun dari bus di Skopje. Sebelum membuka aplikasi peta, mata yang sudah terlatih membaca Sirilik akan langsung menyelamatkan waktu dan energimu.',
            ],
            cards: [
              {
                title: 'АПТЕКА',
                badge: 'Kesehatan',
                metric: 'AP-te-ka',
                points: ['Latin: apteka', 'Arti: apotek — biasanya ditandai salib hijau menyala.'],
              },
              {
                title: 'ПЕКАРА',
                badge: 'Makanan',
                metric: 'PE-ka-ra',
                points: ['Latin: pekara', 'Arti: toko roti — tempat membeli бурек dan ѓеврек hangat di pagi hari.'],
              },
              {
                title: 'БАНКА / ПОШТА',
                badge: 'Layanan',
                metric: 'BAN-ka / POSY-ta',
                points: ['Latin: banka / poshta', 'Arti: bank / kantor pos — penting untuk urusan ATM dan dokumen.'],
              },
              {
                title: 'ВЛЕЗ / ИЗЛЕЗ',
                badge: 'Arah Pintu',
                metric: 'vlez / IZ-lez',
                points: ['Latin: vlez / izlez', 'Arti: MASUK (vlez) / KELUAR (izlez) — selalu terlihat di mal dan bandara.'],
              },
              {
                title: 'ОТВОРЕНО / ЗАТВОРЕНО',
                badge: 'Status Toko',
                metric: 'ot-VO-re-no / zat-VO-re-no',
                points: ['Latin: otvoreno / zatvoreno', 'Arti: BUKA / TUTUP — sering dipasang di pintu kaca kios.'],
              },
              {
                title: 'БОЛНИЦА / ПОЛИЦИЈА',
                badge: 'Darurat',
                metric: 'BOL-ni-tsa / po-LI-tsi-ya',
                points: ['Latin: bolnica / policija', 'Arti: rumah sakit / polisi — sangat penting saat situasi mendesak.'],
              },
            ],
          },
          {
            heading: 'Tanda Peringatan & Keamanan di Ruang Publik',
            paragraphs: [
              'Jangan biarkan huruf palsu membuatmu salah memahami rambu keselamatan. Hafalkan papan singkat ini sekali dan selamanya.',
            ],
            callout: {
              variant: 'safety',
              title: 'Rambu Keselamatan & Akses Cepat',
              body: 'Jika kamu melihat tanda kuning atau merah dengan tulisan berikut, perhatikan artinya baik-baik:',
              bullets: [
                'ОПАСНОСТ (opasnost · O-pas-nost) — BAHAYA!',
                'ЗАБРАНЕТО (zabraneto · za-BRA-ne-to) — DILARANG (mis. пушење = merokok, влез = masuk).',
                'ТУРКАЈ (turkaj · TUR-kay) — DORONG pintu · ВЛЕЧИ (vlechi · VLE-ci) — TARIK pintu.',
                'ТОАЛЕТ / ВЦ (toalet / VC) — Toilet (sering dipisah М = мажи/pria, Ж = жени/wanita).',
              ],
            },
          },
          {
            heading: '4 Langkah Membaca Papan di Jalan Tanpa Panik',
            steps: [
              {
                step: 1,
                title: 'Tangkap Huruf Teman Setia Dulu',
                detail: 'Pindai А, Е, К, М, О, Т sebagai jangkar cepat — sering kali kerangka kata sudah langsung terlihat.',
              },
              {
                step: 2,
                title: 'Waspadai 7 Huruf Palsu',
                detail: 'Ubah В→v, Н→n, Р→r, С→s, У→u, Х→h, Ј→y dalam pikiranmu secara sadar.',
              },
              {
                step: 3,
                title: 'Potong per Suku Kata & Hitung 3 dari Belakang',
                detail: 'Contoh: П-Р-О-Д-А-В-Н-И-Ц-А → pro-DAV-ni-tsa (4 suku kata, tekan DAV).',
              },
              {
                step: 4,
                title: 'Ucapkan Keras Sekali',
                detail: 'Telinga Indonesia sering mengenali kata serapan (apteka, banka, restoran, taksi, hotel) begitu keluar sebagai suara!',
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm1-q1',
        moduleId: 'm1',
        scenario: 'Kamu lapar di pusat kota Skopje dan melihat papan bertuliskan РЕСТОРАН.',
        question: 'Bagaimana bunyi dan arti yang tepat dari papan РЕСТОРАН?',
        options: [
          'pek-to-PAN — toko pakaian',
          'res-to-RAN — restoran',
          'pes-to-RAH — kantor pos',
          'res-to-RAH — penginapan',
        ],
        correctIndex: 1,
        explanation:
          'Р adalah teman palsu berbunyi "r" (bukan p), С = "s", dan Н = "n" (bukan h). Jadi РЕСТОРАН dibaca "res-to-RAN" (restoran).',
      },
      {
        id: 'm1-q2',
        moduleId: 'm1',
        scenario: 'Di paspor dan Google Maps tertulis "Skopje" dan kata Sirilik "јас".',
        question: 'Bagaimana cara mengucapkan huruf Ј/j pada kedua kata tersebut?',
        options: [
          'Dibaca "j" seperti pada kata "jalan"',
          'Dibaca "h" seperti bahasa Spanyol',
          'Tidak dibaca sama sekali (huruf bisu)',
          'Dibaca "y" seperti pada kata "ya" (SKOP-ye dan yas)',
        ],
        correctIndex: 3,
        explanation:
          'Dalam bahasa Makedonia, Sirilik Ј (ditulis Latin ASCII "j") selalu dibaca "y"! Huruf untuk bunyi "j" seperti "jalan" adalah Џ (dzh).',
      },
      {
        id: 'm1-q3',
        moduleId: 'm1',
        scenario: 'Pagi hari di Skopje kamu melihat toko bertuliskan ПЕКАРА dan menu ЃЕВРЕК.',
        question: 'Apa arti papan ПЕКАРА dan bagaimana bunyi ЃЕВРЕК?',
        options: [
          'Bank — ge-vrek',
          'Apotek — je-vrek',
          'Toko roti — GYEV-rek',
          'Pasar sayur — KYEV-rek',
        ],
        correctIndex: 2,
        explanation:
          'ПЕКАРА (pe-ka-ra, tekan PE) berarti toko roti, dan huruf khas Ѓ berbunyi "gy/dy" lembut sehingga ЃЕВРЕК dibaca "GYEV-rek".',
      },
      {
        id: 'm1-q4',
        moduleId: 'm1',
        scenario: 'Di buku menu tertulis ejaan ISO "ḱevapi", lalu di papan warung tertulis ЌЕВАПИ.',
        question: 'Manakah transliterasi paspor ASCII dan bunyi yang sesuai dengan kursus ini?',
        options: [
          'kjevapi · kye-VA-pi',
          'chevapi · ce-VA-pi',
          'dzhevapi · je-VA-pi',
          'shevapi · sye-VA-pi',
        ],
        correctIndex: 0,
        explanation:
          'Huruf khas Makedonia Ќ (ISO: ḱ) ditulis dengan digraf ASCII "kj" pada paspor/rambu dan dibaca lembut "ky/ty" → kjevapi (kye-VA-pi).',
      },
      {
        id: 'm1-q5',
        moduleId: 'm1',
        scenario: 'Kamu sedang membaca peta kota dan menemukan tulisan "џамија" serta ejaan ISO "džamija".',
        question: 'Huruf Indonesia mana yang paling tepat mewakili bunyi Џ / dzh / dž?',
        options: [
          '"y" seperti pada "sayur"',
          '"ts" seperti pada "tsunami"',
          '"j" seperti pada "jalan"',
          '"c" seperti pada "cari"',
        ],
        correctIndex: 2,
        explanation:
          'Џ (ASCII: dzh, ISO: dž) dibaca persis seperti "j" Indonesia pada kata "jalan" → џамија (ja-MI-ya = masjid).',
      },
      {
        id: 'm1-q6',
        moduleId: 'm1',
        scenario: 'Kamu ingin melafalkan kata terima kasih formal: благодарам (bla-go-da-ram, 4 suku kata).',
        question: 'Di suku kata manakah tekanan suara jatuh menurut aturan emas Makedonia?',
        options: [
          'Suku ke-1: BLA-go-da-ram',
          'Suku ke-3: bla-go-DA-ram',
          'Suku ke-4: bla-go-da-RAM',
          'Suku ke-2 (ke-3 dari belakang): bla-GO-da-ram',
        ],
        correctIndex: 3,
        explanation:
          'Hitung 3 suku kata dari belakang: ram (1), da (2), GO (3). Jadi благодарам dibaca "bla-GO-da-ram"!',
      },
      {
        id: 'm1-q7',
        moduleId: 'm1',
        scenario: 'Kamu melihat pintu sebuah kios bertuliskan ЗАТВОРЕНО dan di dekatnya ada tombol bertuliskan ТУРКАЈ.',
        question: 'Apa arti kedua tulisan tersebut?',
        options: [
          'Buka — Tarik',
          'Tutup — Dorong',
          'Masuk — Keluar',
          'Diskon — Bayar',
        ],
        correctIndex: 1,
        explanation:
          'ЗАТВОРЕНО (zat-VO-re-no) berarti TUTUP (lawannya ОТВОРЕНО = buka), dan ТУРКАЈ (TUR-kay) berarti DORONG.',
      },
      {
        id: 'm1-q8',
        moduleId: 'm1',
        scenario: 'Di buku pelajaran lama tertulis "š" dan "č" pada kata "škola" dan "čaj".',
        question: 'Bagaimana padanan Sirilik dan bunyi Indonesia yang tepat?',
        options: [
          'Ш (sy, школа) dan Ч (c, чај)',
          'С (s, скола) dan Ц (ts, цај)',
          'Ж (zh, жкола) dan Џ (j, џај)',
          'Х (h, хкола) dan Ќ (ky, ќај)',
        ],
        correctIndex: 0,
        explanation:
          'ISO "š" = ASCII "sh" = Sirilik Ш (bunyi "sy"), dan ISO "č" = ASCII "ch" = Sirilik Ч (bunyi "c" seperti "cari").',
      },
    ],
  },

  // =========================================================================
  // MODULE 2 — SAPAAN & KESOPANAN
  // =========================================================================
  {
    id: 'm2',
    number: 2,
    shortTitle: 'Sapaan & Kesopanan',
    title: 'Sapaan, Kesopanan & Perkenalan Diri',
    subtitle:
      'Kesan pertama yang hangat membuka banyak pintu di Makedonia: kuasai sapaan harian, batas sopan Вие vs akrab Ти (dengan jembatan budaya Bali), serta cara memperkenalkan dirimu.',
    estimatedTime: '45–60 menit',
    heroImage: './images/m2-greetings.jpg',
    heroCaption: 'Warga lokal saling menyapa ramah di kedai kopi sudut kota',
    theme: MODULE_THEMES[2],
    skillsGained: [
      'Menyapa sesuai waktu hari (pagi, siang, malam, berpisah) dengan natural',
      'Mengucapkan terima kasih, sama-sama, tolong, dan maaf dengan tingkat sopan yang pas',
      'Memilih bentuk sopan Вие vs akrab Ти selaras analogi Alus/Kepara Bali & Anda/kamu Indonesia',
      'Memperkenalkan nama, kabar, asal dari Indonesia/Bali, dan kewarganegaraan (M/F)',
      'Menjalin obrolan pertama dengan tetangga, rekan kerja, atau penjaga toko tanpa canggung',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // m2-l1
      // ---------------------------------------------------------------------
      {
        id: 'm2-l1',
        title: 'Sapaan Harian, Terima Kasih & Maaf',
        duration: '15 menit',
        summary:
          'Hafalkan sapaan yang benar-benar hidup di jalanan Makedonia — dari masuk toko roti pagi hari hingga meminta maaf dengan ramah di dalam bus.',
        keyTakeaways: [
          'Добар ден (selamat siang/sore) adalah sapaan paling aman dan sopan untuk hampir semua situasi sepanjang hari.',
          'Gunakan Благодарам di situasi formal/sopan dan Фала kepada teman sebaya atau pelayan santai.',
          'Извинете (permisi / maaf formal) dan Повелете (silakan!) adalah dua frasa ajaib yang paling sering terdengar di kasir.',
        ],
        sections: [
          {
            heading: 'Sapaan Sesuai Waktu Hari & Saat Berpisah',
            paragraphs: [
              'Di Makedonia, masuk ke toko kecil, apotek, atau lift tanpa menyapa sering terasa dingin. Satu kata sapaan yang tepat langsung mengubah sikap penjaga toko menjadi jauh lebih hangat dan sabar membantumu.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Fonetik (Tekanan)', 'Arti & Kapan Dipakai'],
              rows: [
                ['Добро утро', 'Dobro utro', 'DO-bro U-tro', 'Selamat pagi (± s.d. pukul 10.00)'],
                ['Добар ден', 'Dobar den', 'DO-bar den', 'Selamat siang/sore (sapaan paling aman!)'],
                ['Добра вечер', 'Dobra vecher', 'DO-bra VE-cer', 'Selamat petang / malam (mulai senja)'],
                ['Добра ноќ', 'Dobra nokj', 'DO-bra noky', 'Selamat tidur / malam (saat berpisah tidur)'],
                ['Здраво', 'Zdravo', 'ZDRA-vo', 'Halo / Hai (santai & universal)'],
                ['Чао', 'Chao', 'CA-o', 'Hai / Dadah (akrab, antar teman)'],
                ['Довидување', 'Doviduvanje', 'do-vi-DU-va-nye', 'Sampai jumpa (sopan / resmi)'],
                ['Пријатно', 'Prijatno', 'PRI-yat-no', 'Sampai jumpa santai / selamat menikmati makanan!'],
              ],
            },
          },
          {
            heading: '4 Kata Ajaib Kesopanan Sehari-hari',
            paragraphs: [
              'Keempat ungkapan ini bekerja layaknya pelumas sosial di pasar, bank, maupun kantor. Perhatikan bahwa banyak frasa memiliki pasangan akrab (Ти) dan sopan (Вие).',
            ],
            cards: [
              {
                title: 'Благодарам / Фала',
                badge: 'Terima Kasih',
                metric: 'bla-GO-da-ram · FA-la',
                points: [
                  'Благодарам — formal & sopan (bos, bank, lansia, dokter).',
                  'Фала — santai & akrab (teman, kios, kafe anak muda).',
                  'Фала многу (FA-la MNO-gu) — terima kasih banyak!',
                ],
              },
              {
                title: 'Молам / Нема на што',
                badge: 'Sama-sama',
                metric: 'MO-lam · NE-ma na syto',
                points: [
                  'Молам — sama-sama / "ya, silakan?" saat menerima ucapan terima kasih.',
                  'Нема на што — tidak apa-apa / sama-sama (hangat & natural).',
                  'Ве молам (sopan) / Те молам (akrab) = tolong / please!',
                ],
              },
              {
                title: 'Повелете',
                badge: 'Silakan!',
                metric: 'po-VE-le-te',
                points: [
                  'Diucapkan pelayan saat menyerahkan kopi, tiket, atau kembalian.',
                  'Juga dipakai tuan rumah saat mempersilakanmu duduk atau makan.',
                  'Bentuk akrabnya: Повели (po-VE-li).',
                ],
              },
              {
                title: 'Извинете / Извини',
                badge: 'Maaf / Permisi',
                metric: 'iz-VI-ne-te · iz-VI-ni',
                points: [
                  'Извинете — sopan, dipakai untuk menyapa orang asing atau melewati kerumunan.',
                  'Извини — akrab, untuk teman atau adik.',
                  'Простете (PROS-te-te) — mohon maaf yang lebih mendalam.',
                ],
              },
            ],
          },
          {
            heading: 'Beda Halus: "Permisi" vs "Maaf" dalam Situasi Nyata',
            paragraphs: [
              'Sama seperti Bahasa Indonesia, satu kata Извинете mencakup dua fungsi penting: meminta perhatian sebelum bertanya dan meminta maaf setelah melakukan kesalahan kecil.',
            ],
            callout: {
              variant: 'example',
              title: 'Dua Pemakaian Извинете',
              body: '(1) Saat ingin bertanya arah di jalan: "Извинете, каде е банката?" (Permisi, di mana banknya?). (2) Saat tidak sengaja menyenggol bahu di bus: "Извинете!" (Maaf ya!). Tambahkan sedikit senyum dan anggukan ringan.',
            },
          },
          {
            heading: 'Skrip Mini: 10 Detik Pertama di Toko Roti (Пекара)',
            paragraphs: [
              'Coba bacakan dialog singkat ini keras-keras. Semua frasanya langsung siap kamu pakai di pagi pertamamu!',
            ],
            callout: {
              variant: 'script',
              title: 'Dialog Pagi di Пекара',
              body: 'Kamu: Добро утро! (DO-bro U-tro!) — Selamat pagi!\nPenjual: Добро утро, повелете! (DO-bro U-tro, po-VE-le-te!) — Selamat pagi, silakan!\nKamu: Еден ѓеврек, ве молам. (E-den GYEV-rek, ve MO-lam.) — Satu gjevrek, tolong.\nPenjual: Повелете. (po-VE-le-te.) — Silakan, ini.\nKamu: Благодарам! Пријатно! (bla-GO-da-ram! PRI-yat-no!) — Terima kasih! Semoga harimu menyenangkan!\nPenjual: Молам, пријатно! (MO-lam, PRI-yat-no!) — Sama-sama, sampai jumpa!',
            },
          },
          {
            heading: '4 Kebiasaan Sapaan agar Cepat Disukai Warga Lokal',
            steps: [
              {
                step: 1,
                title: 'Sapa Dulu Saat Masuk Ruangan Kecil',
                detail: 'Ucapkan Добар ден! begitu pintu apotek, kantor pos, atau toko kelontong terbuka.',
              },
              {
                step: 2,
                title: 'Jangan Lupa "Ве молам" Setelah Meminta',
                detail: 'Menambahkan Ве молам di akhir kalimat langsung mengubah perintah pendek menjadi permintaan yang halus.',
              },
              {
                step: 3,
                title: 'Gunakan "Пријатно!" Saat Berpisah di Siang Hari',
                detail: 'Di Makedonia, Пријатно bukan hanya "selamat makan", tetapi juga ucapan pamit hangat setelah belanja atau rapat.',
              },
              {
                step: 4,
                title: 'Jaga Kontak Mata & Suara Jelas',
                detail: 'Tidak perlu membungkuk terlalu dalam; tatapan ramah dan suara tenang sudah mencerminkan hormat.',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m2-l2
      // ---------------------------------------------------------------------
      {
        id: 'm2-l2',
        title: 'Sopan Вие vs Akrab Ти & Analogi Alus/Kapara Bali',
        duration: '15 menit',
        summary:
          'Pahami kapan harus memakai Вие (sopan / jamak) dan kapan aman beralih ke Ти (akrab) — konsep yang langsung terasa familier bagi penutur Indonesia dan Bali.',
        keyTakeaways: [
          'Вие dipakai untuk orang yang lebih tua, orang asing, atasan, petugas resmi, dan juga berarti "kalian" (lebih dari satu orang).',
          'Ти dipakai untuk teman sebaya, keluarga dekat, anak-anak, dan sesama rekan muda yang sudah sepakat akrab.',
          'Jika ragu, selalu mulai dari Вие — jauh lebih aman dan dihormati daripada terlalu cepat memakai Ти.',
        ],
        sections: [
          {
            heading: 'Dua Wajah Kata "Kamu": Ти vs Вие',
            paragraphs: [
              'Tidak seperti bahasa Inggris yang hanya punya satu kata "you", bahasa Makedonia membedakan secara tegas antara kata sapaan akrab (Ти) dan kata sapaan sopan/resmi (Вие). Hebatnya, pemilihan Ти atau Вие juga mengubah bentuk kata kerja dan kata sopan di dalam kalimat.',
            ],
            table: {
              headers: ['Situasi / Ungkapan', 'Akrab (Ти · kamu)', 'Sopan / Jamak (Вие · Anda / Bapak / Ibu)'],
              rows: [
                ['Kata ganti', 'ти (ti · ti)', 'вие (vie · VI-e)'],
                ['Apa kabar?', 'Како си? (KA-ko si?)', 'Како сте? (KA-ko ste?)'],
                ['Siapa namamu?', 'Како се викаш? (KA-ko se VI-kasy?)', 'Како се викате? (KA-ko se VI-ka-te?)'],
                ['Dari mana asalmu?', 'Од каде си? (od KA-de si?)', 'Од каде сте? (od KA-de ste?)'],
                ['Tolong / Please', 'те молам (te MO-lam)', 'ве молам (ve MO-lam)'],
                ['Maaf / Permisi', 'извини (iz-VI-ni)', 'извинете (iz-VI-ne-te)'],
                ['Silakan!', 'повели (po-VE-li)', 'повелете (po-VE-le-te)'],
                ['Kamu bicara Makedonia?', 'Зборуваш ли македонски?', 'Зборувате ли македонски?'],
              ],
            },
          },
          {
            heading: 'Jembatan Budaya Bali: Alus vs Kepara',
            paragraphs: [
              'Bagi teman-teman dari Bali dan Indonesia, perubahan tingkat tutur seperti ini sama sekali bukan hal asing — bahkan kamu punya intuisi sosial yang jauh lebih peka dibanding banyak penutur Barat!',
            ],
            callout: {
              variant: 'bali',
              title: 'Paralel Rasa Bahasa: Bali (Alus vs Kepara) ↔ Makedonia (Вие vs Ти)',
              body: 'Di Bali Selatan, kita terbiasa menyesuaikan rasa bahasa: menyapa orang yang lebih tua atau tamu dengan ragam hormat/halus (seperti mengucapkan "Rahajeng semeng", "Punapi gatra?", "Matur suksma", "Ampura", dan merujuk diri dengan "tiang"), berbeda dari obrolan santai sehari-hari (Kepara) bersama teman karib. Di Makedonia, logikanya sama persis! Вие membawa rasa hormat seperti Alus/Anda-Bapak-Ibu ("Благодарам", "Извинете", "Како сте?"), sedangkan Ти hangat dan setara seperti Kepara/kamu ("Фала", "Извини", "Како си?"). Bedanya, di Makedonia perubahannya jauh lebih ringkas: cukup satu tingkat sopan (Вие) dan satu tingkat akrab (Ти)!',
            },
          },
          {
            heading: 'Panduan Cepat: Kapan Wajib Вие, Kapan Aman Ти?',
            cards: [
              {
                title: 'Wajib Вие',
                badge: 'Sopan / Resmi',
                metric: 'Anda · Bapak · Ibu',
                points: [
                  'Petugas bandara, polisi, imigrasi, teller bank, dokter, apoteker.',
                  'Tetangga yang lebih tua, pemilik apartemen (газда), guru, atasan kerja.',
                  'Orang asing di jalan atau saat berbicara kepada lebih dari satu orang ("kalian").',
                ],
              },
              {
                title: 'Masa Transisi',
                badge: 'Dengarkan Dulu',
                metric: 'Mulai Вие → Tunggu!',
                points: [
                  'Rekan kerja seumuran pada hari pertama: mulai dengan Вие.',
                  'Jika ia membalas dengan "Може на ти" (kita bisa akrab pakai Ти) atau langsung akrab, barulah ikuti.',
                  'Untuk atasan yang jauh lebih tua, tetaplah di Вие sampai ia sendiri mengajak.',
                ],
              },
              {
                title: 'Aman Memakai Ти',
                badge: 'Akrab',
                metric: 'Kamu · Aku',
                points: [
                  'Teman dekat, sesama mahasiswa muda, saudara, atau pasangan.',
                  'Anak-anak kecil.',
                  'Suasana santai di kafe setelah berkenalan cukup dekat.',
                ],
              },
            ],
          },
          {
            heading: 'Kesalahan Klasik Pemula: Mencampur Ти dan Вие',
            paragraphs: [
              'Jangan kaget kalau di bulan pertama kamu keceplosan berkata "Извини, како сте?"! Warga lokal biasanya paham dan justru tersenyum menghargai usahamu belajar.',
            ],
            callout: {
              variant: 'warning',
              title: 'Jaga Konsistensi Satu Kalimat',
              body: 'Hindari mencampur akhiran akrab dan sopan dalam satu napas (misalnya *"Извини, ве молам"*). Hafalkan sebagai paket berpasangan: paket Sopan = (Вие · сте · ве молам · извинете · повелете), paket Akrab = (Ти · си · те молам · извини · повели).',
            },
          },
          {
            heading: 'Lab Interaktif: Pilih Register Sapaan yang Tepat',
            paragraphs: [
              'Uji intuisimu pada lima situasi nyata — bos, tetangga tua, teman sebaya, kasir pasar, dan petugas bank — dan lihat perbandingan paralelnya dengan Indonesia & Bali.',
            ],
            labId: 'greeting-register-lab',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m2-l3
      // ---------------------------------------------------------------------
      {
        id: 'm2-l3',
        title: 'Memperkenalkan Diri, Asal & Kewarganegaraan',
        duration: '15 menit',
        summary:
          'Rangkai perkenalan lengkap yang membuatmu langsung nyambung: menyebut nama, asal dari Indonesia atau Bali, pekerjaan, serta fakta seru bahwa kamu sedang belajar bahasa Makedonia.',
        keyTakeaways: [
          'Gunakan "Јас се викам..." (nama saya...) dan "Мило ми е" (senang bertemu denganmu) untuk membuka percakapan.',
          'Kewarganegaraan mengikuti gender penutur: Индонезиец (pria) / Индонезијка (wanita), Балиец (pria) / Балијка (wanita).',
          'Menambahkan "Учам македонски" (saya sedang belajar Makedonia) hampir selalu memicu senyum dan bantuan ekstra dari warga lokal.',
        ],
        sections: [
          {
            heading: 'Tulang Punggung Perkenalan: Nama & Kabar',
            paragraphs: [
              'Secara harfiah, "Јас се викам..." berarti "saya memanggil diri saya...". Karena akhiran kata kerja -ам sudah menunjukkan "saya", kata јас boleh dihilangkan saat berbicara cepat — sama seperti di percakapan santai Bahasa Indonesia.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Fonetik', 'Arti Bahasa Indonesia'],
              rows: [
                ['Како се викате?', 'Kako se vikate?', 'KA-ko se VI-ka-te?', 'Siapa nama Anda? (sopan)'],
                ['Како се викаш?', 'Kako se vikash?', 'KA-ko se VI-kasy?', 'Siapa namamu? (akrab)'],
                ['Јас се викам...', 'Jas se vikam...', 'yas se VI-kam...', 'Nama saya...'],
                ['Мило ми е!', 'Milo mi e!', 'MI-lo mi e!', 'Senang bertemu denganmu!'],
                ['Добро сум, благодарам.', 'Dobro sum, blagodaram.', 'DO-bro sum, bla-GO-da-ram.', 'Saya baik-baik saja, terima kasih.'],
                ['А вие? / А ти?', 'A vie? / A ti?', 'a VI-e? / a ti?', 'Kalau Anda? / Kalau kamu?'],
              ],
            },
          },
          {
            heading: 'Menyebut Asal: Indonesia, Bali & Kewarganegaraan',
            paragraphs: [
              'Di Makedonia, orang hampir selalu penasaran dari mana asalmu karena pendatang Indonesia masih tergolong unik. Bersiaplah mendapat banyak pertanyaan ramah tentang Bali, pulau tropis, dan makanan kita!',
            ],
            bullets: [
              {
                label: 'Јас сум од Индонезија (yas sum od in-do-NE-zi-ya)',
                detail: 'Saya berasal dari Indonesia.',
              },
              {
                label: 'Јас сум од Бали (yas sum od BA-li)',
                detail: 'Saya berasal dari Bali. (Banyak warga lokal langsung tahu nama Bali!)',
              },
              {
                label: 'Индонезиец (M) · Индонезијка (F)',
                detail: 'Orang Indonesia: in-do-NE-zi-ets (laki-laki) / in-do-NE-ziy-ka (perempuan).',
              },
              {
                label: 'Балиец (M) · Балијка (F)',
                detail: 'Orang Bali: BA-li-ets (laki-laki) / BA-liy-ka (perempuan).',
              },
              {
                label: 'Македонец (M) · Македонка (F)',
                detail: 'Orang Makedonia: ma-KE-do-nets (laki-laki) / ma-KE-don-ka (perempuan).',
              },
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Tidak Perlu Kata "Adalah", Tetapi Wajib "Сум"!',
              body: 'Dalam Bahasa Indonesia kita boleh bilang "Saya dari Bali" tanpa kata kerja. Di bahasa Makedonia, kata сум (sum = adalah/berada) wajib ada: "Јас сум од Бали", bukan *"Јас од Бали"*. Kita akan mengulasnya lebih dalam di Modul 5.',
            },
          },
          {
            heading: 'Tinggal, Bekerja & Bahasa yang Kamu Kuasai',
            paragraphs: [
              'Tambahkan satu-dua kalimat ini supaya perkenalanmu terdengar utuh dan membantu lawan bicara menyesuaikan kecepatan bicara mereka.',
            ],
            table: {
              headers: ['Kalimat Sirilik', 'Latin', 'Fonetik', 'Arti'],
              rows: [
                ['Живеам во Скопје.', 'Zhiveam vo Skopje.', 'ZHI-ve-am vo SKOP-ye.', 'Saya tinggal di Skopje.'],
                ['Работам тука.', 'Rabotam tuka.', 'RA-bo-tam TU-ka.', 'Saya bekerja di sini.'],
                ['Зборувам индонезиски.', 'Zboruvam indoneziski.', 'ZBO-ru-vam in-do-NE-zis-ki.', 'Saya bicara bahasa Indonesia.'],
                ['Зборувам малку македонски.', 'Zboruvam malku makedonski.', 'ZBO-ru-vam MAL-ku ma-KE-don-ski.', 'Saya bicara sedikit bahasa Makedonia.'],
                ['Учам македонски.', 'Ucham makedonski.', 'U-cam ma-KE-don-ski.', 'Saya sedang belajar bahasa Makedonia.'],
                ['Зборувате ли англиски?', 'Zboruvate li angliski?', 'zbo-RU-va-te li AN-glis-ki?', 'Apakah Anda bisa bahasa Inggris?'],
              ],
            },
          },
          {
            heading: 'Skrip Lengkap: Berkenalan dengan Tetangga Baru',
            callout: {
              variant: 'script',
              title: 'Obrolan di Lorong Apartemen',
              body: 'Tetangga: Добар ден! Јас сум Елена. (DO-bar den! yas sum E-le-na.)\nKamu: Добар ден! Јас се викам Путу. Мило ми е! (DO-bar den! yas se VI-kam PU-tu. MI-lo mi e!)\nTetangga: Мило ми е, Путу! Од каде сте? (MI-lo mi e, PU-tu! od KA-de ste?)\nKamu: Јас сум од Индонезија, од Бали. Сега живеам во Скопје. (yas sum od in-do-NE-zi-ya, od BA-li. SE-ga ZHI-ve-am vo SKOP-ye.)\nTetangga: Леле, од Бали! Добредојдовте! (LE-le, od BA-li! do-bre-DOY-dov-te!)\nKamu: Благодарам! Учам македонски, зборувам само малку. (bla-GO-da-ram! U-cam ma-KE-don-ski, ZBO-ru-vam SA-mo MAL-ku.)',
            },
          },
          {
            heading: '4 Langkah Percakapan Perkenalan Tanpa Canggung',
            steps: [
              {
                step: 1,
                title: 'Buka dengan Sapaan Waktu + Senyum',
                detail: 'Добар ден! atau Здраво! tergantung usia lawan bicara.',
              },
              {
                step: 2,
                title: 'Sebutkan Nama dengan Jelas',
                detail: 'Јас се викам [namamu]. Tambahkan Мило ми е! setelah ia menyebut namanya.',
              },
              {
                step: 3,
                title: 'Bagikan Asalmu',
                detail: 'Јас сум од Индонезија (atau од Бали). Jangan heran kalau ia langsung bertanya tentang cuaca tropis!',
              },
              {
                step: 4,
                title: 'Pasang "Pengaman Kecepatan"',
                detail: 'Katakan "Учам македонски" — hampir semua orang otomatis memperlambat bicaranya.',
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm2-q1',
        moduleId: 'm2',
        scenario: 'Kamu memasuki sebuah apotek pada pukul 14.30 dan menyapa apoteker yang belum kamu kenal.',
        question: 'Sapaan mana yang paling tepat dan sopan?',
        options: ['Добро утро!', 'Чао!', 'Добра ноќ!', 'Добар ден!'],
        correctIndex: 3,
        explanation:
          'Добар ден (DO-bar den) adalah sapaan siang/sore yang paling aman dan sopan untuk orang yang belum kita kenal.',
      },
      {
        id: 'm2-q2',
        moduleId: 'm2',
        scenario: 'Kamu baru pertama kali berbicara dengan pemilik apartemen (газда) yang berusia sekitar 60 tahun.',
        question: 'Cara bertanya "Apa kabar?" yang paling tepat adalah…',
        options: ['Како си?', 'Како се викаш?', 'Како сте?', 'Од каде си?'],
        correctIndex: 2,
        explanation:
          'Untuk orang yang lebih tua atau situasi resmi, gunakan register sopan Вие → "Како сте?" (setara rasa Alus di Bali / Anda di Indonesia).',
      },
      {
        id: 'm2-q3',
        moduleId: 'm2',
        scenario: 'Pelayan kafe menyerahkan kopi pesananmu sambil tersenyum.',
        question: 'Kata apa yang kemungkinan besar diucapkan pelayan, dan apa artinya?',
        options: [
          'Извинете — Maaf, habis',
          'Повелете — Silakan, ini pesanan Anda',
          'Довидување — Sampai besok',
          'Добро сум — Saya baik-baik saja',
        ],
        correctIndex: 1,
        explanation:
          'Повелете (po-VE-le-te) adalah kata ajaib saat menyerahkan barang atau mempersilakan tamu duduk/makan.',
      },
      {
        id: 'm2-q4',
        moduleId: 'm2',
        scenario: 'Seorang teman dari Bali ingin menjelaskan fungsi Вие vs Ти kepada temannya.',
        question: 'Analogi budaya Bali mana yang paling akurat?',
        options: [
          'Вие mirip ragam hormat/Alus (seperti Rahajeng, Matur suksma, Ampura); Ти mirip ragam akrab Kepara.',
          'Вие hanya boleh dipakai untuk anak kecil; Ти hanya untuk pejabat.',
          'Tidak ada perbedaan tingkat tutur di Bali maupun di Makedonia.',
          'Вие selalu berarti "saya" dan Ти selalu berarti "mereka".',
        ],
        correctIndex: 0,
        explanation:
          'Вие dipakai untuk menghormati orang lebih tua/orang asing/resmi (analog Alus di Bali & Anda/Bapak/Ibu di Indonesia), sedangkan Ти akrab seperti Kepara.',
      },
      {
        id: 'm2-q5',
        moduleId: 'm2',
        scenario: 'Kamu tidak sengaja menyenggol bahu seorang ibu di dalam bus kota yang penuh.',
        question: 'Kalimat mana yang paling konsisten dan sopan?',
        options: [
          'Извини, те молам.',
          'Извинете, ве молам.',
          'Фала, повели.',
          'Извини, ве молам.',
        ],
        correctIndex: 1,
        explanation:
          'Paket sopan Вие harus konsisten: Извинете (maaf/permisi sopan) + ве молам (tolong sopan). Opsi D mencampur akrab dan sopan.',
      },
      {
        id: 'm2-q6',
        moduleId: 'm2',
        scenario: 'Seorang perempuan dari Jakarta ingin memperkenalkan kewarganegaraannya dalam bahasa Makedonia.',
        question: 'Kalimat mana yang tepat secara tata bahasa?',
        options: [
          'Јас сум Индонезиец.',
          'Јас од Индонезија.',
          'Јас се викам Индонезија.',
          'Јас сум Индонезијка.',
        ],
        correctIndex: 3,
        explanation:
          'Bentuk perempuan untuk orang Indonesia adalah Индонезијка (in-do-NE-ziy-ka), sedangkan pria adalah Индонезиец. Jangan lupa kata сум!',
      },
      {
        id: 'm2-q7',
        moduleId: 'm2',
        scenario: 'Kamu menerima bantuan besar dari petugas bank dan ingin berterima kasih secara resmi.',
        question: 'Pilihan ucapan terima kasih yang paling pantas adalah…',
        options: ['Благодарам многу!', 'Чао!', 'Молам!', 'Нема на што!'],
        correctIndex: 0,
        explanation:
          'Благодарам (bla-GO-da-ram) adalah ucapan terima kasih sopan/resmi. Молам dan Нема на што artinya "sama-sama".',
      },
      {
        id: 'm2-q8',
        moduleId: 'm2',
        scenario: 'Orang asing di kafe baru saja menyebut namanya dan bertanya tentang dirimu.',
        question: 'Bagaimana arti ungkapan "Мило ми е! Учам македонски."?',
        options: [
          'Permisi! Saya lapar.',
          'Sampai jumpa! Saya pulang ke Indonesia.',
          'Senang bertemu denganmu! Saya sedang belajar bahasa Makedonia.',
          'Tolong ulangi! Saya tidak dengar.',
        ],
        correctIndex: 2,
        explanation:
          'Мило ми е (MI-lo mi e) = senang bertemu denganmu; Учам македонски (U-cam ma-KE-don-ski) = saya sedang belajar bahasa Makedonia.',
      },
    ],
  },

  // =========================================================================
  // MODULE 3 — GENDER & ARTIKEL
  // =========================================================================
  {
    id: 'm3',
    number: 3,
    shortTitle: 'Gender & Artikel',
    title: 'Rahasia Gender, Artikel Akhir & Bentuk Jamak',
    subtitle:
      'Kuasai konsep tata bahasa yang paling berbeda dari Bahasa Indonesia — dan justru paling rapi di rumpun Slavia: 3 gender kata benda, artikel menempel di belakang (-от/-та/-то/-те), serta jamak.',
    estimatedTime: '50–65 menit',
    heroImage: './images/m3-grammar.jpg',
    heroCaption: 'Keluarga, rumah, dan benda sehari-hari — semuanya punya warna gender yang mudah ditebak',
    theme: MODULE_THEMES[3],
    skillsGained: [
      'Menebak gender kata benda (Maskulin, Feminin, Netral) langsung dari huruf terakhirnya',
      'Mengenali pengecualian utama seperti татко/дедо (M) dan ноќ/сол (F)',
      'Menempelkan artikel tertentu (-от/-та/-то/-те) dan dekat/jauh (-ов/-ва/-во vs -он/-на/-но)',
      'Membentuk kata jamak umum serta 6 jamak istimewa terpenting (дете→деца, човек→луѓе)',
      'Menyebut anggota keluarga dan benda rumah tangga lengkap dengan artikel yang tepat',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // m3-l1
      // ---------------------------------------------------------------------
      {
        id: 'm3-l1',
        title: 'Rahasia 3 Gender Kata Benda: Maskulin, Feminin & Netral',
        duration: '15 menit',
        summary:
          'Di bahasa Makedonia setiap kata benda memiliki salah satu dari tiga gender — tetapi untungnya 90% bisa langsung ditebak hanya dari satu huruf terakhirnya!',
        keyTakeaways: [
          'Berakhir konsonan → biasanya Maskulin (M); berakhir -а → biasanya Feminin (F); berakhir -о/-е → biasanya Netral (N).',
          'Gender memengaruhi artikel akhir (-от/-та/-то), angka 1–2 (еден/една/едно), dan kata sifat di depannya.',
          'Pengecualian kecil wajib diingat: татко/дедо/колега adalah Maskulin, sedangkan ноќ/сол/помош/крв adalah Feminin.',
        ],
        sections: [
          {
            heading: 'Tenang, Tidak Sesulit Bahasa Jerman!',
            paragraphs: [
              'Bahasa Indonesia tidak mengenal gender gramatikal: "buku", "meja", dan "air" diperlakukan sama. Awalnya mungkin terasa unik mendengar bahwa "kota" adalah maskulin (град), "rumah" adalah feminin (куќа), dan "kopi" adalah netral (кафе).',
              'Kabar baiknya: tidak seperti bahasa Jerman yang memaksamu menghafal gender satu per satu, di bahasa Makedonia cukup lirik huruf terakhir kata benda!',
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Mengapa Gender Penting bagi Orang Indonesia?',
              body: 'Gender di sini bukan soal "benda punya sifat pria/wanita", melainkan sistem pencocokan bunyi seperti pasangan warna baju: kalau kata bendanya berkode biru (M), angka 1 ("еден") dan kata sifat ("добар") ikut memakai kode biru.',
            },
          },
          {
            heading: 'Peta Warna 3 Gender Makedonia',
            cards: [
              {
                title: 'Maskulin (M)',
                badge: 'Biru · -от',
                metric: 'Berakhir konsonan',
                points: [
                  'Hampir semua kata yang berujung konsonan (д, б, н, р, л, к, т, dll.).',
                  'Contoh: град (kota), леб (roti), ден (hari), телефон (telepon).',
                  'Pasangan "satu": еден (еден леб = satu roti).',
                ],
              },
              {
                title: 'Feminin (F)',
                badge: 'Merah Muda · -та',
                metric: 'Berakhir -а',
                points: [
                  'Hampir semua kata yang berujung vokal -а.',
                  'Contoh: куќа (rumah), вода (air), маса (meja), книга (buku).',
                  'Pasangan "satu": една (една вода = satu air).',
                ],
              },
              {
                title: 'Netral (N)',
                badge: 'Hijau · -то',
                metric: 'Berakhir -о / -е',
                points: [
                  'Hampir semua kata yang berujung -о atau -е.',
                  'Contoh: кафе (kopi), село (desa), млеко (susu), име (nama).',
                  'Pasangan "satu": едно (едно кафе = satu kopi).',
                ],
              },
            ],
          },
          {
            heading: 'Tabel Latihan: Tebak Gender dari Huruf Terakhir',
            table: {
              headers: ['Sirilik', 'Latin & Fonetik', 'Huruf Akhir', 'Gender', 'Arti'],
              rows: [
                ['пазар', 'pazar · PA-zar', '-р (konsonan)', 'M', 'pasar'],
                ['клуч', 'kluch · kluc', '-ч (konsonan)', 'M', 'kunci'],
                ['автобус', 'avtobus · av-to-BUS', '-с (konsonan)', 'M', 'bus'],
                ['мајка', 'majka · MAY-ka', '-а', 'F', 'ibu'],
                ['аптека', 'apteka · AP-te-ka', '-а', 'F', 'apotek'],
                ['улица', 'ulica · U-li-tsa', '-а', 'F', 'jalan'],
                ['писмо', 'pismo · PIS-mo', '-о', 'N', 'surat'],
                ['јајце', 'jajce · YAY-tse', '-е', 'N', 'telur'],
                ['море', 'more · MO-re', '-е', 'N', 'laut'],
                ['срце', 'srce · SR-tse', '-е', 'N', 'hati / jantung'],
              ],
            },
          },
          {
            heading: 'Pengecualian Penting yang Wajib Kamu Tandai',
            paragraphs: [
              'Hanya ada dua kelompok kecil yang menipu mata — tetapi mudah dipahami karena logis.',
            ],
            callout: {
              variant: 'warning',
              title: '2 Jebakan Gender Paling Sering Muncul',
              body: 'Amati baik-baik dua daftar pendek ini:',
              bullets: [
                'Maskulin berujung -о atau -а (karena tokoh laki-laki!): татко (ayah), дедо (kakek), колега (rekan pria). Kata sifatnya tetap Maskulin: добар татко (ayah yang baik).',
                'Feminin berujung konsonan (hafalkan beberapa kata inti): ноќ (malam), сол (garam), помош (bantuan), есен (musim gugur), љубов (cinta), крв (darah), радост (kegembiraan), болест (penyakit).',
              ],
            },
          },
          {
            heading: '3 Langkah Menentukan Gender dalam 2 Detik',
            steps: [
              {
                step: 1,
                title: 'Cek Apakah Merujuk ke Orang Laki-laki',
                detail: 'Татко, дедо, чичко (paman), колега (pria) selalu Maskulin walau berakhir -о atau -а.',
              },
              {
                step: 2,
                title: 'Cek Daftar Kecil Feminin Berkonsonan',
                detail: 'Khususnya ноќ (malam), сол (garam), помош (bantuan), dan kata abstrak berakhiran -ост (радост, болест).',
              },
              {
                step: 3,
                title: 'Terapkan Rumus Huruf Akhir',
                detail: 'Selain dua hal di atas: konsonan = M, -а = F, -о/-е = N. Beres!',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m3-l2
      // ---------------------------------------------------------------------
      {
        id: 'm3-l2',
        title: 'Artikel Akhir -от / -та / -то / -те + -ов / -он',
        duration: '18 menit',
        summary:
          'Bahasa Makedonia tidak menaruh "the" di depan kata benda — ia menempelkan artikelnya langsung di belakang kata benda, sekaligus punya artikel khusus untuk "ini (dekat)" dan "itu (jauh)".',
        keyTakeaways: [
          'Berbeda dari bahasa Inggris ("the city"), artikel tertentu Makedonia menempel di akhir kata: град → градот (kota itu/tersebut).',
          'Akhiran artikel mengikuti bunyi terakhir kata: konsonan → -от, -а/F konsonan → -та, -о/-е → -то, jamak → -те (atau -та untuk jamak netral berujung -а).',
          'Tambahkan -ов/-ва/-во untuk "ini (dekat)" dan -он/-на/-но untuk "itu (jauh)"!',
        ],
        sections: [
          {
            heading: 'Kontras Tajam dengan Bahasa Indonesia & Bahasa Bali',
            paragraphs: [
              'Di Bahasa Indonesia, kita meletakkan kata penunjuk terpisah di belakang kata benda: "kota itu", "rumah ini", "kopi tersebut". Bahasa Makedonia juga menaruhnya di belakang — bedanya, artikel itu langsung dilem menyatu menjadi satu kata!',
            ],
            callout: {
              variant: 'bali',
              title: 'Bandingkan: Bahasa Indonesia, Bali & Makedonia',
              body: 'Dalam Bahasa Indonesia kita bilang "rumah ini / rumah itu", dan dalam Bahasa Bali Sopan (Alus) kita menyebut "umah niki / umah nika" (atau akrab "ene / ento") sebagai kata terpisah. Nah, bayangkan kalau kata "niki" dan "nika" ditempel langsung di ekor kata benda — itulah persis cara kerja artikel Makedonia! куќа-та (rumah itu/tersebut), куќа-ва (rumah ini/dekat), dan куќа-на (rumah itu/jauh di sana).',
            },
          },
          {
            heading: 'Artikel Tertentu (-от / -та / -то / -те) — "The / Tersebut"',
            paragraphs: [
              'Gunakan artikel tertentu saat benda itu sudah jelas atau baru saja disebut. Perhatikan aturan bunyi penting pada татко dan ноќ: artikel selalu menyesuaikan bunyi akhir kata!',
            ],
            table: {
              headers: ['Kata Dasar', 'Gender', 'Dengan Artikel', 'Fonetik Baru', 'Arti'],
              rows: [
                ['град', 'M', 'градот', 'GRA-dot', 'kota itu / tersebut'],
                ['леб', 'M', 'лебот', 'LE-bot', 'roti itu / tersebut'],
                ['куќа', 'F', 'куќата', 'KU-kya-ta', 'rumah itu / tersebut'],
                ['вода', 'F', 'водата', 'VO-da-ta', 'air itu / tersebut'],
                ['село', 'N', 'селото', 'SE-lo-to', 'desa itu / tersebut'],
                ['кафе', 'N', 'кафето', 'KA-fe-to', 'kopi itu / tersebut'],
                ['татко*', 'M (berujung -о)', 'таткото', 'TAT-ko-to', 'ayah itu (pakai -то krn -о!)'],
                ['ноќ*', 'F (konsonan)', 'ноќта', 'NOKY-ta', 'malam itu (tetap -та!)'],
                ['градови', 'PL (-и)', 'градовите', 'gra-DO-vi-te', 'kota-kota itu'],
                ['села', 'PL (-а)', 'селата', 'SE-la-ta', 'desa-desa itu (-та krn -а!)'],
              ],
            },
          },
          {
            heading: 'Tiga Nuansa Jarak: -от (Netral), -ов (Ini/Dekat), -он (Itu/Jauh)',
            paragraphs: [
              'Inilah fitur ekspresif khas Makedonia yang sangat disukai warga lokal saat menunjuk barang di pasar atau mengobrol santai.',
            ],
            table: {
              headers: ['Gender / Akhir', 'Tertentu ("the")', 'Dekat ("ini")', 'Jauh ("itu di sana")'],
              rows: [
                ['M (konsonan) · град', 'градот (GRA-dot)', 'градов (GRA-dov)', 'градон (GRA-don)'],
                ['F (-а) · куќа', 'куќата (KU-kya-ta)', 'куќава (KU-kya-va)', 'куќана (KU-kya-na)'],
                ['N (-о/-е) · кафе', 'кафето (KA-fe-to)', 'кафево (KA-fe-vo)', 'кафено (KA-fe-no)'],
                ['PL (-и) · клучеви', 'клучевите', 'клучевиве', 'клучевине'],
                ['PL (-а) · деца', 'децата (DE-tsa-ta)', 'децава (DE-tsa-va)', 'децана (DE-tsa-na)'],
              ],
            },
            callout: {
              variant: 'example',
              title: 'Contoh Nyata di Kafe Skopje',
              body: 'Sambil mengangkat cangkir di depanmu: "Кафево е многу добро!" (KA-fe-vo e MNO-gu DO-bro!) = Kopi INI enak sekali! Menunjuk gedung di seberang jalan: "Зградана е банка." (ZGRA-da-na e BAN-ka.) = Gedung di SANA itu bank.',
            },
          },
          {
            heading: 'Catatan Bunyi: Huruf Dobel -тт- Melebur & Tekanan Bergeser',
            bullets: [
              {
                label: 'Kata Feminin berakhiran -ст tidak jadi -стта',
                detail: 'Huruf t ganda melebur menjadi satu: младост + та = младоста (masa muda itu), болест + та = болеста (penyakit itu), радост + та = радоста.',
              },
              {
                label: 'Tekanan suku kata selalu melangkah ke posisi ke-3 dari belakang',
                detail: 'продавница (pro-DAV-ni-tsa) → продавницата (pro-dav-NI-tsa-ta). Работа (RA-bo-ta) → работата (ra-BO-ta-ta).',
              },
              {
                label: 'Bila ada kata sifat di depan kata benda, artikel PINDAH ke kata sifat!',
                detail: 'Bukan *"нов градот"*, melainkan "новиот град" (kota yang baru itu). Kita akan mempraktikkannya di Modul 8!',
              },
            ],
          },
          {
            heading: 'Lab Interaktif: Rakit Gender & Artikel Secara Langsung',
            paragraphs: [
              'Pilih benda sehari-hari, lihat kode warnanya, lalu klik bergantian tombol -от (tertentu), -ов (ini/dekat), dan -он (itu/jauh) untuk melihat perubahan kalimat instan.',
            ],
            labId: 'gender-article-builder',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m3-l3
      // ---------------------------------------------------------------------
      {
        id: 'm3-l3',
        title: 'Bentuk Jamak, Keluarga & Benda Sehari-hari',
        duration: '15 menit',
        summary:
          'Ubah kata benda tunggal menjadi jamak tanpa pusing, kuasai 6 kata jamak istimewa berfrekuensi tinggi, dan hafalkan kosakata keluarga serta benda rumah yang paling akrab.',
        keyTakeaways: [
          'Pola jamak tercepat: M bersuku kata banyak → -и, M 1 suku kata → -ови/-еви, F -а → -и, N -о → -а, N -е → -иња.',
          'Enam kata jamak istimewa paling sering muncul: дете→деца, човек→луѓе, брат→браќа, око→очи, рака→раце, нога→нозе.',
          'Kata "пари" (uang) selalu berbentuk jamak di bahasa Makedonia, sehingga artikelnya парите!',
        ],
        sections: [
          {
            heading: '5 Pola Utama Membentuk Jamak',
            paragraphs: [
              'Tidak seperti Bahasa Indonesia yang cukup mengulang kata ("rumah-rumah"), bahasa Makedonia mengganti akhiran kata benda. Cukup kenali lima pola berikut untuk menangani sebagian besar kosakata harian.',
            ],
            table: {
              headers: ['Gender & Tipe', 'Akhiran Jamak', 'Tunggal → Jamak', 'Dengan Artikel Jamak'],
              rows: [
                ['M (1 suku kata)', '-ови / -еви', 'град → градови · клуч → клучеви', 'градовите · клучевите'],
                ['M (2+ suku kata)', '-и', 'пријател → пријатели · телефон → телефони', 'пријателите · телефоните'],
                ['F (berujung -а)', '-и', 'маса → маси · книга → книги · улица → улици', 'масите · книгите · улиците'],
                ['N (berujung -о)', '-а', 'село → села · писмо → писма', 'селата · писмата'],
                ['N (berujung -е)', '-иња', 'кафе → кафиња · име → имиња', 'кафињата · имињата'],
              ],
            },
          },
          {
            heading: '6 Kata Jamak Istimewa yang Wajib Masuk Ingatan',
            paragraphs: [
              'Enam kata ini terlalu sering muncul untuk dilewatkan. Semuanya dipakai dalam percakapan keluarga, belanja, dan keluhan kesehatan.',
            ],
            cards: [
              {
                title: 'дете → деца',
                badge: 'Anak',
                metric: 'DE-te → DE-tsa',
                points: ['Artikel: детето (anak itu) → децата (anak-anak itu).'],
              },
              {
                title: 'човек → луѓе',
                badge: 'Orang',
                metric: 'CO-vek → LU-gye',
                points: ['Artikel: човекот (orang itu) → луѓето (orang-orang itu).'],
              },
              {
                title: 'брат → браќа',
                badge: 'Saudara Laki-laki',
                metric: 'brat → BRA-kya',
                points: ['Perubahan konsonan т → ќ! Artikel: братот → браќата.'],
              },
              {
                title: 'око → очи',
                badge: 'Mata',
                metric: 'O-ko → O-ci',
                points: ['Dua mata: очи; artikel: очите (mata itu).'],
              },
              {
                title: 'рака → раце',
                badge: 'Tangan',
                metric: 'RA-ka → RA-tse',
                points: ['Artikel: раката → рацете (tangan-tangan itu).'],
              },
              {
                title: 'нога → нозе',
                badge: 'Kaki',
                metric: 'NO-ga → NO-ze',
                points: ['Artikel: ногата → нозете (kaki-kaki itu).'],
              },
            ],
          },
          {
            heading: 'Kosakata Keluarga Inti (Lengkap Gender, Artikel & Jamak)',
            table: {
              headers: ['Sirilik', 'Latin & Fonetik', 'Gender', 'Artikel', 'Jamak', 'Arti'],
              rows: [
                ['мајка', 'majka · MAY-ka', 'F', 'мајката', 'мајки', 'ibu'],
                ['татко', 'tatko · TAT-ko', 'M*', 'таткото', 'татковци', 'ayah'],
                ['сестра', 'sestra · SES-tra', 'F', 'сестрата', 'сестри', 'saudara perempuan'],
                ['брат', 'brat · brat', 'M', 'братот', 'браќа', 'saudara laki-laki'],
                ['жена', 'zhena · ZHE-na', 'F', 'жената', 'жени', 'istri / wanita'],
                ['маж', 'mazh · mazh', 'M', 'мажот', 'мажи', 'suami / pria'],
                ['син', 'sin · sin', 'M', 'синот', 'синови', 'anak laki-laki'],
                ['ќерка', 'kjerka · KYER-ka', 'F', 'ќерката', 'ќерки', 'anak perempuan'],
                ['баба', 'baba · BA-ba', 'F', 'бабата', 'баби', 'nenek'],
                ['дедо', 'dedo · DE-do', 'M*', 'дедото', 'дедовци', 'kakek'],
              ],
            },
          },
          {
            heading: 'Benda Sehari-hari & Peringatan Khusus Kata "Пари"',
            bullets: [
              {
                label: 'клуч (M) → клучевите (kunci-kunci itu)',
                detail: 'Contoh: Каде се клучевите? (KA-de se klu-CE-vi-te?) = Di mana kuncinya?',
              },
              {
                label: 'чаша (F) → чашата (gelas itu) · маса (F) → масата (meja itu)',
                detail: 'Чашата е на масата. (CA-sya-ta e na MA-sa-ta.) = Gelas itu ada di atas meja.',
              },
              {
                label: 'телефон (M) → телефонот · книга (F) → книгата',
                detail: 'Каде ми е телефонот? (KA-de mi e te-le-FO-not?) = Di mana HP saya?',
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Аwas! "Пари" (Uang) Selalu Jamak!',
              body: 'Dalam Bahasa Indonesia "uang" diperlakukan tunggal, tetapi di bahasa Makedonia пари (PA-ri) adalah kata benda pluralia tantum — selalu jamak! Jadi bilang "парите се тука" (uangnya ada di sini — pakai се, bukan е!), sama seperti очила (kacamata → очилата се на масата).',
            },
          },
          {
            heading: 'Skrip Hangat: Menceritakan Keluarga',
            callout: {
              variant: 'script',
              title: 'Obrolan Santai Saat Minum Kopi',
              body: 'Teman: Имаш ли голема фамилија? (I-masy li GO-le-ma fa-MI-li-ya?) — Apakah keluargamu besar?\nKamu: Да, имам мајка, татко, еден брат и една сестра. (da, I-mam MAY-ka, TAT-ko, E-den brat i ED-na SES-tra.)\nTeman: Убаво! Живеат во Индонезија? (U-ba-vo! zhi-VE-at vo in-do-NE-zi-ya?)\nKamu: Да, сите живеат во Бали! (da, SI-te zhi-VE-at vo BA-li!)',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm3-q1',
        moduleId: 'm3',
        scenario: 'Kamu menunjuk ayahmu di foto dan ingin menyebut "ayah itu" (dengan artikel tertentu).',
        question: 'Bentuk artikel dan gender manakah yang benar untuk kata татко?',
        options: [
          'Maskulin — таткото',
          'Feminin — таткота',
          'Netral — таткотот',
          'Jamak — таткоте',
        ],
        correctIndex: 0,
        explanation:
          'Secara gender tata bahasa, татко adalah Maskulin (добар татко), tetapi karena berakhiran vokal -о, artikel yang menempel mengikuti bunyi akhirnya yaitu -то → таткото!',
      },
      {
        id: 'm3-q2',
        moduleId: 'm3',
        scenario: 'Kamu menemukan kata ноќ (malam) dan сол (garam) yang keduanya berakhir konsonan.',
        question: 'Bagaimana bentuk tertentu ("malam itu" & "garam itu") yang tepat?',
        options: [
          'ноќот dan солот',
          'ноќто dan солто',
          'ноќте dan солте',
          'ноќта dan солта',
        ],
        correctIndex: 3,
        explanation:
          'Ноќ dan сол termasuk pengecualian Feminin berakhiran konsonan, sehingga artikel tertentu keduanya tetap -та → ноќта dan солта.',
      },
      {
        id: 'm3-q3',
        moduleId: 'm3',
        scenario: 'Di desa (село) kamu berkata "desa itu sangat tenang".',
        question: 'Bentuk kata benda berartikel manakah yang benar?',
        options: ['селот', 'селата', 'селото', 'селоте'],
        correctIndex: 2,
        explanation:
          'Село berakhir -о sehingga bergender Netral dan mendapat artikel -то → селото (SE-lo-to).',
      },
      {
        id: 'm3-q4',
        moduleId: 'm3',
        scenario: 'Kamu sedang memegang secangkir kopi di tanganmu dan memujinya, berbeda dari cangkir jauh di meja kasir.',
        question: 'Artikel mana yang berarti "kopi ini (dekat dengan saya)"?',
        options: ['кафено', 'кафето', 'кафево', 'кафеот'],
        correctIndex: 2,
        explanation:
          'Akhiran -во (-ов/-ва/-во) menandai benda DEKAT ("ini") untuk Netral → кафево (kopi ini). -но menandai benda jauh ("itu di sana"), dan -то netral ("tersebut").',
      },
      {
        id: 'm3-q5',
        moduleId: 'm3',
        scenario: 'Di kedai kopi, kamu memesan dua atau beberapa cangkir kopi (кафе).',
        question: 'Bentuk jamak mana yang benar untuk kata кафе?',
        options: ['кафеи', 'кафиња', 'кафеови', 'кафа'],
        correctIndex: 1,
        explanation:
          'Kata benda Netral berujung -е umumnya membentuk jamak dengan akhiran -иња → кафе → кафиња (dan berartikel кафињата).',
      },
      {
        id: 'm3-q6',
        moduleId: 'm3',
        scenario: 'Seorang tetangga bertanya tentang anak-anakmu di taman.',
        question: 'Apa bentuk jamak istimewa dari дете (anak) dan човек (orang)?',
        options: [
          'деца dan луѓе',
          'дети dan човеци',
          'детиња dan човеки',
          'децови dan луѓи',
        ],
        correctIndex: 0,
        explanation:
          'Dua jamak istimewa terpenting di bahasa Makedonia: дете → деца (DE-tsa, anak-anak) dan човек → луѓе (LU-gye, orang-orang).',
      },
      {
        id: 'm3-q7',
        moduleId: 'm3',
        scenario: 'Kamu mencari uangmu di atas meja lalu ingin berkata "Uangnya ada di sini."',
        question: 'Kalimat manakah yang tepat secara tata bahasa?',
        options: [
          'Парот е тука.',
          'Парата е тука.',
          'Парито е тука.',
          'Парите се тука.',
        ],
        correctIndex: 3,
        explanation:
          'Kata пари (uang) selalu berbentuk jamak (PL), sehingga mendapat artikel -те dan kata kerja jamak се → "Парите се тука."',
      },
      {
        id: 'm3-q8',
        moduleId: 'm3',
        scenario: 'Kamu menunjuk sebuah toko (продавница) yang baru saja kita bahas.',
        question: 'Bagaimana penulisan dan tekanan suara yang tepat untuk "toko itu"?',
        options: [
          'продавницаот · PRO-dav-ni-tsa-ot',
          'продавницата · pro-dav-NI-tsa-ta',
          'продавницато · pro-DAV-ni-tsa-to',
          'продавниците · pro-dav-NI-tsi-te',
        ],
        correctIndex: 1,
        explanation:
          'Продавница (F) mendapat -та → продавницата (5 suku kata). Tekanan bergeser ke suku ke-3 dari belakang: pro-dav-NI-tsa-ta!',
      },
    ],
  },

  // =========================================================================
  // MODULE 4 — ANGKA, DENAR & WAKTU
  // =========================================================================
  {
    id: 'm4',
    number: 4,
    shortTitle: 'Angka, Denar & Waktu',
    title: 'Angka, Harga Denar, Pasar & Waktu',
    subtitle:
      'Siap bertransaksi dan membuat janji temu dengan percaya diri: kuasai angka 0–1.000.000, aturan gender 1 & 2, pembayaran Denar tunai/kartu, serta cara membaca jam, hari, dan tanggal.',
    estimatedTime: '50–65 menit',
    heroImage: './images/m4-numbers.jpg',
    heroCaption: 'Suasana kios buah di pasar tradisional (пазар) dengan transaksi Denar harian',
    theme: MODULE_THEMES[4],
    skillsGained: [
      'Menyebut angka 0 sampai 1.000.000 serta menggabungkan puluhan/ratusan dengan kata "и"',
      'Memakai gender angka 1 (еден/една/едно) dan 2 (два/две) dengan akurat saat memesan',
      'Menanyakan harga (Колку чини? / Колку чинат?) dan membayar tunai (во готово) atau kartu (со картичка)',
      'Membaca jam (tepat, setengah, kurang seperempat), 7 hari, 12 bulan, dan jadwal 24 jam',
      'Menentukan atau menggeser janji temu secara jelas dan sopan',
    ],
    lessons: [
      // ---------------------------------------------------------------------
      // m4-l1
      // ---------------------------------------------------------------------
      {
        id: 'm4-l1',
        title: 'Angka 0–1.000.000 & Gender еден/една/едно, два/две',
        duration: '18 menit',
        summary:
          'Angka adalah senjata bertahan hidup nomor satu di negeri baru. Pelajari pola rapi 0–20, puluhan, ratusan, ribuan, dan trik gender angka 1 dan 2.',
        keyTakeaways: [
          'Angka belasan (11–19) selalu berakhiran -наесет; puluhan digabung dengan satuan memakai kata "и" (mis. дваесет и пет = 25).',
          'Angka 1 berubah menurut gender: еден (M), една (F), едно (N). Angka 2 berubah menjadi два (M) atau две (F/N).',
          'Perhatikan ejaan khusus: 16 = шеснаесет (tanpa т), 90 = деведесет, 200 = двесте, dan 1.000.000 = еден милион (mi-li-ON).',
        ],
        sections: [
          {
            heading: 'Pondasi Emas: Angka 0–20',
            paragraphs: [
              'Begitu kamu menguasai 0 sampai 20, hampir semua angka lain di bahasa Makedonia tinggal dirakit seperti kepingan Lego.',
            ],
            table: {
              headers: ['Angka', 'Sirilik', 'Latin', 'Fonetik (Tekanan)'],
              rows: [
                ['0', 'нула', 'nula', 'NU-la'],
                ['1', 'еден / една / едно', 'eden / edna / edno', 'E-den / ED-na / ED-no'],
                ['2', 'два / две', 'dva / dve', 'dva / dve'],
                ['3', 'три', 'tri', 'tri'],
                ['4', 'четири', 'chetiri', 'CE-ti-ri'],
                ['5', 'пет', 'pet', 'pet'],
                ['6', 'шест', 'shest', 'syest'],
                ['7', 'седум', 'sedum', 'SE-dum'],
                ['8', 'осум', 'osum', 'O-sum'],
                ['9', 'девет', 'devet', 'DE-vet'],
                ['10', 'десет', 'deset', 'DE-set'],
                ['11', 'единаесет', 'edinaeset', 'e-di-NA-e-set'],
                ['12', 'дванаесет', 'dvanaeset', 'dva-NA-e-set'],
                ['13', 'тринаесет', 'trinaeset', 'tri-NA-e-set'],
                ['14', 'четиринаесет', 'chetirinaeset', 'ce-ti-ri-NA-e-set'],
                ['15', 'петнаесет', 'petnaeset', 'pet-NA-e-set'],
                ['16', 'шеснаесет', 'shesnaeset', 'syes-NA-e-set'],
                ['17', 'седумнаесет', 'sedumnaeset', 'se-dum-NA-e-set'],
                ['18', 'осумнаесет', 'osumnaeset', 'o-sum-NA-e-set'],
                ['19', 'деветнаесет', 'devetnaeset', 'de-vet-NA-e-set'],
                ['20', 'дваесет', 'dvaeset', 'DVA-e-set'],
              ],
            },
          },
          {
            heading: 'Puluhan, Ratusan, Ribuan hingga Juta',
            paragraphs: [
              'Kata penghubung "и" (dan) selalu diletakkan sebelum angka terakhir (satuan atau belasan). Contoh: 25 = дваесет и пет, 150 = сто и педесет, 1.240 = илјада двесте и четириесет.',
            ],
            table: {
              headers: ['Nilai', 'Sirilik', 'Latin', 'Fonetik'],
              rows: [
                ['30 · 40 · 50', 'триесет · четириесет · педесет', 'trieset · chetirieset · pedeset', 'TRI-e-set · ce-ti-RI-e-set · PE-de-set'],
                ['60 · 70 · 80', 'шеесет · седумдесет · осумдесет', 'sheeset · sedumdeset · osumdeset', 'SYE-e-set · se-DUM-de-set · o-SUM-de-set'],
                ['90', 'деведесет', 'devedeset', 'de-VE-de-set'],
                ['100 · 200 · 300', 'сто · двесте · триста', 'sto · dveste · trista', 'sto · DVE-ste · TRI-sta'],
                ['400 · 500 · 600', 'четиристотини · петстотини · шестстотини', 'chetiristotini · petstotini · sheststotini', 'ce-ti-ri-STO-ti-ni · pet-STO-ti-ni · syest-STO-ti-ni'],
                ['700 · 800 · 900', 'седумстотини · осумстотини · деветстотини', 'sedumstotini · osumstotini · devetstotini', 'se-dum-STO-ti-ni · o-sum-STO-ti-ni · de-vet-STO-ti-ni'],
                ['1.000 · 2.000', 'илјада · две илјади', 'iljada · dve iljadi', 'IL-ya-da · dve IL-ya-di'],
                ['1.000.000', 'еден милион', 'eden milion', 'E-den mi-li-ON'],
              ],
            },
          },
          {
            heading: 'Rahasia Gender Angka 1 & 2',
            paragraphs: [
              'Hanya angka 1 dan 2 yang perlu menyesuaikan gender benda yang dihitung — angka 3 ke atas tidak berubah gender!',
            ],
            cards: [
              {
                title: 'Maskulin (M)',
                badge: 'Biru',
                metric: 'еден · два',
                points: [
                  'еден денар (1 Denar), еден леб (1 roti), еден ден (1 hari).',
                  'два денара (2 Denar), два леба (2 roti).',
                  'Khusus laki-laki: двајца пријатели (2 teman pria).',
                ],
              },
              {
                title: 'Feminin (F)',
                badge: 'Merah Muda',
                metric: 'една · две',
                points: [
                  'една вода (1 air), една куќа (1 rumah), една илјада (1.000).',
                  'две води (2 air), две жени (2 wanita), две илјади (2.000).',
                ],
              },
              {
                title: 'Netral (N)',
                badge: 'Hijau',
                metric: 'едно · две',
                points: [
                  'едно кафе (1 kopi), едно пиво (1 bir), едно дете (1 anak).',
                  'две кафиња (2 kopi), две деца (2 anak).',
                ],
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Bonus Cerdas: Bentuk Hitungan Maskulin (-а)',
              body: 'Mungkin kamu mendengar penjual menyebut "сто денари" (100 Denar) tetapi "два денара" (2 Denar). Untuk benda maskulin tak bernyawa sesudah angka tertentu, bahasa Makedonia sering memakai akhiran -а (два денара, три дена, пет килограма), sedangkan bentuk jamak biasa (-и) juga sangat umum dan selalu dimengerti!',
            },
          },
          {
            heading: '4 Langkah Membaca Nominal Besar di Struk & Harga Sewa',
            steps: [
              {
                step: 1,
                title: 'Pisahkan Ribuan (илјада / илјади)',
                detail: 'Karena илјада bergender Feminin, 2.000 = две илјади (bukan *два илјади*). Contoh: 15.000 = петнаесет илјади.',
              },
              {
                step: 2,
                title: 'Bacakan Ratusannya',
                detail: 'Perhatikan 200 = двесте dan 300 = триста. Contoh: 15.200 = петнаесет илјади и двесте.',
              },
              {
                step: 3,
                title: 'Tambahkan "и" Sebelum Angka Terakhir',
                detail: '350 = триста и педесет; 1.480 = илјада четиристотини и осумдесет.',
              },
              {
                step: 4,
                title: 'Tutup dengan "денари" atau "евра"',
                detail: 'Sewa apartemen di Skopje sering disebut dalam евро (euro), sedangkan belanja harian selalu dalam денари (Denar)!',
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m4-l2
      // ---------------------------------------------------------------------
      {
        id: 'm4-l2',
        title: 'Harga Denar, Pembayaran Tunai/Kartu & Колку чини?',
        duration: '15 menit',
        summary:
          'Siap berbelanja tanpa salah paham di toko roti, supermarket, atau pasar: kuasai mata uang Denar (MKD), pertanyaan harga, serta kosakata tunai, kartu, uang kecil, dan struk.',
        keyTakeaways: [
          'Mata uang resmi Makedonia adalah Denar (MKD / ден.). Gunakan Колку чини? untuk 1 barang dan Колку чинат? untuk jamak.',
          'Tunai = во готово (vo GO-to-vo); kartu = со картичка (so KAR-tic-ka); uang kembalian = кусур (KU-sur).',
          'Di pasar tradisional (пазар) selalu bawa uang kecil (ситно), dan di toko resmi simpan struk fiskal (фискална сметка).',
        ],
        sections: [
          {
            heading: 'Mengenal Denar Makedonia (MKD / ден.)',
            paragraphs: [
              'Meskipun Makedonia bertetangga dengan negara pengguna Euro, mata uang resmi sehari-hari adalah Macedonian Denar (денар, disingkat ден. atau MKD). Jangan menukar uang sembarangan — gunakan bank atau tempat penukaran resmi (менувачница · me-nu-VAC-ni-tsa).',
              'Untuk memperkirakan kurs terbaru IDR ↔ MKD, selalu cek aplikasi kurs langsung sebelum berangkat. Tabel berikut hanya memberi gambaran urutan nominal Denar pada barang harian (harga nyata dapat berbeda menurut kota dan musim).',
            ],
            table: {
              headers: ['Barang Harian (Ilustrasi)', 'Perkiraan Nominal Denar', 'Cara Membaca Nominalnya'],
              rows: [
                ['ѓеврек (roti cincin wijen)', '≈ 25–40 ден.', 'дваесет и пет до четириесет денари'],
                ['бурек (seperempat loyang)', '≈ 70–100 ден.', 'седумдесет до сто денари'],
                ['кафе (di kafe biasa)', '≈ 60–120 ден.', 'шеесет до сто и дваесет денари'],
                ['леб (satu roti tawar lokal)', '≈ 35–55 ден.', 'триесет и пет до педесет и пет денари'],
                ['оброк (makan siang sederhana)', '≈ 250–500 ден.', 'двесте и педесет до петстотини денари'],
              ],
            },
            callout: {
              variant: 'indoBridge',
              title: 'Jangan Bingung: Tanda Koma vs Titik Harga',
              body: 'Sama seperti Indonesia, di Makedonia tanda koma (,) dipakai untuk desimal dan titik (.) untuk ribuan: 1.500,00 ден. artinya seribu lima ratus Denar!',
            },
          },
          {
            heading: 'Bertanya Harga: Колку чини? vs Колку чинат?',
            paragraphs: [
              'Pertanyaan ini adalah salah satu kalimat terpenting dalam seluruh perjalananmu. Perhatikan beda tunggal dan jamak yang super sederhana.',
            ],
            bullets: [
              {
                label: 'Колку чини? (KOL-ku CI-ni?) — Berapa harganya? (1 barang)',
                detail: 'Contoh: Колку чини кафето? (Berapa harga kopinya?) · Колку чини ова? (Berapa harga ini?).',
              },
              {
                label: 'Колку чинат? (KOL-ku CI-nat?) — Berapa harganya? (lebih dari 1 / jamak)',
                detail: 'Contoh: Колку чинат јаболката? (Berapa harga apel-apelnya?) · Колку чинат овие? (Berapa harga semua ini?).',
              },
              {
                label: 'Сметка, ве молам (SMET-ka, ve MO-lam) — Minta tagihan/nota, tolong.',
                detail: 'Kalimat wajib di akhir makan di restoran atau kafe!',
              },
            ],
            callout: {
              variant: 'bali',
              title: 'Paralel Pasar Bali ↔ Пазар Makedonia',
              body: 'Di pasar Bali kita ringan bertanya "Kuda ajine?" atau "Kuda niki?" (berapa ini?). Di пазар Makedonia padanan hangatnya adalah "Колку чини ова?" atau versi santai yang sering terdengar: "Колку е?" (KOL-ku e? = berapa ini?). Tersenyum dan menyebut harga jelas jauh lebih disukai daripada tawar-menawar terlalu keras untuk nominal kecil.',
            },
          },
          {
            heading: 'Kosakata Pembayaran di Kasir',
            cards: [
              {
                title: 'во готово',
                badge: 'Tunai',
                metric: 'vo GO-to-vo',
                points: ['Pembayaran uang kertas/koin.', 'Tanya: Може во готово? (Bisa tunai?)'],
              },
              {
                title: 'со картичка',
                badge: 'Kartu',
                metric: 'so KAR-tic-ka',
                points: ['Kartu debit/kredit (umum di supermarket & kafe kota).', 'Tanya: Може со картичка? (Bisa pakai kartu?)'],
              },
              {
                title: 'ситно · кусур',
                badge: 'Uang Kecil & Kembali',
                metric: 'SIT-no · KU-sur',
                points: ['ситно = uang pecahan kecil (sering diminta kasir).', 'кусур = uang kembalian. Повелете, вашиот кусур!'],
              },
              {
                title: 'фискална сметка',
                badge: 'Struk Resmi',
                metric: 'FIS-kal-na SMET-ka',
                points: ['Struk pajak resmi dari mesin kasir.', 'Simpan bila membeli barang elektronik atau pakaian yang mungkin ditukar.'],
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Bawa Pecahan Kecil di Пазар & Kios',
              body: 'Uang kertas 1.000 atau 2.000 ден. kadang sulit ditukar di kios roti atau lapak sayur pagi hari. Jika kasir bertanya "Имате ли ситно?" (Ada uang kecil?), ia tidak marah — ia hanya kehabisan kembalian!',
            },
          },
          {
            heading: 'Skrip Dialog Lengkap di Toko Kelontong',
            callout: {
              variant: 'script',
              title: 'Di Kasir Supermarket / Kios',
              body: 'Kamu: Извинете, колку чини ова? (iz-VI-ne-te, KOL-ku CI-ni O-va?) — Permisi, berapa harga ini?\nKasir: Осумдесет и пет денари. (o-SUM-de-set i pet DE-na-ri.) — 85 Denar.\nKamu: Може со картичка? (MO-zhe so KAR-tic-ka?) — Bisa pakai kartu?\nKasir: Секако! Повелете, вашата фискална сметка. (SE-ka-ko! po-VE-le-te, VA-sya-ta FIS-kal-na SMET-ka.) — Tentu! Silakan struk Anda.\nKamu: Благодарам, пријатно! (bla-GO-da-ram, PRI-yat-no!)',
            },
          },
          {
            heading: 'Lab Interaktif: Kalkulator Denar, Jam & Tantangan Pasar',
            paragraphs: [
              'Latih membaca nominal 0–9999 dalam bahasa Makedonia, putar jam interaktif, lalu selesaikan tiga tantangan belanja singkat!',
            ],
            labId: 'number-denar-market-lab',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // m4-l3
      // ---------------------------------------------------------------------
      {
        id: 'm4-l3',
        title: 'Membaca Jam, Hari, Tanggal & Janji Temu',
        duration: '15 menit',
        summary:
          'Jangan pernah datang terlambat atau salah hari kerja! Kuasai jam setengah dan kurang seperempat, hari dalam seminggu, 12 bulan, format tanggal Eropa, serta frasa janji temu.',
        keyTakeaways: [
          'Gunakan "и пол" untuk lewat 30 menit (3:30 = три и пол), dan "без петнаесет" / "петнаесет до..." untuk kurang 15 menit (3:45 = четири без петнаесет).',
          'Tambahkan kata depan "во" sebelum hari atau jam untuk menyatakan "pada": во понеделник (pada Senin), во осум часот (pada pukul 8).',
          'Perhatikan format tanggal Eropa (HH.BB.TTTT) dan jadwal bus/kereta 24 jam (misalnya 14:30)!',
        ],
        sections: [
          {
            heading: 'Membaca Jam: Колку е часот?',
            paragraphs: [
              'Perhatikan perbedaan kecil yang penting: "Колку е часот?" bertanya "jam berapa sekarang?", sedangkan "Во колку часот?" bertanya "pada jam berapa (acara/bus/janji)?".',
            ],
            table: {
              headers: ['Waktu', 'Bahasa Makedonia', 'Fonetik', 'Penjelasan'],
              rows: [
                ['08:00', 'осум часот', 'O-sum CA-sot', 'pukul delapan tepat'],
                ['03:15', 'три и петнаесет', 'tri i pet-NA-e-set', 'tiga lewat lima belas'],
                ['03:30', 'три и пол', 'tri i pol', 'tiga setengah (BUKAN "setengah empat"!)'],
                ['03:45', 'четири без петнаесет', 'CE-ti-ri bez pet-NA-e-set', 'empat kurang lima belas'],
                ['03:45 (alt)', 'петнаесет до четири', 'pet-NA-e-set do CE-ti-ri', 'lima belas menit menuju empat'],
                ['12:00 · 00:00', 'пладне · полноќ', 'PLAD-ne · POL-noky', 'tengah hari · tengah malam'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Jangan Terjebak "Setengah Empat"!',
              body: 'Dalam Bahasa Indonesia, 03:30 disebut "setengah empat" (mengacu ke jam 4). Di bahasa Makedonia justru sebaliknya: "три и пол" (tiga + setengah) = 03:30! Jadi selalu sebut jam yang SUDAH dilewati.',
            },
          },
          {
            heading: '7 Hari dalam Seminggu',
            paragraphs: [
              'Perhatikan ejaan Kamis — четврток memakai vokal tersembunyi "р" (CET-vr-tok, 3 suku kata!). Nama hari di bahasa Makedonia ditulis dengan huruf kecil.',
            ],
            table: {
              headers: ['Hari', 'Sirilik', 'Latin', 'Fonetik', 'Pemakaian "Pada..."'],
              rows: [
                ['Senin', 'понеделник', 'ponedelnik', 'po-NE-del-nik', 'во понеделник'],
                ['Selasa', 'вторник', 'vtornik', 'VTOR-nik', 'во вторник'],
                ['Rabu', 'среда', 'sreda', 'SRE-da', 'во среда'],
                ['Kamis', 'четврток', 'chetvrtok', 'CET-vr-tok', 'во четврток'],
                ['Jumat', 'петок', 'petok', 'PE-tok', 'во петок'],
                ['Sabtu', 'сабота', 'sabota', 'SA-bo-ta', 'во сабота'],
                ['Minggu', 'недела', 'nedela', 'NE-de-la', 'во недела'],
              ],
            },
          },
          {
            heading: '12 Bulan & Kata Waktu Relatif',
            paragraphs: [
              'Untungnya nama bulan hampir seluruhnya mirip istilah internasional sehingga sangat cepat diingat! Ingat: tekanan pada септ/окт/но/дек jatuh di suku pertama (SEP-tem-vri, OK-tom-vri, NO-em-vri, DE-kem-vri).',
            ],
            table: {
              headers: ['Bulan', 'Sirilik & Fonetik', 'Bulan', 'Sirilik & Fonetik'],
              rows: [
                ['Januari', 'јануари (ya-NU-a-ri)', 'Juli', 'јули (YU-li)'],
                ['Februari', 'февруари (fev-RU-a-ri)', 'Agustus', 'август (AV-gust)'],
                ['Maret', 'март (mart)', 'September', 'септември (SEP-tem-vri)'],
                ['April', 'април (AP-ril)', 'Oktober', 'октомври (OK-tom-vri)'],
                ['Mei', 'мај (may)', 'November', 'ноември (NO-em-vri)'],
                ['Juni', 'јуни (YU-ni)', 'Desember', 'декември (DE-kem-vri)'],
              ],
            },
            callout: {
              variant: 'tip',
              title: '5 Kata Waktu Harian & Satu Jebakan Khas!',
              body: 'завчера (ZAV-ce-ra = kemarin lusa / dua hari lalu), вчера (VCE-ra = kemarin), денес (DE-nes = hari ini), утре (U-tre = besok), задутре (ZA-du-tre = lusa / dua hari lagi). Untuk format tanggal resmi Eropa: 15.05.2026 = петнаесетти мај.',
            },
          },
          {
            heading: 'Skrip Janji Temu: Mengatur Pertemuan Tanpa Salah Jadwal',
            callout: {
              variant: 'script',
              title: 'Pesan Singkat / Telepon Mengatur Janji',
              body: 'Rekan: Во колку часот се гледаме утре? (vo KOL-ku CA-sot se GLE-da-me U-tre?) — Jam berapa kita ketemu besok?\nKamu: Може во десет и пол? (MO-zhe vo DE-set i pol?) — Bisa jam 10.30?\nRekan: Добро, во десет и пол пред банката! (DO-bro, vo DE-set i pol pred BAN-ka-ta!) — Oke, jam 10.30 di depan bank!\nKamu: Договорено! Ако доцнам, ќе ти пишам. (do-go-VO-re-no! A-ko DOTS-nam, kye ti PI-syam.) — Sepakat! Kalau terlambat, saya kabari.',
            },
          },
          {
            heading: 'Daftar Periksa Anti-Salah Jadwal',
            steps: [
              {
                step: 1,
                title: 'Cek Format 24 Jam di Tiket',
                detail: 'Jadwal bus/pesawat selalu memakai 14:30 atau 21:15 (bukan AM/PM).',
              },
              {
                step: 2,
                title: 'Konfirmasi "Денес / Утре" dan Nama Harinya',
                detail: 'Sebut dua-duanya agar aman: "утре, во среда" (besok, hari Rabu).',
              },
              {
                step: 3,
                title: 'Katakan "Доцнам пет минути" Bila Terlambat',
                detail: 'DOTS-nam pet MI-nu-ti = saya terlambat lima menit. Sederhana namun sangat profesional.',
              },
              {
                step: 4,
                title: 'Perhatikan Jam Buka Toko & Instansi',
                detail: 'Banyak bank dan kantor pemerintahan tutup lebih awal di akhir pekan atau buka pukul 08.00–16.00; selalu cek tanda работно време (jam kerja).',
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm4-q1',
        moduleId: 'm4',
        scenario: 'Kamu memesan satu kopi (кафе, N), satu botol air (вода, F), dan satu roti (леб, M) di kafe.',
        question: 'Kombinasi angka "satu" yang benar adalah…',
        options: [
          'еден кафе, еден вода, еден леб',
          'една кафе, едно вода, една леб',
          'едно кафе, еден вода, една леб',
          'едно кафе, една вода, еден леб',
        ],
        correctIndex: 3,
        explanation:
          'Кафе adalah Netral (едно), вода adalah Feminin (една), dan леб adalah Maskulin (еден).',
      },
      {
        id: 'm4-q2',
        moduleId: 'm4',
        scenario: 'Kasir di toko menyebut total harga: "двесте и педесет денари".',
        question: 'Berapa nominal Denar yang harus kamu bayar?',
        options: ['125 ден.', '215 ден.', '250 ден.', '520 ден.'],
        correctIndex: 2,
        explanation:
          'Двесте = 200, и = dan, педесет = 50 → 250 Denar!',
      },
      {
        id: 'm4-q3',
        moduleId: 'm4',
        scenario: 'Di pasar (пазар) kamu menunjuk beberapa buah apel sekaligus (јаболка, jamak) lalu menanyakan harganya.',
        question: 'Pertanyaan mana yang paling tepat?',
        options: [
          'Колку чинат јаболката?',
          'Колку е часот?',
          'Колку години имаш?',
          'Каде е јаболкото?',
        ],
        correctIndex: 0,
        explanation:
          'Untuk lebih dari satu barang (jamak), gunakan "Колку чинат...?" (KOL-ku CI-nat?).',
      },
      {
        id: 'm4-q4',
        moduleId: 'm4',
        scenario: 'Kamu tidak punya uang tunai dan ingin membayar belanjaan memakai kartu debit.',
        question: 'Apa pertanyaan yang tepat kepada kasir?',
        options: [
          'Може ли кусур?',
          'Може ли со картичка?',
          'Може ли ситно?',
          'Може ли во готово?',
        ],
        correctIndex: 1,
        explanation:
          'Со картичка = dengan kartu. Во готово = tunai, ситно = uang kecil, dan кусур = uang kembalian.',
      },
      {
        id: 'm4-q5',
        moduleId: 'm4',
        scenario: 'Seorang rekan kerja berkata: "Се гледаме во три и пол."',
        question: 'Pukul berapa kalian akan bertemu?',
        options: ['02:30', '03:15', '04:30', '03:30'],
        correctIndex: 3,
        explanation:
          'Di bahasa Makedonia "три и пол" artinya tiga ditambah setengah = 03:30 (berbeda dari "setengah empat" dalam Bahasa Indonesia).',
      },
      {
        id: 'm4-q6',
        moduleId: 'm4',
        scenario: 'Jadwal bus tertulis berangkat pukul 07:45.',
        question: 'Cara alami menyebut pukul 07:45 dalam bahasa Makedonia adalah…',
        options: [
          'седум без петнаесет',
          'осум без петнаесет',
          'осум и петнаесет',
          'седум и пол',
        ],
        correctIndex: 1,
        explanation:
          '07:45 adalah 15 menit sebelum jam 8 → "осум без петнаесет" (delapan kurang lima belas) atau "петнаесет до осум".',
      },
      {
        id: 'm4-q7',
        moduleId: 'm4',
        scenario: 'Hari ini Selasa (вторник), dan rapat dijadwalkan dua hari lagi.',
        question: 'Kata waktu dan nama hari apakah yang tepat untuk lusa tersebut?',
        options: [
          'задутре, во четврток',
          'завчера, во понеделник',
          'утре, во среда',
          'вчера, во петок',
        ],
        correctIndex: 0,
        explanation:
          'Задутре (ZA-du-tre) = lusa (dua hari lagi), dan dua hari setelah Selasa (вторник) adalah Kamis = четврток (CET-vr-tok).',
      },
      {
        id: 'm4-q8',
        moduleId: 'm4',
        scenario: 'Kamu diminta mengeja harga 2.090 Denar pada formulir sewa.',
        question: 'Manakah penulisan bahasa Makedonia yang benar?',
        options: [
          'два илјади и деветдесет денари',
          'две илјади и деведесет денари',
          'две илјада и деведесет денари',
          'двести и деведесет денари',
        ],
        correctIndex: 1,
        explanation:
          'Илјада (ribu) adalah Feminin, jadi 2.000 = две илјади! Dan ejaan baku 90 adalah деведесет (tanpa huruf т di tengah).',
      },
    ],
  },
];
