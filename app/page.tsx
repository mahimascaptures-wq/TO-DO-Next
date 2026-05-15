import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { IconCheck, IconList, IconStar } from "@/components/icons";
import { getStats, listQuestions } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const stats = getStats();
  const recent = listQuestions().slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your Q&A workspace"
      />

      <section className="stats-grid">
        <StatCard
          label="Questions"
          value={stats.totalQuestions}
          accent="blue"
          icon={<IconList />}
        />
        <StatCard
          label="Answers"
          value={stats.totalAnswers}
          accent="orange"
          icon={<IconCheck />}
        />
        <StatCard
          label="With Correct"
          value={stats.questionsWithCorrect}
          accent="green"
          icon={<IconStar />}
        />
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2>Recent Questions</h2>
            <p className="muted small">
              Latest 5 questions in your workspace
            </p>
          </div>
          <Link className="btn ghost" href="/questions">
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <EmptyState
            title="No questions yet"
            hint="Head to the Questions tab to add your first one."
            actionLabel="Go to Questions"
            actionHref="/questions"
          />
        ) : (
          <ul className="recent-list">
            {recent.map((q) => {
              const hasCorrect = q.answers.some((a) => a.isCorrect);
              return (
                <li key={q.id} className="recent-item">
                  <div className="recent-text">
                    <span className="q-text">{q.text}</span>
                    <span className="muted small">
                      {q.answers.length} answers
                    </span>
                  </div>
                  {hasCorrect ? (
                    <span className="badge green">ready</span>
                  ) : (
                    <span className="badge warn">no correct</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="card cta-card">
        <div>
          <h2>Ready to test yourself?</h2>
          <p className="muted small">
            Jump into Quiz Mode and answer one question at a time.
          </p>
        </div>
        <Link className="btn primary" href="/quiz">
          Start Quiz
        </Link>
      </section>
    </>
  );
}
