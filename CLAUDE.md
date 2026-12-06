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
- Tabs (Home, Experience, Skills, Education; Projects is hidden for now) live in the URL hash (`/#skills`),
  defined in `src/lib/tabs.ts`. All panels stay mounted; inactive ones are `hidden`.
  No element id may equal a tab id (it would make the browser jump-scroll).
- `src/components/` — Header (photo + name), TabNav, Panel, Sections (each tab's content),
  Terminal (typing intro, then an interactive prompt), Photo (initials fallback), Links.
- `src/lib/commands.ts` — terminal commands as a pure function (`runCommand`), tested.
  Commands only print text from `profile.ts`; `cd <tab>` switches tabs.
- `src/lib/typing.ts`, `history.ts`, `links.ts`, `meta.ts` — small pure helpers, each tested.
- `vite.config.ts` fills the page title/description from `profile.ts` at build time.
- `vercel.json` — long-lived cache headers for hashed `/assets/*`.
