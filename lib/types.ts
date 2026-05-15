export type Answer = {
  id: number;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  id: number;
  text: string;
  createdAt: string;
  answers: Answer[];
};

export type Stats = {
  totalQuestions: number;
  totalAnswers: number;
  questionsWithCorrect: number;
};

export type CheckResult = {
  correct: boolean;
  selectedId: number;
  correctAnswerId: number | null;
};
