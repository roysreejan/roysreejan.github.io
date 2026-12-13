import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "./ProjectGrid";

export function Projects() {
  return (
    <Section id="work">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading index="03" eyebrow="selected work" lines={["Things I’ve built."]} />
        <Reveal variant="right" index={2}>
          <a
            href="https://github.com/roysreejan"
            target="_blank"
            rel="noreferrer"
            className="text-[15px] text-soft underline decoration-line-strong underline-offset-4 hover:text-heading hover:decoration-accent"
          >
            More on GitHub ↗
          </a>
        </Reveal>
      </div>
      <Reveal variant="left" index={2}>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
          Production work from my jobs, personal full-stack builds, and the hardware projects where it all
          started.
        </p>
      </Reveal>
      <ProjectGrid />
    </Section>
  );
}
