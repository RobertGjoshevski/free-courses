/**
 * RGsoft Free Courses Catalog
 *
 * To add a new course later:
 * 1. Add its folder/build target to scripts/build-site.mjs
 * 2. Append a new course object to RGSOFT_COURSES below
 * 3. Commit & push to main — GitHub Actions automatically rebuilds and deploys!
 */
window.RGSOFT_COURSES = [
  {
    id: 'truck-dispatching',
    title: 'Truck Dispatching Mastery',
    subtitle: 'Interactive US Freight Dispatching Course',
    category: 'Logistics & Freight',
    level: 'Beginner to Pro',
    status: 'live',
    url: './courses/truck-dispatching/',
    coverImage: './assets/truck-dispatching-cover.jpg',
    accent: '#38BDF8',
    description:
      'Master US truck dispatching from zero to independent agency. Learn load boards (DAT, Truckstop, Sylectus, Amazon Relay), FMCSA/HOS rules, rate negotiation, factoring, fraud protection, and daily dispatch workflows.',
    stats: {
      modules: 10,
      lessons: 32,
      labs: 13,
      examQuestions: 45,
    },
    highlights: [
      '10 Structured Modules',
      '13 Interactive Simulators',
      '45-Question Final Exam',
      'Printable Certificate',
    ],
    storageKey: 'tdm_rgsoft_course_progress_v1',
    ctaLabel: 'Open Course',
    i18n: {
      mk: {
        title: 'Мајсторство за диспечирање камиони',
        subtitle: 'Интерактивен курс за диспечирање во САД',
        category: 'Логистика и транспорт',
        level: 'Од почетник до про',
        description:
          'Совладајте го диспечирањето на камиони во САД од нула до независна агенција. Научете ги берзите за товари (DAT, Truckstop, Sylectus, Amazon Relay), FMCSA/HOS правилата, преговарање на цени, факторинг, заштита од измами и секојдневни процеси.',
        highlights: [
          '10 структурирани модули',
          '13 интерактивни симулатори',
          'Завршен испит со 45 прашања',
          'Сертификат за печатење',
        ],
        ctaLabel: 'Отвори го курсот',
      },
    },
  },
  {
    id: 'plc-tia-portal',
    title: 'Siemens TIA Portal PLC Mastery',
    subtitle: 'Factory Automation & S7-1200 / S7-1500 Course',
    category: 'Industrial Automation',
    level: 'Beginner to Engineer',
    status: 'live',
    url: './courses/plc-tia-portal/',
    coverImage: './assets/plc-tia-cover.jpg',
    accent: '#06B6D4',
    description:
      'Become a factory PLC engineer with Siemens TIA Portal. Master scan cycles, LAD & SCL programming (with C/Python/Arduino bridges), DB/FB/UDT architecture, analog PID, PROFINET, analyzing existing factory projects, safe online downloads, WinCC HMI, SINAMICS drives, and Safety F-PLC.',
    stats: {
      modules: 12,
      lessons: 40,
      labs: 14,
      examQuestions: 50,
    },
    highlights: [
      '12 Structured Modules',
      '14 Live TIA Simulators',
      '50-Question Final Exam',
      'Printable Certificate',
    ],
    storageKey: 'plc_tia_rgsoft_course_progress_v1',
    ctaLabel: 'Open Course',
    i18n: {
      mk: {
        title: 'Siemens TIA Portal PLC Мајсторство',
        subtitle: 'Курс за фабричка автоматизација и S7-1200 / S7-1500',
        category: 'Индустриска автоматизација',
        level: 'Од почетник до инженер',
        description:
          'Станете фабрички PLC инженер со Siemens TIA Portal. Совладајте Scan Cycle, LAD и SCL програмирање (со споредби за C/Python/Arduino), DB/FB/UDT архитектура, аналогни сигнали и PID, PROFINET, анализа на постоечки проекти, безбеден Online Download, WinCC HMI, SINAMICS и Safety F-PLC.',
        highlights: [
          '12 структурирани модули',
          '14 TIA Portal симулатори',
          'Завршен испит со 50 прашања',
          'Сертификат за печатење',
        ],
        ctaLabel: 'Отвори го курсот',
      },
    },
  },
  {
    id: 'macedonian-indonesian',
    title: 'Macedonian for Indonesian & Bali Learners',
    subtitle: 'Bahasa Makedonia dari Nol (Aksara Sirilik, Kamus & Tes Acak)',
    category: 'Languages',
    level: 'Absolute Beginner (A0–A1)',
    status: 'live',
    url: './courses/macedonian-indonesian/',
    coverImage: './assets/macedonian-indonesian-cover.jpg',
    accent: '#10B981',
    description:
      'Kursus interaktif lengkap belajar Bahasa Makedonia untuk penutur Indonesia & Bali: baca aksara Sirilik dari nol, tata bahasa mudah (gender, artikel -от/-та/-то, verba), 750+ kosakata berwarna dengan pencarian, catatan Basa Bali, 12 lab latihan, dan tes acak otomatis.',
    stats: {
      modules: 12,
      lessons: 36,
      labs: 12,
      examQuestions: 50,
    },
    highlights: [
      '12 Structured Modules',
      '750+ Color-Coded Vocab',
      'Random Vocab & Grammar Tests',
      'Printable Certificate',
    ],
    storageKey: 'mk_id_rgsoft_course_progress_v1',
    ctaLabel: 'Open Course',
    i18n: {
      mk: {
        title: 'Македонски за говорници од Индонезија и Бали',
        subtitle: 'Интерактивен курс на индонезиски јазик со белешки на балиски',
        category: 'Јазици',
        level: 'Апсолутен почетник (A0–A1)',
        description:
          'Комплетен интерактивен курс за учење македонски јазик за почетници од Индонезија и Бали: кирилица од нула, лесна граматика (род, членови -от/-та/-то, глаголи), 750+ обоен речник со пребарување, белешки на балиски јазик, 12 интерактивни вежби и случајни тестови.',
        highlights: [
          '12 структурирани модули',
          '750+ обоен речник',
          'Случајни тестови (вокабулар и граматика)',
          'Сертификат за печатење',
        ],
        ctaLabel: 'Отвори го курсот',
      },
    },
  },
  {
    id: 'indonesian-balinese',
    title: 'Indonesian & Balinese for Macedonians',
    subtitle: 'Bahasa Indonesia & Basa Bali (Buleleng & Denpasar) од нула',
    category: 'Languages',
    level: 'Absolute Beginner (A0–A1)',
    status: 'live',
    url: './courses/indonesian-balinese/',
    coverImage: './assets/indonesian-balinese-cover.jpg',
    accent: '#F97316',
    description:
      'Complete interactive course for Macedonians learning Bahasa Indonesia and Basa Bali side by side: sounds & phonetics in Cyrillic, Buleleng vs. Denpasar dialects, politeness levels (Alus/Kepara), 700+ searchable vocab entries, 12 hands-on labs, WhatsApp slang, opt-in 18+ Kasar decoder, and random tests.',
    stats: {
      modules: 12,
      lessons: 36,
      labs: 12,
      examQuestions: 50,
    },
    highlights: [
      '12 Structured Modules',
      '700+ ID + Bali Vocab',
      'Buleleng vs. Denpasar Notes',
      'Printable Certificate',
    ],
    storageKey: 'id_bali_mk_rgsoft_course_progress_v1',
    ctaLabel: 'Open Course',
    i18n: {
      mk: {
        title: 'Индонезиски и Балиски за Македонци',
        subtitle: 'Bahasa Indonesia и Basa Bali (Булеленг и Денпасар) од нула',
        category: 'Јазици',
        level: 'Апсолутен почетник (A0–A1)',
        description:
          'Комплетен интерактивен курс за Македонци што учат индонезиски и балиски јазик паралелно: кирилична фонетика, разлики Булеленг vs. Денпасар, нивоа на учтивост (Alus/Kepara), 700+ зборови и фрази, 12 практични лабови, WhatsApp сленг, опционален 18+ Kasar дел и случајни тестови.',
        highlights: [
          '12 структурирани модули',
          '700+ ID и Bali зборови',
          'Белешки Булеленг vs. Денпасар',
          'Сертификат за печатење',
        ],
        ctaLabel: 'Отвори го курсот',
      },
    },
  },
  {
    id: 'more-courses-upcoming',
    title: 'Next Free Course in Development',
    subtitle: 'New practical skills track coming soon',
    category: 'Coming Soon',
    level: 'All Levels',
    status: 'coming-soon',
    url: 'mailto:info@rgsoft.org?subject=Course%20Topic%20Request',
    coverImage: null,
    accent: '#8B5CF6',
    description:
      'We are building our next interactive, hands-on free course with the same simulator-first experience. Have a career or tech topic you want us to build next? Send us your suggestion.',
    stats: {
      modules: null,
      lessons: null,
      labs: null,
      examQuestions: null,
    },
    highlights: [
      'Interactive Simulators',
      'Self-Paced & Free',
      'Certificate Included',
    ],
    storageKey: null,
    ctaLabel: 'Request a Topic',
    i18n: {
      mk: {
        title: 'Следниот бесплатен курс е во изработка',
        subtitle: 'Нова практична програма доаѓа наскоро',
        category: 'Наскоро',
        level: 'За сите нивоа',
        description:
          'Го подготвуваме нашиот следен интерактивен бесплатен курс со истото практично искуство преку симулатори. Имате предлог за тема од кариера или технологија? Испратете ни ја вашата идеја.',
        highlights: [
          'Интерактивни симулатори',
          'Сопствено темпо и бесплатно',
          'Вклучен сертификат',
        ],
        ctaLabel: 'Предложи тема',
      },
    },
  },
];
