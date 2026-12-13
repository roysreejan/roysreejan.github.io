import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

/** A heading whose lines rise one after another from behind a mask. `startIndex` offsets the stagger. */
export function HeadingLines({
  lines,
  startIndex = 1,
  className,
}: {
  lines: ReactNode[];
  startIndex?: number;
  className?: string;
}) {
  return (
    <h2 className={cn("font-display font-medium tracking-[-0.035em] text-heading", className)}>
      {lines.map((line, i) => (
        // Padding + negative margin keep descenders from being clipped by the mask.
        <span key={i} className="mb-[-0.12em] block overflow-hidden pb-[0.12em]">
          <Reveal as="span" variant="line" index={startIndex + i} className="block">
            {line}
          </Reveal>
        </span>
      ))}
    </h2>
  );
}
