@AGENTS.md

# CLAUDE.md — sreejanroy.dev portfolio

Personal portfolio of Sreejan Roy. Next.js (App Router) + TypeScript + Tailwind CSS v4,
statically exported and hosted on GitHub Pages at **https://sreejanroy.me**.

**Before any UI work, read [DESIGN.md](./DESIGN.md) and follow it.** It is the source of truth
for colours, type, spacing, components, 3D and motion.

## Commands

```bash
npm run dev        # local dev server → http://localhost:3000
npm run build      # static export → out/
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

Before finishing any change: `npm run lint && npm run typecheck && npm run build` must all pass.

## Stack & versions

- Next.js **16.5** (App Router, Turbopack), React 19.3, TypeScript (strict).
- Tailwind CSS **v4** — tokens live in `src/app/globals.css` under `@theme`; there is no
  `tailwind.config.*`.
- 3D: `three`, `@react-three/fiber` v9, `@react-three/drei` v10. Motion: `motion` (`motion/react`).
- This Next.js version has breaking changes from older training data. Check
  `node_modules/next/dist/docs/` before using an API you are unsure of.

## Folder structure

```
src/
  app/            # routes & metadata only: layout.tsx, page.tsx, globals.css, icon.svg, robots.ts, sitemap.ts
  components/
    layout/       # TabBar (floating bottom nav — there is no top header), Footer
    sections/     # One file per page section (Hero, About, Experience, Projects, Contact) + section-only parts (ProjectGrid, CalendarStack + CalendarPage, calendar.ts for its logic)
    three/        # WebGL / React Three Fiber code (client-only)
    ui/           # Reusable primitives (ButtonLink, Icon, Reveal, TiltCard, Section, SectionHeading, Eyebrow, ProjectVisual, CopyButton, ThemeToggle)
  content/        # ALL personal data (profile, experience, projects, skills) — typed TS objects
  lib/            # Small helpers: cn, link (new-tab props), theme (client hook), theme-script (server-safe init script)
public/
  CNAME           # custom domain for GitHub Pages — never delete
  images/         # site images
  resume/         # Sreejan_Roy_CV.pdf
.github/workflows/deploy.yml   # build + deploy to GitHub Pages
```

Where things go
- New section → `src/components/sections/<Name>.tsx`, add it to `src/app/page.tsx`, give it an `id`
  and (if it should be in the tab bar) add `{ label, id }` to `navLinks` in `src/content/profile.ts`.
  Keep the tab bar to ≤ 5 short labels so it fits a 390px phone.
- New reusable piece → `src/components/ui/`. If it is only used by one section, keep it next to
  that section in `sections/`.
- New text/data → `src/content/`. **Never hard-code personal info (names, dates, links, emails)
  inside components.**
- Don't create new top-level folders, barrel `index.ts` files, or `utils/` grab-bags.

## Rules

**Static export (critical)**
- `next.config.ts` uses `output: "export"`. Do not use anything that needs a server: Server
  Actions, Route Handlers that read the request, `cookies()`/`headers()`, middleware/proxy,
  rewrites/redirects/headers, ISR, or the default image optimiser.
- `cacheComponents` and `partialPrefetching` must stay **off** (unsupported with static export).
- `robots.ts` / `sitemap.ts` need `export const dynamic = "force-static"`.
- Images: `next/image` works because `images.unoptimized` is on. Put files in `public/images/`
  (project photos in `public/images/projects/`).
- There is no contact form / message service by design — contact is email + links only.

**Components**
- Server Components by default. Add `"use client"` only when a file needs state, effects, browser
  APIs, or motion/three hooks — and keep those files small (e.g. `TabBar`, `ProjectGrid`, `TiltCard`).
- WebGL is client-only: load scenes through `next/dynamic` with `ssr: false` (see
  `three/HeroSceneLazy.tsx`). Only one `<Canvas>` on the page.
- Import with the `@/` alias. Named exports for components; default export only where Next.js
  requires it (pages, layouts, the lazily imported scene).
- Use the `cn()` helper for conditional classes.

**Styling & themes**
- The site has **dark and light themes** (`<html data-theme>`). Use the theme tokens
  (`bg-surface`, `text-heading`, `text-muted`, `bg-fg/5`…) — never `text-white`/`bg-white` or raw hex,
  except `text-white` on `bg-accent` and decorative drawings. Check every change in both themes.
- `src/lib/theme-script.ts` must stay free of client-only imports (the root layout imports it);
  hooks go in `src/lib/theme.ts` (`"use client"`).
- Tailwind utilities only; use design tokens instead of hex values.
  No CSS modules, no inline `style` except for dynamic values (motion values, animation delays).
- Add new colours as a CSS variable with a dark AND light value in `globals.css`, map it in
  `@theme inline`, and document it in DESIGN.md.
- Mobile first; check 390px wide and desktop 1440px. No horizontal scroll.

**Accessibility & performance**
- Semantic HTML, `aria-label` on icon-only controls, decorative art `aria-hidden`.
- Honour `prefers-reduced-motion` in every animation.
- Never hide content behind JS-only animations (use `Reveal`, which is CSS-driven).
- Keep the 3D scene light: no textures, no remote HDR/models.

**Content**
- `src/content/*` must match the latest CV in `public/resume/`. When the CV changes, update
  both the PDF and the content files together.
- Don't invent stats, testimonials, clients or links.

## Deployment

Push to `master` → GitHub Actions (`.github/workflows/deploy.yml`) runs `npm ci && npm run build`
and publishes `out/` to GitHub Pages. In the repo settings, Pages → Source must be
**GitHub Actions**. The custom domain comes from `public/CNAME`.

## Git

- Work on a branch, open a PR into `master`.
- Never commit `.env*`, `.claude/settings.local.json`, `out/`, `.next/` or `node_modules/`.
