export type Language = 'en' | 'te' | 'hi';

export type Subject = 
  | 'computer-science'
  | 'cybersecurity'
  | 'mathematics'
  | 'theory';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type QuestionType = 'mcq' | 'short-answer' | 'open-ended' | 'interview';

export type QuestionMode = 'exam' | 'quiz' | 'revision';

export interface Topic {
  id: string;
  timestamp: string;
  title: string;
  explanation: string;
  insight: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  mode: QuestionMode;
  topic: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  timestamp: string;
}

export interface KnowledgeGap {
  id: string;
  term: string;
  issue: string;
  definition: string;
  explanation: string;
  example: string;
  diagramDescription?: string;
}

export interface Summary {
  short: string;
  medium: string;
  detailed: { section: string; content: string }[];
}

export interface AnalysisResult {
  summary: Summary;
  topics: Topic[];
  questions: Question[];
  knowledgeGaps: KnowledgeGap[];
}
