import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TEXT } from "../config";
import { Factory, Technician } from "../three/factory";
import { Cable, FluxBox, HeatLine, Sensor } from "../three/flux";
import { FACE, mix, mixShot, prog, Shot, Stage, V3 } from "../three/stage";
import { Caption, Cover, Sfx, Sky } from "../ui";

const LINE: [number, number][] = [[0, 0.7], [0.1, 0.78], [0.22, 0.72], [0.38, 0.5], [0.58, 0.32], [0.8, 0.27], [1, 0.27]];
const START: Shot = { target: [0.5, 5.6, 0.2], dist: 50, el: 27 };
const END: Shot = { target: [0.5, 5.5, 0.2], dist: 45, el: 24 };
const FROM: V3 = [6.2, 0, 2.25];
const TO: V3 = [-0.75, 0, 2];

export const Scene07 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const arrive = d * 0.38;
  const walk = prog(frame, 0, arrive, Easing.out(Easing.sin));
  const turn = prog(frame, arrive - 6, arrive + 4);
  const fix = prog(frame, arrive, d * 0.85);
  const ok = fix > 0.55;
  return (
    <AbsoluteFill>
      <Sky day={0} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 62%, ${COLORS.flux}55, transparent 65%)`, opacity: fix }} />
      <Stage shot={mixShot(START, END, prog(frame, 0, d))} day={mix(0.05, 0.3, fix)}>
        <Factory
          day={0}
          travel={frame * 0.045}
          hero={{ heat: mix(0.7, 0, fix), spin: frame * 0.12, shake: (1 - fix) * 0.02, lamp: ok ? "ok" : "warn", lampOn: ok || frame % 14 < 8 }}
          others={{ spin: frame * 0.12 }}
        >
          <Sensor on={1} />
          <FluxBox on={1} />
          <Cable draw={1} flow={frame / 26} />
          <Technician
            at={[mix(FROM[0], TO[0], walk), 0, mix(FROM[2], TO[2], walk)]}
            facing={mix(-Math.PI / 2, -Math.PI, turn)}
            walk={walk * 20}
            work={prog(frame, arrive, arrive + 10)}
          />
          <group position={[-0.6, 4.4, -0.6]} rotation={FACE}>
            <HeatLine points={LINE} progress={prog(frame, 2, d * 0.88, Easing.linear)} limit={0.72} size={[7, 3]} labelAt={0.88} />
          </group>
        </Factory>
      </Stage>
      <Caption text={TEXT.s7} accent={COLORS.flux} />
      <Cover color={COLORS.nightTop} opacity={1 - prog(frame, 0, 7)} />
      <Cover color={COLORS.brandTop} opacity={prog(frame, d - 8, d - 1)} />
      <Sfx name="hum" frames={d} volume={0.35} />
      <Sfx name="success" at={d * 0.62} volume={0.8} />
    </AbsoluteFill>
  );
};
