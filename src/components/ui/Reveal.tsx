import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Where a block comes from. Pick a different one per component so the page feels hand-choreographed. */
export type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "pop" | "tilt" | "fade" | "line";

/** Max stagger steps, so long lists never wait too long. */
const MAX_INDEX = 8;

/**
 * Plays an entrance animation once (see `.reveal` / `.reveal-load` in globals.css).
 * - `on="scroll"` (default): the first time the block scrolls into view (RevealObserver).
 * - `on="load"`: on page load, pure CSS (hero).
 * - `as`: render as another element so lists/grids keep their structure (e.g. `as="li"`).
 * - `index`: stagger step among siblings.
 * Content is visible without JS and with reduced motion.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  variant = "up",
  index = 0,
  on = "scroll",
}: {
  as?: "div" | "li" | "span" | "p";
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  index?: number;
  on?: "scroll" | "load";
}) {
  return (
    <Tag
      data-v={variant}
      className={cn(on === "load" ? "reveal-load" : "reveal", className)}
      style={{ "--i": Math.min(Math.max(index, 0), MAX_INDEX) } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
