# henrycwoo.github.io

Personal website and portfolio for **Henry Woo** — Chicago-based Software Engineer, CAD & 3D printing maker, and UIUC CS alum.

## Tech Stack
- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (class-based light & dark mode)
- **Framer Motion** (interactive micro-interactions & modals)
- **Lucide React** (crisp iconography)

## Editing Content
All profile text, hobbies, skills, work experience, education, awards, and projects live in a single typed file:
- `src/data/portfolio.ts`

## Local Development
```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages
```bash
npm run build
npm run deploy
```
`npm run deploy` builds `dist/` and publishes it to the `gh-pages` branch via `gh-pages`.
