import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, Lifted} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const CORAL = '#FF7A59', MINT = '#7ED9C3', SUN = '#FFC94D', SKY = '#CFE9F8', LILAC = '#DDD9F7', INK = '#14204A', PINE = '#1F7A6B';

/** Maple Movers, a fictional moving company: a box on wheels. */
export const Van: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><rect x="1" y="1" width="98" height="98" rx="26" fill={CORAL} /><path d="M14 30 H60 V70 H14 Z" fill="#fff" /><path d="M64 42 H78 L88 56 V70 H64 Z" fill={SUN} /><circle cx="30" cy="72" r="9" fill={INK} stroke="#fff" strokeWidth="4" /><circle cx="74" cy="72" r="9" fill={INK} stroke="#fff" strokeWidth="4" /><path d="M29 50 L35 56 L47 42" stroke={CORAL} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export const Face: React.FC<{who: 'nora' | 'theo'; size: number; ring?: string; mood?: number}> = ({who, size, ring = '#fff', mood = 1}) => { const n = who === 'nora', skin = n ? '#F0C5A2' : '#9A6844', hair = n ? '#B9BEC9' : '#231815'; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(4, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: n ? LILAC : '#FFE0D6'}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {n ? <path d="M200 84 C108 80 104 176 116 250 C134 264 266 264 284 250 C296 176 292 80 200 84 Z" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={n ? PINE : CORAL} /><ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} />
    {n ? <path d="M128 186 C124 92 276 92 272 186 C250 158 232 142 214 138 C190 160 158 168 128 186 Z" fill={hair} /> : <><path d="M130 176 C126 92 274 92 270 176 C246 148 154 148 130 176 Z" fill={hair} /><path d="M131 214 C134 304 266 304 269 214 C252 244 226 232 200 234 C174 232 148 244 131 214 Z" fill={hair} /></>}
    <circle cx="173" cy="204" r="7" fill="#2A1C17" /><circle cx="227" cy="204" r="7" fill="#2A1C17" />{n ? <g fill="none" stroke="#14204A" strokeWidth="6"><circle cx="173" cy="204" r="23" /><circle cx="227" cy="204" r="23" /><path d="M196 204 H204" /></g> : null}
    <path d={`M178 ${256 - 7 * mood} Q200 ${256 + 13 * mood} 222 ${256 - 7 * mood}`} stroke={n ? '#2A1C17' : '#fff'} strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };

/** A clock face; t in minutes after midnight. */
export const Clock: React.FC<{size: number; t: number; edge?: string}> = ({size, t, edge = INK}) => <svg width={size} height={size} viewBox="-110 -110 220 220" style={{display: 'block', flexShrink: 0}}><circle r="98" fill="#fff" stroke={edge} strokeWidth="13" />{Array.from({length: 12}, (_, i) => <path key={i} d={i % 3 ? 'M0 -80 V-72' : 'M0 -80 V-64'} stroke={INK} strokeWidth={i % 3 ? 5 : 8} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}<path d="M0 8 V-42" stroke={INK} strokeWidth="13" strokeLinecap="round" transform={`rotate(${t / 2})`} /><path d="M0 12 V-64" stroke={CORAL} strokeWidth="8" strokeLinecap="round" transform={`rotate(${t * 6})`} /><circle r="9" fill={INK} /></svg>;

const Plane: React.FC<{c: string; s?: number}> = ({c, s = 1}) => <g transform={`scale(${s})`}><path d="M-60 6 L62 -34 L10 44 L-8 16 Z" fill={c} /><path d="M62 -34 L-8 16 L-4 42 L10 22 Z" fill="#14204A" opacity="0.22" /></g>;

/** One background for the whole reel: planes drift lost at night, then fly in formation by day. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(6), start(6) + 24) * (1 - lin(g, start(12), start(12) + 24));
  const step = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0);
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const rise = e(start(6), 80), pan = step * 70 + g * 0.6;
  const wrap = (x: number, w: number) => ((x % w) + w) % w;
  const [a, b, c, d] = React.useContext(Lifted) ? [480, 740, 1500, 1700] : [370, 620, 1335, 1530]; // clear bands behind the headline and the bottom line
  return (
    <Full><AbsoluteFill style={{background: '#0B1230', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.2px)'}}>
        <defs><linearGradient id="rsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={tone('#0D1535', '#BFE3F7')} /><stop offset="1" stopColor={tone('#28306A', '#FFE9C9')} /></linearGradient></defs>
        <rect width="1080" height="1920" fill="url(#rsky)" />
        {Array.from({length: 26}, (_, n) => <circle key={n} cx={wrap(n * 211 - pan * 0.2, 1100)} cy={380 + ((n * 173) % 900)} r={3 + (n % 3)} fill="#fff" opacity={(1 - day) * (0.35 + 0.35 * Math.sin(g / 9 + n))} />)}
        <circle cx="230" cy={620 - 520 * rise} r="92" fill="#F3F0DC" opacity={1 - day} /><circle cx="270" cy={592 - 520 * rise} r="80" fill="#121A3F" opacity={1 - day} />
        <circle cx="850" cy={1500 - 860 * rise} r="120" fill={SUN} opacity={0.85 * day} />
        {Array.from({length: 7}, (_, n) => { const x = wrap(n * 370 - pan * (0.5 + (n % 3) * 0.2), 1500) - 210, y = 430 + ((n * 263) % 900); return <g key={n} transform={`translate(${x} ${y}) scale(${0.9 + (n % 3) * 0.25})`} fill={tone('#38427F', '#FFFFFF')} opacity={0.5 + 0.35 * day}><ellipse rx="120" ry="38" /><circle cx="-34" cy="-26" r="46" /><circle cx="34" cy="-34" r="56" /></g>; })}
        {Array.from({length: 9}, (_, n) => {
          const nx = wrap(n * 263 + g * 0.35, 1240) - 80, ny = 480 + ((n * 317) % 860) + Math.sin(g / 30 + n) * 40, nr = Math.sin(g / 38 + n * 2) * 60 + n * 35;
          const col = n % 3, row = Math.floor(n / 3), dx = wrap(row * 460 + col * 120 + g * 5, 1500) - 200, dy = 560 + row * 330 + col * 80 - (dx - 540) * 0.16;
          return <React.Fragment key={n}><g transform={`translate(${nx} ${ny}) rotate(${nr})`} opacity={(1 - day) * 0.55}><Plane c="#8E9BD6" s={0.8} /></g><g transform={`translate(${dx} ${dy}) rotate(-4)`} opacity={day * 0.9}><path d="M-230 24 H-80" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeDasharray="26 22" /><Plane c={['#fff', CORAL, MINT][col]} s={0.8} /></g></React.Fragment>;
        })}
        <path d={`M0 1420 Q270 ${1330 + Math.sin(pan / 200) * 20} 540 1410 T1080 1390 V1920 H0 Z`} fill={tone('#1B2456', '#9BD3B4')} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(9,14,38,.97) 0, rgba(9,14,38,.92) ${a}px, rgba(9,14,38,.1) ${b}px, rgba(9,14,38,.1) ${c}px, rgba(9,14,38,.98) ${d}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(247,252,255,.98) 0, rgba(247,252,255,.95) ${a}px, rgba(247,252,255,.2) ${b}px, rgba(247,252,255,.2) ${c}px, rgba(250,252,250,.98) ${d}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFE3AE', opacity: 0.45 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
