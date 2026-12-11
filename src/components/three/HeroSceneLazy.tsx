"use client";

import dynamic from "next/dynamic";

/** Static stand-in shown while three.js loads (and the only thing rendered at build time). */
function SceneFallback() {
  return (
    <div className="grid h-full w-full place-items-center" aria-hidden="true">
      <div className="size-40 rounded-[2.5rem] bg-[radial-gradient(circle,var(--glow),transparent_70%)]" />
    </div>
  );
}

// WebGL only runs in the browser, so the scene is client-only and code-split.
export const HeroSceneLazy = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: SceneFallback,
});
