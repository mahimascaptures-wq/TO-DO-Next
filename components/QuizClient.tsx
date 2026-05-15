"use client";

import { useState } from "react";
import type { CheckResult, Question } from "@/lib/types";

export default function QuizClient({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [check, setCheck] = useState<CheckResult | null>(null);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const current = questions[index];

  const submit = async () => {
    if (selected === null) return;
    try {
      const res = await fetch(`/api/questions/${current.id}/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answerId: selected }),
      });
      if (!res.ok) throw new Error("Failed to check answer");
      const result: CheckResult = await res.json();
      setCheck(result);
      setAttempted((a) => a + 1);
      if (result.correct) setScore((s) => s + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const next = () => {
    setSelected(null);
    setCheck(null);
    setIndex((i) => (i + 1) % questions.length);
  };

  const reset = () => {
    setIndex(0);
    setSelected(null);
    setCheck(null);
    setScore(0);
    setAttempted(0);
  };

  return (
    <>
      {error && <div className="alert error">{error}</div>}

      <section className="quiz-stats">
        <div className="quiz-stat">
          <span className="mini-label">Question</span>
          <span className="mini-value">
            {index + 1} / {questions.length}
          </span>
        </div>
        <div className="quiz-stat">
          <span className="mini-label">Score</span>
          <span className="mini-value">
            {score} / {attempted}
          </span>
        </div>
        <button className="btn ghost" onClick={reset}>
          Reset
        </button>
      </section>

      <section className="card quiz-card">
        <div className="quiz-q">{current.text}</div>

        <ul className="answer-list">
          {current.answers.map((a) => {
            const isSelected = selected === a.id;
            const isChecked = check && check.selectedId === a.id;
            const showCorrect = check && check.correctAnswerId === a.id;
            return (
              <li
                key={a.id}
                className={`answer-row try ${isSelected ? "selected" : ""} ${
                  isChecked ? (check!.correct ? "right" : "wrong") : ""
                } ${showCorrect && check && !check.correct ? "reveal" : ""}`}
              >
                <label>
                  <input
                    type="radio"
                    name={`quiz-${current.id}`}
                    checked={isSelected}
                    disabled={!!check}
                    onChange={() => setSelected(a.id)}
                  />
                  <span>{a.text}</span>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="quiz-actions">
          {!check ? (
            <button
              className="btn primary"
              onClick={submit}
              disabled={selected === null}
            >
              Check Answer
            </button>
          ) : (
            <>
              <span className={`feedback ${check.correct ? "ok" : "bad"}`}>
                {check.correct ? "✓ Correct!" : "✗ Wrong"}
              </span>
              <button className="btn primary" onClick={next}>
                Next →
              </button>
            </>
          )}
        </div>
      </section>
    </>
  );
}
