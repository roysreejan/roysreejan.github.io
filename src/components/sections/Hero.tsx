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
  { text: "next.js", className: "right-0 top-[30%] text-accent-soft", delay: "1.2s" },
  { text: "type Engineer = TS", className: "left-[6%] bottom-[16%] text-accent-pale", delay: "2.4s" },
  { text: "tailwind ✦", className: "right-[4%] bottom-[6%] text-sky-text", delay: "3.4s" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-10%] size-[760px] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        {/* 3D scene first on mobile, right column on desktop */}
        <div className="relative order-first h-[300px] sm:h-[420px] lg:order-last lg:h-[560px]">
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
        </div>

        <Reveal className="flex flex-col gap-7">
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-line px-3.5 py-2 font-mono text-xs tracking-[0.09em] text-soft uppercase">
            <span className="size-2 rounded-full bg-online shadow-[0_0_12px_var(--online)]" />
            {profile.role}
            <span className="hidden sm:inline">· {profile.location}</span>
          </div>
          <h1 className="font-mono text-[52px] leading-[1.05] font-light tracking-[-0.035em] text-accent-soft sm:text-[72px] xl:text-[88px]">
            <span className="sr-only">{`${profile.firstName} ${profile.lastName}`}</span>
            <span aria-hidden="true">
              <TypedLine text={profile.firstName} startIndex={0} />
              <br />
              <TypedLine text={profile.lastName} startIndex={profile.firstName.length} extraDelay={LINE_PAUSE_MS} />
            </span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block h-[0.9em] w-[0.5em] animate-blink bg-accent align-[-0.08em] shadow-[0_0_12px_var(--glow)]"
            />
          </h1>
          <p className="max-w-[560px] text-lg leading-[1.5] tracking-[-0.02em] text-muted md:text-[22px]">
            I build fast, accessible and good-looking web apps with <span className="text-heading">React</span>,{" "}
            <span className="text-heading">Next.js</span> and <span className="text-heading">TypeScript</span> — from Figma
            file to production.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href="#work" icon="arrowUpRight">
              View my work
            </ButtonLink>
            <ButtonLink href={profile.resume} variant="ghost" icon="download" download>
              Download CV
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[15px]">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center gap-2 text-soft transition-colors hover:text-accent-soft"
                >
                  <Icon name={s.icon} size={18} />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Infinite tech marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 font-display text-xl text-faint">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-12" aria-hidden={i >= marquee.length}>
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
