import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

export type AppLang = 'en' | 'mk';

const LANG_KEY = 'rgsoft_lang';

const STRINGS = {
  en: {
    // App header & sidebar
    courseName: 'Siemens TIA Portal PLC Mastery',
    courseSub: 'rgsoft.org · Factory Automation Course',
    searchPlaceholder: 'Search lessons (OB1, SCL, Cross-Reference, PROFINET, DB)...',
    allCourses: 'All Courses',
    allCoursesTitle: 'Back to RGsoft Free Courses',
    progressLabel: 'Progress:',
    toggleMenu: 'Toggle Menu',
    toggleTheme: 'Toggle Dark / Light Theme',
    navDashboard: 'Course Dashboard',
    navCheatSheets: 'Cheat Sheets & Runbooks',
    navGlossary: 'PLC & TIA Glossary',
    navModulesHeading: 'Course Modules (12)',
    lessonsWord: 'lessons',
    navFinalExam: 'Final Exam & Cert',
    navBackup: 'Backup & Local Storage',
    footerText: 'Siemens TIA Portal PLC Mastery · Interactive Open Course · Hosted for',
    footerSaved: 'Progress automatically saved in Local Storage',

    // Dashboard
    heroBadge: 'Siemens S7-1200 / S7-1500 · TIA Portal V17–V20 · rgsoft.org',
    heroTitleMain: 'Siemens TIA Portal',
    heroTitleAccent: 'PLC Mastery',
    heroDesc:
      'Become a confident factory PLC engineer—from deterministic scan cycles, LAD & SCL programming, PROFINET, WinCC HMI, SINAMICS drives, and Safety F-PLC to analyzing live factory projects, finding faults in minutes, and downloading changes safely without stopping the line.',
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
    quickCheatTitle: 'Cheat Sheets & Factory Runbooks',
    quickCheatDesc:
      '8 printable guides: TIA Shortcuts, C/Python→SCL Map, Safe Download Checklist, Machine-Stopped Runbook & Diagnostics Decoder.',
    quickGlossaryTitle: 'Interactive PLC & TIA Glossary',
    quickGlossaryDesc:
      'Instant searchable dictionary of 60 Siemens TIA Portal, PROFINET, HMI, Drive & Safety terms with real factory examples.',
    quickLabsTitle: '14 Live TIA Portal Simulators',
    quickLabsDesc:
      'Practice Scan Cycle, Ladder Sandbox, SCL State Machine, Cross-Reference Detective, DB Snapshot Guard & Safety F-PLC!',
    curriculumHeading: 'Course Curriculum (12 Modules)',
    curriculumSub:
      '40 hands-on lessons engineered for beginners & C/C++/Python/Arduino developers entering factory automation (80%+ quiz score earns each badge).',
    moduleLabel: 'Module',
    lessonsPlusQuiz: 'Lessons + Quiz',
    lessonsDone: 'lessons done',
    certBannerTag: 'Final Certification Assessment · Pass Threshold: 80%',
    certBannerTitle: 'Ready to Prove Your Factory PLC Mastery?',
    certBannerDesc:
      'Complete the 50-question comprehensive Siemens TIA Portal exam covering scan cycles, LAD/SCL, DBs/UDTs, analog scaling, PROFINET, live project analysis, safe online downloads, HMI/drives, and Safety F-PLC—and unlock your printable Certificate!',
    takeFinalExam: 'Take Final Certification Exam',
    passedViewCert: 'Passed',

    // Lesson View
    allModules: 'All Modules',
    quizPassed: 'Quiz Passed',
    lessonLabel: 'Lesson',
    quizLabel: 'Quiz',
    qsUnit: 'Qs',
    readPlusPractice: 'read + interactive lab',
    glossaryTipStart: 'Tip: Tap any',
    glossaryTipTerm: 'underlined PLC / TIA term',
    glossaryTipEnd: '(like OB1, Cross-Reference, PROFINET, or DB) for an instant definition.',
    saved: 'Saved',
    bookmark: 'Bookmark',
    myNotes: 'My Notes',
    completed: 'Completed',
    markDone: 'Mark Done',
    notesLabelPrefix: 'Personal Study Notes for',
    notesLabelSuffix: '(auto-saved to your browser)',
    notesPlaceholder: 'Write down plant tags, TIA shortcuts, or questions for your factory panel...',
    keyTakeaways: 'Key Takeaways — What You Will Master Here',
    proTip: 'Pro Tip:',
    previousLesson: 'Previous Lesson',
    completeAndContinue: 'Complete & Continue to',
    completeAndTakeQuiz: 'Complete Lesson & Take Module Quiz',
    copied: 'Copied',
    copy: 'Copy',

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
    examIntroTitle: 'Siemens TIA Portal Factory PLC Mastery Exam',
    examIntroDesc:
      'Prove you are ready to engineer, analyze, modify, and troubleshoot industrial Siemens PLC systems safely. This 50-question assessment covers all 12 modules—from scan cycles, I/O wiring, LAD, FB/FC/DB/UDT, and SCL to PROFINET, Cross-Reference tracing, safe online downloads, WinCC HMI, SINAMICS drives, and Safety F-PLC.',
    questionsUnit: 'Questions',
    examRandomized: 'Randomized across all 12 modules',
    toPass: '80% to Pass',
    minCorrectPrefix: 'At least',
    minCorrectSuffix: 'correct answers required',
    certificateWord: 'Certificate',
    printableCertNote: 'Printable PDF certificate upon passing',
    certNameLabel: 'Full Name to Print on Your Certificate:',
    startExamBtn: 'Start 50-Question Certification Exam',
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
    moduleAnalyticsSub: 'See which automation domains you mastered and jump straight to any module below 80%.',
    hideReview: 'Hide Answer Review',
    reviewAnswers: 'Review All Exam Answers',

    // Resources (Cheat Sheets, Glossary, Settings)
    cheatTitle: 'TIA Portal Cheat Sheets & Factory Runbooks',
    cheatSub: 'Printable reference cards, keyboard shortcuts, safe download checklists, and SCL templates for the factory floor.',
    printPdf: 'Print / Save PDF',
    glossaryTitle: 'Interactive Siemens PLC & TIA Glossary',
    termsUnit: 'Terms',
    glossarySub: 'Search any Siemens acronym, block type, or factory automation term with real shop-floor examples.',
    glossarySearchPlaceholder: 'Search terms (e.g. OB1, Cross-Reference, Retentive, NORM_X, PROFIsafe)...',
    allFilter: 'All',
    akaLabel: 'Also known as:',
    exampleLabel: 'Factory Example:',
    settingsTitle: 'Local Storage Progress & Backup',
    settingsSub:
      'Your completed lessons, quiz scores, personal notes, bookmarks, and certificate are automatically saved in your browser’s Local Storage—no login required!',
    settingsNameLabel: 'Student Name (for Certificate)',
    settingsNamePlaceholder: 'Your full name',
    transferTitle: 'Transfer Progress Between Devices',
    transferDesc: 'Export your progress as a JSON file to keep a backup or restore it on your factory laptop or home PC.',
    downloadBackup: 'Download Progress Backup (.json)',
    restoreLabel: 'Restore Backup (Paste exported JSON here)',
    restoreBtn: 'Restore Progress',
    resetBtn: 'Reset All Course Progress',
    resetConfirmText: 'Are you sure? This clears all local lessons, quizzes, notes, and certificates.',
    yesReset: 'Yes, Reset',
    cancel: 'Cancel',

    // Glossary Popup
    popupCategoryPrefix: 'PLC & TIA Glossary',
    popupExample: 'Factory Example:',
    popupOpenFull: 'Open Full PLC Glossary',
    popupGotIt: 'Got it',
  },
  mk: {
    // App header & sidebar
    courseName: 'Siemens TIA Portal PLC Мајсторство',
    courseSub: 'rgsoft.org · Курс за фабричка автоматизација',
    searchPlaceholder: 'Пребарај лекции (OB1, SCL, Cross-Reference, PROFINET, DB)...',
    allCourses: 'Сите курсеви',
    allCoursesTitle: 'Назад кон RGsoft Бесплатни Курсеви',
    progressLabel: 'Напредок:',
    toggleMenu: 'Отвори/затвори мени',
    toggleTheme: 'Светла / Темна тема',
    navDashboard: 'Почетна табла',
    navCheatSheets: 'Потсетници и чеклисти',
    navGlossary: 'PLC и TIA речник',
    navModulesHeading: 'Модули на курсот (12)',
    lessonsWord: 'лекции',
    navFinalExam: 'Завршен испит и серт.',
    navBackup: 'Резервна копија и податоци',
    footerText: 'Siemens TIA Portal PLC Мајсторство · Интерактивен отворен курс · Хостирано на',
    footerSaved: 'Напредокот се зачувува автоматски во прелистувачот',

    // Dashboard
    heroBadge: 'Siemens S7-1200 / S7-1500 · TIA Portal V17–V20 · rgsoft.org',
    heroTitleMain: 'Siemens TIA Portal',
    heroTitleAccent: 'PLC Мајсторство',
    heroDesc:
      'Станете сигурен фабрички PLC програмер — од детерминистички Scan Cycle, LAD и SCL програмирање, PROFINET, WinCC HMI, SINAMICS фреквентни регулатори и Safety F-PLC, до анализа на постоечки фабрички проекти, брзо наоѓање дефекти и безбедно правење промени без запирање на линијата.',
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
    quickCheatTitle: 'Потсетници и фабрички чеклисти',
    quickCheatDesc:
      '8 водичи за печатење: TIA кратенки, C/Python→SCL мапа, Safe Download чеклиста, Runbook за застој на машина и Diagnostics декодер.',
    quickGlossaryTitle: 'Интерактивен PLC и TIA речник',
    quickGlossaryDesc:
      'Брз пребарлив речник со 60 Siemens TIA Portal, PROFINET, HMI, Drive и Safety термини со вистински фабрички примери.',
    quickLabsTitle: '14 интерактивни TIA Portal симулатори',
    quickLabsDesc:
      'Вежбајте Scan Cycle, Ladder Sandbox, SCL State Machine, Cross-Reference детектив, DB Snapshot заштита и Safety F-PLC!',
    curriculumHeading: 'Програма на курсот (12 модули)',
    curriculumSub:
      '40 практични лекции создадени за почетници и C/C++/Python/Arduino програмери кои влегуваат во фабричка автоматизација (80%+ на квиз за значка).',
    moduleLabel: 'Модул',
    lessonsPlusQuiz: 'лекции + квиз',
    lessonsDone: 'лекции завршени',
    certBannerTag: 'Завршна проценка · Праг за положување: 80%',
    certBannerTitle: 'Подготвени да го докажете вашето PLC знаење?',
    certBannerDesc:
      'Решете го завршниот испит од 50 прашања за Siemens TIA Portal — Scan Cycle, LAD/SCL, DB/UDT, аналогно скалирање, PROFINET, анализа на постоечки проекти, безбеден Online Download, HMI/Drives и Safety F-PLC — и отклучете го вашиот сертификат!',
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
    glossaryTipTerm: 'подвлечен PLC / TIA термин',
    glossaryTipEnd: '(како OB1, Cross-Reference, PROFINET или DB) за брзо објаснување.',
    saved: 'Зачувано',
    bookmark: 'Обележи',
    myNotes: 'Мои белешки',
    completed: 'Завршено',
    markDone: 'Означи завршено',
    notesLabelPrefix: 'Лични белешки за',
    notesLabelSuffix: '(се зачувуваат автоматски)',
    notesPlaceholder: 'Запишете фабрички тагови, TIA кратенки или белешки од вашата производна линија...',
    keyTakeaways: 'Клучни поенти — Што ќе совладате овде',
    proTip: 'Про совет:',
    previousLesson: 'Претходна лекција',
    completeAndContinue: 'Заврши и продолжи кон',
    completeAndTakeQuiz: 'Заврши лекција и започни квиз',
    copied: 'Копирано',
    copy: 'Копирај',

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
    examIntroTitle: 'Завршна проценка за Siemens TIA Portal PLC Мајсторство',
    examIntroDesc:
      'Докажете дека сте подготвени безбедно да програмирате, анализирате, менувате и сервисирате индустриски Siemens PLC системи. Испитот од 50 прашања ги опфаќа сите 12 модули — Scan Cycle, I/O ожичување, LAD, FB/FC/DB/UDT, SCL, PROFINET, Cross-Reference анализа, безбеден Online Download, WinCC HMI, SINAMICS и Safety F-PLC.',
    questionsUnit: 'Прашања',
    examRandomized: 'Случаен избор од сите 12 модули',
    toPass: '80% за положување',
    minCorrectPrefix: 'Потребни се најмалку',
    minCorrectSuffix: 'точни одговори',
    certificateWord: 'Сертификат',
    printableCertNote: 'PDF сертификат за печатење по положување',
    certNameLabel: 'Име и презиме за вашиот сертификат:',
    startExamBtn: 'Започни испит од 50 прашања',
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
    moduleAnalyticsSub: 'Погледнете во кои области сте најсилни и директно отворете ги модулите под 80%.',
    hideReview: 'Сокриј преглед на одговори',
    reviewAnswers: 'Прегледај ги сите одговори',

    // Resources (Cheat Sheets, Glossary, Settings)
    cheatTitle: 'TIA Portal потсетници и фабрички чеклисти',
    cheatSub: 'Референтни картички за печатење, кратенки на тастатура, Safe Download чеклисти и SCL шаблони за фабричка работа.',
    printPdf: 'Испечати / PDF',
    glossaryTitle: 'Интерактивен Siemens PLC и TIA речник',
    termsUnit: 'термини',
    glossarySub: 'Пребарајте Siemens кратенка, тип на блок или термин од автоматизација со практичен фабрички пример.',
    glossarySearchPlaceholder: 'Пребарај термини (пр. OB1, Cross-Reference, Retentive, NORM_X, PROFIsafe)...',
    allFilter: 'Сите',
    akaLabel: 'Познато и како:',
    exampleLabel: 'Фабрички пример:',
    settingsTitle: 'Локално зачуван напредок и копија',
    settingsSub:
      'Завршените лекции, резултатите од квизовите, белешките, обележувачите и сертификатот се зачувуваат автоматски во вашиот прелистувач — без регистрација!',
    settingsNameLabel: 'Име и презиме (за сертификат)',
    settingsNamePlaceholder: 'Вашето име и презиме',
    transferTitle: 'Пренесете го напредокот на друг уред',
    transferDesc: 'Извезете го напредокот како JSON датотека за да го префрлите меѓу фабричкиот лаптоп и домашниот компјутер.',
    downloadBackup: 'Преземи резервна копија (.json)',
    restoreLabel: 'Врати резервна копија (залепете JSON овде)',
    restoreBtn: 'Врати напредок',
    resetBtn: 'Ресетирај го целиот напредок',
    resetConfirmText: 'Дали сте сигурни? Ова ќе ги избрише сите лекции, квизови, белешки и сертификати.',
    yesReset: 'Да, ресетирај',
    cancel: 'Откажи',

    // Glossary Popup
    popupCategoryPrefix: 'PLC и TIA речник',
    popupExample: 'Фабрички пример:',
    popupOpenFull: 'Отвори го целиот PLC речник',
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
