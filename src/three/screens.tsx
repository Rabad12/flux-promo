import React from "react";
import { COLORS, FONT, TEXT } from "../config";
import { Box, Glow } from "./basics";
import { FACE, mix, useCanvasTexture, V3 } from "./stage";

const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) => {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
};

const CHART = [0.3, 0.34, 0.28, 0.36, 0.33, 0.42, 0.4, 0.5, 0.55, 0.63, 0.7];

/** Dashboard contoh. Bukan tampilan asli dan tanpa angka, jadi selalu berlabel "ilustrasi". */
export const Dashboard: React.FC<{ at: V3; draw: number }> = ({ at, draw }) => {
  const texture = useCanvasTexture(1200, 1200, (ctx) => {
    roundRect(ctx, 0, 0, 1200, 1200, 0, "#e6edf5");
    roundRect(ctx, 0, 0, 1200, 150, 0, COLORS.ink);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = `800 64px ${FONT}`;
    ctx.fillText("fluxDashboard", 56, 80);
    roundRect(ctx, 880, 38, 264, 76, 38, COLORS.warn);
    ctx.fillStyle = COLORS.ink;
    ctx.font = `800 42px ${FONT}`;
    ctx.textAlign = "center";
    ctx.fillText(TEXT.illustration, 1012, 78);

    ctx.textAlign = "left";
    roundRect(ctx, 48, 198, 1104, 560, 36, "#ffffff");
    ctx.fillStyle = COLORS.ink;
    ctx.font = `800 52px ${FONT}`;
    ctx.fillText("Suhu mesin", 92, 262);
    const X = (i: number) => 100 + (i / (CHART.length - 1)) * 1000;
    const Y = (v: number) => 720 - v * 460;
    ctx.strokeStyle = COLORS.danger;
    ctx.lineWidth = 7;
    ctx.setLineDash([28, 18]);
    ctx.beginPath();
    ctx.moveTo(100, Y(0.82));
    ctx.lineTo(1100, Y(0.82));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.beginPath();
    ctx.rect(48, 198, 52 + draw * 1030, 560);
    ctx.clip();
    ctx.beginPath();
    CHART.forEach((v, i) => {
      if (i === 0) return ctx.moveTo(X(0), Y(v));
      const mid = (X(i - 1) + X(i)) / 2;
      ctx.bezierCurveTo(mid, Y(CHART[i - 1]), mid, Y(v), X(i), Y(v));
    });
    ctx.strokeStyle = COLORS.flux;
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.lineTo(1100, 730);
    ctx.lineTo(100, 730);
    ctx.fillStyle = "rgba(22,211,180,.18)";
    ctx.fill();
    ctx.restore();

    ["Mesin 1", "Mesin 2", "Mesin 3"].forEach((name, i) => {
      const show = Math.min(1, Math.max(0, draw * 4 - 0.4 - i * 0.6));
      const x = 48 + i * 376;
      const y = 800 + (1 - show) * 60;
      ctx.globalAlpha = show;
      roundRect(ctx, x, y, 352, 350, 36, "#ffffff");
      ctx.fillStyle = i === 1 ? COLORS.warn : "#22c873";
      ctx.beginPath();
      ctx.arc(x + 176, y + 108, 56, 0, 7);
      ctx.fill();
      ctx.textAlign = "center";
      ctx.fillStyle = COLORS.ink;
      ctx.font = `800 54px ${FONT}`;
      ctx.fillText(name, x + 176, y + 222);
      ctx.font = `600 46px ${FONT}`;
      ctx.fillStyle = "#54607a";
      ctx.fillText(i === 1 ? "Hangat" : "Normal", x + 176, y + 288);
      ctx.globalAlpha = 1;
    });
  });
  return (
    <group position={at} rotation={FACE}>
      <group rotation={[-0.3, 0, 0]}>
        <Glow at={[0, 0, -1]} size={17} color={COLORS.flux} opacity={0.4} />
        <Box size={[8, 8, 0.5]} r={0.24} color={COLORS.dark} rough={0.35} metal={0.4} />
        <mesh position={[0, 0, 0.26]}>
          <planeGeometry args={[7.5, 7.5]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

/** HP generik dengan satu notifikasi; notif 0..1 = notifikasi masuk. */
export const Phone: React.FC<{ at: V3; rot?: V3; scale?: number; notif: number }> = ({ at, rot, scale = 1, notif }) => {
  const texture = useCanvasTexture(600, 1200, (ctx) => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, 600, 1200, 74);
    ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 0, 1200);
    g.addColorStop(0, "#1b3068");
    g.addColorStop(1, "#0a6a66");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 600, 1200);
    ctx.restore();
    roundRect(ctx, 215, 30, 170, 44, 22, "#05080f");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff";
    ctx.font = `800 170px ${FONT}`;
    ctx.fillText("02:00", 300, 260);

    const y = mix(330, 440, notif);
    ctx.globalAlpha = Math.min(1, notif * 1.5);
    roundRect(ctx, 28, y, 544, 322, 48, "#ffffff");
    roundRect(ctx, 60, y + 36, 96, 96, 28, COLORS.danger);
    ctx.fillStyle = "#fff";
    ctx.font = `800 76px ${FONT}`;
    ctx.fillText("!", 108, y + 88);
    ctx.textAlign = "left";
    ctx.fillStyle = COLORS.danger;
    ctx.font = `800 52px ${FONT}`;
    ctx.fillText(TEXT.notifTitle, 182, y + 86);
    ctx.fillStyle = COLORS.ink;
    ctx.font = `800 54px ${FONT}`;
    const words = TEXT.notifBody.split(" ");
    ctx.fillText(words.slice(0, 2).join(" "), 60, y + 190);
    ctx.fillText(words.slice(2).join(" "), 60, y + 256);
    ctx.globalAlpha = 1;
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ctx.font = `600 40px ${FONT}`;
    ctx.fillText(TEXT.illustration, 300, 850);
  });
  return (
    <group position={at} rotation={rot} scale={scale}>
      <Box size={[3.3, 6.5, 0.36]} r={0.17} color="#0c1222" metal={0.6} rough={0.25} />
      <mesh position={[0, 0, 0.19]}>
        <planeGeometry args={[3.08, 6.16]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};
