import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small uppercase mono label in the accent colour, shown above headings. */
export function Eyebrow({
  as: Tag = "span",
  className,
  children,
}: {
  as?: "span" | "p" | "h3";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("font-mono text-xs tracking-[0.09em] text-accent-soft uppercase", className)}>{children}</Tag>
  );
}
