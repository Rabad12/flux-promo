import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TEXT } from "../config";
import { Factory } from "../three/factory";
import { Cable, Cloud, DataPath, FluxBox, FLUXBOX_AT, Router, Sensor, Tower } from "../three/flux";
import { Dashboard } from "../three/screens";
import { mixShot, prog, right, Shot, Stage, V3 } from "../three/stage";
import { Caption, Sfx, Sky } from "../ui";
import { ON_FLUXBOX } from "./Scene04PutarUlang";

const [bx, , bz] = FLUXBOX_AT;
const TOWER = right([bx, 0, bz], -3.5, 7);
const ROUTER = right([bx, 0, bz], 3.5, 7);
const CLOUD: V3 = [bx, 15, bz];
const DASH: V3 = [bx, 27, bz];

const VIA_4G: V3[] = [[bx, 3.8, bz], right([bx, 0, bz], -1.6, 5.6), right([bx, 0, bz], -3.5, 10.9), right([bx, 0, bz], -2, 13.6), [bx, 14.8, bz]];
const VIA_WIFI: V3[] = [[bx, 3.8, bz], right([bx, 0, bz], 1.6, 5.6), right([bx, 0, bz], 3.5, 9.6), right([bx, 0, bz], 2, 13.2), [bx, 14.8, bz]];
const TO_DASH: V3[] = [[bx, 16.4, bz], right([bx, 0, bz], 0.9, 18.6), right([bx, 0, bz], -0.7, 20.6), [bx, 22.6, bz]];

const NETWORK: Shot = { target: [bx, 10.9, bz], dist: 68, el: 20 };
const SCREEN: Shot = { target: [bx, 28.4, bz], dist: 42, el: 20 };

export const Scene05 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const a = d / 3;
  const b = (d * 2) / 3;
  const move = Math.min(22, a * 0.4);
  const lostAt = a + (b - a) * 0.5;
  const online4g = frame < lostAt;
  const toNetwork = prog(frame, a - move * 0.5, a + move * 0.5);
  const toScreen = prog(frame, b - move * 0.5, b + move * 0.5);
  const shot = toScreen > 0 ? mixShot(NETWORK, SCREEN, toScreen) : mixShot(ON_FLUXBOX, NETWORK, toNetwork);
  const wifi = prog(frame, lostAt + 4, lostAt + 14);
  return (
    <AbsoluteFill>
      <Sky day={0} />
      <Stage shot={shot} day={0.12}>
        <Factory day={0} travel={frame * 0.045} clock="02:00" hero={{ heat: 0.35, spin: frame * 0.12 }} others={{ spin: frame * 0.12 }}>
          <Sensor on={0.7 + 0.3 * Math.sin(frame * 0.4)} />
          <FluxBox on={1} />
          <Cable draw={1} flow={frame / 26} />
        </Factory>
        {/* Baru muncul saat kamera naik, supaya tidak mengganggu teks */}
        <group visible={toNetwork > 0.35}>
        <Tower at={TOWER} online={online4g} phase={frame / 34} />
        <Router at={ROUTER} online={!online4g && wifi > 0.5} phase={frame / 34} />
        <Cloud at={CLOUD} pulse={Math.max(0, Math.sin(frame * 0.3)) * (frame > a ? 1 : 0)} />
        </group>
        <DataPath points={VIA_4G} draw={prog(frame, a - 8, a + 8)} flow={Math.max(0, frame - a) / 30} color={online4g ? COLORS.flux : COLORS.danger} opacity={online4g ? 1 : 0.35} packets={online4g ? 3 : 0} thickness={0.09} />
        <DataPath points={VIA_WIFI} draw={wifi} flow={Math.max(0, frame - lostAt - 6) / 26} thickness={0.09} />
        <DataPath points={TO_DASH} draw={prog(frame, b - 10, b + 4)} flow={Math.max(0, frame - b + 8) / 26} thickness={0.09} />
        <group visible={toScreen > 0.15}>
        <Dashboard at={DASH} draw={prog(frame, b + 3, d - 6, Easing.out(Easing.quad))} />
        </group>
      </Stage>
      <Caption text={TEXT.s5a} accent={COLORS.flux} to={a} />
      <Caption text={TEXT.s5b} accent={COLORS.flux} from={Math.round(a)} to={b} />
      <Caption text={TEXT.s5c} accent={COLORS.flux} from={Math.round(b)} />
      {[6, 22, 38].map((at) => <Sfx key={at} name="blip" at={at} volume={0.6} />)}
      <Sfx name="signal-lost" at={lostAt} volume={0.6} />
      <Sfx name="signal-ok" at={lostAt + 14} volume={0.7} />
      <Sfx name="chart" at={b + 6} volume={0.6} />
    </AbsoluteFill>
  );
};
