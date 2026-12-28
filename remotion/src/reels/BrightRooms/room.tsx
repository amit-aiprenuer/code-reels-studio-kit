import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const CLAY = '#D9714E', SAGE = '#7FA38C', HONEY = '#F2B84B', PLUM = '#6B4668', WOOD = '#9A6A44', LINEN = '#F6EBDD', INK = '#2B2430';

/* ---------- home products, each about 300 units tall with its origin at the centre ---------- */
export const Lamp: React.FC<{on?: number}> = ({on = 1}) => <g><path d="M-86 -40 L-190 170 H190 L86 -40 Z" fill="#FFE7A3" opacity={0.42 * on} /><path d="M-58 -150 H58 L98 -36 H-98 Z" fill={on > 0.5 ? HONEY : '#B9A98C'} /><path d="M-58 -150 H58 L64 -132 H-64 Z" fill="#fff" opacity=".35" /><rect x="-8" y="-36" width="16" height="60" fill={INK} /><path d="M-46 24 H46 C70 70 60 130 34 146 H-34 C-60 130 -70 70 -46 24 Z" fill={CLAY} /><path d="M-60 76 C-20 92 20 92 60 76" stroke="#fff" strokeWidth="8" fill="none" opacity=".7" /></g>;
export const Sofa: React.FC<{c?: string}> = ({c = SAGE}) => <g><rect x="-150" y="-70" width="300" height="130" rx="34" fill={c} /><path d="M0 -64 V20" stroke="#000" opacity=".12" strokeWidth="6" /><rect x="-132" y="8" width="264" height="62" rx="20" fill={c} /><rect x="-132" y="8" width="264" height="62" rx="20" fill="#fff" opacity=".2" /><rect x="-180" y="-16" width="58" height="102" rx="26" fill={c} /><rect x="122" y="-16" width="58" height="102" rx="26" fill={c} /><path d="M-130 86 V112 M130 86 V112" stroke={WOOD} strokeWidth="16" strokeLinecap="round" /><rect x="-108" y="-34" width="66" height="60" rx="14" fill={HONEY} transform="rotate(-10 -75 -4)" /></g>;
export const Vase: React.FC = () => <g><path d="M0 0 C-10 -60 -50 -90 -70 -140 M0 0 C0 -60 4 -110 0 -160 M0 0 C10 -60 44 -84 72 -128" stroke={SAGE} strokeWidth="9" fill="none" />{[[-72, -140], [0, -164], [74, -130], [-36, -96], [38, -92]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="24" fill={x % 4 ? HONEY : CLAY} />)}<path d="M-34 -10 H34 C34 24 76 50 66 104 C60 140 30 146 0 146 S-60 140 -66 104 C-76 50 -34 24 -34 -10 Z" fill={PLUM} /><path d="M-62 78 C-20 98 20 98 62 78" stroke="#fff" strokeWidth="8" fill="none" opacity=".6" /></g>;
export const Chair: React.FC = () => <g><path d="M-86 -140 C-60 -170 60 -170 86 -140 L96 40 H-96 Z" fill={CLAY} /><rect x="-120" y="-10" width="50" height="96" rx="24" fill="#BF5B3B" /><rect x="70" y="-10" width="50" height="96" rx="24" fill="#BF5B3B" /><rect x="-84" y="26" width="168" height="56" rx="20" fill="#E88A68" /><path d="M-90 86 L-104 146 M90 86 L104 146" stroke={WOOD} strokeWidth="15" strokeLinecap="round" /></g>;
export const Item: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => <svg width={size} height={size} viewBox="-200 -190 400 380" style={{flexShrink: 0, overflow: 'visible', display: 'block'}}>{children}</svg>;
export const Nest: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><circle cx="50" cy="50" r="48" fill={CLAY} /><path d="M22 52 L50 26 L78 52" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M28 60 H72 C70 78 60 80 50 80 S30 78 28 60 Z" fill={HONEY} /></svg>;

/* ---------- people ---------- */
export type Who = 'home' | 'fan' | 'dad' | 'gran' | 'teen';
const P: Record<Who, [string, string, string, string]> = {home: ['#C98A5E', '#33211A', PLUM, '#F6D9C4'], fan: ['#F2C9A5', '#7A4A24', '#1F7A4D', '#BFE3C8'], dad: ['#8A5A3C', '#1E1613', HONEY, '#CFE0EE'], gran: ['#F2C9A5', '#C9CDD3', SAGE, '#F3E2B8'], teen: ['#D9A07A', '#1E1613', CLAY, '#D9D2F0']};
export const Face: React.FC<{who: Who; size: number; ring?: string}> = ({who, size, ring = '#fff'}) => { const [skin, hair, top, bg] = P[who]; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(5, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: bg}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {who === 'home' ? <circle cx="200" cy="80" r="40" fill={hair} /> : who === 'teen' ? <path d="M200 74 C90 70 100 190 104 320 H296 C300 190 310 70 200 74 Z" fill={hair} /> : who === 'gran' ? <circle cx="200" cy="166" r="104" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} />
    {who === 'fan' ? <><path d="M140 300 Q200 350 260 300 L268 330 Q200 384 132 330 Z" fill="#fff" /><path d="M160 314 L156 344 M200 330 V362 M240 314 L244 344" stroke="#1F7A4D" strokeWidth="14" /></> : null}
    <ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} /><path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />
    {who === 'dad' ? <path d="M138 224 C142 296 258 296 262 224 C240 250 160 250 138 224 Z" fill={hair} /> : null}
    {who === 'gran' ? <g fill="none" stroke={INK} strokeWidth="6"><circle cx="172" cy="208" r="22" /><circle cx="228" cy="208" r="22" /><path d="M194 208 H206" /></g> : null}
    <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d={who === 'dad' ? 'M180 250 Q200 266 220 250' : 'M176 240 Q200 262 224 240'} stroke={who === 'dad' ? '#fff' : '#2A1C17'} strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };

/** A room scene for ads: wall, floor and one product as the hero. */
export const AdArt: React.FC<{kind: 'lamp' | 'sofa' | 'vase' | 'chair'; wall?: string; zoom?: number; on?: number; w?: number | string; h?: number | string}> = ({kind, wall = '#EED9C4', zoom = 1, on = 1, w = '100%', h = '100%'}) => (
  <svg width={w} height={h} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}><rect x="-400" y="-400" width="1200" height="1200" fill={wall} /><rect x="-400" y="300" width="1200" height="500" fill={WOOD} /><rect x="-400" y="292" width="1200" height="12" fill="#fff" opacity=".7" /><ellipse cx="200" cy="348" rx="150" ry="24" fill="#000" opacity=".14" />
    <g transform={`translate(200 ${kind === 'sofa' ? 236 : 200}) scale(${zoom})`}>{kind === 'lamp' ? <Lamp on={on} /> : kind === 'sofa' ? <Sofa /> : kind === 'vase' ? <Vase /> : <Chair />}</g></svg>
);

/* ---------- one background for the whole reel: a walk through a home ---------- */
const WALLS = ['#E9C9B0', '#C9D8CB', '#F0DDA8', '#D8C6DC', '#C8DCE6', '#EBC3B4', '#D6DFC4'];
const Room: React.FC<{n: number; g: number}> = ({n, g}) => {
  const x = n * 1080, k = n % 4;
  return <g transform={`translate(${x} 0)`}>
    <rect width="1081" height="1400" fill={WALLS[n % WALLS.length]} />{Array.from({length: 9}, (_, i) => <rect key={i} x={i * 120 + 50} width="10" height="1400" fill="#fff" opacity=".22" />)}
    <rect y="1400" width="1081" height="700" fill={WOOD} />{[1470, 1560, 1670].map((y) => <rect key={y} y={y} width="1081" height="5" fill="#000" opacity=".12" />)}<rect y="1376" width="1081" height="28" fill="#fff" opacity=".85" />
    {k % 2 ? <g><rect x="90" y="520" width="330" height="420" rx="14" fill="#fff" /><rect x="112" y="542" width="286" height="376" fill="#BFE3F5" /><circle cx="330" cy="610" r="36" fill="#FFE08A" /><path d="M255 542 V918 M112 730 H398" stroke="#fff" strokeWidth="14" /><path d="M70 500 H440 C420 700 400 860 360 960 C380 800 380 620 380 520 H130 C130 640 130 820 150 960 C104 860 86 700 70 500 Z" fill={CLAY} opacity=".85" /></g>
      : <g>{[[100, 540, 200, 250, SAGE], [330, 590, 160, 200, HONEY]].map(([a, b, w, h, c]) => <g key={Number(a)}><rect x={Number(a)} y={Number(b)} width={Number(w)} height={Number(h)} fill="#fff" stroke={WOOD} strokeWidth="12" /><circle cx={Number(a) + Number(w) / 2} cy={Number(b) + Number(h) / 2} r={Number(w) / 3.4} fill={String(c)} /></g>)}</g>}
    <g transform="translate(790 1010) scale(1.15)"><path d="M0 -330 V-160" stroke={INK} strokeWidth="7" transform="translate(0 -420)" /></g>
    <g transform={`translate(800 0) rotate(${Math.sin(g / 50 + n) * 1.6})`}><path d="M0 0 V560" stroke={INK} strokeWidth="8" /><path d="M-40 560 H40 L96 660 H-96 Z" fill={INK} /><circle cy="664" r="26" fill="#FFF0BD" /></g>
    <g transform="translate(330 1290) scale(1.35)">{k === 0 ? <Sofa c={SAGE} /> : k === 1 ? <Chair /> : k === 2 ? <Sofa c={PLUM} /> : <Chair />}</g>
    <g transform="translate(880 1270)"><rect x="-90" y="60" width="180" height="16" rx="8" fill={INK} /><path d="M-60 76 L-74 140 M60 76 L74 140" stroke={INK} strokeWidth="12" /><g transform="translate(0 -54) scale(.78)">{k % 2 ? <Vase /> : <Lamp />}</g></g>
    <rect x="1066" width="28" height="1400" fill="#fff" opacity=".9" />
  </g>;
};
/** Rooms are dark until the service is explained, then the lights come on. Every scene walks further through the home. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 22) * (1 - lin(g, start(12), start(12) + 24));
  const walk = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0) * 420 + 60 + Math.sin(g / 110) * 18;
  const first = Math.max(0, Math.floor(walk / 1080));
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#0B1322', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(2.4px)'}}>
        <g transform={`translate(${-walk} 0)`}>{[first, first + 1].map((n) => <Room key={n} n={n} g={g} />)}</g>
        <rect width="1080" height="1920" fill="#0A1326" opacity={0.7 * (1 - day)} />
        <g transform={`translate(${-walk} 0)`}>{[first, first + 1].map((n) => <g key={n}><circle cx={n * 1080 + 800} cy="700" r="330" fill="#FFE9B0" opacity={0.1 + 0.22 * day} /><circle cx={n * 1080 + 800} cy="690" r="150" fill="#FFF3CF" opacity={0.1 + 0.3 * day} /></g>)}</g>
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(7,14,28,.98) 0, rgba(7,14,28,.9) ${ly(370)}px, rgba(7,14,28,.15) ${ly(620)}px, rgba(7,14,28,.15) ${ly(1330)}px, rgba(7,14,28,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(252,247,240,.98) 0, rgba(252,247,240,.94) ${ly(370)}px, rgba(252,247,240,.2) ${ly(620)}px, rgba(252,247,240,.2) ${ly(1330)}px, rgba(252,247,240,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFE3A0', opacity: 0.45 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
