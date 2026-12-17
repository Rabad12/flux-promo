import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TEXT } from "../config";
import { Glow } from "../three/basics";
import { HeatLine } from "../three/flux";
import { Phone } from "../three/screens";
import { FACE, mix, prog, Stage } from "../three/stage";
import { Caption, Cover, Sfx, Sky } from "../ui";

const LINE: [number, number][] = [[0, 0.3], [0.2, 0.37], [0.35, 0.34], [0.55, 0.5], [0.75, 0.68], [1, 0.95]];

export const Scene06 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const hit = d * 0.3;
  const rise = prog(frame, 0, hit, Easing.in(Easing.quad));
  const enter = prog(frame, hit - 6, hit + 12, Easing.out(Easing.back(1.3)));
  const ringing = frame > hit + 8 && (frame - hit - 8) % 24 < 13 && frame < d - 14;
  const buzz = ringing ? Math.sin(frame * 2.6) * 0.07 : 0;
  const leave = prog(frame, d - 9, d);
  return (
    <AbsoluteFill>
      <Sky day={0} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 58%, ${COLORS.danger}66, transparent 62%)`, opacity: enter * (0.6 + 0.4 * Math.sin(frame * 0.35)) }} />
      <Stage shot={{ target: [0, 0, 0], dist: 46, el: 12 }} day={0.4}>
        <group rotation={FACE}>
          <group position={[-0.15, mix(-4.2, -2.4, enter), -3]} scale={mix(1.06, 0.95, enter)}>
            <HeatLine points={LINE} progress={rise} limit={0.74} size={[8.4, 5]} thickness={0.13} />
          </group>
          <group position={[buzz, mix(-13, -4.1, enter) - leave * 2, 2]} rotation={[-0.1, -0.2 + buzz * 0.5, buzz]} scale={mix(1.15, 0.4, leave)}>
            <Glow at={[0, 0, -1]} size={14} color={COLORS.danger} opacity={0.35 * enter} />
            <Phone at={[0, 0, 0]} notif={prog(frame, hit + 8, hit + 18, Easing.out(Easing.back(1.4)))} />
          </group>
        </group>
      </Stage>
      <Caption text={TEXT.s6} accent="#ff6b5e" />
      <Cover color={COLORS.nightTop} opacity={leave} />
      <Sfx name="notif" at={hit + 8} />
      <Sfx name="buzz" at={hit + 9} volume={0.7} />
      <Sfx name="buzz" at={hit + 33} volume={0.5} />
    </AbsoluteFill>
  );
};
