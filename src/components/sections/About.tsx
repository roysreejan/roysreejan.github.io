import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { profile, stats } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { cn } from "@/lib/cn";

const card = "rounded-3xl border border-line bg-surface";

export function About() {
  return (
    <Section id="about">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <SectionHeading index="01" eyebrow="about" lines={["Front-end heart,", "full-stack head."]} />
        <Reveal variant="right" index={2}>
          <p className="text-lg leading-relaxed text-muted">
            {profile.summary} CSE graduate from <span className="text-heading">AIUB</span>.
          </p>
        </Reveal>
      </div>

      {/* Two columns that always end on the same line: the photo stretches to match the right side. */}
      <div className="mt-14 grid gap-4 md:grid-cols-[minmax(0,260px)_1fr] lg:grid-cols-[minmax(0,340px)_1fr]">
        <Reveal variant="tilt" className="h-full">
          <TiltCard max={4} className={cn(card, "flex h-full flex-col gap-4 p-4")}>
            <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-surface-2 md:aspect-auto md:min-h-75 md:flex-1 lg:min-h-90">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                loading="eager"
                placeholder="blur"
                blurDataURL={profile.photoBlur}
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 260px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex items-center justify-between px-1 pb-1">
              <div>
                <div className="font-display text-lg font-medium text-heading">{profile.name}</div>
                <div className="text-[13px] text-subtle">{profile.location}</div>
              </div>
              <span className="size-2.5 rounded-full bg-online shadow-[0_0_12px_var(--online)]" aria-hidden="true" />
            </div>
          </TiltCard>
        </Reveal>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3 min-[380px]:grid-cols-3 sm:gap-4">
            {stats.map((s, i) => {
              const hi = "highlight" in s && s.highlight;
              return (
                <Reveal key={s.label} variant={hi ? "pop" : i % 2 ? "down" : "scale"} index={i + 1} className={cn(hi && "col-span-2 min-[380px]:col-span-1")}>
                  <TiltCard
                    max={6}
                    className={cn(
                      "flex h-full min-h-33 flex-col justify-between gap-4 rounded-3xl p-3 sm:min-h-39 sm:p-6 md:p-4 lg:p-6",
                      hi ? "bg-accent" : "border border-line bg-surface",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[10px] leading-snug tracking-normal uppercase sm:text-xs sm:tracking-[0.08em] md:text-[10px] md:tracking-normal lg:text-xs lg:tracking-[0.08em]",
                        hi ? "text-accent-ink/75" : "text-subtle",
                      )}
                    >
                      {s.label}
                    </span>
                    <span
                      className={cn(
                        "font-display text-4xl font-medium tracking-[-0.04em] sm:text-6xl md:text-4xl lg:text-6xl",
                        hi ? "text-accent-ink" : "text-heading",
                      )}
                    >
                      {s.value}
                    </span>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="up" index={2} className="flex-1">
            <div className={cn(card, "flex h-full flex-col px-6 py-5 sm:px-7")}>
              <div className="flex items-baseline justify-between gap-4 pb-3">
                <h3 className="font-display text-2xl font-medium tracking-tight text-heading">Tech stack</h3>
                <span className="hidden font-mono text-xs tracking-[0.06em] text-subtle uppercase sm:inline">
                  bright = daily drivers
                </span>
              </div>
              <dl className="flex flex-1 flex-col justify-between">
                {skillGroups.map((g, i) => (
                  <Reveal
                    key={g.label}
                    variant={i % 2 ? "right" : "left"}
                    index={i + 2}
                    className="grid gap-2 border-t border-line py-3 sm:grid-cols-[132px_1fr] sm:items-center sm:gap-4"
                  >
                    <dt className="font-mono text-xs tracking-[0.08em] text-accent-soft uppercase">{g.label}</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {g.primary.map((t) => (
                        <span key={t} className="rounded-lg border border-line-strong bg-fg/[0.07] px-2.5 py-1 text-[13px] text-heading">
                          {t}
                        </span>
                      ))}
                      {g.secondary.map((t) => (
                        <span key={t} className="rounded-lg border border-line px-2.5 py-1 text-[13px] text-subtle">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
