import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Fades + lifts children in as they scroll into view.
 * Pure CSS scroll-driven animation (`.reveal` in globals.css): content is always visible
 * where unsupported, without JS, and for reduced-motion users.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
