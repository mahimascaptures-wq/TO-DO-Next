import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import { getStats } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizHub — Q&A Manager",
  description: "Add questions, manage answers, and test yourself",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const stats = getStats();

  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar
            totalQuestions={stats.totalQuestions}
            totalAnswers={stats.totalAnswers}
          />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
