# DESIGN.md — sreejanroy.dev design system

The single reference for how this portfolio looks and moves. Follow it for every new section,
component or tweak. If a change needs something not covered here, add it here first.

**Concept: "Engineer's Keyboard."** A quiet, terminal-flavoured canvas (dark by default, with a light theme) lit by a single accent — **terminal green** in dark mode, **ink blue** in light mode — where one luminous 3D object (the hero keyboard)
carries the personality, and everything else is crisp type on calm cards. Developer flavour comes
from monospace labels and code-like chips, never from clutter.

---

## 1. Colour & themes

The site ships **dark (default) and light** themes. Every colour token is a CSS variable defined
in `src/app/globals.css`: dark values on `:root`, light values on `[data-theme="light"]`
(and on `:root` via `prefers-color-scheme: light` when JS is off).

How theming works
- `<html data-theme="dark|light">` is set before first paint by `themeInitScript`
  (`src/lib/theme-script.ts`): saved choice in `localStorage` → otherwise the OS preference.
- `ThemeToggle` (inside the floating `TabBar`) flips it via `setTheme()`; client code reads it with `useTheme()`
  (`src/lib/theme.ts`). The 3D scene uses this to swap its palette.
- **Use the token utilities (`bg-surface`, `text-heading`, `text-muted`…), never raw hex or
  `text-white`/`bg-white`, so both themes work automatically.** Rare theme-specific tweaks use the
  `light:` / `dark:` variants. Raw hex is allowed only inside decorative drawings that look the
  same in both themes (gradient tiles, the dark browser mock, 3D materials).

| Token | Dark | Light | Use |
|---|---|---|---|
| `ink` | `#0B0C0B` | `#F8FAFC` | Page background |
| `surface` | `#141614` | `#FFFFFF` | Cards |
| `surface-2` | `#1B1E1B` | `#F0F4F8` | Insets inside cards (previews, photo frame) |
| `raised` | `#0F1A12` | `#E4EDF6` | The one highlighted card (current job) |
| `field` | `#0F110F` | `#F0F4F8` | Inputs (if a form is ever added) |
| `glass` | ink-ish / 72% | `#F8FAFC` / 82% | Floating chips over the 3D scene |
| `line` / `line-strong` | white 8% / 16% | `#DBE4EE` / `#CCD8E4` | Borders, dividers / ghost buttons, chips |
| `heading` | `#FFFFFF` | `#172433` | Headings, key words, primary values, "light" button bg |
| `fg` | `#E7E7EF` | `#172433` | Default text; also overlays via `bg-fg/5` etc. |
| `soft` | `#C9C9D6` | `#33475B` | Secondary UI text (badges, dates) |
| `muted` | `#A1A1B5` | `#425466` | Body copy, descriptions |
| `subtle` | `#9A9AB0` | `#596A7C` | Meta: stack lists, captions, labels |
| `faint` | `#6E6E85` | `#8A9BAD` | Decorative text only (marquee, placeholders) |
| `accent-soft` | `#00FF41` | `#0062B8` | Accent-coloured TEXT: eyebrows, active tab, links on hover, focus ring |
| `accent-pale` | `#8DFFAD` | `#004F94` | Text on accent-tinted pills |
| `cyan-text` | `#67E8F9` | `#0E7490` | React chip text (cyan in light) |
| `sky-text` | `#38BDF8` | `#0279BB` | Tailwind chip text (sky in light, lighter than the accent blue) |
| `ts-text` | `#8DFFAD` | `#6D28D9` | `type Engineer = TS` chip text (violet in light) |
| `next-text` | `#00FF41` | `#047857` | next.js chip text (emerald in light) |
| `online` / `danger` | `#00FF41` / `#F87171` | `#0066CC` / `#DC2626` | Status dot / errors |
| `glow` | green 14% | blue 12% |
| `accent` | `#00FF41` | `#0062B8` | Primary buttons, highlight tile, terminal cursor, ✦, active underline |
| `accent-strong` | `#4DFF7A` | `#00529A` | Primary hover |
| `accent-ink` | `#04130A` | `#FFFFFF` | Text/icons ON an accent fill |
| `cyan` | `#22D3EE` | same | 3D scene, timeline gradient, previews only |

Rules
- **One accent per theme.** Green in dark, blue in light — never both on one screen. The
  accent is always referenced through tokens, so components never know which colour it is; cyan is a supporting glow, never a button colour.
- Text on `bg-accent` is always `text-accent-ink` (near-black on neon green in dark, white on blue in
  light). Never `text-white` on the accent.
- The neon green is for fills, lines and short accent text only — never long body copy.
- No full-section gradient washes. Gradients only as soft radial glows (`var(--glow)`) behind the hero
  keyboard, the timeline line, and inside decorative drawings and illustrations.
- Contrast: body text ≥ 4.5:1 on its background **in both themes**. Check new tokens in each.
- Every UI change must be checked in dark and light mode.

## 2. Typography

Loaded with `next/font/google` in `src/app/layout.tsx`.

| Role | Font | Utility |
|---|---|---|
| Body, UI and headings | Space Grotesk 400–500 | `font-sans` (default) / `font-display` |
| Hero name, labels, meta, code chips | JetBrains Mono 300–500 | `font-mono` |

One grotesk + one mono, nothing else. Headings are **medium (500)**, never bold — weight comes from
size and tight tracking, not boldness.

Scale (desktop → mobile)
- Hero name: **JetBrains Mono Light (300)** in the accent colour, `88px → 72px → 52px`,
  `tracking-[-0.035em]`, followed by a blinking block cursor (`animate-blink bg-accent`) — the
  "terminal prompt" signature. On load the name types in letter by letter (350ms start, 80ms per
  letter, short pause before the surname) using the pure-CSS `.type-char` animation in globals.css:
  no JS, no flash of the full name, shown instantly with reduced motion. A visually hidden copy of
  the full name keeps it readable for screen readers.
- Section heading (h2): `text-6xl → text-5xl`, `leading-[1.05]`, `tracking-[-0.035em]`, medium.
- Contact heading: `80px → text-6xl`.
- Card title (h3): `22–26px`, medium, `tracking-[-0.025em]`.
- Body: `text-lg` (18px) for intros, `15–17px` in cards, `text-sm` for card descriptions.
- Eyebrows / labels: mono `12px` (`text-xs`), UPPERCASE, `tracking-[0.09em]` — e.g. `01 · ABOUT`.
- Hero lead: `22px → 18px`, `leading-[1.5]`, `tracking-[-0.02em]`.

Section eyebrow pattern: `01 — about` in `font-mono text-sm text-accent-soft`, then the h2.
Use `<SectionHeading index eyebrow>`; never hand-roll it.

Headings end with a full stop (`Things I've built.`). The hero name ends with an accent block cursor.

## 3. Layout & spacing

- Page container: `max-w-6xl` (1152px) for sections, `max-w-7xl` for the hero; horizontal
  padding `px-7` mobile, `md:px-10` (hero) or `md:px-0` (sections).
- **No top header.** Navigation is the floating `TabBar` at the bottom centre (a bottom-right menu button on phones); keep ~112px of
  bottom padding at the end of the page (footer `pb-28`) so it never covers content.
- Section rhythm: `py-14 md:py-32` on every `Section` (gap between sections 112px phones, 256px md+). Don't override a section's vertical padding, so the gaps stay equal.
- Grids: bento grid in About (`lg:grid-cols-4`), 2-column split for heading/intro and contact,
  `[0.8fr_1.6fr]` for experience (sticky left column on `lg`).
- Gaps inside cards: `gap-3.5`–`gap-6`; between cards: `gap-4` (grids) / `gap-5` (timeline).
- Mobile first: every layout must work at **390px** wide with no horizontal scroll.

## 4. Shape & surface

- Radius: cards `rounded-3xl` (24px), large feature panels `rounded-[28px]`, insets `rounded-2xl`,
  tags `rounded-[10px]`, buttons/pills `rounded-full`.
- Cards = `border border-line bg-surface`. No drop shadows on regular cards; the only glows are the
  current-job card, the hero keyboard and status dots.
- Glass (`bg-glass` + blur) is only for floating chips over the 3D scene and the tab bar.

## 5. Components (in `src/components/ui`)

| Component | Use |
|---|---|
| `ButtonLink` | Every CTA. Variants: `primary` (accent fill, main action), `light` (inverted heading colour), `ghost` (outline, secondary). Min height 44px. Max **one primary per view**. |
| `Section` | Section shell: centred `max-w-6xl` column with the standard padding. Use it for every section except Hero. |
| `Eyebrow` | Small uppercase mono accent label; used by `SectionHeading` and on its own (Contact, Education). |
| `SectionHeading` | Eyebrow (from the left) + h2 whose lines (`lines={[...]}`) rise one by one from behind a mask. |
| `HeadingLines` | The masked line-by-line h2 used by `SectionHeading` and the Contact heading. |
| `Reveal` | Wraps a block so it animates in once. Props: `variant` (`up`, `down`, `left`, `right`, `scale`, `pop`, `tilt`, `fade`, `line`), `index` (stagger step 0–8), `on` (`scroll` default, `load` for the hero), `as` (`li`, `span`… so lists/grids keep their structure). |
| `RevealObserver` | Mounted once in the root layout; adds `data-rs="in"` the first time a `.reveal` enters the viewport. |
| `TiltCard` | Pointer-following 3D tilt + spotlight for cards. `max` = tilt degrees (8 default, 4 for long cards). |
| `ProjectVisual` | 16:10 top image of a project card (`next/image`, `object-top`). Every project needs one in `public/images/projects/`: a real screenshot of the live site (captured at 1440×900, saved 960×600 JPEG) or photo; confidential company work gets an SVG illustration (dark slate backdrop, white app window, one accent colour per product) and its alt text says “Illustration of…”. |
| `CopyButton` | Copies a value (the email) to the clipboard with a short confirmation. |
| `ThemeToggle` | Sun/moon button (lives in the tab bar) that switches dark/light. |
| `layout/TabBar` | Site navigation with scroll-spy highlight (`text-accent-soft` on `bg-fg/[0.08]`) + theme toggle. **md and up:** floating tab bar centred at the bottom. **Phones:** floating menu button bottom-right (`bg-glass`) that opens a vertical menu card (`bg-surface`) above it, with the theme toggle under a divider; closes on link tap, Escape or outside tap. Labels/ids come from `navLinks`. |
| `Icon` | Inline stroke icons. Add new ones to its `paths` map. **No emoji, no icon fonts.** |

Tags
- Primary skill / daily driver: `border-line-strong bg-fg/[0.06] text-heading`.
- Secondary skill: `border-line bg-fg/[0.02] text-subtle`.
- Job tags: `rounded-full bg-accent/15 font-mono text-accent-pale`.

### Section patterns
- **About:** two columns that must end on the same line — left, the photo card stretches to the
  full height (`h-full`, image `flex-1`); right, a row of 3 stat tiles above the tech stack card.
  Tech stack = one row per category (mono accent label · chips), separated by `border-line`
  dividers; daily drivers are bright chips, the rest are outlined and dim. Stacks on mobile.
- **Experience (desk calendar):** each job is a calendar page (`sections/CalendarStack.tsx`):
  binding rings across the top edge, a header strip (`PAGE 01 / 03`; the newest page's strip is
  `bg-accent`), a date block (mono month + big year, end date, month count) beside the notes.
  On wide **and** tall screens (`min-width: 1280px` and `min-height: 800px`) the WHOLE section is
  pinned (a stage exactly as tall as its content, centred above the tab bar — never a full
  `h-screen` box, which leaves a big gap before the next section): heading, intro, résumé button and Education on the left, the calendar on
  the right. Only page 1 shows at first; scrolling raises the next page out of the calendar's
  bottom edge until it covers the previous page completely (the covered page sinks, dims and its
  rings fade). After the last page the section scrolls away.
  **Phones and tablets** (below that size) use the same flip, but only the calendar pins: the
  heading scrolls in above it, the calendar pins centred above the tab bar, and Education follows
  below. It pins only if the tallest page fits above the tab bar; otherwise (very small phones),
  with reduced motion and before JS, the pages show as a plain list. Nothing is ever hidden.
  Every page gets the height of the tallest one, measured at the calendar's width (invisible copies
  of the pages), so a page always covers the one below completely. Short pages keep their content
  at the top (`content-start` on phones). Pages are tighter on phones (smaller year, text and tags)
  so they fit a 390×844 screen. Tunables at the top of the file: `FLIP_VH`, `HOLD`, `TAB_BAR_ROOM`,
  `WIDE_QUERY`. Keep every scroll range inside [0, 1] (use `span()`), or the browser throws.
- **Section padding:** sections are `max-w-6xl px-7 md:px-10 xl:px-0`. Keep the side padding
  until `xl`; dropping it at `md` makes tablets run content into the screen edges.
- **Education:** a bordered list, one two-line row per qualification — short name (BSc in CSE /
  HSC / SSC) with the mono period on the same line, the school below, and the result as an accent
  pill on the right. When the whole section pins, the calendar is bottom-aligned with the left column, so its
  bottom edge lines up with the end of the Education list.
- **Work:** filter tabs (`All work · Professional · Personal · Hardware`, with counts; active tab =
  accent text + 2px accent underline) above a 3-column grid of equal cards. Card = visual on top,
  then mono uppercase label (`IOT · ARDUINO · 2022`), title, description, mono stack line, and
  small text links (`Live demo ↗`, `Code ↗`). Add projects in `src/content/projects.ts` only.
- **Contact:** no form or message service. Big heading, one line of copy, the email as a large
  underlined link + `CopyButton`, location; on the right a bordered list of link rows
  (icon · mono label · value · ↗). On large screens the list stretches to the left column's
  height (rows share it evenly), so its top and bottom borders line up with the left column.

## 6. 3D & motion

**3D**
- The hero keyboard (`src/components/three/HeroScene.tsx`, React Three Fiber + drei) is the signature:
  8 floating keycaps (`RoundedBox`) labelled with the stack — `⌘ R N TS`, `>_ { } </>` and an
  `npm run dev` space bar. Dark keys with a green `>_` key in dark mode, light-grey keys with a blue one in
  light mode (`PALETTE` in `HeroScene.tsx`). Keys auto-"type" (one presses and lights up every
  650ms), press on hover, bob gently, and the cluster leans toward the pointer. A soft contact shadow
  sits underneath. Labels are drawn at runtime into canvas textures with the page's JetBrains Mono
  (nothing is downloaded). With reduced motion: no typing/bobbing, hover still works.
- Always load WebGL client-only through `HeroSceneLazy` (`next/dynamic`, `ssr: false`) with a CSS
  fallback. Never put a second `<Canvas>` on the page — reuse CSS 3D (`TiltCard`)
  for other depth effects.
- Keep geometry light (no textures, no external HDR/environment downloads).

**Motion**
- Entrances: every block plays **once** (first time it is seen, never undone on scroll up), 1.1s,
  `cubic-bezier(.22,1,.36,1)`, 140ms stagger per `index`. Opacity + transform only. Give neighbouring
  components different variants (e.g. Work cards: left / up / right by column; stats: scale / down / pop).
- Hero uses `on="load"` (pure CSS). Elsewhere the head script `lib/reveal-script.ts` sets
  `html[data-reveal=on]` only when JS works and motion is allowed; only then are blocks hidden until seen,
  with a 4s CSS failsafe that shows everything. Animate the existing element (`as="li"`) instead of adding
  a wrapper, so grids keep equal-height cards.
- Hover: colour/border transitions 200–300ms; tilt springs (stiffness 200, damping 20).
- Ambient: marquee 40s linear, chips float 5s ease-in-out, keys type every 650ms.
- **Respect `prefers-reduced-motion`:** CSS animations are disabled globally; JS motion checks
  `useReducedMotion()` and stops rotation/tilt.

## 7. Content & voice

- All personal content lives in `src/content/*` and must match the latest CV
  (`public/resume/Sreejan_Roy_CV.pdf`). Never invent numbers, clients or links.
- Voice: short, confident, first person ("I build…"). Headlines are 2–4 words.
- Dates: `Mon YYYY — Mon YYYY` with an em dash, in mono.
- Section order: Hero → About (+ stack) → Experience → Work → Contact → Footer.

## 8. Accessibility checklist

- Real `<a href>` / `<button>`; icon-only controls get `aria-label`.
- Decorative visuals (chips, 3D keyboard, glows) are `aria-hidden`. Project images are content: give each a real alt text.
- Visible focus ring (`outline-accent-soft`), skip link to `#main`, touch targets ≥ 44px.
- Images through `next/image` with meaningful `alt`.
