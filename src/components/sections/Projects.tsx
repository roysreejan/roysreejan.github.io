import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "./ProjectGrid";

export function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 md:px-10 xl:px-0 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading index="03" eyebrow="selected work">
          Things I&apos;ve built.
        </SectionHeading>
        <a
          href="https://github.com/roysreejan"
          target="_blank"
          rel="noreferrer"
          className="text-[15px] text-soft underline decoration-line-strong underline-offset-4 hover:text-heading hover:decoration-accent"
        >
          More on GitHub ↗
        </a>
      </div>
      <Reveal>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
          Production work from my jobs, personal full-stack builds, and the hardware projects where it all
          started.
        </p>
        <ProjectGrid />
      </Reveal>
    </section>
  );
}
