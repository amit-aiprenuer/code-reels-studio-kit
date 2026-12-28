import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {Lifted, lifted} from './lift';
import {C, FPS, center, fontFamily, tw} from './theme';
export {Full, Fill, Lifted, useLiftY} from './lift';

/** Voice timing written by engine/build_reel_remotion.py from the reel's audio_meta.json. */
export type Voice = {duration: number; hold?: number; follow?: string; beats: {start: number; end: number; words: {w: string; s: number; e: number}[]}[]};
/** One scene component per spoken beat, in order. */
export type ReelDef = {id: string; scenes: Record<string, React.FC>; voice: Voice; handle?: string; progress?: boolean; captionsOnHook?: boolean; captionsBySentence?: boolean; captionStyle?: 'bar' | 'box' | 'none'; dark?: string[]; flow?: boolean}; // dark: scene ids that need a light handle. flow: only soft fades, for reels with one moving background

// captionStyle 'none': the headline is the only text; everything grows a little and moves down into the caption area (see Lift)
// captionStyle 'box': three words, no bar, a solid box jumps to the spoken word (calmer; from the reference clips)
export const LEAD = 8; // a scene starts this many frames before its spoken line
const T = 12; // transition length; neighbouring scenes overlap by this much

export const timeline = (def: ReelDef) => {
  const total = Math.round((def.voice.duration + (def.voice.hold ?? 0.35)) * FPS);
  const cuts = def.voice.beats.map((b, i) => (i ? Math.round(b.start * FPS) : 0));
  const entries = Object.entries(def.scenes);
  if (entries.length !== cuts.length) throw new Error(`${def.id}: ${entries.length} scenes but ${cuts.length} voice beats`);
  const scenes = entries.map(([id, Comp], i) => {
    const from = i ? cuts[i] - LEAD : 0;
    const to = i < entries.length - 1 ? cuts[i + 1] - LEAD + T : total;
    return {id, Comp, frames: to - from};
  });
  return {total, cuts, scenes};
};

/** Fills across the middle beats (everything between the hook and the call to action). */
const Progress: React.FC<{cuts: number[]; total: number}> = ({cuts, total}) => {
  const f = useCurrentFrame();
  const steps = cuts.length - 2;
  const end = (i: number) => (i + 2 < cuts.length ? cuts[i + 2] : total);
  return (
    <div style={{position: 'absolute', top: 146, left: 72, right: 72, display: 'flex', gap: 12, opacity: tw(f, cuts[1] - 2, cuts[1] + 10) * (1 - tw(f, cuts[cuts.length - 1] - 8, cuts[cuts.length - 1]))}}>
      {Array.from({length: steps}, (_, i) => (
        <div key={i} style={{flex: 1, height: 14, borderRadius: 14, background: C.grey, overflow: 'hidden'}}>
          <div style={{height: '100%', background: C.blue, width: `${100 * Math.min(1, Math.max(0, (f - cuts[i + 1]) / (end(i) - cuts[i + 1])))}%`}} />
        </div>
      ))}
    </div>
  );
};

/** Four words at a time, current word in cyan; never shows words from the next beat. Hidden on the hook. */
const Captions: React.FC<{voice: Voice; onHook?: boolean; bySentence?: boolean}> = ({voice, onHook, bySentence}) => {
  const t = useCurrentFrame() / FPS;
  const bi = voice.beats.findIndex((b) => t < b.end);
  if (bi < (onHook ? 0 : 1)) return null;
  const words = voice.beats[bi].words;
  const at = words.reduce((m, w, i) => (t >= w.s ? i : m), 0);
  let s = Math.floor(at / 4) * 4;
  let n = 4;
  if (bySentence) { // never show the next sentence early (for scripts with pauses)
    const ends = words.flatMap((w, i) => (/[.?!]$/.test(w.w) ? [i + 1] : []));
    const from = [0, ...ends].filter((i) => i <= at).pop()!;
    const len = (ends.find((i) => i > at) ?? words.length) - from;
    const rows = Math.ceil(len / 4);
    const row = Math.min(rows - 1, Math.floor(((at - from) * rows) / len));
    s = from + Math.ceil((row * len) / rows);
    n = from + Math.ceil(((row + 1) * len) / rows) - s;
  }
  return (
    <div style={{...center, position: 'absolute', top: 1560, left: 40, right: 40}}>
      <div style={{padding: '20px 38px', borderRadius: 30, background: 'rgba(6,20,35,.94)', fontFamily, fontSize: 52, fontWeight: 800, whiteSpace: 'pre'}}>
        {words.slice(s, s + n).map((w, i) => (
          <span key={i} style={{color: s + i === at ? C.cyan : C.ice}}>{(i ? ' ' : '') + w.w}</span>
        ))}
      </div>
    </div>
  );
};

/** Three words at a time on the plain background; a solid box sits behind the word being spoken. */
const BoxCaptions: React.FC<{voice: Voice; onHook?: boolean; dark?: boolean}> = ({voice, onHook, dark}) => {
  const t = useCurrentFrame() / FPS;
  const bi = voice.beats.findIndex((b) => t < b.end);
  if (bi < (onHook ? 0 : 1)) return null;
  const words = voice.beats[bi].words;
  const at = words.reduce((m, w, i) => (t >= w.s ? i : m), 0);
  // start a new group after every third word and after every sentence
  const groups = words.reduce<number[]>((g, w, i) => (i && (i - g[g.length - 1] === 3 || /[.?!]$/.test(words[i - 1].w)) ? [...g, i] : g), [0]);
  const s = groups.filter((i) => i <= at).pop()!;
  const e = groups.find((i) => i > at) ?? words.length;
  const [ink, paper] = dark ? [C.ice, C.night] : [C.night, C.ice];
  const size = Math.min(60, Math.floor(1700 / words.slice(s, e).reduce((n, w) => n + w.w.length, 0))); // three long words still stay off the edges
  return (
    <div style={{...center, gap: 4, position: 'absolute', top: 1560, left: 40, right: 40, fontFamily, fontSize: size, fontWeight: 700, letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>
      {words.slice(s, e).map((w, i) => (
        <span key={i} style={{padding: '8px 18px', borderRadius: 24, color: s + i === at ? paper : ink, background: s + i === at ? ink : 'transparent'}}>{w.w}</span>
      ))}
    </div>
  );
};

/** "Follow for more..." near the end of the last scene. Wording comes from config.yaml; keep y 1430-1540 free on end cards. */
const Follow: React.FC<{line: string; from: number; total: number; dark?: boolean}> = ({line, from, total, dark}) => {
  const at = from + Math.round((total - from) * 0.42);
  const p = tw(useCurrentFrame(), at, at + 14);
  return (
    <div style={{...center, gap: 22, position: 'absolute', top: 1440, left: 0, right: 0, fontFamily, fontSize: 44, fontWeight: 800, color: dark ? C.ice : C.navy, opacity: p, translate: `0px ${(1 - p) * 40}px`}}>
      <span style={{padding: '16px 38px', borderRadius: 99, background: dark ? C.cyan : C.blue, color: C.night}}>Follow</span>
      <span>{line}</span>
    </div>
  );
};

export const ReelFrame: React.FC<{def: ReelDef}> = ({def}) => {
  const {total, cuts, scenes} = timeline(def);
  const last = scenes.length - 1;
  const f = useCurrentFrame();
  const onDark = def.dark?.includes(scenes[cuts.reduce((m, c, i) => (f >= c - 2 ? i : m), 0)].id);
  const lift = def.captionStyle === 'none';
  return (
    <Lifted.Provider value={lift}>
    <AbsoluteFill style={{background: C.ice}}>
      <TransitionSeries>
        {scenes.flatMap(({id, Comp, frames}, i) => [
          i ? (
            <TransitionSeries.Transition
              key={`to-${id}`}
              presentation={def.flow ? fade() : i === 1 || i === last ? slide({direction: 'from-bottom'}) : i % 2 ? fade() : slide({direction: 'from-right'})}
              timing={linearTiming({durationInFrames: T, easing: Easing.bezier(0.65, 0, 0.35, 1)})}
            />
          ) : null,
          <TransitionSeries.Sequence key={id} name={id} durationInFrames={frames}>
            {/* isolate: labels raised with zIndex must fade under the next scene, not float over it */}
            <AbsoluteFill style={{isolation: 'isolate', ...(lift ? lifted : null)}}><Comp /></AbsoluteFill>
          </TransitionSeries.Sequence>,
        ])}
      </TransitionSeries>
      {def.progress !== false && cuts.length > 3 ? <Progress cuts={cuts} total={total} /> : null}
      {def.voice.follow ? <AbsoluteFill style={lift ? lifted : undefined}><Follow line={def.voice.follow} from={cuts[last]} total={total} dark={def.dark?.includes(scenes[last].id)} /></AbsoluteFill> : null}
      {lift ? null : def.captionStyle === 'box' ? <BoxCaptions voice={def.voice} onHook={def.captionsOnHook} dark={onDark} /> : <Captions voice={def.voice} onHook={def.captionsOnHook} bySentence={def.captionsBySentence} />}
      <div style={{position: 'absolute', top: 1730, width: '100%', textAlign: 'center', fontFamily, fontSize: 34, fontWeight: 700, color: onDark ? C.ice : C.navy, opacity: 0.75}}>{def.handle ?? '@aigrowthpilot'}</div>
    </AbsoluteFill>
    </Lifted.Provider>
  );
};
