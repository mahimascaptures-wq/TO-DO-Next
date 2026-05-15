# QuizHub — Q&A Manager (Next.js 15)

A simple Question & Answer manager built with **Next.js 15 (App Router)**, React 19, and TypeScript. Add questions, manage their answers, mark the correct one, and test yourself in Quiz Mode.

## Features

- **Dashboard** — overview stats (questions, answers, with-correct) and recent questions
- **Questions** — full CRUD: add questions, add/delete answers, mark the correct one, search
- **Quiz Mode** — focused one-question-at-a-time mode with score tracking and instant feedback
- **Sidebar layout** — clean responsive UI with mobile slide-in menu
- **Dark mode** — automatic, follows system preference
- **REST API** — built-in route handlers (no separate backend needed)

## Tech stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Vanilla CSS (no Tailwind / UI library)
- In-memory data store (HMR-safe via `globalThis`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start dev server with HMR on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the code |

## Project structure

```
next-app/
├── app/
│   ├── layout.tsx              Root layout + Sidebar
│   ├── globals.css             Theme + all styles
│   ├── page.tsx                Dashboard (server component)
│   ├── questions/page.tsx      Questions page
│   ├── quiz/page.tsx           Quiz page
│   └── api/                    REST API routes
│       ├── health/route.ts
│       ├── stats/route.ts
│       └── questions/
│           ├── route.ts
│           └── [id]/
│               ├── route.ts
│               ├── check/route.ts
│               └── answers/
│                   ├── route.ts
│                   └── [answerId]/route.ts
├── components/
│   ├── Sidebar.tsx             Client — pathname-based active state
│   ├── PageHeader.tsx          Client — refresh button
│   ├── QuestionsClient.tsx     Client — full CRUD
│   ├── QuizClient.tsx          Client — quiz with score tracking
│   ├── StatCard.tsx
│   ├── EmptyState.tsx
│   └── icons.tsx
└── lib/
    ├── types.ts                Shared TypeScript types
    └── store.ts                In-memory data store
```

## API endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/stats` | Dashboard counts |
| GET | `/api/questions` | List all questions |
| POST | `/api/questions` | Create a question — `{ text }` |
| PUT | `/api/questions/:id` | Update question text |
| DELETE | `/api/questions/:id` | Delete a question |
| POST | `/api/questions/:id/answers` | Add an answer — `{ text, isCorrect }` |
| PUT | `/api/questions/:id/answers/:answerId` | Update an answer |
| DELETE | `/api/questions/:id/answers/:answerId` | Delete an answer |
| POST | `/api/questions/:id/check` | Check user's answer — `{ answerId }` |

## Notes

- Data is stored in memory and resets on server restart. Swap `lib/store.ts` with a real database (Prisma + SQLite/Postgres) when ready.
- Single-correct enforcement: marking an answer correct automatically unmarks the others on the same question.

## Deploy

The easiest way to deploy is on [Vercel](https://vercel.com/new). Connect this repo and click deploy.
