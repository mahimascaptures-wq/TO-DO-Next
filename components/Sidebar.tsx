"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconGrid, IconList, IconMenu, IconPlay } from "./icons";

const navItems = [
  { href: "/", label: "Dashboard", icon: <IconGrid /> },
  { href: "/questions", label: "Questions", icon: <IconList /> },
  { href: "/quiz", label: "Quiz Mode", icon: <IconPlay /> },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Sidebar({
  totalQuestions,
  totalAnswers,
}: {
  totalQuestions: number;
  totalAnswers: number;
}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="icon-btn mobile-menu-btn mobile-only"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <IconMenu />
      </button>

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">Q</div>
          <div>
            <div className="brand-name">QuizHub</div>
            <div className="brand-sub">Q&amp;A Manager</div>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`nav-item ${isActive(pathname, n.href) ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <span className="nav-icon">{n.icon}</span>
              <span>{n.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="mini-stat">
            <span className="mini-label">Questions</span>
            <span className="mini-value">{totalQuestions}</span>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Answers</span>
            <span className="mini-value">{totalAnswers}</span>
          </div>
        </div>
      </aside>

      {open && <div className="overlay" onClick={() => setOpen(false)} />}
    </>
  );
}
