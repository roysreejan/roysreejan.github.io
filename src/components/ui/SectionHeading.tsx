import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { HeadingLines } from "./HeadingLines";
import { Reveal } from "./Reveal";

/** Numbered mono eyebrow + large display heading (one entry per line), used at the top of every section. */
export function SectionHeading({ index, eyebrow, lines }: { index: string; eyebrow: string; lines: ReactNode[] }) {
  return (
    <div className="flex flex-col gap-4">
      <Reveal variant="left" className="self-start">
        <Eyebrow>
          {index} · {eyebrow}
        </Eyebrow>
      </Reveal>
      <HeadingLines lines={lines} className="text-5xl leading-[1.05] md:text-6xl" />
    </div>
  );
}
