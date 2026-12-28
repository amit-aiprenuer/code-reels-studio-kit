import React from 'react';
import {interpolateColors} from 'remotion';
import {center, fontFamily} from '../../kit/theme';
import {serif} from '../../kit/motion';
import {mix} from '../../kit/service';
import {LOB, OSW} from '../Branding/brew';

/** Original artwork for Maple Bloom Florals, a fictional florist. */
export const M = {green: '#1F4D3A', blush: '#F9D5D3', coral: '#C9304C', cream: '#FFF6EC', leaf: '#5E8C5A', butter: '#F4C257', rose: '#EE8C99'};
export const COMIC = '"Comic Sans MS", cursive';
export const COURIER = '"Courier New", monospace';
export const TIMES = '"Times New Roman", serif';

/** W3C contrast ratio between two hex colours. */
export const contrast = (a: string, b: string) => {
  const lum = (h: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const Rose: React.FC<{x: number; y: number; r: number; c: string; d: string}> = ({x, y, r, c, d}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="0" cy="-27" rx="27" ry="25" fill={c} stroke={d} strokeWidth="2.5" transform={`rotate(${a})`} />)}
    {[30, 102, 174, 246, 318].map((a) => <ellipse key={a} cx="0" cy="-14" rx="19" ry="17" fill={c} stroke={d} strokeWidth="2.5" transform={`rotate(${a})`} />)}
    <circle r="13" fill={d} /><path d="M-7 2 C-6 -8 7 -8 7 1 C7 8 -2 8 -2 2" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
  </g>
);
const Daisy: React.FC<{x: number; y: number; r: number; c?: string}> = ({x, y, r, c = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    {Array.from({length: 12}, (_, i) => <ellipse key={i} cx="0" cy="-31" rx="8.5" ry="19" fill={c} stroke="#E9DCD0" strokeWidth="1.5" transform={`rotate(${i * 30})`} />)}
    <circle r="14" fill={M.butter} />
  </g>
);
const Tulip: React.FC<{x: number; y: number; r: number; c: string; d: string; a?: number}> = ({x, y, r, c, d, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`}>
    <path d="M-34 -36 C-30 -8 -34 34 0 42 C34 34 30 -8 34 -36 L15 -14 L0 -46 L-15 -14 Z" fill={c} />
    <path d="M0 -46 C-20 -18 -20 22 0 42 C20 22 20 -18 0 -46 Z" fill={d} />
  </g>
);
const Leaf: React.FC<{x: number; y: number; s: number; a: number; c?: string}> = ({x, y, s, a, c = M.leaf}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0 C-30 -34 -26 -96 0 -130 C26 -96 30 -34 0 0 Z" fill={c} /><path d="M0 0 V-116" stroke="rgba(255,255,255,.35)" strokeWidth="3" /></g>
);
/** Wrapped bouquet, drawn in a 640 x 600 box. Pass a mismatched w/h to stretch it. */
export const Bouquet: React.FC<{w: number; h: number; wrap?: string}> = ({w, h, wrap = '#E8CFA9'}) => (
  <svg width={w} height={h} viewBox="0 0 640 600" preserveAspectRatio="none" style={{display: 'block', overflow: 'visible'}}>
    {([[190, 260, 1.35, -58], [240, 210, 1.3, -30], [320, 180, 1.25, 0], [400, 210, 1.3, 30], [450, 260, 1.35, 58], [150, 320, 1.1, -78], [490, 320, 1.1, 78]] as const).map(([x, y, s, a], i) => <Leaf key={i} x={x} y={y} s={s} a={a} c={i % 2 ? M.leaf : '#3F7350'} />)}
    <path d="M150 300 L490 300 L392 590 Q320 604 248 590 Z" fill={wrap} />
    <path d="M150 300 L320 372 L248 590 Z" fill="rgba(255,255,255,.28)" /><path d="M490 300 L320 372 L392 590 Z" fill="rgba(90,50,20,.12)" />
    <Tulip x={208} y={128} r={50} c="#E0627A" d="#EE8C99" a={-20} /><Tulip x={432} y={128} r={50} c="#E0627A" d="#EE8C99" a={20} />
    <Tulip x={320} y={84} r={54} c="#E9A93C" d="#F4C257" />
    <Daisy x={140} y={226} r={46} /><Daisy x={500} y={226} r={46} /><Daisy x={320} y={196} r={44} />
    <Rose x={232} y={248} r={66} c="#F0A2AC" d="#D9677B" /><Rose x={408} y={248} r={66} c="#F0A2AC" d="#D9677B" />
    <Rose x={320} y={308} r={76} c="#E4576B" d="#B32E48" />
    <Daisy x={196} y={330} r={34} /><Daisy x={446} y={330} r={34} />
    <path d="M228 486 L412 486 L404 514 L236 514 Z" fill={M.coral} />
    <path d="M314 504 L280 580 L306 572 L322 510 Z M326 504 L360 580 L334 572 L318 510 Z" fill="#A82440" />
    <path d="M320 500 C290 452 236 458 240 496 C244 534 296 536 320 500 Z M320 500 C350 452 404 458 400 496 C396 534 344 536 320 500 Z" fill="#E4576B" stroke="#A82440" strokeWidth="5" />
    <rect x="304" y="484" width="32" height="32" rx="10" fill="#A82440" />
  </svg>
);

const JUNK: [string, number, number, number, string, string, number, string?][] = [
  ['WEDDINGS', 40, 40, 116, OSW, '#1D4ED8', -5],
  ['Gift cards!!', 520, 70, 62, COMIC, '#C026D3', 8, '#FDE047'],
  ['* Free ribbon', 40, 560, 44, COURIER, '#7C2D12', 0],
  ['We deliver', 34, 760, 82, TIMES, '#B91C1C', -9],
  ['HOUSE PLANTS', 430, 850, 66, OSW, '#fff', 4, '#15803D'],
];
export const FADED = '#CFD66A';
export const PALE = '#EDF39A';
export type FlyerState = {junk?: number; grow?: number; con?: number; f1?: number; f2?: number; line?: number; pic?: number; shake?: number};
export const CLEAN: FlyerState = {junk: 1, grow: 1, con: 1, f1: 1, f2: 1, line: 1, pic: 1};
/** The flyer at 900 x 1180, from messy (all 0) to finished (all 1). Each value is one repair. */
export const Flyer: React.FC<FlyerState & {scale?: number}> = ({junk = 0, grow = 0, con = 0, f1 = 0, f2 = 0, line = 0, pic = 0, shake = 0, scale = 1}) => {
  const bx = mix(mix(330, 400, grow), 110, pic);
  const by = mix(mix(330, 520, grow), 372, pic);
  const bw = mix(mix(540, 480, grow), 680, pic);
  const bh = mix(mix(230, 300, grow), 640, pic);
  const wob = (i: number) => (shake ? Math.sin(shake * 0.9 + i * 2.1) * 4 : 0); // shake = frame number while shaking
  const line0 = (x: number, rot: number): React.CSSProperties => ({position: 'absolute', left: 0, width: 900, textAlign: 'center', whiteSpace: 'nowrap', translate: `${mix(x, 0, line)}px 0`, rotate: `${mix(rot, 0, line)}deg`});
  return (
    <div style={{width: 900 * scale, height: 1180 * scale, position: 'relative'}}>
      <div style={{position: 'absolute', width: 900, height: 1180, scale: String(scale), transformOrigin: '0 0', overflow: 'hidden', background: interpolateColors(con, [0, 1], [PALE, M.cream])}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - junk, background: 'repeating-conic-gradient(from 0deg at 60% 45%, rgba(250,204,21,.6) 0 10deg, transparent 10deg 20deg)'}} />
        <div style={{position: 'absolute', left: bx, top: by}}><Bouquet w={bw} h={bh} /></div>
        {JUNK.map(([t, x, y, s, ff, c, r, bg], i) => (
          <div key={t} style={{position: 'absolute', left: x, top: y, fontFamily: ff, fontSize: s, fontWeight: 700, color: c, background: bg, padding: bg ? '6px 24px' : 0, whiteSpace: 'nowrap', rotate: `${r + wob(i)}deg`, opacity: 1 - Math.min(1, junk * 1.6), scale: String(1 - 0.5 * junk)}}>{t}</div>
        ))}
        <div style={{...line0(mix(-215, -62, grow), -4), top: mix(mix(250, 60, grow), 48, line), fontFamily: f1 > 0.5 ? serif : LOB, fontStyle: f1 > 0.5 ? 'italic' : undefined, fontWeight: f1 > 0.5 ? 600 : 400, fontSize: mix(64, 176, grow) * (f1 > 0.5 ? 0.94 : 1), lineHeight: 0.98, color: interpolateColors(con, [0, 1], [FADED, M.green])}}>Spring<br />bouquets</div>
        <div style={{...line0(140, 3), top: mix(1000, 1008, line)}}>
          <span style={{display: 'inline-block', padding: '14px 44px', borderRadius: 99, fontFamily: f2 > 0.5 ? fontFamily : COURIER, fontWeight: 800, fontSize: mix(30, 54, grow), color: interpolateColors(con, [0, 1], ['#C6CB74', '#FFFFFF']), background: interpolateColors(con, [0, 1], ['rgba(31,77,58,0)', M.green])}}>Order by Friday</span>
        </div>
        <div style={{...line0(-190, -2), top: 1112, fontFamily: f2 > 0.5 ? fontFamily : COMIC, fontWeight: 700, fontSize: 36, color: interpolateColors(con, [0, 1], ['#A3A85A', M.green])}}>Maple Bloom Florals</div>
      </div>
    </div>
  );
};

/** The same campaign laid out for any size. */
export const Piece: React.FC<{w: number; h: number; bg?: string; cta?: boolean}> = ({w, h, bg = M.blush, cta = true}) => {
  const wide = w / h > 1.5;
  const tall = h / w > 1.3;
  const dark = bg === M.green;
  const u = wide ? h * 0.27 : tall ? w * 0.2 : w * 0.16;
  const b = wide ? h * 0.98 : tall ? w * 0.94 : w * 0.58;
  return (
    <div style={{width: w, height: h, position: 'relative', overflow: 'hidden', background: bg, flexShrink: 0}}>
      <div style={{position: 'absolute', ...(wide ? {right: h * 0.08, top: h * 0.04} : tall ? {left: w * 0.03, bottom: h * 0.03} : {right: w * 0.01, bottom: h * 0.02})}}><Bouquet w={b} h={b * 0.94} wrap={bg === M.blush ? M.cream : undefined} /></div>
      <div style={{position: 'absolute', left: wide ? h * 0.18 : tall ? 0 : w * 0.07, right: tall ? 0 : undefined, top: wide ? h * 0.13 : tall ? h * 0.07 : h * 0.06, textAlign: tall ? 'center' : 'left', color: dark ? M.cream : M.green}}>
        <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: u, lineHeight: 0.98}}>Spring<br />bouquets</div>
        {cta ? <div style={{display: 'inline-block', marginTop: u * 0.3, padding: `${u * 0.1}px ${u * 0.28}px`, borderRadius: 99, background: dark ? M.cream : M.green, color: dark ? M.green : '#fff', fontFamily, fontWeight: 800, fontSize: u * 0.32, whiteSpace: 'nowrap'}}>Order by Friday</div> : null}
      </div>
    </div>
  );
};

/** Nine posts, 300 px each: before = nine different looks, after = one campaign. */
export const Feed: React.FC<{after: boolean}> = ({after}) => {
  const t = (txt: string, bg: string, c: string, ff: string, s: number, r = 0) => <div style={{...center, width: 300, height: 300, background: bg, color: c, fontFamily: ff, fontSize: s, fontWeight: 700, lineHeight: 1.05, textAlign: 'center'}}><span style={{rotate: `${r}deg`}}>{txt}</span></div>;
  const pic = (bg: string, w: number, h: number, wrap?: string) => <div style={{...center, width: 300, height: 300, background: bg, overflow: 'hidden'}}><div style={{flexShrink: 0}}><Bouquet w={w} h={h} wrap={wrap} /></div></div>;
  const say = (txt: string, bg: string, c: string) => <div style={{...center, width: 300, height: 300, background: bg, color: c, fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 60, lineHeight: 1.05, textAlign: 'center'}}>{txt}</div>;
  const tiles = after
    ? [<Piece w={300} h={300} />, pic(M.green, 270, 254), say('Fresh every Friday', M.cream, M.green), say('Hand tied', M.green, M.cream), <Piece w={300} h={300} bg={M.cream} />, pic(M.blush, 270, 254, M.cream), pic(M.cream, 270, 254), say('For someone lovely', M.blush, M.green), <Piece w={300} h={300} bg={M.green} />]
    : [t('SALE!!!', '#FDE047', '#DC2626', OSW, 96, -10), pic('#9CA3AF', 420, 170), t('we are open', '#fff', '#6B7280', COURIER, 34), t('Happy Monday', '#A21CAF', '#FDE047', LOB, 66), t('ROSES 4 U', '#111827', '#22C55E', COMIC, 58, 6), pic('#84CC16', 150, 300), t('Closed Sunday', '#1D4ED8', '#93C5FD', TIMES, 54), pic('#F472B6', 460, 220), t('GIFT CARDS', '#EA580C', '#fff', OSW, 80)];
  return <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 300px)', gap: 12, padding: 18, background: '#fff', borderRadius: 40, width: 924, boxSizing: 'content-box'}}>{tiles.map((x, i) => <div key={i} style={{width: 300, height: 300, borderRadius: 14, overflow: 'hidden'}}>{x}</div>)}</div>;
};
