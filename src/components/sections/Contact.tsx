import { CopyButton } from "@/components/ui/CopyButton";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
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
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 md:px-10 xl:px-0 md:py-32">
      {/* Both columns stretch to the same height; on large screens the link rows share it evenly,
          so the list starts level with the eyebrow and ends level with the location line. */}
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-20">
        <Reveal className="flex flex-col gap-6">
          <span className="font-mono text-xs tracking-[0.09em] text-accent-soft uppercase">04 · contact</span>
          <h2 className="font-display text-6xl leading-[1] font-medium tracking-[-0.035em] text-heading md:text-[80px]">
            Let&apos;s build
            <br />
            something <span className="text-accent-soft">good.</span>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Have a role, a project or just a question? Email is the best way to reach me.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="font-display text-2xl break-all text-heading underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent-soft md:text-[28px]"
            >
              {profile.email}
            </a>
            <CopyButton value={profile.email} label="Copy email address" />
          </div>
          <p className="flex items-center gap-2 text-[15px] text-subtle">
            <Icon name="mapPin" size={16} /> {profile.location}
          </p>
        </Reveal>

        <Reveal className="lg:h-full">
          <ul className="flex flex-col border-t border-line lg:h-full">
            {links.map((l) => (
              <li key={l.label} className="flex border-b border-line lg:flex-1">
                <a
                  href={l.href}
                  {...newTabProps(l.href)}
                  className="group flex min-h-16 flex-1 items-center gap-4 py-4 transition-colors"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-soft transition-colors group-hover:border-accent group-hover:text-accent-soft">
                    <Icon name={l.icon} size={18} />
                  </span>
                  <span className="w-20 shrink-0 font-mono text-xs tracking-[0.12em] text-subtle uppercase">{l.label}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px] text-heading">{l.value}</span>
                  <Icon name="arrowUpRight" size={18} className="shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
