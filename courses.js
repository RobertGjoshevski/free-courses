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
      '10 Color-Coded Modules',
      '13 Interactive Simulators',
      '45-Question Final Exam',
      'Printable Certificate',
    ],
    storageKey: 'tdm_rgsoft_course_progress_v1',
    ctaLabel: 'Open Course',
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
  },
];
