"use client";

import { useRouter } from "next/navigation";
import { IconRefresh } from "./icons";

export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const router = useRouter();
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
      </div>
      <button
        className="icon-btn"
        onClick={() => router.refresh()}
        title="Refresh"
      >
        <IconRefresh />
      </button>
    </header>
  );
}
