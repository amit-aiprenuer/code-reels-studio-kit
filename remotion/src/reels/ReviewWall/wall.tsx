import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Full, LEAD, useLiftY} from '../../kit/ReelFrame';
import {C, FPS, lin} from '../../kit/theme';
import voice from './voice.json';

/** One background for the whole reel: a 3D wall of customer messages. Red dot = waiting for a reply. Cards turn over when answered.
 * It depends only on the reel's own clock, so scene fades are invisible. */
export const start = (i: number) => (i ? Math.round(voice.beats[i].start * FPS) - LEAD : 0);
export const G = (beat: number, word: string, nth = 0) => Math.round(voice.beats[beat].words.filter((x) => x.w.toLowerCase().startsWith(word))[nth].s * FPS);

type Cam = {at: number; d: number; x: number; y: number; z: number; tilt: number; rot: number; blur: number};
const CAMS: Cam[] = [
  {at: 0, d: 1, x: 900, y: 700, z: 0.95, tilt: 38, rot: -16, blur: 3},
  {at: 2, d: 210, x: 1400, y: 1200, z: 1.05, tilt: 38, rot: -10, blur: 3},
  {at: start(1), d: 70, x: 1200, y: 1500, z: 1.25, tilt: 30, rot: 8, blur: 5},
  {at: start(2), d: 70, x: 1400, y: 1300, z: 0.8, tilt: 46, rot: 14, blur: 3},
  {at: start(3), d: 70, x: 1000, y: 1000, z: 1.05, tilt: 34, rot: -6, blur: 5},
  {at: start(4), d: 80, x: 1300, y: 1250, z: 0.72, tilt: 48, rot: -14, blur: 0},
  {at: start(5), d: 70, x: 1500, y: 1500, z: 1.0, tilt: 36, rot: 8, blur: 5},
  {at: start(6), d: 70, x: 1300, y: 1250, z: 0.7, tilt: 42, rot: 0, blur: 3},
  {at: start(7), d: 70, x: 1000, y: 1500, z: 0.95, tilt: 36, rot: -10, blur: 5},
  {at: start(8), d: 70, x: 1600, y: 1100, z: 1.05, tilt: 34, rot: 10, blur: 5},
  {at: start(9), d: 70, x: 1300, y: 900, z: 0.95, tilt: 36, rot: -8, blur: 5},
  {at: start(10), d: 80, x: 1300, y: 1250, z: 0.85, tilt: 44, rot: 16, blur: 4},
  {at: start(11), d: 120, x: 1300, y: 1250, z: 0.75, tilt: 40, rot: 0, blur: 3},
  {at: start(12), d: 80, x: 1300, y: 1200, z: 1.0, tilt: 36, rot: -8, blur: 4},
  {at: start(13), d: 90, x: 1300, y: 1250, z: 0.6, tilt: 30, rot: -14, blur: 3},
];
const ease = Easing.bezier(0.5, 0, 0.12, 1);
const [COLS, ROWS, W, H] = [8, 13, 340, 208];
const WORDS = [0.9, 0.7, 0.82, 0.6, 0.95, 0.75];

export const World: React.FC<{i: number}> = ({i}) => {
  const g = useCurrentFrame() + start(i);
  const v = (k: 'x' | 'y' | 'z' | 'tilt' | 'rot' | 'blur') => CAMS.slice(1).reduce((a, c, n) => a + (c[k] - CAMS[n][k]) * interpolate(g, [c.at, c.at + c.d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}), CAMS[0][k]);
  const day = lin(g, start(4), start(4) + 30) * (1 - lin(g, start(13), start(13) + 24));
  const tone = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const blur = v('blur');
  const ly = useLiftY();
  return (
    <Full><AbsoluteFill style={{background: tone('#071827', '#EDF3F7'), overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, perspective: 1700, perspectiveOrigin: '540px 760px', filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
        <div style={{position: 'absolute', left: 540, top: 960, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateX(${v('tilt')}deg) rotateZ(${v('rot') + Math.sin(g / 90)}deg) scale3d(${v('z')},${v('z')},${v('z')}) translate(${-v('x')}px,${-v('y') - g * 0.12}px)`}}>
          {Array.from({length: COLS * ROWS}, (_, n) => {
            const c = n % COLS, r = Math.floor(n / COLS);
            const x = c * W + (r % 2) * 90 - 60, y = r * H;
            const far = Math.hypot(x - 1200, y - 1250) / 26; // answers spread out from the middle
            const turn = (a: number) => interpolate(g, [a + far, a + far + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
            const p = turn(G(4, 'responding') - 10) - turn(start(10) - 6) + turn(G(11, 'thoughtful') - 14);
            const done = p > 0.5;
            const pulse = 0.55 + 0.45 * Math.sin(g / 7 + n);
            return (
              <div key={n} style={{position: 'absolute', left: x, top: y, width: W - 34, height: H - 34, borderRadius: 30, boxSizing: 'border-box', padding: '24px 26px', transform: `rotateX(${(done ? 1 - p : p) * 180 * (done ? -1 : 1)}deg) translateZ(${Math.sin(p * Math.PI) * 90}px)`, background: done ? tone('#0D5C93', '#BFE5FF') : tone('#12304A', '#FFFFFF'), border: `3px solid ${done ? C.blue : tone('#1F4666', '#D3DEE7')}`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={{width: 40, height: 40, borderRadius: 40, background: done ? C.blue : tone('#2F5B7F', '#B9C9D6')}} /><span style={{width: 100 + ((n * 37) % 60), height: 16, borderRadius: 16, background: done ? tone('#6FC4FF', '#4FB0F5') : tone('#2F5B7F', '#C6D3DE')}} /></div>
                {[0, 1].map((k) => <div key={k} style={{marginTop: 16, width: `${WORDS[(n + k * 2) % 6] * 100}%`, height: 14, borderRadius: 14, background: done ? tone('#3E97D3', '#8FCBF5') : tone('#23496A', '#DCE5EC')}} />)}
                {done ? <div style={{position: 'absolute', right: 20, top: 24, width: 74, height: 38, borderRadius: '20px 20px 4px 20px', background: C.cyan}} /> : <div style={{position: 'absolute', right: 24, top: 30, width: 24, height: 24, borderRadius: 24, background: C.red, opacity: pulse}} />}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${tone('rgba(6,20,35,.97)', 'rgba(245,248,250,.97)')} 0, ${tone('rgba(6,20,35,.86)', 'rgba(245,248,250,.88)')} ${ly(360)}px, ${tone('rgba(6,20,35,.2)', 'rgba(245,248,250,.2)')} ${ly(560)}px, ${tone('rgba(6,20,35,.2)', 'rgba(245,248,250,.2)')} ${ly(1360)}px, ${tone('rgba(6,20,35,.96)', 'rgba(245,248,250,.96)')} ${ly(1550)}px)`}} />
      {day > 0 && day < 1 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#9FE8FF, #6FC4FF 55%, #DFF6FF)', opacity: 0.5 * Math.sin(Math.PI * day)}} /> : null}
    </AbsoluteFill></Full>
  );
};
