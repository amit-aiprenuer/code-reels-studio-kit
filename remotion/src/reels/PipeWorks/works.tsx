import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const STEEL = '#3F6C94', RUST = '#E8743B', LIME = '#B9D94C', SAND = '#F5E9D3', BRICK = '#B85C48', TEAL = '#2B9A94', ICE = '#DCEBF7', INDIGO = '#34406F';

export const Item: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => <svg width={size} height={size} viewBox="-190 -190 380 380" style={{flexShrink: 0, overflow: 'visible', display: 'block'}}>{children}</svg>;
/** Leaking tap; leak 0..1 controls the drips. */
export const Tap: React.FC<{leak?: number}> = ({leak = 1}) => { const f = useCurrentFrame(); return <g><rect x="-170" y="-60" width="150" height="56" rx="16" fill="#9DB2C4" /><path d="M-40 -60 H30 C80 -60 96 -24 96 20 V50 H40 V22 C40 4 30 -4 10 -4 H-40 Z" fill="#B8C9D8" /><rect x="-46" y="-118" width="26" height="62" fill="#9DB2C4" /><rect x="-92" y="-140" width="118" height="30" rx="15" fill={RUST} /><rect x="-184" y="-84" width="26" height="104" rx="10" fill="#7E95A8" />{leak > 0 ? [0, 1].map((i) => { const p = ((f / 26 + i / 2) % 1); return <path key={i} d="M68 60 C82 80 86 88 86 96 A18 18 0 0 1 50 96 C50 88 54 80 68 60 Z" fill="#3FA7E8" opacity={leak * (1 - p * 0.6)} transform={`translate(0 ${p * p * 130})`} />; }) : null}</g>; };
export const Wrench: React.FC<{c?: string}> = ({c = STEEL}) => <g transform="rotate(38)"><rect x="-24" y="-70" width="48" height="220" rx="24" fill={c} /><path d="M-70 -80 C-76 -140 -40 -160 -24 -160 V-104 H24 V-160 C40 -160 76 -140 70 -80 C60 -44 -60 -44 -70 -80 Z" fill={c} /><circle cy="120" r="13" fill="#fff" /></g>;
/** Parkside Property Services: a building with a key-shaped door. */
export const Park: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><rect x="1" y="1" width="98" height="98" rx="26" fill={RUST} /><path d="M24 82 V38 L50 18 L76 38 V82 Z" fill="#fff" /><circle cx="50" cy="52" r="10" fill={INDIGO} /><path d="M45 56 H55 L58 82 H42 Z" fill={INDIGO} /></svg>;

/* ---------- people ---------- */
export type Who = 'sol' | 'gus' | 'mia' | 'dev';
const P: Record<Who, [string, string, string, string]> = {sol: ['#A56B45', '#1E1613', '#8E5BA6', '#EBDDF2'], gus: ['#F2C9A5', '#6B4A35', STEEL, ICE], mia: ['#C98A5E', '#33211A', TEAL, '#D5F0EC'], dev: ['#8A5A3C', '#1E1613', RUST, '#FFE3D2']};
export const Face: React.FC<{who: Who; size: number; ring?: string; mood?: number}> = ({who, size, ring = '#fff', mood = 1}) => { const [skin, hair, top, bg] = P[who]; const hat = who === 'gus' || who === 'dev'; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(4, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: bg}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {who === 'sol' ? <path d="M200 74 C96 70 108 200 104 330 H296 C292 200 304 70 200 74 Z" fill={hair} /> : who === 'mia' ? <circle cx="262" cy="96" r="42" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} />{hat ? <path d="M120 314 L136 420 M280 314 L264 420" stroke={LIME} strokeWidth="24" /> : null}<ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} />
    <path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />
    {hat ? <><path d="M122 158 C122 74 278 74 278 158 Z" fill="#FFC83D" /><rect x="106" y="150" width="188" height="20" rx="10" fill="#F0B020" /></> : null}
    {who === 'gus' ? <path d="M166 236 Q200 220 234 236 Q216 246 200 240 Q184 246 166 236 Z" fill={hair} /> : null}
    <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d={`M176 ${254 - 8 * mood} Q200 ${254 + 14 * mood} 224 ${254 - 8 * mood}`} stroke="#2A1C17" strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };

/* ---------- one background for the whole reel: an apartment block; its pipes join up as the service is explained ---------- */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 24) * (1 - lin(g, start(12), start(12) + 24));
  const step = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0);
  const join = e(start(4), 60);
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const F = 330, climb = step * 110 + g * 0.25, first = Math.floor(climb / F);
  const X = [40, 540, 1040];
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#0B1220', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.6px)'}}>
        <rect width="1080" height="1920" fill={tone('#1A2136', '#EFD9C4')} />
        {Array.from({length: 8}, (_, r) => { const id = r - 1 - first, y = r * F - F + (climb % F); return <g key={id} transform={`translate(0 ${y})`}>
          <rect width="1080" height="16" fill={tone('#101628', '#C98F74')} />{[0, 1].map((c) => { const k = Math.abs(id * 2 + c * 3), lit = k % 3 !== 1; return <g key={c} transform={`translate(${150 + c * 500} 62)`}><rect width="280" height="206" rx="12" fill={tone(lit ? '#4A4632' : '#232C46', ['#CBE6F4', '#FBE6A9', '#D5EBD8'][k % 3])} /><path d="M140 0 V206" stroke={tone('#1A2136', '#fff')} strokeWidth="12" /><rect x="-12" y="206" width="304" height="18" rx="6" fill={tone('#2B3552', '#fff')} />{k % 2 ? <g transform="translate(70 206)"><path d="M0 -10 C-20 -40 -14 -70 0 -92 C14 -70 20 -40 0 -10 Z" fill={tone('#263A38', TEAL)} /><rect x="-20" y="-24" width="40" height="24" rx="5" fill={tone('#4A3A34', RUST)} /></g> : <circle cx="210" cy="60" r="24" fill={tone('#8A7A48', '#FFD25E')} />}</g>; })}</g>; })}
        <g fill="none" strokeLinecap="round">{X.map((x, n) => <g key={x}><path d={`M${x} -20 V1940`} stroke={tone('#33405F', '#7FA0BC')} strokeWidth="34" strokeDasharray={join < 1 ? `${240 + 90 * join} ${90 * (1 - join) + 0.01}` : undefined} /><path d={`M${x - 7} -20 V1940`} stroke="#fff" opacity={0.12 + 0.25 * day} strokeWidth="7" strokeDasharray={join < 1 ? `${240 + 90 * join} ${90 * (1 - join) + 0.01}` : undefined} />
          {day > 0 ? [0, 1, 2].map((m) => { const p = ((g / 170 + m / 3 + n * 0.17) % 1); return <circle key={m} cx={x} cy={n % 2 ? 1940 - p * 1960 : -20 + p * 1960} r="15" fill={[LIME, '#19D3E6', RUST][(m + n) % 3]} opacity={day} />; }) : null}
          {day < 1 ? [0, 1, 2].map((m) => { const p = ((g / 44 + m / 3 + n * 0.3) % 1); return <circle key={`d${m}`} cx={x} cy={330 + m * 560 + p * p * 210} r="9" fill="#5FB4EA" opacity={(1 - day) * (1 - p)} />; }) : null}</g>)}
          {[700, 1330].map((y) => <path key={y} d={`M40 ${y} H1040`} stroke={tone('#33405F', '#7FA0BC')} strokeWidth="26" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - join} opacity={join > 0 ? 1 : 0} />)}</g>
        <rect width="1080" height="1920" fill="#0A1020" opacity={0.45 * (1 - day)} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(8,13,26,.98) 0, rgba(8,13,26,.92) ${ly(370)}px, rgba(8,13,26,.1) ${ly(620)}px, rgba(8,13,26,.1) ${ly(1340)}px, rgba(8,13,26,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(255,251,245,.98) 0, rgba(255,251,245,.95) ${ly(370)}px, rgba(255,251,245,.2) ${ly(620)}px, rgba(255,251,245,.2) ${ly(1330)}px, rgba(255,251,245,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFE7C2', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
