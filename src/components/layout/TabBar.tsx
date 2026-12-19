"use client";

import { useEffect, useRef, useState } from "react";
import { BarRim, BarRimLines, GlassPill } from "@/components/layout/TabBarLens";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks } from "@/content/profile";
import { cn } from "@/lib/cn";
import { setTheme, useTheme } from "@/lib/theme";
import { useGlassPill } from "@/lib/useGlassPill";

const THEME = "__theme"; // the theme toggle takes part in the pill, but is not a section
const ids = [...navLinks.map((l) => l.id), THEME];

/**
 * Site navigation (replaces a traditional header): a floating glass tab bar at the bottom of the
 * screen on every breakpoint, with a scroll-spy highlight, a sliding glass pill and the theme toggle.
 * The pill's motion lives in `useGlassPill`, its look in `TabBarLens`.
 * - Mouse: the pill glides with the cursor and the raised lens follows it.
 * - Touch: press and slide (like the iOS tab bar); the tab under the finger is selected on release.
 */
export function TabBar() {
  const [active, setActive] = useState<string>(navLinks[0].id);
  const theme = useTheme();
  const lockRef = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);

  // Clicking a tab jumps the highlight straight to it instead of following the scroll-spy.
  const select = (id: string) => {
    setActive(id);
    lockRef.current = true;
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => (lockRef.current = false), 300);
  };

  const { barRef, pillRef, itemRef, hovered, setHovered, pressed, ready, barProps } = useGlassPill({
    ids,
    active,
    ignore: "[data-theme-slot]", // taps on the theme toggle are not tab selections
    onSelect: (id) => {
      if (id === THEME) return setTheme(theme === "dark" ? "light" : "dark"); // dropped on the toggle
      select(id);
      document.getElementById(id)?.scrollIntoView();
      history.replaceState(null, "", `#${id}`);
    },
  });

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

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-heading focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <nav aria-label="Sections" className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-3 md:bottom-6">
        <div
          ref={barRef}
          data-pressed={pressed}
          {...barProps}
          className="group relative flex max-w-full touch-pan-y items-center gap-0.5 rounded-full border border-transparent p-1.5 select-none motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:hover:scale-[1.04] motion-safe:data-[pressed=true]:scale-[1.05] md:gap-1 md:p-1.5 shadow-[0_12px_40px_rgb(0_0_0/0.25)] light:shadow-[0_12px_40px_rgb(23_36_51/0.15)]"
        >
          <BarRim />
          <GlassPill pillRef={pillRef} preview={hovered !== null && hovered !== active} lens={pressed} />
          <BarRimLines />
          {navLinks.map((l, i) => (
            <a
              key={l.id}
              ref={itemRef(l.id)}
              href={`#${l.id}`}
              onClick={() => select(l.id)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(l.id)}
              onBlur={() => setHovered(null)}
              aria-current={active === l.id ? "location" : undefined}
              aria-label={l.label}
              className={cn(
                "relative flex min-h-12 min-[420px]:min-h-13 shrink-0 items-center justify-center rounded-full px-3.5 min-[390px]:px-4 min-[420px]:px-4.5 text-[13px] font-medium transition-[color,transform] duration-300 md:px-4 md:text-sm",
                // Whichever tab the pointer/finger is on takes the accent colour (green dark / blue light);
                // the active tab keeps it only while nothing else is hovered.
                (hovered ?? active) === l.id ? "text-accent-soft" : "text-muted",
                // Until the pill is placed (it needs JS), the first tab carries the resting highlight itself.
                !ready && i === 0 && "bg-fg/12 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_2px_8px_rgb(0_0_0/0.15)]",
              )}
            >
              <Icon name={l.icon} size={22} className="md:hidden" />
              <span className="hidden md:inline">{l.label}</span>
            </a>
          ))}
          <span className="relative mx-0.5 h-6 w-px shrink-0 bg-line-strong md:mx-1" aria-hidden="true" />
          <span
            ref={itemRef(THEME)}
            data-theme-slot
            data-pill-pad={16}
            className="relative flex w-12 min-[420px]:w-13 shrink-0 justify-center rounded-full"
          >
            <ThemeToggle
              highlighted={(hovered ?? active) === THEME}
              className="size-12 min-[420px]:size-13 shrink-0 rounded-full border-0 bg-transparent"
            />
          </span>
        </div>
      </nav>
    </>
  );
}
