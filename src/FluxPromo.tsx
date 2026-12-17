import { getAudioDurationInSeconds } from "@remotion/media-utils";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, CalculateMetadataFunction, getStaticFiles, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useDelayRender } from "remotion";
import { COLORS, fontReady, SCENES, VIDEO, VO_TAIL_SECONDS, VOLUME } from "./config";
import { Watermark, TitleCover } from "./Overlay";
import { Scene01 } from "./scenes/Scene01JamDuaPagi";
import { Scene02 } from "./scenes/Scene02TidakAdaYangTahu";
import { Scene03 } from "./scenes/Scene03ProduksiBerhenti";
import { Scene04 } from "./scenes/Scene04PutarUlang";
import { Scene05 } from "./scenes/Scene05PerjalananData";
import { Scene06 } from "./scenes/Scene06AlarmMasuk";
import { Scene07 } from "./scenes/Scene07KetahuanDuluan";
import { Scene08 } from "./scenes/Scene08Penutup";
import { prog } from "./three/stage";

const COMPONENTS = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07, Scene08];
const AUDIO = "(wav|mp3|m4a)$";

type Timed = { from: number; frames: number; voice: string | null; voiceFrames: number };
export type Props = { scenes: Timed[]; music: string | null };

/** Mencari rekaman di public/audio, lalu menyamakan durasi tiap scene dengan rekamannya. */
export const calculateMetadata: CalculateMetadataFunction<Props> = async () => {
  const files = getStaticFiles().map((f) => f.name);
  const find = (name: string) => files.find((f) => new RegExp(`^audio/${name}\\.${AUDIO}`, "i").test(f)) ?? null;
  const scenes: Timed[] = [];
  let from = 0;
  for (const { id, seconds, minSeconds } of SCENES) {
    const voice = find(`vo-${id}`);
    const length = voice ? await getAudioDurationInSeconds(staticFile(voice)) : 0;
    const frames = Math.round((voice ? Math.max(minSeconds, length + VO_TAIL_SECONDS) : seconds) * VIDEO.fps);
    scenes.push({ from, frames, voice, voiceFrames: Math.ceil(length * VIDEO.fps) });
    from += frames;
  }
  return { durationInFrames: from, props: { scenes, music: find("music") } };
};

const Music: React.FC<Props> = ({ scenes, music }) => {
  if (!music) return null;
  const total = scenes.reduce((sum, s) => sum + s.frames, 0);
  // Volume turun saat narator bicara, naik lagi di jeda.
  const volume = (f: number) => {
    const duck = Math.max(
      ...scenes.map((s) =>
        s.voice ? interpolate(f, [s.from - 8, s.from, s.from + s.voiceFrames, s.from + s.voiceFrames + 10], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0,
      ),
    );
    const ends = interpolate(f, [0, 15, total - 35, total], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    return ends * interpolate(duck, [0, 1], [VOLUME.music, VOLUME.musicUnderVoice]);
  };
  return <Html5Audio src={staticFile(music)} loop loopVolumeCurveBehavior="extend" volume={volume} />;
};

/** Seberapa terang latar scene di frame ini, supaya watermark ikut berganti warna. */
const lightAt = (frame: number, scenes: Timed[]) => {
  const i = scenes.findIndex((s) => frame >= s.from && frame < s.from + s.frames);
  if (i < 0) return 0;
  const f = frame - scenes[i].from;
  const d = scenes[i].frames;
  if (i === 2) return prog(f, 0, d * 0.5); // Scene03: pagi
  if (i === 3) return 1 - prog(f, 0, d * 0.4); // Scene04: mundur ke malam
  if (i === 6) return prog(f, d - 8, d - 1); // Scene07: akhir memudar terang
  if (i === 7) return 1; // Scene08: latar terang
  return 0;
};

export const FluxPromo: React.FC<Props> = ({ scenes, music }) => {
  // Layar dan label 3D digambar ke kanvas, jadi font harus siap lebih dulu.
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Memuat font"));
  const [ready, setReady] = useState(false);
  const frame = useCurrentFrame();
  useEffect(() => {
    fontReady().then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [continueRender, handle]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.nightTop }}>
      {ready &&
        scenes.map(({ from, frames, voice }, i) => {
          const Scene = COMPONENTS[i];
          return (
            <Sequence
              key={i}
              from={from}
              durationInFrames={frames}
              name={Scene.name}
              style={{
                translate: "-5px 0px"
              }}
            >
              <Scene />
              {voice && <Html5Audio src={staticFile(voice)} volume={VOLUME.voice} />}
            </Sequence>
          );
        })}
      <Music scenes={scenes} music={music} />
      <TitleCover />
      <Watermark light={lightAt(frame, scenes)} />
    </AbsoluteFill>
  );
};
