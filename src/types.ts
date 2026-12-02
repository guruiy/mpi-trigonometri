export type SubbabId = '1.1' | '1.2';
export type IktpId = '1.1.1' | '1.1.2' | '1.1.3' | '1.2.1' | '1.2.2';
export type CognitiveLevel = 'C2' | 'C3' | 'C4' | 'C5' | 'C6';
export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Sulit';

export interface FormativeItem {
  id: string;
  iktpId: IktpId;
  difficulty: DifficultyLevel;
  cognitive: CognitiveLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface ConceptBlock {
  title: string;
  body: string;
  formula?: string;
  note?: string;
}

export interface ExampleBlock {
  title: string;
  context: string;
  steps: string[];
  conclusion: string;
}

export interface MisconceptionItem {
  myth: string;
  truth: string;
}

export interface TraceabilityRow {
  cpParent: string;
  tpParent: string;
  iktpId: IktpId;
  iktpStatement: string;
  prerequisites: string;
  coreMaterial: string;
  exampleContext: string;
  activityMemahami: string;
  activityMengaplikasi: string;
  activityMerefleksi: string;
  assessmentForm: string;
  linkedQuestionIds: string[];
  successCriteria: string;
  remedialPlan: string;
  enrichmentPlan: string;
}

export interface IktpModule {
  id: IktpId;
  subbabId: SubbabId;
  codeLabel: string;
  title: string;
  statement: string;
  apersepsi: {
    hookQuestion: string;
    scenario: string;
  };
  prerequisites: string[];
  concepts: ConceptBlock[];
  examples: ExampleBlock[];
  misconceptions: MisconceptionItem[];
  learningExperiences: {
    memahami: string;
    mengaplikasi: string;
    merefleksiPrompt: string;
  };
  contextualApplication: string;
  summary: string[];
  followUp: {
    remedial: string;
    enrichment: string;
  };
  diagramType: 'triangle-naming' | 'tangent-ratio' | 'tangent-clinometer' | 'sin-cos-ratio' | 'special-angles';
  formativeItems: FormativeItem[];
  traceability: TraceabilityRow;
}

export interface SubbabData {
  id: SubbabId;
  label: string;
  title: string;
  tpStatement: string;
  iktpIds: IktpId[];
}

export type QuestionType =
  | 'single'
  | 'complex'
  | 'true_false'
  | 'matching'
  | 'short_answer'
  | 'essay';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface EssayRubricCriterion {
  id: string;
  criterion: string;
  maxPoints: number;
  descriptor: string;
}

export interface EvaluationQuestion {
  id: string;
  numberLabel: string;
  type: QuestionType;
  iktpId: IktpId;
  indicator: string;
  cognitive: CognitiveLevel;
  difficulty: DifficultyLevel;
  maxScore: number;
  prompt: string;
  contextData?: string;
  // single & complex
  options?: string[];
  correctIndex?: number;
  correctIndices?: number[];
  // true_false
  correctBoolean?: boolean;
  // matching
  pairs?: MatchingPair[];
  // short_answer
  acceptedAnswers?: string[];
  answerHint?: string;
  // essay
  rubric?: EssayRubricCriterion[];
  modelAnswer?: string;
  // feedback
  explanationCorrect: string;
  explanationWrong: string;
}

export interface EvaluationAttempt {
  id: string;
  timestamp: string;
  studentName: string;
  studentClass: string;
  score: number;
  durationSeconds: number;
  iktpBreakdown: Record<IktpId, { earned: number; max: number }>;
  totalCorrect: number;
  totalQuestions: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  score: number;
  source: 'evaluasi' | 'game';
  date: string;
}

export interface StudentProgress {
  studentName: string;
  studentClass: 'X.5' | 'X.6' | 'X.7' | 'X.8';
  completedIktps: IktpId[];
  formativeScores: Partial<Record<IktpId, number>>;
  reflections: Partial<Record<IktpId, string>>;
  elkpdData: {
    activity1Notes: string;
    activity1SideFront: string;
    activity1SideAdjacent: string;
    activity1SideHypotenuse: string;
    activity2Angle: string;
    activity2Distance: string;
    activity2EyeHeight: string;
    activity2Result: string;
    activity3LadderResult: string;
    activity3Conclusion: string;
  };
  gameBestScore: number;
  gameBadges: string[];
  evaluationHistory: EvaluationAttempt[];
  leaderboard: LeaderboardEntry[];
}

export interface AccessibilitySettings {
  theme: 'light' | 'dark';
  textScale: 'normal' | 'lg' | 'xl';
  highContrast: boolean;
  dyslexiaSpacing: boolean;
  reduceMotion: boolean;
}
