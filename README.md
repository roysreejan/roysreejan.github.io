# sreejanroy.dev

Personal portfolio of **Sreejan Roy**, Junior Software Engineer — live at
[sreejanroy.me](https://sreejanroy.me).

Built with Next.js 16 (static export), TypeScript, Tailwind CSS v4, React Three Fiber and Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Editing content

All text (profile, experience, projects, skills) lives in `src/content/`. Replace
`public/resume/Sreejan_Roy_CV.pdf` when the CV changes.

## Docs

- [CLAUDE.md](./CLAUDE.md) — project rules and structure
- [DESIGN.md](./DESIGN.md) — design system

## Deploy

Pushing to `master` deploys to GitHub Pages via `.github/workflows/deploy.yml`
(repo Settings → Pages → Source: **GitHub Actions**).
