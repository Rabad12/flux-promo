import { AbsoluteFill, Easing, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, LOGO, TEXT } from "../config";
import { Factory } from "../three/factory";
import { Cable, FluxBox, Sensor } from "../three/flux";
import { mixShot, prog, Stage } from "../three/stage";
import { Cover, Sfx } from "../ui";

// Latar scene ini terang, jadi logo putih dibuat hitam.
const Logo = () => (
  <Img src={staticFile(LOGO.flux)} style={{ width: 640, height: 230, objectFit: "contain", filter: "brightness(0)" }} />
);

export const Scene08 = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  const pop = (from: number) => prog(frame, from, from + 14, Easing.out(Easing.back(1.5)));
  const show = (from: number) => ({ opacity: prog(frame, from, from + 8), transform: `translateY(${(1 - pop(from)) * 50}px)` });
  const line = prog(frame, 4, 20);
  const pulse = 1 + 0.025 * Math.sin(Math.max(0, frame - 40) * 0.22);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${COLORS.brandTop}, ${COLORS.brandBottom})` }}>
      <Stage
        shot={mixShot({ target: [0, 13.2, 0], dist: 76, az: 41, el: 29 }, { target: [0, 12.8, 0], dist: 72, az: 47, el: 29 }, prog(frame, 0, d, Easing.linear))}
        day={1}
      >
        <Factory day={1} travel={frame * 0.045} hero={{ spin: frame * 0.12 }} others={{ spin: frame * 0.12 }}>
          <Sensor on={1} />
          <FluxBox on={1} />
          <Cable draw={1} flow={frame / 26} />
        </Factory>
      </Stage>
      <AbsoluteFill style={{ top: 290, alignItems: "center", fontFamily: FONT, fontWeight: 800, color: COLORS.ink }}>
        <div style={show(2)}><Logo /></div>
        {/* Garis suhu yang sudah stabil menjadi garis bawah logo */}
        <div style={{ width: 640 * line, height: 12, borderRadius: 6, background: COLORS.flux, marginTop: 34 }} />
        <div style={{ ...show(12), fontSize: 46, fontWeight: 600, marginTop: 34 }}>{TEXT.tagline}</div>
        <div style={show(22)}>
          <div style={{ transform: `scale(${pulse})`, background: COLORS.ink, color: COLORS.white, fontSize: 62, padding: "36px 64px", borderRadius: 999, marginTop: 56, boxShadow: "0 24px 60px rgba(11,20,48,.28)" }}>
            {TEXT.cta}
          </div>
        </div>
        <div style={{ ...show(30), fontSize: 54, marginTop: 38, color: COLORS.fluxDeep }}>{TEXT.url}</div>
      </AbsoluteFill>
      <Cover color={COLORS.brandTop} opacity={1 - prog(frame, 0, 8)} />
      <Sfx name="blip" at={24} volume={0.7} />
    </AbsoluteFill>
  );
};
