import { CourseModule } from '../types/course';
import { MODULE_THEMES } from './vocabCategories';

export const MODULES_PART_2: CourseModule[] = [
  // =========================================================================
  // MODULE 5: KATA KERJA & WAKTU
  // =========================================================================
  {
    id: 'm5',
    number: 5,
    shortTitle: 'Kata Kerja & Waktu',
    title: 'Kata Kerja Inti, Konjugasi & Waktu',
    subtitle:
      'Kuasai сум, има/нема, tiga pola konjugasi masa kini (-а, -е, -и), negasi не, masa depan ќе, masa lalu praktis, dan pengenalan aspek.',
    estimatedTime: '45 menit',
    heroImage: './images/m5-verbs.jpg',
    heroCaption: 'Mesin utama kalimat Makedonia: kata kerja berubah sesuai pelaku dan waktu.',
    theme: MODULE_THEMES[5],
    skillsGained: [
      'Menggunakan сум ("adalah/berada") dan има/нема ("punya/ada") dengan tepat',
      'Mengkonjugasi verba masa kini kelas -а, -е, dan -и untuk 6 subjek',
      'Membentuk kalimat negatif dengan не dan masa depan dengan ќе ("akan")',
      'Menceritakan kejadian lalu dengan bentuk praktis (бев, купив, видов, јадев)',
      'Mengenali 10 pasangan aspek imperfektif vs perfektif serta pola сум + -л',
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: 'Kata Kerja сум & има/нема (+ Kontras dengan Bahasa Indonesia)',
        duration: '14 menit',
        summary:
          'Dua kata kerja paling sering muncul di Makedonia: сум (penghubung identitas dan lokasi) serta има/нема (kepemilikan sekaligus "ada / tidak ada").',
        keyTakeaways: [
          'Berbeda dari Bahasa Indonesia, kalimat identitas/lokasi dalam bahasa Makedonia WAJIB memakai сум/си/е/сме/сте/се di masa kini.',
          'Bentuk сум/си/е/сме/сте/се tidak boleh ditaruh di posisi paling awal kalimat berita — letakkan setelah subjek atau keterangan.',
          'има dan нема punya dua fungsi: berubah bentuk untuk "punya", tetapi tetap invariable (има/нема) untuk "ada / tidak ada".',
        ],
        sections: [
          {
            heading: 'Mengapa сум Wajib Dipakai?',
            paragraphs: [
              'Dalam Bahasa Indonesia, kita bisa langsung berkata "Saya guru", "Dia di Skopje", atau "Kopi ini panas" tanpa kata kerja penghubung. Dalam bahasa Makedonia, kalimat masa kini seperti itu selalu membutuhkan kata kerja bantu сум (sum — "adalah / berada").',
              'Kabar baiknya: karena akhiran kata kerja sudah menunjukkan pelakunya, kata ganti subjek (јас, ти, ние) sering dihilangkan saat mengobrol santai. Hanya ingat satu aturan penting: kata сум/си/е/сме/сте/се tidak pernah berdiri di kata paling pertama dalam kalimat pernyataan!',
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Kontras Cepat: Indonesia vs Makedonia',
              body: 'Jangan menerjemahkan kata per kata tanpa сум! Perhatikan juga posisinya saat subjek dihilangkan:',
              bullets: [
                'Salah: "Сум од Индонезија." (сум di awal kalimat!)',
                'Benar: "Јас сум од Индонезија." (yas sum od in-do-NE-zi-ya) atau "Од Индонезија сум."',
                'Salah: "Тој лекар." (tanpa е)',
                'Benar: "Тој е лекар." (toy e LE-kar) — Dia dokter.',
              ],
            },
          },
          {
            heading: 'Tabel Konjugasi Lengkap сум (Positif & Negatif)',
            paragraphs: [
              'Untuk membuat kalimat negatif, cukup letakkan не (ne — "tidak/bukan") tepat di depan bentuk сум. Saat diucapkan cepat, tekanan suara sering menempel pada не sehingga terdengar tegas.',
            ],
            table: {
              headers: ['Subjek (Sirilik)', 'Latin & Fonetik', 'Positif', 'Negatif', 'Arti'],
              rows: [
                ['јас', 'jas (yas)', 'сум (sum)', 'не сум (NE sum)', 'saya (adalah/berada)'],
                ['ти', 'ti (ti)', 'си (si)', 'не си (NE si)', 'kamu (akrab)'],
                ['тој / таа / тоа', 'toj / taa / toa', 'е (e)', 'не е (NE e)', 'dia (M/F/N) / itu'],
                ['ние', 'nie (NI-e)', 'сме (sme)', 'не сме (NE sme)', 'kami / kita'],
                ['вие', 'vie (VI-e)', 'сте (ste)', 'не сте (NE ste)', 'kalian / Anda (sopan)'],
                ['тие', 'tie (TI-e)', 'се (se)', 'не се (NE se)', 'mereka'],
              ],
            },
          },
          {
            heading: 'Dua Wajah има ("Punya / Ada") dan нема ("Tidak Punya / Tidak Ada")',
            paragraphs: [
              'Kata kerja има (I-ma) adalah sahabat sejati pendatang baru. Bentuk negatifnya menyatu menjadi satu kata: нема (NE-ma) — jadi jangan pernah berkata "не има"!',
              'Yang paling menyenangkan bagi penutur Bahasa Indonesia adalah fungsi keduanya sebagai "ada / tidak ada". Sama persis seperti Bahasa Indonesia, bentuk eksistensial има dan нема tidak berubah meskipun bendanya tunggal maupun jamak.',
            ],
            cards: [
              {
                title: '1. Kepemilikan ("Mempunyai")',
                badge: 'Berubah per subjek',
                points: [
                  'јас имам / немам (I-mam / NE-mam) — saya punya / tidak punya',
                  'ти имаш / немаш (I-masy / NE-masy) — kamu punya',
                  'тој/таа има / нема (I-ma / NE-ma) — dia punya',
                  'ние имаме / немаме (I-ma-me / NE-ma-me) — kami punya',
                  'вие имате / немате (I-ma-te / NE-ma-te) — Anda punya',
                  'тие имаат / немаат (I-ma-at / NE-ma-at) — mereka punya',
                ],
                metric: 'Имам прашање. (Saya punya pertanyaan.)',
              },
              {
                title: '2. Keberadaan ("Ada / Tidak Ada")',
                badge: 'Selalu tetap!',
                points: [
                  'Има аптека тука. (I-ma ap-TE-ka TU-ka) — Ada apotek di sini.',
                  'Нема проблем! (NE-ma PROB-lem) — Tidak masalah!',
                  'Има ли место? (I-ma li MES-to?) — Apakah ada tempat duduk?',
                  'Нема билети за денес. — Tidak ada tiket untuk hari ini.',
                  'Има многу луѓе. — Ada banyak orang.',
                ],
                metric: 'Sama persis seperti "ada"!',
              },
            ],
          },
          {
            heading: 'Contoh Dialog Pendek Sehari-hari',
            callout: {
              variant: 'script',
              title: 'Di Meja Resepsionis / Kenalan Baru',
              body: 'A: Здраво! Од каде сте? (ZDRA-vo! od KA-de ste?) — Halo! Anda dari mana?\nB: Од Индонезија сум, од Бали. (od in-do-NE-zi-ya sum, od BA-li.) — Saya dari Indonesia, dari Bali.\nA: О, убаво! Имате ли прашања? (o, U-ba-vo! I-ma-te li PRA-sya-nya?) — Oh bagus! Apakah Anda punya pertanyaan?\nB: Немам, фала. Има ли интернет тука? (NE-mam, FA-la. I-ma li in-ter-NET TU-ka?) — Tidak ada, terima kasih. Apakah ada internet di sini?\nA: Да, има, нема проблем! (da, I-ma, NE-ma PROB-lem!) — Ya ada, tidak masalah!',
            },
          },
          {
            heading: 'Catatan Rasa Hormat Nusantara & Bali',
            callout: {
              variant: 'bali',
              title: 'Paralel Halus Bali: wenten / ten wenten',
              body: 'Jika Anda terbiasa berbahasa Bali, pola "ada / tidak ada" dengan има / нема terasa sangat akrab — mirip wenten (ada) dan ten wenten (tidak ada) dalam ragam Bali Alus. Bedanya, untuk menunjukkan rasa hormat seperti memakai Alus kepada orang baru atau yang lebih tua, bahasa Makedonia memilih bentuk вие сте (Anda adalah) dan имате (Anda punya), bukan ти си / имаш.',
            },
          },
        ],
      },
      {
        id: 'm5-l2',
        title: 'Konjugasi Present Tiga Pola (-а, -е, -и)',
        duration: '16 menit',
        summary:
          'Bahasa Makedonia tidak memiliki bentuk infinitif! Semua kata kerja dibagi ke dalam tiga kelompok sederhana berdasarkan huruf vokal terakhir bentuk orang ketiga tunggal.',
        keyTakeaways: [
          'Kamus Makedonia menulis kata kerja dalam bentuk "dia" masa kini (mis. зборува, јаде, работи) — bukan bentuk "to + verb".',
          'Akhiran subjek selalu konsisten di ketiga kelas: јас (-ам), ти (-ш), ние (-ме), вие (-те), тие (-ат/-аат).',
          'Untuk menyatakan dua kata kerja berurutan ("mau makan", "bisa pergi"), gunakan penghubung да + kata kerja yang ikut berubah sesuai subjek.',
        ],
        sections: [
          {
            heading: 'Mengenal 3 Kelompok Besar: -а, -е, dan -и',
            paragraphs: [
              'Jangan takut dengan kata "konjugasi"! Di antara bahasa-bahasa Slavia, masa kini bahasa Makedonia termasuk yang paling rapi dan teratur. Cukup lihat huruf terakhir kata kerja bentuk kamus (тој/таа): apakah berakhir dengan -а, -е, atau -и.',
              'Hafalkan sidik jari tiap subjek: saya selalu berakhir -м, kamu -ш, kami -ме, kalian/Anda -те, dan mereka -ат (khusus kelas -а menjadi -аат).',
            ],
            table: {
              headers: [
                'Subjek',
                'Kelas -а: зборува (bicara)',
                'Kelas -е: јаде (makan)',
                'Kelas -и: работи (kerja)',
              ],
              rows: [
                ['јас (-м)', 'зборувам (ZBO-ru-vam)', 'јадам (YA-dam)', 'работам (RA-bo-tam)'],
                ['ти (-ш)', 'зборуваш (ZBO-ru-vasy)', 'јадеш (YA-desy)', 'работиш (RA-bo-tisy)'],
                ['тој/таа/тоа', 'зборува (ZBO-ru-va)', 'јаде (YA-de)', 'работи (RA-bo-ti)'],
                ['ние (-ме)', 'зборуваме (zbo-RU-va-me)', 'јадеме (YA-de-me)', 'работиме (ra-BO-ti-me)'],
                ['вие (-те)', 'зборувате (zbo-RU-va-te)', 'јадете (YA-de-te)', 'работите (ra-BO-ti-te)'],
                ['тие (-ат)', 'зборуваат (zbo-RU-va-at)', 'јадат (YA-dat)', 'работат (RA-bo-tat)'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Jebakan Kecil yang Mudah Diingat',
              body: 'Pada kelas -е dan -и, bentuk "saya" (јас) selalu berubah menjadi -ам, BUKAN *-ем atau *-им! Jadi "saya makan" adalah јадам (bukan *јадем), dan "saya bekerja" adalah работам (bukan *работим). Pada bentuk "mereka" (тие), -е/-и hilang dan langsung jadi -ат (јадат, работат).',
            },
          },
          {
            heading: 'Verba Harian Penting dengan Sedikit Variasi Bunyi',
            paragraphs: [
              'Beberapa kata kerja kelas -е mengandung vokal di akhir akarnya sehingga disisipkan huruf ј (y) atau mengalami penyingkatan agar enak diucapkan. Perhatikan lima verba paling populer berikut:',
            ],
            bullets: [
              {
                label: 'пие (PI-e — minum, kelas -е)',
                detail:
                  'пијам (PI-yam), пиеш, пие, пиеме, пиете, пијат (PI-yat). Contoh: Пијам кафе секое утро. (Saya minum kopi setiap pagi.)',
              },
              {
                label: 'живее (ZHI-ve-e — tinggal, kelas -е)',
                detail:
                  'живеам (ZHI-ve-am), живееш, живее, живееме, живеете, живеат. Contoh: Живеам во Скопје. (Saya tinggal di Skopje.)',
              },
              {
                label: 'знае (ZNA-e — tahu, kelas -е)',
                detail:
                  'Bentuk "saya" disingkat menjadi знам (znam — bukan *знаам!), lalu знаеш, знае, знаеме, знаете, знаат. Contoh: Не знам. (Saya tidak tahu.)',
              },
              {
                label: 'може (MO-zhe — bisa/boleh, kelas -е)',
                detail:
                  'можам (MO-zham), можеш, може, можеме, можете, можат. Contoh: Можеш ли да помогнеш? (Bisakah kamu membantu?)',
              },
              {
                label: 'купува / сака / разбира (kelas -а yang super rapi!)',
                detail:
                  'купувам (membeli), сакам (mau/suka), разбирам (mengerti) — semuanya mengikuti pola persis seperti зборува!',
              },
            ],
          },
          {
            heading: 'Trik Emas Tanpa Infinitif: Pola да + Kata Kerja',
            paragraphs: [
              'Dalam Bahasa Indonesia, dua kata kerja tinggal ditempel begitu saja: "Saya mau makan", "Kami bisa bekerja". Dalam bahasa Makedonia, Anda harus menyisipkan kata kecil да (da) di tengahnya, dan KEDUA kata kerja wajib sesuai dengan pelakunya.',
            ],
            callout: {
              variant: 'example',
              title: 'Polanya Selalu: Verba 1 + да + Verba 2',
              body: 'Amati bagaimana kedua verba kompak menyesuaikan subjek:',
              bullets: [
                'Јас сакам да јадам. (SA-kam da YA-dam) — Saya mau makan.',
                'Ти сакаш да пиеш чај. (SA-kasy da PI-esy cay) — Kamu mau minum teh.',
                'Ние можеме да зборуваме. (MO-zhe-me da zbo-RU-va-me) — Kami bisa berbicara.',
                'Дали сакате да одите? (DA-li SA-ka-te da O-di-te?) — Apakah Anda mau pergi?',
              ],
            },
          },
          {
            heading: 'Daftar Cepat 12 Kata Kerja A1 Menurut Kelasnya',
            cards: [
              {
                title: 'Kelas -а (Paling Banyak)',
                badge: '3sg: -а / 3pl: -аат',
                points: [
                  'сака (SA-ka) — mau / suka',
                  'купува (KU-pu-va) — membeli',
                  'разбира (RAZ-bi-ra) — mengerti',
                  'чека (CE-ka) — menunggu',
                  'слуша (SLU-sya) — mendengarkan',
                  'гледа (GLE-da) — menonton / melihat',
                ],
              },
              {
                title: 'Kelas -е',
                badge: '3sg: -е / 3pl: -ат',
                points: [
                  'јаде (YA-de) — makan',
                  'пие (PI-e) — minum',
                  'живее (ZHI-ve-e) — tinggal',
                  'знае (ZNA-e) — tahu (1sg: знам)',
                  'може (MO-zhe) — bisa / boleh',
                  'пее (PE-e) — menyanyi (1sg: пеам)',
                ],
              },
              {
                title: 'Kelas -и',
                badge: '3sg: -и / 3pl: -ат',
                points: [
                  'оди (O-di) — pergi / berjalan',
                  'работи (RA-bo-ti) — bekerja',
                  'учи (U-ci) — belajar',
                  'прави (PRA-vi) — membuat / melakukan',
                  'седи (SE-di) — duduk',
                  'мисли (MIS-li) — berpikir',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'm5-l3',
        title: 'Negasi не, Masa Depan ќе, Masa Lalu Praktis & Aspek',
        duration: '18 menit',
        summary:
          'Ubah kalimat masa kini menjadi negatif, rencana masa depan ("akan"), dan cerita masa lalu praktis — plus kenali 10 pasangan aspek dan pola сум + -л.',
        keyTakeaways: [
          'Negasi selalu pakai не di depan verba (kecuali има → нема). Masa depan pakai ќе ("akan") tanpa berubah untuk semua subjek; bentuk negatifnya adalah нема да.',
          'Untuk bertahan hidup di level A1, kuasai 10–12 bentuk masa lalu praktis orang pertama (-в): бев, купив, видов, јадев, пиев, отидов, работев.',
          'Aspek membedakan proses/kebiasaan (imperfektif) vs tindakan satu kali tuntas (perfektif); pola сум + -л cukup dikenali dulu saat mendengar orang lokal bercerita.',
        ],
        sections: [
          {
            heading: 'Negasi (не) & Masa Depan dengan ќе ("Akan")',
            paragraphs: [
              'Kabar paling melegakan bagi penutur Bahasa Indonesia: masa depan bahasa Makedonia bekerja persis seperti kata "akan"! Anda cukup menaruh partikel ќе (kye) sebelum kata kerja masa kini. Tidak peduli siapa subjeknya, ќе tidak pernah berubah bentuk.',
              'Hanya hati-hati saat membentuk kalimat negatif masa depan: orang Makedonia hampir selalu memakai нема да (NE-ma da — "tidak akan"), bukan "не ќе".',
            ],
            table: {
              headers: ['Waktu / Pola', 'Rumus', 'Contoh Sirilik (Latin)', 'Arti'],
              rows: [
                ['Positif Sekarang', 'Verba', 'Работам денес. (RA-bo-tam DE-nes)', 'Saya bekerja hari ini.'],
                ['Negatif Sekarang', 'не + Verba', 'Не работам денес. (ne RA-bo-tam DE-nes)', 'Saya tidak bekerja hari ini.'],
                ['Masa Depan', 'ќе + Verba', 'Ќе работам утре. (kye RA-bo-tam U-tre)', 'Saya akan bekerja besok.'],
                ['Negatif Masa Depan', 'нема да + Verba', 'Нема да работам утре. (NE-ma da RA-bo-tam)', 'Saya tidak akan bekerja besok.'],
              ],
            },
            callout: {
              variant: 'warning',
              title: 'Jangan Terkecoh Bunyi ќ!',
              body: 'Partikel ќе (kje) dibaca "kye" lembut — bukan "ce" dan bukan "ke" keras. Kalau Anda mengucapkannya sebelum vokal atau konsonan (mis. ќе одам = kye O-dam, ќе купам = kye KU-pam), katakan mengalir cepat tanpa jeda panjang!',
            },
          },
          {
            heading: 'Masa Lalu Praktis Orang Pertama (Akhiran -в)',
            paragraphs: [
              'Anda tidak perlu menghafal seluruh tabel masa lalu yang rumit di minggu pertama. Mulai dari kata-kata paling berguna berakhiran -в untuk menceritakan apa yang baru saja Anda lakukan ("saya sudah / tadi saya..."):',
            ],
            table: {
              headers: ['Kata Kerja Dasar', 'Saya Dulu / Sudah (јас)', 'Fonetik', 'Contoh Kalimat'],
              rows: [
                ['сум (berada)', 'бев', 'bev', 'Вчера бев во центарот. (Kemarin saya di pusat kota.)'],
                ['има (punya)', 'имав', 'I-mav', 'Имав многу работа. (Saya punya banyak kerjaan.)'],
                ['купи (membeli)', 'купив', 'KU-piv', 'Купив леб и млеко. (Saya sudah beli roti & susu.)'],
                ['види (melihat)', 'видов', 'VI-dov', 'Го видов автобусот. (Saya sudah melihat busnya.)'],
                ['јаде (makan)', 'јадев', 'YA-dev', 'Јадев бурек сабајле. (Tadi pagi saya makan burek.)'],
                ['пие (minum)', 'пиев', 'PI-ev', 'Пиев турско кафе. (Saya minum kopi Turki.)'],
                ['отиде (pergi ke)', 'отидов', 'O-ti-dov', 'Отидов на пазар. (Saya sudah pergi ke pasar.)'],
                ['дојде (datang)', 'дојдов', 'DOY-dov', 'Дојдов од Бали. (Saya datang dari Bali.)'],
                ['работи (bekerja)', 'работев', 'ra-BO-tev', 'Работев до пет часот. (Saya kerja sampai jam 5.)'],
                ['плати (membayar)', 'платив', 'PLA-tiv', 'Платив со картичка. (Saya sudah bayar pakai kartu.)'],
                ['направи (membuat)', 'направив', 'na-PRA-viv', 'Направив грешка. (Saya membuat kesalahan.)'],
                ['каже (mengatakan)', 'кажав', 'KA-zhav', 'Ти кажав вчера. (Saya sudah beri tahu kemarin.)'],
              ],
            },
          },
          {
            heading: 'Pengenalan Aspek: 10 Pasangan Kata Kerja Wajib Kenal',
            paragraphs: [
              'Hampir setiap aksi dalam bahasa Makedonia punya dua saudara kembar: Imperfektif (proses yang berlangsung atau kebiasaan rutin — mirip "sedang / biasa") dan Perfektif (satu kali tindakan sampai tuntas — mirip "selesai / sekaligus").',
              'Tips emas untuk pemula: verba perfektif hampir tidak pernah dipakai sendirian di kalimat masa kini! Ia selalu muncul setelah да, ќе, atau di masa lalu (-в). Bandingkan: Секој ден купувам леб (rutin, impf) vs Ќе купам леб (sekali nanti, pf).',
            ],
            table: {
              headers: ['#', 'Imperfektif (Rutin/Proses)', 'Perfektif (Satu Kali Tuntas)', 'Arti'],
              rows: [
                ['1', 'купува (KU-pu-va)', 'купи (KU-pi)', 'membeli'],
                ['2', 'дава (DA-va)', 'даде (DA-de)', 'memberi'],
                ['3', 'зема (ZE-ma)', 'земе (ZE-me)', 'mengambil'],
                ['4', 'прашува (PRA-syu-va)', 'праша (PRA-sya)', 'bertanya'],
                ['5', 'кажува (KA-zhu-va)', 'каже (KA-zhe)', 'mengatakan'],
                ['6', 'плаќа (PLA-kya)', 'плати (PLA-ti)', 'membayar'],
                ['7', 'прави (PRA-vi)', 'направи (na-PRA-vi)', 'membuat / melakukan'],
                ['8', 'чита (CI-ta)', 'прочита (pro-CI-ta)', 'membaca'],
                ['9', 'пишува (PI-syu-va)', 'напише (na-PI-sye)', 'menulis'],
                ['10', 'доаѓа (DO-a-gya)', 'дојде (DOY-de)', 'datang'],
              ],
            },
          },
          {
            heading: 'Kotak Pengenalan: Pola сум + Partisip -л ("Pernah / Sudah / Katanya")',
            callout: {
              variant: 'example',
              title: 'Cukup Kenali Dulu — Sering Banget Terdengar!',
              body: 'Saat mengobrol santai, orang Makedonia sering menggabungkan сум/си/сме/сте + kata kerja berakhiran -л (M), -ла (F), -ло (N), atau -ле (PL) untuk menceritakan pengalaman ("pernah"), hal yang tidak dilihat langsung, atau status selesai. Khusus orang ketiga (тој/таа/тие), kata е/се bahkan dibuang!',
              bullets: [
                'Сум бил во Охрид. (pria) / Сум била во Охрид. (wanita) — Saya pernah ke Ohrid.',
                'Дали си пробал ајвар? (pria) / пробала (wanita) — Apakah kamu pernah mencoba ajvar?',
                'Тој отишол дома. (tanpa е!) — Katanya dia sudah pulang ke rumah.',
                'Таа купила свежо овошје. — Dia (diketahui/katanya) membeli buah segar.',
                'Strategi A1: Anda cukup mengenali maknanya saat mendengar. Untuk berbicara aktif, pakai бев, купив, видов, јадев dulu!',
              ],
            },
          },
          {
            heading: 'Studio Konjugasi Kata Kerja Interaktif',
            paragraphs: [
              'Uji coba langsung 10 kata kerja inti Makedonia lintas waktu: Masa Kini, Negasi не, Masa Depan ќе, dan Masa Lalu -в untuk semua 6 subjek.',
            ],
            labId: 'verb-conjugation-studio',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm5-q1',
        moduleId: 'm5',
        question: 'Bagaimana cara yang BENAR untuk mengatakan "Saya dari Indonesia" tanpa kata ganti јас?',
        scenario: 'Anda memperkenalkan diri secara singkat di tempat kerja baru di Skopje.',
        options: [
          'Сум од Индонезија.',
          'Од Индонезија сум.',
          'Индонезија е сум.',
          'Јас од Индонезија.',
        ],
        correctIndex: 1,
        explanation:
          'Bentuk сум/си/е/сме/сте/се tidak boleh berada di awal kalimat pernyataan! Jika tanpa јас, taruh di posisi kedua: "Од Индонезија сум." (atau pakai subjek: "Јас сум од Индонезија.").',
      },
      {
        id: 'm5-q2',
        moduleId: 'm5',
        question: 'Apa bentuk negatif alami dari kalimat "Имам картичка" (Saya punya kartu)?',
        options: ['Не имам картичка.', 'Немам картичка.', 'Нема да имам картичка.', 'Не сум картичка.'],
        correctIndex: 1,
        explanation:
          'Kata kerja има selalu menyatu dengan не menjadi нема (немам, немаш, нема...). Jangan pernah mengucapkan "не имам".',
      },
      {
        id: 'm5-q3',
        moduleId: 'm5',
        question: 'Manakah kalimat yang tepat untuk "Di sini tidak ada apotek"?',
        options: ['Овде не е аптека.', 'Овде нема аптека.', 'Овде немам аптека.', 'Овде не сум аптека.'],
        correctIndex: 1,
        explanation:
          'Untuk makna eksistensial "tidak ada" (benda/tempat tidak tersedia), bahasa Makedonia selalu memakai bentuk tetap нема, sama seperti Bahasa Indonesia "tidak ada".',
      },
      {
        id: 'm5-q4',
        moduleId: 'm5',
        question: 'Pilih konjugasi masa kini yang benar untuk "јас" pada verba работење / работи (bekerja):',
        options: ['јас работим', 'јас работам', 'јас работиш', 'јас работат'],
        correctIndex: 1,
        explanation:
          'Semua verba kelas -а, -е, maupun -и selalu berakhir -ам pada subjek јас! Jadi работам (bukan *работим) dan јадам (bukan *јадем).',
      },
      {
        id: 'm5-q5',
        moduleId: 'm5',
        question: 'Lengkapi kalimat: "Сакам ___ пијам чај." (Saya mau minum teh.)',
        options: ['ќе', 'ли', 'да', 'не'],
        correctIndex: 2,
        explanation:
          'Karena bahasa Makedonia tidak memiliki infinitif, dua kata kerja selalu dihubungkan oleh да: "Сакам да пијам чај."',
      },
      {
        id: 'm5-q6',
        moduleId: 'm5',
        question: 'Bagaimana cara mengatakan "Besok saya TIDAK akan bekerja"?',
        options: [
          'Утре не ќе работам.',
          'Утре нема да работам.',
          'Утре не работав.',
          'Утре ќе нема работам.',
        ],
        correctIndex: 1,
        explanation:
          'Bentuk negatif standar untuk masa depan (ќе + verba) adalah нема да + verba: "Утре нема да работам."',
      },
      {
        id: 'm5-q7',
        moduleId: 'm5',
        question: 'Anda ingin menceritakan "Kemarin saya sudah membeli roti dan air". Kata kerja mana yang tepat?',
        options: ['купувам', 'ќе купам', 'купив', 'купиш'],
        correctIndex: 2,
        explanation:
          'купив (KU-piv) adalah bentuk masa lalu praktis orang pertama dari verba perfektif купи ("sudah membeli sekali tuntas").',
      },
      {
        id: 'm5-q8',
        moduleId: 'm5',
        question: 'Seseorang berkata kepada Anda: "Дали си бил во Охрид?" Apa maksud kalimat ini?',
        options: [
          'Kapan kamu akan berangkat ke Ohrid?',
          'Apakah kamu pernah berada / berkunjung ke Ohrid?',
          'Apakah kamu bekerja di Ohrid?',
          'Di mana halte bus ke Ohrid?',
        ],
        correctIndex: 1,
        explanation:
          'Pola си + бил (dari сум + l-participle) menyatakan pengalaman masa lalu: "Apakah kamu pernah ke Ohrid?" (untuk lawan bicara perempuan dipakai си била).',
      },
    ],
  },

  // =========================================================================
  // MODULE 6: MAKANAN & DIET
  // =========================================================================
  {
    id: 'm6',
    number: 6,
    shortTitle: 'Makanan & Diet',
    title: 'Makanan, Budaya Kopi & Panduan Diet',
    subtitle:
      'Nikmati пекара, kopi kental, dan hidangan khas Balkan — lengkap dengan frasa aman untuk cek babi (свинско), halal, vegetarian, pedas (луто), dan alergi.',
    estimatedTime: '45 menit',
    heroImage: './images/m6-food.jpg',
    heroCaption: 'Dari aroma бурек hangat di pagi hari sampai keamanan makanan bagi pendatang Indonesia.',
    theme: MODULE_THEMES[6],
    skillsGained: [
      'Mengenali menu sarapan пекара, kopi lokal, dan hidangan khas Makedonia',
      'Memesan makanan dan meminta tagihan dengan sopan di кафана atau restoran',
      'Menanyakan kandungan babi (свинско), lemak babi, alkohol, dan opsi halal/vegetarian',
      'Mengatur tingkat pedas (луто vs благо) dan menyatakan alergi makanan dengan jelas',
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: 'Sarapan, Пекара, Budaya Kopi & Hidangan Khas Makedonia',
        duration: '14 menit',
        summary:
          'Kenali dunia kuliner harian Makedonia: roti panggang hangat setiap pagi di пекара, tradisi ngopi santai berjam-jam, dan hidangan wajib coba.',
        keyTakeaways: [
          'Di Makedonia, roti (леб) menggantikan nasi sebagai makanan pokok; pagi hari hampir semua warga mampir ke пекара (toko roti).',
          'Kopi tradisional (турско / македонско кафе) mirip kopi tubruk Nusantara — wajib sebut tingkat gula: благо (manis), средно (sedang), atau горко (pahit).',
          'Banyak hidangan memakai keju putih сирење dan paprika panggang (ајвар); tetap tanyakan komposisi daging pada бурек dan ќевапи.',
        ],
        sections: [
          {
            heading: 'Selamat Pagi di Пекара (Toko Roti)',
            paragraphs: [
              'Kalau di Indonesia kita mencari bubur ayam atau nasi jinggo pagi-pagi, di Makedonia aroma pertama yang menyapa Anda setiap pagi datang dari пекара (pe-KA-ra — toko roti). Roti selalu dimakan bersama yogurt cair dingin (јогурт, YO-gurt — gurih tawar, bukan manis seperti di supermarket Indonesia!).',
            ],
            cards: [
              {
                title: 'бурек (BU-rek)',
                badge: 'Ikon Sarapan',
                points: [
                  'Pai phyllo berlapis renyah, dijual per seperempat (четврт, CET-vrt).',
                  'Isi umum: сирење (keju), спанаќ (bayam), atau месо (daging).',
                  'Tips penting: tanyakan jenis daging & minyak di бурек со месо!',
                ],
              },
              {
                title: 'ѓеврек (GYEV-rek)',
                badge: 'Praktis & Aman',
                points: [
                  'Roti berbentuk cincin bertabur biji wijen panggang.',
                  'Tekstur luar sedikit renyah, dalam empuk — cocok dipegang sambil naik bus.',
                  'Sering dijual di gerobak pagi atau пекара.',
                ],
              },
              {
                title: 'кифла (KIF-la) & баница',
                badge: 'Favorit Kantor',
                points: [
                  'кифла: roti sabit lembut, polos atau isi keju putih.',
                  'баница / зелник (BA-ni-tsa / ZEL-nik): pai tipis gulung isi daun bawang, labu, atau keju.',
                ],
              },
            ],
          },
          {
            heading: 'Budaya Kopi: Lebih Santai dari "Kopi To-Go"',
            paragraphs: [
              'Orang Makedonia mencintai budaya nongkrong ngopi yang hangat dan pelan (полека, po-LE-ka) — sangat cocok dengan jiwa masyarakat Indonesia yang suka mengobrol santai! Satu cangkir kecil bisa menemani obrolan 1 hingga 2 jam tanpa pelayan mendesak Anda segera pergi.',
            ],
            table: {
              headers: ['Minuman', 'Fonetik', 'Catatan Penting Saat Memesan'],
              rows: [
                ['турско / македонско кафе', 'TUR-sko KA-fe', 'Kopi tubruk kental dengan ampas; sangat mirip kopi Bali!'],
                ['благо / средно / горко', 'BLA-go / SRED-no / GOR-ko', 'Pilihan gula kopi: manis / sedang / pahit (tanpa gula).'],
                ['еспресо / макијато', 'es-PRE-so / ma-ki-YA-to', 'Sangat populer di kafe modern; макијато = espresso + busa susu.'],
                ['нес кафе', 'nes KA-fe', 'Kopi instan kocok dingin/panas, favorit musim panas.'],
                ['планински чај', 'pla-NIN-ski cay', 'Teh herbal gunung Balkan, harum dan hangat di musim dingin.'],
              ],
            },
          },
          {
            heading: '6 Hidangan Khas Makedonia yang Wajib Dikenal',
            table: {
              headers: ['Hidangan', 'Fonetik', 'Isi & Gambaran Rasa'],
              rows: [
                ['ајвар', 'AY-var', 'Selai paprika merah panggang dengan minyak & garam — teman wajib roti!'],
                ['гравче тавче', 'GRAV-ce TAV-ce', 'Kacang putih panggang dalam mangkuk tanah liat; kaya rasa paprika (cek bila ditambah sosis!).'],
                ['шопска салата', 'SYOP-ska sa-LA-ta', 'Tomat, timun, bawang merah segar dengan gunungan keju putih parut (сирење).'],
                ['таратор', 'TA-ra-tor', 'Sup dingin dari yogurt, timun parut, bawang putih, dan minyak zaitun — segar di musim panas!'],
                ['ќевапи', 'kye-VA-pi', 'Daging cincang panggang berbentuk gulungan kecil, biasa disajikan dengan roti сомун dan bawang.'],
                ['пинџур', 'PIN-jur', 'Saus panggang terong dan paprika, sedikit lebih bertekstur dari ајвар.'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Makanan Pokok: Nasi Berubah Jadi Roti',
              body: 'Jika Anda rindu nasi (ориз, O-riz), restoran Balkan umumnya tetap punya hidangan nasi panggang atau суп/тавче со ориз — atau Anda selalu bisa memasak sendiri di apartemen dengan beras dari supermarket lokal seperti Vero, Tinex, atau Ramstore.',
            },
          },
          {
            heading: 'Satu Kata "Teman Palsu" Kafe',
            callout: {
              variant: 'warning',
              title: 'Кафана ≠ Kafe Estetik!',
              body: 'Kata кафана (ka-FA-na) terdengar mirip "kafe", tetapi di Makedonia maknanya adalah rumah makan/tavern tradisional dengan porsi besar, hidangan panggang, salad, dan suasana hangat bersama keluarga. Jika ingin tempat ngopi santai modern, cari кафуле (ka-FU-le) atau кафич (KA-fic).',
            },
          },
        ],
      },
      {
        id: 'm6-l2',
        title: 'Memesan Makanan & Minuman dengan Sopan di Кафана / Restoran',
        duration: '13 menit',
        summary:
          'Latih urutan memesan makanan dari masuk pintu, meminta rekomendasi, menambah minuman, hingga meminta tagihan (сметката) dengan sopan.',
        keyTakeaways: [
          'Gunakan Би сакал... (pria) / Би сакала... (wanita) atau Може ли... untuk memesan dengan sopan.',
          'Angka satu selalu ikut gender benda: еден бурек (M), една вода (F), едно кафе (N).',
          'Di restoran Balkan, pelayan biasanya tidak langsung mengantar bon — Anda harus memanggil dan berkata "Сметката, ве молам".',
        ],
        sections: [
          {
            heading: 'Langkah Demi Langkah di Meja Restoran',
            steps: [
              {
                step: 1,
                title: 'Minta Meja & Menu',
                detail:
                  'Сакаме маса за двајца, ве молам. (SA-ka-me MA-sa za DVAY-tsa, ve MO-lam) — Kami mau meja untuk dua orang. Lalu: Менито, ве молам. (Me-NI-to, ve MO-lam) — Tolong menunya.',
                proTip: 'Untuk 1 orang: маса за еден (pria) atau за една (wanita).',
              },
              {
                step: 2,
                title: 'Pesan dengan Sopan (Sesuai Gender Pembicara!)',
                detail:
                  'Pria: Би сакал еден бурек со сирење. | Wanita: Би сакала едно кафе и една вода. Atau versi netral untuk semua: Може ли една шопска салата? (Bolehkah saya pesan satu salad shopska?).',
              },
              {
                step: 3,
                title: 'Tambahan & Pujian Rasa',
                detail:
                  'Уште едно, ве молам. (Satu lagi, tolong.) Saat makanan sangat cocok: Многу вкусно! (MNO-gu FKUS-no — Sangat enak!).',
              },
              {
                step: 4,
                title: 'Minta Tagihan & Metode Bayar',
                detail:
                  'Сметката, ве молам. (SMET-ka-ta, ve MO-lam — Tolong tagihannya.) Tambahkan: Може ли со картичка? (Bisa pakai kartu?) atau Во готово (tunai).',
                proTip: 'Tip (бакшиш, BAK-syisy) bersifat opsional namun dihargai sekitar 5–10% atau pembulatan nominal jika layanan sangat ramah.',
              },
            ],
          },
          {
            heading: 'Ingat Gender Saat Memesan Satu Porsi!',
            table: {
              headers: ['Gender Benda', 'Kata "Satu"', 'Contoh Pesanan', 'Arti'],
              rows: [
                ['Maskulin (M)', 'еден (E-den)', 'еден чај / еден бурек / еден леб', 'satu teh / burek / roti'],
                ['Feminin (F)', 'една (ED-na)', 'една вода / една салата / една чорба', 'satu air / salad / sup'],
                ['Netral (N)', 'едно (ED-no)', 'едно кафе / едно пилешко', 'satu kopi / porsi ayam'],
              ],
            },
          },
          {
            heading: 'Kalimat Balasan Pelayan yang Pasti Anda Dengar',
            bullets: [
              {
                label: 'Повелете! (po-VE-le-te)',
                detail: 'Silakan duduk / silakan ambil / ini pesanannya.',
              },
              {
                label: 'Што ќе пиете? (syto kye PI-e-te?)',
                detail: 'Anda mau minum apa? (harfiah: "Apa yang akan Anda minum?").',
              },
              {
                label: 'Уште нешто? (USY-te NESY-to?)',
                detail: 'Ada tambahan lain?',
              },
              {
                label: 'Во ред, веднаш. (vo red, VED-nasy)',
                detail: 'Baik, segera kami siapkan.',
              },
              {
                label: 'Пријатен апетит! / На здравје!',
                detail: 'Selamat makan! / Untuk kesehatan! (jawab saja: Фала, исто така! — Terima kasih, sama-sama!).',
              },
            ],
          },
          {
            heading: 'Skrip Lengkap: Memesan di Кафана',
            callout: {
              variant: 'script',
              title: 'Latihan Dialog Singkat',
              body: 'Pelayan: Добар ден, повелете! Што ќе пиете?\nAnda: Добар ден! Една негазирана вода и едно средно турско кафе, ве молам. (Satu air mineral tanpa soda dan satu kopi tubruk gula sedang, tolong.)\nPelayan: Уште нешто за јадење?\nAnda: Би сакал/би сакала гравче тавче и една шопска салата. Без месо, ве молам.\nPelayan: Во ред, веднаш!\n[Setelah selesai]\nAnda: Извинете, сметката, ве молам! Многу вкусно!',
            },
          },
        ],
      },
      {
        id: 'm6-l3',
        title: 'Penting untuk Indonesia/Bali: Babi (свинско), Halal, Vegetarian, Pedas & Alergi',
        duration: '16 menit',
        summary:
          'Pelajaran paling krusial untuk keamanan dan kenyamanan makan di Makedonia: mengenali istilah daging, cek minyak babi, opsi halal/vegetarian, mengatur level pedas, dan menyatakan alergi.',
        keyTakeaways: [
          'Hafalkan kata peringatan utama: свинско (babi), сланина (bacon/lemak babi), dan свинска маст (minyak/lemak babi — kadang dipakai di toko roti!).',
          'Di Skopje, kawasan Стара Чаршија (Old Bazaar) memiliki banyak pilihan restoran halal tradisional; kata "посно" sangat berguna bagi vegetarian/vegan.',
          'Makanan Makedonia cenderung tidak pedas dibanding Indonesia/Bali: gunakan луто (pedas) vs благо/не луто (tidak pedas).',
        ],
        sections: [
          {
            heading: 'Peta Nama Daging Wajib Hafal (Cek Label & Menu!)',
            table: {
              headers: ['Sirilik', 'Latin & Fonetik', 'Arti', 'Status Perhatian'],
              rows: [
                ['свинско (месо)', 'svinsko (SVIN-sko)', 'daging babi', 'Waspada! Sangat umum di Balkan'],
                ['сланина', 'slanina (sla-NI-na)', 'bacon / lemak babi asap', 'Waspada! Sering ditabur di salad/sup'],
                ['свинска маст', 'svinska mast (SVIN-ska mast)', 'minyak / lemak babi', 'Waspada! Cek roti & kue tradisional'],
                ['пилешко (месо)', 'pileshko (PI-lesy-ko)', 'daging ayam', 'Umum — cek apakah halal/bumbu babi'],
                ['говедско / јунешко', 'govedsko / juneshko', 'daging sapi / sapi muda', 'Sering dipakai di sup & panggang'],
                ['телешко', 'teleshko (TE-lesy-ko)', 'daging sapi muda (veal)', 'Lembut, populer di кафана'],
                ['јагнешко', 'jagneshko (YAG-nesy-ko)', 'daging domba / kambing', 'Favorit saat perayaan'],
                ['риба', 'riba (RI-ba)', 'ikan', 'Umum di Ohrid (ikan trout пастрмка)'],
              ],
            },
            callout: {
              variant: 'safety',
              title: 'Frasa Wajib: Tanpa Babi & Halal',
              body: 'Simpan atau tunjukkan kalimat berikut kepada pelayan, kasir пекара, atau dapur tempat kerja:',
              bullets: [
                'Не јадам свинско. (ne YA-dam SVIN-sko) — Saya tidak makan babi.',
                'Дали има свинско во ова? (DA-li I-ma SVIN-sko vo O-va?) — Apakah ini mengandung babi?',
                'Дали е ова со свинска маст? — Apakah ini dimasak dengan lemak babi?',
                'Дали е халал? (DA-li e HA-lal?) — Apakah ini halal?',
                'Без свинско и без алкохол, ве молам. — Tanpa babi dan tanpa alkohol, tolong.',
                'Info lokal: di sekitar Стара Чаршија (Old Bazaar Skopje) dan beberapa kawasan Muslim lain, mudah ditemui restoran halal daging sapi, domba, dan ayam.',
              ],
            },
          },
          {
            heading: 'Vegetarian & Trik Rahasia Kata "Посно"',
            paragraphs: [
              'Bagi teman-teman dari Indonesia atau Bali yang vegetarian (atau menghindari daging sapi/babi), ada satu kata emas budaya lokal yang sangat menolong: посно (POS-no)! Saat masa puasa Ortodoks, toko roti dan restoran menyediakan menu khusus посно — bebas daging, bebas lemak hewan, bebas susu, dan bebas telur.',
            ],
            bullets: [
              {
                label: 'Не јадам месо. (ne YA-dam ME-so)',
                detail: 'Saya tidak makan daging. (Untuk ikan: и не јадам риба.)',
              },
              {
                label: 'Јас сум вегетаријанец / вегетаријанка.',
                detail: 've-ge-ta-ri-YA-nets (pria) / ve-ge-ta-ri-YAN-ka (wanita).',
              },
              {
                label: 'Дали имате нешто посно? (DA-li I-ma-te NESY-to POS-no?)',
                detail: 'Apakah ada menu puasa (nabati, tanpa daging/susu/telur)?',
              },
              {
                label: 'Hati-hati dengan колбаси / салама!',
                detail: 'Sosis dan daging olahan hampir selalu mengandung campuran daging babi kecuali tertulis khusus пилешки (ayam) atau говедски (sapi) / халал.',
              },
            ],
          },
          {
            heading: 'Pedas (луто) vs Lidah Indonesia & Bali',
            paragraphs: [
              'Mayoritas hidangan Makedonia terasa gurih, segar, dan tidak terlalu pedas. Jadi jika Anda memesan menu bertuliskan луто (LU-to — pedas), sering kali bagi lidah Nusantara hanya terasa hangat ringan — meskipun sesekali ada cabai acar kecil (феферони, fe-fe-RO-ni) yang lumayan nendang!',
            ],
            callout: {
              variant: 'bali',
              title: 'Paralel Bali Selatan: lalah ↔ луто',
              body: 'Dalam bahasa Bali Selatan sehari-hari, kita mengenal kata lalah untuk rasa pedas menggigit seperti sambal. Di Makedonia, padanan langsungnya adalah луто (LU-to) — dan untuk "tidak pedas" pakai не луто (NE LU-to) atau благо (BLA-go, yang juga berarti manis/lembut). Kalau Anda kangen rasa lalah Nusantara, minta serpihan cabai kering lokal bernama буковец (BU-ko-vets)!',
            },
          },
          {
            heading: 'Menyatakan Alergi Makanan Secara Jelas',
            paragraphs: [
              'Gunakan rumus sederhana Имам алергија на... (I-mam a-LER-gi-ya na... — "Saya alergi terhadap...") diikuti bahan berikut:',
            ],
            cards: [
              {
                title: 'Kacang & Biji',
                points: [
                  'кикирики (ki-ki-RI-ki) — kacang tanah',
                  'ореви (O-re-vi) — kenari / walnut',
                  'бадеми (BA-de-mi) — almond',
                ],
              },
              {
                title: 'Susu, Telur & Gandum',
                points: [
                  'млеко (MLE-ko) — susu',
                  'јајца (YAY-tsa) — telur',
                  'глутен (GLU-ten) — gluten / gandum',
                ],
              },
              {
                title: 'Hasil Laut & Lainnya',
                points: [
                  'риба (RI-ba) — ikan',
                  'морски плодови (MOR-ski PLO-do-vi) — seafood',
                  'мед (med) — madu',
                ],
              },
            ],
          },
          {
            heading: 'Perakit Kartu Pesanan & Diet Interaktif',
            paragraphs: [
              'Susun pesanan nyata untuk пекара atau кафана lengkap dengan filter tanpa babi, halal, vegetarian, pedas, tanpa alkohol, dan alergi — lalu salin teks Siriliknya untuk ditunjukkan di layar HP!',
            ],
            labId: 'food-dietary-builder',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm6-q1',
        moduleId: 'm6',
        question: 'Anda ingin memesan kopi tubruk tradisional Makedonia TANPA gula. Kata apa yang harus dipilih?',
        options: ['благо', 'средно', 'горко', 'луто'],
        correctIndex: 2,
        explanation:
          'Tingkat gula kopi tradisional: благо = manis, средно = sedang, горко (GOR-ko) = pahit / tanpa gula.',
      },
      {
        id: 'm6-q2',
        moduleId: 'm6',
        question: 'Manakah arti yang paling tepat untuk kata "кафана" (ka-FA-na) di Makedonia?',
        options: [
          'Kedai kopi cepat saji khusus pesan bawa pulang',
          'Restoran/tavern tradisional dengan porsi makan lengkap',
          'Toko roti khusus sarapan pagi',
          'Toko buah di pasar terbuka',
        ],
        correctIndex: 1,
        explanation:
          'Awas teman palsu! кафана adalah rumah makan/tavern tradisional untuk makan berat dan bersantai, sedangkan kedai kopi modern disebut кафуле / кафич.',
      },
      {
        id: 'm6-q3',
        moduleId: 'm6',
        question: 'Di meja kasir пекара, Anda melihat tulisan "со свинско" pada sebuah roti. Artinya?',
        options: ['Dengan keju putih', 'Dengan ayam', 'Dengan daging babi', 'Dengan bayam'],
        correctIndex: 2,
        explanation:
          'свинско (SVIN-sko) berarti daging babi — kata peringatan wajib untuk menghindari babi. Untuk ayam gunakan пилешко.',
      },
      {
        id: 'm6-q4',
        moduleId: 'm6',
        question: 'Pilih kombinasi "satu" + makanan yang BENAR secara gender:',
        options: ['еден вода', 'една бурек', 'едно кафе', 'една леб'],
        correctIndex: 2,
        explanation:
          'кафе adalah kata benda Netral sehingga memakai едно кафе. Bentuk lain yang benar: една вода (F), еден бурек (M), еден леб (M).',
      },
      {
        id: 'm6-q5',
        moduleId: 'm6',
        question: 'Anda selesai makan di restoran dan ingin membayar. Kalimat sopan apa yang diucapkan?',
        options: [
          'Менито, ве молам.',
          'Сметката, ве молам.',
          'Уште нешто, ве молам.',
          'Пријатен апетит!',
        ],
        correctIndex: 1,
        explanation:
          'Pelayan biasanya menunggu Anda meminta tagihan dengan berkata "Сметката, ве молам." (SMET-ka-ta, ve MO-lam).',
      },
      {
        id: 'm6-q6',
        moduleId: 'm6',
        question: 'Apa keuntungan besar kata "посно" (POS-no) bagi pendatang vegetarian/vegan di Makedonia?',
        options: [
          'Artinya porsi makanan lebih murah separuh harga',
          'Artinya makanan puasa Ortodoks tanpa daging, susu, dan telur',
          'Artinya makanan disajikan sangat pedas',
          'Artinya makanan bebas garam',
        ],
        correctIndex: 1,
        explanation:
          'Menu посно sangat mudah ditemukan di пекара dan restoran lokal — bebas daging, lemak hewan, susu, dan telur.',
      },
      {
        id: 'm6-q7',
        moduleId: 'm6',
        question: 'Seorang teman Indonesia mengatakan "Не јадам луто". Apa maksudnya?',
        options: [
          'Saya tidak makan babi.',
          'Saya tidak makan pedas.',
          'Saya tidak minum kopi.',
          'Saya alergi kacang.',
        ],
        correctIndex: 1,
        explanation:
          'луто (LU-to) berarti pedas (padanan kata lalah di Bali Selatan). "Не јадам луто" = saya tidak makan pedas.',
      },
      {
        id: 'm6-q8',
        moduleId: 'm6',
        question: 'Bahan apakah yang harus Anda sebut jika alergi kacang tanah ("Имам алергија на...")?',
        options: ['кикирики', 'сирење', 'пиперки', 'пекара'],
        correctIndex: 0,
        explanation:
          'кикирики (ki-ki-RI-ki) = kacang tanah. сирење = keju, пиперки = paprika/cabai, пекара = toko roti.',
      },
    ],
  },

  // =========================================================================
  // MODULE 7: KOTA & TRANSPORTASI
  // =========================================================================
  {
    id: 'm7',
    number: 7,
    shortTitle: 'Kota & Transportasi',
    title: 'Menjelajahi Kota, Arah & Transportasi',
    subtitle:
      'Baca papan penunjuk Sirilik, kuasai arah kiri/kanan/lurus dan kata depan lokasi, serta naik bus kota (ЈСП), taksi berargo, dan bus antarkota Skopje–Ohrid–Bitola.',
    estimatedTime: '45 menit',
    heroImage: './images/m7-city.jpg',
    heroCaption: 'Bergerak mandiri di Skopje, Ohrid, dan Bitola dengan percaya diri.',
    theme: MODULE_THEMES[7],
    skillsGained: [
      'Mengenali tempat-tempat penting kota dan papan penunjuk umum berbahasa Sirilik',
      'Menanyakan arah dengan sopan serta memahami лево, десно, право, пред, зад, до',
      'Menggunakan bus kota ЈСП dan berkomunikasi dengan sopir taksi (taksimeter!)',
      'Membeli tiket bus antarkota untuk rute Skopje – Ohrid – Bitola',
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: 'Tempat Penting di Kota & Membaca Papan Penunjuk',
        duration: '13 menit',
        summary:
          'Peta kosakata wajib untuk navigasi harian: bandara, terminal, apotek, bank, pasar, tempat ibadah, dan rambu penting di pintu gedung.',
        keyTakeaways: [
          'Banyak nama tempat di papan kota sangat mirip kata internasional setelah Anda mengenali Sirilik (аеродром, аптека, банка, хотел, маркет).',
          'Di beberapa kota (termasuk bagian Skopje), rambu bisa tampil dwibahasa (Makedonia–Albania) atau memakai Latin paspor di baris bawah.',
          'Hafalkan papan praktis: ВЛЕЗ (masuk), ИЗЛЕЗ (keluar), ОТВОРЕНО (buka), ЗАТВОРЕНО (tutup), dan ТУРКАЈ/ВЛЕЧИ (dorong/tarik).',
        ],
        sections: [
          {
            heading: 'Daftar Tempat Penting di Kota (Dengan Gender)',
            table: {
              headers: ['Tempat (Sirilik)', 'Gender', 'Latin & Fonetik', 'Arti'],
              rows: [
                ['аеродром', 'M', 'aerodrom (a-e-ro-DROM)', 'bandara'],
                ['автобуска станица', 'F', 'avtobuska stanica (av-to-BUS-ka STA-ni-tsa)', 'terminal bus'],
                ['железничка станица', 'F', 'zheleznichka stanica', 'stasiun kereta'],
                ['центар / плоштад', 'M', 'centar / ploshtad', 'pusat kota / alun-alun'],
                ['аптека', 'F', 'apteka (ap-TE-ka)', 'apotek'],
                ['болница', 'F', 'bolnica (BOL-ni-tsa)', 'rumah sakit'],
                ['банка / банкомат', 'F / M', 'banka / bankomat', 'bank / mesin ATM'],
                ['пошта', 'F', 'poshta (POSY-ta)', 'kantor pos'],
                ['полиција', 'F', 'policija (po-LI-tsi-ya)', 'kantor polisi'],
                ['пазар / супермаркет', 'M', 'pazar / supermarket', 'pasar tradisional / supermarket'],
                ['џамија', 'F', 'dzhamija (ja-MI-ya)', 'masjid'],
                ['црква', 'F', 'crkva (TSRK-va)', 'gereja'],
              ],
            },
          },
          {
            heading: 'Membaca Papan Pintu & Jalan Sekali Pandang',
            cards: [
              {
                title: 'Pintu & Jam Buka',
                badge: 'Harian',
                points: [
                  'ВЛЕЗ (vlez) — MASUK',
                  'ИЗЛЕЗ (IZ-lez) — KELUAR',
                  'ОТВОРЕНО (ot-VO-re-no) — BUKA',
                  'ЗАТВОРЕНО (zat-VO-re-no) — TUTUP',
                  'ТУРКАЈ (TUR-kay) — DORONG',
                  'ВЛЕЧИ (VLE-ci) — TARIK',
                ],
              },
              {
                title: 'Jalan & Fasilitas Umum',
                badge: 'Navigasi',
                points: [
                  'ЗАБРАНЕТО (zab-RA-ne-to) — DILARANG',
                  'ПЕШАЧКИ ПРЕМИН — zebra cross',
                  'ПАРКИНГ — parkir',
                  'ТОАЛЕТ / ВЦ (to-a-LET) — toilet',
                  'НЕМА ИЗЛЕЗ — jalan buntu',
                  'ВНИМАНИЕ (vni-MA-ni-ye) — perhatian / awas',
                ],
              },
            ],
            callout: {
              variant: 'tip',
              title: 'Trik Membaca Rambu Jalan di Skopje & Sekitarnya',
              body: 'Saat naik bus atau berjalan kaki di wilayah barat/utara Makedonia (seperti Skopje, Tetovo, atau Struga), papan jalan sering ditulis dwibahasa: Makedonia (Sirilik) dan Albania (Latin), atau dengan transliterasi Latin di bawahnya. Fokus cari baris Sirilik yang Anda kenal — misalnya БАНКА, АПТЕКА, ЦЕНТАР, atau simbol ikon + panah!',
            },
          },
          {
            heading: 'Latih Mata: Sirilik ke Nama Tempat',
            callout: {
              variant: 'example',
              title: 'Bisakah Anda Menebak Rambu Ini Tanpa Kamus?',
              body: 'Perhatikan "teman palsu" Р=R, С=S, Н=N, В=V, Х=H yang sudah Anda pelajari di Modul 1:',
              bullets: [
                'РЕСТОРАН → res-to-RAN (restoran)',
                'ХОТЕЛ → ho-TEL (hotel)',
                'ПОШТА → POSY-ta (kantor pos)',
                'БОЛНИЦА → BOL-ni-tsa (rumah sakit)',
                'АПТЕКА → ap-TE-ka (apotek)',
              ],
            },
          },
          {
            heading: 'Singkatan Alamat & Fasilitas Praktis di Kota',
            paragraphs: [
              'Saat mengisi formulir, mencari apartemen, atau menunjukkan alamat kepada sopir taksi, Anda akan sering bertemu singkatan jalan berikut bersama tiga tempat super penting bagi pendatang baru:',
            ],
            table: {
              headers: ['Sirilik / Singkatan', 'Latin & Fonetik', 'Arti & Kegunaan'],
              rows: [
                ['улица (ул.)', 'ulica (U-li-tsa)', 'jalan kecil / jalan utama kota'],
                ['булевар (бул.)', 'bulevar (bu-le-VAR)', 'jalan raya lebar / bulevar'],
                ['број (бр.) / кат', 'broj (broy) / kat', 'nomor rumah / lantai gedung'],
                ['дежурна аптека', 'dezhurna apteka (de-ZHUR-na ap-TE-ka)', 'apotek jaga malam / 24 jam'],
                ['меначница', 'menachnica (me-NAC-ni-tsa)', 'penukaran uang (money changer)'],
                ['трафика', 'trafika (TRA-fi-ka)', 'kios pinggir jalan (tiket bus, air, pulsa)'],
              ],
            },
          },
        ],
      },
      {
        id: 'm7-l2',
        title: 'Menanyakan Arah & Kata Depan Lokasi',
        duration: '14 menit',
        summary:
          'Belajar bertanya lokasi secara sopan dan memahami petunjuk arah penting seperti лево, десно, право, пред, зад, dan до — lalu uji langsung di peta mini Skopje.',
        keyTakeaways: [
          'Mulai pertanyaan arah kepada orang asing dengan "Извинете, каде е...?" (sopan, bentuk вие).',
          'Tiga arah utama: лево (kiri), десно (kanan), право (lurus). Hati-hati: право ≠ benar di konteks arah jalan — artinya LURUS!',
          'Kata depan lokasi paling sering: пред (di depan), зад (di belakang), до (di sebelah/sampai), спроти (di seberang), dan меѓу (di antara).',
        ],
        sections: [
          {
            heading: 'Kompas Arah & Kata Depan Lokasi',
            table: {
              headers: ['Sirilik', 'Latin & Fonetik', 'Arti', 'Contoh Praktis'],
              rows: [
                ['лево', 'levo (LE-vo)', 'kiri', 'Свртете лево. (Belok kiri.)'],
                ['десно', 'desno (DES-no)', 'kanan', 'Свртете десно. (Belok kanan.)'],
                ['право', 'pravo (PRA-vo)', 'lurus', 'Одете право! (Jalan lurus!)'],
                ['блиску', 'blisku (BLIS-ku)', 'dekat', 'Аптеката е блиску.'],
                ['далеку', 'daleku (DA-le-ku)', 'jauh', 'Не е далеку оттука.'],
                ['пред', 'pred (pred)', 'di depan', 'пред банката (di depan bank)'],
                ['зад', 'zad (zad)', 'di belakang', 'зад хотелот (di belakang hotel)'],
                ['до', 'do (do)', 'di sebelah / sampai ke', 'до пазарот (di sebelah pasar)'],
                ['спроти', 'sproti (SPRO-ti)', 'di seberang', 'спроти паркот (di seberang taman)'],
                ['меѓу', 'megju (ME-gyu)', 'di antara', 'меѓу банката и поштата'],
              ],
            },
          },
          {
            heading: 'Cara Bertanya Arah & Memahami Jawabannya',
            bullets: [
              {
                label: 'Извинете, каде е...? (iz-VI-ne-te, KA-de e...?)',
                detail: 'Permisi, di manakah...? (mis. Каде е најблиската аптека? = apotek terdekat).',
              },
              {
                label: 'Како да стигнам до...? (KA-ko da STIG-nam do...?)',
                detail: 'Bagaimana saya bisa sampai ke...?',
              },
              {
                label: 'Дали е далеку оттука? / Може ли пеш?',
                detail: 'Apakah jauh dari sini? / Bisa jalan kaki (пеш, pesy)?',
              },
              {
                label: 'Одете право, па кај семафорите свртете лево.',
                detail: 'Jalan lurus, lalu di lampu merah belok kiri.',
              },
              {
                label: 'На аголот, веднаш до маркетот.',
                detail: 'Di pojok/sudut jalan, persis di sebelah minimarket.',
              },
            ],
            callout: {
              variant: 'bali',
              title: 'Sopan Bertanya di Jalan (Ampura & Suksma)',
              body: 'Sama seperti saat berhenti bertanya arah di Bali dengan sapaan halus ampura (permisi) dan menutup dengan suksma (terima kasih), di Makedonia menyapa orang yang lebih tua atau pejalan kaki selalu terasa hangat jika dibuka dengan "Извинете..." (sopan вие) dan ditutup dengan "Фала многу / Ви благодарам!" + "Пријатен ден!" (Semoga hari Anda menyenangkan!).',
            },
          },
          {
            heading: 'Dialog Singkat: Mencari Bank & Apotek',
            callout: {
              variant: 'script',
              title: 'Di Dekat Плоштад Македонија (Skopje)',
              body: 'Anda: Извинете, каде е поштата? (iz-VI-ne-te, KA-de e POSY-ta-ta?)\nWarga: Не е далеку. Одете право до мостот, потоа свртете десно. Поштата е пред паркот.\nAnda: Може ли пеш? (MO-zhe li pesy?)\nWarga: Да, пет минути пеш!\nAnda: Ви благодарам многу! Пријатен ден!',
            },
          },
          {
            heading: 'Uji Kompas Arah Skopje Interaktif',
            paragraphs: [
              'Baca instruksi arah berbahasa Makedonia (одете право, свртете лево, пред банката...) lalu ketuk gedung yang tepat di peta mini Skopje.',
            ],
            labId: 'city-directions-compass',
          },
        ],
      },
      {
        id: 'm7-l3',
        title: 'Bus Kota (ЈСП), Taksi, Taksimeter & Perjalanan Antarkota',
        duration: '16 menit',
        summary:
          'Pahami cara naik bus merah ikonik Skopje (ЈСП), aturan aman naik taksi dengan taksimeter, serta rute populer antarkota Skopje–Ohrid–Bitola.',
        keyTakeaways: [
          'Bus kota Skopje dikelola ЈСП (JSP): siapkan kartu Skopska/opsi tap resmi dari kios (трафика) sebelum naik karena petugas kontrol (контрола) rutin memeriksa tiket.',
          'Saat naik taksi, selalu pastikan taksimeter dinyalakan ("Вклучете го таксиметарот, ве молам") dan gunakan perusahaan taksi resmi.',
          'Untuk perjalanan Skopje–Ohrid–Bitola, bus antarkota jauh lebih praktis, sering, dan cepat dibanding kereta api.',
        ],
        sections: [
          {
            heading: 'Naik Bus Kota di Skopje (ЈСП)',
            paragraphs: [
              'Bus kota Skopje mudah dikenali karena banyak yang berupa bus tingkat berwarna merah terang — dikelola oleh ЈСП (ye-es-pe, Јавно сообраќајно претпријатие). Cara pembayaran resmi umumnya menggunakan kartu isi ulang Скопска (Skopska) atau kanal tiket digital/telepon yang aktif saat itu. Selalu cek info terbaru di kios (трафика, TRA-fi-ka) dekat halte sebelum naik, lalu tempelkan kartu di mesin pembaca pintu depan.',
            ],
            bullets: [
              {
                label: 'Оди ли овој автобус до центарот?',
                detail: 'Apakah bus ini pergi ke pusat kota?',
              },
              {
                label: 'Каде е автобуската постојка?',
                detail: 'Di mana halte busnya? (постојка, pos-TOY-ka)',
              },
              {
                label: 'Уште колку станици до...?',
                detail: 'Berapa halte lagi sampai...?',
              },
              {
                label: 'Извинете, се симнувам овде!',
                detail: 'Permisi, saya turun di sini! (Berguna saat bus penuh jam pulang kerja.)',
              },
              {
                label: 'Awas inspektur: контрола (kon-TRO-la)!',
                detail: 'Simpan bukti tap/tiket sampai keluar bus karena denda tanpa tiket cukup mahal.',
              },
            ],
          },
          {
            heading: 'Taksi & Taksimeter: Tetap Aman & Hemat',
            callout: {
              variant: 'safety',
              title: 'Aturan Emas Naik Taksi di Makedonia',
              body: 'Khususnya di Bandara Skopje dan terminal bus utama, hindari tawaran sopir tanpa identitas resmi yang langsung menyebut harga tinggi tetap. Pilih taksi berlogo perusahaan dengan nomor telepon di atap, atau gunakan shuttle bus resmi bandara ke pusat kota.',
              bullets: [
                'Вклучете го таксиметарот, ве молам. (FKLU-ce-te go tak-si-ME-ta-rot, ve MO-lam) — Tolong nyalakan taksimeternya.',
                'Колку ќе чини до...? (KOL-ku kye CI-ni do...?) — Kira-kira berapa biayanya sampai...?',
                'Застанете овде, ве молам. (zas-TA-ne-te OV-de, ve MO-lam) — Berhenti di sini, tolong.',
                'Може ли сметка? (MO-zhe li SMET-ka?) — Boleh minta struk?',
                'Catatan: siapkan uang tunai kecil (Denar), karena tidak semua taksi menerima kartu.',
              ],
            },
          },
          {
            heading: 'Perjalanan Antarkota: Skopje – Ohrid – Bitola',
            paragraphs: [
              'Tiga kota utama yang paling sering dikunjungi pendatang maupun pekerja di Makedonia adalah ibu kota Skopje (Скопје), kota danau indah Ohrid (Охрид), dan kota bersejarah Bitola (Битола).',
              'Bus antarkota berangkat teratur dari Terminal Bus Utama Skopje (Транспортен центар, tepat di bawah jalur kereta api). Jaringan kereta api (воз) harganya lebih murah tetapi rutenya terbatas dan lebih lambat dibanding bus — cocok untuk jalan-jalan santai jika jadwalnya pas.',
            ],
            table: {
              headers: ['Rute Populer', 'Perkiraan Durasi Bus', 'Catatan Praktis'],
              rows: [
                ['Скопје → Охрид', '± 3 – 3,5 jam', 'Melewati pegunungan indah; bawa jaket tipis jika AC dingin.'],
                ['Скопје → Битола', '± 3 jam', 'Rute bus padat setiap hari; ada opsi kereta juga.'],
                ['Охрид → Битола', '± 1,5 jam', 'Sangat nyaman untuk perjalanan satu hari / akhir pekan.'],
              ],
            },
          },
          {
            heading: 'Frasa Wajib di Loket Tiket Terminal',
            cards: [
              {
                title: 'Membeli Tiket',
                points: [
                  'Еден билет за Охрид, ве молам. (1 tiket ke Ohrid)',
                  'Во еден правец. (sekali jalan)',
                  'Повратен билет. (tiket pulang-pergi — biasanya lebih hemat!)',
                ],
              },
              {
                title: 'Cek Jadwal & Peron',
                points: [
                  'Кога тргнува следниот автобус? (Kapan bus berikutnya berangkat?)',
                  'Кога стигнува? (Kapan tiba?)',
                  'Од кој перон? (Dari peron/jalur nomor berapa?)',
                ],
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm7-q1',
        moduleId: 'm7',
        question: 'Anda melihat papan bertuliskan "ЗАТВОРЕНО" di pintu sebuah apotek. Artinya?',
        options: ['Buka 24 jam', 'Tutup', 'Pintu masuk', 'Dorong'],
        correctIndex: 1,
        explanation:
          'ЗАТВОРЕНО (zat-VO-re-no) = TUTUP. Lawannya adalah ОТВОРЕНО (ot-VO-re-no) = BUKA.',
      },
      {
        id: 'm7-q2',
        moduleId: 'm7',
        question: 'Apa arti kata "право" saat warga memberi petunjuk arah "Одете право!"?',
        options: ['Belok kanan', 'Jalan lurus', 'Putar balik', 'Berhenti di pojok'],
        correctIndex: 1,
        explanation:
          'Dalam konteks navigasi, право (PRA-vo) berarti LURUS. Kiri = лево, kanan = десно.',
      },
      {
        id: 'm7-q3',
        moduleId: 'm7',
        question: 'Pilih terjemahan yang tepat untuk "Аптеката е спроти банката":',
        options: [
          'Apotek itu di belakang bank',
          'Apotek itu di seberang bank',
          'Apotek itu di dalam bank',
          'Apotek itu di antara dua bank',
        ],
        correctIndex: 1,
        explanation:
          'спроти (SPRO-ti) = di seberang. (Di depan = пред, di belakang = зад, di sebelah = до.)',
      },
      {
        id: 'm7-q4',
        moduleId: 'm7',
        question: 'Anda naik taksi di Skopje dan sopir belum menyalakan argo. Kalimat tepat apa yang Anda ucapkan?',
        options: [
          'Вклучете го таксиметарот, ве молам.',
          'Одете право, ве молам.',
          'Повратен билет, ве молам.',
          'Од кој перон?',
        ],
        correctIndex: 0,
        explanation:
          '"Вклучете го таксиметарот, ве молам." berarti "Tolong nyalakan taksimeternya." Ini kalimat keselamatan & keadilan harga wajib.',
      },
      {
        id: 'm7-q5',
        moduleId: 'm7',
        question: 'Papan "ВЛЕЗ" dan "ИЗЛЕЗ" di stasiun masing-masing berarti:',
        options: ['Dorong dan Tarik', 'Masuk dan Keluar', 'Kiri dan Kanan', 'Naik dan Turun'],
        correctIndex: 1,
        explanation:
          'ВЛЕЗ (vlez) = MASUK, ИЗЛЕЗ (IZ-lez) = KELUAR. (Sedangkan dorong = ТУРКАЈ, tarik = ВЛЕЧИ.)',
      },
      {
        id: 'm7-q6',
        moduleId: 'm7',
        question: 'Anda ingin membeli tiket bus pulang-pergi dari Skopje ke Ohrid. Istilah yang dipakai adalah:',
        options: ['во еден правец', 'повратен билет', 'автобуска постојка', 'пешачки премин'],
        correctIndex: 1,
        explanation:
          'повратен билет (POV-ra-ten BI-let) = tiket pulang-pergi. Sekali jalan adalah "во еден правец".',
      },
      {
        id: 'm7-q7',
        moduleId: 'm7',
        question: 'Kalimat mana yang artinya "Permisi, saya turun di sini" saat naik bus ЈСП yang ramai?',
        options: [
          'Како да стигнам до овде?',
          'Извинете, се симнувам овде!',
          'Оди ли до центарот?',
          'Кога тргнува автобусот?',
        ],
        correctIndex: 1,
        explanation:
          '"Извинете, се симнувам овде!" sangat berguna untuk meminta jalan keluar saat bus kota ramai.',
      },
      {
        id: 'm7-q8',
        moduleId: 'm7',
        question: 'Apa saran paling akurat terkait perjalanan antarkota Skopje–Ohrid–Bitola?',
        options: [
          'Ohrid hanya bisa dicapai dengan kereta cepat bawah tanah',
          'Bus antarkota lebih praktis dan sering dibanding kereta api',
          'Tidak ada bus langsung dari Skopje ke Ohrid',
          'Bus kota merah ЈСП melayani sampai ke Bitola',
        ],
        correctIndex: 1,
        explanation:
          'Bus antarkota dari Транспортен центар Skopje jauh lebih luas jaringannya dan praktis untuk rute Skopje–Ohrid (±3–3,5 jam) dan Skopje–Bitola (±3 jam).',
      },
    ],
  },

  // =========================================================================
  // MODULE 8: KALIMAT & TANYA
  // =========================================================================
  {
    id: 'm8',
    number: 8,
    shortTitle: 'Kalimat & Tanya',
    title: 'Merangkai Kalimat, Pertanyaan & Klitik',
    subtitle:
      'Sesuaikan kata sifat dengan gender M/F/N, kuasai pertanyaan дали, ли, dan 5W+1H, lalu pahami rahasia kata ganti singkat (ме, те, го, ја, ми, ти, му, ѝ, се).',
    estimatedTime: '45 menit',
    heroImage: './images/m8-sentences.jpg',
    heroCaption: 'Dari kata terpisah menjadi kalimat Makedonia yang mengalir alami.',
    theme: MODULE_THEMES[8],
    skillsGained: [
      'Menyusun kalimat SVO dan menyesuaikan kata sifat dengan gender (M/F/N/PL)',
      'Membuat pertanyaan ya/tidak dengan дали dan ли serta 7 kata tanya inti (5W+1H + колку)',
      'Mengenali dan memakai klitik sehari-hari (ме, те, го, ја, ми, ти, му, ѝ) dan refleksif се',
      'Mengungkapkan rasa lapar, kantuk, suka, nama, dan bagian tubuh yang sakit dengan alami',
    ],
    lessons: [
      {
        id: 'm8-l1',
        title: 'Struktur Kalimat & Kata Sifat Sesuai Gender (M / F / N)',
        duration: '14 menit',
        summary:
          'Susunan kata Makedonia hampir sama dengan Bahasa Indonesia (SVO), kecuali satu kebalikan penting: kata sifat selalu datang SEBELUM kata benda dan mengikuti gendernya.',
        keyTakeaways: [
          'Urutan dasar kalimat adalah Subjek – Kata Kerja – Objek (SVO), persis seperti Bahasa Indonesia.',
          'Kebalikan dari Bahasa Indonesia: letakkan kata sifat di DEPAN kata benda ("panas kopi", bukan "kopi panas"!).',
          'Akhiran kata sifat mengikuti gender benda: M (konsonan), F (-а), N (-о), dan Jamak (-и).',
        ],
        sections: [
          {
            heading: 'Urutan SVO & Kebalikan Posisi Kata Sifat',
            paragraphs: [
              'Kabar baik: merangkai kalimat dasar bahasa Makedonia sangat intuitif karena polanya Subjek–Verba–Objek, persis sama dengan Bahasa Indonesia: Јас (S) купувам (V) леб (O) — Saya membeli roti.',
              'Perbedaan utama ada pada frasa kata sifat! Jika Indonesia menaruh sifat sesudah benda ("kota besar"), bahasa Makedonia menaruh sifat di depan benda ("besar kota") lalu menyesuaikan akhirannya.',
            ],
            callout: {
              variant: 'indoBridge',
              title: 'Kebalikan Emas: Sifat + Benda',
              body: 'Balik posisi dari Bahasa Indonesia, lalu cocokkan warna gendernya:',
              bullets: [
                'Indonesia: kopi panas → Makedonia: топло кафе (N: -о + кафе)',
                'Indonesia: kota besar → Makedonia: голем град (M: konsonan + град)',
                'Indonesia: rumah baru → Makedonia: нова куќа (F: -а + куќа)',
                'Indonesia: orang baik → Makedonia: добри луѓе (PL: -и + луѓе)',
              ],
            },
          },
          {
            heading: 'Tabel Penyesuaian Kata Sifat (M / F / N / PL)',
            table: {
              headers: ['Arti', 'Maskulin (M)', 'Feminin (F: -а)', 'Netral (N: -о)', 'Jamak (PL: -и)'],
              rows: [
                ['besar', 'голем град', 'голема куќа', 'големо село', 'големи градови'],
                ['kecil', 'мал пазар', 'мала соба', 'мало кафе', 'мали маси'],
                ['baru', 'нов телефон', 'нова работа', 'ново име', 'нови чевли'],
                ['baik / bagus', 'добар ден', 'добра вечер', 'добро утро', 'добри луѓе'],
                ['panas / hangat', 'топол чај', 'топла вода', 'топло кафе', 'топли пијалаци'],
                ['dingin', 'ладен сок', 'ладна зима', 'ладно млеко', 'ладни денови'],
                ['enak / lezat', 'вкусен бурек', 'вкусна салата', 'вкусно јадење', 'вкусни пиперки'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Kenapa "добар" Jadi "добра"? (Vokal Kabur!)',
              body: 'Sebagian kata sifat Maskulin menyisipkan vokal bantu -а- atau -о- sebelum konsonan terakhir agar enak dilafalkan (mis. добар, топол, ладен, вкусен). Begitu ditambah akhiran -а/-о/-и, vokal bantu itu menghilang: добра, топла, ладна, вкусна. Cukup perhatikan polanya lewat contoh sehari-hari!',
            },
          },
          {
            heading: 'Bonus "Tahukah Kamu?": Ke Mana Artikel -от/-та/-то Pindah?',
            paragraphs: [
              'Kalau Anda menambahkan kata sifat di depan kata benda tertentu ("kota besar itu" atau "kopi panas itu"), akhiran artikel -от/-та/-то/-те berpindah menempel pada KATA PERTAMA — yaitu kata sifatnya!',
            ],
            bullets: [
              {
                label: 'градот (kota itu) → големиот град (kota besar itu)',
                detail: 'Pada Maskulin tunggal dengan kata sifat, akhiran tertentu selalu menjadi -иот!',
              },
              {
                label: 'куќата (rumah itu) → новата куќа (rumah baru itu)',
                detail: 'Feminin menempelkan -та langsung ke kata sifat.',
              },
              {
                label: 'кафето (kopi itu) → топлото кафе (kopi panas itu)',
                detail: 'Netral menempelkan -то langsung ke kata sifat.',
              },
              {
                label: 'чевлите (sepatu itu) → новите чевли (sepatu baru itu)',
                detail: 'Jamak menempelkan -те langsung ke kata sifat.',
              },
            ],
          },
          {
            heading: '6 Pasangan Lawan Kata Sifat Wajib Harian',
            paragraphs: [
              'Hafalkan pasangan sifat berikut dalam bentuk Maskulin dasar — lalu tinggal tambah -а untuk Feminin, -о untuk Netral, dan -и untuk Jamak saat merangkai kalimat!',
            ],
            table: {
              headers: ['Pasangan Lawan Kata', 'Fonetik', 'Arti', 'Contoh Kalimat'],
              rows: [
                ['евтин ↔ скап', 'EV-tin ↔ skap', 'murah ↔ mahal', 'Ова е евтин хотел. (Ini hotel murah.)'],
                ['лесен ↔ тежок', 'LE-sen ↔ TE-zhok', 'mudah ↔ sulit/berat', 'Лекцијата е лесна. (Pelajarannya mudah.)'],
                ['чист ↔ валкан', 'cist ↔ VAL-kan', 'bersih ↔ kotor', 'Собата е чиста. (Kamarnya bersih.)'],
                ['брз ↔ бавен', 'brz ↔ BA-ven', 'cepat ↔ lambat', 'Автобусот е брз. (Busnya cepat.)'],
                ['отворен ↔ затворен', 'ot-VO-ren ↔ zat-VO-ren', 'buka ↔ tutup', 'Аптеката е отворена. (Apoteknya buka.)'],
                ['среќен ↔ тажен', 'SRE-kyen ↔ TA-zhen', 'bahagia ↔ sedih', 'Јас сум среќен / среќна. (Saya bahagia.)'],
              ],
            },
          },
        ],
      },
      {
        id: 'm8-l2',
        title: 'Bertanya dengan дали, ли, dan 5W+1H',
        duration: '14 menit',
        summary:
          'Ubah pernyataan apa pun menjadi pertanyaan dalam hitungan detik menggunakan дали ("apakah"), ли ("-kah"), atau 7 kata tanya inti (siapa, apa, di mana, kapan, mengapa, bagaimana, berapa).',
        keyTakeaways: [
          'дали (mirip "apakah") paling mudah untuk pemula: cukup tempel di paling depan kalimat tanpa mengacak urutan kata!',
          'ли (mirip "-kah") terdengar lebih luwes seperti penutur asli: taruh tepat setelah kata kerja yang ditanyakan.',
          'Jika sudah memakai kata tanya 5W+1H (кој, што, каде, кога, зошто, како, колку), JANGAN tambahkan дали atau ли.',
        ],
        sections: [
          {
            heading: 'Dua Cara Bertanya Ya / Tidak: дали vs ли',
            cards: [
              {
                title: 'дали (DA-li) — "Apakah...?"',
                badge: 'Paling Mudah untuk A1',
                points: [
                  'Rumus: Дали + kalimat biasa?',
                  'Дали зборувате англиски? (Apakah Anda berbahasa Inggris?)',
                  'Дали има место? (Apakah ada tempat?)',
                  'Дали е ова автобусот за Охрид?',
                  'Cocok di segala situasi formal maupun santai!',
                ],
              },
              {
                title: 'ли (li) — Partikel "-kah?"',
                badge: 'Sangat Alami di Lisan',
                points: [
                  'Rumus: Kata utama (verba) + ли + sisanya?',
                  'Зборувате ли македонски? (Bisa bahasa Makedonia-kah?)',
                  'Сакаш ли кафе? (Mau kopi?)',
                  'Оди ли до центарот? (Pergi ke pusat kota-kah?)',
                  'Terdengar ringkas dan akrab seperti penutur lokal!',
                ],
              },
            ],
          },
          {
            heading: '7 Kata Tanya Wajib (5W + 1H + Berapa!)',
            table: {
              headers: ['Sirilik', 'Latin & Fonetik', 'Arti', 'Contoh Kalimat'],
              rows: [
                ['кој (која/кое/кои)', 'koj (koy)', 'siapa (ikut gender!)', 'Кој е тој? (Siapa dia?)'],
                ['што', 'shto (syto)', 'apa', 'Што правиш? (Sedang apa kamu?)'],
                ['каде (кол. кај)', 'kade (KA-de)', 'di mana / ke mana', 'Каде живеете? (Anda tinggal di mana?)'],
                ['кога', 'koga (KO-ga)', 'kapan', 'Кога тргнува автобусот? (Kapan bus berangkat?)'],
                ['зошто', 'zoshto (ZOSH-to)', 'mengapa / kenapa', 'Зошто си тажен? (Kenapa kamu sedih?)'],
                ['како', 'kako (KA-ko)', 'bagaimana', 'Како се викате? (Siapa nama Anda?)'],
                ['колку', 'kolku (KOL-ku)', 'berapa', 'Колку чини ова? (Berapa harga ini?)'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Pasangan Tanya–Jawab Wajib',
              body: 'Jika seseorang bertanya зошто (mengapa), mulai jawaban Anda dengan затоа што (ZA-to-a syto — "karena")! Contoh: Зошто си тука? — Затоа што работам во Скопје. (Karena saya bekerja di Skopje.)',
            },
          },
          {
            heading: 'Kesalahan Umum yang Mudah Dihindari',
            callout: {
              variant: 'warning',
              title: 'Jangan Tumpuk дали dengan 5W+1H!',
              body: 'Salah: "Дали каде одиш?" atau "Дали колку чини?". Cukup pakai satu kata tanya: "Каде одиш?" (Kamu mau ke mana?) dan "Колку чини?" (Berapa harganya?).',
            },
          },
          {
            heading: 'Bonus Kombinasi Kata Tanya dengan Kata Depan',
            bullets: [
              { label: 'од каде (od KA-de)', detail: 'dari mana — Од каде сте? (Anda dari mana?)' },
              { label: 'до кога (do KO-ga)', detail: 'sampai kapan — До кога работите? (Anda kerja sampai jam berapa?)' },
              { label: 'за кого (za KO-go)', detail: 'untuk siapa — За кого е кафето?' },
              { label: 'колку пати (KOL-ku PA-ti)', detail: 'berapa kali — Колку пати бевте таму?' },
            ],
          },
        ],
      },
      {
        id: 'm8-l3',
        title: 'Pronomina Singkat / Klitik Sehari-hari (ме, те, го, ја, ми, ти, му, ѝ, се)',
        duration: '17 menit',
        summary:
          'Bongkar rahasia di balik kalimat yang paling sering Anda dengar setiap hari: Ме боли, Ми се спие, Го знам, Ве молам, dan Како се викаш?',
        keyTakeaways: [
          'Klitik adalah "kata ganti mini" tanpa tekanan suara yang selalu menempel di depan kata kerja berita (mis. ме боли, го знам, ми се спие).',
          'Momen "AHA!": Anda sebenarnya sudah memakai klitik sejak Modul 2! Ве молам = "saya memohon kepada Anda", Ви благодарам = "saya berterima kasih kepada Anda".',
          'Rumus ajaib perasaan harian: ми / ти / му / ѝ + се + kata kerja (Ми се спие = saya mengantuk; Ми се јаде = saya lapar).',
        ],
        sections: [
          {
            heading: 'Dua Set Klitik Mini: Objek Langsung vs Kepada/Rasa',
            paragraphs: [
              'Tidak perlu menghafal istilah tata bahasa berat! Cukup bayangkan dua jenis "kata ganti mini": satu untuk orang/benda yang langsung terkena aksi ("melihat saya / menyukainya"), dan satu lagi untuk makna "kepada saya / terasa bagi saya".',
              'Perhatikan aksen kecil pada нѐ (kami — objek, dibedakan dari negasi не) dan ѝ (kepada dia perempuan, dibedakan dari и = "dan").',
            ],
            table: {
              headers: ['Subjek Asal', 'Objek Langsung (Acc.)', 'Kepada / Rasa (Dat.)', 'Contoh Super Sering'],
              rows: [
                ['јас (saya)', 'ме (me)', 'ми (mi)', 'Ме боли. / Ми се спие.'],
                ['ти (kamu)', 'те (te)', 'ти (ti)', 'Те слушам. / Како ти е?'],
                ['тој / тоа (dia M/N)', 'го (go)', 'му (mu)', 'Го знам. / Му давам.'],
                ['таа (dia F)', 'ја (ya)', 'ѝ (i)', 'Ја гледам. / Ѝ кажувам.'],
                ['ние (kami/kita)', 'нѐ (ne)', 'ни (ni)', 'Нѐ чекаат. / Ни се јаде.'],
                ['вие (Anda/kalian)', 'ве (ve)', 'ви (vi)', 'Ве молам! / Ви благодарам!'],
                ['тие (mereka)', 'ги (gi)', 'им (im)', 'Ги сакам. / Им помагам.'],
              ],
            },
          },
          {
            heading: 'Momen "AHA!" & Kata Refleksif се',
            paragraphs: [
              'Kata mini се (se) berarti "diri sendiri" dan muncul di puluhan ungkapan paling dasar. Itulah sebabnya menanyakan nama dalam bahasa Makedonia berbunyi literal "Bagaimana kamu memanggil dirimu?" — Како се викаш?',
            ],
            cards: [
              {
                title: 'Frasa Refleksif се Wajib Hafal',
                badge: 'Harian',
                points: [
                  'Како се викаш? (akrab) / Како се викате? (sopan) — Siapa namamu / Anda?',
                  'Се викам... (se VI-kam) — Nama saya...',
                  'Се извинувам! (se iz-VI-nu-vam) — Saya minta maaf!',
                  'Се гледаме! (se GLE-da-me) — Sampai jumpa!',
                  'Се чувствувам добро. — Saya merasa baik.',
                ],
              },
              {
                title: 'Klitik yang Sudah Anda Pakai!',
                badge: 'Momen AHA',
                points: [
                  'Ве молам = memohon kepada Anda (ве = Anda objek!)',
                  'Ви благодарам = berterima kasih kepada Anda (ви = kepada Anda!)',
                  'Го знам = saya tahu dia/itu (M/N)',
                  'Ја сакам Македонија = saya menyukainya (F)',
                ],
              },
            ],
          },
          {
            heading: 'Rumus Ajaib Perasaan Harian: ми + се + Verba (dan Ме боли)',
            paragraphs: [
              'Penutur Makedonia jarang berkata "Saya lapar" memakai kata sifat! Mereka memakai struktur indah yang secara harfiah berarti "terasa ingin makan bagi saya":',
            ],
            table: {
              headers: ['Ungkapan Sirilik', 'Fonetik', 'Arti Alami', 'Negatifnya'],
              rows: [
                ['Ми се спие.', 'MI se SPI-e', 'Saya mengantuk.', 'Не ми се спие.'],
                ['Ми се јаде.', 'MI se YA-de', 'Saya lapar.', 'Не ми се јаде.'],
                ['Ми се пие вода.', 'MI se PI-e VO-da', 'Saya haus / mau minum air.', 'Не ми се пие.'],
                ['Ми се оди дома.', 'MI se O-di DO-ma', 'Saya ingin pulang.', 'Не ми се оди.'],
                ['Ми се допаѓа!', 'MI se DO-pa-gya', 'Saya suka! (harfiah: cocok bagi saya)', 'Не ми се допаѓа.'],
                ['Ми е ладно / топло.', 'MI e LAD-no / TOP-lo', 'Saya kedinginan / kepanasan.', 'Не ми е ладно.'],
                ['Ме боли глава.', 'ME bo-li GLA-va', 'Kepala saya sakit.', 'Не ме боли.'],
                ['Ме боли стомак.', 'ME bo-li STO-mak', 'Perut saya sakit.', 'Не ме боли.'],
              ],
            },
            callout: {
              variant: 'tip',
              title: 'Urutan Baku Klitik (Super Rapi!)',
              body: 'Saat menumpuk beberapa kata mini di depan kata kerja, urutannya selalu tetap: не → kepada (ми/ти/му/ѝ/ни/ви/им) → objek atau се (ме/те/го/ја/нѐ/ве/ги/се) → KATA KERJA. Contoh: "Не ми се јаде." atau "Ми го дава." Pengecualian kecil: pada kalimat perintah (imperatif), klitik loncat ke BELAKANG verba — seperti yang sudah Anda lihat di Modul 7: "Вклучете го таксиметарот!" (Nyalakan taksimeternya!).',
            },
          },
          {
            heading: 'Laboratorium Perakit Kalimat Interaktif',
            paragraphs: [
              'Susun ulang potongan kata acak menjadi kalimat Makedonia alami — mulai dari pernyataan SVO, pertanyaan дали/ли, negasi, hingga ungkapan klitik harian!',
            ],
            labId: 'sentence-builder-lab',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'm8-q1',
        moduleId: 'm8',
        question: 'Pilih terjemahan yang tepat untuk "kopi panas" (кафе = Netral):',
        options: ['кафе топол', 'топла кафе', 'топло кафе', 'топли кафе'],
        correctIndex: 2,
        explanation:
          'Dalam bahasa Makedonia, kata sifat berada di DEPAN kata benda dan ikut gender. Karena кафе adalah Netral, bentuknya adalah топло кафе.',
      },
      {
        id: 'm8-q2',
        moduleId: 'm8',
        question: 'Bagaimana bunyi frasa "rumah baru itu" (куќа = F, "rumah" tertentu = куќата)?',
        options: ['куќа новата', 'новата куќа', 'нова куќата', 'новиот куќа'],
        correctIndex: 1,
        explanation:
          'Akhiran artikel tertentu (-та untuk Feminin) berpindah ke kata sifat di posisi paling depan: новата куќа!',
      },
      {
        id: 'm8-q3',
        moduleId: 'm8',
        question: 'Manakah kalimat tanya yang TIDAK benar secara tata bahasa?',
        options: [
          'Дали зборувате англиски?',
          'Зборувате ли англиски?',
          'Дали каде одиш?',
          'Каде одиш?',
        ],
        correctIndex: 2,
        explanation:
          'Jangan pernah menggabungkan дали dengan kata tanya 5W+1H! Katakan saja "Каде одиш?".',
      },
      {
        id: 'm8-q4',
        moduleId: 'm8',
        question: 'Seseorang bertanya "Зошто учиш македонски?". Awalan jawaban mana yang tepat?',
        options: ['Затоа што...', 'Дали...', 'Колку...', 'Овде...'],
        correctIndex: 0,
        explanation:
          'Pasangan tanya-jawab standar untuk зошто ("mengapa") adalah затоа што (ZA-to-a syto — "karena"). (Catatan: бидејќи juga berarti "karena" secara formal, namun untuk A1 hafalkan pasangan wajib зошто → затоа што.)',
      },
      {
        id: 'm8-q5',
        moduleId: 'm8',
        question: 'Apa arti ungkapan sehari-hari "Ми се спие"?',
        options: ['Saya sudah bangun', 'Saya mengantuk', 'Saya lupa tidur', 'Saya tidak suka tidur'],
        correctIndex: 1,
        explanation:
          'Pola ми + се + verba menyatakan keinginan/dorongan fisik: Ми се спие = saya mengantuk, Ми се јаде = saya lapar, Ми се пие = saya haus.',
      },
      {
        id: 'm8-q6',
        moduleId: 'm8',
        question: 'Lengkapi kalimat sopan "Bagaimana nama Anda?": "Како ___ викате?"',
        options: ['ми', 'го', 'се', 'ли'],
        correctIndex: 2,
        explanation:
          'Ungkapan menanyakan nama memakai kata ganti refleksif се: "Како се викате?" (sopan) atau "Како се викаш?" (akrab).',
      },
      {
        id: 'm8-q7',
        moduleId: 'm8',
        question: 'Dalam kalimat "Го знам", klitik "го" merujuk pada siapa/apa?',
        options: [
          'Saya sendiri',
          'Dia laki-laki atau benda Maskulin/Netral',
          'Dia perempuan (Feminin)',
          'Mereka (Jamak)',
        ],
        correctIndex: 1,
        explanation:
          'го = objek langsung tunggal Maskulin/Netral (dia pria / itu). Untuk perempuan dipakai ја ("Ја знам"), dan jamak dipakai ги ("Ги знам").',
      },
      {
        id: 'm8-q8',
        moduleId: 'm8',
        question: 'Pilih urutan kata klitik negatif yang BENAR untuk "Saya tidak lapar":',
        options: ['Ми не се јаде.', 'Не ми се јаде.', 'Не се ми јаде.', 'Ми се не јаде.'],
        correctIndex: 1,
        explanation:
          'Urutan klitik selalu: не → kepada (ми) → refleksif/objek (се) → kata kerja (јаде): "Не ми се јаде."',
      },
    ],
  },
];
