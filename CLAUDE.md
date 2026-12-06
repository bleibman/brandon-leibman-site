# Brandon Leibman — personal landing page

Static Vite + React 19 + TypeScript site, hosted on Vercel. No backend, no database.

## Rules
- All content lives in `src/data/profile.ts`. JSX never hard-codes profile content.
- Design is calm and professional: dark slate background, indigo `--accent` (#818cf8),
  sky `--accent-2` (#38bdf8). Fonts: Inter + JetBrains Mono. No neon or Matrix green.
- Every animation must respect `prefers-reduced-motion` (see `useReducedMotion` and the
  media query at the bottom of `src/index.css`).
- Before calling a change done: `npm test`, `npm run lint`, `npm run build`.

## Layout
- `src/components/` — Hero, Photo (falls back to initials if `/photo.jpg` is missing),
  Terminal (typing card), Links, Section, Sections (About/Experience/Projects/Skills/Education).
- `src/lib/typing.ts` — pure typing logic, tested in `typing.test.ts`.
- `vercel.json` — long-lived cache headers for hashed `/assets/*`.
