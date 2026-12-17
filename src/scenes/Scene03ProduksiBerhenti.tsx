import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TEXT } from "../config";
import { Factory, Smoke } from "../three/factory";
import { mix, mixShot, prog, Shot, Stage } from "../three/stage";
import { Caption, Cover, Sfx, Sky } from "../ui";

export const MORNING: Shot = { target: [0, 4.4, 0], dist: 62, el: 30 };
const START: Shot = { target: [0.3, 4.2, 0], dist: 50, el: 26 };

/** Posisi ban berjalan saat berhenti; scene 4 mulai mundur dari sini. */
export const STOPPED_TRAVEL = 8.4;

export const Scene03 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const day = prog(frame, 0, d * 0.5);
  // Melambat lalu berhenti total
  const slow = 1 - (1 - Math.min(1, frame / (d * 0.45))) ** 2;
  return (
    <AbsoluteFill>
      <Sky day={day} />
      <Stage shot={mixShot(START, MORNING, prog(frame, 0, d * 0.8))} day={day}>
        <Factory
          day={day}
          travel={STOPPED_TRAVEL - 1.2 + slow * 1.2}
          clock="07:00"
          hero={{ heat: mix(0.85, 0.12, prog(frame, 0, d * 0.7)), spin: slow * 3, lamp: "alarm" }}
          others={{ spin: slow * 2.4, lamp: "off" }}
        >
          <Smoke frame={frame + 60} amount={mix(1, 0.6, day)} />
        </Factory>
      </Stage>
      <Caption text={TEXT.s3} accent={day > 0.4 ? "#d3221f" : "#ff6b5e"} color={day > 0.4 ? COLORS.ink : COLORS.white} />
      <Cover color="#000" opacity={1 - prog(frame, 0, 8)} />
      <Sfx name="power-down" volume={1} />
    </AbsoluteFill>
  );
};
