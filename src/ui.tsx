import React from "react";
import { AbsoluteFill, Easing, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONT, SAFE, VOLUME } from "./config";
import { prog } from "./three/stage";

const gradient = (top: string, bottom: string) => `linear-gradient(180deg, ${top} 0%, ${bottom} 78%)`;

/** Latar malam yang bisa memudar ke siang. */
export const Sky: React.FC<{ day: number }> = ({ day }) => (
  <>
    <AbsoluteFill style={{ background: gradient(COLORS.nightTop, COLORS.nightBottom) }} />
    <AbsoluteFill style={{ background: gradient(COLORS.dayTop, COLORS.dayBottom), opacity: day }} />
  </>
);

/** Teks utama. Kata di antara *bintang* diberi warna accent. */
export const Caption: React.FC<{ text: string; accent: string; color?: string; from?: number; to?: number }> = ({
  text,
  accent,
  color = COLORS.white,
  from = 0,
  to = Infinity,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  let strong = false;
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        left: SAFE.left,
        right: SAFE.right,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 98,
        lineHeight: 1.12,
        letterSpacing: "-0.025em",
        textWrap: "balance",
        color,
      }}
    >
      {text.split(" ").map((raw, i) => {
        if (raw.startsWith("*")) strong = true;
        const isStrong = strong;
        if (raw.endsWith("*")) strong = false;
        const t = prog(frame, from + 2 + i * 2, from + 13 + i * 2, Easing.out(Easing.cubic));
        return (
          <React.Fragment key={i}>
            <span style={{ display: "inline-block", opacity: t, transform: `translateY(${(1 - t) * 36}px)`, color: isStrong ? accent : undefined }}>
              {raw.replaceAll("*", "")}
            </span>{" "}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Layar penutup warna polos untuk transisi; opacity 0..1. */
export const Cover: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) =>
  opacity > 0 ? <AbsoluteFill style={{ backgroundColor: color, opacity }} /> : null;

export const Sfx: React.FC<{ name: string; at?: number; frames?: number; volume?: number }> = ({
  name,
  at = 0,
  frames,
  volume = 1,
}) => (
  <Sequence from={Math.round(at)} durationInFrames={frames === undefined ? undefined : Math.max(1, Math.round(frames))} layout="none">
    <Html5Audio
      src={staticFile(`audio/sfx/${name}.wav`)}
      volume={(f) =>
        VOLUME.sfx *
        volume *
        (frames === undefined ? 1 : interpolate(f, [0, 5, Math.max(6, frames - 6), Math.max(7, frames)], [0, 1, 1, 0], { extrapolateRight: "clamp" }))
      }
    />
  </Sequence>
);
