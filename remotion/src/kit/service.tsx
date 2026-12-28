import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {LEAD, type ReelDef} from './ReelFrame';
import {C, Cursor, FPS, card, center, fontFamily, lin} from './theme';
import {HeadlinePair, glide, hop, snap} from './motion';

/** Parts shared by the service reels (see SERVICE_REELS_TRACKER.md). */

/** at(beat, word, nth): scene-local frame at which a word starting like this is spoken (nth = 1 for its second use). */
export const wordTimer = (voice: ReelDef['voice']) => (beat: number, word: string, nth = 0) => {
  const b = voice.beats[beat];
  const w = b.words.filter((x) => x.w.toLowerCase().startsWith(word))[nth];
  if (!w) throw new Error(`beat ${beat}: "${word}" is not in the script`);
  return Math.round(w.s * FPS) - (beat ? Math.round(b.start * FPS) - LEAD : 0);
};
export const big: React.CSSProperties = {fontFamily, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05};
export const abs = (left: number, top: number, width: number, height: number): React.CSSProperties => ({position: 'absolute', left, top, width, height});
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Headlines replaced on spoken words: [small lead-in, big word, frame, frame of big word]. Long words shrink to fit.
 * out: clear the last headline before the next scene fades in (for reels with `flow`). */
export const Heads: React.FC<{items: [string, string, number, number][]; top?: number; size?: number; dark?: boolean; mark?: number; out?: boolean}> = ({items, top = 150, size = 170, dark, mark = -1, out}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <>
      {items.map(([lead, punch, a, p], i) => {
        const end = items[i + 1]?.[2] ?? (out ? durationInFrames - 9 : 1e6);
        if (f < a - 1 || f >= end) return null;
        return <div key={i} style={{position: 'absolute', top, width: '100%', zIndex: 5, opacity: 1 - lin(f, end - 4, end)}}><HeadlinePair lead={lead} punch={punch} at={a} punchAt={p} size={Math.min(size, Math.floor((mark === i ? 840 : 920) / (punch.length * 0.53)))} dark={dark} mark={mark === i} /></div>;
      })}
    </>
  );
};

/** Progress segments at the top: which part of a list we are in. */
export const Steps: React.FC<{n: number; of: number; dark?: boolean}> = ({n, of, dark}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 120, left: 72, right: 72, display: 'flex', gap: 12, zIndex: 6}}>
      {Array.from({length: of}, (_, i) => (
        <div key={i} style={{flex: 1, height: 14, borderRadius: 14, overflow: 'hidden', background: dark ? 'rgba(255,255,255,.2)' : '#CBD6E0'}}>
          <div style={{height: '100%', background: C.blue, width: `${i < n - 1 ? 100 : i === n - 1 ? 100 * snap(f, 6) : 0}%`}} />
        </div>
      ))}
    </div>
  );
};

export const Note: React.FC<{dark?: boolean; top?: number; left?: number}> = ({dark, top = 1488, left = 72}) => (
  <div style={{position: 'absolute', top, left, zIndex: 20, padding: '8px 24px', borderRadius: 99, fontFamily, fontSize: 30, fontWeight: 700, color: dark ? C.ice : C.navy, background: dark ? 'rgba(40,60,80,.9)' : C.grey}}>Illustrative example</div>
);

/** Comment box that types the keyword and posts it, with the website under it. Keeps y 1430-1540 free. */
export const CommentBox: React.FC<{word: string; from: number; typeAt: number; top?: number}> = ({word, from, typeAt, top = 1010}) => {
  const f = useCurrentFrame();
  if (f < from - 6) return null;
  const post = typeAt + word.length * 3 + 10;
  const done = f >= post + 6;
  return (
    <>
      <div style={{...card, ...abs(100, top, 880, 164), borderRadius: 84, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px 0 58px', background: C.ice, opacity: lin(f, from - 6, from), scale: String(0.85 + 0.15 * snap(f, from - 6))}}>
        <span style={{...big, fontSize: f < typeAt ? 56 : 76, color: f < typeAt ? C.slate : C.night}}>{f < typeAt ? 'Add a comment' : word.slice(0, Math.floor((f - typeAt) / 3) + 1)}</span>
        <span style={{...center, height: 108, padding: '0 46px', borderRadius: 60, background: done ? C.cyan : C.blue, fontFamily, fontSize: 46, fontWeight: 800, color: C.night, scale: String(1 - 0.1 * Math.sin(Math.PI * lin(f, post, post + 10)))}}>{done ? 'Posted' : 'Post'}</span>
      </div>
      <div style={{position: 'absolute', top: top + 240, width: '100%', textAlign: 'center', fontFamily, fontSize: 60, fontWeight: 800, color: C.cyan, opacity: lin(f, post + 12, post + 17), translate: `0 ${(1 - snap(f, post + 12)) * 40}px`}}>www.aigrowthpilot.ca</div>
      {f > from && f < post + 40 ? <Cursor x={hop(f, [[0, 1040], [from + 6, 880]], glide)} y={hop(f, [[0, 1700], [from + 6, top + 100]], glide)} press={lin(f, post, post + 14)} /> : null}
    </>
  );
};
