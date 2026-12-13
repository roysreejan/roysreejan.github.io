import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, profile } from "@/content/profile";
import { CalendarStack } from "./CalendarStack";

/** Short labels for the education list (the full names live in content/profile.ts). */
const SHORT: Record<string, string> = {
  "Higher Secondary Certificate": "HSC",
  "Secondary School Certificate": "SSC",
};

export function Experience() {
  return (
    <Section id="experience">
      <CalendarStack
        intro={
          <div className="flex flex-col gap-6">
            <SectionHeading index="02" eyebrow="experience" lines={["Where I’ve", "shipped."]} />
            <Reveal variant="up" index={2}>
              <p className="max-w-md text-lg leading-relaxed text-muted">
                Three teams, one habit: take a design, make it real, make it fast.
              </p>
            </Reveal>
            <Reveal variant="left" index={3} className="self-start">
              <ButtonLink href={profile.resume} variant="ghost" icon="arrowUpRight">
                Full résumé (PDF)
              </ButtonLink>
            </Reveal>
          </div>
        }
        aside={<Education />}
      />
    </Section>
  );
}

function Education() {
  return (
    <div>
      <Reveal variant="down">
        <Eyebrow as="h3" className="flex items-center gap-2.5">
          <Icon name="graduation" size={16} /> Education
        </Eyebrow>
      </Reveal>
      <ol className="mt-3 border-t border-line">
        {education.map((e, i) => (
          <Reveal
            as="li"
            key={e.degree}
            variant="right"
            index={i + 1}
            className="flex items-center justify-between gap-4 border-b border-line py-3"
          >
            {/* Degree + period share a line so each row stays two lines tall (the column must end level with the calendar). */}
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline justify-between gap-3">
                <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-heading">
                  {SHORT[e.degree] ?? e.degree.replace("Computer Science and Engineering", "CSE")}
                </span>
                <span className="font-mono text-xs whitespace-nowrap text-subtle">{e.period}</span>
              </p>
              <p className="truncate text-sm text-muted">{e.school}</p>
            </div>
            <span className="shrink-0 rounded-full bg-accent/15 px-3 py-1.5 font-mono text-xs text-accent-pale">
              {e.result}
            </span>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
