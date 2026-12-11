"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks } from "@/content/profile";
import { cn } from "@/lib/cn";

/**
 * Floating tab bar fixed to the bottom of the screen (replaces a traditional header).
 * Highlights the section currently in view and holds the theme toggle.
 */
export function TabBar() {
  const [active, setActive] = useState<string>(navLinks[0].id);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    // A section is "active" when it crosses the middle band of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-heading focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-6"
      >
        <div className="flex max-w-full items-center gap-0.5 overflow-x-auto sm:gap-1 rounded-2xl border border-line-strong bg-glass p-1.5 shadow-[0_12px_40px_rgb(0_0_0/0.25)] backdrop-blur-xl">
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex min-h-10 shrink-0 items-center rounded-xl px-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm",
                  isActive ? "bg-fg/[0.08] text-accent-soft" : "text-muted hover:text-heading",
                )}
              >
                {l.label}
              </a>
            );
          })}
          <span className="mx-0.5 h-6 w-px shrink-0 bg-line-strong sm:mx-1" aria-hidden="true" />
          <ThemeToggle className="size-10 shrink-0 rounded-xl border-0 bg-transparent hover:bg-fg/[0.08]" />
        </div>
      </nav>
    </>
  );
}
