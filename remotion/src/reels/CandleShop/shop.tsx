import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const PINE = '#2F5D50', AMBER = '#F4A63A', CREAM = '#FBF1E1', PLUM = '#7A3E55', COCOA = '#4A2F27', ROSE = '#E08A7B';

/* ---------- products: origin at the centre, about 300 tall ---------- */
export type Scent = 'cedar' | 'vanilla' | 'citrus';
const SC: Record<Scent, [string, string, string]> = {cedar: [PINE, '#DDEBE2', 'Cedar'], vanilla: ['#C69A62', '#FFF4DF', 'Vanilla'], citrus: ['#E2772E', '#FFE6C7', 'Citrus']};
/** Jar candle. lit 0..1 lights the flame and its glow; plain hides the label. */
export const Candle: React.FC<{scent?: Scent; lit?: number; plain?: boolean; dull?: boolean}> = ({scent = 'cedar', lit = 1, plain, dull}) => {
  const f = useCurrentFrame();
  const [c, l, n] = dull ? ['#8E9399', '#D6D9DC', ''] : SC[scent];
  const w = Math.sin(f / 4) * 5 + Math.sin(f / 2.3) * 3;
  return <g>
    {lit > 0 ? <><circle cy="-120" r={190 + w * 2} fill="#FFD27A" opacity={0.2 * lit} /><circle cy="-126" r={96 + w} fill="#FFE3A3" opacity={0.38 * lit} /></> : null}
    <path d="M0 -62 V-96" stroke={COCOA} strokeWidth="7" strokeLinecap="round" />
    {lit > 0 ? <g opacity={lit}><path d={`M0 -92 C-30 -112 -18 -146 ${w} -182 C24 -146 30 -112 0 -92 Z`} fill="#FF9D2E" /><path d={`M0 -96 C-14 -108 -8 -126 ${w * 0.5} -146 C12 -126 14 -108 0 -96 Z`} fill="#FFF3B8" /></g> : null}
    <rect x="-104" y="-74" width="208" height="222" rx="26" fill={c} opacity=".92" /><rect x="-104" y="-74" width="208" height="40" rx="20" fill={l} /><ellipse cy="-58" rx="92" ry="13" fill="#fff" opacity=".6" /><path d="M-84 -18 V118" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity=".28" />
    {plain ? null : <><rect x="-66" y="-8" width="132" height="112" rx="12" fill={l} /><text x="0" y="46" textAnchor="middle" fontFamily="DM Sans" fontWeight="900" fontSize="32" fill={dull ? '#8E9399' : COCOA}>{dull ? '- - -' : n}</text><path d="M-34 66 H34" stroke={c} strokeWidth="6" strokeLinecap="round" /></>}
  </g>;
};
export const Mug: React.FC<{c?: string}> = ({c = ROSE}) => <g><path d="M70 -40 C130 -50 130 60 66 56" fill="none" stroke={c} strokeWidth="24" /><path d="M-80 -80 H80 V70 Q80 110 40 110 H-40 Q-80 110 -80 70 Z" fill={c} /><ellipse cy="-80" rx="80" ry="16" fill="#fff" opacity=".6" /></g>;
export const Throw: React.FC<{c?: string}> = ({c = PLUM}) => <g>{[0, 1, 2].map((i) => <rect key={i} x="-130" y={-40 + i * 50} width="260" height="46" rx="22" fill={c} opacity={1 - i * 0.12} />)}<path d="M-60 -36 V110 M0 -36 V110 M60 -36 V110" stroke="#fff" strokeWidth="6" opacity=".35" /></g>;
export const Parcel: React.FC<{c?: string}> = ({c = '#D9A871'}) => <g><rect x="-110" y="-90" width="220" height="190" rx="12" fill={c} /><rect x="-24" y="-90" width="48" height="190" fill="#F3DDBB" /><path d="M-110 -40 H110" stroke="#B98950" strokeWidth="5" /></g>;
export const Item: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => <svg width={size} height={size} viewBox="-190 -200 380 380" style={{flexShrink: 0, overflow: 'visible', display: 'block'}}>{children}</svg>;
export const Hearth: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><circle cx="50" cy="50" r="49" fill={PINE} /><path d="M24 82 V44 C24 14 76 14 76 44 V82 Z" fill={CREAM} /><path d="M50 78 C30 70 36 50 50 32 C64 50 70 70 50 78 Z" fill={AMBER} /></svg>;
/** Product photograph: candle on a table in evening light. */
export const Photo: React.FC<{scent?: Scent; zoom?: number; lit?: number; good?: boolean}> = ({scent = 'cedar', zoom = 1, lit = 1, good = true}) => <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
  <rect x="-400" y="-400" width="1200" height="1200" fill={good ? {cedar: '#5D7F6F', vanilla: '#C9A27C', citrus: '#E9A877'}[scent] : '#C4C8CC'} />{good ? <><circle cx="300" cy="90" r="120" fill="#fff" opacity=".12" /><rect x="-400" y="292" width="1200" height="500" fill="#8A5A3C" /><rect x="-400" y="288" width="1200" height="10" fill="#B97F56" /><path d="M40 300 C40 230 80 180 60 120 M60 220 C90 200 100 190 104 160 M50 260 C20 236 14 220 14 190" stroke="#DDEBE2" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".8" /></> : <rect x="-400" y="300" width="1200" height="500" fill="#AEB3B8" />}
  <ellipse cx="200" cy="340" rx="120" ry="16" fill="#000" opacity=".2" /><g transform={`translate(${good ? 210 : 176} ${good ? 214 : 226}) rotate(${good ? 0 : -7}) scale(${(good ? 0.86 : 0.7) * zoom})`}><Candle scent={scent} lit={good ? lit : 0} dull={!good} /></g></svg>;

/* ---------- people ---------- */
export type Who = 'ivy' | 'ben' | 'rosa' | 'omar';
const P: Record<Who, [string, string, string, string]> = {ivy: ['#F2C9A5', '#33211A', PLUM, '#F7DCE2'], ben: ['#C98A5E', '#2A1C17', AMBER, '#DDEBE2'], rosa: ['#8A5A3C', '#1E1613', ROSE, '#FFE6C7'], omar: ['#D9A07A', '#1E1613', PINE, '#E3EAF3']};
export const Face: React.FC<{who: Who; size: number; ring?: string; mood?: number}> = ({who, size, ring = '#fff', mood = 1}) => { const [skin, hair, top, bg] = P[who]; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(4, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: bg}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {who === 'ivy' ? <path d="M200 72 C96 68 104 180 108 270 H292 C296 180 304 68 200 72 Z" fill={hair} /> : who === 'rosa' ? <circle cx="200" cy="150" r="112" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} /><ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} /><path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />
    {who === 'omar' ? <path d="M138 224 C142 296 258 296 262 224 C240 250 160 250 138 224 Z" fill={hair} /> : null}
    <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d={`M176 ${250 - 8 * mood} Q200 ${250 + 14 * mood} 224 ${250 - 8 * mood}`} stroke={who === 'omar' ? '#fff' : '#2A1C17'} strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };

/* ---------- one background for the whole reel: a shop wall of shelves above a moving belt ---------- */
const goods = (k: number, lit: number) => k === 0 ? <Candle scent="cedar" lit={lit} /> : k === 1 ? <Mug /> : k === 2 ? <Candle scent="citrus" lit={lit} /> : k === 3 ? <Throw /> : k === 4 ? <Candle scent="vanilla" lit={lit} /> : k === 5 ? <Mug c="#8FB5A5" /> : <Throw c={AMBER} />;
/** The shop is closed and dark until the service is explained; then it opens, and one more shelf of candles is lit in every scene. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 24) * (1 - lin(g, start(12), start(12) + 24));
  const step = Array.from({length: 13}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0);
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const belt = (g * 2.4) % 330;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#0B1220', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(2px)'}}>
        <rect width="1080" height="1920" fill={tone('#172033', '#F3DFC4')} />{Array.from({length: 10}, (_, n) => <rect key={n} x={n * 120} width="4" height="1920" fill="#000" opacity=".06" />)}
        {[0, 1, 2].map((r) => { const y = 740 + r * 270, dir = r % 2 ? -1 : 1; const x0 = ((step * 150 * dir + g * 0.35 * dir) % 1610 + 1610) % 1610; return <g key={r}><rect y={y} width="1080" height="24" fill={tone('#2B3448', '#A9714B')} /><rect y={y + 24} width="1080" height="12" fill="#000" opacity=".14" />{Array.from({length: 7}, (_, n) => { const x = ((n * 230 + x0) % 1610) - 230; return <g key={n} transform={`translate(${x + 100} ${y - 80}) scale(.56)`}>{goods((n + r * 3) % 7, day * Math.min(1, Math.max(0, step - 3 - r * 1.6)))}</g>; })}</g>; })}
        <rect y="1410" width="1080" height="44" fill={tone('#202A3D', '#5B6570')} /><rect y="1454" width="1080" height="500" fill={tone('#0F1727', '#E4C9A6')} />{Array.from({length: 13}, (_, n) => <circle key={n} cx={n * 90 + ((g * 2.4) % 90)} cy="1432" r="13" fill={tone('#39465F', '#8A96A3')} />)}
        {Array.from({length: 5}, (_, n) => <g key={n} transform={`translate(${n * 330 - 200 + belt} 1352) scale(.6)`}><Parcel /></g>)}
        <rect width="1080" height="1920" fill="#0A1020" opacity={0.62 * (1 - day)} />
        <circle cx="540" cy="900" r="620" fill="#FFD48A" opacity={0.06 * (1 - day) + 0.1 * day} />
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(8,13,26,.98) 0, rgba(8,13,26,.9) ${ly(370)}px, rgba(8,13,26,.12) ${ly(620)}px, rgba(8,13,26,.12) ${ly(1330)}px, rgba(8,13,26,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(255,250,242,.98) 0, rgba(255,250,242,.94) ${ly(370)}px, rgba(255,250,242,.22) ${ly(620)}px, rgba(255,250,242,.22) ${ly(1330)}px, rgba(255,250,242,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFD48A', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
