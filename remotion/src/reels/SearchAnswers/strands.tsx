import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {C, FPS, lin} from '../../kit/theme';
import {mix} from '../../kit/service';
import voice from './voice.json';

/** One background for the whole reel: five strands (SEO, GEO, AEO, AIO, SXO) that start tangled and end as one clear line.
 * It depends only on the reel's own clock, so scene fades are invisible. */
export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);

export const HUES = ['#0099FF', '#00CFEA', '#4F7BFF', '#00B9A5', '#59C8FF'];
/** Where chip i sits in the explainer scenes; its strand hangs from it. */
export const chipX = (i: number) => 540 + (i - 2) * 194;

type Pose = {at: number; d: number; cx: number; gap: number; tangle: number; wave: number; join: number; dull: number};
const POSES: Pose[] = [
  {at: 0, d: 1, cx: 540, gap: 230, tangle: 0.25, wave: 1, join: 0, dull: 0},
  {at: start(1), d: 60, cx: 540, gap: 150, tangle: 0.45, wave: 1, join: 0, dull: 0.35},
  {at: start(2), d: 60, cx: 540, gap: 250, tangle: 0.1, wave: 1, join: 0, dull: 0},
  {at: start(3), d: 70, cx: 540, gap: 60, tangle: 1.5, wave: 1, join: 0, dull: 0.8},
  {at: start(4), d: 60, cx: 540, gap: 110, tangle: 1.9, wave: 1, join: 0, dull: 1},
  {at: start(5), d: 50, cx: 540, gap: 210, tangle: 0.5, wave: 1, join: 0, dull: 0},
  {at: start(6), d: 45, cx: 540, gap: 194, tangle: 0, wave: 0.12, join: 0, dull: 0},
  {at: G(8, 'one') - 14, d: 40, cx: 540, gap: 194, tangle: 0, wave: 0.12, join: 1, dull: 0},
  {at: start(9), d: 60, cx: 540, gap: 9, tangle: 0, wave: 0.5, join: 1, dull: 0},
  {at: start(10), d: 60, cx: 130, gap: 11, tangle: 0, wave: 1.4, join: 1, dull: 0},
  {at: start(11), d: 60, cx: 950, gap: 11, tangle: 0, wave: 1.4, join: 1, dull: 0},
  {at: start(12), d: 60, cx: 540, gap: 11, tangle: 0, wave: 2, join: 1, dull: 0},
  {at: start(13), d: 50, cx: 540, gap: 90, tangle: 1.6, wave: 1, join: 0, dull: 1},
  {at: start(14), d: 150, cx: 540, gap: 200, tangle: 0, wave: 0.8, join: 0, dull: 0},
  {at: start(15), d: 60, cx: 540, gap: 200, tangle: 0, wave: 0.4, join: 0, dull: 0},
  {at: start(16), d: 60, cx: 540, gap: 9, tangle: 0, wave: 0.6, join: 1, dull: 0},
];
const ease = Easing.bezier(0.5, 0, 0.12, 1);
const YS = Array.from({length: 46}, (_, k) => -60 + k * 46);

export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const v = (k: Exclude<keyof Pose, 'at' | 'd'>) => POSES.slice(1).reduce((a, p, n) => a + (p[k] - POSES[n][k]) * interpolate(g, [p.at, p.at + p.d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}), POSES[0][k]);
  const [cx, gap, tangle, wave, join, dull] = [v('cx'), v('gap'), v('tangle'), v('wave'), v('join'), v('dull')];
  const day = lin(g, start(5), start(5) + 30) * (1 - lin(g, start(16), start(16) + 24));
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const path = (s: number) => YS.map((y, k) => {
    const near = interpolate(y, [760, 1060], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
    const x = cx + (s - 2) * mix(gap, Math.min(gap, 11), join * near)
      + tangle * (190 * Math.sin(y / 180 + s * 1.9 + g * 0.018) + 110 * Math.sin(y / 97 - s * 2.7 + g * 0.012))
      + wave * 46 * Math.sin(y / 250 + g * 0.028 + s * 0.3 * (1 - join));
    return `${k ? 'L' : 'M'}${x.toFixed(1)} ${y}`;
  }).join(' ');
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: tone(C.night, C.ice), overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: -80, backgroundImage: `radial-gradient(${tone('rgba(120,170,220,.20)', 'rgba(10,60,110,.13)')} 2.6px, transparent 3px)`, backgroundSize: '54px 54px', translate: `0 ${(g * 0.5) % 54}px`}} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 760px 700px at ${cx}px 980px, ${tone('rgba(0,120,220,.34)', 'rgba(0,160,255,.16)')}, transparent)`}} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" strokeLinejoin="round" strokeLinecap="round">
        {HUES.map((h, s) => {
          const d = path(s);
          const c = interpolateColors(dull, [0, 1], [h, tone('#3C5266', '#A9B8C5')]);
          return (
            <g key={s}>
              <path d={d} stroke={c} strokeWidth="40" opacity={tone('rgba(0,0,0,.2)', 'rgba(0,0,0,.14)') ? mix(0.17, 0.13, day) : 0} />
              <path d={d} stroke={c} strokeWidth="9" opacity="0.95" />
              <path d={d} stroke={tone('#FFFFFF', '#FFFFFF')} strokeWidth="5" pathLength={1000} strokeDasharray="34 216" strokeDashoffset={g * 4 + s * 71} opacity={0.9 * (1 - dull)} />
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${tone('rgba(6,20,35,.98)', 'rgba(245,248,250,.98)')} 0, ${tone('rgba(6,20,35,.86)', 'rgba(245,248,250,.88)')} ${ly(340)}px, ${tone('rgba(6,20,35,0)', 'rgba(245,248,250,0)')} ${ly(470)}px, ${tone('rgba(6,20,35,0)', 'rgba(245,248,250,0)')} ${ly(1420)}px, ${tone('rgba(6,20,35,.95)', 'rgba(245,248,250,.95)')} ${ly(1550)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#9FE8FF, #6FC4FF 55%, #DFF6FF)', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
