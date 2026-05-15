import PageHeader from "@/components/PageHeader";
import QuestionsClient from "@/components/QuestionsClient";
import { listQuestions } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function QuestionsPage() {
  const initial = listQuestions();
  return (
    <>
      <PageHeader
        title="Questions"
        subtitle="Add, manage answers and mark correct"
      />
      <QuestionsClient initial={initial} />
    </>
  );
}
