"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { experience } from "@/content/experience";
import { CalendarPage } from "./CalendarPage";
import {
  FLIP_VH,
  MIN_SCALE,
  PAGE_H,
  RING_ROOM,
  TAB_BAR_ROOM,
  TOP_GAP,
  WIDE_QUERY,
  useElementHeight,
  useMedia,
  useStableViewportH,
  useTallestPage,
} from "./calendar";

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
  const vh = useStableViewportH();
  const listRef = useRef<HTMLOListElement>(null);
  const n = experience.length;

  // Shrink the calendar a little when the tallest page doesn't quite fit above the tab bar
  // (e.g. iPhone browsers, whose toolbars leave less height than most Android browsers).
  const fitScale =
    pageH > 0 && vh > 0 ? Math.min(1, (vh - TAB_BAR_ROOM - TOP_GAP * 2) / (pageH + RING_ROOM)) : 0;
  const fits = fitScale >= MIN_SCALE;
  const mode: "wide" | "compact" | "list" = reduce ? "list" : wide ? "wide" : fits ? "compact" : "list";

  // In list mode the real pages are measured (same width as the compact calendar).
  useTallestPage(listRef, setPageH);

  if (mode !== "list") {
    return (
      <PinnedStage
        layout={mode}
        intro={intro}
        aside={aside}
        pageH={pageH || PAGE_H}
        scale={mode === "compact" ? fitScale : 1}
        vh={vh}
        onMeasure={setPageH}
      />
    );
  }

  return (
    <>
      {intro}
      <ol ref={listRef} className="mx-auto mt-16 flex max-w-4xl flex-col gap-10">
        {experience.map((job, i) => (
          <li key={job.company} data-v="up" className="reveal">
            <CalendarPage job={job} index={i} total={n} progress={null} />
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
  scale,
  vh,
  onMeasure,
}: {
  layout: "wide" | "compact";
  intro: ReactNode;
  aside: ReactNode;
  pageH: number;
  /** Visual shrink applied to the calendar so it fits the screen (1 = natural size). */
  scale: number;
  /** Stable viewport height (toolbars shown). */
  vh: number;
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
  const stageH = useElementHeight(stage);
  const geo = useRef({ start: 0, distance: 1 });
  const top = Math.max(TOP_GAP, (vh - TAB_BAR_ROOM - stageH) / 2);
  const distance = (vh * FLIP_VH * (n - 1 + 0.4)) / 100;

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

  const frame = (
    <ol data-v="up" className="reveal relative overflow-hidden" style={{ height: frameH, "--i": 1 } as CSSProperties}>
      {experience.map((job, i) => (
        // The <li> boxes overlap (stacked by z-index), so they must not catch the pointer —
        // otherwise the top one blocks selecting text on the pages beneath. Only the page does.
        <li
          key={job.company}
          className="pointer-events-none absolute inset-x-0 *:pointer-events-auto"
          style={{ top: RING_ROOM, zIndex: i }}
        >
          <CalendarPage job={job} index={i} total={n} progress={progress} pageH={pageH} />
        </li>
      ))}
      <li aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0 -z-10">
        <ol ref={ghost}>
          {experience.map((job, i) => (
            <li key={job.company}>
              <CalendarPage job={job} index={i} total={n} progress={null} />
            </li>
          ))}
        </ol>
      </li>
    </ol>
  );

  // Scaled with a transform (layout width unchanged, so the measured page height stays valid);
  // the outer box takes the scaled height so the stage is exactly as tall as what you see.
  const calendar =
    scale < 1 ? (
      <div style={{ height: frameH * scale }}>
        <div className="origin-top" style={{ transform: `scale(${scale})` }}>
          {frame}
        </div>
      </div>
    ) : (
      frame
    );

  if (layout === "compact") {
    return (
      <>
        {intro}
        {/* Wrapper = stage height + scroll distance; the calendar stays pinned while it passes. */}
        <div ref={wrapper} className="mt-12" style={{ height: stageH ? stageH + distance : undefined }}>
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
    <div ref={wrapper} style={{ height: stageH ? stageH + distance : undefined }}>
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
