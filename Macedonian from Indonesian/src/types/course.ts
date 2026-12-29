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
  | 'cyrillic-trainer'
  | 'greeting-register-lab'
  | 'gender-article-builder'
  | 'number-denar-market-lab'
  | 'verb-conjugation-studio'
  | 'food-dietary-builder'
  | 'city-directions-compass'
  | 'sentence-builder-lab'
  | 'home-shopping-roleplay'
  | 'health-emergency-card'
  | 'work-admin-roleplay'
  | 'culture-season-challenge';

export type VocabCategoryId =
  | 'greetings'
  | 'pronouns-grammar'
  | 'numbers-money'
  | 'time-calendar'
  | 'family-people'
  | 'food-drinks'
  | 'market-shopping'
  | 'home-living'
  | 'city-transport'
  | 'work-office'
  | 'documents-admin'
  | 'health-emergency'
  | 'verbs-core'
  | 'adjectives-colors'
  | 'weather-culture';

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
  | 'conjunction';

export type GrammaticalGender = 'm' | 'f' | 'n' | 'pl';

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
}

export interface VerbPresentConjugation {
  jas: string;
  ti: string;
  toj: string;
  nie: string;
  vie: string;
  tie: string;
}

export interface VocabEntry {
  id: string;
  mk: string;
  /** ASCII passport/road-sign style: ch, dzh, sh, zh, kj, gj, lj, nj, dz */
  latin: string;
  /** Indonesian-friendly pronunciation with CAPS on stressed syllable, e.g. "kye-VA-pi" */
  phonetic: string;
  /** Natural Bahasa Indonesia meaning */
  idMeaning: string;
  category: VocabCategoryId;
  pos: PartOfSpeech;
  /** Required when pos === 'noun' */
  gender?: GrammaticalGender;
  /** Definite form for nouns, e.g. "лебот" */
  definite?: string;
  /** Plural form for nouns, e.g. "лебови" */
  plural?: string;
  /** Optional aspect for verbs */
  aspect?: 'impf' | 'pf';
  /** Optional Cyrillic partner verb (1 entry per core verb, no double counting) */
  aspectPairMk?: string;
  /** Optional 1st-person simple past (aorist/imperfect) for high-frequency A1 verbs */
  pastSimpleJas?: string;
  /** Optional present tense conjugation (include for top 40 daily verbs) */
  verbPresent?: VerbPresentConjugation;
  /** Linked module ID ("m1".."m12") */
  moduleId: string;
  exampleMk: string;
  exampleLatin: string;
  exampleId: string;
  /** Conservative South Bali Kepara/Alus comparison note where well-attested */
  balineseNote?: string;
  register?: 'informal' | 'formal' | 'neutral';
  tags?: string[];
  /** Extra inflected Cyrillic forms matched by lesson inline <VocabText /> */
  popupAliases?: string[];
}

export interface CyrillicLetter {
  upper: string;
  lower: string;
  /** ASCII passport/road-sign romanization */
  latin: string;
  /** Optional ISO textbook diacritic symbol */
  iso?: string;
  /** Indonesian sound analogy */
  soundId: string;
  /** True friend (looks & sounds same), false friend (looks familiar, different sound), or new letter */
  group: 'true-friend' | 'false-friend' | 'new';
  tipId: string;
  exampleMk: string;
  exampleLatin: string;
  examplePhonetic: string;
  exampleId: string;
}

export type GrammarQuestionType =
  | 'article-gender'
  | 'verb-conjugation'
  | 'word-order'
  | 'scenario-reply'
  | 'pronoun-register';

export interface GrammarTestItem {
  id: string;
  moduleId: string;
  type: GrammarQuestionType;
  promptId: string;
  promptMk?: string;
  promptLatin?: string;
  /** Used for MC types (article-gender, verb-conjugation, scenario-reply, pronoun-register) */
  options?: string[];
  correctIndex?: number;
  /** Used for word-order tile builder */
  tokens?: string[];
  correctOrder?: string[];
  explanationId: string;
  balineseTip?: string;
}

export type RandomQuestionKind =
  | 'mk-to-id'
  | 'id-to-mk'
  | 'cyrillic-latin'
  | 'article-gender'
  | 'verb-conjugation'
  | 'word-order'
  | 'scenario-reply'
  | 'pronoun-register';

export type RandomTestScope =
  | 'all'
  | 'starred'
  | 'weak'
  | 'unmastered'
  | `cat:${VocabCategoryId}`
  | `mod:${string}`;

export interface RandomTestConfig {
  scope: RandomTestScope;
  types: RandomQuestionKind[];
  count: 10 | 20 | 30 | 50;
  hideLatin: boolean;
  prioritizeWeak: boolean;
}

export interface RandomTestQuestion {
  id: string;
  kind: RandomQuestionKind;
  moduleId: string;
  category?: VocabCategoryId;
  vocabId?: string;
  promptLabel: string;
  promptMain: string;
  promptSub?: string;
  promptPhonetic?: string;
  /** Standard multiple-choice options */
  options?: string[];
  optionSubtexts?: (string | undefined)[];
  correctIndex?: number;
  /** Word-order tile builder */
  tokens?: string[];
  correctOrder?: string[];
  explanation: string;
  balineseTip?: string;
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
  variant: 'tip' | 'warning' | 'example' | 'script' | 'bali' | 'indoBridge' | 'safety';
  title: string;
  body: string;
  bullets?: string[];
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
  paragraphs?: string[];
  bullets?: { label: string; detail: string }[];
  callout?: CalloutData;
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
  showLatin: boolean;
  showPhonetic: boolean;
  showBalineseNotes: boolean;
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
  sections: {
    heading: string;
    items: string[];
    codeBlock?: string;
  }[];
}
