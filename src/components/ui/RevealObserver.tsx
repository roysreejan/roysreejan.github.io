"use client";

import { useEffect } from "react";

/**
 * Marks each `.reveal` block `data-rs="in"` the first time it scrolls into view (once, never undone),
 * which plays its entrance. Also picks up blocks added later (e.g. after a project filter change).
 * Does nothing unless the head script turned reveal on (JS available, no reduced motion).
 */
export function RevealObserver() {
  useEffect(() => {
    if (document.documentElement.dataset.reveal !== "on") return;

    // Heading lines sit inside an overflow-hidden mask, which makes them count as invisible to the
    // observer while translated away, so we watch the mask (parent) and animate the line.
    const targets = new Map<Element, HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = targets.get(e.target);
          if (el) el.dataset.rs = "in";
          targets.delete(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    const observe = (el: HTMLElement) => {
      if (el.dataset.rs) return;
      const target = el.dataset.v === "line" && el.parentElement ? el.parentElement : el;
      if (targets.has(target)) return;
      targets.set(target, el);
      io.observe(target);
    };
    const watch = (root: ParentNode) => root.querySelectorAll<HTMLElement>(".reveal").forEach(observe);
    watch(document);
    document.documentElement.dataset.revealReady = "1";

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches(".reveal")) observe(n);
          watch(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
