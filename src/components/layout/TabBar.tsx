"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks } from "@/content/profile";
import { cn } from "@/lib/cn";

/**
 * Site navigation (replaces a traditional header): a floating glass tab bar at the bottom of the
 * screen on every breakpoint, with a scroll-spy highlight, a sliding glass pill and the theme toggle.
 * - Mouse: the pill previews (clear glass) the hovered tab and rests on the active section.
 * - Touch: the pill previews the tab while it is pressed, then settles on it after the tap.
 */
export function TabBar() {
  const [active, setActive] = useState<string>(navLinks[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const placed = useRef(false);
  const lockRef = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);
  // The sliding highlight follows the hovered/pressed tab and rests on the active section otherwise.
  const target = hovered ?? active;

  useLayoutEffect(() => {
    const place = () => {
      const el = linkRefs.current[target];
      const pill = pillRef.current;
      if (!el || !pill) return;
      if (!placed.current) {
        pill.style.transition = "none"; // first placement: jump, don't slide in from 0
        placed.current = true;
        requestAnimationFrame(() => (pill.style.transition = ""));
      }
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.height = `${el.offsetHeight}px`;
      pill.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
      pill.style.opacity = "1";
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [target]);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    // A section is "active" when it crosses the middle band of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return; // a tab was clicked: ignore sections passed on the way
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    // Release the click lock once the smooth scroll has settled (no scroll event for 150ms).
    const onScroll = () => {
      if (!lockRef.current) return;
      window.clearTimeout(unlockTimer.current);
      unlockTimer.current = window.setTimeout(() => (lockRef.current = false), 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(unlockTimer.current);
    };
  }, []);

  // Clicking a tab jumps the highlight straight to it instead of following the scroll-spy.
  const select = (id: string) => {
    setActive(id);
    setHovered(null);
    lockRef.current = true;
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => (lockRef.current = false), 300);
  };

  // Touch / pen: press the bar and slide a finger across the tabs (like the iOS tab bar); the pill
  // follows the finger and the tab under it is selected on release.
  const barRef = useRef<HTMLDivElement>(null);
  const [pressed, setPressed] = useState(false);

  const tabAt = (x: number) => {
    let best: string | null = null;
    let bestDist = Infinity;
    for (const l of navLinks) {
      const r = linkRefs.current[l.id]?.getBoundingClientRect();
      if (!r) continue;
      const dist = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
      if (dist < bestDist) {
        bestDist = dist;
        best = l.id;
      }
    }
    return best;
  };

  const onBarDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    barRef.current?.setPointerCapture(e.pointerId);
    setPressed(true);
    setHovered(tabAt(e.clientX));
  };
  const onBarMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pressed) setHovered(tabAt(e.clientX));
  };
  const onBarUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pressed) return;
    setPressed(false);
    const id = tabAt(e.clientX);
    if (!id) return setHovered(null);
    select(id);
    document.getElementById(id)?.scrollIntoView();
    history.replaceState(null, "", `#${id}`);
  };
  const onBarCancel = () => {
    setPressed(false);
    setHovered(null);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-heading focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <nav aria-label="Sections" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-6">
        <div
          ref={barRef}
          data-pressed={pressed}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(null)}
          onPointerDown={onBarDown}
          onPointerMove={onBarMove}
          onPointerUp={onBarUp}
          onPointerCancel={onBarCancel}
          className="relative flex max-w-full touch-pan-y items-center gap-0.5 overflow-x-auto overscroll-x-contain rounded-full scrollbar-none [&::-webkit-scrollbar]:hidden glass p-1 select-none motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:hover:scale-[1.04] motion-safe:data-[pressed=true]:scale-[1.05] md:gap-1 md:p-1.5"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            data-preview={hovered !== null && hovered !== active}
            className="pointer-events-none absolute top-0 left-0 rounded-full border border-transparent bg-fg/12 opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_2px_8px_rgb(0_0_0/0.15)] data-[preview=true]:border-white/30 data-[preview=true]:bg-white/10 data-[preview=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_0_12px_rgb(255_255_255/0.15)] light:data-[preview=true]:border-fg/20 light:data-[preview=true]:bg-fg/6 light:data-[preview=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_0_12px_rgb(255_255_255/0.6),0_2px_10px_rgb(23_36_51/0.12)] data-[preview=true]:backdrop-blur-sm data-[preview=true]:backdrop-saturate-150 motion-safe:transition-[transform,width,height,background-color,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)]"
          />
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                ref={(el) => {
                  linkRefs.current[l.id] = el;
                }}
                href={`#${l.id}`}
                onClick={() => select(l.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(l.id)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(l.id)}
                onBlur={() => setHovered(null)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-10 shrink-0 items-center rounded-full px-2.5 text-[13px] font-medium transition-colors md:px-4 md:text-sm",
                  isActive ? "text-accent-soft" : "text-muted hover:text-heading",
                )}
              >
                {l.label}
              </a>
            );
          })}
          <span className="mx-0.5 h-6 w-px shrink-0 bg-line-strong md:mx-1" aria-hidden="true" />
          <ThemeToggle className="size-10 shrink-0 rounded-full border-0 bg-transparent hover:bg-fg/8" />
        </div>
      </nav>
    </>
  );
}
