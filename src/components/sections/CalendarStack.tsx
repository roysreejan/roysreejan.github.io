"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { experience, type Experience } from "@/content/experience";
import { cn } from "@/lib/cn";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Sep 2025 — Aug 2026" → start/end parts + inclusive month count. */
function parsePeriod(period: string) {
  const [start, end] = period.split("—").map((s) => s.trim());
  const [sm, sy] = start.split(" ");
  const [em, ey] = (end ?? "").split(" ");
  const si = MONTHS.indexOf(sm);
  const ei = MONTHS.indexOf(em);
  const months = si >= 0 && ei >= 0 ? (Number(ey) - Number(sy)) * 12 + (ei - si) + 1 : null;
  return { month: sm, year: sy, end: end ?? "", months };
}

/** Fallback page height before the pages have been measured. */
const PAGE_H = 520;
/** Room above the pages for the binding rings (inside the clipping frame). */
const RING_ROOM = 16;
/** Space kept clear at the bottom of the screen for the floating tab bar. */
const TAB_BAR_ROOM = 96;
/** Minimum gap kept above the pinned calendar. */
const TOP_GAP = 16;
/** Scroll distance (vh) that flips one page. */
const FLIP_VH = 70;
/** Share of the pinned scroll spent with the last page resting before the section moves on. */
const HOLD = 0.15;

/** Wide + tall screens pin the whole section (copy on the left, calendar on the right). */
const WIDE_QUERY = "(min-width: 1280px) and (min-height: 800px)";
function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Tallest natural height of the <article> pages inside `list` (kept up to date on resize). */
function useTallestPage(list: RefObject<HTMLOListElement | null>, onChange: (h: number) => void) {
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const heights = [...el.querySelectorAll("article")].map((a) => a.offsetHeight);
      if (heights.length) onChange(Math.ceil(Math.max(...heights)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    el.querySelectorAll("article").forEach((a) => ro.observe(a));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [list, onChange]);
}

/**
 * Experience as a desk calendar: each job is a page. Only page 1 shows at first; scrolling
 * raises the next page out of the calendar's bottom edge until it covers the previous page
 * completely (the covered page sinks back and dims). After the last page the section moves on.
 *
 * - Wide + tall screens: the WHOLE section pins (intro + aside left, calendar right).
 * - Phones and tablets: the heading scrolls in, then only the calendar pins; Education follows.
 *   Pins only if the tallest page fits above the tab bar — otherwise (very small phones),
 *   reduced motion and before JS: the pages as a plain list. Nothing is ever hidden.
 *
 * All pages share the height of the tallest one (measured), so a page always covers the one below.
 */
export function CalendarStack({ intro, aside }: { intro: ReactNode; aside: ReactNode }) {
  const reduce = useReducedMotion();
  const wide = useMedia(WIDE_QUERY);
  const [pageH, setPageH] = useState(0);
  const [vh, setVh] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const n = experience.length;

  useLayoutEffect(() => {
    const read = () => setVh(window.innerHeight);
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);

  const fits = pageH > 0 && vh > 0 && pageH + RING_ROOM + TOP_GAP * 2 <= vh - TAB_BAR_ROOM;
  const mode: "wide" | "compact" | "list" = reduce ? "list" : wide ? "wide" : fits ? "compact" : "list";

  // In list mode the real pages are measured (same width as the compact calendar).
  useTallestPage(listRef, setPageH);

  if (mode !== "list") {
    return <PinnedStage layout={mode} intro={intro} aside={aside} pageH={pageH || PAGE_H} onMeasure={setPageH} />;
  }

  return (
    <>
      {intro}
      <ol ref={listRef} className="mx-auto mt-16 flex max-w-4xl flex-col gap-10">
        {experience.map((job, i) => (
          <li key={job.company}>
            <Page job={job} index={i} total={n} progress={null} />
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-14 max-w-4xl">{aside}</div>
    </>
  );
}

/** The pinned version (its own component so useScroll only runs when mounted). */
function PinnedStage({
  layout,
  intro,
  aside,
  pageH,
  onMeasure,
}: {
  layout: "wide" | "compact";
  intro: ReactNode;
  aside: ReactNode;
  pageH: number;
  onMeasure: (h: number) => void;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLOListElement>(null);
  const n = experience.length;
  const frameH = pageH + RING_ROOM;

  // Invisible copies of the pages at the calendar's width give their natural heights.
  useTallestPage(ghost, onMeasure);

  // The stage is exactly as tall as its content (no empty screen-height box), so when it
  // un-pins the next content follows at the normal spacing. It pins centred in the space
  // above the tab bar; progress is computed from these measurements.
  const [box, setBox] = useState({ stageH: 0, vh: 0 });
  const geo = useRef({ start: 0, distance: 1 });
  const top = Math.max(TOP_GAP, (box.vh - TAB_BAR_ROOM - box.stageH) / 2);
  const distance = (box.vh * FLIP_VH * (n - 1 + 0.4)) / 100;

  useLayoutEffect(() => {
    const measure = () => setBox({ stageH: stage.current?.offsetHeight ?? 0, vh: window.innerHeight });
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useLayoutEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    // Scroll position at which the stage starts sticking, and how far it stays pinned.
    geo.current = { start: el.getBoundingClientRect().top + window.scrollY - top, distance: Math.max(1, distance) };
  });

  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (y) => {
    const { start, distance: d } = geo.current;
    return Math.min(1, Math.max(0, (y - start) / d));
  });

  const calendar = (
    <ol className="relative overflow-hidden" style={{ height: frameH }}>
      {experience.map((job, i) => (
        <li key={job.company} className="absolute inset-x-0" style={{ top: RING_ROOM, zIndex: i }}>
          <Page job={job} index={i} total={n} progress={progress} pageH={pageH} />
        </li>
      ))}
      <li aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0 -z-10">
        <ol ref={ghost}>
          {experience.map((job, i) => (
            <li key={job.company}>
              <Page job={job} index={i} total={n} progress={null} />
            </li>
          ))}
        </ol>
      </li>
    </ol>
  );

  if (layout === "compact") {
    return (
      <>
        {intro}
        {/* Wrapper = stage height + scroll distance; the calendar stays pinned while it passes. */}
        <div ref={wrapper} className="mt-12" style={{ height: box.stageH ? box.stageH + distance : undefined }}>
          <div ref={stage} className="sticky mx-auto max-w-4xl" style={{ top }}>
            {calendar}
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-4xl">{aside}</div>
      </>
    );
  }

  return (
    // Wrapper = stage height + scroll distance; the stage stays pinned while it passes.
    <div ref={wrapper} style={{ height: box.stageH ? box.stageH + distance : undefined }}>
      <div ref={stage} className="sticky" style={{ top }}>
        {/* The calendar sits at the bottom of the row, so its last edge lines up with the end of
            the Education list (the left column is the taller one). */}
        <div className="grid w-full grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] items-end gap-14">
          <div className="flex flex-col gap-8">
            {intro}
            {aside}
          </div>
          {calendar}
        </div>
      </div>
    </div>
  );
}

/**
 * A valid, increasing scroll range inside [0, 1]. Motion may hand these to the browser's
 * Web Animations API, which throws on offsets outside [0, 1].
 */
function span(from: number, to: number): [number, number] {
  const a = Math.min(Math.max(from, 0), 0.998);
  const b = Math.min(Math.max(to, a + 0.001), 1);
  return [a, b];
}

function Page({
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
  const last = index === total - 1;

  // Pinned mode: the flips share the progress (minus a short hold at the end).
  // Page i rises during flip i (from below the frame to its resting spot), then sinks
  // and dims while the pages after it arrive. Page 1 starts in place; the last never sinks.
  const fallback = useMotionValue(0);
  const p = progress ?? fallback;
  const seg = total > 1 ? (1 - HOLD) / (total - 1) : 1;
  const depth = total - 1 - index;
  // Rises during flip `index` (page 1 starts in place).
  const y = useTransform(p, span((index - 1) * seg, index * seg), index === 0 ? ["0%", "0%"] : ["105%", "0%"]);
  // Sinks and dims while later pages arrive (the last page never does).
  const scale = useTransform(p, span(index * seg, 1 - HOLD), [1, last ? 1 : 1 - depth * 0.04]);
  const shade = useTransform(p, span(index * seg, 1 - HOLD), [0, last ? 0 : Math.min(0.6, depth * 0.35)]);
  // Rings of a covered page would peek between the rings of the page on top — fade them out
  // just as the next page lands.
  const covered = (index + 1) * seg;
  const rings = useTransform(p, span(covered - seg * 0.12, covered), [1, last ? 1 : 0]);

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
            <h3 className="font-display text-[22px] leading-tight sm:text-[26px] font-medium tracking-[-0.025em] text-heading">{job.company}</h3>
            <p className="mt-1 text-sm text-muted sm:text-[15px]">
              {job.role}
              {job.note && ` · ${job.note}`}
            </p>
          </div>
          <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
            {job.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span className="mt-[8px] size-1 shrink-0 sm:mt-[9px] rounded-full bg-accent-soft" aria-hidden="true" />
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
