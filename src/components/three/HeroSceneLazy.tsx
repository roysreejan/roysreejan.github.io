"use client";

import dynamic from "next/dynamic";

/**
 * Warm-up: start downloading the 3D scene (three.js + drei) and the label font as soon as this
 * module runs, instead of waiting for React to render the lazy component after hydration.
 */
if (typeof window !== "undefined") {
  void import("./HeroScene");
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono").trim();
  if (family) void document.fonts.load(`500 96px ${family}`).catch(() => undefined);
}

const KEY = "rounded-lg border border-line-strong bg-surface-2 shadow-[0_6px_0_var(--line)]";

/** Static keyboard stand-in shown while three.js loads (and the only thing rendered at build time). */
function SceneFallback() {
  return (
    <div className="relative grid h-full w-full place-items-center" aria-hidden="true">
      <div className="absolute size-40 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)]" />
      <div className="grid animate-pulse grid-cols-4 gap-2.5 transform-[perspective(700px)_rotateX(52deg)_rotateZ(-28deg)]">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className={`size-12 sm:size-16 ${KEY} ${i === 4 ? "border-accent/60! bg-accent/30!" : ""}`} />
        ))}
        <span className={`col-span-4 h-12 sm:h-16 ${KEY}`} />
      </div>
    </div>
  );
}

// WebGL only runs in the browser, so the scene is client-only and code-split.
export const HeroSceneLazy = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: SceneFallback,
});
