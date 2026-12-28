import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);
export const FOREST = '#2F6B4F', SUN = '#F5B84B', MINT = '#CFEBD9', CORAL = '#F0805A', BARK = '#22332B';

/* ---------- people and products ---------- */

export type Who = 'hiker' | 'camper' | 'climber' | 'gamer' | 'cook' | 'beauty' | 'driver';
const LOOK: Record<Who, {skin: string; hair: string; top: string; bg: string}> = {
  hiker: {skin: '#C98A5E', hair: '#33211A', top: SUN, bg: '#BFE3F2'},
  camper: {skin: '#F2C9A5', hair: '#B5652B', top: FOREST, bg: '#FFE3B8'},
  climber: {skin: '#8A5A3C', hair: '#1E1613', top: CORAL, bg: MINT},
  gamer: {skin: '#F2C9A5', hair: '#4B4E9B', top: '#2B2750', bg: '#7A5BD6'},
  cook: {skin: '#D9A07A', hair: '#33211A', top: '#FFFFFF', bg: '#F0B7A0'},
  beauty: {skin: '#F2C9A5', hair: '#E0A84B', top: '#E05A8C', bg: '#F9C6D9'},
  driver: {skin: '#A9714B', hair: '#22222A', top: '#3A3F48', bg: '#A7B0BA'},
};
/** Head and shoulders in a 400 box. */
export const Person: React.FC<{who: Who; bare?: boolean}> = ({who, bare}) => {
  const {skin, hair, top, bg} = LOOK[who];
  return (
    <g>
      {bare ? null : <rect x="-400" y="-400" width="1200" height="1200" fill={bg} />}
      {who === 'beauty' ? <path d="M200 62 C90 58 84 160 92 230 C98 290 82 330 100 372 H300 C318 330 302 290 308 230 C316 160 310 58 200 62 Z" fill={hair} /> : who === 'camper' ? <g fill={hair}><circle cx="112" cy="300" r="34" /><circle cx="288" cy="300" r="34" /><path d="M200 70 C104 66 100 170 106 290 H294 C300 170 296 66 200 70 Z" /></g> : null}
      <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} />
      {who === 'hiker' || who === 'climber' ? <path d="M112 318 V420 M288 318 V420" stroke={BARK} strokeWidth="22" /> : null}
      <ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} />
      {who === 'hiker' ? <><path d="M126 178 C120 88 280 88 274 178 Z" fill={FOREST} /><rect x="118" y="160" width="164" height="30" rx="15" fill={SUN} /><circle cx="200" cy="96" r="20" fill={SUN} /></>
        : who === 'climber' ? <><path d="M122 176 C118 84 282 84 278 176 Z" fill="#E9ECEF" /><path d="M150 112 V170 M200 98 V170 M250 112 V170" stroke="#B9C2C9" strokeWidth="12" /></>
        : who === 'cook' ? <><path d="M130 160 V110 C90 100 100 40 150 52 C170 16 240 16 252 52 C300 42 310 100 270 112 V160 Z" fill="#fff" stroke="#E3E3E3" strokeWidth="4" /></>
        : who === 'driver' ? <><path d="M124 176 C122 96 278 96 276 176 Z" fill="#D92D20" /><path d="M250 170 H330 V188 H140 Z" fill="#A81F15" /></>
        : <path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />}
      {who === 'gamer' ? <><path d="M116 200 C108 70 292 70 284 200" fill="none" stroke="#15132E" strokeWidth="18" /><rect x="98" y="180" width="38" height="66" rx="16" fill="#22E0C8" /><rect x="264" y="180" width="38" height="66" rx="16" fill="#22E0C8" /></> : null}
      <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d="M176 240 Q200 262 224 240" stroke="#2A1C17" strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>
  );
};
export const Face: React.FC<{who: Who; size: number; ring?: string}> = ({who, size, ring = '#fff'}) => <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(5, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}><Person who={who} /></svg></div>;
/** The sample product: 120 wide, 300 tall, origin at its centre. */
export const Bottle: React.FC = () => <g><rect x="-28" y="-150" width="56" height="46" rx="12" fill={BARK} /><path d="M-14 -150 C-14 -184 14 -184 14 -150" fill="none" stroke={BARK} strokeWidth="10" /><path d="M-40 -104 H40 Q58 -92 58 -66 V126 Q58 150 34 150 H-34 Q-58 150 -58 126 V-66 Q-58 -92 -40 -104 Z" fill={FOREST} /><path d="M-44 -60 V120" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".25" /><path d="M0 -26 L34 44 H-34 Z M0 8 L42 84 H-42 Z" fill={SUN} /><rect x="-6" y="84" width="12" height="22" fill={SUN} /></g>;
export const Pack: React.FC = () => <g><path d="M-80 -60 C-80 -150 80 -150 80 -60 V120 Q80 146 54 146 H-54 Q-80 146 -80 120 Z" fill={CORAL} /><path d="M-26 -126 C-26 -166 26 -166 26 -126" fill="none" stroke={BARK} strokeWidth="13" /><rect x="-56" y="20" width="112" height="90" rx="18" fill="#D9633E" /><path d="M-56 44 H56" stroke={SUN} strokeWidth="9" /><path d="M0 -84 L22 -40 H-22 Z" fill={SUN} /></g>;
export const Lantern: React.FC<{glow?: number}> = ({glow = 1}) => <g><circle r="150" fill="#FFE08A" opacity={0.3 * glow} /><path d="M-40 -90 C-40 -150 40 -150 40 -90" fill="none" stroke={BARK} strokeWidth="12" /><rect x="-52" y="-96" width="104" height="30" rx="10" fill={FOREST} /><rect x="-44" y="-66" width="88" height="126" rx="10" fill="#FFE9A8" /><circle r="26" cy="0" fill="#fff" /><rect x="-58" y="58" width="116" height="42" rx="12" fill={FOREST} /></g>;
export const Badge: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0}}><circle cx="50" cy="50" r="48" fill={FOREST} /><path d="M50 18 L70 52 H30 Z M50 36 L76 76 H24 Z" fill={SUN} /></svg>;

/** A small landscape to put behind a product or a creator. */
export const Place: React.FC<{kind: 'hike' | 'camp' | 'stream'; w: number | string; h: number | string; view?: string; children?: React.ReactNode}> = ({kind, w, h, view = '0 0 800 800', children}) => (
  <svg width={w} height={h} viewBox={view} preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
    <rect x="-800" y="-800" width="2400" height="2400" fill={kind === 'camp' ? '#2B3B63' : '#BFE6F5'} />
    {kind === 'camp' ? <><circle cx="640" cy="130" r="50" fill="#FFF3C9" />{Array.from({length: 16}, (_, i) => <circle key={i} cx={(i * 137) % 800} cy={(i * 71) % 330} r="4" fill="#fff" opacity=".8" />)}</> : <circle cx="630" cy="150" r="66" fill="#FFE08A" />}
    <path d="M-300 520 L60 210 L220 360 L420 130 L640 380 L780 270 L1200 560 V900 H-300 Z" fill={kind === 'camp' ? '#3F5480' : '#8FBFCB'} /><path d="M420 130 L360 200 L410 220 L436 190 L480 206 Z M60 210 L14 250 L62 268 L104 252 Z" fill="#fff" />
    <path d="M-300 600 C0 470 260 560 460 520 S900 520 1200 610 V1600 H-300 Z" fill={kind === 'camp' ? '#27473F' : '#6FAE84'} />
    <path d="M-300 700 C60 600 420 720 1200 640 V1700 H-300 Z" fill={kind === 'camp' ? '#1D382F' : '#4E9068'} />
    {[[40, 640, 1], [150, 660, 0.7], [690, 640, 0.9], [780, 680, 1.2]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-9" y="0" width="18" height="36" fill={BARK} /><path d="M0 -150 L52 -54 H-52 Z M0 -104 L66 8 H-66 Z" fill={kind === 'camp' ? '#173127' : FOREST} /></g>)}
    {kind === 'camp' ? <><path d="M300 690 L430 480 L560 690 Z" fill={CORAL} /><path d="M400 690 L430 560 L460 690 Z" fill="#FFE9A8" /></> : kind === 'stream' ? <path d="M330 640 C420 690 300 740 400 800 S360 960 480 1100 H900 C660 960 640 860 590 800 S500 700 450 640 Z" fill="#8ED8FF" /> : <path d="M380 640 C460 690 330 740 420 800 S380 960 470 1100" fill="none" stroke="#E9D2A6" strokeWidth="44" strokeLinecap="round" />}
    {children}
  </svg>
);

/* ---------- one background for the whole reel ---------- */

const t3 = start(3), t10 = start(10) - 4, tc = G(10, 'coordinated');
/** A mountain trail: starry night, sunrise when the service is explained, and the walk goes a little higher with every scene. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const day = lin(g, t3, t3 + 30) * (1 - lin(g, start(12), start(12) + 24));
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const climb = Array.from({length: 13}, (_, n) => (n ? e(start(n), 80) : 0)).reduce((a, b) => a + b, 0);
  const pan = (depth: number) => `translate(${-climb * 46 * depth - Math.sin(g / 120) * 16 * depth} ${climb * 15 * depth})`;
  const fog = e(t10, 20) - e(tc, 34);
  const sun = e(t3, 90);
  const tree = (x: number, y: number, s: number, c: string) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-10" y="0" width="20" height="50" fill={tone('#0A1512', '#5B4232')} /><path d="M0 -190 L60 -80 H-60 Z M0 -130 L78 0 H-78 Z" fill={c} /></g>;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: tone('#0A1830', '#DDF1F7'), overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.6px)'}}>
        <g opacity={1 - day}>{Array.from({length: 60}, (_, n) => <circle key={n} cx={(n * 211) % 1080} cy={360 + ((n * 97) % 520)} r={2 + (n % 3)} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(g / 24 + n))} />)}<circle cx="820" cy="560" r="54" fill="#EAF2FF" /></g>
        <circle cx="800" cy={900 - 330 * sun} r="92" fill="#FFD977" opacity={day} /><circle cx="800" cy={900 - 330 * sun} r="170" fill="#FFE9A8" opacity={0.4 * day} />
        <g transform={pan(0.3)}><path d="M-300 1060 L120 640 L300 820 L560 520 L860 860 L1060 700 L1400 980 L1700 760 L2100 1100 V2200 H-300 Z" fill={tone('#142A47', '#A9CFDA')} /><path d="M560 520 L470 624 L540 650 L590 606 L660 634 Z M120 640 L56 704 L122 730 L184 704 Z M1700 760 L1640 806 L1700 830 L1764 808 Z" fill={tone('#8FA9C9', '#FFFFFF')} /></g>
        <g transform={pan(0.6)}><path d="M-300 1200 C0 1000 300 1130 620 1040 S1200 1130 1500 1030 S2000 1100 2300 1040 V2300 H-300 Z" fill={tone('#10233A', '#84BB95')} />{Array.from({length: 13}, (_, n) => tree(-60 + n * 170, 1140 + ((n * 53) % 50), 0.7, tone('#0C1C2E', '#5E9E78')))}</g>
        <g transform={pan(1)}><path d="M-300 1380 C100 1240 500 1360 900 1270 S1600 1370 2400 1260 V2400 H-300 Z" fill={tone('#0B1A28', '#5C9C73')} /><path d="M-200 1900 C300 1700 200 1560 620 1480 S1100 1400 1500 1330 S2000 1300 2300 1250" fill="none" stroke={tone('#3A4A57', '#EFDCB4')} strokeWidth="46" strokeLinecap="round" /><path d="M-200 1900 C300 1700 200 1560 620 1480 S1100 1400 1500 1330 S2000 1300 2300 1250" fill="none" stroke={tone('#6E8496', '#FFFFFF')} strokeWidth="6" strokeDasharray="4 30" strokeLinecap="round" />{Array.from({length: 9}, (_, n) => tree(-40 + n * 260, 1360 + ((n * 71) % 60), 1.15, tone('#081521', FOREST)))}</g>
        {[0, 1, 2].map((n) => <ellipse key={n} cx={((g * (1.2 + n * 0.5) + n * 500) % 1900) - 400} cy={900 + n * 170} rx="560" ry="120" fill="#EEF3F5" opacity={0.75 * Math.max(0, fog)} />)}
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${tone('rgba(6,16,30,.98)', 'rgba(244,250,250,.98)')} 0, ${tone('rgba(6,16,30,.9)', 'rgba(244,250,250,.93)')} ${ly(370)}px, ${tone('rgba(6,16,30,.2)', 'rgba(244,250,250,.15)')} ${ly(600)}px, ${tone('rgba(6,16,30,.2)', 'rgba(244,250,250,.15)')} ${ly(1330)}px, ${tone('rgba(6,16,30,.98)', 'rgba(244,250,250,.98)')} ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#FFD9A8, #FFBE8A 60%, #FFEBD0)', opacity: 0.55 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
