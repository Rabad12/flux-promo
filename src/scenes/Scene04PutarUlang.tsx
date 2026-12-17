import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TEXT } from "../config";
import { Factory } from "../three/factory";
import { Cable, FluxBox, Sensor } from "../three/flux";
import { mix, mixShot, prog, Shot, Stage } from "../three/stage";
import { Caption, Sfx, Sky } from "../ui";
import { MORNING, STOPPED_TRAVEL } from "./Scene03ProduksiBerhenti";

/** Dipakai lagi sebagai awal scene 5. */
export const ON_FLUXBOX: Shot = { target: [2.1, 5.4, 0], dist: 38, el: 24 };

const clockText = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(Math.floor(minutes % 60)).padStart(2, "0")}`;

export const Scene04 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const back = prog(frame, 0, d * 0.4);
  const day = 1 - back;
  const pop = prog(frame, d * 0.42, d * 0.62, Easing.out(Easing.back(1.8)));
  const on = prog(frame, d * 0.6, d * 0.75);
  const rewinding = back < 1;
  return (
    <AbsoluteFill>
      <Sky day={day} />
      <Stage shot={mixShot(MORNING, ON_FLUXBOX, prog(frame, d * 0.2, d * 0.85))} day={day}>
        <Factory
          day={day}
          travel={STOPPED_TRAVEL - back * 8.4}
          clock={clockText(mix(420, 120, back))}
          hero={{ heat: mix(0.12, 0.3, back), spin: -back * 12 + Math.max(0, frame - d * 0.4) * 0.12, lamp: rewinding ? "off" : "ok" }}
          others={{ spin: -back * 10 + Math.max(0, frame - d * 0.4) * 0.12, lamp: rewinding ? "off" : "ok" }}
        >
          <Sensor scale={pop} on={on} />
          <FluxBox scale={pop} on={on} />
          <Cable draw={prog(frame, d * 0.58, d * 0.8)} flow={0} />
        </Factory>
      </Stage>
      {rewinding && (
        <AbsoluteFill
          style={{
            background: "repeating-linear-gradient(0deg, rgba(255,255,255,.16) 0 3px, transparent 3px 15px)",
            backgroundPositionY: frame * 23,
            opacity: 0.75,
          }}
        >
          <svg viewBox="0 0 200 100" width={330} style={{ position: "absolute", left: 375, top: 1430, opacity: frame % 8 < 5 ? 1 : 0.45 }}>
            <path d="M95 8v84L15 50zM180 8v84L100 50z" fill={day > 0.5 ? COLORS.ink : COLORS.white} />
          </svg>
        </AbsoluteFill>
      )}
      <Caption text={TEXT.s4} accent={day > 0.5 ? COLORS.fluxDeep : COLORS.flux} color={day > 0.5 ? COLORS.ink : COLORS.white} />
      <Sfx name="rewind" volume={0.8} />
      <Sfx name="power-up" at={d * 0.5} />
    </AbsoluteFill>
  );
};
