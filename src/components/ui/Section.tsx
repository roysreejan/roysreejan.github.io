import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Page section shell: centred max-width column with the standard side and vertical padding.
 *  Don't override the vertical padding: the gap between sections (2 × it) must stay the same, e.g. Experience → Work. */
export function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl px-7 py-24 md:px-10 md:py-32 xl:px-0", className)}>
      {children}
    </section>
  );
}
