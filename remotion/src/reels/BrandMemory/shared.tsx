import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {LEAD} from '../../kit/ReelFrame';
import {C, FPS, fontFamily, tw} from '../../kit/theme';
import {Facade, Sign} from '../Branding/brew';
import voice from './voice.json';

/** Scene-local frame at which a word is spoken, so visuals follow the voice. */
export const at = (beat: number, word: string) => {
  const b = voice.beats[beat];
  const w = b.words.find((x) => x.w.toLowerCase().startsWith(word));
  if (!w) throw new Error(`beat ${beat}: "${word}" is not in the script`);
  return Math.round(w.s * FPS) - (beat ? Math.round(b.start * FPS) - LEAD : 0);
};
export const NIGHT = '#071422';
export const big: React.CSSProperties = {fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1};
/** Smooth path through [frame, value] stops. */
export const path = (f: number, stops: [number, number][]) => {
  const i = Math.max(0, stops.findIndex(([t], k) => f < (stops[k + 1]?.[0] ?? Infinity) && t <= f));
  const [a, b] = [stops[i], stops[Math.min(i + 1, stops.length - 1)]];
  if (f <= stops[0][0]) return stops[0][1];
  if (a === b || a[0] === b[0]) return b[1];
  const t = interpolate(f, [a[0], b[0]], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return a[1] + (b[1] - a[1]) * (t * t * (3 - 2 * t));
};
export const press = (f: number, t: number) => interpolate(f, [t, t + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/** Complete shop, drawn at 1080 x 640 and scaled to width w. */
export const Shop: React.FC<{after: boolean; w: number}> = ({after, w}) => (
  <div style={{width: w, height: (w * 640) / 1080, overflow: 'hidden', position: 'relative'}}>
    <div style={{position: 'absolute', width: 1080, height: 640, scale: String(w / 1080), transformOrigin: '0 0'}}>
      <Facade after={after} />
      <div style={{position: 'absolute', left: 220, top: 58}}><Sign after={after} /></div>
    </div>
  </div>
);

/** Header for the service scenes: eight-part kit that fills up, then the service name. */
export const KitHead: React.FC<{n: number; title: string; dark?: boolean; from?: number}> = ({n, title, dark, from = 4}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 128, left: 72, right: 72, fontFamily, color: dark ? C.ice : C.navy}}>
      <div style={{display: 'flex', gap: 12}}>
        {Array.from({length: 8}, (_, i) => (
          <div key={i} style={{flex: 1, height: 14, borderRadius: 14, overflow: 'hidden', background: dark ? 'rgba(255,255,255,.18)' : '#CBD6E0'}}>
            <div style={{height: '100%', background: C.blue, width: `${i < n - 1 ? 100 : i === n - 1 ? 100 * tw(f, from, from + 18) : 0}%`}} />
          </div>
        ))}
      </div>
      <div style={{overflow: 'hidden', marginTop: 34, height: 124}}>
        <div style={{...big, fontSize: 98, lineHeight: 1.2, whiteSpace: 'nowrap', translate: `0px ${(1 - tw(f, from, from + 14)) * 125}px`}}>{title}</div>
      </div>
    </div>
  );
};
export const Note: React.FC<{dark?: boolean; top: number}> = ({dark, top}) => (
  <div style={{position: 'absolute', top, left: 72, zIndex: 20, padding: '10px 26px', borderRadius: 99, fontFamily, fontSize: 32, fontWeight: 700, color: dark ? C.ice : C.navy, background: dark ? 'rgba(255,255,255,.16)' : C.grey}}>Illustrative example</div>
);
