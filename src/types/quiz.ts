export type VerificationStatus = 'verified' | 'needs_review';

export type QuestionType = 'single' | 'multiple' | 'true_false' | 'calculation';

export interface QuestionOption {
  label: string; // 'A', 'B', 'C', 'D', 'E', 'F'
  text: string;
}

export interface Question {
  id: string;
  number: number;
  question: string;
  options: QuestionOption[];
  correctAnswer: string; // e.g. 'C'
  explanation: string;
  topic: string;
  source: string;
  status: VerificationStatus;
  type: QuestionType;
  note?: string;
}

export interface WrongQuestionRecord {
  questionId: string;
  wrongCount: number;
  correctAfterWrongCount: number;
  lastWrongAt: string;
}

export interface QuizAttempt {
  id: string;
  mode: 'practice' | 'random' | 'exam' | 'wrong_review' | 'bookmarked';
  topic: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  score: number; // scale 10
  accuracy: number; // percentage 0-100
  durationSeconds: number;
  completedAt: string;
  answers: Record<string, string>; // questionId -> selectedLabel
  questionIds: string[];
}

export interface UserProgress {
  answeredHistory: Record<string, { selected: string; isCorrect: boolean; answeredAt: string }>;
  wrongQuestions: Record<string, WrongQuestionRecord>;
  bookmarkedIds: string[];
  attempts: QuizAttempt[];
}
