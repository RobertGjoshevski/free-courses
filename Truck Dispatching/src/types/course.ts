export type LabId =
  | 'ecosystem-flow'
  | 'axle-weight-sim'
  | 'hos-simulator'
  | 'us-market-map'
  | 'mock-load-board'
  | 'mock-tms-board'
  | 'rate-con-audit'
  | 'profit-rpm-calc'
  | 'negotiation-sim'
  | 'factoring-comparison'
  | 'scam-detector'
  | 'career-income-chart'
  | 'agency-scaling-calc';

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
  variant: 'tip' | 'warning' | 'money' | 'script' | 'example';
  title: string;
  body: string;
  bullets?: string[];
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

export interface CourseProgressState {
  studentName: string;
  completedLessons: string[];
  moduleQuizzes: Record<string, ModuleQuizRecord>;
  finalExam: FinalExamResult | null;
  bookmarkedLessons: string[];
  notes: Record<string, string>;
  darkMode: boolean;
  lastVisited: { view: string; moduleId?: string; lessonId?: string };
}

export interface GlossaryTerm {
  term: string;
  aka?: string;
  category: 'Operations' | 'Financial' | 'Compliance' | 'Equipment' | 'Software' | 'Negotiation';
  definition: string;
  example: string;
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
