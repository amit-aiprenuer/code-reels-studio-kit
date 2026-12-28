import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {Lifted, lifted} from '../../kit/lift';
import {C, FPS, center, fontFamily, lin} from '../../kit/theme';
import {serif, snap} from '../../kit/motion';
import {mix} from '../../kit/service';
import voice from './voice.json';

/** One original city map behind the whole reel. It depends only on the reel's own clock, so scene fades are invisible. */
export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
/** Reel frame at which a word is spoken. */
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);

export const B: [number, number] = [1160, 1000]; // the bistro
const U: [number, number] = [920, 1480]; // the customer
const ROUTE = 'M920 1480 V1132 Q920 1120 932 1120 H1148 Q1160 1120 1160 1108 V1010';
const PLACES: [number, number, string][] = [[1040, 1240, 'Noodle Bar'], [1400, 1180, 'Pizza Corner'], [760, 1120, 'Grill House'], [1560, 880, ''], [920, 780, ''], [1330, 1480, ''], [620, 1420, ''], [1720, 1300, ''], [1280, 640, ''], [680, 860, ''], [1500, 1600, ''], [1080, 1640, '']];
const PEOPLE: [number, number][] = [[920, 1300], [1400, 1300], [820, 880], [1480, 760], [1040, 700], [1340, 1130]];

type Cam = {at: number; d: number; x: number; y: number; z: number; tilt: number; rot: number; blur?: number};
const go13 = G(13, 'walks') - 6;
const CAMS: Cam[] = [
  {at: 0, d: 1, x: 1080, y: 1230, z: 1.25, tilt: 40, rot: -10},
  {at: start(1), d: 90, x: 1160, y: 1120, z: 0.72, tilt: 50, rot: 12},
  {at: G(1, 'yours') - 10, d: 45, x: 1160, y: 1060, z: 1.5, tilt: 44, rot: 4},
  {at: start(2), d: 50, x: 1160, y: 1040, z: 1.1, tilt: 30, rot: -4, blur: 7},
  {at: start(3), d: 60, x: 1300, y: 1040, z: 1.2, tilt: 30, rot: -10, blur: 7},
  {at: start(4), d: 60, x: 1150, y: 1080, z: 1.02, tilt: 46, rot: -18},
  {at: start(5), d: 60, x: 1000, y: 1150, z: 0.9, tilt: 36, rot: -28, blur: 7},
  {at: start(6), d: 60, x: 1160, y: 1040, z: 0.8, tilt: 30, rot: 0, blur: 6},
  {at: start(7), d: 60, x: 1260, y: 960, z: 1.2, tilt: 34, rot: 10, blur: 7},
  {at: start(8), d: 60, x: 1420, y: 1160, z: 1.2, tilt: 34, rot: 18, blur: 7},
  {at: start(9), d: 60, x: 1100, y: 1330, z: 1.2, tilt: 34, rot: 8, blur: 7},
  {at: start(10), d: 60, x: 860, y: 1080, z: 1.2, tilt: 34, rot: -6, blur: 7},
  {at: start(11), d: 60, x: 1160, y: 1000, z: 1.5, tilt: 38, rot: 0, blur: 6},
  {at: start(12), d: 90, x: 1160, y: 1000, z: 1.8, tilt: 42, rot: 6, blur: 6},
  {at: start(13), d: 34, x: 930, y: 1360, z: 1.75, tilt: 56, rot: 0},
  {at: go13, d: 46, x: 1160, y: 1060, z: 2.1, tilt: 56, rot: 8},
  {at: start(14), d: 70, x: 1160, y: 1000, z: 0.7, tilt: 20, rot: -8, blur: 5},
];
const ease = Easing.bezier(0.5, 0, 0.12, 1);
const cam = (g: number) => {
  const v = (k: 'x' | 'y' | 'z' | 'tilt' | 'rot' | 'blur') => CAMS.slice(1).reduce((a, c, i) => a + ((c[k] ?? 0) - (CAMS[i][k] ?? 0)) * interpolate(g, [c.at, c.at + c.d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}), CAMS[0][k] ?? 0);
  return {x: v('x'), y: v('y'), z: v('z') * (1 + 0.012 * Math.sin(g / 60)), tilt: v('tilt'), rot: v('rot') + 1.2 * Math.sin(g / 90), blur: v('blur')};
};
/** 0 = night, 1 = day. */
const dayAt = (g: number) => lin(g, start(4), start(4) + 30) * (1 - lin(g, start(14), start(14) + 24));

const STREETS = Array.from({length: 11}, (_, i) => -40 + i * 240);
export const Fork: React.FC<{size: number; c: string}> = ({size, c}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3 V9 M4 3 V8 A3 3 0 0 0 10 8 V3 M7 11 V21 M17 21 V3 C13.5 4 13.5 11 17 13" /></svg>;

const Pin: React.FC<{p: number; bg: string; ink: string; label?: string; size?: number; dashed?: boolean; glow?: number}> = ({p, bg, ink, label, size = 92, dashed, glow = 0}) => (
  <div style={{position: 'absolute', left: -200, bottom: 0, width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, p * 2), translate: `0 ${(1 - p) * -90}px`}}>
    {label ? <div style={{padding: '8px 22px', marginBottom: 10, borderRadius: 40, background: bg, color: ink, border: dashed ? `4px dashed ${C.slate}` : undefined, fontFamily, fontSize: 32, fontWeight: 800, whiteSpace: 'nowrap', letterSpacing: '-0.02em'}}>{label}</div> : null}
    <div style={{...center, width: size, height: size, boxSizing: 'border-box', borderRadius: size, background: bg, border: dashed ? `5px dashed ${C.slate}` : '5px solid #fff', boxShadow: glow ? `0 0 ${60 * glow}px ${20 * glow}px rgba(0,255,255,.55)` : '0 14px 26px rgba(0,0,0,.35)'}}><Fork size={size * 0.52} c={ink} /></div>
    <div style={{width: 6, height: 26, background: dashed ? C.slate : '#fff'}} />
  </div>
);

export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const k = cam(g);
  const day = dayAt(g);
  const mixC = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const ground = mixC('#0A1B2C', '#EAF1F5');
  const block = mixC('#10283E', '#DCE7EE');
  const road = mixC('#1D3C58', '#FFFFFF');
  const flat = lin(g, start(4) - 2, start(4) + 20);
  const lit = lin(g, G(4, 'discover'), G(4, 'discover') + 10) * (1 - lin(g, start(11), start(11) + 12)) + lin(g, G(12, 'accurate'), G(12, 'accurate') + 12);
  const upright = (x: number, y: number, node: React.ReactNode, key?: string | number) => (
    <div key={key} style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateZ(${-k.rot}deg) rotateX(${-k.tilt}deg) scale(${1 / k.z ** 0.72})`}}>{node}</div>
  );
  const see = [G(0, 'near'), G(0, 'near') + 5, G(0, 'near') + 10];
  const flood = G(1, 'fills');
  const link = G(4, 'nearby');
  const draw = interpolate(g, [G(13, 'taps') + 4, G(13, 'taps') + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const walk = interpolate(g, [go13, go13 + 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const rival = lin(g, G(0, 'competition') - 2, G(0, 'competition') + 4) * (1 - lin(g, start(1), start(1) + 14));
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: ground, overflow: 'hidden'}}>
      <div style={{...(React.useContext(Lifted) ? lifted : null), position: 'absolute', inset: 0, perspective: 1700, perspectiveOrigin: '540px 760px', filter: k.blur > 0.3 ? `blur(${k.blur.toFixed(1)}px)` : undefined}}>
        <div style={{position: 'absolute', left: 540, top: 1010, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateX(${k.tilt}deg) rotateZ(${k.rot}deg) scale3d(${k.z},${k.z},${k.z}) translate(${-k.x}px,${-k.y}px)`}}>
          <svg width="2400" height="2400" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <rect x="-1400" y="-1400" width="5200" height="5200" fill={block} />
            {Array.from({length: 100}, (_, n) => {
              const cx = -40 + (n % 10) * 240, cy = -40 + Math.floor(n / 10) * 240;
              return [0, 1, 2].map((q) => {
                const h = (n * 53 + q * 29) % 100;
                return <rect key={`${n}-${q}`} x={cx + 40 + (q % 2) * 88} y={cy + 40 + (q === 2 ? 88 : 0)} width={q === 2 ? 160 : 72} height={72} rx="10" fill={h % 9 === 0 ? mixC('#5A5230', '#FBE3B5') : h % 4 === 0 ? mixC('#17334C', '#CFDDE7') : mixC('#14304A', '#E6EEF3')} />;
              });
            })}
            <rect x="1440" y="920" width="400" height="160" rx="30" fill={mixC('#174536', '#BFE5C9')} /><rect x="480" y="1160" width="160" height="400" rx="30" fill={mixC('#174536', '#BFE5C9')} />
            <path d="M-1400 420 C200 300 500 620 1100 440 S2300 260 3800 520" fill="none" stroke={mixC('#0C3F63', '#A9DAF7')} strokeWidth="110" />
            {STREETS.map((s) => <React.Fragment key={s}><path d={`M${s} -1400 V3800`} stroke={road} strokeWidth={s === 1160 || s === 440 ? 40 : 24} /><path d={`M-1400 ${s} H3800`} stroke={road} strokeWidth={s === 1160 || s === 1400 ? 24 : 24} /></React.Fragment>)}
            <path d="M-1400 1120 H3800" stroke={road} strokeWidth="40" />
            <path d="M-1000 2700 L2700 -700" stroke={road} strokeWidth="34" />
            {PEOPLE.map(([x, y], n) => {
              const p = lin(g, link + n * 5, link + n * 5 + 14) * (1 - lin(g, start(5), start(5) + 16));
              return <path key={n} d={`M${x} ${y} Q${(x + B[0]) / 2 + 60} ${(y + B[1]) / 2 - 60} ${B[0]} ${B[1]}`} fill="none" stroke={C.blue} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p ? 0.9 : 0} />;
            })}
            <path d={ROUTE} fill="none" stroke="rgba(0,153,255,.25)" strokeWidth="34" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} opacity={draw ? 1 : 0} />
            <path d={ROUTE} fill="none" stroke={C.blue} strokeWidth="18" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} opacity={draw ? 1 : 0} />
            {g < start(4) ? <><circle cx={U[0]} cy={U[1]} r={30 + ((g * 1.6) % 60)} fill="none" stroke={C.cyan} strokeWidth="5" opacity={1 - ((g * 1.6) % 60) / 60} /><circle cx={U[0]} cy={U[1]} r="20" fill={C.blue} stroke="#fff" strokeWidth="7" /></> : null}
            {PEOPLE.map(([x, y], n) => { const p = snap(g, link + n * 5 - 4) * (1 - lin(g, start(5), start(5) + 14)); return p > 0 ? <circle key={n} cx={x} cy={y} r={19 * p} fill={C.blue} stroke="#fff" strokeWidth="7" /> : null; })}
            {g >= start(13) ? <circle cx="0" cy="0" r="20" fill={C.blue} stroke="#fff" strokeWidth="7" style={{offsetPath: `path('${ROUTE}')`, offsetDistance: `${walk * 100}%`, offsetRotate: '0deg'}} /> : null}
          </svg>
          {PLACES.map(([x, y, name], n) => {
            const at = n < 3 ? see[n] : flood + (n - 3) * 4;
            const p = snap(g, at) * (1 - 0.65 * flat);
            if (p <= 0.01 || flat > 0.98) return null;
            return upright(x, y, <Pin p={p} bg={n < 3 ? '#F4C257' : '#E9EEF2'} ink={C.night} label={n < 3 || n === 3 ? name || undefined : undefined} size={92 + (n === 0 ? 34 * rival : 0)} glow={n === 0 ? rival * 0.8 : 0} />, n);
          })}
          {g >= G(0, 'your') ? upright(B[0], B[1], lit > 0.05
            ? <Pin p={1} bg={C.cyan} ink={C.night} label="Cedar Street Bistro" size={mix(92, 118, Math.min(1, lit))} glow={Math.min(1, lit) * (0.75 + 0.25 * Math.sin(g / 9))} />
            : <Pin p={snap(g, G(0, 'your'))} bg="rgba(20,40,60,.85)" ink="#8FA3B5" label={g < start(4) ? 'Your business?' : 'Cedar Street Bistro'} dashed />) : null}
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${mixC('rgba(6,20,35,.97)', 'rgba(245,248,250,.97)')} 0, ${mixC('rgba(6,20,35,.8)', 'rgba(245,248,250,.82)')} ${ly(380)}px, ${mixC('rgba(6,20,35,0)', 'rgba(245,248,250,0)')} ${ly(620)}px, ${mixC('rgba(6,20,35,0)', 'rgba(245,248,250,0)')} ${ly(1330)}px, ${mixC('rgba(6,20,35,.95)', 'rgba(245,248,250,.95)')} ${ly(1540)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#FFD9A8, #FFB98A 55%, #FFE9D2)', opacity: 0.62 * Math.sin(Math.PI * day)}} /> : null}
      {k.blur > 0.3 ? <div style={{position: 'absolute', inset: 0, background: mixC(C.night, C.ice), opacity: Math.min(0.5, k.blur / 14)}} /> : null}
    </AbsoluteFill></Full>
  );
};

/* ---------- things on the cards ---------- */

export const Dish: React.FC<{kind: number; size: number}> = ({kind, size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block'}}>
    <rect width="200" height="200" fill={['#8C4A2F', '#2F5D50', '#C98B4B'][kind]} /><circle cx="100" cy="100" r="78" fill="#fff" /><circle cx="100" cy="100" r="60" fill="#F1ECE4" />
    {kind === 0 ? <>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${58 + i * 3} ${74 + i * 6} Q100 ${50 + i * 13} ${142 - i * 3} ${78 + i * 6}`} fill="none" stroke={i % 2 ? '#F2C14E' : '#E9A93C'} strokeWidth="8" strokeLinecap="round" />)}<circle cx="86" cy="92" r="13" fill="#D7412E" /><circle cx="116" cy="106" r="13" fill="#D7412E" /><path d="M100 78 q16 -14 24 2 q-14 10 -24 -2" fill="#4E9A51" /></>
      : kind === 1 ? <>{[0, 1, 2, 3, 4, 5, 6].map((i) => <ellipse key={i} cx={100 + 30 * Math.cos(i * 0.9)} cy={100 + 30 * Math.sin(i * 0.9)} rx="26" ry="15" fill={i % 2 ? '#6DB65B' : '#4E9A51'} transform={`rotate(${i * 52} ${100 + 30 * Math.cos(i * 0.9)} ${100 + 30 * Math.sin(i * 0.9)})`} />)}<circle cx="88" cy="90" r="11" fill="#E8503A" /><circle cx="118" cy="112" r="11" fill="#E8503A" /><circle cx="112" cy="82" r="9" fill="#FFF3C9" /></>
      : <><path d="M60 122 L100 62 L146 122 Z" fill="#F7E2B8" /><path d="M60 122 H146 V136 H60 Z" fill="#B96A34" /><circle cx="100" cy="64" r="11" fill="#D7412E" /><path d="M72 106 H132" stroke="#D7412E" strokeWidth="7" /></>}
  </svg>
);

export const Front: React.FC<{w: number; open?: number}> = ({w, open = 1}) => (
  <svg width={w} height={w * 0.78} viewBox="0 0 500 390" style={{display: 'block'}}>
    <rect width="500" height="390" rx="34" fill="#23485B" /><rect x="0" y="330" width="500" height="60" fill="#8FA3B0" />
    <rect x="42" y="60" width="416" height="274" fill="#B5563A" />{[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M42 ${98 + r * 40} H458`} stroke="#A34A30" strokeWidth="4" />)}
    <rect x="70" y="80" width="360" height="54" rx="10" fill="#12303A" /><text x="250" y="118" textAnchor="middle" fontFamily={serif} fontStyle="italic" fontWeight="600" fontSize="34" fill="#FFE9BE">Cedar Street Bistro</text>
    <rect x="70" y="190" width="130" height="110" rx="8" fill={interpolateColors(open, [0, 1], ['#30404C', '#FFD98A'])} /><rect x="300" y="190" width="130" height="110" rx="8" fill={interpolateColors(open, [0, 1], ['#30404C', '#FFD98A'])} /><path d="M135 190 V300 M365 190 V300" stroke="#12303A" strokeWidth="6" />
    <rect x="212" y="182" width="76" height="152" rx="8" fill="#12303A" /><rect x="224" y="196" width="52" height="70" rx="6" fill={interpolateColors(open, [0, 1], ['#30404C', '#FFE9BE'])} /><circle cx="276" cy="282" r="5" fill="#F4C257" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${56 + i * 48.5} 144 h48.5 v30 a24 18 0 0 1 -48.5 0 z`} fill={i % 2 ? '#fff' : '#E4572E'} />)}
  </svg>
);
