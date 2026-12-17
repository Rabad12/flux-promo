import React, { useMemo } from "react";
import { AdditiveBlending, CanvasTexture, Color } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { COLORS, FONT } from "../config";
import { useCanvasTexture, V3 } from "./stage";

type MatProps = {
  color: string | Color;
  metal?: number;
  rough?: number;
  glow?: string;
  glowAmount?: number;
};

export const Mat: React.FC<MatProps> = ({ color, metal = 0.1, rough = 0.5, glow = "#000", glowAmount = 0 }) => (
  <meshStandardMaterial color={color} metalness={metal} roughness={rough} emissive={glow} emissiveIntensity={glowAmount} />
);

export const Box: React.FC<MatProps & { size: V3; at?: V3; rot?: V3; r?: number }> = ({
  size: [w, h, d],
  at,
  rot,
  r = 0.06,
  ...mat
}) => {
  const geometry = useMemo(() => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)), [w, h, d, r]);
  return (
    <mesh geometry={geometry} position={at} rotation={rot} castShadow receiveShadow>
      <Mat {...mat} />
    </mesh>
  );
};

export const Cyl: React.FC<MatProps & { r: number; h: number; at?: V3; rot?: V3; seg?: number }> = ({
  r,
  h,
  at,
  rot,
  seg = 32,
  ...mat
}) => (
  <mesh position={at} rotation={rot} castShadow receiveShadow>
    <cylinderGeometry args={[r, r, h, seg]} />
    <Mat {...mat} />
  </mesh>
);

export const Ball: React.FC<MatProps & { r: number; at?: V3 }> = ({ r, at, ...mat }) => (
  <mesh position={at} castShadow receiveShadow>
    <sphereGeometry args={[r, 32, 24]} />
    <Mat {...mat} />
  </mesh>
);

let softDot: CanvasTexture | undefined;
const getSoftDot = () => {
  if (softDot) return softDot;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return (softDot = new CanvasTexture(canvas));
};

/** Pendar cahaya lembut yang selalu menghadap kamera. */
export const Glow: React.FC<{ at: V3; size: number; color: string; opacity: number }> = ({ at, size, color, opacity }) => (
  <sprite position={at} scale={[size, size, 1]}>
    <spriteMaterial
      map={getSoftDot()}
      color={color}
      transparent
      opacity={opacity}
      blending={AdditiveBlending}
      depthWrite={false}
      toneMapped={false}
    />
  </sprite>
);

/** Papan bertulisan di dunia 3D. */
export const Sign: React.FC<{ text: string; at: V3; rot?: V3; w: number; h: number; bg?: string; fg?: string }> = ({
  text,
  at,
  rot,
  w,
  h,
  bg,
  fg = COLORS.white,
}) => {
  const cw = Math.round((256 * w) / h);
  const texture = useCanvasTexture(cw, 256, (ctx) => {
    if (bg) {
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.roundRect(4, 4, cw - 8, 248, 70);
      ctx.fill();
    }
    ctx.fillStyle = fg;
    ctx.font = `800 150px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cw / 2, 138);
  });
  return (
    <mesh position={at} rotation={rot}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
};
