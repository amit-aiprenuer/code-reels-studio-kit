import {loadFont} from '@remotion/google-fonts/DMSans';
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import {Full} from './lift';

export const {fontFamily} = loadFont('normal', {weights: ['500', '700', '800', '900'], subsets: ['latin']});

export const C = {
  ice: '#F5F8FA',
  grey: '#DCE4EC',
  blue: '#0099FF',
  cyan: '#00FFFF',
  slate: '#62758A',
  night: '#061423',
  navy: '#0A1A2C',
  white: '#FFFFFF',
  red: '#D92D20',
};
export const FPS = 30;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** Eased 0..1 progress between two frames. */
export const tw = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
export const lin = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
/** Springy 0..1 pop starting at a frame. */
export const pop = (f: number, at: number, damping = 13) =>
  spring({frame: f - at, fps: FPS, config: {damping, stiffness: 150, mass: 0.7}});

export const center: React.CSSProperties = {display: 'flex', alignItems: 'center', justifyContent: 'center'};
export const card: React.CSSProperties = {
  background: C.white,
  borderRadius: 40,
  border: `2px solid ${C.grey}`,
  boxShadow: '0 36px 80px rgba(10,26,44,0.13)',
};

export const Cursor: React.FC<{x: number; y: number; press?: number}> = ({x, y, press = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, zIndex: 9}}>
    <div
      style={{
        position: 'absolute',
        left: -52,
        top: -52,
        width: 104,
        height: 104,
        borderRadius: 60,
        border: `7px solid ${C.blue}`,
        opacity: press > 0 && press < 1 ? 1 - press : 0,
        scale: String(0.3 + press),
      }}
    />
    <svg
      width="78"
      height="92"
      viewBox="0 0 26 31"
      style={{
        scale: String(1 - 0.18 * Math.sin(Math.PI * press)),
        transformOrigin: '0 0',
        filter: 'drop-shadow(0 8px 12px rgba(6,20,35,.35))',
      }}
    >
      <path d="M1 1 L1 23 L7 18 L11 28 L15.5 26 L11.5 16.5 L20 16 Z" fill={C.night} stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  </div>
);

export const Toast: React.FC<{p: number; children: React.ReactNode; top: number}> = ({p, children, top}) => (
  <div
    style={{
      ...center,
      position: 'absolute',
      top,
      left: 0,
      right: 0,
      opacity: Math.min(1, p * 1.5),
      translate: `0px ${(1 - p) * 60}px`,
      scale: String(0.8 + 0.2 * p),
      zIndex: 8,
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '28px 46px',
        borderRadius: 99,
        background: C.night,
        color: C.ice,
        fontSize: 44,
        fontWeight: 800,
        boxShadow: '0 24px 60px rgba(6,20,35,.35)',
      }}
    >
      <svg width="46" height="46" viewBox="0 0 46 46">
        <circle cx="23" cy="23" r="23" fill={C.cyan} />
        <path d="M13 24 L20 31 L33 16" stroke={C.night} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {children}
    </div>
  </div>
);

export const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const blob: React.CSSProperties = {position: 'absolute', width: 900, height: 900, borderRadius: 900};
  return (
    <Full><AbsoluteFill style={{background: C.ice}}>
      <div style={{...blob, left: 560 + 40 * Math.sin(f / 50), top: -380, background: 'radial-gradient(circle, rgba(0,153,255,.20), rgba(0,153,255,0) 68%)'}} />
      <div style={{...blob, left: -430 + 40 * Math.cos(f / 55), top: 1060, background: 'radial-gradient(circle, rgba(0,255,255,.22), rgba(0,255,255,0) 68%)'}} />
    </AbsoluteFill></Full>
  );
};

/** Shared frame for the seven task scenes: number badge, two-line title, then the scene itself. */
export const Shell: React.FC<{n: number; title: [string, string]; children: React.ReactNode}> = ({n, title, children}) => {
  const f = useCurrentFrame();
  const p = pop(f, 3);
  return (
    <AbsoluteFill style={{fontFamily, color: C.navy}}>
      <Backdrop />
      <div style={{position: 'absolute', top: 218, left: 72, display: 'flex', alignItems: 'center', gap: 34}}>
        <div
          style={{
            ...center,
            width: 160,
            height: 160,
            borderRadius: 46,
            background: `linear-gradient(140deg, ${C.blue}, ${C.cyan})`,
            color: C.night,
            fontSize: 108,
            fontWeight: 900,
            scale: String(p),
            rotate: `${(1 - p) * -40}deg`,
          }}
        >
          {n}
        </div>
        <div style={{fontSize: 82, lineHeight: 1, fontWeight: 900, letterSpacing: '-0.035em'}}>
          {title.map((w, i) => (
            <div key={w} style={{overflow: 'hidden', paddingBottom: 14, marginBottom: -8}}>
              <div style={{translate: `0px ${(1 - tw(f, 4 + i * 4, 20 + i * 4)) * 110}px`}}>{w}</div>
            </div>
          ))}
        </div>
      </div>
      {children}
    </AbsoluteFill>
  );
};
