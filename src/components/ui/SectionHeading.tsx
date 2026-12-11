import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/** Numbered mono eyebrow + large display heading, used at the top of every section. */
export function SectionHeading({ index, eyebrow, children }: { index: string; eyebrow: string; children: ReactNode }) {
  return (
    <Reveal className="flex flex-col gap-4">
      <Eyebrow>
        {index} · {eyebrow}
      </Eyebrow>
      <h2 className="font-display text-5xl leading-[1.05] font-medium tracking-[-0.035em] text-heading md:text-6xl">
        {children}
      </h2>
    </Reveal>
  );
}
