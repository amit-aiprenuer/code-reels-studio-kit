import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {LAB, LAB_FRAMES} from './MotionLab';
import {CalmMusic, Sfx, type SfxName} from './sounds';

/** Every animation with a matching sound. Numbers are frames inside that scene. */
const CUES: Record<string, [number, SfxName][]> = {
  Headline: [[2, 'air'], [20, 'whoosh'], [26, 'pop']],
  Morph: [[27, 'tap'], [34, 'slide'], [62, 'slide'], [66, 'success']],
  Counter: [[2, 'tick'], [14, 'count']],
  Strike: [[2, 'tick'], [34, 'clash']],
  Search: [[2, 'slide'], [20, 'slide'], [46, 'pop'], [53, 'ding']],
  Tree: [[0, 'pop'], [14, 'shimmer'], [24, 'draw'], [38, 'ding']],
  Focus: [[4, 'pop'], [24, 'tick'], [37, 'tick'], [50, 'tick'], [63, 'tick']],
  Layers: [[6, 'drop'], [20, 'drop'], [32, 'drop'], [44, 'drop']],
  Wall: [[0, 'riser'], [34, 'ding']],
  Wipe: [[22, 'whoosh']],
  Energy: [[0, 'thud'], [2, 'fly'], [20, 'pop']],
  Room: [[2, 'air'], [16, 'ding'], [34, 'ding'], [52, 'ding']],
  Prompt: [[10, 'typelong'], [54, 'reply']],
  Tag: [[0, 'fly'], [42, 'whoosh'], [50, 'success']],
};

export const DEMO_FRAMES = LAB_FRAMES;
export const MotionSoundDemo: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill>
      <CalmMusic volume={0.12} />
      {LAB.map(({id, Comp, frames}) => {
        const start = from;
        from += frames;
        return (
          <Sequence key={id} name={id} from={start} durationInFrames={frames}>
            <Comp />
            {(CUES[id] ?? []).map(([at, name], i) => <Sfx key={i} name={name} at={at} volume={1.6} />)}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
