"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal, type RevealVariant } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { projectFilters, projects, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";

/** Cards come in from a different side per column: left, below, right. */
const CARD_VARIANTS: RevealVariant[] = ["left", "up", "right"];

/** Filter tabs + card grid for the Work section. */
export function ProjectGrid() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <Reveal variant="down" className="mt-8">
      <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-x-7 gap-y-2 border-b border-line">
        {projectFilters.map((f) => {
          const active = f.id === filter;
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.category === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "-mb-px flex min-h-11 cursor-pointer items-center gap-2 border-b-2 text-[15px] transition-colors",
                active ? "border-accent text-accent-soft" : "border-transparent text-muted hover:text-heading",
              )}
            >
              {f.label}
              <span className="font-mono text-xs text-subtle">{count}</span>
            </button>
          );
        })}
      </div>
      </Reveal>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          // The li itself animates (no extra wrapper), so the grid keeps stretching cards to equal height.
          <Reveal as="li" key={p.title} variant={CARD_VARIANTS[i % 3]} index={Math.floor(i / 3)}>
            <TiltCard max={4} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong">
              <div className="relative border-b border-line">
                <ProjectVisual visual={p.visual} />
                {/* Category label as a glass chip over the screenshot. */}
                <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-heading uppercase bg-ink/65! shadow-none!">
                  {p.label}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="font-display text-[22px] font-medium tracking-tight text-heading">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{p.description}</p>
                <p className="font-mono text-xs text-subtle">{p.stack.join(" · ")}</p>
                {p.links && (
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm font-medium">
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-heading hover:text-accent-soft">
                        Live demo <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                    {p.links.source && (
                      <a href={p.links.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-heading hover:text-accent-soft">
                        Code <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                    {p.links.api && (
                      <a href={p.links.api} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-heading hover:text-accent-soft">
                        API code <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
