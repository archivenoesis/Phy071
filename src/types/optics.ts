export type ModuleId = 'm0' | 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7';

export type ViewTab =
  | 'overview'
  | 'lessons'
  | 'examples'
  | 'quizzes'
  | 'mock-exam'
  | 'glossary'
  | 'quick-sheet';

export interface VariableDef {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  expression: string;
  variables: VariableDef[];
  note?: string;
}

export interface ConceptTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ConceptSection {
  sectionNumber?: string;
  heading: string;
  body: string;
  paragraphs?: string[];
  keyPoints: string[];
  insight?: {
    title: string;
    body: string;
  };
  table?: ConceptTable;
}

export interface TextbookExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface LessonModule {
  id: ModuleId;
  code: string;
  unit: 'Light & Wave Propagation' | 'Geometric Optics';
  title: string;
  subtitle: string;
  summary: string;
  estimatedMinutes: number;
  slidesUrl: string;
  slideSourceLabel: string;
  objectives: string[];
  concepts: ConceptSection[];
  textbookExamples?: TextbookExample[];
  formulas: FormulaItem[];
  examTraps: string[];
  diagramType:
    | 'spectrum-photon'
    | 'snell-refraction'
    | 'tir-prism'
    | 'malus-brewster'
    | 'spherical-mirror'
    | 'spherical-refraction'
    | 'thin-lens'
    | 'two-lens-eye';
}

export interface LadderStep {
  label: string;
  detail: string;
  math: string;
}

export interface PracticeParamSpec {
  id: string;
  promptTemplate: string;
  unit: string;
  tolerance: number;
  generate: () => {
    params: Record<string, number>;
    answer: number;
    ladder: LadderStep[];
  };
}

export interface WorkedExample {
  id: string;
  moduleId: ModuleId;
  sourceTag: string;
  title: string;
  problemStatement: string;
  givens: { label: string; value: string }[];
  formulaUsed: string;
  ladder: LadderStep[];
  finalAnswer: string;
  numericAnswer: number;
  answerUnit: string;
  tolerance: number;
  practice: PracticeParamSpec;
}

export interface PracticeTableCell {
  rawValue?: string | number;
  expected?: number;
  tolerance?: number;
  unit?: string;
  hint?: string;
  isCalculated: boolean;
}

export interface PracticeTableRow {
  id: string;
  cells: PracticeTableCell[];
}

export interface PracticeTable {
  id: string;
  moduleId: ModuleId;
  title: string;
  description: string;
  equationNote: string;
  headers: { label: string; isCalculated: boolean; unit?: string }[];
  rows: PracticeTableRow[];
}

export interface McqQuestion {
  id: string;
  type: 'mcq';
  moduleId: ModuleId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface IdentificationQuestion {
  id: string;
  type: 'id';
  moduleId: ModuleId;
  prompt: string;
  displayAnswer: string;
  acceptedAnswers: string[];
  numericTolerance?: number;
  explanation: string;
  ladder?: LadderStep[];
}

export type QuizQuestion = McqQuestion | IdentificationQuestion;

export interface GlossaryEntry {
  id: string;
  moduleId: ModuleId;
  term: string;
  symbol?: string;
  definition: string;
  unitOrValue?: string;
}

export interface FlashcardItem {
  id: string;
  moduleId: ModuleId;
  front: string;
  back: string;
  formula?: string;
}

export interface QuizAnswerRecord {
  selectedOption?: number;
  enteredText?: string;
  isCorrect: boolean;
}

export interface MockAttempt {
  id: string;
  dateIso: string;
  mode: 'quick' | 'full';
  totalQuestions: number;
  correctCount: number;
  durationSeconds: number;
  timeUsedSeconds: number;
}

export interface UserProgress {
  reviewedLessons: ModuleId[];
  quizAnswers: Record<string, QuizAnswerRecord>;
  completedExamples: string[];
  completedTables: string[];
  mockAttempts: MockAttempt[];
}
