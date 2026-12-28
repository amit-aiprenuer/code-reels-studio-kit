import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import {B, Facade, MarkShape, Sign} from '../Branding/brew';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);

/** The whole shop front with its sign, at any width. p: 0 = before, 1 = after (wipes across). */
export const Shop: React.FC<{w: number; p?: number}> = ({w, p = 0}) => {
  const one = (after: boolean) => <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 640}}><Facade after={after} /><div style={{position: 'absolute', left: 220, top: 58}}><Sign after={after} /></div></div>;
  return <div style={{position: 'relative', width: w, height: (w * 640) / 1080, overflow: 'hidden', flexShrink: 0}}><div style={{position: 'absolute', transform: `scale(${w / 1080})`, transformOrigin: '0 0', width: 1080, height: 640}}>{p < 1 ? one(false) : null}{p > 0 ? <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>{one(true)}</div> : null}{p > 0 && p < 1 ? <div style={{position: 'absolute', top: 0, bottom: 0, left: 1080 * p - 8, width: 16, background: '#fff'}} /> : null}</div></div>;
};

const CELL = 270;
/** One background for the whole reel: a wall of crooked grey tiles that straightens into one brand pattern. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 24) * (1 - lin(g, start(12), start(12) + 24));
  const join = e(start(4) + 4, 60);
  const step = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0);
  const move = step * 90 + g * 0.5, first = Math.floor(move / CELL);
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#120D18', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.4px)'}}>
        <rect width="1080" height="1920" fill={tone('#1B1622', '#FFEFD6')} />
        {Array.from({length: 9}, (_, r) => { const id = r - 1 - first, y = r * CELL - CELL + (move % CELL); return Array.from({length: 4}, (_, c) => {
          const k = Math.abs(id * 3 + c * 5), seed = Math.sin(id * 12.9 + c * 78.2) * 43758.5, rnd = seed - Math.floor(seed);
          const rot = (rnd - 0.5) * 56 * (1 - join) + Math.sin(g / 24 + k) * 3 * (1 - join), dx = (rnd - 0.5) * 50 * (1 - join);
          const [bg, fg] = [['#FBD9A0', B.plum], ['#F5BFA8', B.milk], ['#E6D4E8', B.plum2], ['#FFF9EE', B.rose]][k % 4];
          const T = tone(['#443B52', '#3A3247', '#4B4358', '#3F384B'][k % 4], bg), F = tone('#6A5F7C', fg);
          return <g key={`${id}-${c}`} transform={`translate(${c * CELL + 135 + dx} ${y + 135}) rotate(${rot}) scale(${0.9 + 0.1 * join})`}><rect x="-128" y="-128" width="256" height="256" rx={6 + 34 * join} fill={T} />
            {k % 4 === 0 ? <g transform="translate(-66 -80) scale(1.35)"><MarkShape fg={F} bg={T} /></g> : k % 4 === 1 ? <g fill="none" stroke={F} strokeWidth="24" strokeLinecap="round">{[-48, 8, 64].map((q) => <path key={q} d={`M-100 ${q} Q-66 ${q - 34} -34 ${q} T34 ${q} T100 ${q}`} />)}</g> : k % 4 === 2 ? <g transform="rotate(-32)"><ellipse rx="84" ry="62" fill={F} /><path d="M-76 6 C-30 -36 30 40 78 -8" stroke={T} strokeWidth="14" fill="none" strokeLinecap="round" /></g> : <g fill={F}><path d="M-62 -48 H62 L46 88 H-46 Z" /><rect x="-74" y="-84" width="148" height="30" rx="12" /></g>}</g>; }); })}
        <rect width="1080" height="1920" fill="#120D18" opacity={0.2 * (1 - day)} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(15,10,21,.98) 0, rgba(15,10,21,.94) ${ly(370)}px, rgba(15,10,21,.15) ${ly(620)}px, rgba(15,10,21,.15) ${ly(1340)}px, rgba(15,10,21,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(255,250,241,.98) 0, rgba(255,250,241,.96) ${ly(370)}px, rgba(255,250,241,.45) ${ly(620)}px, rgba(255,250,241,.45) ${ly(1330)}px, rgba(255,250,241,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFE3AE', opacity: 0.45 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
