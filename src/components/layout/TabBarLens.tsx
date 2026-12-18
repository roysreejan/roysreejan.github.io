/**
 * Visual parts of the tab bar's "liquid glass" pill. Presentational only: the motion is driven by
 * `useGlassPill` (it writes the pill's size and transform straight to the element).
 */

/**
 * The bar's rim line as its own element (the bar's CSS border is hidden) so it can be masked out
 * under the raised lens, where `useGlassPill` draws a wave crest in the two `[data-rim]` paths
 * instead. The mask follows the `--lens-l` / `--lens-r` variables it writes on the bar.
 */
export function BarRim() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-full border border-white/20 shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] mask-[linear-gradient(to_right,#000_var(--lens-l,0px),transparent_var(--lens-l,0px),transparent_var(--lens-r,0px),#000_var(--lens-r,0px))] light:border-white/70 light:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_0_0_1px_rgb(23_36_51/0.06)]"
      />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <path data-rim="top-fill" fillRule="evenodd" className="fill-ink" />
        <path data-rim="bottom-fill" fillRule="evenodd" className="fill-ink" />
        <path data-rim="top" fill="none" strokeWidth="1.25" strokeLinecap="butt" className="stroke-white/40 light:stroke-fg/25" />
        <path data-rim="bottom" fill="none" strokeWidth="1.25" strokeLinecap="butt" className="stroke-white/40 light:stroke-fg/25" />
      </svg>
    </>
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
      className="pointer-events-none absolute top-0 left-0 rounded-full border border-transparent bg-fg/12 opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_2px_8px_rgb(0_0_0/0.15)] data-[preview=true]:border-white/30 data-[preview=true]:bg-white/10 data-[preview=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_0_12px_rgb(255_255_255/0.15)] light:data-[preview=true]:border-fg/20 light:data-[preview=true]:bg-fg/6 light:data-[preview=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_0_12px_rgb(255_255_255/0.6),0_2px_10px_rgb(23_36_51/0.12)] data-[preview=true]:backdrop-blur-sm data-[preview=true]:backdrop-saturate-150 data-[lens=true]:border-white/40! data-[lens=true]:bg-transparent! data-[lens=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.7),inset_0_-1px_0_rgb(255_255_255/0.25)] light:data-[lens=true]:border-white/80! light:data-[lens=true]:bg-white/40! data-[lens=true]:[backdrop-filter:none]! light:data-[lens=true]:[backdrop-filter:blur(2px)_saturate(1.5)]! motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)]"
    />
  );
}
