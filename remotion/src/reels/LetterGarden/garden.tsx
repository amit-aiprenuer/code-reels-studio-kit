import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const FERN = '#3C8D5A', DEEP = '#1F5A3D', BERRY = '#C8476A', FINCH = '#F5B83D', TERRA = '#C9714A', PETAL = '#FBE3E8', DEW = '#DDF1E4', CREAM = '#FFF7E6', DUSK = '#46507E';

/* ---------- products: origin at the centre, about 300 tall ---------- */
/** A potted fern. grow 0..1 unrolls the leaves; dry 0..1 makes it wilt. */
export const Fern: React.FC<{grow?: number; dry?: number; pot?: string}> = ({grow = 1, dry = 0, pot = TERRA}) => {
  const f = useCurrentFrame();
  const c = interpolateColors(dry, [0, 1], [FERN, '#A08B5B']);
  return <g>
    {[-62, -36, -12, 14, 38, 64].map((a, i) => { const g = Math.max(0, Math.min(1, grow * 1.5 - (i % 3) * 0.22)); const r = a * (1 + dry * 0.7) + Math.sin(f / 22 + i) * 2; return <g key={a} transform={`translate(0 34) rotate(${r}) scale(${g})`}><path d="M0 0 C6 -60 4 -120 0 -176" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round" />{[30, 60, 90, 120, 148].map((y) => <g key={y} fill={c}><ellipse cx="22" cy={-y - 6} rx="24" ry="10" transform={`rotate(-28 22 ${-y - 6})`} /><ellipse cx="-18" cy={-y - 6} rx="24" ry="10" transform={`rotate(28 -18 ${-y - 6})`} /></g>)}</g>; })}
    <path d="M-76 40 H76 L60 146 H-60 Z" fill={pot} /><rect x="-86" y="24" width="172" height="34" rx="12" fill={pot} /><rect x="-86" y="24" width="172" height="34" rx="12" fill="#fff" opacity=".18" />
  </g>;
};
export const Can: React.FC = () => <g><path d="M70 -20 C150 -70 150 70 70 70" fill="none" stroke={DUSK} strokeWidth="18" /><path d="M-70 20 L-150 -50" stroke={DUSK} strokeWidth="24" strokeLinecap="round" /><path d="M-176 -30 L-128 -78" stroke={DUSK} strokeWidth="20" strokeLinecap="round" /><rect x="-80" y="-60" width="160" height="170" rx="22" fill={DUSK} /><rect x="-80" y="-10" width="160" height="26" fill={FINCH} /></g>;
export const Feeder: React.FC = () => <g><path d="M0 -170 V-110" stroke="#6B4A35" strokeWidth="8" /><path d="M-110 -60 L0 -130 L110 -60 Z" fill={BERRY} /><rect x="-64" y="-60" width="128" height="130" rx="12" fill="#CFE6F2" /><rect x="-64" y="0" width="128" height="70" fill="#D9A45B" /><rect x="-110" y="70" width="220" height="26" rx="13" fill="#6B4A35" /><g transform="translate(-86 40) scale(.62)"><Bird /></g></g>;
/** The finch: also the shop's letter carrier. */
export const Bird: React.FC<{flap?: number; letter?: boolean; c?: string}> = ({flap = 0, letter, c = FINCH}) => <g><path d="M-96 6 L-52 -16 L-50 22 Z" fill={DUSK} /><ellipse rx="64" ry="42" fill={c} /><circle cx="48" cy="-30" r="32" fill={c} /><path d="M76 -32 L104 -24 L76 -14 Z" fill={TERRA} /><circle cx="58" cy="-36" r="6" fill="#1E1613" /><path d={`M-30 -8 C-40 ${-90 * flap - 20} 20 ${-100 * flap - 20} 26 -6 C10 20 -20 20 -30 -8 Z`} fill={DUSK} />{letter ? <g transform="translate(96 14) rotate(8)"><Letter /></g> : null}</g>;
export const Letter: React.FC<{seal?: string}> = ({seal = BERRY}) => <g><rect x="-52" y="-34" width="104" height="70" rx="8" fill="#FFFDF6" stroke="#8FA3B3" strokeWidth="5" /><path d="M-50 -30 L0 8 L50 -30" fill="none" stroke="#8FA3B3" strokeWidth="5" /><circle cy="8" r="13" fill={seal} /></g>;
export const Item: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => <svg width={size} height={size} viewBox="-190 -190 380 380" style={{flexShrink: 0, overflow: 'visible', display: 'block'}}>{children}</svg>;
export const FF: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><circle cx="50" cy="50" r="49" fill={DEEP} /><path d="M26 82 C28 50 34 32 48 18" stroke="#BFE3C8" strokeWidth="6" fill="none" strokeLinecap="round" /><g transform="translate(56 56) scale(.42)"><Bird /></g></svg>;
export type Kind = 'fern' | 'can' | 'feeder' | 'bird';
export const Pic: React.FC<{kind: Kind; bg?: string; zoom?: number; dry?: number}> = ({kind, bg = DEW, zoom = 1, dry}) => <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}><rect x="-300" y="-300" width="1000" height="1000" fill={bg} /><rect x="-300" y="236" width="1000" height="500" fill="#fff" opacity=".6" /><ellipse cx="200" cy="262" rx="110" ry="13" fill="#000" opacity=".1" /><g transform={`translate(200 156) scale(${0.74 * zoom})`}>{kind === 'fern' ? <Fern dry={dry} /> : kind === 'can' ? <Can /> : kind === 'feeder' ? <Feeder /> : <g transform="scale(1.4)"><Bird /></g>}</g></svg>;

/* ---------- people ---------- */
export type Who = 'ada' | 'tom' | 'lin' | 'joy';
const P: Record<Who, [string, string, string, string]> = {ada: ['#F2C9A5', '#B5532E', FERN, DEW], tom: ['#8A5A3C', '#1E1613', FINCH, '#FFEBC2'], lin: ['#F0C6A0', '#1B1720', BERRY, PETAL], joy: ['#C98A5E', '#33211A', DUSK, '#DFE3F4']};
export const Face: React.FC<{who: Who; size: number; ring?: string; mood?: number}> = ({who, size, ring = '#fff', mood = 1}) => { const [skin, hair, top, bg] = P[who]; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(4, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: bg}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {who === 'ada' ? <path d="M200 74 C100 70 108 200 96 300 C130 320 150 300 156 280 H244 C250 300 270 320 304 300 C292 200 300 70 200 74 Z" fill={hair} /> : who === 'lin' ? <circle cx="200" cy="82" r="40" fill={hair} /> : who === 'joy' ? <circle cx="200" cy="160" r="106" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} /><ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} /><path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />
    {who === 'tom' ? <path d="M138 224 C142 296 258 296 262 224 C240 250 160 250 138 224 Z" fill={hair} /> : null}
    <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d={`M176 ${250 - 8 * mood} Q200 ${250 + 14 * mood} 224 ${250 - 8 * mood}`} stroke={who === 'tom' ? '#fff' : '#2A1C17'} strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };

/* ---------- one background for the whole reel: a garden that grows with every scene ---------- */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 24) * (1 - lin(g, start(12), start(12) + 24));
  const step = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0);
  const grown = 0.12 + 0.88 * Math.min(1, Math.max(0, (step - 3) / 7));
  const pan = step * 90 + g * 0.35;
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#0B1220', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.6px)'}}>
        <rect width="1080" height="1920" fill={tone('#13203A', '#D8EFF5')} /><circle cx="190" cy={760 - 200 * day} r="92" fill={tone('#D9DCC8', '#FFD977')} opacity=".85" />
        <g fill={tone('#17304A', '#BFE0C6')}>{[0, 1, 2, 3, 4].map((n) => <ellipse key={n} cx={((n * 430 - pan * 0.3) % 2150 + 2150) % 2150 - 420} cy="1180" rx="380" ry="230" />)}</g>
        <g stroke={tone('#2B3C5C', '#FFFFFF')} strokeWidth="24" strokeLinecap="round">{Array.from({length: 15}, (_, n) => { const x = ((n * 90 - pan * 0.6) % 1350 + 1350) % 1350 - 120; return <path key={n} d={`M${x} 1010 V1230`} />; })}<path d="M-20 1060 H1100 M-20 1170 H1100" strokeWidth="16" /></g>
        <rect y="1220" width="1080" height="720" fill={tone('#13291F', '#8CC58F')} /><path d="M0 1390 Q540 1340 1080 1390 V1920 H0 Z" fill={tone('#1D1A20', '#9A6B48')} />
        {Array.from({length: 8}, (_, n) => { const x = ((n * 190 - pan) % 1520 + 1520) % 1520 - 200, gr = Math.min(1, grown * (1 + (n % 3) * 0.12)); return <g key={n} transform={`translate(${x} 1390) scale(${0.55 + 0.75 * gr})`}><path d={`M0 0 C${Math.sin(g / 30 + n) * 10} -80 ${Math.sin(g / 30 + n) * 16} -150 ${Math.sin(g / 30 + n) * 20} -${60 + 170 * gr}`} stroke={tone('#24583D', FERN)} strokeWidth="13" fill="none" strokeLinecap="round" /><ellipse cx="34" cy={-50 - 40 * gr} rx="38" ry="15" fill={tone('#24583D', FERN)} transform={`rotate(-26 34 ${-50 - 40 * gr})`} /><ellipse cx="-32" cy={-80 - 50 * gr} rx="38" ry="15" fill={tone('#24583D', FERN)} transform={`rotate(26 -32 ${-80 - 50 * gr})`} /><g transform={`translate(${Math.sin(g / 30 + n) * 20} ${-70 - 170 * gr}) scale(${gr})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx="19" ry="33" cy="-28" transform={`rotate(${a})`} fill={tone('#5B4A66', [BERRY, FINCH, '#F08BA3', '#8C7BD0'][n % 4])} />)}<circle r="17" fill={tone('#8A7C58', '#FFE9A8')} /></g></g>; })}
        {Array.from({length: 4}, (_, n) => { const p = (g / 260 + n / 4) % 1, x = -160 + p * 1400, y = 640 + n * 120 + Math.sin(p * 9 + n) * 46; return <g key={n} transform={`translate(${x} ${y}) scale(.62)`} opacity={0.3 + 0.7 * day}><Bird flap={0.5 + 0.5 * Math.sin(g / 2.6 + n)} letter c={n % 2 ? '#F08BA3' : FINCH} /></g>; })}
        <rect width="1080" height="1920" fill="#0A1020" opacity={0.4 * (1 - day)} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(8,13,26,.98) 0, rgba(8,13,26,.92) ${ly(370)}px, rgba(8,13,26,.1) ${ly(620)}px, rgba(8,13,26,.1) ${ly(1340)}px, rgba(8,13,26,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(250,255,250,.98) 0, rgba(250,255,250,.94) ${ly(370)}px, rgba(250,255,250,.12) ${ly(620)}px, rgba(250,255,250,.12) ${ly(1330)}px, rgba(250,255,250,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFEFC0', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
