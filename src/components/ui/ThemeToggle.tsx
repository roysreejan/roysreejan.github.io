"use client";

import { setTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Sun/moon button that switches between dark and light themes. */
export function ThemeToggle({ className, highlighted }: { className?: string; highlighted?: boolean }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={cn(
        "grid size-11 cursor-pointer place-items-center rounded-2xl border border-line-strong bg-fg/3 transition-colors hover:border-accent-soft",
        highlighted ? "text-accent-soft" : "text-heading",
        className,
      )}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
