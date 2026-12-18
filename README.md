# sreejanroy.dev

Personal portfolio of **Sreejan Roy**, Junior Software Engineer — built with Next.js, TypeScript,
Tailwind CSS v4 and React Three Fiber, statically exported and hosted on GitHub Pages.

Live at: [sreejanroy.me](https://sreejanroy.me)

## Features

- Single-page portfolio: Intro, About, Career, Work and Contact sections
- Interactive 3D keyboard in the hero, rendered with React Three Fiber (client-only, lazy-loaded)
- Dark and light themes, chosen before first paint (no flash) and saved in `localStorage`
- Floating bottom tab bar (scroll-spy) with an Apple style liquid-glass pill: it glides smoothly with the cursor or finger, swells into a clear glass lens on hover (desktop) or press-and-slide (touch), and the tab under it takes the accent colour. Sized to fit a 390px phone
- Project grid with tilt cards and per-project visuals
- Scroll reveal and micro-interactions with Motion, honouring `prefers-reduced-motion`
- Contact by email and social links, with copy-to-clipboard (no contact form)
- All personal data kept in typed TypeScript files under `src/content/`
- SEO-ready: metadata, `robots.txt` and `sitemap.xml` generated at build time
- Fully static export, so it runs on GitHub Pages with no server

## Tech Stack

- Next.js 16 (App Router, Turbopack, static export)
- React 19 (Server Components by default, client components only where needed)
- TypeScript (strict mode)
- Tailwind CSS v4 (design tokens in `globals.css` under `@theme`)
- Three.js, React Three Fiber and Drei (3D hero scene)
- Motion (animations)
- ESLint (linting)
- GitHub Actions and GitHub Pages (CI and hosting)

## Folder Structure

```
roysreejan.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml               # Build and deploy to GitHub Pages
│
├── public/                          # Static assets
│   ├── images/
│   │   ├── projects/                # Project screenshots
│   │   └── sreejan.webp             # Profile photo
│   ├── resume/
│   │   └── Sreejan_Roy_CV.pdf       # Downloadable CV
│   └── CNAME                        # Custom domain (do not delete)
│
├── src/
│   ├── app/                         # App Router: routes and metadata only
│   │   ├── globals.css              # Tailwind v4 theme tokens (dark and light)
│   │   ├── icon.svg                 # Favicon
│   │   ├── layout.tsx               # Root layout, fonts, theme init script
│   │   ├── page.tsx                 # Home page (all sections)
│   │   ├── robots.ts                # robots.txt (force-static)
│   │   └── sitemap.ts               # sitemap.xml (force-static)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx           # Site footer
│   │   │   ├── TabBar.tsx           # Floating bottom navigation (layout, scroll-spy)
│   │   │   └── TabBarLens.tsx       # Glass pill for the tab bar
│   │   │
│   │   ├── sections/                # One file per page section
│   │   │   ├── Hero.tsx             # Intro with 3D scene
│   │   │   ├── About.tsx            # Summary and skills
│   │   │   ├── Experience.tsx       # Career timeline and education
│   │   │   ├── CalendarStack.tsx    # Scroll-pinned calendar used by Experience
│   │   │   ├── CalendarPage.tsx     # One calendar page (design)
│   │   │   ├── calendar.ts          # Calendar logic: constants, date parsing, hooks
│   │   │   ├── Projects.tsx         # Work section
│   │   │   ├── ProjectGrid.tsx      # Project cards grid
│   │   │   └── Contact.tsx          # Email and social links
│   │   │
│   │   ├── three/                   # WebGL code (client-only)
│   │   │   ├── HeroScene.tsx        # 3D keyboard scene
│   │   │   └── HeroSceneLazy.tsx    # next/dynamic wrapper (ssr: false)
│   │   │
│   │   └── ui/                      # Reusable building blocks
│   │       ├── ButtonLink.tsx       # Link styled as a button
│   │       ├── CopyButton.tsx       # Copy to clipboard
│   │       ├── Eyebrow.tsx          # Small uppercase accent label
│   │       ├── HeadingLines.tsx     # Heading whose lines rise in one by one
│   │       ├── Icon.tsx             # SVG icon set
│   │       ├── ProjectVisual.tsx    # Project preview art
│   │       ├── Reveal.tsx           # Once-only entrance (up/down/left/right/scale/pop/tilt/fade)
│   │       ├── RevealObserver.tsx   # Plays Reveal when a block is first scrolled into view
│   │       ├── Section.tsx          # Section wrapper (width and padding)
│   │       ├── SectionHeading.tsx   # Section title block
│   │       ├── ThemeToggle.tsx      # Dark / light switch
│   │       └── TiltCard.tsx         # Pointer tilt effect
│   │
│   ├── content/                     # All personal data (typed TS objects)
│   │   ├── profile.ts               # Name, links, nav, stats, education
│   │   ├── experience.ts            # Work history
│   │   ├── projects.ts              # Projects
│   │   └── skills.ts                # Skills
│   │
│   └── lib/                         # Small helpers
│       ├── cn.ts                    # Conditional class names
│       ├── link.ts                  # New-tab props for external links
│       ├── reveal-script.ts         # Reveal init script (server-safe)
│       ├── theme.ts                 # useTheme / setTheme (client)
│       ├── useGlassPill.ts          # Tab bar pill motion + pointer handling (client)
│       └── theme-script.ts          # Theme init script (server-safe)
│
├── AGENTS.md                        # Notes for AI coding agents
├── CLAUDE.md                        # Project rules and conventions
├── DESIGN.md                        # Design system
├── eslint.config.mjs                # ESLint config
├── next.config.ts                   # Next.js config (static export)
├── tsconfig.json                    # TypeScript config
└── package.json
```

## Deployment

This project is deployed on **GitHub Pages** with GitHub Actions. Every push to `master` runs
`.github/workflows/deploy.yml`, which installs dependencies, runs `npm run build` and publishes
the `out/` folder. The custom domain comes from `public/CNAME`.

The live project is available at: `https://sreejanroy.me`

To set it up on a fork:

1. In the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Change `public/CNAME` to your own domain, or delete it to use `<user>.github.io`.
3. Push to `master`.

## Getting Started

### Prerequisites

- Node.js (v22 recommended, the version used in CI)
- npm

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/roysreejan/roysreejan.github.io
   cd roysreejan.github.io
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Run the development server:**
   ```sh
   npm run dev
   ```

   The app will run on `http://localhost:3000` by default.

### Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the local dev server           |
| `npm run build`     | Build the static site into `out/`    |
| `npm run lint`      | Run ESLint                           |
| `npm run typecheck` | Generate route types and run `tsc`   |

Before pushing, make sure `npm run lint && npm run typecheck && npm run build` all pass.

## Editing Content

- All text (profile, experience, projects, skills) lives in `src/content/`. Don't hard-code
  personal info inside components.
- When the CV changes, replace `public/resume/Sreejan_Roy_CV.pdf` and update `src/content/` to match.
- Project images go in `public/images/projects/`.
- Read [DESIGN.md](./DESIGN.md) before any UI change, and [CLAUDE.md](./CLAUDE.md) for project rules.

## Environment Variables

None. The site is fully static and needs no environment variables.

## Author

Sreejan Roy — [sreejanroy.me](https://sreejanroy.me) · [GitHub](https://github.com/roysreejan) ·
[LinkedIn](https://linkedin.com/in/roysreejan)
