import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {C, FPS, lin} from '../../kit/theme';
import voice from './voice.json';

/** One background for the whole reel: a kitchen that starts as a blueprint and is built, part by part, as the content becomes useful.
 * It depends only on the reel's own clock, so scene fades are invisible. */
export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);

type Cam = {at: number; d: number; x: number; y: number; z: number; blur: number};
const CAMS: Cam[] = [
  {at: 0, d: 1, x: 700, y: 640, z: 1.35, blur: 3},
  {at: 4, d: 200, x: 980, y: 600, z: 1.2, blur: 3},
  {at: start(1), d: 70, x: 1350, y: 620, z: 1.0, blur: 2},
  {at: start(2), d: 70, x: 760, y: 620, z: 1.3, blur: 5},
  {at: start(3), d: 80, x: 1150, y: 640, z: 0.92, blur: 0},
  {at: start(4), d: 70, x: 1600, y: 640, z: 1.25, blur: 5},
  {at: start(5), d: 70, x: 560, y: 640, z: 1.3, blur: 5},
  {at: start(6), d: 70, x: 1100, y: 640, z: 1.05, blur: 4},
  {at: start(7), d: 70, x: 1500, y: 600, z: 1.3, blur: 5},
  {at: start(8), d: 70, x: 900, y: 600, z: 1.25, blur: 5},
  {at: start(9), d: 70, x: 1300, y: 660, z: 1.2, blur: 5},
  {at: start(10), d: 80, x: 1000, y: 640, z: 1.1, blur: 4},
  {at: start(11), d: 80, x: 1450, y: 640, z: 1.1, blur: 3},
  {at: start(12), d: 80, x: 1100, y: 640, z: 0.86, blur: 2},
];
const ease = Easing.bezier(0.5, 0, 0.12, 1);
const BLUE = '#2F6F92', DEEP = '#235872', WOOD = '#D9A066', BRASS = '#F4C257', STONE = '#F6F1E7';

/** Each part: when it is built (reel frame), its fill shapes, and the same outline for the blueprint. */
const t3 = start(3), t10 = G(10, 'practical') - 6;
const rect = (x: number, y: number, w: number, h: number, fill: string, r = 8) => ({x, y, w, h, fill, r});
const PARTS: {n: number; shapes: ReturnType<typeof rect>[]}[] = [
  {n: 0, shapes: [rect(120, 520, 2000, 220, '#E4EEF2', 0)]}, // tiles
  {n: 1, shapes: [rect(120, 780, 330, 330, BLUE), rect(470, 780, 330, 330, BLUE), rect(1160, 780, 330, 330, BLUE), rect(1510, 780, 330, 330, BLUE)]}, // lower cabinets
  {n: 2, shapes: [rect(100, 738, 1760, 46, STONE, 6)]}, // counter
  {n: 3, shapes: [rect(820, 780, 320, 330, '#3C4852'), rect(850, 850, 260, 190, '#1C2730', 14), rect(850, 806, 260, 18, '#BFC9D1', 9)]}, // oven
  {n: 4, shapes: [rect(120, 180, 240, 300, BLUE), rect(380, 180, 240, 300, BLUE), rect(1330, 180, 240, 300, BLUE), rect(1590, 180, 240, 300, BLUE)]}, // upper cabinets
  {n: 5, shapes: [rect(860, 360, 240, 110, '#BFC9D1'), rect(930, 160, 100, 200, '#A9B6C0', 0)]}, // hood
  {n: 6, shapes: [rect(1890, 240, 280, 870, '#D5DEE4', 18), rect(1910, 460, 14, 160, '#7D8D99', 7), rect(1910, 680, 14, 260, '#7D8D99', 7)]}, // fridge
];
const PartBlock: React.FC<{p: number; draw: number; line: string; shapes: ReturnType<typeof rect>[]}> = ({p, draw, line, shapes}) => (
  <g>
    {shapes.map((s, i) => <rect key={`l${i}`} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} fill="none" stroke={line} strokeWidth="5" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} opacity={0.9 * (1 - p)} />)}
    {p > 0 ? <g opacity={Math.min(1, p * 1.6)} transform={`translate(0 ${(1 - p) * -60})`}>{shapes.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} fill={s.fill} />)}</g> : null}
  </g>
);

export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const v = (k: 'x' | 'y' | 'z' | 'blur') => CAMS.slice(1).reduce((a, c, n) => a + (c[k] - CAMS[n][k]) * interpolate(g, [c.at, c.at + c.d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}), CAMS[0][k]);
  const day = lin(g, t3, t3 + 30) * (1 - lin(g, start(12), start(12) + 24));
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const e = (a: number, d = 22) => interpolate(g, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  // built during the explanation, back to a blueprint for Oakridge's "before", then built again
  const built = (n: number) => e(t3 + 24 + n * 26) - e(start(10) - 4, 14) + e(t10 + n * 14);
  const draw = (n: number) => e(-30 + n * 9, 60);
  const line = tone('#5CC8FF', '#6FA9C9');
  const x = v('x') + Math.sin(g / 80) * 14, y = v('y'), z = v('z'), blur = v('blur');
  const layer = (depth: number) => `translate(${540 - x * z * depth - 1100 * z * (1 - depth)} ${940 - y * z * depth - 640 * z * (1 - depth)}) scale(${z})`;
  const b = built(8);
  const lamp = (cx: number, k: number) => <g key={cx}><path d={`M${cx} -500 V${190 + k}`} stroke={tone('#2E5D80', '#7D8D99')} strokeWidth="6" /><path d={`M${cx - 60} ${260 + k} Q${cx - 54} ${190 + k} ${cx} ${190 + k} Q${cx + 54} ${190 + k} ${cx + 60} ${260 + k} Z`} fill={b > 0.05 ? interpolateColors(b, [0, 1], ['#16344D', BRASS]) : 'none'} stroke={b > 0.9 ? 'none' : line} strokeWidth="5" /><circle cx={cx} cy={270 + k} r="22" fill="#FFF4CF" opacity={b} /><path d={`M${cx - 60} ${262 + k} L${cx - 220} ${760 + k} H${cx + 220} L${cx + 60} ${262 + k} Z`} fill="#FFE9A8" opacity={0.16 * b} /></g>;
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: tone('#0A2338', '#F3EEE4'), overflow: 'hidden'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
        <g transform={layer(1)}>
          <g opacity={mixDay(day)}>{Array.from({length: 46}, (_, n) => <path key={n} d={`M${-900 + n * 90} -900 V2400`} stroke={line} strokeWidth="1.6" opacity="0.28" />)}{Array.from({length: 38}, (_, n) => <path key={`h${n}`} d={`M-900 ${-900 + n * 90} H3200`} stroke={line} strokeWidth="1.6" opacity="0.28" />)}</g>
          <rect x="-900" y="1110" width="4100" height="1300" fill={tone('#0D2C45', '#D9B88C')} opacity={0.35 + 0.65 * day} /><path d="M-900 1110 H3200" stroke={line} strokeWidth="5" opacity={0.6} />
          {Array.from({length: 9}, (_, n) => <path key={n} d={`M-900 ${1170 + n * (50 + n * 9)} H3200`} stroke={tone('#17405F', '#C9A373')} strokeWidth="4" />)}
          {PARTS.map((p) => <PartBlock key={p.n} p={Math.min(1, Math.max(0, built(p.n)))} draw={draw(p.n)} line={line} shapes={p.shapes} />)}
          {/* tile joints, door lines and handles appear with their parts */}
          <g opacity={built(0) * 0.7} stroke="#C5D6DE" strokeWidth="3">{Array.from({length: 24}, (_, n) => <path key={n} d={`M${120 + n * 84} 520 V738`} />)}<path d="M120 592 H2120 M120 665 H2120" /></g>
          <g opacity={built(1)} fill="none" stroke={DEEP} strokeWidth="6">{[120, 470, 1160, 1510].map((q) => <React.Fragment key={q}><rect x={q + 24} y="804" width="282" height="282" rx="6" /><path d={`M${q + 125} 850 H${q + 205}`} stroke={BRASS} strokeWidth="12" strokeLinecap="round" /></React.Fragment>)}</g>
          <g opacity={built(4)} fill="none" stroke={DEEP} strokeWidth="6">{[120, 380, 1330, 1590].map((q) => <React.Fragment key={q}><rect x={q + 20} y="200" width="200" height="260" rx="6" /><path d={`M${q + 185} 380 V430`} stroke={BRASS} strokeWidth="12" strokeLinecap="round" /></React.Fragment>)}</g>
          {/* window */}
          <g transform="translate(1130 170)"><rect width="170" height="290" rx="10" fill={interpolateColors(day, [0, 1], ['#10314B', '#BFE6FA'])} stroke={line} strokeWidth="8" /><path d="M85 0 V290 M0 145 H170" stroke={tone('#5CC8FF', '#FFFFFF')} strokeWidth="8" /></g>
          <g opacity={built(7)} transform={`translate(0 ${(1 - built(7)) * -50})`}><path d="M560 738 V690 H640 V738 Z" fill={WOOD} /><path d="M600 690 C560 640 566 600 586 570 M600 690 C606 640 600 600 604 556 M600 690 C640 640 636 610 622 574" stroke="#4E9A51" strokeWidth="16" fill="none" strokeLinecap="round" /><ellipse cx="1690" cy="722" rx="90" ry="18" fill={WOOD} /><circle cx="1656" cy="694" r="30" fill="#E8804A" /><circle cx="1712" cy="692" r="32" fill="#F2B544" /></g>
        </g>
        <g transform={layer(1.18)}>
          {lamp(700, 0)}{lamp(1100, 0)}{lamp(1500, 0)}
          <g opacity={0.9}><PartBlock p={Math.min(1, Math.max(0, built(9)))} draw={draw(6)} line={line} shapes={[rect(560, 1130, 1080, 60, STONE, 10), rect(620, 1190, 960, 420, WOOD, 6)]} /></g>
        </g>
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${tone('rgba(6,20,35,.97)', 'rgba(245,248,250,.97)')} 0, ${tone('rgba(6,20,35,.88)', 'rgba(245,248,250,.9)')} ${ly(350)}px, ${tone('rgba(6,20,35,.25)', 'rgba(245,248,250,.12)')} ${ly(560)}px, ${tone('rgba(6,20,35,.25)', 'rgba(245,248,250,.12)')} ${ly(1360)}px, ${tone('rgba(6,20,35,.96)', 'rgba(245,248,250,.97)')} ${ly(1550)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#FFE3B0, #FFD08A 55%, #FFF1D8)', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0}} /></Full>
    </AbsoluteFill></Full>
  );
};
/** Blueprint grid: strong at night, faint by day. */
const mixDay = (d: number) => 1 - 0.6 * d;

/* ---------- small pictures used on the cards ---------- */

export const Thumb: React.FC<{kind: 'kitchen' | 'plan' | 'lights' | 'counter'; w: number; h: number}> = ({kind, w, h}) => (
  <svg width={w} height={h} viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
    {kind === 'kitchen' ? <><rect width="400" height="240" fill="#F3EEE4" /><rect y="190" width="400" height="50" fill="#D9B88C" /><rect x="30" y="120" width="340" height="76" fill={BLUE} /><path d="M115 120 V196 M200 120 V196 M285 120 V196" stroke={DEEP} strokeWidth="4" /><rect x="22" y="108" width="356" height="14" fill={STONE} stroke="#D8D0BF" strokeWidth="2" /><rect x="30" y="20" width="90" height="62" fill={BLUE} /><rect x="280" y="20" width="90" height="62" fill={BLUE} /><rect x="160" y="22" width="80" height="60" fill="#BFE6FA" stroke="#fff" strokeWidth="6" /></>
      : kind === 'plan' ? <><rect width="400" height="240" fill="#0F3A5A" /><path d="M40 30 H360 V210 H40 Z M40 120 H150 M230 30 V100 M230 150 V210" fill="none" stroke="#8ED8FF" strokeWidth="7" /><path d="M150 120 A60 60 0 0 1 210 180" fill="none" stroke="#8ED8FF" strokeWidth="4" strokeDasharray="8 8" /><rect x="250" y="50" width="90" height="34" fill="none" stroke="#8ED8FF" strokeWidth="5" /></>
      : kind === 'lights' ? <><rect width="400" height="240" fill="#23485B" />{[110, 200, 290].map((x) => <React.Fragment key={x}><path d={`M${x} 0 V70`} stroke="#8FA9B8" strokeWidth="5" /><path d={`M${x - 34} 110 Q${x - 30} 70 ${x} 70 Q${x + 30} 70 ${x + 34} 110 Z`} fill={BRASS} /><path d={`M${x - 34} 112 L${x - 74} 240 H${x + 74} L${x + 34} 112 Z`} fill="#FFE9A8" opacity=".25" /></React.Fragment>)}</>
      : <><rect width="400" height="240" fill="#E4EEF2" /><rect y="120" width="400" height="60" fill={STONE} /><path d="M20 150 Q90 126 160 152 T300 146 T400 156" stroke="#C9BFA9" strokeWidth="5" fill="none" /><rect y="180" width="400" height="60" fill={BLUE} /><path d="M300 120 V80 Q300 60 280 60 H262 V76" stroke="#8D9BA6" strokeWidth="12" fill="none" /></>}
  </svg>
);
