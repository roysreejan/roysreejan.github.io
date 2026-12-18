/**
 * Visual parts of the tab bar's "liquid glass" pill. Presentational only: the motion is driven by
 * `useGlassPill` (it writes the pill's size and transform straight to the element).
 */

/**
 * The bar's glass and rim line, as their own layers so the raised lens can "bend" them:
 * - `[data-glass]`: the frosted glass. Under the lens `useGlassPill` clips it to the bent outline, so
 *   outside the bent line the lens shows the page behind it, not the bar.
 * - the rim: masked out under the lens (`--lens-l` / `--lens-r`), replaced by `BarRimLines`.
 */
export function BarRim() {
  return (
    <>
      <span
        data-glass
        aria-hidden="true"
        className="glass pointer-events-none absolute inset-0 rounded-full border-0! shadow-[inset_0_0_18px_rgb(255_255_255/0.05)]! light:shadow-[inset_0_0_18px_rgb(255_255_255/0.35)]!"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-white/20 shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 group-data-[pressed=true]:border-white/40 group-data-[pressed=true]:shadow-none! light:group-data-[pressed=true]:border-fg/25! mask-[linear-gradient(to_right,#000_var(--lens-l,0px),transparent_var(--lens-l,0px),transparent_var(--lens-r,0px),#000_var(--lens-r,0px))] light:border-white/70 light:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_0_0_1px_rgb(23_36_51/0.06)]"
      />
    </>
  );
}

/**
 * The bent rim line drawn by `useGlassPill` under the raised lens. Rendered after the lens so the
 * lens's blur does not smear it.
 */
export function BarRimLines() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <path data-rim="top" fill="none" strokeWidth="1.25" strokeLinecap="butt" className="stroke-white/40 light:stroke-fg/25" />
      <path data-rim="bottom" fill="none" strokeWidth="1.25" strokeLinecap="butt" className="stroke-white/40 light:stroke-fg/25" />
    </svg>
  );
}

/**
 * The sliding glass pill. `preview`: resting on a tab other than the active one (clear glass);
 * `lens`: raised (pressed on touch, hovered on desktop) — swollen and clearer.
 */
export function GlassPill({
  pillRef,
  preview,
  lens,
}: {
  pillRef: React.Ref<HTMLSpanElement>;
  preview: boolean;
  lens: boolean;
}) {
  return (
    <span
      ref={pillRef}
      aria-hidden="true"
      data-preview={preview}
      data-lens={lens}
      className="pointer-events-none absolute top-0 left-0 rounded-full border border-transparent bg-fg/12 opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_2px_8px_rgb(0_0_0/0.15)] data-[preview=true]:border-white/30 data-[preview=true]:bg-white/10 data-[preview=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_0_12px_rgb(255_255_255/0.15)] light:data-[preview=true]:border-fg/20 light:data-[preview=true]:bg-fg/6 light:data-[preview=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_0_12px_rgb(255_255_255/0.6),0_2px_10px_rgb(23_36_51/0.12)] data-[preview=true]:backdrop-blur-sm data-[preview=true]:backdrop-saturate-150 data-[lens=true]:border-white/40! data-[lens=true]:bg-transparent! data-[lens=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.7),inset_0_-1px_0_rgb(255_255_255/0.25)] light:data-[lens=true]:border-white/80! light:data-[lens=true]:bg-white/40! data-[lens=true]:[backdrop-filter:blur(3px)]! light:data-[lens=true]:[backdrop-filter:blur(2px)_saturate(1.5)]! motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)]"
    />
  );
}
