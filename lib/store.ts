import type { Answer, Question } from "./types";

// HMR-safe global store (Next.js dev mode reloads modules; we persist on globalThis)
type StoreShape = {
  questions: Question[];
  nextQuestionId: number;
};

const globalForStore = globalThis as unknown as { __qaStore?: StoreShape };

function seed(): StoreShape {
  return {
    questions: [
      {
        id: 1,
        text: "Which company created React?",
        createdAt: new Date().toISOString(),
        answers: [
          { id: 1, text: "Google", isCorrect: false },
          { id: 2, text: "Facebook (Meta)", isCorrect: true },
          { id: 3, text: "Microsoft", isCorrect: false },
        ],
      },
      {
        id: 2,
        text: "What does CSS stand for?",
        createdAt: new Date().toISOString(),
        answers: [
          { id: 1, text: "Cascading Style Sheets", isCorrect: true },
          { id: 2, text: "Computer Style System", isCorrect: false },
        ],
      },
    ],
    nextQuestionId: 3,
  };
}

export const store: StoreShape =
  globalForStore.__qaStore ?? (globalForStore.__qaStore = seed());

// ---------- Helpers ----------
export function listQuestions(): Question[] {
  return store.questions;
}

export function getStats() {
  const totalQuestions = store.questions.length;
  const totalAnswers = store.questions.reduce(
    (sum, q) => sum + q.answers.length,
    0
  );
  const questionsWithCorrect = store.questions.filter((q) =>
    q.answers.some((a) => a.isCorrect)
  ).length;
  return { totalQuestions, totalAnswers, questionsWithCorrect };
}

export function findQuestion(id: number): Question | undefined {
  return store.questions.find((q) => q.id === id);
}

export function addQuestion(text: string): Question {
  const q: Question = {
    id: store.nextQuestionId++,
    text: text.trim(),
    createdAt: new Date().toISOString(),
    answers: [],
  };
  store.questions.unshift(q);
  return q;
}

export function updateQuestion(id: number, text: string): Question | null {
  const q = findQuestion(id);
  if (!q) return null;
  q.text = text.trim();
  return q;
}

export function deleteQuestion(id: number): boolean {
  const before = store.questions.length;
  store.questions = store.questions.filter((q) => q.id !== id);
  return store.questions.length < before;
}

function nextAnswerId(q: Question) {
  return q.answers.length === 0
    ? 1
    : Math.max(...q.answers.map((a) => a.id)) + 1;
}

export function addAnswer(
  questionId: number,
  text: string,
  isCorrect: boolean
): Answer | null {
  const q = findQuestion(questionId);
  if (!q) return null;
  const a: Answer = {
    id: nextAnswerId(q),
    text: text.trim(),
    isCorrect: Boolean(isCorrect),
  };
  if (a.isCorrect) q.answers.forEach((x) => (x.isCorrect = false));
  q.answers.push(a);
  return a;
}

export function updateAnswer(
  questionId: number,
  answerId: number,
  patch: { text?: string; isCorrect?: boolean }
): Answer | null {
  const q = findQuestion(questionId);
  if (!q) return null;
  const a = q.answers.find((x) => x.id === answerId);
  if (!a) return null;
  if (typeof patch.text === "string") a.text = patch.text.trim();
  if (typeof patch.isCorrect === "boolean") {
    if (patch.isCorrect) {
      q.answers.forEach((x) => (x.isCorrect = false));
      a.isCorrect = true;
    } else {
      a.isCorrect = false;
    }
  }
  return a;
}

export function deleteAnswer(
  questionId: number,
  answerId: number
): boolean {
  const q = findQuestion(questionId);
  if (!q) return false;
  const before = q.answers.length;
  q.answers = q.answers.filter((a) => a.id !== answerId);
  return q.answers.length < before;
}

export function checkAnswer(
  questionId: number,
  answerId: number
): { correct: boolean; selectedId: number; correctAnswerId: number | null } | null {
  const q = findQuestion(questionId);
  if (!q) return null;
  const selected = q.answers.find((a) => a.id === answerId);
  if (!selected) return null;
  const correct = q.answers.find((a) => a.isCorrect);
  return {
    correct: selected.isCorrect === true,
    selectedId: selected.id,
    correctAnswerId: correct ? correct.id : null,
  };
}
