import { HeroSceneLazy } from "@/components/three/HeroSceneLazy";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { marquee } from "@/content/skills";

/** Typewriter timing for the hero name (same feel as a terminal prompt). */
const TYPE_START_MS = 350;
const TYPE_STEP_MS = 80;
const LINE_PAUSE_MS = 240;
/** When the first letter of the last name appears: the cursor jumps from line 1 to line 2 then. */
const HANDOFF_MS = TYPE_START_MS + LINE_PAUSE_MS + profile.firstName.length * TYPE_STEP_MS;

/**
 * Splits a line into letters that appear one by one (pure CSS, see `.type-char` in globals.css),
 * so it starts on first paint without hydration and shows instantly with reduced motion.
 */
function TypedLine({ text, startIndex, extraDelay = 0 }: { text: string; startIndex: number; extraDelay?: number }) {
  return [...text].map((ch, i) => (
    <span
      key={i}
      className="type-char"
      style={{ animationDuration: `${TYPE_START_MS + extraDelay + (startIndex + i) * TYPE_STEP_MS}ms` }}
    >
      {ch === " " ? "\u00a0" : ch}
    </span>
  ));
}

const chips = [
  { text: "⟨React /⟩", className: "left-0 top-[16%] text-cyan-text", delay: "0s" },
  { text: "next.js", className: "right-0 top-[30%] text-next-text", delay: "1.2s" },
  { text: "type Engineer = TS", className: "left-[6%] bottom-[16%] text-ts-text", delay: "2.4s" },
  { text: "tailwind ✦", className: "right-[4%] bottom-[6%] text-sky-text", delay: "3.4s" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-10%] size-190 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-7 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        {/* 3D scene first on mobile, right column on desktop */}
        <Reveal on="load" variant="scale" className="relative order-first h-75 sm:h-105 lg:order-last lg:h-140">
          <HeroSceneLazy />
          {chips.map((c) => (
            <span
              key={c.text}
              aria-hidden="true"
              style={{ animationDelay: c.delay }}
              className={`absolute hidden animate-float rounded-2xl border border-line-strong bg-glass px-4 py-2.5 font-mono text-sm backdrop-blur-md sm:block ${c.className}`}
            >
              {c.text}
            </span>
          ))}
        </Reveal>

        <div className="flex flex-col gap-7">
          <Reveal on="load" variant="left" index={0} className="self-start">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2 font-mono text-xs tracking-[0.09em] text-soft uppercase">
              <span className="size-2 rounded-full bg-online shadow-[0_0_12px_var(--online)]" />
              {profile.role}
              <span className="hidden sm:inline">· {profile.location}</span>
            </div>
          </Reveal>
          <h1 className="font-mono text-[52px] leading-[1.05] font-light tracking-[-0.035em] text-accent-soft sm:text-[72px] xl:text-[88px]">
            <span className="sr-only">{`${profile.firstName} ${profile.lastName}`}</span>
            <span aria-hidden="true">
              <TypedLine text={profile.firstName} startIndex={0} />
              <span className="type-cursor-first" style={{ animationDuration: `${HANDOFF_MS}ms` }} />
              <br />
              <TypedLine text={profile.lastName} startIndex={profile.firstName.length} extraDelay={LINE_PAUSE_MS} />
            </span>
            <span aria-hidden="true" className="type-cursor-last" style={{ animationDuration: `${HANDOFF_MS}ms` }}>
              <span className="block h-[0.9em] w-[0.5em] animate-blink bg-accent shadow-[0_0_12px_var(--glow)]" />
            </span>
          </h1>
          <Reveal on="load" variant="right" index={4}>
            <p className="max-w-140 text-lg leading-normal tracking-[-0.02em] text-muted md:text-[22px]">
              I build fast, accessible and good-looking web apps with <span className="text-heading">React</span>,{" "}
              <span className="text-heading">Next.js</span> and <span className="text-heading">TypeScript</span> — from Figma
              file to production.
            </p>
          </Reveal>
          {/* Two equal buttons side by side on phones; stacked only on very narrow screens (< 360px). */}
          <Reveal
            on="load"
            variant="up"
            index={5}
            className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3.5"
          >
            <ButtonLink href="#work" icon="arrowUpRight">
              View my work
            </ButtonLink>
            <ButtonLink href={profile.resume} variant="ghost" icon="download" download>
              Download CV
            </ButtonLink>
          </Reveal>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[15px]">
            {profile.socials.map((s, i) => (
              <Reveal as="li" on="load" variant="down" index={6 + i} key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center gap-2 text-soft transition-colors hover:text-accent-soft"
                >
                  <Icon name={s.icon} size={18} />
                  {s.label}
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {/* Infinite tech marquee */}
      <Reveal variant="fade" className="relative mt-16 overflow-hidden border-y border-line py-5 mask-[linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 font-display text-xl text-faint">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-12" aria-hidden={i >= marquee.length}>
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
