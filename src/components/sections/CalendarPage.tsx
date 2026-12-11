"use client";

import { motion, type MotionValue } from "motion/react";
import type { Experience } from "@/content/experience";
import { cn } from "@/lib/cn";
import { PAGE_H, parsePeriod, usePageMotion } from "./calendar";

/** One job as a desk-calendar page. `progress` drives the flip when pinned; null = static (list). */
export function CalendarPage({
  job,
  index,
  total,
  progress,
  pageH = PAGE_H,
}: {
  job: Experience;
  index: number;
  total: number;
  progress: MotionValue<number> | null;
  pageH?: number;
}) {
  const { month, year, end, months } = parsePeriod(job.period);
  const latest = index === 0;
  const { y, scale, shade, rings } = usePageMotion(progress, index, total);

  return (
    <motion.article
      style={progress ? { y, scale, height: pageH } : undefined}
      className={cn(
        "relative flex flex-col rounded-[28px] border border-line-strong bg-surface",
        // No drop shadow when pinned: the clipping frame would cut it into a hard rectangle.
        !progress && "shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]",
      )}
    >
      {/* Binding rings across the top edge */}
      <motion.div
        aria-hidden="true"
        style={progress ? { opacity: rings } : undefined}
        className="pointer-events-none absolute inset-x-8 -top-3 z-10 flex justify-between sm:inset-x-12"
      >
        {Array.from({ length: 9 }, (_, k) => (
          <span
            key={k}
            className={cn(
              "h-6 w-3 rounded-full border-[3px] border-soft/70 bg-ink shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)]",
              k > 5 && "hidden sm:block",
            )}
          />
        ))}
      </motion.div>

      {/* Header strip */}
      <div
        className={cn(
          "flex items-center justify-between gap-4 rounded-t-[27px] px-5 pt-5 pb-3 font-mono text-xs tracking-[0.09em] uppercase sm:px-8",
          latest ? "bg-accent text-accent-ink" : "bg-surface-2 text-soft",
        )}
      >
        <span>
          Page {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className={cn(!latest && "hidden sm:inline")}>{latest ? "Latest" : job.role}</span>
      </div>

      <div className="grid flex-1 content-start gap-4 p-5 sm:grid-cols-[168px_1fr] sm:content-stretch sm:gap-7 sm:p-7">
        {/* Date block — the "calendar" side of the page */}
        <div className="flex flex-row items-end justify-between gap-4 border-b border-dashed border-line-strong pb-4 sm:flex-col sm:items-start sm:justify-start sm:border-r sm:border-b-0 sm:pr-7 sm:pb-0">
          <div>
            <span className="block font-mono text-sm tracking-[0.12em] text-accent-soft uppercase">{month}</span>
            <span className="block font-display text-5xl leading-none font-medium sm:text-6xl tracking-[-0.04em] text-heading">
              {year}
            </span>
          </div>
          <div className="flex flex-col items-end gap-2 sm:mt-3 sm:items-start">
            <span className="font-mono text-xs tracking-[0.06em] text-subtle uppercase">→ {end}</span>
            {months && (
              <span className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-soft">
                {months} {months === 1 ? "month" : "months"}
              </span>
            )}
          </div>
        </div>

        {/* Notes */}
        <div className="flex min-w-0 flex-col gap-3 sm:gap-3.5">
          <div>
            <h3 className="font-display text-[22px] leading-tight sm:text-[26px] font-medium tracking-tight text-heading">{job.company}</h3>
            <p className="mt-1 text-sm text-muted sm:text-[15px]">
              {job.role}
              {job.note && ` · ${job.note}`}
            </p>
          </div>
          <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
            {job.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span className="mt-2 size-1 shrink-0 sm:mt-2.25 rounded-full bg-accent-soft" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2 pt-1">
            {job.tags.map((t) => (
              <li key={t} className="rounded-full bg-accent/15 px-2.5 py-1 font-mono text-xs text-accent-pale sm:px-3 sm:py-1.5 sm:text-[13px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dims the page as newer pages cover it */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: shade }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-ink"
      />
    </motion.article>
  );
}
