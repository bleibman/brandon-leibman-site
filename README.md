# brandon-leibman-site

Personal landing page for Brandon Leibman. Vite + React + TypeScript, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Check before committing

```bash
npm test         # unit tests (Vitest)
npm run lint     # oxlint
npm run build    # type-check + production build into dist/
```

## Editing content

Everything shown on the page comes from `src/data/profile.ts`. Edit that file; no JSX changes needed.

- **Photo:** put a square image at `public/photo.jpg` (about 800×800). Without it, the hero shows initials.
- **Links:** fill in `links.github`, `links.email`, or `links.resume` (e.g. `/resume.pdf` with the file in `public/`). Empty links are hidden.
- **Project links:** add a `link` to any project to make its title clickable.

## Terminal commands

The terminal on the Home tab accepts `help`, `about`, `experience`, `projects`, `skills`,
`education`, `contact`, `cd <tab>`, `whoami`, and `clear`, plus any command shown in the
intro (`terminalLines` in `profile.ts`), which replays exactly the output shown there (this
wins over a built-in with the same name). Add or change commands in
`src/lib/commands.ts` (with a test in `commands.test.ts`).

## Deploy (Vercel)

Import the GitHub repo at vercel.com → Framework preset **Vite**, build command `npm run build`, output directory `dist`.
