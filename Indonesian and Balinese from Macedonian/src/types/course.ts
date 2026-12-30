export type ActiveView =
  | 'dashboard'
  | 'lesson'
  | 'quiz'
  | 'vocabulary'
  | 'random-test'
  | 'exam'
  | 'cheatsheets'
  | 'settings';

export type LabId =
  | 'sound-dialect-studio'
  | 'register-politeness-lab'
  | 'family-addressing-lab'
  | 'rupiah-bargain-lab'
  | 'shop-warung-roleplay'
  | 'warung-order-builder'
  | 'sentence-bridge-lab'
  | 'bali-compass-scooter-lab'
  | 'chat-romance-simulator'
  | 'health-emergency-lab'
  | 'slang-humor-decoder'
  | 'culture-kasar-arena';

export type VocabCategoryId =
  | 'greetings'
  | 'pronouns-grammar'
  | 'family-people'
  | 'numbers-money'
  | 'time-calendar'
  | 'shopping-market'
  | 'food-drinks'
  | 'verbs-core'
  | 'adjectives-colors'
  | 'scooter-directions'
  | 'home-utilities'
  | 'health-emergency'
  | 'romance-chat'
  | 'slang-humor'
  | 'kasar-adult';

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'number'
  | 'question'
  | 'phrase'
  | 'slang';

export type SpeechRegister = 'alus' | 'kepara' | 'universal' | 'slang' | 'kasar';

export type LanguageDisplayMode = 'both' | 'id' | 'bali';

export interface VocabCategoryMeta {
  id: VocabCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  icon: string;
  hex: string;
  hexDark: string;
  bgSoft: string;
  bgSoftDark: string;
  text: string;
  textDark: string;
  badgeClass: string;
  borderClass: string;
  moduleIds: string[];
  /** True for categories gated behind the 18+ / Kasar toggle */
  adultOnly?: boolean;
}

export interface VocabEntry {
  /** Unique stable slug, e.g. "fam-father" */
  id: string;
  /** Natural Macedonian meaning */
  mk: string;
  /** Bahasa Indonesia everyday phrase/word */
  idText: string;
  /** Macedonian Cyrillic phonetic reading for Bahasa Indonesia, e.g. "ма-у ке МА-на" */
  idPhonetic: string;
  /** Standard / Denpasar (South Bali) Basa Bali form (Kepara unless noted) */
  baliDenpasar: string;
  /** Optional Buleleng (North Bali) variant when pronunciation, word, or phrasing differs */
  baliBuleleng?: string;
  /** Macedonian Cyrillic phonetic reading for Basa Bali (Denpasar or combined note) */
  baliPhonetic: string;
  /** Optional Buleleng-specific phonetic reading when different */
  baliBulelengPhonetic?: string;
  /** Optional polite Alus form (for parents, elders, ceremonies) */
  baliAlus?: string;
  /** Primary speech register for color coding */
  register: SpeechRegister;
  /** True if Buleleng & Denpasar noticeably differ */
  dialectDiff?: boolean;
  /** Category ID (1 of 15) */
  category: VocabCategoryId;
  pos: PartOfSpeech;
  /** Linked module ID ("m1".."m12") */
  moduleId: string;
  /** Natural example sentence in Macedonian */
  exampleMk: string;
  /** Natural example sentence in Bahasa Indonesia */
  exampleId: string;
  /** Natural example sentence in Basa Bali (Denpasar/general) */
  exampleBali: string;
  /** Optional Buleleng version of the example sentence */
  exampleBaliBuleleng?: string;
  /** Optional cultural, usage, or humor explanation in Macedonian */
  noteMk?: string;
  /** True for dirty words, explicit swearing, and 18+ adult jokes (hidden when showAdult is false) */
  isAdult?: boolean;
  /** Optional extra searchable tags, e.g. ["parents-safe", "whatsapp", "funny", "banyol"] */
  tags?: string[];
  /** Extra Latin/Balinese/Indonesian forms matched by inline <VocabText /> in lessons */
  popupAliases?: string[];
}

export interface SoundGuideItem {
  symbol: string;
  name: string;
  lang: 'both' | 'id' | 'bali';
  mkSound: string;
  group: 'easy' | 'tricky' | 'dialect';
  denpasarNote: string;
  bulelengNote: string;
  exampleId: string;
  exampleBali: string;
  exampleMk: string;
  tipMk: string;
}

export interface JokeOrBanterItem {
  id: string;
  titleMk: string;
  region: 'buleleng' | 'denpasar' | 'id' | 'both';
  isAdult: boolean;
  setupMk: string;
  lineId: string;
  lineBali: string;
  lineBaliBuleleng?: string;
  punchlineMk: string;
  meaningNoteMk: string;
}

export type GrammarQuestionType =
  | 'register-pick'
  | 'dialect-compare'
  | 'word-order'
  | 'scenario-reply'
  | 'id-bali-bridge';

export interface GrammarTestItem {
  id: string;
  moduleId: string;
  type: GrammarQuestionType;
  promptMk: string;
  promptSub?: string;
  options?: string[];
  correctIndex?: number;
  tokens?: string[];
  correctOrder?: string[];
  explanationMk: string;
  isAdult?: boolean;
}

export type RandomQuestionKind =
  | 'mk-to-id'
  | 'mk-to-bali'
  | 'id-to-bali'
  | 'bali-to-id'
  | 'register-pick'
  | 'dialect-compare'
  | 'word-order'
  | 'scenario-reply';

export type RandomTestScope =
  | 'all'
  | 'starred'
  | 'weak'
  | 'unmastered'
  | 'dialect-diff'
  | `cat:${VocabCategoryId}`
  | `mod:${string}`;

export interface RandomTestConfig {
  scope: RandomTestScope;
  types: RandomQuestionKind[];
  count: 10 | 20 | 30 | 50;
  includeAdult: boolean;
  prioritizeWeak: boolean;
}

export interface RandomTestQuestion {
  id: string;
  kind: RandomQuestionKind;
  moduleId: string;
  category?: VocabCategoryId;
  vocabId?: string;
  isAdult?: boolean;
  promptLabel: string;
  promptMain: string;
  promptSub?: string;
  promptPhonetic?: string;
  options?: string[];
  optionSubtexts?: (string | undefined)[];
  correctIndex?: number;
  tokens?: string[];
  correctOrder?: string[];
  explanation: string;
  registerHint?: SpeechRegister;
}

export interface ModuleTheme {
  name: string;
  hex: string;
  hexDark: string;
  bgSoft: string;
  bgSoftDark: string;
  border: string;
  borderDark: string;
  text: string;
  textDark: string;
  badgeBg: string;
  gradient: string;
  ring: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CalloutData {
  variant: 'tip' | 'warning' | 'example' | 'script' | 'bali' | 'buleleng' | 'safety' | 'kasar';
  title: string;
  body: string;
  bullets?: string[];
  adultOnly?: boolean;
}

export interface DialogueTurn {
  speaker: string;
  mk: string;
  idText: string;
  baliDenpasar: string;
  baliBuleleng?: string;
  register: SpeechRegister;
  noteMk?: string;
}

export interface CodeBlockData {
  language: string;
  title?: string;
  code: string;
  caption?: string;
}

export interface ComparisonCard {
  title: string;
  badge?: string;
  points: string[];
  metric?: string;
}

export interface LessonSection {
  heading: string;
  /** When true, full uncensored content is shown only when prefs.showAdult is enabled */
  adultOnly?: boolean;
  adultTeaserMk?: string;
  paragraphs?: string[];
  bullets?: { label: string; detail: string }[];
  callout?: CalloutData;
  dialogue?: DialogueTurn[];
  codeBlock?: CodeBlockData;
  table?: TableData;
  cards?: ComparisonCard[];
  steps?: { step: number; title: string; detail: string; proTip?: string }[];
  labId?: LabId;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  keyTakeaways: string[];
  adultBadge?: boolean;
  sections: LessonSection[];
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  question: string;
  scenario?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseModule {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  estimatedTime: string;
  heroImage: string;
  heroCaption: string;
  theme: ModuleTheme;
  skillsGained: string[];
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface ModuleQuizRecord {
  score: number;
  total: number;
  bestPercent: number;
  passed: boolean;
  attempts: number;
  lastAttemptDate: string;
}

export interface FinalExamResult {
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  date: string;
  certificateId: string;
  moduleBreakdown: Record<string, { correct: number; total: number }>;
}

export interface VocabStatsRecord {
  right: number;
  wrong: number;
  lastSeen: string;
}

export interface CourseDisplayPrefs {
  /** 'both' shows ID + Bali side by side */
  displayMode: LanguageDisplayMode;
  showPhonetic: boolean;
  showDialectNotes: boolean;
  /** Gated toggle for dirty words, swearing & explicit jokes (OFF by default) */
  showAdult: boolean;
}

export interface CourseProgressState {
  studentName: string;
  completedLessons: string[];
  moduleQuizzes: Record<string, ModuleQuizRecord>;
  finalExam: FinalExamResult | null;
  bookmarkedLessons: string[];
  notes: Record<string, string>;
  darkMode: boolean;
  lastVisited: { view: string; moduleId?: string; lessonId?: string };
  starredVocab: string[];
  masteredVocab: string[];
  vocabStats: Record<string, VocabStatsRecord>;
}

export interface CheatSheet {
  id: string;
  title: string;
  subtitle: string;
  colorHex: string;
  badge: string;
  adultOnly?: boolean;
  sections: {
    heading: string;
    items: string[];
    codeBlock?: string;
    adultOnly?: boolean;
  }[];
}
