"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Box = { x: number; y: number; w: number; h: number };
type Pose = Box & { s: number };

/** Lens swell while pressed (touch) or hovered (mouse): this much wider; height is set by LENS_CROSS. */
const LENS_SCALE = 1.3;
/** Max px the pill leans past the first/last item toward the pointer. */
const EDGE_LEAN = 10;
/** Px the raised lens spills past the bar's top and bottom edges. */
const LENS_CROSS = 9;

/**
 * Drives the sliding "liquid glass" pill of the tab bar (Apple Music style).
 * - The pill glides continuously with the pointer, so it can rest between two items.
 * - Mouse: hovering the bar raises the lens. Touch/pen: press and slide, release selects the item.
 * - With no pointer it rests on the hovered/focused item, else on `active`.
 * Positions are written straight to the pill's style (no React re-render per frame).
 *
 * @param ids       item ids in visual order (register each element with `itemRef(id)`)
 * @param active    the item the pill rests on when idle
 * @param onSelect  called with an item id when a touch/pen release lands on it
 * @param ignore    CSS selector; touches starting inside it are not treated as item selection
 */
export function useGlassPill({
  ids,
  active,
  onSelect,
  ignore,
}: {
  ids: readonly string[];
  active: string;
  onSelect: (id: string) => void;
  ignore?: string;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [ready, setReady] = useState(false); // the pill has been placed for the first time

  const target = hovered ?? active;
  const targetRef = useRef(target);
  const pointerX = useRef<number | null>(null); // bar-relative x while hovering / pressing
  const pressedRef = useRef(false);
  const settled = useRef<{ x: number; y: number } | null>(null); // where the mouse clicked: the lens stays down until the pointer moves on
  const pose = useRef<Pose | null>(null); // where the pill currently is
  const raf = useRef(0);
  const lastFrame = useRef(0);

  /** Where the pill should be: interpolated between the two items nearest the pointer, or on `target`. */
  const goal = (): Pose | null => {
    const rect = (id: string): Box | null => {
      const el = itemRefs.current[id];
      if (!el) return null;
      // `data-pill-pad`: extra pill width (px, centred) for items narrower than a tab, e.g. an icon.
      const pad = Number(el.dataset.pillPad ?? 0);
      return { x: el.offsetLeft - pad / 2, y: el.offsetTop, w: el.offsetWidth + pad, h: el.offsetHeight };
    };
    const s = pressedRef.current ? LENS_SCALE : 1;
    const px = pointerX.current;
    if (px === null) {
      const r = rect(targetRef.current);
      return r && { ...r, s };
    }
    const boxes = ids.map(rect);
    const centers = boxes.map((r) => (r ? r.x + r.w / 2 : 0));
    const first = boxes[0];
    const lastBox = boxes[boxes.length - 1];
    // Past the outer items the pill rests on them but leans toward the pointer, so the lens spills a
    // little over the bar's ends (like dragging the Apple Music lens to the edge).
    const lean = (d: number) => Math.max(-EDGE_LEAN, Math.min(EDGE_LEAN, d * 0.6));
    if (px <= centers[0]) return first && { ...first, x: first.x + lean(px - centers[0]), s };
    if (px >= centers[centers.length - 1]) {
      return lastBox && { ...lastBox, x: lastBox.x + lean(px - centers[centers.length - 1]), s };
    }
    const i = centers.findIndex((c) => c > px) - 1;
    const a = boxes[i];
    const b = boxes[i + 1];
    if (!a || !b) return null;
    const t = (px - centers[i]) / (centers[i + 1] - centers[i]);
    const mix = (p: number, q: number) => p + (q - p) * t;
    return { x: mix(a.x, b.x), y: mix(a.y, b.y), w: mix(a.w, b.w), h: mix(a.h, b.h), s };
  };

  /**
   * The bar's rim line passes under the raised lens. To make it look refracted, like a line seen
   * through water, it is masked out under the lens (CSS variables on the bar, used by `BarRim`) and
   * replaced by a gentle wave that bows inward, toward the lens centre, and runs flat through the middle; the bar is hidden beyond it (the two `[data-rim]` paths).
   */
  const bendRim = (c: Pose, scaleY: number) => {
    const bar = barRef.current;
    if (!bar) return;
    const p = Math.max(0, Math.min(1, (c.s - 1) / (LENS_SCALE - 1)));
    const H = (c.h * scaleY) / 2; // lens half-height
    const rx = (c.h / 2) * c.s; // horizontal radius of the lens ends
    const reach = c.y + c.h / 2; // lens centre → rim line
    const corner = bar.clientHeight / 2; // leave the bar's rounded ends untouched
    let l = 0;
    let r = 0;
    let maskL = 0; // rim is hidden under the lens; where the lens covers a rounded end, the end curve
    let maskR = 0; // is hidden too (no bar curve showing through the glass)
    if (p > 0.05 && reach < H) {
      const span = Math.max(0, (c.w * c.s) / 2 - rx) + rx * Math.sqrt(1 - (reach / H) ** 2);
      const cx = c.x + c.w / 2;
      const edgeL = cx - span;
      const edgeR = cx + span;
      l = Math.max(edgeL, corner);
      r = Math.min(edgeR, bar.clientWidth - corner);
      maskL = edgeL < corner ? 0 : l;
      maskR = edgeR > bar.clientWidth - corner ? bar.clientWidth : r;
    }
    const on = r - l > 8;
    bar.style.setProperty("--lens-l", `${on ? maskL : 0}px`);
    bar.style.setProperty("--lens-r", `${on ? maskR : 0}px`);

    // The bent rim, in bar coordinates. Between the lens edges the line eases inward by `crest` and runs
    // flat; where the lens covers a rounded end of the bar, the line follows that end inward too (a
    // smaller half-circle), so top and bottom join into one curve around the end.
    const W = bar.clientWidth;
    const R = corner;
    const y0 = 0.5; // top rim line (centre of the 1px rim border, which sits on the glass edge)
    const y1 = bar.clientHeight - 0.5; // bottom rim line
    const crest = LENS_CROSS * 0.5 * p;
    const yt = y0 + crest;
    const yb = y1 - crest;
    const ro = R - 0.5; // radius of the rim line at the bar ends
    const ri = ro - crest; // inner (bent) radius
    // The fill outline sits 1px outside the bar so the bar’s own antialiased edge is covered too.
    const o0 = y0 - 2;
    const o1 = y1 + 2;
    const oo = ro + 2;
    const endL = on && maskL === 0;
    const endR = on && maskR === W;
    const e = (r - l) * 0.26; // length of each ease
    const k1 = (r - l) * 0.12;
    const k2 = (r - l) * 0.14;
    // Inner (bent) line, and the bar outline it replaces; the region between them is cut out of the
    // bar's glass, so outside the bent line the lens shows the page behind (through its own blur).
    let line = "";
    let outline = "";
    let line2 = "";
    let outline2 = "";
    if (on && endL && endR) {
      line = `M${R} ${yt} L${W - R} ${yt} A${ri} ${ri} 0 0 1 ${W - R} ${yb} L${R} ${yb} A${ri} ${ri} 0 0 1 ${R} ${yt} Z`;
      outline = `M${R} ${o0} L${W - R} ${o0} A${oo} ${oo} 0 0 1 ${W - R} ${o1} L${R} ${o1} A${oo} ${oo} 0 0 1 ${R} ${o0} Z`;
    } else if (on && endL) {
      line = `M${r} ${y1} C${r - k2} ${y1} ${r - k1} ${yb} ${r - e} ${yb} L${R} ${yb} A${ri} ${ri} 0 0 1 ${R} ${yt} L${r - e} ${yt} C${r - k1} ${yt} ${r - k2} ${y0} ${r} ${y0}`;
      outline = `L${r} ${o0} L${R} ${o0} A${oo} ${oo} 0 0 0 ${R} ${o1} L${r} ${o1} Z`;
    } else if (on && endR) {
      line = `M${l} ${y0} C${l + k2} ${y0} ${l + k1} ${yt} ${l + e} ${yt} L${W - R} ${yt} A${ri} ${ri} 0 0 1 ${W - R} ${yb} L${l + e} ${yb} C${l + k1} ${yb} ${l + k2} ${y1} ${l} ${y1}`;
      outline = `L${l} ${o1} L${W - R} ${o1} A${oo} ${oo} 0 0 0 ${W - R} ${o0} L${l} ${o0} Z`;
    } else if (on) {
      const wave = (y: number, yy: number) =>
        `M${l} ${y} C${l + k2} ${y} ${l + k1} ${yy} ${l + e} ${yy} L${r - e} ${yy} C${r - k1} ${yy} ${r - k2} ${y} ${r} ${y}`;
      line = wave(y0, yt);
      line2 = wave(y1, yb);
      outline = `L${r} ${o0} L${l} ${o0} Z`;
      outline2 = `L${r} ${o1} L${l} ${o1} Z`;
    }
    const set = (name: string, d: string) => bar.querySelector(`[data-rim=${name}]`)?.setAttribute("d", d);
    set("top", line);
    set("bottom", line2);
    const glass = bar.querySelector<HTMLElement>("[data-glass]");
    if (glass) {
      // Glass clip = the bar's own shape minus the cut regions (even-odd). Both ends covered: the cut
      // is itself a ring of two closed loops, which even-odd also handles.
      const h = bar.clientHeight;
      const shape = `M${R} 0 L${W - R} 0 A${R} ${R} 0 0 1 ${W - R} ${h} L${R} ${h} A${R} ${R} 0 0 1 ${R} 0 Z`;
      const cuts = [line && `${line} ${outline}`, line2 && `${line2} ${outline2}`].filter(Boolean).join(" ");
      glass.style.clipPath = cuts ? `path(evenodd, "${shape} ${cuts}")` : "";
    }
  };

  /** Start (or continue) the frame loop that eases the pill toward `goal()` until it settles. */
  const kick = () => {
    if (raf.current) return;
    lastFrame.current = performance.now();
    const step = (now: number) => {
      raf.current = 0;
      const pill = pillRef.current;
      const g = goal();
      if (!pill || !g) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const prev = pose.current;
      const dt = Math.min(now - lastFrame.current, 64);
      lastFrame.current = now;
      const k = reduce || !prev ? 1 : 1 - Math.exp(-dt / 70); // glide
      const ks = reduce ? 1 : 1 - Math.exp(-dt / 110); // swell is a touch slower
      const c = (pose.current = prev
        ? {
            x: prev.x + (g.x - prev.x) * k,
            y: prev.y + (g.y - prev.y) * k,
            w: prev.w + (g.w - prev.w) * k,
            h: prev.h + (g.h - prev.h) * k,
            s: prev.s + (g.s - prev.s) * ks,
          }
        : g);
      // Vertical swell is sized so the lens always spills LENS_CROSS px past the bar's top and bottom
      // edges, whatever the bar padding (it differs between phone and desktop).
      const fullY = (c.h + 2 * (c.y + LENS_CROSS)) / c.h;
      const scaleY = 1 + ((c.s - 1) / (LENS_SCALE - 1)) * (fullY - 1);
      pill.style.width = `${c.w}px`;
      pill.style.height = `${c.h}px`;
      pill.style.transform = `translate(${c.x}px, ${c.y}px) scale(${c.s}, ${scaleY})`;
      pill.style.opacity = "1";
      if (!prev) setReady(true);
      bendRim(c, scaleY);
      const settled =
        Math.abs(g.x - c.x) + Math.abs(g.w - c.w) + Math.abs(g.y - c.y) < 0.2 && Math.abs(g.s - c.s) < 0.002;
      if (!settled) raf.current = requestAnimationFrame(step);
    };
    // First placement is synchronous (no frame wait), so the pill is there as soon as React hydrates.
    if (!pose.current) step(performance.now());
    else raf.current = requestAnimationFrame(step);
  };

  useLayoutEffect(() => {
    targetRef.current = target;
    kick();
    window.addEventListener("resize", kick);
    void document.fonts?.ready.then(kick); // label widths change once the web font is in
    return () => window.removeEventListener("resize", kick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0; // strict mode re-runs effects: a stale id would block every later kick()
    },
    [],
  );

  /** Pointer x in the bar's own coordinate space (undoes the bar's hover scale). */
  const barX = (clientX: number) => {
    const bar = barRef.current!;
    const r = bar.getBoundingClientRect();
    return (clientX - r.left) / (r.width / bar.offsetWidth) - bar.clientLeft;
  };

  const itemAt = (x: number) => {
    let best: string | null = null;
    let bestDist = Infinity;
    for (const id of ids) {
      const el = itemRefs.current[id];
      if (!el) continue;
      const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - x);
      if (dist < bestDist) {
        bestDist = dist;
        best = id;
      }
    }
    return best;
  };

  const raise = () => {
    pressedRef.current = true;
    setPressed(true);
  };

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const x = barX(e.clientX);
    if (settled.current) {
      // After a click the pill rests inside the clicked item (no lens) until the pointer really moves.
      const moved = Math.hypot(e.clientX - settled.current.x, e.clientY - settled.current.y) > 3;
      if (!moved) return;
      settled.current = null;
    }
    pointerX.current = x;
    if (e.pointerType === "mouse" && !pressedRef.current) raise(); // desktop: hover is enough
    setHovered(itemAt(x));
    kick();
  };

  const release = () => {
    settled.current = null;
    pointerX.current = null;
    pressedRef.current = false;
    setPressed(false);
    setHovered(null);
    kick();
  };

  const barProps = {
    onPointerLeave: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") release();
    },
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") {
        // desktop: hover drives the lens and clicks stay native; a click drops the lens into the item
        settled.current = { x: e.clientX, y: e.clientY };
        pointerX.current = null;
        pressedRef.current = false;
        setPressed(false);
        setHovered(itemAt(barX(e.clientX)));
        kick();
        return;
      }
      if (ignore && (e.target as HTMLElement).closest(ignore)) return;
      barRef.current?.setPointerCapture(e.pointerId);
      raise();
      track(e);
    },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" || pressedRef.current) track(e);
    },
    onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" || !pressedRef.current) return;
      const id = itemAt(barX(e.clientX));
      release();
      if (id) onSelect(id);
    },
    onPointerCancel: release,
  };

  /** Ref callback factory: `<a ref={itemRef(id)} />` registers an element as the item `id`. */
  const itemRef = (id: string) => (el: HTMLElement | null) => {
    itemRefs.current[id] = el;
  };

  return { barRef, pillRef, itemRef, hovered, setHovered, pressed, ready, barProps };
}
