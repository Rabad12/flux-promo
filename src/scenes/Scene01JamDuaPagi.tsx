import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COVER, TEXT } from "../config";
import { Factory } from "../three/factory";
import { mixShot, prog, Shot, Stage } from "../three/stage";
import { Caption, Sfx, Sky } from "../ui";

const WIDE: Shot = { target: [0, 4.2, 0], dist: 72, el: 28 };
/** Dipakai lagi sebagai awal scene 2 supaya kameranya menyambung. */
export const CLOSE: Shot = { target: [0.4, 4.2, 0], dist: 48, el: 27 };

export const Scene01 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const heat = prog(frame, d * 0.3, d) * 0.45;
  return (
    <AbsoluteFill>
      <Sky day={0} />
      <Stage shot={mixShot(WIDE, CLOSE, prog(frame, 0, d))} day={0}>
        <Factory
          day={0}
          travel={frame * 0.045}
          clock="02:00"
          hero={{ heat, spin: frame * 0.12, lamp: heat > 0.2 ? "warn" : "ok" }}
          others={{ spin: frame * 0.12 }}
        />
      </Stage>
      <Caption text={TEXT.s1} accent="#ff6b5e" from={COVER.frames} />
      <Sfx name="hum" frames={d} volume={0.5} />
    </AbsoluteFill>
  );
};
