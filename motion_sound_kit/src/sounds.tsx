import {Audio} from '@remotion/media';
import React from 'react';
import {Sequence, interpolate, staticFile, useVideoConfig} from 'remotion';

/** Files live in <project>/public/motion_sound_kit/. Change this if you put them somewhere else. */
const DIR = 'motion_sound_kit';

/** Every sound effect and the loudness that sits well under a voice. */
export const SFX = {
  air: 0.15, whoosh: 0.21, fly: 0.22, slide: 0.17, riser: 0.18, pop: 0.3, drop: 0.3, tap: 0.3, tick: 0.18, type: 0.21, typelong: 0.19,
  count: 0.2, draw: 0.2, ding: 0.28, reply: 0.28, clash: 0.3, error: 0.25, thud: 0.4, shimmer: 0.21, success: 0.28, camera: 0.3, doorbell: 0.28,
  'classic/chime': 0.24, 'classic/error': 0.24, 'classic/impact': 0.24, 'classic/ping': 0.24, 'classic/pop': 0.24, 'classic/sparkle': 0.24, 'classic/typing': 0.24, 'classic/whoosh': 0.24,
} as const;
export type SfxName = keyof typeof SFX;

/** Which sound suits which animation in motion.tsx. */
export const SOUND_FOR: Record<string, SfxName> = {
  SoftText: 'tick', HeadlinePair: 'whoosh', MarkBox: 'pop', Odometer: 'count', Cascade: 'air', MorphBox: 'slide', FocusRing: 'tick', StrikeOut: 'clash',
  Pill: 'ding', Connector: 'draw', DotDraw: 'shimmer', ExplodedLayers: 'drop', HangingTag: 'fly', GlowEdge: 'typelong', HalftoneBurst: 'thud',
  WipeBar: 'whoosh', FrameWall: 'riser', Swarm: 'fly', ColourRoom: 'air',
};

/** Play an effect on a frame: <Sfx name="pop" at={20} />. Or by animation: <Sfx move="Pill" at={20} />. */
export const Sfx: React.FC<{name?: SfxName; move?: string; at: number; volume?: number}> = ({name, move, at, volume = 1}) => {
  const n = name ?? SOUND_FOR[move ?? ''];
  if (!n) throw new Error(`Sfx: no sound for "${move}". Use a name from SFX or a move from SOUND_FOR.`);
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile(`${DIR}/sfx/${n}.mp3`)} volume={SFX[n] * volume} />
    </Sequence>
  );
};

/** Calm piano for the whole video, very quiet by default so a voice stays clear. Fades out over the last 2 seconds. */
export const CalmMusic: React.FC<{volume?: number}> = ({volume = 0.07}) => {
  const {durationInFrames: d, fps} = useVideoConfig();
  return <Audio loop src={staticFile(`${DIR}/music/calm_piano.mp3`)} volume={(f) => volume * interpolate(f, [d - 2 * fps, d], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />;
};
