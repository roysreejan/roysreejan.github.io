"use client";

import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { CanvasTexture, MathUtils, SRGBColorSpace, type Group, type MeshStandardMaterial } from "three";
import { useTheme, type Theme } from "@/lib/theme";

/**
 * Hero scene: a floating cluster of mechanical-keyboard keys labelled with the stack.
 * Keys "type" on their own (one presses and lights up at a time), press when hovered,
 * and the whole cluster tilts toward the pointer. Green in dark, blue in light.
 */

type Key = { label: string; x: number; z: number; w?: number; accent?: boolean; small?: boolean };

const P = 1.12; // key pitch
const KEYS: Key[] = [
  { label: "⌘", x: -1.5 * P, z: -P },
  { label: "R", x: -0.5 * P, z: -P },
  { label: "N", x: 0.5 * P, z: -P },
  { label: "TS", x: 1.5 * P, z: -P },
  { label: ">_", x: -P, z: 0, accent: true },
  { label: "{ }", x: 0, z: 0 },
  { label: "</>", x: P, z: 0 },
  { label: "npm run dev", x: 0, z: P, w: 3.2, small: true },
];

/** Order the keys press in while "typing". */
const TYPING_ORDER = [1, 3, 5, 0, 2, 6, 4, 7];

const PALETTE: Record<
  Theme,
  { body: string; top: string; label: string; accent: string; accentLabel: string; glow: string; shadow: string }
> = {
  dark: {
    body: "#121512",
    top: "#1c211c",
    label: "#e8f5ea",
    accent: "#00ff41",
    accentLabel: "#04130a",
    glow: "#00ff41",
    shadow: "#000000",
  },
  light: {
    body: "#d9e2ec",
    top: "#ffffff",
    label: "#172433",
    accent: "#0062b8",
    accentLabel: "#ffffff",
    glow: "#0062b8",
    shadow: "#0b2545",
  },
};

/** The page's JetBrains Mono family (next/font gives it a hashed name), once it has loaded. */
function useMonoFont() {
  const [family, setFamily] = useState<string | null>(null);
  useEffect(() => {
    const value = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono").trim();
    const fam = value || "monospace";
    let alive = true;
    document.fonts
      .load(`500 96px ${fam}`)
      .catch(() => undefined)
      .then(() => {
        if (alive) setFamily(fam);
      });
    return () => {
      alive = false;
    };
  }, []);
  return family;
}

/** Key label drawn once into a canvas texture (generated at runtime, nothing downloaded). */
function useLabelTexture(text: string, width: number, color: string, font: string | null, small?: boolean) {
  const texture = useMemo(() => {
    if (!font) return null;
    const h = 256;
    const w = Math.round(h * width);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `500 ${small ? 64 : text.length > 2 ? 86 : 110}px ${font}`;
    ctx.fillText(text, w / 2, h / 2 + 6);
    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [text, width, color, font, small]);
  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

function Keycap({
  k,
  index,
  theme,
  font,
  activeRef,
  animate,
}: {
  k: Key;
  index: number;
  theme: Theme;
  font: string | null;
  activeRef: RefObject<number>;
  animate: boolean;
}) {
  const colors = PALETTE[theme];
  const w = k.w ?? 1;
  const cap = useRef<Group>(null);
  const topMat = useRef<MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const labelW = w - 0.18;
  const texture = useLabelTexture(k.label, labelW, k.accent ? colors.accentLabel : colors.label, font, k.small);

  useFrame((state) => {
    const g = cap.current;
    if (!g) return;
    const pressed = hovered || activeRef.current === index;
    const bob = animate ? Math.sin(state.clock.elapsedTime * 1.4 + index * 0.9) * 0.05 : 0;
    g.position.y = MathUtils.lerp(g.position.y, (pressed ? -0.16 : 0) + bob, 0.25);
    const mat = topMat.current;
    if (mat) mat.emissiveIntensity = MathUtils.lerp(mat.emissiveIntensity, pressed ? 0.9 : 0, 0.2);
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
  };

  return (
    <group position={[k.x, 0, k.z]}>
      <group ref={cap}>
        {/* Skirt */}
        <RoundedBox args={[w * 0.96, 0.46, 0.96]} radius={0.1} smoothness={4} position={[0, 0.23, 0]}>
          <meshStandardMaterial color={k.accent ? colors.accent : colors.body} roughness={0.55} metalness={0.05} />
        </RoundedBox>
        {/* Top face — lights up while pressed */}
        <RoundedBox
          args={[w * 0.96 - 0.18, 0.12, 0.78]}
          radius={0.05}
          smoothness={4}
          position={[0, 0.48, -0.03]}
          onPointerOver={onOver}
          onPointerOut={() => setHovered(false)}
        >
          <meshStandardMaterial
            ref={topMat}
            color={k.accent ? colors.accent : colors.top}
            emissive={colors.glow}
            emissiveIntensity={0}
            roughness={0.4}
          />
        </RoundedBox>
        {texture && (
          <mesh position={[0, 0.545, -0.03]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[labelW, 1]} />
            <meshBasicMaterial map={texture} transparent toneMapped={false} />
          </mesh>
        )}
      </group>
    </group>
  );
}

function Keyboard({ animate, theme }: { animate: boolean; theme: Theme }) {
  const group = useRef<Group>(null);
  const active = useRef(-1);
  const font = useMonoFont();

  // Auto-typing: press keys one after another, like someone typing.
  useEffect(() => {
    if (!animate) return;
    let i = 0;
    let release: ReturnType<typeof setTimeout> | undefined;
    const id = setInterval(() => {
      active.current = TYPING_ORDER[i % TYPING_ORDER.length];
      i += 1;
      release = setTimeout(() => {
        active.current = -1;
      }, 260);
    }, 650);
    return () => {
      clearInterval(id);
      clearTimeout(release);
      active.current = -1;
    };
  }, [animate]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const drift = animate ? Math.sin(t * 0.4) * 0.12 : 0;
    g.rotation.y = MathUtils.lerp(g.rotation.y, -0.45 + drift + state.pointer.x * 0.3, 0.05);
    g.rotation.x = MathUtils.lerp(g.rotation.x, 0.15 - state.pointer.y * 0.18, 0.05);
    g.position.y = animate ? Math.sin(t * 0.8) * 0.08 : 0;
  });

  return (
    <group ref={group}>
      {KEYS.map((k, i) => (
        <Keycap key={k.label} k={k} index={i} theme={theme} font={font} activeRef={active} animate={animate} />
      ))}
    </group>
  );
}

export default function HeroScene() {
  const reduce = useReducedMotion();
  const animate = !reduce;
  const theme = useTheme();
  const colors = PALETTE[theme];

  return (
    <div className="h-full w-full motion-safe:animate-fade-in">
    <Canvas camera={{ position: [0, 4.3, 5.8], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} aria-hidden="true">
      <ambientLight intensity={theme === "light" ? 1.1 : 0.55} />
      <directionalLight position={[3, 6, 4]} intensity={theme === "light" ? 1.6 : 1.4} />
      <pointLight position={[-4, 2, 3]} intensity={18} color={colors.glow} />
      <pointLight position={[4, 1, -3]} intensity={14} color="#22d3ee" />
      <group position={[0, -0.35, 0]}>
        <Keyboard animate={animate} theme={theme} />
      </group>
      <ContactShadows
        position={[0, -0.75, 0]}
        scale={10}
        blur={2.6}
        far={3}
        opacity={theme === "light" ? 0.35 : 0.7}
        color={colors.shadow}
      />
    </Canvas>
    </div>
  );
}
