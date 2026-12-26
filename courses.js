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
