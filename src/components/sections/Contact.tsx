import { CopyButton } from "@/components/ui/CopyButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeadingLines } from "@/components/ui/HeadingLines";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import { newTabProps } from "@/lib/link";

const links: { label: string; value: string; href: string; icon: IconName }[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: "phone" },
  { label: "GitHub", value: "roysreejan", href: "https://github.com/roysreejan", icon: "github" },
  { label: "LinkedIn", value: "in/roysreejan", href: "https://linkedin.com/in/roysreejan", icon: "linkedin" },
  { label: "Résumé", value: "PDF · latest", href: profile.resume, icon: "file" },
];

export function Contact() {
  return (
    <Section id="contact">
      {/* Both columns stretch to the same height; on large screens the link rows share it evenly,
          so the list starts level with the eyebrow and ends level with the location line. */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-20">
        <div className="flex flex-col gap-6">
          <Reveal variant="left" className="self-start">
            <Eyebrow>04 · contact</Eyebrow>
          </Reveal>
          <HeadingLines
            lines={[
              "Let\u2019s build",
              <>
                something <span className="text-accent-soft">good.</span>
              </>,
            ]}
            className="text-5xl leading-none min-[380px]:text-6xl md:text-[80px]"
          />
          <Reveal variant="up" index={3}>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Have a role, a project or just a question? Email is the best way to reach me.
            </p>
          </Reveal>
          <Reveal variant="scale" index={4} className="mt-2 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="font-display text-xl wrap-anywhere text-heading underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent-soft min-[380px]:text-2xl md:text-[28px]"
            >
              {profile.email}
            </a>
            <CopyButton value={profile.email} label="Copy email address" />
          </Reveal>
          <Reveal variant="down" index={5}>
            <p className="flex items-center gap-2 text-[15px] text-subtle">
              <Icon name="mapPin" size={16} /> {profile.location}
            </p>
          </Reveal>
        </div>

        <div className="lg:h-full">
          <ul className="flex flex-col border-t border-line lg:h-full">
            {links.map((l, i) => (
              <Reveal as="li" key={l.label} variant={i % 2 ? "up" : "right"} index={i} className="flex border-b border-line lg:flex-1">
                <a
                  href={l.href}
                  {...newTabProps(l.href)}
                  className="group flex min-h-16 min-w-0 flex-1 items-center gap-4 py-4 pr-2 transition-colors"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-soft transition-colors group-hover:border-accent group-hover:text-accent-soft">
                    <Icon name={l.icon} size={18} />
                  </span>
                  {/* Label sits above the value on phones so the value gets the full row width. */}
                  <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-subtle uppercase sm:w-20 sm:text-xs">{l.label}</span>
                    <span className="min-w-0 flex-1 truncate text-[15px] text-heading">{l.value}</span>
                  </span>
                  <Icon name="arrowUpRight" size={18} className="shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
