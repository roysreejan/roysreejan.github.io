import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { newTabProps } from "@/lib/link";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-6xl border-t border-line px-7 pt-8 pb-28 md:px-10 xl:px-0">
      <Reveal variant="up" className="flex flex-wrap items-center justify-between gap-6">
      <a href="#top" className="font-mono text-lg font-light text-accent-soft">
        sreejan<span className="text-accent">.</span>dev
      </a>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm whitespace-nowrap">
        {profile.socials
          .filter((s) => s.icon !== "mail")
          .map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-muted hover:text-heading">
              {s.label}
            </a>
          ))}
        <a href={profile.resume} {...newTabProps(profile.resume)} className="text-muted hover:text-heading">
          Résumé
        </a>
        <a href="#top" className="text-muted hover:text-heading">
          Back to top ↑
        </a>
      </div>
      <span className="font-mono text-[13px] text-subtle">
        © {year} {profile.name}
      </span>
      </Reveal>
    </footer>
  );
}
