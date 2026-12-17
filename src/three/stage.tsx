import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import React, { useLayoutEffect, useMemo } from "react";
import { Easing, interpolate, useVideoConfig } from "remotion";
import { CanvasTexture, Color, MathUtils, PerspectiveCamera, PMREMGenerator, SRGBColorSpace } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type V3 = [number, number, number];
export type Shot = { target: V3; dist: number; az?: number; el?: number };

/** Rotasi supaya panel menghadap kamera isometrik. */
export const FACE: V3 = [0, Math.PI / 4, 0];

/** Geser ke "kanan layar" di dunia 3D, untuk kamera isometrik. */
export const right = (p: V3, amount: number, y = p[1]): V3 => [
  p[0] + amount * Math.SQRT1_2,
  y,
  p[2] - amount * Math.SQRT1_2,
];

export const prog = (
  frame: number,
  from: number,
  to: number,
  easing: (t: number) => number = Easing.inOut(Easing.cubic),
) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const mix = MathUtils.lerp;

export const mixShot = (a: Shot, b: Shot, t: number): Shot => ({
  target: a.target.map((v, i) => mix(v, b.target[i], t)) as V3,
  dist: mix(a.dist, b.dist, t),
  az: mix(a.az ?? 45, b.az ?? 45, t),
  el: mix(a.el ?? 30, b.el ?? 30, t),
});

const Camera: React.FC<{ shot: Shot }> = ({ shot }) => {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const { target, dist, az = 45, el = 30 } = shot;
  useLayoutEffect(() => {
    const a = MathUtils.degToRad(az);
    const e = MathUtils.degToRad(el);
    camera.fov = 24;
    camera.near = 1;
    camera.far = 300;
    camera.position.set(
      target[0] + dist * Math.cos(e) * Math.sin(a),
      target[1] + dist * Math.sin(e),
      target[2] + dist * Math.cos(e) * Math.cos(a),
    );
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
  });
  return null;
};

const Environment: React.FC<{ intensity: number }> = ({ intensity }) => {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const texture = useMemo(() => {
    const pmrem = new PMREMGenerator(gl);
    const result = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return result;
  }, [gl]);
  useLayoutEffect(() => {
    scene.environment = texture;
    scene.environmentIntensity = intensity;
  });
  return null;
};

const blend = (a: string, b: string, t: number) => new Color(a).lerp(new Color(b), t);

/** Kanvas 3D dengan kamera dan cahaya; day 0 = malam, 1 = siang. */
export const Stage: React.FC<{ shot: Shot; day: number; children: React.ReactNode }> = ({ shot, day, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows="percentage"
      gl={{ antialias: true, alpha: true }}
      style={{
        translate: "-1px 0px"
      }}
    >
      <Camera shot={shot} />
      <Environment intensity={mix(0.17, 0.55, day)} />
      <hemisphereLight color={blend("#7f9bff", "#fff2e0", day)} groundColor="#1a2238" intensity={mix(0.5, 0.9, day)} />
      <directionalLight
        position={[9, 18, 5]}
        color={blend("#9db6ff", "#ffe2bd", day)}
        intensity={mix(1.15, 2.5, day)}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-14, 14, 14, -14, 1, 60]} />
      </directionalLight>
      {children}
    </ThreeCanvas>
  );
};

/** Tekstur yang digambar ulang setiap frame, untuk layar dan label di dunia 3D. */
export const useCanvasTexture = (width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
  const { ctx, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return { ctx: canvas.getContext("2d")!, texture: t };
  }, [width, height]);
  ctx.clearRect(0, 0, width, height);
  draw(ctx);
  texture.needsUpdate = true;
  return texture;
};
