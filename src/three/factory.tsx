import React from "react";
import { Color, Shape } from "three";
import { COLORS, FONT } from "../config";
import { Ball, Box, Cyl, Glow, Mat } from "./basics";
import { mix, useCanvasTexture, V3 } from "./stage";

// ---------- Mesin ----------

const gearShape = (() => {
  const shape = new Shape();
  const teeth = 10;
  for (let i = 0; i <= teeth * 4; i++) {
    const r = i % 4 < 2 ? 0.46 : 0.34;
    const a = (i / (teeth * 4)) * Math.PI * 2;
    if (i === 0) shape.moveTo(r, 0);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return shape;
})();

export type Lamp = "ok" | "warn" | "alarm" | "off";
export type MachineState = {
  /** 0 = dingin, 1 = kepanasan */
  heat?: number;
  /** sudut putar roda gigi dan kipas */
  spin?: number;
  lamp?: Lamp;
  lampOn?: boolean;
  shake?: number;
};

const LAMPS: [Lamp, string][] = [
  ["ok", "#2ee37d"],
  ["warn", COLORS.warn],
  ["alarm", COLORS.danger],
];

const StackLight: React.FC<{ lamp: Lamp; on: boolean }> = ({ lamp, on }) => (
  <group position={[-1, 2.55, -0.4]}>
    <Cyl r={0.05} h={0.4} at={[0, 0.2, 0]} color={COLORS.steel} metal={0.7} />
    {LAMPS.map(([name, color], i) => {
      const lit = lamp === name && on;
      return (
        <group key={name} position={[0, 0.52 + i * 0.27, 0]}>
          <Cyl r={0.15} h={0.24} color={lit ? color : "#4a546b"} glow={color} glowAmount={lit ? 2.4 : 0.04} />
          {lit && <Glow at={[0, 0, 0]} size={2} color={color} opacity={0.75} />}
        </group>
      );
    })}
    <Cyl r={0.16} h={0.06} at={[0, 1.22, 0]} color={COLORS.dark} />
  </group>
);

const Machine: React.FC<{ at?: V3; state?: MachineState }> = ({ at = [0, 0, 0], state = {} }) => {
  const { heat = 0, spin = 0, lamp = "ok", lampOn = true, shake = 0 } = state;
  const off = lamp === "off";
  const body = new Color(COLORS.machine).lerp(new Color("#ff7a5c"), heat * 0.45);
  const motor = new Color("#5d6f96").lerp(new Color("#ff3b20"), heat);
  const jitter = Math.sin(spin * 13) * shake;
  return (
    <group position={[at[0] + jitter, at[1], at[2] + jitter * 0.6]}>
      <Box size={[3.5, 0.35, 2.3]} at={[0.1, 0.18, 0]} color={COLORS.dark} rough={0.7} />
      <Box size={[2.1, 2.2, 1.8]} at={[-0.45, 1.45, 0]} r={0.16} color={body} rough={0.35} glow="#ff2a10" glowAmount={heat * 0.22} />
      <Box size={[2.14, 0.22, 1.84]} at={[-0.45, 2.2, 0]} r={0.05} color="#3f62c9" />

      {/* Jendela dengan roda gigi berputar */}
      <Box size={[1.2, 1.1, 0.1]} at={[-0.78, 1.42, 0.9]} r={0.05} color="#141b2e" rough={0.25} glow={heat > 0.4 ? "#ff3a1a" : "#2d5cff"} glowAmount={off ? 0 : 0.25} />
      <group position={[-0.78, 1.42, 0.97]} rotation={[0, 0, spin]}>
        <mesh castShadow>
          <extrudeGeometry args={[gearShape, { depth: 0.08, bevelEnabled: false }]} />
          <Mat color="#c5cede" metal={0.75} rough={0.3} />
        </mesh>
        <Cyl r={0.12} h={0.16} rot={[Math.PI / 2, 0, 0]} at={[0, 0, 0.08]} color="#3f62c9" />
      </group>

      {/* Panel kontrol */}
      <Box size={[0.46, 0.7, 0.14]} at={[0.24, 1.5, 0.92]} color={COLORS.dark} />
      <Box size={[0.34, 0.3, 0.05]} at={[0.24, 1.64, 1]} r={0.02} color="#0b1020" glow={heat > 0.6 ? COLORS.danger : "#5fa8ff"} glowAmount={off ? 0 : 1.2} />
      <Ball r={0.06} at={[0.14, 1.32, 1]} color="#2ee37d" />
      <Ball r={0.06} at={[0.34, 1.32, 1]} color={COLORS.danger} />

      {/* Motor bersirip: bagian yang kepanasan */}
      <group position={[1.2, 1.1, 0]}>
        <Box size={[1, 0.3, 1]} at={[0, -0.6, 0]} color={COLORS.steel} metal={0.4} />
        <Cyl r={0.5} h={1.15} rot={[0, 0, Math.PI / 2]} color={motor} metal={0.35} rough={0.4} glow="#ff2a08" glowAmount={heat * 1.5} />
        {[-0.4, -0.2, 0, 0.2, 0.4].map((x) => (
          <Cyl key={x} r={0.62} h={0.07} at={[x, 0, 0]} rot={[0, 0, Math.PI / 2]} color={motor} metal={0.35} rough={0.4} glow="#ff2a08" glowAmount={heat * 1.1} />
        ))}
        <group position={[0.6, 0, 0]} rotation={[spin * 1.7, 0, 0]}>
          <Cyl r={0.18} h={0.12} rot={[0, 0, Math.PI / 2]} color={COLORS.dark} />
          {[0, 1, 2, 3].map((i) => (
            <group key={i} rotation={[(i * Math.PI) / 2, 0, 0]}>
              <Box size={[0.05, 0.36, 0.16]} at={[0.02, 0.26, 0]} r={0.02} rot={[0, 0.5, 0]} color="#c5cede" metal={0.5} />
            </group>
          ))}
        </group>
      </group>

      {/* Pipa buang */}
      <Cyl r={0.17} h={0.9} at={[0.2, 2.9, -0.45]} color={COLORS.steel} metal={0.6} rough={0.35} />
      <Cyl r={0.22} h={0.1} at={[0.2, 3.36, -0.45]} color={COLORS.dark} />
      <StackLight lamp={lamp} on={lampOn} />

      {heat > 0.02 && (
        <>
          <Glow at={[1.3, 1.2, 0.9]} size={5.5 * heat + 1} color="#ff3a14" opacity={heat * 0.7} />
          <pointLight position={[2, 1.6, 1.8]} color="#ff4a1c" intensity={heat * 28} distance={9} />
        </>
      )}
    </group>
  );
};

export const Smoke: React.FC<{ frame: number; amount: number }> = ({ frame, amount }) => (
  <group position={[0.2, 3.4, -0.45]}>
    {Array.from({ length: 9 }, (_, i) => {
      const life = (frame / 62 + i / 9) % 1;
      return (
        <mesh
          key={i}
          position={[Math.sin(i * 2.4 + life * 3) * 0.3 * life + life * 0.5, life * 2.8, Math.cos(i * 1.7) * 0.25 * life]}
          scale={0.14 + life * 0.5}
        >
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#aab4c8" transparent opacity={amount * 0.42 * (1 - life) * Math.min(1, life * 6)} depthWrite={false} roughness={1} />
        </mesh>
      );
    })}
  </group>
);

// ---------- Bangunan ----------

const Window: React.FC<{ at: V3; rot?: V3; day: number }> = ({ at, rot, day }) => (
  <group position={at} rotation={rot}>
    <Box size={[2.5, 1.9, 0.12]} color={COLORS.dark} />
    {[-0.58, 0.58].map((x) => (
      <mesh key={x} position={[x, 0, 0.08]}>
        <planeGeometry args={[1, 1.55]} />
        <meshBasicMaterial color={new Color("#5f7fd6").lerp(new Color("#ffd9a0"), day)} toneMapped={false} />
      </mesh>
    ))}
  </group>
);

const WallClock: React.FC<{ time: string; at: V3 }> = ({ time, at }) => {
  const texture = useCanvasTexture(640, 280, (ctx) => {
    ctx.fillStyle = "#0a1022";
    ctx.fillRect(0, 0, 640, 280);
    ctx.fillStyle = "#ffe3b0";
    ctx.font = `800 210px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(time, 320, 152);
  });
  return (
    <group position={at}>
      <Box size={[4.5, 2.1, 0.25]} r={0.12} color={COLORS.dark} />
      <mesh position={[0, 0, 0.14]}>
        <planeGeometry args={[4.15, 1.8]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <Glow at={[0, 0, 0.5]} size={7} color="#ffcf86" opacity={0.22} />
    </group>
  );
};

const Conveyor: React.FC<{ travel: number }> = ({ travel }) => (
  <group position={[0, 0, 3.6]}>
    <Box size={[14, 0.28, 1.5]} at={[0, 0.95, 0]} color="#303a54" rough={0.8} />
    {[-0.8, 0.8].map((z) => (
      <Box key={z} size={[14, 0.2, 0.12]} at={[0, 1.08, z]} color={COLORS.warn} />
    ))}
    {[-6, -3, 0, 3, 6].map((x) => (
      <Box key={x} size={[0.22, 0.9, 1.3]} at={[x, 0.45, 0]} color={COLORS.steel} metal={0.4} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => {
      const x = ((((i * 2.8 + travel) % 14) + 14) % 14) - 7;
      return (
        <group key={i} position={[x, 1.47, 0]} scale={Math.max(0.001, Math.min(1, (7 - Math.abs(x)) * 2))}>
          <Box size={[0.95, 0.75, 0.95]} color="#d69d5e" rough={0.85} />
          <Box size={[0.97, 0.77, 0.2]} color="#f0cf9c" rough={0.8} />
        </group>
      );
    })}
  </group>
);

const FloorLine: React.FC<{ at: V3; size: [number, number] }> = ({ at, size }) => (
  <mesh position={at} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={size} />
    <meshStandardMaterial color={COLORS.warn} roughness={0.8} />
  </mesh>
);

export const Factory: React.FC<{
  day: number;
  hero: MachineState;
  others?: MachineState;
  /** jarak tempuh ban berjalan */
  travel: number;
  clock?: string;
  children?: React.ReactNode;
}> = ({ day, hero, others, travel, clock, children }) => (
  <group>
    <Box size={[15, 0.6, 15]} at={[0, -0.3, 0]} r={0.2} color={COLORS.floor} rough={0.85} />
    <Box size={[15.6, 0.5, 15.6]} at={[0, -0.8, 0]} r={0.2} color={COLORS.dark} rough={0.9} />
    <Box size={[0.35, 6, 15]} at={[-7.3, 3, 0]} color={COLORS.wall} rough={0.9} />
    <Box size={[15, 6, 0.35]} at={[0, 3, -7.3]} color={COLORS.wall} rough={0.9} />
    <Window at={[1.6, 3.6, -7.08]} day={day} />
    <Window at={[5.6, 3.6, -7.08]} day={day} />
    <Window at={[-7.08, 3.6, 4.6]} rot={[0, Math.PI / 2, 0]} day={day} />
    <Window at={[-7.08, 3.6, -4.4]} rot={[0, Math.PI / 2, 0]} day={day} />
    {clock && <WallClock time={clock} at={[-3.7, 3.9, -7]} />}
    <FloorLine at={[1.05, 0.012, -1.9]} size={[7.4, 0.12]} />
    <FloorLine at={[1.05, 0.012, 2]} size={[7.4, 0.12]} />
    <FloorLine at={[-2.6, 0.012, 0.05]} size={[0.12, 4]} />
    <FloorLine at={[4.7, 0.012, 0.05]} size={[0.12, 4]} />
    <Machine at={[-4.9, 0, -0.4]} state={others} />
    <Machine at={[0.3, 0, -4.9]} state={others} />
    <Machine at={[5, 0, -4.9]} state={others} />
    <Machine state={hero} />
    <Conveyor travel={travel} />
    {children}
  </group>
);

// ---------- Teknisi ----------

const Leg = () => (
  <>
    <mesh position={[0, -0.42, 0]} castShadow>
      <capsuleGeometry args={[0.15, 0.55, 6, 14]} />
      <Mat color="#2b3a66" rough={0.8} />
    </mesh>
    <Box size={[0.27, 0.18, 0.44]} at={[0, -0.84, 0.07]} r={0.07} color="#151b2b" />
  </>
);

const Arm = () => (
  <>
    <mesh position={[0, -0.32, 0]} castShadow>
      <capsuleGeometry args={[0.115, 0.48, 6, 14]} />
      <Mat color="#2f4a8f" rough={0.8} />
    </mesh>
    <Ball r={0.13} at={[0, -0.68, 0]} color="#c98e62" />
  </>
);

/** walk = fase langkah, work 0..1 = tangan terangkat ke mesin. */
export const Technician: React.FC<{ at: V3; facing: number; walk: number; work: number }> = ({ at, facing, walk, work }) => {
  const swing = Math.sin(walk) * 0.6 * (1 - work);
  const bob = Math.abs(Math.sin(walk)) * 0.06 * (1 - work);
  return (
    <group position={[at[0], at[1] + bob, at[2]]} rotation={[0, facing, 0]} scale={1.25}>
      <group position={[-0.19, 0.93, 0]} rotation={[swing, 0, 0]}><Leg /></group>
      <group position={[0.19, 0.93, 0]} rotation={[-swing, 0, 0]}><Leg /></group>
      <Box size={[0.78, 0.92, 0.46]} at={[0, 1.35, 0]} r={0.18} color="#ff8a1f" rough={0.7} />
      <Box size={[0.8, 0.1, 0.48]} at={[0, 1.28, 0]} r={0.04} color="#f6ffb0" glow="#e8ff7a" glowAmount={0.35} />
      {[-0.2, 0.2].map((x) => (
        <Box key={x} size={[0.1, 0.5, 0.48]} at={[x, 1.55, 0]} r={0.04} color="#f6ffb0" glow="#e8ff7a" glowAmount={0.35} />
      ))}
      <group position={[-0.5, 1.7, 0]} rotation={[mix(-swing, -1.35, work), 0, 0]}><Arm /></group>
      <group position={[0.5, 1.7, 0]} rotation={[mix(swing, -1.15, work), 0, 0]}><Arm /></group>
      <Ball r={0.3} at={[0, 2.12, 0]} color="#c98e62" rough={0.7} />
      <mesh position={[0, 2.2, 0]} castShadow>
        <sphereGeometry args={[0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Mat color="#ffffff" rough={0.3} />
      </mesh>
      <Cyl r={0.42} h={0.05} at={[0, 2.21, 0.05]} color="#ffffff" rough={0.3} />
      <Box size={[0.1, 0.06, 0.6]} at={[0, 2.55, 0]} r={0.02} color={COLORS.flux} />
    </group>
  );
};
