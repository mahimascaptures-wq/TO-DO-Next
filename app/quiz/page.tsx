import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import QuizClient from "@/components/QuizClient";
import { listQuestions } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function QuizPage() {
  const playable = listQuestions().filter((q) =>
    q.answers.some((a) => a.isCorrect)
  );

  return (
    <>
      <PageHeader
        title="Quiz Mode"
        subtitle="Test yourself one question at a time"
      />

      {playable.length === 0 ? (
        <section className="card">
          <EmptyState
            title="No quiz-ready questions"
            hint="Mark at least one answer as correct in the Questions tab to enable Quiz Mode."
            actionLabel="Go to Questions"
            actionHref="/questions"
          />
        </section>
      ) : (
        <QuizClient questions={playable} />
      )}
    </>
  );
}
