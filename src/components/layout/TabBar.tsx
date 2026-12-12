"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks } from "@/content/profile";
import { cn } from "@/lib/cn";

/**
 * Site navigation (replaces a traditional header), with a scroll-spy highlight and the theme toggle.
 * - md and up: floating tab bar centred at the bottom of the screen.
 * - Phones: a floating menu button bottom-right that opens a vertical menu card above it.
 */
export function TabBar() {
  const [active, setActive] = useState<string>(navLinks[0].id);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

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

  // Close the phone menu on Escape or a tap outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-heading focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      {/* md and up: floating tab bar */}
      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-6 z-50 hidden justify-center px-3 md:flex"
      >
        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-line-strong bg-glass p-1.5 shadow-[0_12px_40px_rgb(0_0_0/0.25)] backdrop-blur-xl">
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex min-h-10 shrink-0 items-center rounded-xl px-4 text-sm font-medium transition-colors",
                  isActive ? "bg-fg/8 text-accent-soft" : "text-muted hover:text-heading",
                )}
              >
                {l.label}
              </a>
            );
          })}
          <span className="mx-1 h-6 w-px shrink-0 bg-line-strong" aria-hidden="true" />
          <ThemeToggle className="size-10 shrink-0 rounded-xl border-0 bg-transparent hover:bg-fg/8" />
        </div>
      </nav>

      {/* Phones: menu button + vertical menu card */}
      <div ref={menuRef} className="fixed right-4 bottom-4 z-50 md:hidden">
        <nav
          id="mobile-menu"
          aria-label="Sections"
          className={cn(
            "absolute right-0 bottom-full mb-3 w-52 origin-bottom-right rounded-2xl border border-line-strong bg-surface p-2 shadow-[0_12px_40px_rgb(0_0_0/0.3)] motion-safe:transition-[opacity,scale] motion-safe:duration-200",
            open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
          )}
        >
          <ul className="flex flex-col gap-0.5">
            {navLinks.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-xl px-3.5 text-[15px] transition-colors",
                      isActive ? "bg-fg/8 text-accent-soft" : "text-heading hover:bg-fg/5",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-1 border-t border-line pt-1">
            <ThemeToggle className="size-11 rounded-xl border-0 bg-transparent hover:bg-fg/5" />
          </div>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-13 place-items-center rounded-2xl border border-line-strong bg-glass text-heading shadow-[0_12px_40px_rgb(0_0_0/0.25)] backdrop-blur-xl transition-colors hover:border-accent-soft"
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </div>
    </>
  );
}
