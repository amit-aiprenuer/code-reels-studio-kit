import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {FPS, fontFamily, lin} from '../../kit/theme';
import voice from './voice.json';

export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);
export const PLUM = '#5B3A8C', LILAC = '#D9C8F5', PEACH = '#FFC2A1', CREAM = '#FFF3E8', ROSE = '#F28CA6';

/* ---------- pictures ---------- */

export type Kind = 'waves' | 'bob' | 'curls' | 'colour' | 'scissors' | 'mirror' | 'chair' | 'sale' | 'blur' | 'quote' | 'cat';
const Face: React.FC<{hair: string; skin: string; shape: 'waves' | 'bob' | 'curls'; top: string}> = ({hair, skin, shape, top}) => (
  <g>
    {shape === 'waves' ? <path d="M200 62 C96 58 86 150 96 210 C104 262 70 292 88 352 C120 392 280 392 312 352 C330 292 296 262 304 210 C314 150 304 58 200 62 Z" fill={hair} />
      : shape === 'bob' ? <path d="M200 66 C104 62 92 140 92 196 V262 C92 282 140 288 150 270 H250 C260 288 308 282 308 262 V196 C308 140 296 62 200 66 Z" fill={hair} />
      : <g fill={hair}>{[[200, 92, 66], [138, 118, 58], [262, 118, 58], [108, 178, 52], [292, 178, 52], [104, 236, 46], [296, 236, 46], [130, 284, 38], [270, 284, 38]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />)}</g>}
    <path d="M168 250 H232 V312 H168 Z" fill={skin} /><path d="M72 400 C76 332 124 306 168 302 Q200 332 232 302 C276 306 324 332 328 400 Z" fill={top} />
    <ellipse cx="200" cy="196" rx="68" ry="82" fill={skin} />
    <path d={shape === 'bob' ? 'M130 184 C132 106 268 106 270 184 C240 158 160 158 130 184 Z' : 'M130 190 C128 104 220 96 270 186 C236 178 206 156 194 136 C182 160 156 180 130 190 Z'} fill={hair} />
    <circle cx="174" cy="202" r="6" fill="#33203F" /><circle cx="226" cy="202" r="6" fill="#33203F" /><path d="M178 236 Q200 256 222 236" stroke="#33203F" strokeWidth="6" fill="none" strokeLinecap="round" />
  </g>
);
export const Art: React.FC<{kind: Kind; w: number | string; h: number | string}> = ({kind, w, h}) => (
  <svg width={w} height={h} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
    {kind === 'waves' ? <><rect x="-400" width="1200" height="400" fill={LILAC} /><circle cx="200" cy="200" r="170" fill="#EADFFB" /><Face shape="waves" hair="#8A4B2E" skin="#F2C9A5" top={PLUM} /></>
      : kind === 'bob' ? <><rect x="-400" width="1200" height="400" fill={PEACH} /><circle cx="200" cy="200" r="170" fill="#FFD9C4" /><Face shape="bob" hair="#2B1E2F" skin="#D9A07A" top={CREAM} /></>
      : kind === 'curls' ? <><rect x="-400" width="1200" height="400" fill={CREAM} /><circle cx="200" cy="200" r="170" fill="#FBE0CC" /><Face shape="curls" hair="#5A2E22" skin="#A9714B" top={ROSE} /></>
      : kind === 'colour' ? <><rect x="-400" width="1200" height="400" fill={PEACH} /><path d="M90 220 H270 C270 300 240 340 180 340 S90 300 90 220 Z" fill={PLUM} /><ellipse cx="180" cy="220" rx="90" ry="26" fill={ROSE} /><path d="M220 210 L318 70" stroke="#fff" strokeWidth="24" strokeLinecap="round" /><path d="M196 238 L244 178 L262 192 L222 252 Z" fill="#33203F" /></>
      : kind === 'scissors' ? <><rect x="-400" width="1200" height="400" fill={LILAC} /><g fill="none" stroke={PLUM} strokeWidth="24" strokeLinecap="round"><path d="M160 268 L286 78 M240 268 L114 78" /><circle cx="140" cy="302" r="38" /><circle cx="260" cy="302" r="38" /></g><circle cx="200" cy="208" r="11" fill={CREAM} /></>
      : kind === 'mirror' ? <><rect x="-400" width="1200" height="400" fill={PLUM} /><circle cx="200" cy="180" r="118" fill="#CFE6F2" stroke={PEACH} strokeWidth="18" /><path d="M140 220 L232 110 M176 246 L262 144" stroke="#fff" strokeWidth="14" strokeLinecap="round" opacity=".7" />{Array.from({length: 10}, (_, i) => <circle key={i} cx={200 + 150 * Math.cos((i * Math.PI) / 5)} cy={180 + 150 * Math.sin((i * Math.PI) / 5)} r="13" fill="#FFE9A8" />)}<rect x="60" y="346" width="280" height="22" rx="11" fill={PEACH} /></>
      : kind === 'chair' ? <><rect x="-400" width="1200" height="400" fill={CREAM} /><rect x="130" y="70" width="140" height="150" rx="30" fill={PLUM} /><rect x="106" y="214" width="188" height="48" rx="24" fill={ROSE} /><path d="M96 178 V236 M304 178 V236" stroke="#33203F" strokeWidth="18" strokeLinecap="round" /><path d="M200 262 V338 M140 346 H260" stroke="#33203F" strokeWidth="20" strokeLinecap="round" /></>
      : kind === 'sale' ? <><rect x="-400" width="1200" height="400" fill="#D92D20" /><text x="200" y="250" textAnchor="middle" fontFamily={fontFamily} fontWeight="900" fontSize="136" fill="#fff" transform="rotate(-8 200 200)">SALE</text></>
      : kind === 'blur' ? <><rect x="-400" width="1200" height="400" fill="#5F655E" /><g opacity=".85">{[[120, 150, 90, '#8A7F6A'], [260, 230, 110, '#3F4A4C'], [200, 320, 80, '#A08E70'], [320, 90, 60, '#77806F']].map(([x, y, r, c]) => <React.Fragment key={String(x)}><circle cx={x} cy={y} r={r} fill={c as string} opacity=".5" /><circle cx={x} cy={y} r={Number(r) * 0.75} fill={c as string} opacity=".5" /></React.Fragment>)}</g></>
      : kind === 'quote' ? <><rect x="-400" width="1200" height="400" fill="#2D8A4E" /><text x="200" y="190" textAnchor="middle" fontFamily="Georgia, serif" fontSize="58" fill="#FFF58A">Dream big</text><text x="200" y="262" textAnchor="middle" fontFamily="Georgia, serif" fontSize="58" fill="#FFF58A">every day</text></>
      : <><rect x="-400" width="1200" height="400" fill="#F6C500" /><path d="M110 160 L120 70 L180 122 H220 L280 70 L290 160 C304 280 250 320 200 320 S96 280 110 160 Z" fill="#55565A" /><circle cx="164" cy="200" r="16" fill="#D8F26B" /><circle cx="236" cy="200" r="16" fill="#D8F26B" /><path d="M186 240 H214 L200 256 Z" fill="#F28CA6" /></>}
  </svg>
);
export const Moon: React.FC<{size: number; c?: string}> = ({size, c = PEACH}) => <svg width={size} height={size} viewBox="0 0 60 60" style={{flexShrink: 0}}><path d="M40 6 A26 26 0 1 0 54 42 A21 21 0 1 1 40 6 Z" fill={c} /></svg>;

/* ---------- one background for the whole reel ---------- */

const t3 = start(3), t10 = start(10) - 4, fix = G(10, 'cohesive');
const RANDOM: Kind[] = ['sale', 'blur', 'quote', 'cat', 'sale', 'blur', 'cat'];
const PLANNED: Kind[] = ['waves', 'colour', 'mirror', 'bob', 'scissors', 'chair', 'curls'];
const SPEED = [5.2, -3.4, 7.5, -6.1, 4.1];
const STEP = 60;
/** Columns of posts: each scrolls its own way at first; from the explanation on they move as one, one post every two seconds. */
export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const day = lin(g, t3, t3 + 30) * (1 - lin(g, start(12), start(12) + 24));
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const e = (a: number, d: number) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const planned = (c: number) => e(t3 + 10 + c * 6, 34) - e(t10, 18) + e(fix + c * 5, 26);
  const k = Math.max(0, g - t3 - 60) / STEP;
  const steps = Math.floor(k) + Easing.bezier(0.6, 0, 0.1, 1)(Math.min(1, (k % 1) * 2.2));
  const H = 420, N = 7;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: tone('#0B1730', '#F3ECFA'), overflow: 'hidden', perspective: 1900}}>
      <div style={{position: 'absolute', left: -420, top: -260, width: 1920, height: 2500, transform: `rotateX(16deg) rotateZ(-9deg) translateX(${Math.sin(g / 160) * 30}px)`, filter: 'blur(2.5px)'}}>
        {SPEED.map((s, c) => {
          const own = s * (g < t3 ? g : t3 + 40 * (1 - Math.exp(-(g - t3) / 40)));
          const rest = s * (t3 + 40);
          const y = own + (Math.round(rest / H) * H - rest) * e(t3, 60) + steps * H;
          const o = Math.min(1, Math.max(0, planned(c)));
          return Array.from({length: N}, (_, n) => {
            const span = N * H;
            const top = ((((n * H + y) % span) + span) % span) - H;
            const tilt = (1 - o) * (((n * 13 + c * 7) % 9) - 4);
            return <div key={`${c}-${n}`} style={{position: 'absolute', left: c * 390, top, width: 360, height: 390, borderRadius: 34, overflow: 'hidden', rotate: `${tilt}deg`, scale: String(1 - 0.08 * Math.sin(Math.PI * o))}}>
              <div style={{position: 'absolute', inset: 0, opacity: 1 - o}}><Art kind={RANDOM[(n * 3 + c * 2) % 7]} w="100%" h="100%" /></div>
              <div style={{position: 'absolute', inset: 0, opacity: o}}><Art kind={PLANNED[(n + c * 3) % 7]} w="100%" h="100%" /></div>
            </div>;
          });
        })}
      </div>
      <div style={{position: 'absolute', inset: 0, background: tone('rgba(6,16,36,.72)', 'rgba(248,245,252,.5)')}} />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${tone('rgba(6,16,36,.98)', 'rgba(248,245,252,.98)')} 0, ${tone('rgba(6,16,36,.92)', 'rgba(248,245,252,.94)')} ${ly(370)}px, ${tone('rgba(6,16,36,0)', 'rgba(248,245,252,0)')} ${ly(600)}px, ${tone('rgba(6,16,36,0)', 'rgba(248,245,252,0)')} ${ly(1330)}px, ${tone('rgba(6,16,36,.98)', 'rgba(248,245,252,.98)')} ${ly(1530)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#E9D3FF, #FFD3BD 60%, #FFF1E6)', opacity: 0.55 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
