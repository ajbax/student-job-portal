# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start Vite dev server
npm run build        # Production build
npm run lint         # ESLint
npm run test         # Vitest (watch mode)
npm run test -- --run src/hooks/useAuth.test.ts  # Run a single test file
npm run type-check   # tsc --noEmit
```

## Stack

React 19 + TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`), React Router v7, React Hook Form + Zod v4, Axios, Vitest + React Testing Library, MSW v2 for API mocking.

Auth: JWT via HTTP-only cookies — `withCredentials: true` is set on the Axios instance. Never use localStorage for tokens.

## Architecture

```
src/
├── components/
│   ├── common/     # Button, Input, Select, Textarea — reusable primitives
│   ├── layout/     # Header, PageWrapper (Outlet wrapper)
│   ├── student/    # Student-scoped components
│   └── jobs/       # JobCard, JobFiltersBar
├── pages/
│   ├── auth/       # LoginPage, RegisterPage
│   ├── student/    # DashboardPage, ProfilePage, MyApplicationsPage
│   └── jobs/       # JobListPage, JobDetailPage, JobApplyPage
├── hooks/          # useJobs, useStudent (useMyApplications)
├── context/        # AuthContext — user state + logout; listens for auth:logout event
├── services/       # apiClient.ts (Axios instance), authService, jobService, studentService
├── types/          # index.ts — all TypeScript interfaces
├── routes/         # AppRoutes + ProtectedRoute wrapper
└── utils/          # constants.ts, logger.ts
```

**API layer:** All HTTP calls go through `src/services/apiClient.ts`. The Axios response interceptor dispatches a global `auth:logout` DOM event on 401; `AuthContext` listens for that event and clears user state. Service files export plain functions — never call `fetch`/`axios` directly in components or hooks.

**Auth flow:** `AuthProvider` calls `GET /auth/me` on mount to rehydrate session. `ProtectedRoute` redirects to `/login` if not authenticated, passing `{ state: { from } }` so login can redirect back.

**Forms:** Zod schema must be defined in the same file as the form component. Never mutate form state directly to skip validation.

**Routing:** New pages → file in `src/pages/`, entry in `src/routes/index.tsx`, nav link in `src/components/layout/Header.tsx`.

## Data Models

```ts
interface Student { id, firstName, lastName, email, studentId, program, graduationYear, skills[], resumeUrl?, createdAt }
interface Job { id, title, company, location, type ('full-time'|'part-time'|'internship'|'co-op'), description, requirements[], deadline, postedAt, isActive }
interface Application { id, studentId, jobId, status ('pending'|'reviewed'|'accepted'|'rejected'), coverLetter?, submittedAt, job? }
```

## Constraints

- No `any` in TypeScript
- Components stay under ~200 lines — split otherwise
- Constants in `src/utils/constants.ts` as `SCREAMING_SNAKE_CASE`
- `VITE_API_BASE_URL` from `.env` — never hardcode API base URL
- Use `logger` from `src/utils/logger.ts` instead of `console.log`
- Do not install new packages without updating the Stack section above
