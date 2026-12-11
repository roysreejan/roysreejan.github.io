import Image from "next/image";
import type { ProjectVisual as Visual } from "@/content/projects";

/** Top image of a project card (16:10): a real screenshot/photo, or an illustration for confidential work. */
export function ProjectVisual({ visual }: { visual: Visual }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
      <Image
        src={visual.src}
        alt={visual.alt}
        fill
        sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  );
}
