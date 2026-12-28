import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import {Chair, Lamp, Sofa} from '../BrightRooms/room';
import voice from './voice.json';

export {Chair, Lamp, Sofa};
export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const LEAF = '#2F8F6B', CORAL = '#F2785C', SUN = '#FFC44D', SKY = '#CFE9F7', GRAPE = '#5B4B8A', BARK = '#6B4A35', MINT = '#D6F2E4';

export const Item: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => <svg width={size} height={size} viewBox="-200 -190 400 380" style={{flexShrink: 0, overflow: 'visible', display: 'block'}}>{children}</svg>;
/** Willow Home Furnishings: a willow leaf over a seat. */
export const Willow: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><circle cx="50" cy="50" r="49" fill={LEAF} /><path d="M50 14 C74 30 72 50 50 62 C28 50 26 30 50 14 Z" fill="#fff" /><path d="M50 26 V62" stroke={LEAF} strokeWidth="4" /><rect x="24" y="62" width="52" height="16" rx="8" fill={SUN} /></svg>;
/** Product picture with a plain wall and floor. */
export const Pic: React.FC<{kind: 'sofa' | 'chair' | 'lamp'; c?: string; wall?: string; zoom?: number}> = ({kind, c = LEAF, wall = '#F3E3CF', zoom = 1}) => <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}><rect x="-300" y="-300" width="1000" height="1000" fill={wall} /><rect x="-300" y="226" width="1000" height="500" fill="#C99A6E" /><rect x="-300" y="220" width="1000" height="9" fill="#fff" opacity=".8" /><ellipse cx="200" cy="258" rx="150" ry="16" fill="#000" opacity=".14" /><g transform={`translate(200 ${kind === 'sofa' ? 164 : 146}) scale(${(kind === 'sofa' ? 0.86 : 0.72) * zoom})`}>{kind === 'sofa' ? <Sofa c={c} /> : kind === 'chair' ? <Chair /> : <Lamp />}</g></svg>;

/* ---------- people ---------- */
export type Who = 'nia' | 'leo' | 'may' | 'raj';
const P: Record<Who, [string, string, string, string]> = {nia: ['#A56B45', '#1E1613', CORAL, '#FFE1D6'], leo: ['#F2C9A5', '#A65A2A', GRAPE, '#E4DEF5'], may: ['#F0C6A0', '#1B1720', LEAF, MINT], raj: ['#C98A5E', '#231A17', SUN, SKY]};
export const Face: React.FC<{who: Who; size: number; ring?: string; mood?: number}> = ({who, size, ring = '#fff', mood = 1}) => { const [skin, hair, top, bg] = P[who]; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(4, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: bg}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {who === 'nia' ? <><circle cx="128" cy="108" r="46" fill={hair} /><circle cx="272" cy="108" r="46" fill={hair} /></> : who === 'may' ? <path d="M200 74 C100 70 112 190 112 288 H288 C288 190 300 70 200 74 Z" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} /><ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} />
    {who === 'may' ? <path d="M130 186 C126 92 274 92 270 186 C236 166 164 166 130 186 Z" fill={hair} /> : <path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />}
    {who === 'raj' ? <path d="M138 224 C142 296 258 296 262 224 C240 250 160 250 138 224 Z" fill={hair} /> : null}
    {who === 'leo' ? <g fill="none" stroke="#2A1C17" strokeWidth="6"><circle cx="172" cy="208" r="22" /><circle cx="228" cy="208" r="22" /><path d="M194 208 H206" /></g> : null}
    <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d={`M176 ${250 - 8 * mood} Q200 ${250 + 14 * mood} 224 ${250 - 8 * mood}`} stroke={who === 'raj' ? '#fff' : '#2A1C17'} strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };

/* ---------- one background for the whole reel: a street, with messages flying to the showroom ---------- */
const HOUSES: [string, string, number][] = [['#E9A58F', '#8A4B3E', 420], ['#9CC7B5', '#3F6E60', 520], ['#F0CF8A', '#9A6B32', 380], ['#B7B0DC', '#564A86', 480], ['#A9D0E6', '#3E6A86', 400]];
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 24) * (1 - lin(g, start(12), start(12) + 24));
  const walk = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0) * 210 + g * 0.5;
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const W = 330, first = Math.floor(walk / W) - 1;
  const cloud = (x: number, y: number, s: number) => <g transform={`translate(${((x + g * 0.4 * s) % 1500) - 200} ${y}) scale(${s})`} fill={tone('#2A3557', '#FFFFFF')} opacity={0.85}><circle r="46" /><circle cx="54" cy="-20" r="58" /><circle cx="118" r="44" /><rect x="-10" y="4" width="140" height="42" rx="20" /></g>;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#0B1220', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.6px)'}}>
        <rect width="1080" height="1920" fill={tone('#141D38', '#CFE9F7')} /><circle cx="880" cy={mixN(560, 500, day)} r="80" fill={tone('#E8E6D2', '#FFD66B')} opacity=".9" />
        {cloud(100, 560, 1)}{cloud(760, 690, 0.8)}{cloud(1250, 480, 0.7)}
        <g transform={`translate(${-(walk * 0.4) % 900} 0)`} fill={tone('#1C2747', '#A9D3B8')}>{[0, 1, 2, 3, 4].map((n) => <ellipse key={n} cx={n * 450} cy="1290" rx="380" ry="190" />)}</g>
        {Array.from({length: 6}, (_, n) => { const id = first + n, [c, r, h] = HOUSES[((id % 5) + 5) % 5]; const x = id * W - walk; const y = 1300 - h; return <g key={id} transform={`translate(${x} 0)`}>
          <rect x="14" y={y} width={W - 28} height={h} fill={tone(shade(c), c)} /><path d={`M0 ${y + 4} L${W / 2} ${y - 120} L${W} ${y + 4} Z`} fill={tone(shade(r), r)} />
          {[0, 1].map((a) => [0, 1].map((b) => { const lit = (Math.abs(id) * 3 + a + b * 2) % 3 !== 0; return <g key={`${a}${b}`}><rect x={54 + a * 130} y={y + 50 + b * 140} width="92" height="96" rx="8" fill={tone(lit ? '#FFD477' : '#28345A', '#F4FBFF')} /><path d={`M${100 + a * 130} ${y + 50 + b * 140} v96 M${54 + a * 130} ${y + 98 + b * 140} h92`} stroke={tone('#1A2342', c)} strokeWidth="7" /></g>; }))}
          <rect x={W / 2 - 34} y="1200" width="68" height="100" rx="10" fill={tone(shade(r), r)} /></g>; })}
        <rect y="1300" width="1080" height="70" fill={tone('#2A3557', '#E9E2D4')} /><rect y="1370" width="1080" height="560" fill={tone('#151C33', '#77838F')} />{Array.from({length: 8}, (_, n) => <rect key={n} x={((n * 220 - walk) % 1540 + 1540) % 1540 - 200} y="1444" width="110" height="14" rx="7" fill="#fff" opacity=".6" />)}
        {Array.from({length: 6}, (_, n) => { const p = ((g / 150 + n / 6) % 1), x = -80 + p * 1240, y = 760 + (n % 3) * 150 - Math.sin(p * Math.PI) * 150; const c = [CORAL, SUN, '#fff', LEAF][n % 4]; return <g key={n} transform={`translate(${x} ${y}) rotate(${-14 + p * 28}) scale(.8)`} opacity={0.35 + 0.65 * day}><rect x="-52" y="-34" width="104" height="66" rx="24" fill={c} /><path d="M-34 24 L-46 52 L-10 30 Z" fill={c} />{[-22, 0, 22].map((d) => <circle key={d} cx={d} r="7" fill={c === '#fff' ? '#7C93A5' : '#fff'} />)}</g>; })}
        <rect width="1080" height="1920" fill="#0A1020" opacity={0.42 * (1 - day)} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(8,13,26,.98) 0, rgba(8,13,26,.92) ${ly(370)}px, rgba(8,13,26,.1) ${ly(620)}px, rgba(8,13,26,.1) ${ly(1340)}px, rgba(8,13,26,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(246,252,255,.98) 0, rgba(246,252,255,.94) ${ly(370)}px, rgba(246,252,255,.15) ${ly(620)}px, rgba(246,252,255,.15) ${ly(1330)}px, rgba(246,252,255,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFE9B8', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
function mixN(a: number, b: number, p: number) { return a + (b - a) * p; }
function shade(c: string) { return interpolateColors(0.62, [0, 1], [c, '#141D38']); }
