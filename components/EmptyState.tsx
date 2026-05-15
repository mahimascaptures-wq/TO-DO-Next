import Link from "next/link";
import { IconInbox } from "./icons";

export default function EmptyState({
  title,
  hint,
  actionLabel,
  actionHref,
}: {
  title: string;
  hint: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <IconInbox />
      </div>
      <div className="empty-title">{title}</div>
      <div className="muted small">{hint}</div>
      {actionLabel && actionHref && (
        <Link className="btn primary" href={actionHref}>
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
