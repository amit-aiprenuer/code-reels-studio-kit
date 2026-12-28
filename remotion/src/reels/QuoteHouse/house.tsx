import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const BRICK = '#C9623F', TEAL = '#1F7F86', SAND = '#F3E4CC', SUN = '#F6B73C', INK = '#22303C', LEAF = '#6FA567';

/* ---------- people ---------- */
export type Who = 'sam' | 'mia' | 'joe' | 'ana' | 'lee' | 'kai';
const P: Record<Who, [string, string, string, string]> = {sam: ['#C98A5E', '#33211A', TEAL, '#CDE8EA'], mia: ['#F2C9A5', '#A5482A', '#6B5BB5', '#E4DEF7'], joe: ['#8A5A3C', '#1E1613', SUN, '#FBE7BE'], ana: ['#D9A07A', '#1E1613', BRICK, '#F8D9CD'], lee: ['#F2C9A5', '#2B2430', LEAF, '#DCEBD6'], kai: ['#A9714B', '#22222A', '#F28C28', '#D6E3EE']};
/** kai wears the helmet: he is on the Stonehaven team. */
export const Face: React.FC<{who: Who; size: number; ring?: string}> = ({who, size, ring = '#fff'}) => { const [skin, hair, top, bg] = P[who]; return (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', border: `${Math.max(4, size * 0.035)}px solid ${ring}`, boxSizing: 'border-box', flexShrink: 0, background: bg}}><svg width="100%" height="100%" viewBox="20 40 360 360" style={{display: 'block'}}>
    {who === 'mia' ? <path d="M200 70 C88 66 98 200 100 330 H300 C302 200 312 66 200 70 Z" fill={hair} /> : who === 'ana' ? <circle cx="200" cy="84" r="42" fill={hair} /> : null}
    <path d="M166 250 H234 V316 H166 Z" fill={skin} /><path d="M56 420 C62 336 118 308 166 304 Q200 336 234 304 C282 308 338 336 344 420 Z" fill={top} />
    {who === 'kai' ? <path d="M120 316 L150 420 M280 316 L250 420" stroke="#FFF3C2" strokeWidth="20" /> : null}
    <ellipse cx="200" cy="198" rx="70" ry="84" fill={skin} />
    {who === 'kai' ? <><path d="M120 170 C120 76 280 76 280 170 Z" fill={SUN} /><rect x="104" y="162" width="192" height="22" rx="11" fill="#D9951C" /><rect x="186" y="88" width="28" height="78" rx="12" fill="#FFD98A" /></> : <path d="M130 190 C122 88 278 88 270 190 C240 172 220 150 206 134 C184 164 156 182 130 190 Z" fill={hair} />}
    {who === 'joe' ? <path d="M138 224 C142 296 258 296 262 224 C240 250 160 250 138 224 Z" fill={hair} /> : null}
    {who === 'lee' ? <g fill="none" stroke={INK} strokeWidth="6"><circle cx="172" cy="208" r="22" /><circle cx="228" cy="208" r="22" /><path d="M194 208 H206" /></g> : null}
    <circle cx="173" cy="208" r="7" fill="#2A1C17" /><circle cx="227" cy="208" r="7" fill="#2A1C17" /><path d="M176 242 Q200 264 224 242" stroke={who === 'joe' ? '#fff' : '#2A1C17'} strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg></div>); };
/** A visitor nobody knows yet. */
export const Shadow: React.FC<{size: number; c?: string}> = ({size, c = '#7F98B4'}) => <svg width={size} height={size * 1.1} viewBox="0 0 100 110" style={{display: 'block', flexShrink: 0}}><circle cx="50" cy="32" r="24" fill={c} /><path d="M8 108 C8 70 26 62 50 62 S92 70 92 108 Z" fill={c} /></svg>;
/** The fictional contractor's mark. */
export const Stone: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><rect width="100" height="100" rx="26" fill={BRICK} /><path d="M18 52 L50 22 L82 52" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /><path d="M28 60 H47 V70 H28 Z M53 60 H72 V70 H53 Z M28 75 H38 V84 H28 Z M43 75 H58 V84 H43 Z M63 75 H72 V84 H63 Z" fill="#fff" /></svg>;
/** Kitchen picture for the landing page: an old room on the left, the finished one on the right. */
export const Kitchen: React.FC<{done?: number}> = ({done = 1}) => <svg width="100%" height="100%" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
  {[0, 1].map((n) => <g key={n} clipPath={n ? 'url(#kdone)' : undefined}><rect width="400" height="260" fill={n ? '#EAF3EF' : '#C9C3B8'} /><rect y="210" width="400" height="50" fill={n ? '#C89B6B' : '#8E877C'} /><rect x="24" y="30" width="110" height="64" rx="6" fill={n ? TEAL : '#A39B8D'} /><rect x="266" y="30" width="110" height="64" rx="6" fill={n ? TEAL : '#A39B8D'} transform={n ? undefined : 'rotate(5 320 62)'} /><rect x="158" y="26" width="84" height="74" rx="6" fill={n ? '#BFE6FF' : '#B4B9BC'} /><path d="M200 26 V100 M158 62 H242" stroke="#fff" strokeWidth="6" /><rect x="24" y="132" width="352" height="16" rx="5" fill={n ? '#fff' : '#7D766B'} /><rect x="32" y="148" width="336" height="64" fill={n ? TEAL : '#A39B8D'} />{[110, 200, 290].map((x) => <path key={x} d={`M${x} 150 V210`} stroke="#fff" opacity=".5" strokeWidth="4" />)}{n ? <><circle cx="80" cy="118" r="14" fill={SUN} /><path d="M196 132 V112 C196 100 214 100 214 112" stroke={INK} strokeWidth="6" fill="none" /></> : null}</g>)}
  <defs><clipPath id="kdone"><rect width={400 * done} height="260" /></clipPath></defs><path d={`M${400 * done} 0 V260`} stroke="#fff" strokeWidth={done > 0 && done < 1 ? 6 : 0} />
</svg>;

/* ---------- one background for the whole reel: a house built scene by scene ---------- */
/** Night: a blueprint. When the service is explained the drawing turns real, and each later scene finishes one more part. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const day = lin(g, start(4), start(4) + 24) * (1 - lin(g, start(11), start(11) + 24));
  const step = Array.from({length: 12}, (_, n) => (n ? e(start(n), 70) : 0)).reduce((a, b) => a + b, 0);
  const pan = -40 - step * 58 - Math.sin(g / 120) * 14;
  const on = (n: number) => e(start(n) + 4, 26) * day;
  const line = {fill: 'none', stroke: '#7FD0FF', strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const wins: [number, number][] = [[210, 900], [560, 900], [1120, 900], [1420, 900], [210, 1180], [1420, 1180]];
  const drop = (n: number) => `translate(0 ${(1 - on(n)) * -120})`;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: '#0A1C38', overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: 'blur(1.8px)'}}>
        <g opacity={(1 - day) * 0.5}>{Array.from({length: 28}, (_, n) => <path key={n} d={`M${((n * 60 + pan) % 1680 + 1680) % 1680 - 60} 0 V1920`} stroke="#2F67A3" strokeWidth={n % 4 ? 1.5 : 3.5} />)}{Array.from({length: 33}, (_, n) => <path key={n} d={`M0 ${n * 60} H1080`} stroke="#2F67A3" strokeWidth={n % 4 ? 1.5 : 3.5} />)}</g>
        <g opacity={day}><rect width="1080" height="1920" fill="#CDEBF5" /><circle cx={860 + pan * 0.1} cy="560" r="80" fill="#FFE08A" />{[0, 1, 2].map((n) => <g key={n} transform={`translate(${((g * 0.7 + n * 520) % 1700) - 300} ${500 + n * 90})`} fill="#fff" opacity=".85"><circle cx="60" cy="40" r="44" /><circle cx="120" cy="24" r="56" /><circle cx="186" cy="42" r="42" /><rect x="50" y="40" width="150" height="44" rx="22" /></g>)}</g>
        <g transform={`translate(${pan} 0)`}>
          <g opacity={day}><rect x="-200" y="1400" width="2400" height="600" fill="#8DBB7C" /><path d="M780 1400 H980 L1080 1920 H640 Z" fill="#E4D6BF" /></g>
          <g opacity={on(4)}><rect x="120" y="800" width="1520" height="600" fill={SAND} />{Array.from({length: 9}, (_, r) => Array.from({length: 13}, (_, c) => <rect key={`${r}${c}`} x={126 + c * 118 + (r % 2) * 40} y={808 + r * 66} width="104" height="54" rx="6" fill="#E6CFAE" opacity=".6" />))}</g>
          <g opacity={on(5)} transform={drop(5)}>{wins.map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="170" height="180" rx="10" fill="#fff" /><rect x={x + 14} y={y + 14} width="142" height="152" fill={on(9) > 0.5 ? '#FFE7A3' : '#9ED3EC'} /><path d={`M${x + 85} ${y + 14} V${y + 166} M${x + 14} ${y + 90} H${x + 156}`} stroke="#fff" strokeWidth="9" /></g>)}</g>
          <g opacity={on(6)} transform={drop(6)}><rect x="800" y="1090" width="180" height="310" rx="14" fill={TEAL} /><rect x="826" y="1120" width="128" height="100" rx="8" fill="#BFE6EE" /><circle cx="950" cy="1266" r="11" fill={SUN} /></g>
          <g opacity={on(7)} transform={drop(7)}><path d="M40 810 L420 500 H1340 L1720 810 Z" fill={BRICK} />{[580, 660, 740].map((y) => <path key={y} d={`M${420 - (y - 500) * 1.22} ${y} H${1340 + (y - 500) * 1.22}`} stroke="#A84E30" strokeWidth="8" />)}<rect x="1180" y="430" width="100" height="150" fill="#8E4229" /></g>
          <g opacity={on(8)}>{[[60, 1400, 1], [640, 1410, 0.7], [1130, 1410, 0.8], [1680, 1400, 1.1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${Number(s) * on(8)})`} fill={LEAF}><circle cx="0" cy="-60" r="70" /><circle cx="70" cy="-40" r="56" /><circle cx="-66" cy="-36" r="50" /></g>)}</g>
          <g opacity={(1 - day) * 0.75} {...line}><path d="M120 800 H1640 V1400 H120 Z M40 810 L420 500 H1340 L1720 810 Z M1180 500 V430 H1280 V500 M-200 1400 H2000" />{wins.map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y} h170 v180 h-170 Z M${x + 85} ${y} v180 M${x} ${y + 90} h170`} />)}<path d="M800 1400 V1090 H980 V1400" /><path d="M120 1460 H1640 M120 1440 v40 M1640 1440 v40" strokeWidth="3" /></g>
        </g>
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day, background: `linear-gradient(rgba(6,18,38,.98) 0, rgba(6,18,38,.9) ${ly(370)}px, rgba(6,18,38,.1) ${ly(620)}px, rgba(6,18,38,.1) ${ly(1330)}px, rgba(6,18,38,.98) ${ly(1530)}px)`}} />
      <div style={{position: 'absolute', inset: 0, opacity: day, background: `linear-gradient(rgba(246,251,253,.98) 0, rgba(246,251,253,.94) ${ly(370)}px, rgba(246,251,253,.2) ${ly(620)}px, rgba(246,251,253,.2) ${ly(1330)}px, rgba(246,251,253,.98) ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: '#FFE9B8', opacity: 0.45 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
