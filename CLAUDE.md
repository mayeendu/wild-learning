@AGENTS.md

# Wild Learning

A Biology and ICT learning site for SSC and HSC (grades 9–12) in Bangladesh, in Bangla and English.
Teachers generate exam questions with AI and run live classroom quizzes; students practise.
Product plan: phases 0–3 (setup → question tools → live quiz → paid launch). We are in **Phase 0: setup**.

## Stack
- Next.js 16 (App Router, TypeScript, Tailwind CSS 4, `cacheComponents` on). Read `node_modules/next/dist/docs/` before using an API you are unsure of: this version differs from older Next.js.
  - `middleware.ts` is now **`src/proxy.ts`** (export `proxy`).
  - Anything that reads cookies/session must sit inside `<Suspense>`; session helpers use `'use cache: private'` or run inside a Suspense boundary.
- Supabase: Postgres, Google login, storage. Client helpers in `src/lib/supabase/`. Migrations in `supabase/migrations/`.
- Hosting: Vercel. Code: https://github.com/mayeendu/wild-learning (push every commit).

## Folder layout
- `src/app/[lang]/…` — every page lives under the locale segment (`bn` default, `en`).
- `src/app/auth/…` — auth callback and sign-out route handlers (no locale).
- `src/i18n/` — locale list and `getDictionary()`. Text lives in `messages/bn.json` and `messages/en.json`.
- `src/components/` — shared UI (Header, Footer, LanguageToggle).
- `src/lib/supabase/` — `client.ts` (browser), `server.ts` (server), `proxy.ts` (session refresh).
- `supabase/migrations/` — SQL, applied with `npx supabase db push`.
- `tests/` — Playwright smoke tests.
- `textbooks/` — NCTB PDFs, git-ignored (used from Phase 1).

## Rules
- One feature per session. Plan first, then code, then test, then commit and push.
- Never hard-code user-facing text: add a key to **both** `messages/bn.json` and `messages/en.json`.
- Never commit `.env*` files or secrets. New env vars go in `.env.example` with a blank value.
- Every table gets row-level security in the same migration that creates it.
- AI-generated questions must be grounded in textbook text (Phase 1+); never answer from model memory.
- Keep Bangla readable: use the Hind Siliguri font, never shrink Bangla text below 14px.

## Commands
- `npm run dev` — local server at http://localhost:3000
- `npm run lint` · `npm run build` · `npm test` (Playwright; starts the dev server itself)
- Deploy: push to GitHub; Vercel builds `main` automatically.
