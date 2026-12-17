import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TEXT } from "../config";
import { Factory, Smoke } from "../three/factory";
import { HeatLine } from "../three/flux";
import { FACE, mixShot, prog, Shot, Stage } from "../three/stage";
import { Caption, Cover, Sfx, Sky } from "../ui";
import { CLOSE } from "./Scene01JamDuaPagi";

const LINE: [number, number][] = [
  [0, 0.18], [0.12, 0.21], [0.25, 0.17], [0.4, 0.3], [0.55, 0.38], [0.7, 0.58], [0.85, 0.8], [1, 0.99],
];
const END: Shot = { target: [0.3, 4.9, 0], dist: 40, el: 24 };

export const Scene02 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const rise = prog(frame, 6, d * 0.9, Easing.in(Easing.quad));
  const heat = 0.45 + rise * 0.55;
  return (
    <AbsoluteFill>
      <Sky day={0} />
      <Stage shot={mixShot(CLOSE, END, prog(frame, 0, d * 0.6))} day={0}>
        <Factory
          day={0}
          travel={(90 + frame) * 0.045}
          clock="02:00"
          hero={{ heat, spin: frame * 0.16, shake: rise * 0.035, lamp: "alarm", lampOn: frame % 14 < 8 }}
          others={{ spin: frame * 0.12 }}
        >
          <Smoke frame={frame} amount={rise} />
          <group position={[-0.6, 4.3, -0.6]} rotation={FACE} scale={Math.max(0.001, prog(frame, 0, 12))}>
            <HeatLine points={LINE} progress={rise} limit={0.72} size={[7.4, 3.5]} />
          </group>
        </Factory>
      </Stage>
      <Caption text={TEXT.s2} accent="#ff6b5e" />
      <Cover color="#000" opacity={prog(frame, d - 7, d - 1)} />
      <Sfx name="hum-rise" frames={d} volume={0.75} />
      {Array.from({ length: Math.floor(d / 15) }, (_, i) => (
        <Sfx key={i} name="tick" at={i * 15} volume={0.5} />
      ))}
    </AbsoluteFill>
  );
};
