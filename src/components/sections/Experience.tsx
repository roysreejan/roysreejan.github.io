import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, profile } from "@/content/profile";
import { CalendarStack } from "./CalendarStack";

/** Short labels for the education list (the full names live in content/profile.ts). */
const SHORT: Record<string, string> = {
  "Higher Secondary Certificate": "HSC",
  "Secondary School Certificate": "SSC",
};

export function Experience() {
  // When the calendar pins (wide + tall screens) its stage already adds room below, so no bottom padding.
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-24 md:px-10 xl:px-0 md:py-32 [@media(min-width:1280px)_and_(min-height:800px)]:pb-0"
    >
      <CalendarStack
        intro={
          <div className="flex flex-col gap-6">
            <SectionHeading index="02" eyebrow="experience">
              Where I&apos;ve
              <br />
              shipped.
            </SectionHeading>
            <Reveal className="flex flex-col items-start gap-6">
              <p className="max-w-md text-lg leading-relaxed text-muted">
                Three teams, one habit: take a design, make it real, make it fast.
              </p>
              <ButtonLink href={profile.resume} variant="ghost" icon="arrowUpRight">
                Full résumé (PDF)
              </ButtonLink>
            </Reveal>
          </div>
        }
        aside={<Education />}
      />
    </section>
  );
}

function Education() {
  return (
    <Reveal>
      <h3 className="flex items-center gap-2.5 font-mono text-xs tracking-[0.09em] text-accent-soft uppercase">
        <Icon name="graduation" size={16} /> Education
      </h3>
      <ol className="mt-3 border-t border-line">
        {education.map((e) => (
          <li key={e.degree} className="flex items-center justify-between gap-4 border-b border-line py-3">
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
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
