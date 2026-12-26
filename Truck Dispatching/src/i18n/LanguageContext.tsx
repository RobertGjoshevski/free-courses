import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

export type AppLang = 'en' | 'mk';

const LANG_KEY = 'rgsoft_lang';

const STRINGS = {
  en: {
    // App header & sidebar
    courseName: 'Truck Dispatching Mastery',
    courseSub: 'rgsoft.org · Interactive Course',
    searchPlaceholder: 'Search lessons (HOS, DAT, Factoring, Scripts)...',
    allCourses: 'All Courses',
    allCoursesTitle: 'Back to RGsoft Free Courses',
    progressLabel: 'Progress:',
    toggleMenu: 'Toggle Menu',
    toggleTheme: 'Toggle Dark / Light Theme',
    navDashboard: 'Course Dashboard',
    navCheatSheets: 'Cheat Sheets & Scripts',
    navGlossary: 'Freight Glossary',
    navModulesHeading: 'Course Modules (10)',
    lessonsWord: 'lessons',
    navFinalExam: 'Final Exam & Cert',
    navBackup: 'Backup & Local Storage',
    footerText: 'Truck Dispatching Mastery · Interactive Open Course · Hosted for',
    footerSaved: 'Progress automatically saved in Local Storage',

    // Dashboard
    heroBadge: 'US Freight Market · Zero-to-Pro Interactive Course · rgsoft.org',
    heroTitleMain: 'Truck Dispatching',
    heroTitleAccent: 'Mastery',
    heroDesc:
      'Master every part of US truck dispatching—from FMCSA compliance, HOS/Split Sleeper, DAT & Truckstop software labs, and high-profit negotiation to landing your first dispatch job or launching an independent agency.',
    startModule1: 'Start Module 1 Now',
    continuePrefix: 'Continue:',
    viewCertificate: 'View Certificate',
    finalCertExam: 'Final Certification Exam',
    yourLocalProgress: 'Your Local Progress',
    statLessons: 'Lessons',
    statBadges: 'Badges',
    statFinalExam: 'Final Exam',
    studentNameLabel: 'Student Name (saved locally for your Certificate)',
    studentNamePlaceholder: 'Enter your full name...',
    quickCheatTitle: 'Cheat Sheets & Scripts Vault',
    quickCheatDesc:
      '6 printable guides: Rate Con 15-Point Audit, Broker Scripts, HOS Card, Cold Emails & Accessorial Rates.',
    quickGlossaryTitle: 'Interactive Freight Glossary',
    quickGlossaryDesc:
      'Instant searchable dictionary of 50 US trucking terms, acronyms, and real-world dispatch examples.',
    quickLabsTitle: '13 Live Simulators & Calculators',
    quickLabsDesc:
      'Practice on Simulated DAT Load Board, TMS Kanban, HOS Split-Sleeper Lab, Negotiation Game & Profit Math!',
    curriculumHeading: 'Course Curriculum (10 Modules)',
    curriculumSub:
      'Step-by-step lessons with real-world dispatch workflows, hands-on interactive labs, and a mastery quiz (80%+ to earn each badge).',
    moduleLabel: 'Module',
    lessonsPlusQuiz: 'Lessons + Quiz',
    lessonsDone: 'lessons done',
    certBannerTag: 'Final Certification Assessment · Pass Threshold: 80%',
    certBannerTitle: 'Ready to Prove Your Dispatch Mastery?',
    certBannerDesc:
      'Complete the 45-question comprehensive US Truck Dispatching exam covering HOS math, Rate Con traps, DAT/TMS workflows, negotiation, fraud defense, and business scaling—and unlock your personalized printable Certificate of Completion!',
    takeFinalExam: 'Take Final Certification Exam',
    passedViewCert: 'Passed',

    // Lesson View
    allModules: 'All Modules',
    quizPassed: 'Quiz Passed',
    lessonLabel: 'Lesson',
    quizLabel: 'Quiz',
    qsUnit: 'Qs',
    readPlusPractice: 'read + interactive practice',
    glossaryTipStart: 'Tip: Tap any',
    glossaryTipTerm: 'underlined freight term',
    glossaryTipEnd: '(like POA, Rate Con, or DAT) for an instant definition.',
    saved: 'Saved',
    bookmark: 'Bookmark',
    myNotes: 'My Notes',
    completed: 'Completed',
    markDone: 'Mark Done',
    notesLabelPrefix: 'Personal Study Notes for',
    notesLabelSuffix: '(auto-saved to your browser)',
    notesPlaceholder: 'Write down key takeaways, favorite scripts, or questions to remember...',
    keyTakeaways: 'Key Takeaways — What You Will Master Here',
    proTip: 'Pro Tip:',
    previousLesson: 'Previous Lesson',
    completeAndContinue: 'Complete & Continue to',
    completeAndTakeQuiz: 'Complete Lesson & Take Module Quiz',
    mkContentNotice: '',

    // Module Quiz
    quizCompleteTag: 'Knowledge Check Complete',
    correctWord: 'Correct',
    retakeQuiz: 'Retake Quiz',
    reviewLessons: 'Review Lessons',
    nextModule: 'Next Module',
    proceedFinalExam: 'Proceed to Final Certification Exam',
    backToModule: 'Back to Module',
    questionOf: 'Question',
    ofWord: 'of',
    passThreshold: 'Pass ≥ 80%',
    correctExcl: 'Correct! ',
    notQuiteExcl: 'Not quite! ',
    nextQuestion: 'Next Question',
    seeQuizResults: 'See Quiz Results',

    // Final Exam
    examTag: 'Final Certification Exam',
    examIntroTitle: 'US Truck Dispatching Mastery Assessment',
    examIntroDesc:
      'Prove you are ready to dispatch US freight legally and profitably. This comprehensive exam tests all 10 modules—including HOS & Split Sleeper rules, axle weights, DAT/TMS workflows, Rate Con traps, True-RPM math, negotiation, factoring/fraud defense, and business setup.',
    questionsUnit: 'Questions',
    examRandomized: 'Randomized across all 10 modules',
    toPass: '80% to Pass',
    minCorrectPrefix: 'At least',
    minCorrectSuffix: 'correct answers required',
    certificateWord: 'Certificate',
    printableCertNote: 'Printable PDF certificate upon passing',
    certNameLabel: 'Full Name to Print on Your Certificate:',
    startExamBtn: 'Start 45-Question Certification Exam',
    flagForReview: 'Flagged for Review',
    flagQuestion: 'Flag Question',
    prevBtn: 'Prev',
    submitExam: 'Submit Final Exam',
    questionNav: 'Question Navigator',
    answeredWord: 'Answered',
    finishGradeBtn: 'Finish & Grade Exam',
    takeYourTime: 'Take your time — passing threshold is 80%',
    examScoreTag: 'Final Exam Score · Pass Threshold: 80%',
    certifiedPass: 'CERTIFIED PASS!',
    notPassedYet: 'NOT PASSED YET',
    retakeExam: 'Retake Exam',
    printCertificate: 'Print / Save PDF Certificate',
    updateCertName: 'Update name on certificate:',
    moduleAnalytics: 'Module-by-Module Performance Analytics',
    moduleAnalyticsSub: 'See exactly which dispatching domains you dominated and any below 80% to review.',
    hideReview: 'Hide Answer Review',
    reviewAnswers: 'Review All Exam Answers',

    // Resources (Cheat Sheets, Glossary, Settings)
    cheatTitle: 'Cheat Sheets, Scripts & Templates Vault',
    cheatSub: 'Copy-paste broker scripts, audit checklists, and HOS quick cards ready for your real dispatch desk.',
    printPdf: 'Print / Save PDF',
    copied: 'Copied',
    copy: 'Copy',
    glossaryTitle: 'Interactive US Freight Glossary',
    termsUnit: 'Terms',
    glossarySub: 'Search any acronym or industry term and see a real-world dispatch example instantly.',
    glossarySearchPlaceholder: 'Search terms (e.g. TONU, HOS, Tri-Haul, NOA, Split Sleeper)...',
    allFilter: 'All',
    akaLabel: 'Also known as:',
    exampleLabel: 'Example:',
    settingsTitle: 'Local Storage Progress & Backup',
    settingsSub:
      'Your completed lessons, quiz scores, personal notes, bookmarks, and certificate are automatically saved in your browser’s Local Storage—no login required!',
    settingsNameLabel: 'Student Name (for Certificate)',
    settingsNamePlaceholder: 'Your full name',
    transferTitle: 'Transfer Progress Between Devices',
    transferDesc: 'Export your progress as a JSON file to keep a backup or restore it on another browser/computer.',
    downloadBackup: 'Download Progress Backup (.json)',
    restoreLabel: 'Restore Backup (Paste exported JSON here)',
    restoreBtn: 'Restore Progress',
    resetBtn: 'Reset All Course Progress',
    resetConfirmText: 'Are you sure? This clears all local lessons, quizzes, notes, and certificates.',
    yesReset: 'Yes, Reset',
    cancel: 'Cancel',

    // Glossary Popup
    popupCategoryPrefix: 'Freight Glossary',
    popupExample: 'Real-World Example:',
    popupOpenFull: 'Open Full Freight Glossary',
    popupGotIt: 'Got it',
  },
  mk: {
    // App header & sidebar
    courseName: 'Мајсторство за диспечирање камиони',
    courseSub: 'rgsoft.org · Интерактивен курс',
    searchPlaceholder: 'Пребарај лекции (HOS, DAT, Factoring, Scripts)...',
    allCourses: 'Сите курсеви',
    allCoursesTitle: 'Назад кон RGsoft Бесплатни Курсеви',
    progressLabel: 'Напредок:',
    toggleMenu: 'Отвори/затвори мени',
    toggleTheme: 'Светла / Темна тема',
    navDashboard: 'Почетна табла',
    navCheatSheets: 'Потсетници и скрипти',
    navGlossary: 'Речник на термини',
    navModulesHeading: 'Модули на курсот (10)',
    lessonsWord: 'лекции',
    navFinalExam: 'Завршен испит и серт.',
    navBackup: 'Резервна копија и податоци',
    footerText: 'Мајсторство за диспечирање камиони · Интерактивен отворен курс · Хостирано на',
    footerSaved: 'Напредокот се зачувува автоматски во прелистувачот',

    // Dashboard
    heroBadge: 'САД транспорт · Интерактивен курс од нула до про · rgsoft.org',
    heroTitleMain: 'Диспечирање камиони',
    heroTitleAccent: 'Мајсторство',
    heroDesc:
      'Совладајте го секој дел од диспечирањето на камиони во САД — од FMCSA правила, HOS/Split Sleeper, DAT и Truckstop симулатори и преговарање цени, до прва диспечерска работа или своја агенција.',
    startModule1: 'Започни со Модул 1',
    continuePrefix: 'Продолжи:',
    viewCertificate: 'Види сертификат',
    finalCertExam: 'Завршен испит за сертификат',
    yourLocalProgress: 'Ваш локален напредок',
    statLessons: 'Лекции',
    statBadges: 'Значки',
    statFinalExam: 'Испит',
    studentNameLabel: 'Име и презиме (се зачувува за вашиот сертификат)',
    studentNamePlaceholder: 'Внесете го вашето име и презиме...',
    quickCheatTitle: 'Потсетници и скрипти',
    quickCheatDesc:
      '6 водичи за печатење: Rate Con проверка, брокер скрипти, HOS картичка, е-пошта и дополнителни трошоци.',
    quickGlossaryTitle: 'Интерактивен речник',
    quickGlossaryDesc:
      'Брз пребарлив речник со 50 американски транспортни термини, кратенки и практични примери.',
    quickLabsTitle: '13 симулатори и калкулатори',
    quickLabsDesc:
      'Вежбајте на симулиран DAT Load Board, TMS Kanban, HOS Split-Sleeper, преговори и пресметка на профит!',
    curriculumHeading: 'Програма на курсот (10 модули)',
    curriculumSub:
      'Лекции чекор-по-чекор со реални диспечерски процеси, интерактивни вежби и квиз (80%+ за значка).',
    moduleLabel: 'Модул',
    lessonsPlusQuiz: 'лекции + квиз',
    lessonsDone: 'лекции завршени',
    certBannerTag: 'Завршна проценка · Праг за положување: 80%',
    certBannerTitle: 'Подготвени да го докажете вашето знаење?',
    certBannerDesc:
      'Решете го завршниот испит од 45 прашања за HOS математика, Rate Con стапици, DAT/TMS процеси, преговарање, заштита од измами и скалирање на бизнисот — и отклучете го вашиот сертификат!',
    takeFinalExam: 'Започни завршен испит',
    passedViewCert: 'Положено',

    // Lesson View
    allModules: 'Сите модули',
    quizPassed: 'Квизот е положен',
    lessonLabel: 'Лекција',
    quizLabel: 'Квиз',
    qsUnit: 'праш.',
    readPlusPractice: 'читање + интерактивна вежба',
    glossaryTipStart: 'Совет: Допрете кој било',
    glossaryTipTerm: 'подвлечен транспортен термин',
    glossaryTipEnd: '(како POA, Rate Con или DAT) за брзо објаснување.',
    saved: 'Зачувано',
    bookmark: 'Обележи',
    myNotes: 'Мои белешки',
    completed: 'Завршено',
    markDone: 'Означи завршено',
    notesLabelPrefix: 'Лични белешки за',
    notesLabelSuffix: '(се зачувуваат автоматски)',
    notesPlaceholder: 'Запишете клучни поенти, омилени скрипти или прашања за потсетување...',
    keyTakeaways: 'Клучни поенти — Што ќе научите овде',
    proTip: 'Про совет:',
    previousLesson: 'Претходна лекција',
    completeAndContinue: 'Заврши и продолжи кон',
    completeAndTakeQuiz: 'Заврши лекција и започни квиз',
    mkContentNotice:
      'Интерфејсот е на македонски јазик. Стручните лекции, симулаторите и квизовите за американскиот транспорт моментално се на англиски јазик за да останат точни со реалната терминологија (DAT, HOS, Rate Con, FMCSA).',

    // Module Quiz
    quizCompleteTag: 'Квизот е завршен',
    correctWord: 'точни',
    retakeQuiz: 'Повтори го квизот',
    reviewLessons: 'Повтори лекции',
    nextModule: 'Следен модул',
    proceedFinalExam: 'Оди на завршен испит',
    backToModule: 'Назад кон Модул',
    questionOf: 'Прашање',
    ofWord: 'од',
    passThreshold: 'Праг ≥ 80%',
    correctExcl: 'Точно! ',
    notQuiteExcl: 'Не е точно! ',
    nextQuestion: 'Следно прашање',
    seeQuizResults: 'Види ги резултатите',

    // Final Exam
    examTag: 'Завршен испит за сертификат',
    examIntroTitle: 'Завршна проценка за диспечирање камиони во САД',
    examIntroDesc:
      'Докажете дека сте подготвени легално и профитабилно да диспечирате товари во САД. Испитот ги опфаќа сите 10 модули — HOS и Split Sleeper правила, тежини, DAT/TMS, Rate Con стапици, True-RPM пресметки, преговарање, факторинг и бизнис.',
    questionsUnit: 'Прашања',
    examRandomized: 'Случаен избор од сите 10 модули',
    toPass: '80% за положување',
    minCorrectPrefix: 'Потребни се најмалку',
    minCorrectSuffix: 'точни одговори',
    certificateWord: 'Сертификат',
    printableCertNote: 'PDF сертификат за печатење по положување',
    certNameLabel: 'Име и презиме за вашиот сертификат:',
    startExamBtn: 'Започни испит од 45 прашања',
    flagForReview: 'Обележано за преглед',
    flagQuestion: 'Обележи прашање',
    prevBtn: 'Назад',
    submitExam: 'Предај го испитот',
    questionNav: 'Навигација низ прашања',
    answeredWord: 'Одговорени',
    finishGradeBtn: 'Заврши и оцени го испитот',
    takeYourTime: 'Без брзање — прагот за положување е 80%',
    examScoreTag: 'Резултат од завршен испит · Праг: 80%',
    certifiedPass: 'УСПЕШНО ПОЛОЖЕНО!',
    notPassedYet: 'СÈ УШТЕ НЕ Е ПОЛОЖЕНО',
    retakeExam: 'Повтори го испитот',
    printCertificate: 'Испечати / Зачувај PDF сертификат',
    updateCertName: 'Ажурирај име на сертификатот:',
    moduleAnalytics: 'Анализа на резултати по модул',
    moduleAnalyticsSub: 'Погледнете во кои области сте најдобри и кои модули под 80% да ги повторите.',
    hideReview: 'Сокриј преглед на одговори',
    reviewAnswers: 'Прегледај ги сите одговори',

    // Resources (Cheat Sheets, Glossary, Settings)
    cheatTitle: 'Потсетници, скрипти и шаблони',
    cheatSub: 'Подготвени брокер скрипти, чеклисти за проверка и HOS картички за вашата диспечерска работа.',
    printPdf: 'Испечати / PDF',
    copied: 'Копирано',
    copy: 'Копирај',
    glossaryTitle: 'Интерактивен речник на термини',
    termsUnit: 'термини',
    glossarySub: 'Пребарајте кратенка или транспортен термин и веднаш видете практичен пример.',
    glossarySearchPlaceholder: 'Пребарај термини (пр. TONU, HOS, Tri-Haul, NOA, Split Sleeper)...',
    allFilter: 'Сите',
    akaLabel: 'Познато и како:',
    exampleLabel: 'Пример:',
    settingsTitle: 'Локално зачуван напредок и копија',
    settingsSub:
      'Завршените лекции, резултатите од квизовите, белешките, обележувачите и сертификатот се зачувуваат автоматски во вашиот прелистувач — без регистрација!',
    settingsNameLabel: 'Име и презиме (за сертификат)',
    settingsNamePlaceholder: 'Вашето име и презиме',
    transferTitle: 'Пренесете го напредокот на друг уред',
    transferDesc: 'Извезете го вашиот напредок како JSON датотека за резервна копија или вратете го на друг уред.',
    downloadBackup: 'Преземи резервна копија (.json)',
    restoreLabel: 'Врати резервна копија (залепете JSON овде)',
    restoreBtn: 'Врати напредок',
    resetBtn: 'Ресетирај го целиот напредок',
    resetConfirmText: 'Дали сте сигурни? Ова ќе ги избрише сите лекции, квизови, белешки и сертификати.',
    yesReset: 'Да, ресетирај',
    cancel: 'Откажи',

    // Glossary Popup
    popupCategoryPrefix: 'Транспортен речник',
    popupExample: 'Практичен пример:',
    popupOpenFull: 'Отвори го целиот речник',
    popupGotIt: 'Разбрано',
  },
} as const;

export type TranslationKey = keyof typeof STRINGS.en;

interface LanguageContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): AppLang {
  try {
    return window.localStorage.getItem(LANG_KEY) === 'mk' ? 'mk' : 'en';
  } catch {
    return 'en';
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLang>(readInitialLang);

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'mk' : 'en');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((key: TranslationKey) => STRINGS[lang][key] ?? STRINGS.en[key], [lang]);

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, setLang, toggleLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
