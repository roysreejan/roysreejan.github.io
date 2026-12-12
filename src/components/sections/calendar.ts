"use client";

// Logic for the Experience calendar (CalendarStack + CalendarPage): layout constants,
// date parsing and the measuring hooks. No markup here.

import { useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** Fallback page height before the pages have been measured. */
export const PAGE_H = 520;
/** Room above the pages for the binding rings (inside the clipping frame). */
export const RING_ROOM = 16;
/** Space kept clear at the bottom of the screen for the floating tab bar. */
export const TAB_BAR_ROOM = 96;
/** Minimum gap kept above the pinned calendar. */
export const TOP_GAP = 16;
/** Scroll distance (vh) that flips one page. */
export const FLIP_VH = 70;
/** Share of the pinned scroll spent with the last page resting before the section moves on. */
export const HOLD = 0.15;
/** Share of each flip spent resting (nothing moving) right after the previous page lands. */
export const FLIP_REST = 0.2;
/** Below this, shrinking the calendar to fit would make the text too small: show the list. */
export const MIN_SCALE = 0.8;
/** Wide + tall screens pin the whole section (copy on the left, calendar on the right). */
export const WIDE_QUERY = "(min-width: 1280px) and (min-height: 800px)";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Sep 2025 — Aug 2026" → start/end parts + inclusive month count. */
export function parsePeriod(period: string) {
  const [start, end] = period.split("—").map((s) => s.trim());
  const [sm, sy] = start.split(" ");
  const [em, ey] = (end ?? "").split(" ");
  const si = MONTHS.indexOf(sm);
  const ei = MONTHS.indexOf(em);
  const months = si >= 0 && ei >= 0 ? (Number(ey) - Number(sy)) * 12 + (ei - si) + 1 : null;
  return { month: sm, year: sy, end: end ?? "", months };
}

/**
 * A valid, increasing scroll range inside [0, 1]. Motion may hand these to the browser's
 * Web Animations API, which throws on offsets outside [0, 1].
 */
export function span(from: number, to: number): [number, number] {
  const a = Math.min(Math.max(from, 0), 0.998);
  const b = Math.min(Math.max(to, a + 0.001), 1);
  return [a, b];
}

/**
 * Motion values for page `index` of `total`, driven by the pinned scroll `progress` (null in
 * list mode: the values then stay at rest). The flips share the progress (minus a short hold at
 * the end): page i rises during flip i (from below the frame to its resting spot), then sinks
 * and dims while the pages after it arrive. Page 1 starts in place; the last never sinks.
 */
export function usePageMotion(progress: MotionValue<number> | null, index: number, total: number) {
  const fallback = useMotionValue(0);
  const p = progress ?? fallback;
  const last = index === total - 1;
  const seg = total > 1 ? (1 - HOLD) / (total - 1) : 1;
  const depth = total - 1 - index;
  // Rises during flip `index` (page 1 starts in place). Each flip opens with a short rest, so a
  // page that has just landed sits alone for a moment; the next one waits far enough below the
  // frame that its binding rings (which stick up above the page) stay hidden until it rises.
  const y = useTransform(
    p,
    span((index - 1 + FLIP_REST) * seg, index * seg),
    index === 0 ? ["0%", "0%"] : ["112%", "0%"],
  );
  // Sinks and dims while later pages arrive (the last page never does).
  const scale = useTransform(p, span(index * seg, 1 - HOLD), [1, last ? 1 : 1 - depth * 0.04]);
  const shade = useTransform(p, span(index * seg, 1 - HOLD), [0, last ? 0 : Math.min(0.6, depth * 0.35)]);
  // Rings of a covered page would peek between the rings of the page on top — fade them out
  // just as the next page lands.
  const covered = (index + 1) * seg;
  const rings = useTransform(p, span(covered - seg * 0.12, covered), [1, last ? 1 : 0]);
  return { y, scale, shade, rings };
}

/**
 * Viewport height with the browser toolbars shown (CSS `100svh`). Unlike `innerHeight` it does
 * not change while mobile Safari / Chrome collapse their toolbars on scroll, so the pinned
 * layout stays put — and it is the height actually available while the toolbars are visible.
 */
export function useStableViewportH() {
  const [h, setH] = useState(0);
  useLayoutEffect(() => {
    const read = () => {
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;top:0;height:100svh;width:0;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const svh = probe.offsetHeight;
      probe.remove();
      setH(svh || window.innerHeight);
    };
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return h;
}

/** Whether a CSS media query matches (false during SSR). */
export function useMedia(query: string) {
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
export function useTallestPage(list: RefObject<HTMLOListElement | null>, onChange: (h: number) => void) {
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

/** Height of `ref`'s element, kept up to date with a ResizeObserver. */
export function useElementHeight(ref: RefObject<HTMLElement | null>) {
  const [h, setH] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return h;
}
