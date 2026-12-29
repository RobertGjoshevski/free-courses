import { CourseModule } from '../types/course';
import { MODULE_THEMES } from './vocabCategories';

export const MODULES_PART_3: CourseModule[] = [
  {
    id: 'm9',
    number: 9,
    shortTitle: 'Rumah & Belanja',
    title: 'Rumah, Sewa Apartemen & Belanja Cerdas',
    subtitle:
      'Kuasai kosakata sewa apartemen, tagihan bulanan (listrik, air, pemanas), hingga belanja segar di пазар dan supermarket dengan percaya diri.',
    estimatedTime: '65 menit',
    heroImage: './images/m9-home.jpg',
    heroCaption: 'Kehidupan sehari-hari di apartemen dan pasar tradisional Makedonia Utara',
    theme: MODULE_THEMES[9],
    skillsGained: [
      'Membaca iklan sewa dan menanyakan harga, deposit, serta perabot apartemen',
      'Memahami tagihan bulanan (струја, вода, парно, интернет) agar anggaran aman',
      'Menyebutkan berat, ukuran, kemasan, dan ukuran pakaian di пазар serta supermarket',
      'Berinteraksi sopan dengan pemilik rumah (газда) dan penjual pasar lokal',
    ],
    lessons: [
      {
        id: 'm9-l1',
        title: 'Mencari & Menyewa Apartemen (стан, кирија, договор, газда)',
        duration: '22 menit',
        summary:
          'Panduan praktis dari membaca iklan apartemen di Skopje atau Ohrid hingga menyepakati kontrak sewa (договор), deposit, dan serah terima kunci bersama pemilik rumah.',
        keyTakeaways: [
          'Selalu tanyakan apakah harga кирија sudah termasuk tagihan bulanan (со сметки) atau belum (без сметки).',
          'Kata benda hunian penting: стан (M), соба (F), куќа (F), кирија (F), договор (M), депозит (M), газда (M).',
          'Gunakan bentuk sopan Вие saat berbicara dengan pemilik rumah atau agen properti.',
        ],
        sections: [
          {
            heading: 'Kosakata Inti Pencarian Hunian',
            paragraphs: [
              'Begitu tiba dan menetap di Makedonia Utara, langkah besar pertama biasanya mencari tempat tinggal yang nyaman dan dekat jalur bus atau tempat kerja. Sebagian besar iklan di situs lokal atau grup media sosial menggunakan istilah Sirilik ringkas yang sangat mudah dikenali setelah Anda hafal tabel di bawah ini.',
              'Perhatikan gender setiap kata benda agar nanti Anda mudah memasangkannya dengan kata sifat (misalnya нов стан = apartemen baru, atau наместена соба = kamar berperabot).',
            ],
            table: {
              headers: ['Sirilik (Gender)', 'Latin', 'Pelafalan', 'Arti Bahasa Indonesia'],
              rows: [
                ['стан (M)', 'stan', 'stan', 'apartemen'],
                ['соба (F)', 'soba', 'SO-ba', 'kamar'],
                ['куќа (F)', 'kukja', 'KU-kya', 'rumah'],
                ['кирија (F)', 'kirija', 'KI-ri-ya', 'uang sewa bulanan'],
                ['депозит (M)', 'depozit', 'DE-po-zit', 'deposit / uang jaminan'],
                ['договор (M)', 'dogovor', 'DO-go-vor', 'kontrak / perjanjian'],
                ['газда (M) / газдарица (F)', 'gazda / gazdarica', 'GAZ-da / gaz-DA-ri-tsa', 'pemilik rumah (pria / wanita)'],
                ['клуч (M)', 'kluch', 'kluc', 'kunci'],
                ['лифт (M)', 'lift', 'lift', 'lift'],
                ['кат (M)', 'kat', 'kat', 'lantai (gedung)'],
              ],
            },
            callout: {
              variant: 'indoBridge',
              title: 'Jembatan Bahasa: "Lantai 1" di Eropa',
              body: 'Sama seperti di sebagian besar negara Eropa, lantai dasar disebut приземје (prizemje — pri-ZEM-ye), bukan lantai 1. Jadi прв кат (prv kat — prv kat) berarti satu lantai di atas permukaan tanah (setara lantai 2 di Indonesia). Selalu cek apakah gedungnya punya лифт (lift) sebelum membawa koper besar!',
            },
          },
          {
            heading: 'Kondisi Apartemen & Fitur Penting',
            paragraphs: [
              'Saat membaca iklan, Anda akan sering menemukan pasangan kata sifat yang menentukan kenyamanan harian, terutama ketika musim panas yang terik atau musim dingin bersalju tiba.',
            ],
            cards: [
              {
                title: 'Perabot & Status',
                badge: 'Wajib Dicek',
                points: [
                  'наместен (namesten — NA-mes-ten): sudah berperabot lengkap (furnished)',
                  'празен (prazen — PRA-zen): kosong tanpa perabot',
                  'реновиран (renoviran — re-NO-vi-ran): baru direnovasi',
                  'двособен стан (dvosoben stan — DVO-so-ben stan): apartemen 2 kamar (1 ruang tamu + 1 kamar tidur)',
                ],
                metric: 'Cek daftar perabot',
              },
              {
                title: 'Ruangan di Dalam',
                badge: 'Sehari-hari',
                points: [
                  'дневна соба (dnevna soba — DNEV-na SO-ba): ruang tamu/keluarga',
                  'спална соба (spalna soba — SPAL-na SO-ba): kamar tidur',
                  'кујна (kujna — KUY-na): dapur',
                  'бања (banja — BA-nya): kamar mandi',
                  'тераса / балкон (terasa / balkon): balkon',
                ],
                metric: '5 ruang utama',
              },
            ],
          },
          {
            heading: 'Langkah Aman Menyewa Apartemen',
            paragraphs: [
              'Agar proses sewa berjalan lancar dan hubungan dengan pemilik rumah tetap hangat, ikuti urutan sederhana ini saat menelepon atau melakukan survei lokasi.',
            ],
            steps: [
              {
                step: 1,
                title: 'Tanyakan ketersediaan & total biaya',
                detail:
                  'Katakan: "Добар ден, дали станот е слободен? Колку е киријата?" (Dobar den, dali stanot e sloboden? Kolku e kirijata? — Halo, apakah apartemennya masih kosong? Berapa sewanya?)',
                proTip: 'Langsung sambung dengan: "Дали се вклучени сметките?" (Apakah tagihan sudah termasuk?).',
              },
              {
                step: 2,
                title: 'Pastikan lokasi, pemanas, dan durasi sewa',
                detail:
                  'Tanyakan jenis pemanas ruangan karena biaya listrik dan pemanas sangat berbeda di musim dingin. Cek juga apakah pemilik bersedia membantu registrasi polisi (бел картон).',
              },
              {
                step: 3,
                title: 'Foto kondisi awal & baca договор sebelum bayar',
                detail:
                  'Periksa kunci, keran air, pemanas, dan meteran listrik bersama газда, lalu simpan bukti transfer atau kuitansi deposit.',
                proTip: 'Jangan pernah membayar deposit penuh sebelum melihat kondisi asli unit.',
              },
            ],
          },
          {
            heading: 'Contoh Percakapan dengan Pemilik Rumah (Газда)',
            callout: {
              variant: 'script',
              title: 'Dialog Survei Apartemen',
              body: 'Gunakan nada sopan dan bentuk Вие saat bertemu pemilik rumah untuk pertama kali.',
              bullets: [
                'Anda: Добар ден! Јас дојдов за станот. (Dobar den! Jas dojdov za stanot. — DO-bar den! yas DOY-dov za STA-not. = Selamat siang! Saya datang untuk melihat apartemennya.)',
                'Газда: Повелете, влезете! Станот е наместен и има лифт. (Povelete, vlezete! Stanot e namesten i ima lift. — po-VE-le-te, VLE-ze-te! = Silakan masuk! Apartemennya berperabot dan ada lift.)',
                'Anda: Колку е киријата месечно? Има ли депозит? (Kolku e kirijata mesechno? Ima li depozit? — KOL-ku e ki-RI-ya-ta ME-sec-no? I-ma li DE-po-zit? = Berapa sewanya per bulan? Apakah ada deposit?)',
                'Газда: Киријата е триста евра плус сметки. Депозитот е една кирија. (Kirijata e trista evra plus smetki. Depozitot e edna kirija. = Sewanya 300 euro ditambah tagihan. Depositnya sebesar satu bulan sewa.)',
                'Anda: Можеме ли да направиме договор и бел картон? (Mozheme li da napravime dogovor i bel karton? — MO-zhe-me li da na-PRA-vi-me DO-go-vor i bel kar-TON? = Bisakah kita membuat kontrak dan bel karton?)',
              ],
            },
          },
          {
            heading: 'Catatan Budaya & Tetangga',
            paragraphs: [
              'Sebagaimana kehidupan bermasyarakat yang akrab di Indonesia, menjaga ketenangan di gedung apartemen di Makedonia juga sangat dihargai—terutama jam istirahat siang dan malam (куќен ред — aturan gedung).',
            ],
            callout: {
              variant: 'bali',
              title: 'Paralel Bali: Kehangatan Tetangga & Rasa Hormat',
              body: 'Di Bali, suasana banjar membuat tetangga saling menyapa dan saling menjaga. Di kompleks apartemen Makedonia pun sama: menyapa tetangga lanjut usia di tangga atau lift dengan senyum dan "Добар ден!" (Dobar den!) memakai ragam sopan seperti alus ringan dalam pergaulan Bali akan langsung membangun kepercayaan dan mempermudah hidup Anda sebagai pendatang.',
            },
          },
        ],
      },
      {
        id: 'm9-l2',
        title: 'Tagihan Bulanan & Utilitas (струја, вода, парно, интернет, сметка)',
        duration: '20 menit',
        summary:
          'Pahami setiap jenis tagihan bulanan di Makedonia Utara, kapan dibayar, serta cara melaporkan kerusakan kecil seperti lampu mati atau air dingin ke pemilik rumah.',
        keyTakeaways: [
          'Empat tagihan utama rumah tangga: струја (listrik), вода (air), парно (pemanas sentral), интернет (internet).',
          'Kata сметка berarti "tagihan/nota", tetapi di bank juga berarti "rekening".',
          'Bentuk negasi не + има (нема) dan не работи sangat berguna untuk melaporkan fasilitas yang rusak.',
        ],
        sections: [
          {
            heading: 'Daftar Tagihan & Utilitas Wajib',
            paragraphs: [
              'Di Makedonia Utara, harga sewa apartemen hampir selalu dihitung terpisah dari utilitas (плус сметки). Memahami kosakata pada amplop tagihan bulanan membuat Anda bisa mengontrol pengeluaran sejak bulan pertama.',
            ],
            table: {
              headers: ['Sirilik (Gender)', 'Latin', 'Pelafalan', 'Arti & Catatan Praktis'],
              rows: [
                ['сметка (F) / сметки (PL)', 'smetka / smetki', 'SMET-ka / SMET-ki', 'tagihan / nota (jamak: tagihan-tagihan)'],
                ['струја (F)', 'struja', 'STRU-ya', 'listrik (biasanya dari EVN)'],
                ['вода (F)', 'voda', 'VO-da', 'air bersih (Vodovod)'],
                ['парно (N)', 'parno', 'PAR-no', 'pemanas ruangan sentral'],
                ['интернет (M)', 'internet', 'IN-ter-net', 'internet rumah / Wi-Fi'],
                ['ѓубре (N)', 'gjubre', 'GYU-bre', 'sampah (iuran kebersihan)'],
                ['греење (N)', 'greenje', 'GRE-e-nye', 'sistem pemanasan ruangan'],
                ['клима (F)', 'klima', 'KLI-ma', 'AC / pendingin & pemanas inverter'],
                ['бојлер (M)', 'bojler', 'BOY-ler', 'pemanas air mandi (water heater)'],
              ],
            },
          },
          {
            heading: 'Hati-Hati Kejutan Tagihan Musim Dingin!',
            paragraphs: [
              'Banyak pendatang dari negara tropis seperti Indonesia terkejut saat tagihan listrik bulan Desember atau Januari melonjak jauh dibanding bulan Juli. Di Skopje, pemanasan ruangan adalah pos biaya terbesar di musim dingin.',
            ],
            cards: [
              {
                title: 'Парно (Pemanas Sentral)',
                badge: 'Musim Dingin',
                points: [
                  'Banyak gedung di Skopje memakai sistem pemanas kota (парно).',
                  'Tagihan biasanya dibayar rutin per bulan atau selama musim pemanas.',
                  'Tanyakan ke газда: "Дали станот има парно?" (Apakah apartemennya punya pemanas sentral?)',
                ],
                metric: 'Hangat & stabil',
              },
              {
                title: 'Струја & Бојлер (Listrik)',
                badge: 'Tarif Murah',
                points: [
                  'Perhatikan тарифен ред: banyak rumah menyalakan бојлер atau mesin cuci pada malam hari saat tarif listrik lebih hemat.',
                  'Selalu matikan pemanas elektrik portabel saat meninggalkan apartemen.',
                  'Cek meteran awal (струјомер) di hari pertama masuk!',
                ],
                metric: 'Hemat daya',
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Jangan Abaikan Kata "Рок за плаќање"!',
              body: 'Di setiap lembar сметка terdapat tanggal jatuh tempo yang tertulis рок за плаќање (rok za plakjanje — rok za PLA-kya-nye). Bayarlah tepat waktu di loket bank, kantor pos (пошта), atau secara daring bersama газда (pemilik rumah) agar tidak terkena denda keterlambatan atau pemutusan layanan.',
            },
          },
          {
            heading: 'Melaporkan Masalah Rumah ke Газда',
            paragraphs: [
              'Tidak perlu menghafal kalimat teknis yang rumit. Cukup gabungkan "Нема..." (tidak ada...) atau "...не работи" (...tidak berfungsi) dengan kata benda fasilitas yang bermasalah.',
            ],
            bullets: [
              {
                label: 'Нема топла вода.',
                detail:
                  'Nema topla voda. (NE-ma TOP-la VO-da.) — Tidak ada air panas. (Cek saklar бојлер di dekat pintu kamar mandi terlebih dulu!)',
              },
              {
                label: 'Нема струја.',
                detail: 'Nema struja. (NE-ma STRU-ya.) — Listrik mati / padam.',
              },
              {
                label: 'Интернетот не работи.',
                detail: 'Internetot ne raboti. (in-TER-ne-tot ne RA-bo-ti.) — Internetnya tidak berfungsi.',
              },
              {
                label: 'Парното е ладно.',
                detail: 'Parnoto e ladno. (PAR-no-to e LAD-no.) — Pemanas sentralnya dingin.',
              },
              {
                label: 'Клучот е скршен.',
                detail: 'Kluchot e skrshen. (KLU-cot e SKR-syen.) — Kuncinya patah/rusak.',
              },
              {
                label: 'Каде е сметката за струја?',
                detail: 'Kade e smetkata za struja? (KA-de e SMET-ka-ta za STRU-ya?) — Di mana tagihan listriknya?',
              },
            ],
          },
          {
            heading: 'Satu Kata, Dua Arti Penting: Сметка',
            callout: {
              variant: 'tip',
              title: 'Trik Praktis agar Tidak Bingung',
              body: 'Kata сметка (smetka) muncul di hampir semua tempat: di restoran berarti "bon/nota bayar" (Сметката, ве молам!), di rumah berarti "tagihan bulanan" (сметка за вода = tagihan air), dan di bank berarti "rekening bank" (банковна сметка). Perhatikan konteks tempatnya agar langsung paham!',
            },
          },
        ],
      },
      {
        id: 'm9-l3',
        title: 'Belanja di Пазар & Supermarket (Berat, Ukuran, Kemasan & Pakaian)',
        duration: '23 menit',
        summary:
          'Belajar berbelanja buah, sayur, bahan makanan, dan pakaian layaknya warga lokal: meminta berat setengah kilo, memilih kemasan, hingga mencoba baju di kamar pas.',
        keyTakeaways: [
          'Ungkapan emas pasar: "Дајте ми..." (Berikan saya...) + jumlah + nama barang.',
          'Satuan wajib: кило (kg), пола кило (500 g), сто грама (100 g), литар (L), парче (buah/potong).',
          'Di supermarket, kantong belanja biasanya berbayar—siapkan tas kain sendiri dan kenali kata кеса (kantong).',
        ],
        sections: [
          {
            heading: 'Berat, Takaran & Kemasan Sehari-hari',
            paragraphs: [
              'Pasar tradisional (пазар — PA-zar), seperti Зелен пазар di Skopje, adalah tempat terbaik mendapatkan sayur dan buah segar dengan harga ramah. Karena sebagian pedagang senior lebih nyaman memakai bahasa Makedonia, menguasai satuan berat dan kemasan berikut akan membuat belanja Anda jauh lebih menyenangkan.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Pelafalan', 'Arti Bahasa Indonesia'],
              rows: [
                ['кило / килограм (N/M)', 'kilo / kilogram', 'KI-lo / KI-lo-gram', 'kilogram (1 kg)'],
                ['пола кило', 'pola kilo', 'PO-la KI-lo', 'setengah kilo (500 g)'],
                ['сто грама', 'sto grama', 'sto GRA-ma', 'seratus gram (100 g)'],
                ['литар (M)', 'litar', 'LI-tar', 'liter (1 L)'],
                ['парче (N)', 'parche', 'PAR-ce', 'buah / potong / biji'],
                ['шише (N)', 'shishe', 'SYI-sye', 'botol'],
                ['кутија (F)', 'kutija', 'KU-ti-ya', 'kotak / dus'],
                ['пакет (M)', 'paket', 'PA-ket', 'paket / bungkus'],
                ['тегла (F)', 'tegla', 'TEG-la', 'toples (mis. ајвар)'],
                ['кеса (F)', 'kesa', 'KE-sa', 'kantong belanja / plastik'],
              ],
            },
            callout: {
              variant: 'example',
              title: 'Rumus Cepat Menyebut Jumlah',
              body: 'Gunakan "Дајте ми..." (Dajte mi... — DAY-te mi... = Tolong beri saya...): "Дајте ми пола кило домати." (Beri saya setengah kilo tomat.) / "Две шишиња вода, ве молам." (Dua botol air, tolong.) / "Сакам едно парче сирење." (Saya mau satu potong keju.)',
            },
          },
          {
            heading: 'Belanja Pakaian & Menyebut Ukuran',
            paragraphs: [
              'Saat membeli baju harian atau perlengkapan musim dingin di toko dan mal, Anda akan sering mendengar pertanyaan soal ukuran (големина — go-LE-mi-na) dan warna.',
            ],
            cards: [
              {
                title: 'Jenis Pakaian Dasar',
                badge: 'Lemari',
                points: [
                  'маица (maica — MA-i-tsa): kaos',
                  'кошула (koshula — KO-syu-la): kemeja',
                  'панталони (pantaloni — pan-ta-LO-ni): celana panjang (PL)',
                  'јакна (jakna — YAK-na): jaket',
                  'чевли (chevli — CEV-li): sepatu (PL)',
                ],
                metric: 'Cek bentuk jamak',
              },
              {
                title: 'Ukuran & Kamar Pas',
                badge: 'Fitting',
                points: [
                  'мало / S (malo — MA-lo): kecil',
                  'средно / M (sredno — SRED-no): sedang',
                  'големо / L (golemo — GO-le-mo): besar',
                  'Може да пробам? (Mozhe da probam? — MO-zhe da PRO-bam?): Boleh saya coba?',
                  'Каде е кабината? (Kade e kabinata? — KA-de e ka-BI-na-ta?): Di mana kamar pas?',
                ],
                metric: 'S • M • L • XL',
              },
            ],
          },
          {
            heading: 'Kalimat Penyelamat di Kasir (Каса)',
            bullets: [
              {
                label: 'Колку чини ова?',
                detail: 'Kolku chini ova? (KOL-ku CI-ni O-va?) — Berapa harga ini?',
              },
              {
                label: 'Имате ли поголем / помал број?',
                detail: 'Imate li pogolem / pomal broj? (I-ma-te li PO-go-lem / PO-mal broy?) — Apakah ada ukuran lebih besar / lebih kecil?',
              },
              {
                label: 'Премногу е скапо. Може ли малку поевтино?',
                detail:
                  'Premnogu e skapo. Mozhe li malku poevtino? (PRE-mno-gu e SKA-po. MO-zhe li MAL-ku po-EV-ti-no?) — Terlalu mahal. Bisa sedikit lebih murah? (Cocok untuk pasar terbuka tertentu, namun bukan di supermarket harga tetap.)',
              },
              {
                label: 'Ми треба кеса, ве молам.',
                detail: 'Mi treba kesa, ve molam. (mi TRE-ba KE-sa, ve MO-lam.) — Saya perlu kantong belanja, tolong.',
              },
              {
                label: 'Може со картичка?',
                detail: 'Mozhe so kartichka? (MO-zhe so KAR-tic-ka?) — Bisa bayar pakai kartu? (Di пазар siapkan uang tunai Denar kecil!)',
              },
              {
                label: 'Фискална сметка, ве молам.',
                detail: 'Fiskalna smetka, ve molam. (FIS-kal-na SMET-ka, ve MO-lam.) — Nota/struk resmi, tolong.',
              },
            ],
            callout: {
              variant: 'bali',
              title: 'Paralel Bali: Suasana Pasar & Keramahan',
              body: 'Jika di Bali kita terbiasa bertanya "Kuda?" di pasar sambil tersenyum, di пазар Makedonia padanannya adalah "Колку чини?" (Kolku chini?). Pedagang lokal sangat senang kalau Anda menyapa "Добар ден!" dan menutup dengan "Благодарам!" atau "Фала!" (sehangat "suksma" di pasar Bali).',
            },
          },
          {
            heading: 'Latihan Interaktif: Simulasi Sewa & Belanja',
            paragraphs: [
              'Uji kemampuan Anda berbicara dengan pemilik apartemen (газда) dan berbelanja di пазар lewat simulasi percakapan interaktif berikut.',
            ],
            labId: 'home-shopping-roleplay',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm9-q1',
        moduleId: 'm9',
        scenario: 'Anda membaca iklan apartemen bertuliskan: "Наместен стан, 250 евра, без сметки".',
        question: 'Apa arti keterangan "без сметки" tersebut?',
        options: [
          'Apartemen tidak memiliki perabot',
          'Harga sewa belum termasuk tagihan listrik, air, dan utilitas lain',
          'Tidak diperlukan kontrak sewa',
          'Apartemen sudah termasuk pemanas dan internet gratis',
        ],
        correctIndex: 1,
        explanation:
          '"без сметки" (bez smetki) berarti "tanpa tagihan", sehingga tagihan listrik (струја), air (вода), pemanas (парно), dan internet dibayar terpisah.',
      },
      {
        id: 'm9-q2',
        moduleId: 'm9',
        question: 'Kalimat mana yang tepat untuk melaporkan bahwa internet apartemen Anda tidak berfungsi?',
        options: [
          'Интернетот не работи.',
          'Нема топла вода.',
          'Сметката за струја е тука.',
          'Станот е празен.',
        ],
        correctIndex: 0,
        explanation:
          '"Интернетот не работи." (Internetot ne raboti) berarti "Internetnya tidak berfungsi."',
      },
      {
        id: 'm9-q3',
        moduleId: 'm9',
        scenario: 'Di gedung apartemen Skopje tertulis apartemen ada di "прв кат".',
        question: 'Di mana posisi apartemen tersebut menurut hitungan umum di Indonesia?',
        options: [
          'Di basement / bawah tanah',
          'Di lantai dasar',
          'Satu tingkat di atas lantai dasar (setara lantai 2 Indonesia)',
          'Di lantai paling atas',
        ],
        correctIndex: 2,
        explanation:
          'Lantai dasar di Eropa disebut приземје (prizemje). Jadi прв кат (prv kat) berada satu tingkat di atas lantai dasar.',
      },
      {
        id: 'm9-q4',
        moduleId: 'm9',
        question: 'Istilah Makedonia untuk "pemanas ruangan sentral" adalah...',
        options: ['струја', 'вода', 'ѓубре', 'парно'],
        correctIndex: 3,
        explanation:
          'парно (parno, N) adalah sistem pemanas ruangan sentral yang sangat umum di apartemen Skopje selama musim dingin.',
      },
      {
        id: 'm9-q5',
        moduleId: 'm9',
        scenario: 'Anda ingin membeli 500 gram apel di Зелен пазар.',
        question: 'Kalimat mana yang paling natural untuk diucapkan kepada penjual?',
        options: [
          'Дајте ми пола кило јаболка, ве молам.',
          'Дајте ми сто грама јаболка.',
          'Имате ли парно?',
          'Каде е кабината?',
        ],
        correctIndex: 0,
        explanation:
          '"пола кило" (pola kilo) berarti setengah kilogram (500 gram). Jadi "Дајте ми пола кило јаболка, ве молам." artinya "Tolong beri saya setengah kilo apel."',
      },
      {
        id: 'm9-q6',
        moduleId: 'm9',
        question: 'Kata "тегла" paling tepat digunakan untuk membeli...',
        options: ['roti tawar', 'susu cair', 'selai atau ајвар dalam toples kaca', 'jaket musim dingin'],
        correctIndex: 2,
        explanation:
          'тегла (tegla, F) berarti toples kaca, umumnya dipakai untuk selai, madu, acar, atau ајвар.',
      },
      {
        id: 'm9-q7',
        moduleId: 'm9',
        scenario: 'Anda sedang mencoba jaket di toko pakaian dan ingin bertanya di mana kamar pas.',
        question: 'Kalimat mana yang Anda ucapkan?',
        options: [
          'Колку е киријата?',
          'Каде е кабината?',
          'Ми треба договор.',
          'Може ли со вода?',
        ],
        correctIndex: 1,
        explanation:
          '"Каде е кабината?" (Kade e kabinata?) berarti "Di mana ruang/kamar pas?". Untuk meminta izin mencoba, tambahkan "Може да пробам?".',
      },
      {
        id: 'm9-q8',
        moduleId: 'm9',
        question: 'Apa dua makna umum dari kata "сметка" tergantung tempatnya?',
        options: [
          'Kunci dan pintu',
          'Sewa dan kontrak',
          'Ukuran baju dan harga',
          'Tagihan/nota bayar (rumah/restoran) dan rekening (bank)',
        ],
        correctIndex: 3,
        explanation:
          'сметка (smetka) dapat berarti nota/tagihan bulanan maupun rekening bank (банковна сметка). Konteks tempat langsung memperjelas artinya.',
      },
    ],
  },
  {
    id: 'm10',
    number: 10,
    shortTitle: 'Kesehatan & Darurat',
    title: 'Kesehatan, Apotek & Situasi Darurat',
    subtitle:
      'Sampaikan bagian tubuh yang sakit, kebutuhan obat atau alergi kepada dokter dan apoteker, serta hafalkan nomor darurat 112, 192, 193, dan 194.',
    estimatedTime: '60 menit',
    heroImage: './images/m10-health.jpg',
    heroCaption: 'Layanan medis, apotek (аптека), dan keselamatan darurat di Makedonia Utara',
    theme: MODULE_THEMES[10],
    skillsGained: [
      'Menyebutkan 12+ bagian tubuh inti dan gejala sakit dengan pola Ме боли / Ме болат',
      'Berkomunikasi di dokter, klinik, dan аптека termasuk meminta obat tanpa resep dan menjelaskan alergi',
      'Mengingat nomor darurat Makedonia Utara: 112, 192, 193, dan 194',
      'Menggunakan kalimat mendesak secara tenang dan jelas dalam situasi darurat',
    ],
    lessons: [
      {
        id: 'm10-l1',
        title: 'Bagian Tubuh & Mengungkapkan Sakit (Ме боли...)',
        duration: '20 menit',
        summary:
          'Pelajari kosakata bagian tubuh utama dan cara menyusun kalimat paling vital saat tidak enak badan: perbedaan tunggal Ме боли dan jamak Ме болат.',
        keyTakeaways: [
          'Untuk satu bagian tubuh gunakan Ме боли (mis. Ме боли глава / стомак / грло).',
          'Untuk bagian tubuh berpasangan/jamak gunakan Ме болат (mis. Ме болат очите / нозете / забите).',
          'Gejala umum seperti demam, batuk, dan pusing memakai pola Имам... (Saya mengalami/punya...).',
        ],
        sections: [
          {
            heading: 'Peta Kosakata Bagian Tubuh Inti',
            paragraphs: [
              'Saat badan terasa tidak enak—apalagi di tengah musim dingin atau perubahan iklim dari Bali/Indonesia ke Eropa—mengetahui nama bagian tubuh dalam bahasa Makedonia akan langsung mempercepat bantuan medis maupun saran apoteker.',
            ],
            table: {
              headers: ['Sirilik (Gender)', 'Latin', 'Pelafalan', 'Arti', 'Bentuk Jamak'],
              rows: [
                ['глава (F)', 'glava', 'GLA-va', 'kepala', 'глави'],
                ['око (N)', 'oko', 'O-ko', 'mata', 'очи (O-ci)'],
                ['уво (N)', 'uvo', 'U-vo', 'telinga', 'уши (U-syi)'],
                ['нос (M)', 'nos', 'nos', 'hidung', 'носови'],
                ['уста (F)', 'usta', 'US-ta', 'mulut', 'усти'],
                ['заб (M)', 'zab', 'zab', 'gigi', 'заби (ZA-bi)'],
                ['грло (N)', 'grlo', 'GR-lo', 'tenggorokan', 'грла'],
                ['срце (N)', 'srce', 'SR-tse', 'jantung', 'срца'],
                ['стомак (M)', 'stomak', 'STO-mak', 'perut', 'стомаци'],
                ['грб (M)', 'grb', 'grb', 'punggung', 'грбови'],
                ['рака (F)', 'raka', 'RA-ka', 'tangan / lengan', 'раце (RA-tse)'],
                ['нога (F)', 'noga', 'NO-ga', 'kaki / tungkai', 'нозе (NO-ze)'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Bunyi Vokal "р" pada Грло dan Грб',
              body: 'Tidak ada salah ketik! Dalam bahasa Makedonia, huruf р dapat berfungsi sebagai bunyi vokal singkat ("er" sangat pendek), seperti pada грло (GR-lo), грб (grb), срце (SR-tse), dan брза (BR-za).',
            },
          },
          {
            heading: 'Aturan Emas: Ме боли (Tunggal) vs Ме болат (Jamak)',
            paragraphs: [
              'Seperti yang Anda pelajari di Modul 8 tentang pronomina singkat, ungkapan "sakit" dalam bahasa Makedonia tidak memakai kata "saya" (јас), melainkan "ме" (me = kepada saya/menyakitkan saya). Perhatikan perubahan kata kerja боли menjadi болат ketika bagian tubuhnya jamak.',
            ],
            cards: [
              {
                title: 'Tunggal → Ме боли',
                badge: '1 bagian',
                points: [
                  'Ме боли глава. (Me boli glava — me BO-li GLA-va) = Saya sakit kepala.',
                  'Ме боли стомак. (Me boli stomak — me BO-li STO-mak) = Saya sakit perut.',
                  'Ме боли заб. (Me boli zab — me BO-li zab) = Saya sakit gigi.',
                  'Ме боли грло. (Me boli grlo — me BO-li GR-lo) = Tenggorokan saya sakit.',
                  'Ме боли грб. (Me boli grb — me BO-li grb) = Punggung saya sakit.',
                ],
                metric: 'Bentuk paling umum',
              },
              {
                title: 'Jamak → Ме болат',
                badge: '2+ bagian',
                points: [
                  'Ме болат очите. (Me bolat ochite — me BO-lat O-ci-te) = Mata saya sakit.',
                  'Ме болат ушите. (Me bolat ushite — me BO-lat U-syi-te) = Telinga saya sakit.',
                  'Ме болат забите. (Me bolat zabite — me BO-lat ZA-bi-te) = Gigi-gigi saya sakit.',
                  'Ме болат нозете. (Me bolat nozete — me BO-lat NO-ze-te) = Kaki saya sakit/pegal.',
                ],
                metric: 'Ingat akhiran -ат!',
              },
            ],
          },
          {
            heading: 'Gejala Umum Selain Rasa Nyeri',
            paragraphs: [
              'Untuk menyatakan gejala seperti demam, flu, atau alergi, cukup gunakan pola sederhana "Имам..." (Saya mengalami...) atau "Ми се..." (Saya merasa...).',
            ],
            bullets: [
              {
                label: 'Имам температура.',
                detail: 'Imam temperatura. (I-mam tem-pe-ra-TU-ra.) — Saya demam.',
              },
              {
                label: 'Имам кашлица.',
                detail: 'Imam kashlica. (I-mam KASY-li-tsa.) — Saya batuk.',
              },
              {
                label: 'Имам настинка.',
                detail: 'Imam nastinka. (I-mam NAS-tin-ka.) — Saya pilek / masuk angin.',
              },
              {
                label: 'Имам вртоглавица.',
                detail: 'Imam vrtoglavica. (I-mam vr-to-GLA-vi-tsa.) — Saya merasa pusing berputar.',
              },
              {
                label: 'Ми се гади.',
                detail: 'Mi se gadi. (mi se GA-di.) — Saya merasa mual.',
              },
              {
                label: 'Лошо ми е.',
                detail: 'Losho mi e. (LO-syo mi e.) — Saya merasa tidak enak badan / kurang sehat.',
              },
            ],
          },
          {
            heading: 'Doa & Ungkapan Cepat Sembuh',
            callout: {
              variant: 'bali',
              title: 'Paralel Bali: Semangat "Rahayu" & Doa Kesembuhan',
              body: 'Saat ada rekan atau tetangga yang sakit, orang Makedonia mengucapkan "Брзо да оздравиш!" (Brzo da ozdravish! — Semoga cepat sembuh!, akrab) atau "Побрзо оздравување!" (Pobrzo ozdravuvanje! — Semoga lekas pulih, sopan). Kehangatan mendoakan kesehatan sesama ini terasa sangat akrab dengan budaya Bali yang menjunjung semangat rahayu dan saling menengok saat ada kerabat sakit.',
            },
          },
        ],
      },
      {
        id: 'm10-l2',
        title: 'Di Dokter, Rumah Sakit & Apotek (аптека, рецепт, алергија)',
        duration: '20 menit',
        summary:
          'Siap berkonsultasi secara praktis di ruang dokter, menanyakan apotek jaga 24 jam (дежурна аптека), dan menjelaskan riwayat alergi obat dengan akurat.',
        keyTakeaways: [
          'Apotek bertanda salib hijau (аптека) juga menyediakan konsultasi ringan dan obat tanpa resep (без рецепт).',
          'Kalimat keselamatan penting: "Имам алергија на..." (Saya alergi terhadap...).',
          'Cari papan "дежурна аптека" jika membutuhkan obat pada malam hari atau hari libur.',
        ],
        sections: [
          {
            heading: 'Kosakata Dokter, Klinik & Apotek',
            table: {
              headers: ['Sirilik (Gender)', 'Latin', 'Pelafalan', 'Arti Bahasa Indonesia'],
              rows: [
                ['аптека (F)', 'apteka', 'ap-TE-ka', 'apotek'],
                ['дежурна аптека (F)', 'dezhurna apteka', 'DE-zhur-na ap-TE-ka', 'apotek jaga 24 jam'],
                ['болница (F)', 'bolnica', 'BOL-ni-tsa', 'rumah sakit'],
                ['клиника (F)', 'klinika', 'KLI-ni-ka', 'klinik'],
                ['доктор (M) / лекар (M)', 'doktor / lekar', 'DOK-tor / LE-kar', 'dokter'],
                ['рецепт (M)', 'recept', 'RE-tsept', 'resep dokter'],
                ['лек (M) / лекови (PL)', 'lek / lekovi', 'lek / LE-ko-vi', 'obat / obat-obatan'],
                ['таблета (F)', 'tableta', 'ta-BLE-ta', 'tablet / pil'],
                ['сируп (M)', 'sirup', 'SI-rup', 'sirup obat'],
                ['алергија (F)', 'alergija', 'a-LER-gi-ya', 'alergi'],
                ['здравствено осигурување (N)', 'zdravstveno osiguruvanje', 'ZDRAV-stve-no o-si-gu-RU-va-nye', 'asuransi kesehatan'],
              ],
            },
          },
          {
            heading: 'Kalimat Penting di Apotek (Аптека)',
            paragraphs: [
              'Untuk keluhan ringan seperti sakit kepala, batuk, atau radang tenggorokan, warga Makedonia biasanya langsung mendatangi аптека terlebih dulu. Anda tidak wajib membawa resep dokter untuk obat bebas dasar.',
            ],
            callout: {
              variant: 'script',
              title: 'Dialog Praktis di Apotek',
              body: 'Sampaikan gejala utama lalu pastikan ada tidaknya alergi dan cara minum obatnya.',
              bullets: [
                'Anda: Добар ден, ми треба нешто за главоболка / кашлица. (Dobar den, mi treba neshto za glavobolka / kashlica. = Selamat siang, saya perlu obat untuk sakit kepala / batuk.)',
                'Apoteker: Имате ли температура или алергија на некој лек? (Imate li temperatura ili alergija na nekoj lek? = Apakah Anda demam atau punya alergi terhadap suatu obat?)',
                'Anda: Да, имам алергија на пеницилин. / Не, немам алергија. (Da, imam alergija na penicilin. / Ne, nemam alergija. = Ya, saya alergi penisilin. / Tidak, saya tidak punya alergi.)',
                'Anda: Дали треба рецепт за овој лек? (Dali treba recept za ovoj lek? = Apakah perlu resep untuk obat ini?)',
                'Anda: Како се пие? Колку пати на ден? (Kako se pie? Kolku pati na den? = Bagaimana cara meminumnya? Berapa kali sehari?)',
              ],
            },
          },
          {
            heading: 'Riwayat Medis & Alergi yang Wajib Bisa Disampaikan',
            cards: [
              {
                title: 'Kondisi Khusus',
                badge: 'Sampaikan Dulu',
                points: [
                  'Имам алергија на... (Imam alergija na...) = Saya alergi terhadap...',
                  'ореви (orevi) = kacang pohon; кикирики (kikiriki) = kacang tanah',
                  'Имам дијабетес. (Imam dijabetes.) = Saya punya diabetes.',
                  'Имам астма. (Imam astma.) = Saya punya asma.',
                  'Бремена сум. (Bremena sum.) = Saya sedang hamil.',
                ],
                metric: 'Cetak / simpan di HP',
              },
              {
                title: 'Pemeriksaan Dokter',
                badge: 'Klinik',
                points: [
                  'Ми треба лекар. (Mi treba lekar.) = Saya membutuhkan dokter.',
                  'Имам здравствено осигурување. = Saya punya asuransi kesehatan.',
                  'Од вчера / од пред три дена. = Sejak kemarin / sejak tiga hari lalu.',
                  'Дали е сериозно? (Dali e seriozno?) = Apakah ini serius?',
                  'Ве молам, напишете го. = Tolong tuliskan.',
                ],
                metric: 'Jelas & ringkas',
              },
            ],
            callout: {
              variant: 'safety',
              title: 'Simpan Kartu Medis di Layar Kunci Ponsel',
              body: 'Saat bepergian atau bekerja, buat catatan singkat di ponsel (atau gunakan kartu medis interaktif di pelajaran berikutnya) yang mencantumkan golongan darah, alergi, nama obat rutin, dan nomor kontak darurat. Jika Anda panik atau tidak bisa bicara lancar, cukup tunjukkan layarnya kepada petugas medis.',
            },
          },
          {
            heading: 'Catatan Perbedaan Sistem Obat',
            callout: {
              variant: 'indoBridge',
              title: 'Jangan Sepelekan Kata "Рецепт" (Resep)',
              body: 'Di Indonesia, beberapa obat keras kadang masih mudah ditanyakan di toko obat, namun di Makedonia Utara antibiotik dan obat tertentu wajib memakai рецепт dokter. Selain itu, kata рецепт juga dipakai untuk resep masakan—tapi di аптека artinya selalu resep medis!',
            },
          },
        ],
      },
      {
        id: 'm10-l3',
        title: 'Nomor Darurat Makedonia (112, 192, 193, 194) & Kalimat Mendesak',
        duration: '20 menit',
        summary:
          'Kenali keempat nomor darurat resmi Makedonia Utara dan latih kalimat darurat singkat agar bisa meminta bantuan cepat saat terjadi kecelakaan, kebakaran, atau ancaman keselamatan.',
        keyTakeaways: [
          '112 adalah nomor darurat terpadu Eropa (juga mendukung bahasa Inggris bila operator tersedia).',
          'Nomor langsung layanan: 192 Polisi (Полиција), 193 Pemadam Kebakaran (Пожарна), 194 Ambulans (Брза помош).',
          'Selalu sampaikan 3 hal: apa yang terjadi, lokasi/alamat jelas, dan apakah ada korban luka.',
        ],
        sections: [
          {
            heading: 'Empat Nomor Darurat Resmi Makedonia Utara',
            paragraphs: [
              'Hafalkan dan simpan keempat nomor ini di daftar kontak favorit ponsel Anda hari ini juga. Panggilan darurat dapat dilakukan tanpa pulsa aktif.',
            ],
            table: {
              headers: ['Nomor', 'Layanan', 'Sirilik', 'Latin & Pelafalan', 'Kapan Menghubungi'],
              rows: [
                ['112', 'Darurat Terpadu', 'Единствен број за итни случаи', 'eden-eden-dva / sto dvanaeset', 'Semua keadaan darurat; pilihan utama jika butuh operator bahasa Inggris'],
                ['192', 'Polisi', 'Полиција', 'Policija (po-LI-tsi-ya)', 'Kehilangan paspor, kejahatan, kecelakaan lalu lintas, ancaman'],
                ['193', 'Pemadam Kebakaran', 'Пожарна', 'Pozharna (PO-zhar-na)', 'Kebakaran, bau gas, asap, penyelamatan terjebak'],
                ['194', 'Ambulans / Medis', 'Брза помош', 'Brza pomosh (BR-za PO-mosy)', 'Kondisi medis kritis, pingsan, cedera berat, sesak napas'],
              ],
            },
            callout: {
              variant: 'safety',
              title: 'Utamakan 112 Jika Bahasa Makedonia Anda Masih Dasar',
              body: 'Makedonia Utara telah mengaktifkan nomor darurat tunggal Eropa 112 yang terhubung ke polisi, ambulans, dan pemadam kebakaran sekaligus. Namun tetap simpan 192, 193, dan 194 sebagai nomor cadangan langsung di buku kontak Anda.',
            },
          },
          {
            heading: 'Kalimat Mendesak yang Harus Siap Ucap',
            paragraphs: [
              'Dalam situasi tegang, kalimat pendek 2–4 kata jauh lebih mudah diingat dan langsung dipahami warga sekitar maupun operator.',
            ],
            bullets: [
              {
                label: 'Помош!',
                detail: 'Pomosh! (PO-mosy!) — Tolong!',
              },
              {
                label: 'Викнете брза помош!',
                detail: 'Viknete brza pomosh! (VIK-ne-te BR-za PO-mosy!) — Tolong panggilkan ambulans!',
              },
              {
                label: 'Викнете полиција!',
                detail: 'Viknete policija! (VIK-ne-te po-LI-tsi-ya!) — Tolong panggilkan polisi!',
              },
              {
                label: 'Пожар! Гори!',
                detail: 'Pozhar! Gori! (PO-zhar! GO-ri!) — Kebakaran! Sedang terbakar!',
              },
              {
                label: 'Ми го украдоа пасошот / паричникот.',
                detail:
                  'Mi go ukradoa pasoshot / parichnikot. (mi go u-KRA-do-a PA-so-syot / pa-RIC-ni-kot.) — Paspor / dompet saya dicuri.',
              },
              {
                label: 'Се изгубив. Каде е полициската станица?',
                detail:
                  'Se izgubiv. Kade e policiskata stanica? (se IZ-gu-biv. KA-de e po-li-TSIS-ka-ta STA-ni-tsa?) — Saya tersesat. Di mana kantor polisi?',
              },
            ],
          },
          {
            heading: 'Prosedur 4 Langkah Saat Menelepon Darurat',
            steps: [
              {
                step: 1,
                title: 'Tarik napas & sebutkan kebutuhan utama',
                detail:
                  'Katakan: "Помош, ми треба брза помош / полиција!" atau tanyakan "Зборувате ли англиски?" (Apakah Anda bicara bahasa Inggris?).',
              },
              {
                step: 2,
                title: 'Berikan alamat atau patokan jelas',
                detail:
                  'Katakan: "Јас сум на улица..." (Jas sum na ulica... — Saya berada di jalan...) atau sebutkan nama bangunan/stasiun terdekat.',
                proTip: 'Simpan alamat apartemen dalam aksara Sirilik di catatan ponsel Anda!',
              },
              {
                step: 3,
                title: 'Jelaskan singkat kondisi korban / situasi',
                detail:
                  'Misalnya "Има сообраќајна несреќа." (Ada kecelakaan lalu lintas.) atau "Човекот не може да дише." (Orang itu tidak bisa bernapas.).',
              },
              {
                step: 4,
                title: 'Jangan tutup telepon sebelum operator menyelesaikannya',
                detail: 'Ikuti instruksi operator dan pastikan pintu gedung bisa dibuka untuk petugas.',
              },
            ],
          },
          {
            heading: 'Alat Bantu Interaktif: Kartu Kesehatan & Darurat',
            paragraphs: [
              'Gunakan generator kartu medis di bawah ini untuk memilih bagian tubuh dan gejala yang Anda rasakan, menyalin kalimat Makedonia siap pakai, dan meninjau panel cepat 112 / 192 / 193 / 194.',
            ],
            labId: 'health-emergency-card',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm10-q1',
        moduleId: 'm10',
        question: 'Mana kalimat yang BENAR secara tata bahasa Makedonia untuk mengatakan "Kaki saya sakit"?',
        options: [
          'Ме боли нозете.',
          'Ме болат нозете.',
          'Јас боли нога.',
          'Ме болно нозе.',
        ],
        correctIndex: 1,
        explanation:
          'Karena нозете (kaki, kedua kaki) berbentuk jamak, kata kerjanya ikut berubah menjadi jamak: Ме болат (me BO-lat). Untuk satu bagian tubuh seperti kepala, gunakan Ме боли глава.',
      },
      {
        id: 'm10-q2',
        moduleId: 'm10',
        scenario: 'Seorang teman mengalami sesak napas berat dan membutuhkan ambulans segera.',
        question: 'Nomor langsung layanan ambulans (Брза помош) di Makedonia Utara adalah...',
        options: ['192', '193', '194', '199'],
        correctIndex: 2,
        explanation:
          '194 adalah nomor langsung ambulans (Брза помош). Selain itu, 112 adalah nomor darurat terpadu Eropa.',
      },
      {
        id: 'm10-q3',
        moduleId: 'm10',
        question: 'Pasangan nomor darurat dan layanan mana yang tepat?',
        options: [
          '192 = Polisi, 193 = Pemadam Kebakaran, 194 = Ambulans',
          '192 = Ambulans, 193 = Polisi, 194 = Pemadam Kebakaran',
          '192 = Pemadam Kebakaran, 193 = Ambulans, 194 = Polisi',
          '192 = Kedutaan, 193 = Polisi, 194 = Bank',
        ],
        correctIndex: 0,
        explanation:
          'Ingat urutan resminya: 192 Полиција (polisi), 193 Пожарна (pemadam kebakaran), 194 Брза помош (ambulans), dan 112 darurat terpadu.',
      },
      {
        id: 'm10-q4',
        moduleId: 'm10',
        scenario: 'Saat Anda berada di apotek pukul 23.00 malam, apotek biasa sudah tutup.',
        question: 'Jenis apotek apa yang perlu Anda cari?',
        options: ['празна аптека', 'стара аптека', 'мала аптека', 'дежурна аптека'],
        correctIndex: 3,
        explanation:
          'дежурна аптека (dezhurna apteka) berarti apotek jaga yang melayani 24 jam termasuk malam hari dan akhir pekan.',
      },
      {
        id: 'm10-q5',
        moduleId: 'm10',
        question: 'Bagaimana mengatakan "Saya memiliki alergi terhadap kacang tanah" dalam bahasa Makedonia?',
        options: [
          'Имам температура од кикирики.',
          'Ме боли кикирики.',
          'Имам алергија на кикирики.',
          'Сакам кикирики без рецепт.',
        ],
        correctIndex: 2,
        explanation:
          'Pola standar untuk menyatakan alergi adalah "Имам алергија на..." (Imam alergija na...).',
      },
      {
        id: 'm10-q6',
        moduleId: 'm10',
        question: 'Apa arti kalimat "Викнете брза помош!"?',
        options: [
          'Tolong beri saya resep obat!',
          'Tolong panggilkan ambulans!',
          'Di mana rumah sakit terdekat?',
          'Saya merasa sudah sehat!',
        ],
        correctIndex: 1,
        explanation:
          'Викнете (viknete) artinya "panggilkan!" dan брза помош (brza pomosh) berarti "ambulans / pertolongan cepat".',
      },
      {
        id: 'm10-q7',
        moduleId: 'm10',
        scenario: 'Dokter bertanya gejala apa yang Anda rasakan. Anda sedang demam dan batuk.',
        question: 'Jawaban mana yang paling tepat?',
        options: [
          'Имам температура и кашлица.',
          'Имам рецепт и аптека.',
          'Немам струја и вода.',
          'Ме боли маса.',
        ],
        correctIndex: 0,
        explanation:
          'температура = demam, кашлица = batuk. Digabung dengan Имам... artinya "Saya mengalami demam dan batuk."',
      },
      {
        id: 'm10-q8',
        moduleId: 'm10',
        question: 'Kata Sirilik "грло" (grlo) berarti bagian tubuh...',
        options: ['hidung', 'punggung', 'jantung', 'tenggorokan'],
        correctIndex: 3,
        explanation:
          'грло (grlo, N) berarti tenggorokan. Sakit tenggorokan = "Ме боли грло."',
      },
    ],
  },
  {
    id: 'm11',
    number: 11,
    shortTitle: 'Dokumen & Kerja',
    title: 'Dokumen Kedatangan, Bank & Komunikasi Kerja',
    subtitle:
      'Kelola urusan resmi pendatang Indonesia dari Bandara Skopje, registrasi wajib бел картон, pembukaan rekening bank & SIM card, hingga komunikasi kerja profesional.',
    estimatedTime: '70 menit',
    heroImage: './images/m11-work.jpg',
    heroCaption: 'Administrasi pendatang baru, layanan harian, dan tempat kerja di Makedonia Utara',
    theme: MODULE_THEMES[11],
    skillsGained: [
      'Menghadapi pemeriksaan paspor bandara dan mengurus wajib registrasi polisi бел картон',
      'Mengurus rekening bank, ATM, SIM card, kantor pos, dan mengisi formulir berbahasa Sirilik',
      'Berkomunikasi seimbang di lingkungan shift/layanan maupun kantor/rekan kerja',
      'Meminta lawan bicara mengulangi lebih pelan dengan sopan tanpa rasa canggung',
    ],
    lessons: [
      {
        id: 'm11-l1',
        title: 'Bandara Skopje, Paspor & бел картон (Wajib Registrasi Polisi!)',
        duration: '22 menit',
        summary:
          'Checklist legal terpenting sejak mendarat di Bandara Internasional Skopje: pemeriksaan imigrasi, paspor, visa, serta kewajiban registrasi polisi бел картон agar masa tinggal Anda aman.',
        keyTakeaways: [
          'Warga asing di akomodasi pribadi wajib didaftarkan ke polisi setempat dalam 48 jam (sedangkan hotel/penginapan resmi dalam 12 jam) untuk mendapatkan бел картон.',
          'Hotel dan hostel resmi biasanya mendaftarkan tamu otomatis—namun selalu minta bukti konfirmasinya!',
          'Simpan baik-baik lembar бел картон bersama paspor karena sering diminta untuk urusan bank, izin tinggal, atau saat keluar negara.',
        ],
        sections: [
          {
            heading: 'Aturan Wajib bagi Pendatang Baru: Бел картон',
            paragraphs: [
              'Inilah satu dokumen kecil yang sering terlewat oleh pendatang baru namun sangat krusial di Makedonia Utara. Jika Anda menginap di apartemen sewaan, rumah teman, atau akomodasi pribadi (bukan hotel), hukum mewajibkan Anda didaftarkan ke kantor polisi terdekat (полициска станица) untuk mendapatkan kertas putih registrasi tempat tinggal sementara yang disebut бел картон (bel karton — kartu putih).',
            ],
            callout: {
              variant: 'safety',
              title: 'PERINGATAN HUKUM: Wajib Registrasi Бел картон (12 Jam Hotel / 48 Jam Pribadi)!',
              body: 'Berdasarkan UU Orang Asing Makedonia Utara, hotel atau penginapan berbayar wajib melaporkan tamu dalam 12 jam, sedangkan tinggal di apartemen sewaan pribadi, rumah teman, atau keluarga wajib didaftarkan ke kantor polisi setempat dalam waktu 48 jam untuk mendapatkan бел картон (потврда за пријавен престој). Keterlambatan registrasi dapat memicu denda administratif saat pemeriksaan dokumen, perpanjangan izin tinggal, atau keberangkatan di perbatasan/bandara.',
              bullets: [
                'Bawa paspor asli dengan cap masuk terbaru dan pemilik rumah (membawa dokumen kepemilikan properti/KTP lokal).',
                'Jika menginap di hotel/hostel resmi, mintalah konfirmasi tertulis bahwa registrasi tamu sudah dikirim ke polisi.',
                'Simpan foto digitalnya di ponsel dan simpan kertas aslinya di dalam map paspor—jangan sampai hilang!',
              ],
            },
          },
          {
            heading: 'Kosakata Bandara, Imigrasi & Izin Tinggal',
            table: {
              headers: ['Sirilik (Gender)', 'Latin', 'Pelafalan', 'Arti Bahasa Indonesia'],
              rows: [
                ['аеродром (M)', 'aerodrom', 'a-E-ro-drom', 'bandara'],
                ['пасош (M)', 'pasosh', 'PA-sosy', 'paspor'],
                ['пасошка контрола (F)', 'pasoshka kontrola', 'PA-sosy-ka kon-TRO-la', 'pemeriksaan paspor / imigrasi'],
                ['виза (F)', 'viza', 'VI-za', 'visa'],
                ['бел картон (M)', 'bel karton', 'bel kar-TON', 'kartu putih registrasi polisi'],
                ['дозвола за престој (F)', 'dozvola za prestoj', 'DOZ-vo-la za PRES-toy', 'izin tinggal'],
                ['царина (F)', 'carina', 'TSA-ri-na', 'bea cukai'],
                ['багаж / куфер (M)', 'bagazh / kufer', 'BA-gazh / KU-fer', 'bagasi / koper'],
                ['влез / излез (M)', 'vlez / izlez', 'vlez / IZ-lez', 'pintu masuk / keluar'],
                ['потврда (F)', 'potvrda', 'POT-vr-da', 'surat keterangan / bukti resmi'],
              ],
            },
          },
          {
            heading: 'Pertanyaan Umum Petugas Imigrasi',
            paragraphs: [
              'Di meja pemeriksaan paspor Bandara Internasional Skopje (Меѓународен аеродром Скопје), petugas mungkin berbicara dalam bahasa Inggris atau Makedonia. Ini jawaban singkat yang bisa langsung Anda siapkan.',
            ],
            callout: {
              variant: 'script',
              title: 'Dialog Singkat Pemeriksaan Paspor',
              body: 'Tetap tenang, tersenyum sopan, dan siapkan tiket pulang/alamat tinggal serta dokumen pendukung.',
              bullets: [
                'Petugas: Вашиот пасош, ве молам. (Vashiot pasosh, ve molam. = Paspor Anda, tolong.)',
                'Anda: Повелете, еве го мојот пасош. (Povelete, eve go mojot pasosh. = Silakan, ini paspor saya.)',
                'Petugas: Зошто доаѓате во Македонија? (Zoshto doagjate vo Makedonija? = Untuk apa Anda datang ke Makedonia?)',
                'Anda: На работа. / За студирање. / Туристички. (Na rabota. / Za studiranje. / Turistichki. = Untuk bekerja. / Untuk belajar. / Berwisata.)',
                'Petugas: Каде ќе престојувате? (Kade kje prestojuvate? = Di mana Anda akan tinggal?)',
                'Anda: Еве ја адресата. (Eve ja adresata. = Ini alamatnya — sambil menyerahkan bukti alamat/hotel.)',
              ],
            },
          },
          {
            heading: 'Trik Membaca Dokumen Resmi',
            callout: {
              variant: 'tip',
              title: 'Bawa Satu Map Transparan Khusus Dokumen',
              body: 'Di kantor polisi maupun kantor izin tinggal, petugas senang jika berkas tersusun rapi. Pisahkan satu map khusus berisi paspor, fotokopi paspor, бел картон, kontrak sewa (договор), dan surat kerja/kampus (потврда).',
            },
          },
        ],
      },
      {
        id: 'm11-l2',
        title: 'Bank, ATM, SIM Card, Kantor Pos & Mengisi Formulir',
        duration: '24 menit',
        summary:
          'Urus semua kebutuhan administrasi minggu pertama tanpa panik: tukar mata uang, tarik tunai di ATM, beli SIM card lokal dengan paspor, kirim paket di kantor pos, dan isi formulir Sirilik.',
        keyTakeaways: [
          'Bawa paspor asli saat membuka rekening bank maupun saat mengaktifkan SIM card prabayar.',
          'Gunakan kata банковна сметка untuk rekening bank dan менувачница untuk tempat tukar uang resmi.',
          'Mengenal 9 kolom formulir standar (Име, Презиме, Датум на раѓање, Државјанство, Потпис...) mencegah salah isi.',
        ],
        sections: [
          {
            heading: 'Layanan Bank, ATM, SIM Card & Pos',
            cards: [
              {
                title: 'Bank & Uang',
                badge: 'Keuangan',
                points: [
                  'банка (banka — BAN-ka): bank',
                  'банкомат (bankomat — ban-ko-MAT): mesin ATM',
                  'банковна сметка (bankovna smetka): rekening bank',
                  'картичка (kartichka — KAR-tic-ka): kartu debit/kredit',
                  'менувачница (menuvachnica — me-nu-VAC-ni-tsa): money changer resmi',
                  'потпис (potpis — POT-pis): tanda tangan',
                ],
                metric: 'Cek biaya kurs ATM',
              },
              {
                title: 'SIM Card & Kantor Pos',
                badge: 'Koneksi & Kirim',
                points: [
                  'СИМ-картичка (SIM-kartichka): kartu SIM lokal (siapkan paspor!)',
                  'припејд / постпејд (pripejd / postpejd): prabayar / pascabayar',
                  'пошта (poshta — POSY-ta): kantor pos',
                  'плико (pliko — PLI-ko): amplop',
                  'марка (marka — MAR-ka): perangko',
                  'фотокопија (fotokopija — fo-to-KO-pi-ya): fotokopi',
                ],
                metric: 'Tulis alamat lengkap',
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Hati-Hati Saat Menukar Uang & Memilih ATM',
              body: 'Selalu tukar mata uang asing di bank atau менувачница resmi berizin yang memajang papan kurs beli/jual (купува / продава) dengan jelas. Saat menarik tunai di ATM, periksa jika layar menawarkan konversi kurs otomatis—biasanya lebih hemat membayar/menarik langsung dalam mata uang lokal Denar (MKD).',
            },
          },
          {
            heading: 'Panduan Mengisi Formulir (Формулар) dalam Sirilik',
            paragraphs: [
              'Hampir semua formulir bank, pos, rumah sakit, atau kantor pemerintah menggunakan label kolom yang seragam. Gunakan tabel ini sebagai kamus cepat setiap kali menerima selembar formulir (формулар — FOR-mu-lar).',
            ],
            table: {
              headers: ['Label Formulir', 'Latin', 'Arti Bahasa Indonesia', 'Contoh Isian'],
              rows: [
                ['Име', 'Ime', 'Nama depan', 'Budi'],
                ['Презиме', 'Prezime', 'Nama belakang / keluarga', 'Santoso'],
                ['Датум на раѓање', 'Datum na ragjanje', 'Tanggal lahir', '14.08.1996'],
                ['Државјанство', 'Drzhavjanstvo', 'Kewarganegaraan', 'Индонезија (Indonesia)'],
                ['Број на пасош', 'Broj na pasosh', 'Nomor paspor', 'C1234567'],
                ['Адреса', 'Adresa', 'Alamat tinggal saat ini', 'ул. Партизанска бр. 10'],
                ['Телефон', 'Telefon', 'Nomor telepon aktif', '+389 7X XXX XXX'],
                ['Е-пошта', 'E-poshta', 'Alamat email', 'nama@email.com'],
                ['Потпис', 'Potpis', 'Tanda tangan', '(Tanda tangan sesuai paspor)'],
              ],
            },
          },
          {
            heading: 'Kalimat Praktis di Loket (Шалтер)',
            bullets: [
              {
                label: 'Сакам да отворам сметка.',
                detail: 'Sakam da otvoram smetka. (SA-kam da OT-vo-ram SMET-ka.) — Saya ingin membuka rekening bank.',
              },
              {
                label: 'Каде има банкомат?',
                detail: 'Kade ima bankomat? (KA-de I-ma ban-ko-MAT?) — Di mana ada mesin ATM?',
              },
              {
                label: 'Сакам да купам припејд СИМ-картичка.',
                detail: 'Sakam da kupam pripejd SIM-kartichka. — Saya ingin membeli kartu SIM prabayar.',
              },
              {
                label: 'Ми треба фотокопија од пасошот.',
                detail: 'Mi treba fotokopija od pasoshot. — Saya perlu fotokopi paspor saya.',
              },
              {
                label: 'Сакам да го испратам овој пакет во Индонезија.',
                detail: 'Sakam da go ispratam ovoj paket vo Indonezija. — Saya ingin mengirim paket ini ke Indonesia.',
              },
              {
                label: 'Каде треба да потпишам?',
                detail: 'Kade treba da potpisham? (KA-de TRE-ba da POT-pi-syam?) — Di mana saya harus tanda tangan?',
              },
            ],
          },
          {
            heading: 'Istilah Penting Administrasi',
            callout: {
              variant: 'indoBridge',
              title: 'Format Tanggal Eropa: DD.MM.YYYY',
              body: 'Sama seperti di Indonesia, Makedonia Utara memakai urutan tanggal–bulan–tahun (DD.MM.YYYY), jadi Anda tidak akan tertukar dengan format Amerika. Namun pada formulir resmi, nama keluarga (Презиме) kadang diminta di kolom pertama sebelum nama depan (Име)—baca labelnya pelan-pelan sebelum menulis!',
            },
          },
        ],
      },
      {
        id: 'm11-l3',
        title: 'Komunikasi Kerja Seimbang & "Tolong Ulangi Pelan-Pelan"',
        duration: '24 menit',
        summary:
          'Bekal bahasa kerja praktis baik untuk sektor layanan/shift (hotel, restoran, operasional) maupun kantor/rekan kerja/remote—plus kalimat penyelamat saat lawan bicara berbicara terlalu cepat.',
        keyTakeaways: [
          'Kosakata shift & layanan (смена, пауза, распоред, гостин, нарачка) seimbang pentingnya dengan kosakata kantor (состанок, колега, мејл, рок, плата).',
          'Meminta orang mengulangi pelan-pelan adalah tanda profesionalisme, bukan kekurangan.',
          'Gunakan Вие dengan atasan, klien, atau tamu; gunakan Ти dengan rekan sebaya jika sudah saling akrab.',
        ],
        sections: [
          {
            heading: 'Dua Dunia Kerja, Satu Fondasi Sopan',
            paragraphs: [
              'Banyak pekerja asal Indonesia dan Bali di Makedonia Utara berkarya di sektor perhotelan, restoran, spa, atau shift operasional—sementara yang lain bekerja di kantor, studi, atau tim remote. Di bawah ini adalah 50:50 kosakata terpenting untuk keduanya.',
            ],
            cards: [
              {
                title: 'Shift, Layanan & Perhotelan',
                badge: '50% Operasional',
                points: [
                  'смена (smena — SME-na): shift (утринска / попладневна / ноќна)',
                  'распоред (raspored — RAS-po-red): jadwal kerja',
                  'пауза (pauza — PA-u-za): waktu istirahat',
                  'гостин (gostin — GOS-tin): tamu / pelanggan',
                  'нарачка (narachka — NA-rac-ka): pesanan',
                  'кујна / чистење (kujna / chistenje): dapur / pembersihan',
                  'Само момент! / Доаѓам веднаш! = Sebentar! / Segera datang!',
                ],
                metric: 'Cepat & ramah',
              },
              {
                title: 'Kantor, Rekan & Kontrak',
                badge: '50% Kantor/Umum',
                points: [
                  'колега (M) / колешка (F): rekan kerja',
                  'шеф / менаџер (shef / menadzher): atasan / manajer',
                  'состанок (sostanok — SOS-ta-nok): rapat',
                  'задача / рок (zadacha / rok): tugas / tenggat waktu',
                  'мејл / компјутер (mejl / kompjuter): email / komputer',
                  'плата (plata — PLA-ta): gaji bulanan',
                  'договор за работа / годишен одмор: kontrak kerja / cuti tahunan',
                ],
                metric: 'Jelas & tepat waktu',
              },
            ],
          },
          {
            heading: 'Kit Penyelamat: "Tolong Ulangi Pelan-Pelan!"',
            paragraphs: [
              'Salah satu momen paling menegangkan di tempat kerja baru adalah ketika atasan atau tamu berbicara sangat cepat. Jangan hanya mengangguk jika belum yakin! Gunakan enam kalimat sopan ini untuk menghindari salah paham.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Pelafalan', 'Arti Bahasa Indonesia'],
              rows: [
                ['Извинете, не разбрав.', 'Izvinete, ne razbrav.', 'iz-VI-ne-te, ne RAZ-brav.', 'Maaf, saya belum paham.'],
                ['Може ли да повторите, ве молам?', 'Mozhe li da povtorite, ve molam?', 'MO-zhe li da pov-TO-ri-te, ve MO-lam?', 'Bisakah Anda mengulangi, tolong?'],
                ['Зборувајте побавно, ве молам.', 'Zboruvajte pobavno, ve molam.', 'zbo-RU-vay-te PO-bav-no, ve MO-lam.', 'Tolong bicara lebih pelan.'],
                ['Како се пишува тоа?', 'Kako se pishuva toa?', 'KA-ko se PI-syu-va TO-a?', 'Bagaimana cara menulis/mengejanya?'],
                ['Можете ли да покажете?', 'Mozhete li da pokazhete?', 'MO-zhe-te li da po-KA-zhe-te?', 'Bisakah Anda menunjukkannya?'],
                ['Сѐ уште учам македонски.', 'Se ushte ucham makedonski.', 'se USY-te U-cam ma-ke-DON-ski.', 'Saya masih belajar bahasa Makedonia.'],
              ],
            },
          },
          {
            heading: 'Ungkapan Kerja Profesional Harian',
            bullets: [
              {
                label: 'Кога ми почнува смената утре?',
                detail: 'Koga mi pochnuva smenata utre? — Jam berapa shift saya mulai besok?',
              },
              {
                label: 'Повелете, како можам да ви помогнам?',
                detail: 'Povelete, kako mozham da vi pomognam? — Silakan, ada yang bisa saya bantu?',
              },
              {
                label: 'Готово е! / Завршив.',
                detail: 'Gotovo e! / Zavrshiv. (GO-to-vo e! / ZA-vr-syiv.) — Sudah selesai!',
              },
              {
                label: 'Денес сум на боледување.',
                detail: 'Denes sum na boleduvanje. (DE-nes sum na bo-le-DU-va-nye.) — Hari ini saya izin sakit.',
              },
              {
                label: 'Ќе ви испратам мејл за пет минути.',
                detail: 'Kje vi ispratam mejl za pet minuti. — Saya akan kirim email kepada Anda dalam 5 menit.',
              },
            ],
            callout: {
              variant: 'bali',
              title: 'Paralel Bali: Keramahan Layanan & Rasa Hormat',
              body: 'Masyarakat Bali terkenal di dunia karena keramahan tulus seperti mengucapkan "matur suksma" dan menyambut tamu dengan tenang. Di Makedonia, mengucapkan "Повелете!" (silakan), "Ви благодарам!" (terima kasih sopan), dan tidak ragu berkata "Извинете, не разбрав" langsung menampilkan etos kerja yang sangat dihormati oleh atasan maupun tamu.',
            },
          },
          {
            heading: 'Latihan Interaktif: Roleplay Dokumen, Bank & Kerja',
            paragraphs: [
              'Simulasikan ketiga situasi nyata paling penting bagi pendatang baru: registrasi бел картон, layanan bank/SIM card, dan obrolan shift kerja di laboratorium interaktif berikut.',
            ],
            labId: 'work-admin-roleplay',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm11-q1',
        moduleId: 'm11',
        scenario: 'Anda baru mendarat di Skopje dan menginap di apartemen sewaan pribadi (bukan hotel).',
        question: 'Apa kewajiban hukum utama yang harus diurus dalam 48 jam pertama?',
        options: [
          'Membeli jaket musim dingin di pasar',
          'Mendaftarkan alamat tinggal ke polisi setempat untuk mendapatkan бел картон',
          'Membuka tabungan pensiun',
          'Membuat kartu pos untuk dikirim pulang',
        ],
        correctIndex: 1,
        explanation:
          'Warga asing yang menginap di akomodasi pribadi wajib didaftarkan di kantor polisi setempat (бел картон) dalam waktu 48 jam sejak kedatangan atau pindah alamat (12 jam untuk hotel/penginapan resmi).',
      },
      {
        id: 'm11-q2',
        moduleId: 'm11',
        question: 'Di sebuah formulir resmi tertulis kolom "Презиме". Data apa yang harus Anda tulis?',
        options: [
          'Tanggal lahir',
          'Nomor paspor',
          'Nama belakang / nama keluarga',
          'Alamat email',
        ],
        correctIndex: 2,
        explanation:
          'Име = nama depan, sedangkan Презиме (prezime) = nama belakang atau nama keluarga.',
      },
      {
        id: 'm11-q3',
        moduleId: 'm11',
        question: 'Apa arti kalimat "Зборувајте побавно, ве молам"?',
        options: [
          'Di mana tempat tukar uang terdekat?',
          'Saya ingin membuka rekening bank.',
          'Tolong bicara lebih pelan.',
          'Shift saya mulai besok pagi.',
        ],
        correctIndex: 2,
        explanation:
          'зборувајте (bicaralah — bentuk sopan Вие) + побавно (lebih pelan) + ве молам (tolong).',
      },
      {
        id: 'm11-q4',
        moduleId: 'm11',
        question: 'Jika Anda ingin menukar uang tunai secara resmi dan aman, tempat yang dicari adalah...',
        options: ['менувачница', 'пожарна', 'кабина', 'кујна'],
        correctIndex: 0,
        explanation:
          'менувачница (menuvachnica) adalah money changer resmi. Pastikan selalu mengecek papan kurs beli/jual (купува/продава).',
      },
      {
        id: 'm11-q5',
        moduleId: 'm11',
        scenario: 'Anda sedang bekerja shift pagi di hotel dan ada tamu baru menghampiri meja resepsionis.',
        question: 'Sapaan layanan mana yang paling profesional dan sopan?',
        options: [
          'Добар ден! Повелете, како можам да ви помогнам?',
          'Што сакаш ти?',
          'Здраво, немам време.',
          'Дај ми го пасошот сега!',
        ],
        correctIndex: 0,
        explanation:
          'Menggunakan bentuk sopan Вие ("ви помогнам") serta "Повелете" adalah standar keramahan profesional di Makedonia.',
      },
      {
        id: 'm11-q6',
        moduleId: 'm11',
        question: 'Kata Sirilik "боледување" (boleduvanje) di lingkungan kerja berarti...',
        options: ['bonus gaji', 'kontrak baru', 'rapat mingguan', 'cuti sakit'],
        correctIndex: 3,
        explanation:
          'боледување adalah izin/cuti sakit. Untuk cuti tahunan, istilahnya adalah годишен одмор (godishen odmor).',
      },
      {
        id: 'm11-q7',
        moduleId: 'm11',
        question: 'Dokumen apa yang biasanya wajib dibawa saat membeli dan mengaktifkan SIM card lokal?',
        options: ['Toples ајвар', 'Paspor asli (пасош)', 'Kuitansi listrik', 'Resep apotek'],
        correctIndex: 1,
        explanation:
          'Operator telekomunikasi di Makedonia Utara meminta identitas resmi seperti paspor (пасош) untuk registrasi SIM card prabayar maupun pascabayar.',
      },
      {
        id: 'm11-q8',
        moduleId: 'm11',
        question: 'Arti kalimat "Може ли да повторите, ве молам?" adalah...',
        options: [
          'Di mana tanda tangan saya?',
          'Berapa gaji per bulan?',
          'Saya tersesat di bandara.',
          'Bisakah Anda mengulangi, tolong?',
        ],
        correctIndex: 3,
        explanation:
          'повторите berasal dari kata kerja untuk mengulangi. Ini kalimat wajib untuk komunikasi kerja yang akurat!',
      },
    ],
  },
  {
    id: 'm12',
    number: 12,
    shortTitle: 'Musim & Budaya',
    title: 'Empat Musim, Budaya Bertamu & Langkah Mandiri',
    subtitle:
      'Beradaptasi dari iklim tropis Bali ke empat musim Makedonia, menyelami tradisi lepas sepatu, hari raya keluarga (Слава, Божиќ, Велигден), hingga lulus ke mode baca Sirilik tanpa Latin!',
    estimatedTime: '65 menit',
    heroImage: './images/m12-culture.jpg',
    heroCaption: 'Empat musim Balkan, kehangatan ruang tamu Makedonia, dan kemandirian berbahasa Sirilik',
    theme: MODULE_THEMES[12],
    skillsGained: [
      'Menyebutkan 4 musim, kondisi cuaca, dan strategi berpakaian lapis (layering) untuk musim dingin',
      'Memahami etika bertamu Makedonia (lepas sepatu, hadiah kecil, kopi, На здравје!)',
      'Mengenal tradisi hari raya utama: куќна слава, Божиќ, Велигден, dan sapaan toleransi Бајрам',
      'Menyusun percakapan harian lengkap dan bertransisi ke mode membaca Sirilik tanpa teks Latin',
    ],
    lessons: [
      {
        id: 'm12-l1',
        title: '4 Musim & Pakaian Musim Dingin (Dari Tropis Bali ke Salju Makedonia!)',
        duration: '20 menit',
        summary:
          'Berbeda jauh dari Bali yang hanya punya musim hujan dan kemarau, Makedonia Utara memiliki empat musim kontras—mulai dari musim panas terik 38°C hingga pagi bersalju di bawah 0°C.',
        keyTakeaways: [
          'Empat musim: пролет (semi, F), лето (panas, N), есен (gugur, F), зима (dingin, F).',
          'Rahasia bertahan di зима bukan satu jaket raksasa, melainkan pakaian berlapis (layering): termal, sweter, jaket tahan angin, dan sepatu anti-selip.',
          'Polanya sederhana: "Денес е..." (Hari ini terasa...) + kata sifat cuaca, atau "Врне..." (Turun hujan/salju).',
        ],
        sections: [
          {
            heading: 'Empat Musim & Kosakata Cuaca Utama',
            paragraphs: [
              'Kalau di Indonesia dan Bali kita mengenal hangatnya matahari sepanjang tahun (sekitar 27–32°C), bersiaplah menikmati perubahan pemandangan dramatis di Makedonia Utara: bunga bermekaran di Danau Ohrid saat musim semi, matahari terik di musim panas, daun emas di musim gugur, dan salju tebal (снег) saat musim dingin.',
            ],
            table: {
              headers: ['Musim (Gender)', 'Latin', 'Pelafalan', 'Arti', 'Gambaran Cuaca'],
              rows: [
                ['пролет (F)', 'prolet', 'PRO-let', 'musim semi', 'Sejuk, bunga mekar, kadang hujan ringan'],
                ['лето (N)', 'leto', 'LE-to', 'musim panas', 'Sangat panas dan kering (bisa 35–40°C di Skopje!)'],
                ['есен (F)', 'esen', 'E-sen', 'musim gugur', 'Berangin sejuk, daun kuning-oranye, mulai dingin'],
                ['зима (F)', 'zima', 'ZI-ma', 'musim dingin', 'Sangat dingin, bersalju (снег), es licin (мраз), kabut (магла)'],
              ],
            },
            bullets: [
              {
                label: 'Врне дожд. / Врне снег.',
                detail: 'Vrne dozhd. / Vrne sneg. (VR-ne dozhd / sneg.) — Sedang turun hujan. / Sedang turun salju.',
              },
              {
                label: 'Сончево е. / Облачно е.',
                detail: 'Sonchevo e. / Oblachno e. (SON-ce-vo e / OB-lac-no e.) — Cerah berawan matahari. / Mendung.',
              },
              {
                label: 'Дува ветер. / Има магла.',
                detail: 'Duva veter. / Ima magla. (DU-va VE-ter / I-ma MAG-la.) — Angin bertiup. / Ada kabut tebal.',
              },
              {
                label: 'Многу е ладно! / Многу е топло!',
                detail: 'Mnogu e ladno! / Mnogu e toplo! — Sangat dingin! / Sangat panas!',
              },
            ],
          },
          {
            heading: 'Checklist Pakaian Musim Dingin bagi Pendatang Tropis',
            paragraphs: [
              'Banyak pendatang Indonesia pertama kali menghadapi suhu minus. Kuncinya adalah teknik berpakaian berlapis agar tetap hangat di jalan, namun mudah melepas jaket saat masuk ke ruangan dengan парно yang panas.',
            ],
            cards: [
              {
                title: 'Lapis Dalam & Kepala/Tangan',
                badge: 'Penahan Panas',
                points: [
                  'термо долна облека: pakaian dalam termal (base layer)',
                  'џемпер (dzhemper — JEM-per): sweter rajut/fleece hangat',
                  'капа (kapa — KA-pa): kupluk/topi hangat',
                  'шал (shal — syal): syal leher (ya, hampir sama dengan "syal"!)',
                  'ракавици (rakavici — ra-KA-vi-tsi): sarung tangan (PL)',
                ],
                metric: 'Tutup telinga & leher',
              },
              {
                title: 'Lapis Luar & Kaki',
                badge: 'Tahan Angin & Salju',
                points: [
                  'зимска јакна / капут (zimska jakna / kaput): jaket tebal / mantel',
                  'дебели чорапи (debeli chorapi): kaus kaki tebal',
                  'чизми (chizmi — CIZ-mi): sepatu bot tahan air & anti-selip (PL)',
                  'чадор (chador — CA-dor): payung (berguna saat hujan musim gugur/semi)',
                ],
                metric: 'Waspada es licin!',
              },
            ],
            callout: {
              variant: 'warning',
              title: 'Waspada "Мраз" (Es Tipis di Trotoar) & Kabut!',
              body: 'Saat pagi musim dingin di Skopje dan kota pegunungan, trotoar bisa tertutup lapisan es tipis (мраз — mraz) yang sangat licin walau tampak seperti aspal basah biasa. Melangkahlah pelan dengan sol bergerigi. Jangan lupa membawa pelembap kulit dan minum air cukup karena udara pemanas (парно) sangat kering!',
            },
          },
          {
            heading: 'Suhu Celsius & Pertanyaan Cuaca Harian',
            paragraphs: [
              'Sama seperti Indonesia, Makedonia Utara memakai satuan Celsius (°C). Bedanya, angka di bawah nol (минус) sangat umum terjadi pada bulan Desember hingga Februari.',
            ],
            table: {
              headers: ['Sirilik', 'Latin', 'Pelafalan', 'Arti Bahasa Indonesia'],
              rows: [
                ['Колку степени е денес?', 'Kolku stepeni e denes?', 'KOL-ku STE-pe-ni e DE-nes?', 'Berapa derajat hari ini?'],
                ['Минус пет степени е.', 'Minus pet stepeni e.', 'MI-nus pet STE-pe-ni e.', 'Suhunya minus lima derajat (-5°C).'],
                ['Триесет и пет степени е!', 'Trieset i pet stepeni e!', 'TRI-e-set i pet STE-pe-ni e!', 'Suhunya tiga puluh lima derajat (35°C)!'],
                ['Ќе врне ли дожд утре?', 'Kje vrne li dozhd utre?', 'kye VR-ne li dozhd U-tre?', 'Apakah besok akan turun hujan?'],
              ],
            },
          },
          {
            heading: 'Obrolan Ringan tentang Cuaca',
            callout: {
              variant: 'bali',
              title: 'Cerita Bali di Tengah Salju',
              body: 'Cuaca adalah topik pembuka obrolan favorit di halte bus dan tempat kerja! Jika rekan lokal berkata "Леле, колку е ладно денес!" (Lele, kolku e ladno denes! — Aduh, dingin sekali hari ini!), Anda bisa membalas sambil tertawa: "Јас сум од Бали, кај нас секогаш е лето!" (Jas sum od Bali, kaj nas sekogash e leto! — Saya dari Bali, di tempat kami selalu musim panas!). Dijamin suasana langsung cair!',
            },
          },
        ],
      },
      {
        id: 'm12-l2',
        title: 'Adat Bertamu (Lepas Sepatu!), Hari Raya (Слава, Божиќ, Велигден), На здравје! & Paralel Budaya Bali',
        duration: '22 menit',
        summary:
          'Selami jiwa keramahan Makedonia Utara: etika bertamu yang terasa sangat akrab dengan budaya Indonesia/Bali, makna На здравје!, dan tiga hari raya utama beserta sapaan toleransinya.',
        keyTakeaways: [
          'Lepas sepatu saat masuk rumah orang Makedonia—sama persis seperti tradisi di rumah Bali dan Indonesia!',
          'На здравје! tidak hanya untuk bersulang, tetapi juga diucapkan saat seseorang bersin ("semoga sehat").',
          'Kenali kalender Julian: Natal Ortodoks (Божиќ) dirayakan setiap 7 Januari, didahului Бадник pada 6 Januari.',
        ],
        sections: [
          {
            heading: 'Lima Adat Bertamu (На гости) yang Langsung Bikin Disukai',
            paragraphs: [
              'Orang Makedonia terkenal sangat hangat dan murah hati kepada tamu. Di balik bahasa yang berbeda, banyak sekali nilai kekeluargaan yang ternyata mirip sekali dengan Indonesia dan Bali.',
            ],
            steps: [
              {
                step: 1,
                title: 'Lepas sepatu di pintu masuk (Соблечи чевли)',
                detail:
                  'Saat masuk rumah (на гости — na gos-ti), selalu lepaskan sepatu di depan pintu kecuali tuan rumah bersikeras sebaliknya. Biasanya Anda akan langsung ditawari sandal rumah (папучи / влечки).',
                proTip: 'Selalu pakai kaus kaki rapi ketika diundang makan malam!',
              },
              {
                step: 2,
                title: 'Bawa oleh-oleh kecil (Подарок)',
                detail:
                  'Hindari datang dengan tangan kosong. Sebungkus kopi (кафе), cokelat, kue manis, atau buah segar sudah sangat dihargai. Jika membawa bunga untuk perayaan, pilih jumlah ganjil (mis. 3 atau 5 tangkai) karena jumlah genap umumnya diasosiasikan dengan acara duka.',
              },
              {
                step: 3,
                title: 'Nikmati kopi & obrolan santai',
                detail:
                  'Tamu hampir selalu disuguhi kopi panas (турско кафе), air, jus, atau manisan buah (слатко). Mampir hanya 10 menit bisa dianggap terlalu terburu-buru—luangkan waktu untuk mengobrol hangat!',
              },
              {
                step: 4,
                title: 'Ucapkan "На здравје!" di waktu yang tepat',
                detail:
                  'Ucapkan На здравје! (na ZDRAV-ye!) saat bersulang minuman, saat seseorang bersin, atau bahkan setelah menikmati hidangan bersama (bermakna "semoga membawa kesehatan").',
              },
              {
                step: 5,
                title: 'Puji tuan rumah saat berpamitan',
                detail:
                  'Tutup kunjungan dengan "Фала многу за гостопримството!" (Terima kasih banyak atas jamuan hangatnya!) atau "Сѐ беше многу вкусно!" (Semuanya sangat lezat!).',
              },
            ],
          },
          {
            heading: 'Hari Raya Penting & Sapaan Toleransi',
            paragraphs: [
              'Makedonia Utara adalah masyarakat majemuk dengan tradisi Ortodoks dan komunitas Muslim yang kuat. Mengetahui nama dan waktu perayaan utama membuat Anda selalu tepat memberi ucapan selamat.',
            ],
            table: {
              headers: ['Hari Raya', 'Pelafalan', 'Waktu & Makna', 'Ucapan Selamat'],
              rows: [
                ['Куќна слава / Слава', 'KUKY-na SLA-va', 'Hari santo pelindung keluarga/rumah Ortodoks; makan besar & berkumpulnya kerabat', 'Честита слава! / За многу години!'],
                ['Бадник & Божиќ', 'BAD-nik & BO-zhiky', '6 Jan (malam Natal, roti koin паричка) & 7 Jan (Natal Ortodoks, kalender Julian)', 'Честит Божиќ! / Христос се роди!'],
                ['Велигден', 'VE-lig-den', 'Paskah Ortodoks (musim semi), tradisi telur rebus cat merah (црвени јајца)', 'Христос воскресе! → Навистина воскресе!'],
                ['Бајрам', 'BAY-ram', 'Idul Fitri & Idul Adha (dirayakan komunitas Muslim Makedonia Utara)', 'Честит Бајрам! / Честит празник!'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Sapaan Serbaguna: "За многу години!"',
              body: 'Bingung mau mengucapkan apa saat hari raya apa pun? Frasa emas "За многу години!" (Za mnogu godini! — za MNO-gu GO-di-ni! = Semoga berlangsung bertahun-tahun ke depan / panjang umur dan bahagia!) aman, hangat, dan selalu diterima di hampir setiap hari raya tradisional Makedonia.',
            },
          },
          {
            heading: 'Contoh Dialog Hangat Saat Bertamu (На гости)',
            callout: {
              variant: 'script',
              title: 'Masuk Rumah, Minum Kopi & Berpamitan',
              body: 'Ucapkan kalimat pendek ini agar suasana kunjungan terasa santai dan penuh hormat.',
              bullets: [
                'Tuan rumah: Добредојдовте! Повелете, влезете! (Dobredojdovte! Povelete, vlezete! = Selamat datang! Silakan masuk!)',
                'Anda: Добро вечер! Ова е мал подарок за вас. (Dobro vecher! Ova e mal podarok za vas. = Selamat malam! Ini sedikit buah tangan untuk Anda.)',
                'Tuan rumah: Фала многу! Еве папучи. Што сакате, кафе или сок? (Fala mnogu! Eve papuchi. Shto sakate, kafe ili sok? = Terima kasih banyak! Ini sandal rumah. Mau minum kopi atau jus?)',
                'Anda: Едно кафе, ве молам. На здравје! (Edno kafe, ve molam. Na zdravje! = Satu kopi, tolong. Semoga sehat selalu!)',
                'Berpamitan: Фала многу за гостопримството! Сѐ беше многу вкусно! (Fala mnogu za gostoprimstvoto! Se beshe mnogu vkusno! = Terima kasih banyak atas jamuannya! Semuanya sangat lezat!)',
              ],
            },
          },
          {
            heading: 'Jembatan Budaya Bali ↔ Makedonia Utara',
            callout: {
              variant: 'bali',
              title: 'Mengapa Orang Bali Cepat Merasa "Di Rumah" di Makedonia?',
              body: 'Banyak benang merah indah antara budaya South Bali dan Makedonia Utara: (1) Melepas alas kaki sebelum masuk rumah sebagai tanda hormat dan kebersihan; (2) Kuatnya tradisi hari raya keluarga seperti Galungan, Kuningan, dan odalan yang paralel dengan kehangatan куќна слава, Божиќ, dan Велигден tempat seluruh kerabat berkumpul menghormati leluhur; (3) Tata krama bahasa sopan (alus vs kepara di Bali ↔ Вие vs Ти di Makedonia); dan (4) Semangat mendoakan sesama ("rahayu" ↔ "На здравје!").',
            },
          },
        ],
      },
      {
        id: 'm12-l3',
        title: 'Percakapan Lengkap Sehari-hari & Strategi Belajar Mandiri (Mode Tanpa Latin)',
        duration: '23 menit',
        summary:
          'Rangkai seluruh bekal Modul 1–12 menjadi dialog nyata yang mengalir dari pagi hingga malam, lalu aktifkan strategi kemandirian membaca aksara Sirilik penuh tanpa bantuan Latin!',
        keyTakeaways: [
          'Sekarang Anda mampu menjalani hari penuh di Makedonia: menyewa, belanja, makan, naik bus, kerja, berobat, hingga bertamu.',
          'Gunakan pengaturan "Sembunyikan Latin" (Mode Tanpa Latin) di aplikasi ini secara bertahap agar mata Anda terbiasa langsung membaca Sirilik.',
          'Kunci kefasihan A1→A2 adalah 10–15 menit paparan nyata per hari: papan jalan, struk belanja, lagu, dan sapaan singkat ke tetangga.',
        ],
        sections: [
          {
            heading: 'Satu Hari Penuh dalam Bahasa Makedonia',
            paragraphs: [
              'Coba baca percakapan pendek di bawah ini dengan lantang. Perhatikan betapa banyak kata yang sekarang sudah langsung "klik" tanpa harus mengeja satu per satu!',
            ],
            callout: {
              variant: 'script',
              title: 'Mini-Cerita: Pagi hingga Sore di Skopje',
              body: 'Baca kalimat Siriliknya terlebih dulu sebelum mengintip artinya!',
              bullets: [
                'Pagi (Toko Roti / Пекара): Добро утро! Дајте ми еден ѓеврек и едно кафе без шеќер, ве молам. (Selamat pagi! Tolong beri saya satu roti wijen gjevrek dan satu kopi tanpa gula.)',
                'Siang (Kantor / Shift): Извинете, не разбрав. Може ли да повторите побавно? Готово е! (Maaf, saya belum paham. Bisa ulangi lebih pelan? Sudah selesai!)',
                'Sore (Pasar / Пазар): Колку чини пола кило домати? Благодарам, пријатно! (Berapa harga setengah kilo tomat? Terima kasih, permisi/selamat sore!)',
                'Malam (Bertamu / На гости): Добро вечер! Ова е мал подарок за вас. Фала многу за гостопримството! На здравје! (Selamat malam! Ini hadiah kecil untuk Anda. Terima kasih banyak atas jamuannya! Semoga sehat!)',
              ],
            },
          },
          {
            heading: 'Strategi Naik Level: Mode Tanpa Latin (A0 → A1 → A2)',
            paragraphs: [
              'Teks Latin (passport style) adalah roda bantu sepeda yang luar biasa saat minggu pertama. Tetapi jika dipakai terus, mata Anda tidak akan pernah benar-benar membaca Sirilik secara otomatis. Berikut peta 4 minggu untuk melepas roda bantu tersebut.',
            ],
            cards: [
              {
                title: 'Minggu 1–2: Lepas Roda Bantu',
                badge: 'Toggle Latin OFF',
                points: [
                  'Matikan tampilan Latin di menu Pengaturan / Latihan Acak aplikasi ini.',
                  'Tetap nyalakan Fonetik hanya saat bertemu kata panjang baru.',
                  'Baca setiap nama jalan, nama toko, dan label kemasan di supermarket langsung dalam Sirilik.',
                ],
                metric: '10 menit / hari',
              },
              {
                title: 'Minggu 3–4: Imersi Harian',
                badge: 'Hidupkan Bahasa',
                points: [
                  'Gunakan kalimat Makedonia singkat setiap kali membeli kopi atau menyapa tetangga (mulai dengan Здраво / Добар ден).',
                  'Catat 3 kata baru per hari dari struk belanja (сметка) atau papan bus ЈСП.',
                  'Latih kembali kata yang paling sering salah lewat menu "Kata Lemah" di Uji Acak.',
                ],
                metric: '3 kata baru / hari',
              },
            ],
          },
          {
            heading: 'Checklist Kesiapan Sebelum Ujian Akhir',
            bullets: [
              {
                label: 'Aksara & Bunyi',
                detail: 'Membaca 31 huruf Sirilik tanpa tertukar "teman palsu" В, Н, Р, С, У, Х, Ј dan memahami tekanan suku kata ke-3 dari belakang.',
              },
              {
                label: 'Tata Bahasa Inti',
                detail: 'Membedakan gender M/F/N dengan artikel akhir -от/-та/-то/-те, konjugasi сум/имам/-а/-е/-и, masa depan ќе, serta bentuk Ме боли/болат.',
              },
              {
                label: 'Keselamatan & Kehidupan Nyata',
                detail: 'Menguasai kalimat alergi & makanan (без свинско, халал, луто), nomor darurat 112/192/193/194, dan prosedur wajib бел картон.',
              },
              {
                label: 'Budaya & Etika',
                detail: 'Tahu kapan memakai Вие vs Ти, adat lepas sepatu saat bertamu, dan arti hangat di balik На здравје! dan За многу години!.',
              },
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Selamat! Anda Siap Menjelajahi Ujian Akhir',
              body: 'Jangan takut membuat salah saat berbicara dengan warga lokal. Orang Makedonia biasanya langsung tersenyum kagum setiap kali mendengar orang dari Indonesia atau Bali berusaha mengucapkan beberapa kata dalam bahasa mereka—bahkan jika tata bahasanya belum sempurna. Честитки за вашиот успех! (Chestitki za vashiot uspeh! — CES-tit-ki za VA-syi-ot US-peh! = Selamat atas keberhasilan Anda!)',
            },
          },
          {
            heading: 'Tantangan Interaktif: Koper 4 Musim & Etika Budaya',
            paragraphs: [
              'Tutup perjalanan 12 modul Anda dengan tantangan interaktif mengemas pakaian dari Bali ke 4 musim Makedonia serta menjawab 6 skenario etika bertamu lokal.',
            ],
            labId: 'culture-season-challenge',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm12-q1',
        moduleId: 'm12',
        question: 'Urutan yang benar untuk keempat musim (Semi, Panas, Gugur, Dingin) dalam bahasa Makedonia adalah...',
        options: [
          'зима, есен, лето, пролет',
          'пролет, лето, есен, зима',
          'лето, пролет, зима, есен',
          'есен, зима, пролет, лето',
        ],
        correctIndex: 1,
        explanation:
          'пролет (prolet, F) = semi, лето (leto, N) = panas, есен (esen, F) = gugur, dan зима (zima, F) = dingin.',
      },
      {
        id: 'm12-q2',
        moduleId: 'm12',
        scenario: 'Seorang teman Makedonia bersin di sebelah Anda di ruang kerja.',
        question: 'Ungkapan sopan dan hangat apa yang lazim diucapkan?',
        options: ['На здравје!', 'Соблечи чевли!', 'Колку чини?', 'Нема парно!'],
        correctIndex: 0,
        explanation:
          '"На здравје!" (na ZDRAV-ye!) digunakan baik saat bersulang minuman maupun ketika seseorang bersin ("semoga sehat").',
      },
      {
        id: 'm12-q3',
        moduleId: 'm12',
        question: 'Kapan Hari Natal Ortodoks (Божиќ) dirayakan secara resmi di Makedonia Utara?',
        options: ['25 Desember', '1 Januari', '7 Januari (mengikuti kalender Julian)', '14 Februari'],
        correctIndex: 2,
        explanation:
          'Божиќ (Bozhikj — BO-zhiky) dirayakan setiap 7 Januari menurut kalender Julian, didahului malam Natal (Бадник) pada tanggal 6 Januari.',
      },
      {
        id: 'm12-q4',
        moduleId: 'm12',
        scenario: 'Anda diundang bertamu ke rumah rekan Makedonia untuk pertama kalinya.',
        question: 'Etika mana yang PALING sesuai dengan tradisi setempat (dan selaras dengan adat Bali)?',
        options: [
          'Tetap memakai sepatu bot bersalju sampai ke ruang tamu',
          'Melepas sepatu di pintu masuk dan membawa oleh-oleh kecil seperti kopi atau kue',
          'Membawa bunga berjumlah genap untuk merayakan ulang tahun',
          'Pulang terburu-buru dalam waktu kurang dari 5 menit',
        ],
        correctIndex: 1,
        explanation:
          'Tradisi Makedonia menghormati kebersihan rumah dengan melepas sepatu di pintu masuk, membawa hadiah kecil sederhana, dan menikmati kopi bersama.',
      },
      {
        id: 'm12-q5',
        moduleId: 'm12',
        question: 'Apa arti peringatan cuaca "Има мраз надвор"?',
        options: [
          'Di luar sangat panas dan terik',
          'Di luar ada pelangi indah',
          'Ada es tipis / permukaan membeku yang licin di luar',
          'Matahari terbenam sangat cepat',
        ],
        correctIndex: 2,
        explanation:
          'мраз (mraz, M) berarti es / embun beku yang membuat jalanan sangat licin saat pagi musim dingin.',
      },
      {
        id: 'm12-q6',
        moduleId: 'm12',
        question: 'Ucapan hari raya serbaguna yang berarti "Semoga berlangsung bertahun-tahun ke depan" adalah...',
        options: [
          'За многу години!',
          'Без сметки!',
          'Ми треба кеса!',
          'Интернетот не работи!',
        ],
        correctIndex: 0,
        explanation:
          '"За многу години!" (Za mnogu godini!) adalah ucapan hangat dan sangat populer untuk berbagai hari raya tradisional di Makedonia Utara.',
      },
      {
        id: 'm12-q7',
        moduleId: 'm12',
        question: 'Pasangan perlengkapan musim dingin dan artinya mana yang BENAR?',
        options: [
          'шал = sarung tangan, чизми = topi',
          'маица = jaket tebal, чадор = syal',
          'папучи = mantel salju, јакна = kaus kaki',
          'капа = kupluk/topi, ракавици = sarung tangan, чизми = sepatu bot',
        ],
        correctIndex: 3,
        explanation:
          'капа (topi dingin/kupluk), шал (syal), ракавици (sarung tangan), dan чизми (sepatu bot).',
      },
      {
        id: 'm12-q8',
        moduleId: 'm12',
        question: 'Apa strategi terbaik di bulan pertama setelah lulus 12 modul untuk benar-benar lancar membaca Sirilik?',
        options: [
          'Selalu membaca teks Latin saja agar cepat selesai',
          'Menghindari semua papan tanda berbahasa Makedonia',
          'Hanya menghafal nomor telepon saja',
          'Mengaktifkan Mode Tanpa Latin secara bertahap dan melatih 10–15 menit membaca teks Sirilik nyata tiap hari',
        ],
        correctIndex: 3,
        explanation:
          'Mematikan bantuan Latin secara bertahap memaksa otak langsung mengaitkan huruf Sirilik dengan bunyi dan makna tanpa perantara transliterasi.',
      },
    ],
  },
];
