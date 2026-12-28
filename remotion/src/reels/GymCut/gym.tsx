import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, fontFamily, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);
export const ORANGE = '#FF8A3D', SAND = '#FFF1E2', PINE = '#1D5C63', INK = '#1C2B36';

/* ---------- the trainer: a small jointed figure, safe slow squat with raised arms ---------- */

export const Trainer: React.FC<{t: number}> = ({t}) => {
  const s = (1 - Math.cos(t / 17)) / 2; // 0 standing, 1 low
  const hip = 330 + 86 * s, chest = hip - 150;
  const skin = '#C98A5E';
  const limb = (d: string, c: string, w: number) => <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  const leg = (k: number) => limb(`M${k * 30} ${hip} L${k * (52 + 52 * s)} ${hip + 104 - 22 * s} L${k * 62} 540`, INK, 46);
  const arm = (k: number) => <>{limb(`M${k * 62} ${chest + 6} L${k * (104 - 20 * s)} ${chest + 72 - 96 * s} L${k * (92 - 34 * s)} ${chest + 146 - 230 * s}`, skin, 30)}</>;
  return (
    <g>
      <ellipse cx="0" cy="556" rx="140" ry="16" fill="#000" opacity=".16" />
      {leg(-1)}{leg(1)}
      <path d="M-62 540 H-100 M62 540 H100" stroke="#fff" strokeWidth="30" strokeLinecap="round" />
      <path d={`M-70 ${chest} Q0 ${chest - 26} 70 ${chest} L50 ${hip + 14} Q0 ${hip + 34} -50 ${hip + 14} Z`} fill={ORANGE} />
      <path d={`M-20 ${chest + 78} L0 ${chest + 44} L20 ${chest + 78} Z`} fill="#fff" />
      {arm(-1)}{arm(1)}
      <path d={`M-16 ${chest - 6} V${chest - 40} H16 V${chest - 6} Z`} fill={skin} />
      <ellipse cx="0" cy={chest - 74} rx="42" ry="50" fill={skin} />
      <path d={`M-44 ${chest - 80} C-48 ${chest - 146} 48 ${chest - 146} 44 ${chest - 80} C24 ${chest - 108} -20 ${chest - 108} -44 ${chest - 80} Z`} fill="#33211A" /><circle cx="34" cy={chest - 134} r="24" fill="#33211A" />
      <circle cx="-15" cy={chest - 72} r="4.5" fill="#33211A" /><circle cx="15" cy={chest - 72} r="4.5" fill="#33211A" /><path d={`M-14 ${chest - 50} Q0 ${chest - 38} 14 ${chest - 50}`} stroke="#33211A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </g>
  );
};
const Room: React.FC = () => (
  <g>
    <rect x="-1400" y="-900" width="3600" height="1560" fill={SAND} /><rect x="-1400" y="430" width="3600" height="1800" fill="#D99A6B" /><rect x="-1400" y="430" width="3600" height="18" fill="#B9794B" />
    {[-860, -420, 520, 960].map((x) => <g key={x}><rect x={x} y="-240" width="330" height="430" rx="16" fill="#BFE6F5" stroke="#fff" strokeWidth="18" /><path d={`M${x + 165} -240 V190`} stroke="#fff" strokeWidth="12" /><circle cx={x + 250} cy="-120" r="44" fill="#FFE08A" /></g>)}
    <rect x="-1400" y="236" width="3600" height="26" fill={PINE} />
    <g transform="translate(-20 -130)"><path d="M-110 90 L-20 -60 L30 10 L62 -34 L140 90 Z" fill={ORANGE} /><path d="M-46 -16 L-20 -60 L8 -20 L-14 -30 Z" fill="#fff" /></g>
    <g transform="translate(330 300)"><rect x="0" y="40" width="330" height="16" rx="8" fill={INK} /><rect x="0" y="118" width="330" height="16" rx="8" fill={INK} /><path d="M14 0 V170 M316 0 V170" stroke={INK} strokeWidth="14" />{[40, 140, 240].map((x) => <g key={x}><rect x={x} y="6" width="18" height="34" rx="6" fill={ORANGE} /><rect x={x + 44} y="6" width="18" height="34" rx="6" fill={ORANGE} /><rect x={x + 16} y="18" width="30" height="10" fill="#7C8B96" /><rect x={x} y="84" width="18" height="34" rx="6" fill={PINE} /><rect x={x + 44} y="84" width="18" height="34" rx="6" fill={PINE} /><rect x={x + 16} y="96" width="30" height="10" fill="#7C8B96" /></g>)}</g>
    <g transform="translate(-520 330)"><circle cx="0" cy="90" r="96" fill={PINE} /><ellipse cx="-30" cy="56" rx="26" ry="36" fill="#fff" opacity=".18" /></g>
    <ellipse cx="0" cy="560" rx="380" ry="54" fill={PINE} opacity=".85" />
  </g>
);

/* ---------- a frame of footage ---------- */

export type Shot = 'wide' | 'mid' | 'face' | 'low' | 'room';
const VIEW: Record<Shot, [number, number, number]> = {wide: [150, 190, 1250], mid: [0, 330, 640], face: [0, 170, 330], low: [30, 405, 500], room: [-420, 180, 1000]};
/** The same footage everywhere: `raw` is flat, tilted and badly framed; `grade` 0 to 1 brings the colour back. */
export const Clip: React.FC<{w: number; h: number; t: number; shot?: Shot; raw?: boolean; grade?: number; dim?: number; push?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, t, shot = 'wide', raw, grade = raw ? 0 : 1, dim = 0, push = 0, children, style}) => {
  const [cx, cy, size] = shot === 'low' && w > h * 1.2 ? [110, 250, 570] : VIEW[shot]; // wide frames keep the head in
  const vw = (w >= h ? size * (w / h) * 0.85 : size) * (1 - push), vh = (vw * h) / w;
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: '#888', ...style}}>
      <svg width={w} height={h} viewBox={`${cx - vw / 2} ${cy - vh / 2} ${vw} ${vh}`} style={{display: 'block', filter: grade >= 1 ? undefined : `saturate(${0.12 + 0.88 * grade}) contrast(${0.68 + 0.32 * grade}) brightness(${(0.84 + 0.16 * grade) * (1 - dim)})`, rotate: raw ? '-3deg' : undefined, scale: raw ? '1.1' : undefined}}><Room /><Trainer t={t} /></svg>
      {children}
    </div>
  );
};
export const Peak: React.FC<{size: number; c?: string}> = ({size, c = ORANGE}) => <svg width={size} height={size * 0.66} viewBox="0 0 250 150" style={{flexShrink: 0}}><path d="M0 150 L90 0 L140 70 L172 26 L250 150 Z" fill={c} /><path d="M64 44 L90 0 L118 40 L96 30 Z" fill="#fff" /></svg>;
export const Wave: React.FC<{w: number; h: number; n: number; c: string; amp: (i: number) => number; gap?: number}> = ({w, h, n, c, amp, gap = 5}) => <div style={{display: 'flex', alignItems: 'center', gap, width: w, height: h}}>{Array.from({length: n}, (_, i) => <span key={i} style={{flex: 1, height: Math.max(6, amp(i) * h), borderRadius: 20, background: c}} />)}</div>;
export const speech = (i: number) => 0.18 + 0.72 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43));

/* ---------- one background for the whole reel ---------- */

const t3 = start(3), t10 = start(10) - 4, t11 = start(11);
/** The gym itself is the footage: flat and shaky at first, graded from left to right when editing is explained, raw again for Summit's "before". */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const day = lin(g, t3, t3 + 30) * (1 - lin(g, start(12), start(12) + 24));
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const grade = e(t3 + 6, 44) - 0.85 * e(t10, 18) + 0.85 * e(t11, 26);
  const shake = (1 - e(t3, 40)) * 9;
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const zoom = 1 + 0.05 * Math.sin(g / 140);
  const vw = 900 / zoom, vh = 1600 / zoom;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: tone('#11181F', '#FBF6F0'), overflow: 'hidden'}}>
      <svg width="1180" height="2000" viewBox={`${-vw / 2 + Math.sin(g / 170) * 150} ${-420} ${vw} ${vh}`} preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', left: -50 + Math.sin(g / 5) * shake, top: -40 + Math.cos(g / 7) * shake, filter: `saturate(${0.1 + 0.9 * grade}) blur(5px)`}}><Room /></svg>
      <div style={{position: 'absolute', inset: 0, background: tone('rgba(12,18,24,.72)', 'rgba(251,247,242,.42)')}} />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${tone('rgba(10,16,22,.98)', 'rgba(251,247,242,.98)')} 0, ${tone('rgba(10,16,22,.92)', 'rgba(251,247,242,.94)')} ${ly(370)}px, ${tone('rgba(10,16,22,0)', 'rgba(251,247,242,0)')} ${ly(600)}px, ${tone('rgba(10,16,22,0)', 'rgba(251,247,242,0)')} ${ly(1330)}px, ${tone('rgba(10,16,22,.98)', 'rgba(251,247,242,.98)')} ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#FFDDB8, #FFC38F 60%, #FFF0DF)', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
      <div style={{position: 'absolute', inset: 0, fontFamily}} />
    </AbsoluteFill></Full>
  );
};
