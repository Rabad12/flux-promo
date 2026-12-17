import React, { useMemo } from "react";
import { CatmullRomCurve3, Color, Float32BufferAttribute, TubeGeometry, Vector3 } from "three";
import { COLORS } from "../config";
import { Ball, Box, Cyl, Glow, Sign } from "./basics";
import { FACE, V3 } from "./stage";

// ---------- Garis suhu: benang merah video ----------

const SEGMENTS = 260;
const RADIAL = 10;

/** points dalam 0..1 dan harus konstanta modul; limit = tinggi garis batas (0..1). */
export const HeatLine: React.FC<{
  points: [number, number][];
  progress: number;
  limit: number;
  size: [number, number];
  opacity?: number;
  thickness?: number;
  /** posisi mendatar label BATAS (0..1) */
  labelAt?: number;
}> = ({ points, progress, limit, size: [w, h], opacity = 1, thickness = 0.085, labelAt = 0.1 }) => {
  const { curve, geometry } = useMemo(() => {
    const c = new CatmullRomCurve3(points.map(([x, y]) => new Vector3((x - 0.5) * w, y * h, 0)), false, "centripetal");
    const g = new TubeGeometry(c, SEGMENTS, thickness, RADIAL);
    const pos = g.getAttribute("position");
    const cool = new Color(COLORS.flux);
    const warm = new Color(COLORS.warn);
    const hot = new Color(COLORS.danger);
    const colors: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const t = pos.getY(i) / (limit * h);
      const col =
        t < 0.72
          ? cool.clone().lerp(warm, Math.max(0, (t - 0.4) / 0.32))
          : warm.clone().lerp(hot, Math.min(1, (t - 0.72) / 0.26));
      colors.push(col.r, col.g, col.b);
    }
    g.setAttribute("color", new Float32BufferAttribute(colors, 3));
    return { curve: c, geometry: g };
  }, [points, w, h, limit, thickness]);
  const step = Math.floor(progress * SEGMENTS);
  geometry.setDrawRange(0, step * RADIAL * 6);
  const head = curve.getPointAt(step / SEGMENTS);
  const level = head.y / (limit * h);
  const headColor = level >= 0.98 ? COLORS.danger : level > 0.6 ? COLORS.warn : COLORS.flux;
  const dashes = 15;
  return (
    <group>
      <mesh position={[0, h / 2, -0.12]}>
        <planeGeometry args={[w + 0.7, h + 0.7]} />
        <meshBasicMaterial color="#0a1226" transparent opacity={0.97 * opacity} depthWrite={false} />
      </mesh>
      {[0.25, 0.5, 0.75].map((y) => (
        <mesh key={y} position={[0, y * h, -0.1]}>
          <planeGeometry args={[w, 0.025]} />
          <meshBasicMaterial color="#8fa3d6" transparent opacity={0.28 * opacity} depthWrite={false} />
        </mesh>
      ))}
      {Array.from({ length: dashes }, (_, i) => (
        <mesh key={i} position={[((i + 0.5) / dashes - 0.5) * w, limit * h, -0.04]}>
          <planeGeometry args={[(w / dashes) * 0.6, 0.08]} />
          <meshBasicMaterial color={COLORS.danger} transparent opacity={0.95 * opacity} toneMapped={false} />
        </mesh>
      ))}
      <Sign text="BATAS" at={[(labelAt - 0.5) * w, limit * h + 0.36, 0]} w={1.5} h={0.5} fg="#ff8d8d" />
      <mesh geometry={geometry}>
        <meshBasicMaterial vertexColors toneMapped={false} transparent opacity={opacity} />
      </mesh>
      {step > 0 && (
        <group position={head}>
          <mesh>
            <sphereGeometry args={[thickness * 2.3, 24, 16]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} transparent opacity={opacity} />
          </mesh>
          <Glow at={[0, 0, 0.1]} size={2} color={headColor} opacity={0.95 * opacity} />
        </group>
      )}
    </group>
  );
};

// ---------- fluxBox dan sensor (bentuk generik sampai ada foto asli) ----------

export const FLUXBOX_AT: V3 = [3.9, 0, 0];

export const FluxBox: React.FC<{ scale?: number; on: number }> = ({ scale = 1, on }) => (
  <group position={FLUXBOX_AT} scale={Math.max(0.001, scale)}>
    <Cyl r={0.42} h={0.12} at={[0, 0.06, 0]} color={COLORS.dark} />
    <Cyl r={0.09} h={1.6} at={[0, 0.8, 0]} color={COLORS.steel} metal={0.7} rough={0.3} />
    <group position={[0, 2.2, 0]} rotation={FACE}>
      <Box size={[1.75, 1.25, 0.62]} r={0.15} color="#f4f8fb" rough={0.35} />
      <Box size={[1.79, 0.16, 0.66]} at={[0, -0.36, 0]} r={0.05} color={COLORS.flux} glow={COLORS.flux} glowAmount={on * 1.3} />
      <Sign text="fluxBox" at={[0, 0.1, 0.325]} w={1.5} h={0.45} fg={COLORS.ink} />
      {[-0.55, -0.35, -0.15].map((x) => (
        <Ball key={x} r={0.05} at={[x, 0.46, 0.31]} color="#2ee37d" glow="#2ee37d" glowAmount={on * 2} />
      ))}
      {[-0.6, 0.6].map((x) => (
        <group key={x} position={[x, 0.6, 0]}>
          <Cyl r={0.07} h={0.16} at={[0, 0.06, 0]} color={COLORS.dark} />
          <Cyl r={0.04} h={1.1} at={[0, 0.62, 0]} color={COLORS.dark} />
        </group>
      ))}
      <Glow at={[0, 0, 0.6]} size={4.2} color={COLORS.flux} opacity={on * 0.12} />
    </group>
  </group>
);

/** Sensor di atas motor. */
export const Sensor: React.FC<{ scale?: number; on: number }> = ({ scale = 1, on }) => (
  <group position={[1.2, 1.78, 0]} scale={Math.max(0.001, scale)}>
    <Cyl r={0.2} h={0.26} color="#f4f8fb" />
    <Cyl r={0.21} h={0.07} at={[0, 0.05, 0]} color={COLORS.flux} glow={COLORS.flux} glowAmount={on * 2} />
    <Glow at={[0, 0.15, 0.2]} size={1.3} color={COLORS.flux} opacity={on * 0.35} />
  </group>
);

// ---------- Jalur data ----------

/** Pipa tipis yang tumbuh (draw 0..1) dengan titik data berjalan (flow). points harus konstanta modul. */
export const DataPath: React.FC<{
  points: V3[];
  draw: number;
  flow: number;
  packets?: number;
  color?: string;
  opacity?: number;
  thickness?: number;
}> = ({ points, draw, flow, packets = 3, color = COLORS.flux, opacity = 1, thickness = 0.06 }) => {
  const { curve, geometry } = useMemo(() => {
    const c = new CatmullRomCurve3(points.map((p) => new Vector3(...p)), false, "centripetal");
    return { curve: c, geometry: new TubeGeometry(c, 100, thickness, 8) };
  }, [points, thickness]);
  geometry.setDrawRange(0, Math.floor(draw * 100) * 8 * 6);
  if (draw <= 0 || opacity <= 0) return null;
  return (
    <group>
      <mesh geometry={geometry}>
        <meshBasicMaterial color={color} transparent opacity={0.55 * opacity} toneMapped={false} />
      </mesh>
      {Array.from({ length: packets }, (_, i) => {
        const t = flow - i / packets;
        const u = t % 1;
        if (t < 0 || u > draw) return null;
        return (
          <group key={i} position={curve.getPointAt(u)}>
            <mesh>
              <sphereGeometry args={[thickness * 2.8, 20, 14]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} transparent opacity={opacity} />
            </mesh>
            <Glow at={[0, 0, 0]} size={thickness * 20} color={color} opacity={0.8 * opacity} />
          </group>
        );
      })}
    </group>
  );
};

const CABLE: V3[] = [
  [1.2, 1.9, 0],
  [1.6, 2.85, 0.1],
  [2.7, 2.95, 0.4],
  [3.3, 2.3, 0.6],
];
export const Cable: React.FC<{ draw: number; flow: number }> = (props) => <DataPath points={CABLE} packets={2} {...props} />;

// ---------- Jaringan ----------

const Platform: React.FC<{ color: string }> = ({ color }) => (
  <>
    <Cyl r={1.6} h={0.28} at={[0, -0.14, 0]} color={COLORS.floor} seg={48} />
    <Cyl r={1.66} h={0.12} at={[0, -0.3, 0]} color={color} glow={color} glowAmount={0.8} seg={48} />
  </>
);

const Waves: React.FC<{ at: V3; phase: number; opacity: number }> = ({ at, phase, opacity }) => (
  <group position={at} rotation={FACE}>
    {[0, 1, 2].map((i) => {
      const t = (phase + i / 3) % 1;
      return (
        <mesh key={i} scale={0.3 + t * 1.3}>
          <torusGeometry args={[1, 0.035, 8, 48]} />
          <meshBasicMaterial color={COLORS.flux} transparent opacity={opacity * (1 - t)} toneMapped={false} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);

/** Menara 4G; online false = sinyal putus. */
export const Tower: React.FC<{ at: V3; online: boolean; phase: number }> = ({ at, online, phase }) => {
  const color = online ? COLORS.flux : COLORS.danger;
  const frame = { color: "#e8edf6", metal: 0.4 };
  return (
    <group position={at}>
      <Platform color={color} />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
          <Cyl r={0.05} h={3.1} at={[0.3, 1.5, 0.3]} rot={[-0.16, 0, 0.16]} {...frame} />
          {[0.5, 1.2, 1.9].map((y) => {
            const half = 0.53 - y * 0.16;
            return <Cyl key={y} r={0.03} h={half * 2} at={[0, y, half]} rot={[0, 0, Math.PI / 2]} {...frame} />;
          })}
          <Box size={[0.22, 0.7, 0.1]} at={[0, 2.95, 0.26]} color="#ffffff" />
        </group>
      ))}
      <Cyl r={0.05} h={0.9} at={[0, 3.3, 0]} {...frame} />
      <Ball r={0.11} at={[0, 3.8, 0]} color={color} glow={color} glowAmount={2.5} />
      {online && <Waves at={[0, 3.4, 0]} phase={phase} opacity={0.9} />}
      <Sign text="4G" at={[1.3, 0.1, 1.3]} rot={FACE} w={1.6} h={0.84} bg={online ? COLORS.fluxDeep : "#c22b2b"} />
      {!online && (
        <group position={[0.8, 2.1, 0.8]} rotation={FACE}>
          {[1, -1].map((s) => (
            <Box key={s} size={[1.7, 0.28, 0.2]} rot={[0, 0, (s * Math.PI) / 4]} color={COLORS.danger} glow={COLORS.danger} glowAmount={1} />
          ))}
        </group>
      )}
    </group>
  );
};

export const Router: React.FC<{ at: V3; online: boolean; phase: number }> = ({ at, online, phase }) => {
  const color = online ? COLORS.flux : COLORS.steel;
  return (
    <group position={at}>
      <Platform color={color} />
      <group rotation={FACE}>
        <Box size={[1.9, 0.5, 1.1]} at={[0, 0.5, 0]} r={0.14} color="#f4f8fb" />
        {[-0.6, -0.3, 0, 0.3].map((x) => (
          <Ball key={x} r={0.055} at={[x, 0.54, 0.56]} color={color} glow={color} glowAmount={online ? 2.2 : 0} />
        ))}
        {[-0.75, 0.75].map((x) => (
          <Cyl key={x} r={0.065} h={1.7} at={[x, 1.45, -0.35]} rot={[0, 0, -x * 0.22]} color={COLORS.dark} />
        ))}
      </group>
      {online && <Waves at={[0, 2.3, 0]} phase={phase} opacity={0.95} />}
      <Sign text="WiFi" at={[1.3, 0.1, 1.3]} rot={FACE} w={2} h={0.84} bg={online ? COLORS.fluxDeep : "#4a5673"} />
    </group>
  );
};

const PUFFS: [number, number, number, number][] = [
  [0, 0.35, 0, 1.25],
  [-1.25, -0.05, 0.1, 0.9],
  [1.3, 0, 0, 0.98],
  [-0.55, 0.1, 0.65, 0.85],
  [0.65, -0.05, 0.6, 0.9],
  [2.1, -0.35, 0, 0.58],
  [-2, -0.35, 0, 0.55],
];

export const Cloud: React.FC<{ at: V3; pulse: number }> = ({ at, pulse }) => (
  <group position={at} rotation={FACE} scale={1 + pulse * 0.06}>
    {PUFFS.map(([x, y, z, r]) => (
      <Ball key={x} r={r} at={[x, y, z]} color="#ffffff" rough={0.85} glow="#9fd8ff" glowAmount={0.2 + pulse * 0.25} />
    ))}
    <Glow at={[0, 0, -1.5]} size={10} color={COLORS.flux} opacity={0.25 + pulse * 0.35} />
  </group>
);
