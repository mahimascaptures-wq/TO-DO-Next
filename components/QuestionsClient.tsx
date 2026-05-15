"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Answer, Question } from "@/lib/types";
import { IconPlus, IconSearch, IconTrash } from "./icons";

export default function QuestionsClient({ initial }: { initial: Question[] }) {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>(initial);
  const [newQuestion, setNewQuestion] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    try {
      const res = await fetch("/api/questions", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load");
      setQuestions(await res.json());
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const addQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newQuestion }),
      });
      if (!res.ok) throw new Error("Failed to add question");
      setNewQuestion("");
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const deleteQuestion = async (id: number) => {
    if (!confirm("Delete this question and all its answers?")) return;
    try {
      const res = await fetch(`/api/questions/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      if (expandedId === id) setExpandedId(null);
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return questions;
    return questions.filter((q) => q.text.toLowerCase().includes(s));
  }, [questions, search]);

  return (
    <>
      {error && <div className="alert error">{error}</div>}

      <section className="card">
        <h2>Add new question</h2>
        <form className="add-form" onSubmit={addQuestion}>
          <input
            type="text"
            placeholder="e.g. What is the capital of India?"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
          />
          <button className="btn primary" type="submit">
            <IconPlus /> Add
          </button>
        </form>
      </section>

      <section className="card">
        <div className="card-header">
          <h2>All Questions</h2>
          <div className="search-wrap">
            <IconSearch />
            <input
              type="text"
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="muted">
            {search ? "No matches." : "No questions yet — add one above."}
          </p>
        ) : (
          <ul className="q-list">
            {filtered.map((q) => (
              <QuestionItem
                key={q.id}
                question={q}
                expanded={expandedId === q.id}
                onToggle={() =>
                  setExpandedId(expandedId === q.id ? null : q.id)
                }
                onDelete={() => deleteQuestion(q.id)}
                onChanged={refresh}
                onError={setError}
              />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function QuestionItem({
  question,
  expanded,
  onToggle,
  onDelete,
  onChanged,
  onError,
}: {
  question: Question;
  expanded: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onChanged: () => void;
  onError: (msg: string) => void;
}) {
  const [newAnswer, setNewAnswer] = useState("");
  const [newAnswerCorrect, setNewAnswerCorrect] = useState(false);

  const correctCount = question.answers.filter((a) => a.isCorrect).length;

  const addAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnswer.trim()) return;
    try {
      const res = await fetch(`/api/questions/${question.id}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newAnswer, isCorrect: newAnswerCorrect }),
      });
      if (!res.ok) throw new Error("Failed to add answer");
      setNewAnswer("");
      setNewAnswerCorrect(false);
      onChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const toggleCorrect = async (a: Answer) => {
    try {
      const res = await fetch(
        `/api/questions/${question.id}/answers/${a.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isCorrect: !a.isCorrect }),
        }
      );
      if (!res.ok) throw new Error("Failed to update");
      onChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const deleteAnswer = async (a: Answer) => {
    try {
      const res = await fetch(
        `/api/questions/${question.id}/answers/${a.id}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to delete");
      onChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  return (
    <li className="q-item">
      <div className="q-row">
        <button className="q-toggle" onClick={onToggle}>
          <span className="caret">{expanded ? "▾" : "▸"}</span>
          <span className="q-text">{question.text}</span>
        </button>
        <div className="q-meta">
          <span className="badge">{question.answers.length} ans</span>
          {correctCount > 0 && <span className="badge green">correct</span>}
          <button
            className="icon-btn small danger"
            onClick={onDelete}
            title="Delete"
          >
            <IconTrash />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="q-body">
          <p className="muted small">Manage answers for this question:</p>

          {question.answers.length === 0 && (
            <p className="muted small">No answers yet — add one below.</p>
          )}

          <ul className="answer-list">
            {question.answers.map((a) => (
              <li
                key={a.id}
                className={`answer-row manage ${a.isCorrect ? "correct" : ""}`}
              >
                <span className="ans-text">{a.text}</span>
                <div className="ans-actions">
                  <button
                    className={`chip small ${a.isCorrect ? "active" : ""}`}
                    onClick={() => toggleCorrect(a)}
                  >
                    {a.isCorrect ? "✓ correct" : "mark correct"}
                  </button>
                  <button
                    className="icon-btn small danger"
                    onClick={() => deleteAnswer(a)}
                    title="Delete answer"
                  >
                    <IconTrash />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <form className="add-form sub" onSubmit={addAnswer}>
            <input
              type="text"
              placeholder="Add an answer…"
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
            />
            <label className="inline-check">
              <input
                type="checkbox"
                checked={newAnswerCorrect}
                onChange={(e) => setNewAnswerCorrect(e.target.checked)}
              />
              <span>correct</span>
            </label>
            <button className="btn primary small" type="submit">
              Add Answer
            </button>
          </form>
        </div>
      )}
    </li>
  );
}
