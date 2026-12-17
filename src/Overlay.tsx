import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Color } from "three";
import { COLORS, COVER, FONT, LOGO, TITLE_FONT, WEB } from "./config";

/** light 0 = latar gelap (teks dan logo putih), 1 = latar terang (jadi hitam). */
export const Watermark: React.FC<{ light: number }> = ({ light }) => {
  const ink = new Color(COLORS.white).lerp(new Color(COLORS.ink), light).getStyle();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 150,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(LOGO.nocola)}
        style={{
          height: 64,
          filter: `brightness(${1 - light})`,
          opacity: 0.9,
          scale: 2,
          translate: "0.1px -1488.4px"
        }}
      />
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 36, color: ink, opacity: 0.9 }}>{WEB}</div>
    </div>
  );
};

/** Cover judul bergaya konten Nocola. Tampil penuh sejak frame 0 supaya bisa jadi thumbnail. */
export const TitleCover: React.FC = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [COVER.frames - COVER.fade, COVER.frames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (out <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${COLORS.coverTint}f2 0%, ${COLORS.coverTint}b3 30%, ${COLORS.coverTint}33 55%, transparent 72%)`,
        }}
      />
      <div style={{ position: "absolute", top: 262, left: 70, right: 70, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div
          style={{
            fontFamily: TITLE_FONT,
            fontSize: 100,
            whiteSpace: "pre-line",
            lineHeight: 0.98,
            color: COLORS.white,
            textTransform: "uppercase",
            textWrap: "balance",
            transform: "skewX(-6deg)",
            textShadow: "0 6px 0 rgba(0,40,60,.35), 0 12px 30px rgba(0,20,40,.45)",
          }}
        >
          {COVER.title}
        </div>
        <div style={{ marginTop: 34, transform: "rotate(-3deg)" }}>
          <span
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 54,
              letterSpacing: "0.09em",
              color: COLORS.white,
              textTransform: "uppercase",
              background: COLORS.coverCyan,
              padding: "6px 26px",
              lineHeight: 1.5,
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
            }}
          >
            {COVER.subtitle}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
