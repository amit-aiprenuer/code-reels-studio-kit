import {loadFont as loadSerif} from '@remotion/google-fonts/PlayfairDisplay';
import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, spring, useCurrentFrame} from 'remotion';
import {Fill} from './lift';
import {C, FPS, center, fontFamily, lin, tw} from './theme';

/**
 * Motion library learned from the clips in "AI Video Editor/References".
 * What each move is for, and when not to use it: remotion/MOTION_PLAYBOOK.md. See them all: composition "MotionLab".
 * Every `at` is a frame of the current scene. Everything is computed from the frame, so any frame renders on its own.
 */
export const {fontFamily: serif} = loadSerif('italic', {weights: ['500', '600'], subsets: ['latin']});

/* ---------- timing ---------- */

/** The reference feel: about 5 frames of travel, a small overshoot, settled by about 15. Default for anything that arrives. */
export const snap = (f: number, at: number) => spring({frame: f - at, fps: FPS, config: {damping: 16, stiffness: 320, mass: 0.6}});
/** Heavier version for full-size cards and camera moves. */
export const glide = (f: number, at: number) => spring({frame: f - at, fps: FPS, config: {damping: 22, stiffness: 150, mass: 0.8}});
/** Motion blur: proportional to speed, so it is gone once the element lands. */
export const speedBlur = (fn: (f: number) => number, f: number, k = 0.12, max = 18) => {
  const px = Math.min(max, Math.abs(fn(f) - fn(f - 1)) * k);
  return px < 0.4 ? undefined : `blur(${px.toFixed(1)}px)`;
};
/** Value that springs from stop to stop: [[frame, value], ...]. */
export const hop = (f: number, stops: [number, number][], ease = snap) =>
  stops.slice(1).reduce((v, [at, to], i) => v + (to - stops[i][1]) * ease(f, at), stops[0][1]);

/* ---------- text ---------- */

/** Letters or words arrive one after another in the accent colour, then cool down to the text colour. */
export const SoftText: React.FC<{text: string; at: number; by?: 'word' | 'char'; step?: number; color?: string; from?: string; style?: React.CSSProperties}> = ({text, at, by = 'char', step = by === 'char' ? 1 : 4, color = C.navy, from = C.blue, style}) => {
  const f = useCurrentFrame();
  let n = 0;
  return (
    <div style={{fontFamily, ...style}}>
      {text.split(' ').map((word, w) => (
        <React.Fragment key={w}>
          {w ? ' ' : ''}
          <span style={{display: 'inline-block', whiteSpace: 'nowrap'}}>
            {(by === 'char' ? [...word] : [word]).map((ch, i) => {
              const s = at + n++ * step;
              const p = snap(f, s);
              return (
                <span key={i} style={{display: 'inline-block', opacity: lin(f, s, s + 4), translate: `0 ${(1 - p) * 0.45}em`, filter: f < s + 5 ? `blur(${5 - Math.max(0, f - s)}px)` : undefined, color: interpolateColors(f, [s + 3, s + 14], [from, color])}}>{ch}</span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

/** The cyan box behind a highlighted word: rounded corners and even room on every side (user's design rule, 2026-12-25).
 * p 0..1 draws it left to right; the corners stay round while it grows. Put it first inside a position:relative parent whose font size is `size`. */
export const MarkBox: React.FC<{p: number; size: number}> = ({p, size}) => (
  <div style={{position: 'absolute', left: 0, top: -0.03 * size, bottom: -0.06 * size, width: `${p * 100}%`, borderRadius: 0.36 * size, background: C.cyan, opacity: Math.min(1, p * 8), boxShadow: `0 ${0.05 * size}px ${0.14 * size}px rgba(0,60,90,.18)`}} />
);

/** Rough width of a heavy headline in ems, so a boxed word never runs to the screen edges. */
const ems = (t: string) => [...t].reduce((n, c) => n + (/[mwMW]/.test(c) ? 0.84 : /[iljI.,!' ]/.test(c) ? 0.27 : /[frt]/.test(c) ? 0.4 : /[A-Z0-9?]/.test(c) ? 0.63 : 0.54), 0);

/** Small serif-italic lead-in, then one huge word wiped in from its baseline behind a bright edge (5 frames). */
export const HeadlinePair: React.FC<{lead: string; punch: string; at: number; punchAt: number; dark?: boolean; size?: number; mark?: boolean}> = ({lead, punch, at, punchAt, dark, size = 190, mark}) => {
  const f = useCurrentFrame();
  const p = lin(f, punchAt, punchAt + 5);
  const swipe = tw(f, punchAt + 6, punchAt + 16);
  const leadInk = dark ? C.ice : C.night;
  const ink = dark && mark ? interpolateColors(swipe, [0, 0.6], [C.ice, C.night]) : leadInk; // dark text once the cyan marker is behind it
  const edge = 100 - p * 125;
  const big = mark ? Math.min(size * 0.91, 930 / (ems(punch) + 0.6)) : size; // the box takes the room, so cards below stay clear
  return (
    <div style={{textAlign: 'center'}}>
      <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 500, fontSize: size * 0.36, color: leadInk}}>
        {lead.split(' ').map((w, i) => (
          <span key={i} style={{opacity: lin(f, at + i * 4, at + i * 4 + 6)}}>{(i ? ' ' : '') + w}</span>
        ))}
      </div>
      <div style={{position: 'relative', display: 'inline-block', padding: mark ? `0 ${0.325 * big}px 0 ${0.28 * big}px` : '0 0.12em', marginTop: mark ? 0.05 * size : 0, opacity: p ? 1 : 0}}>
        {mark ? <MarkBox p={swipe} size={big} /> : null}
        <div
          style={{
            position: 'relative', fontFamily, fontWeight: 900, fontSize: big, lineHeight: 1.16, letterSpacing: '-0.045em', whiteSpace: 'nowrap',
            color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text',
            backgroundImage: `linear-gradient(to bottom, transparent ${edge}%, ${C.cyan} ${edge + 8}%, ${C.blue} ${edge + 18}%, ${ink} ${edge + 25}%)`,
            translate: `0 ${(1 - snap(f, punchAt)) * 24}px`,
          }}
        >
          {punch}
        </div>
      </div>
    </div>
  );
};

/** Counter whose digits roll like a real meter and brake at the end. Numbers over 10 still need a source in job.yaml. */
export const Odometer: React.FC<{to: number; at: number; frames?: number; decimals?: number; suffix?: string; prefix?: string; style?: React.CSSProperties}> = ({to, at, frames = 26, decimals = 0, suffix, prefix, style}) => {
  const f = useCurrentFrame();
  const goal = Math.round(to * 10 ** decimals);
  const val = (x: number) => goal * interpolate(x, [at, at + frames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.poly(4))});
  const v = val(f);
  const cells: React.ReactNode[] = [];
  let roll = v % 1;
  const places = Math.max(decimals + 1, String(goal).length);
  for (let p = 0; p < places; p++) {
    const digit = Math.floor(v / 10 ** p) % 10;
    const speed = Math.abs(v - val(f - 1)) / 10 ** p;
    const on = p <= decimals || v >= 10 ** p;
    if (p === decimals && decimals) cells.unshift(<span key="dot">.</span>);
    if (p > decimals && (p - decimals) % 3 === 0) cells.unshift(<span key={`c${p}`} style={{display: on ? undefined : 'none'}}>,</span>);
    cells.unshift(
      <span key={p} style={{display: on ? 'inline-block' : 'none', position: 'relative', width: '0.63em', height: '1.1em', overflow: 'hidden', maskImage: 'linear-gradient(transparent, #000 14%, #000 86%, transparent)'}}>
        <span style={{position: 'absolute', inset: 0, textAlign: 'center', translate: `0 ${-roll * 1.1}em`, filter: speed > 0.25 ? `blur(${Math.min(5, speed * 3)}px)` : undefined}}>
          <span style={{display: 'block', height: '1.1em'}}>{digit}</span>
          <span style={{display: 'block', height: '1.1em'}}>{(digit + 1) % 10}</span>
        </span>
      </span>,
    );
    roll = digit === 9 ? roll : 0;
  }
  return <div style={{display: 'flex', alignItems: 'center', fontFamily, fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em', ...style}}>{prefix}{cells}{suffix}</div>;
};

/** Founder-diary text: words step down and to the right, one of them in serif italic and the accent colour. */
export const Cascade: React.FC<{words: {t: string; at: number; heart?: boolean}[]; size?: number; dark?: boolean; until?: number}> = ({words, size = 96, dark = true, until = 1e6}) => {
  const f = useCurrentFrame();
  return (
    <div style={{opacity: 1 - lin(f, until, until + 5)}}>
      {words.map(({t, at, heart}, i) => {
        const p = tw(f, at, at + 9);
        return (
          <div key={i} style={{marginLeft: i * size * 0.75, marginTop: i ? -size * 0.12 : 0, fontFamily: heart ? serif : fontFamily, fontStyle: heart ? 'italic' : undefined, fontWeight: heart ? 600 : 500, fontSize: heart ? size * 1.45 : size, lineHeight: 1.2, whiteSpace: 'nowrap', color: heart ? (dark ? C.cyan : C.blue) : dark ? C.ice : C.navy, textShadow: heart && dark ? '0 0 26px rgba(0,255,255,.4)' : undefined, opacity: heart ? Number(f > at) : p, translate: `0 ${(1 - p) * 14}px`, filter: p < 0.95 ? `blur(${(1 - p) * 6}px)` : undefined, clipPath: heart ? `inset(-20% ${100 - tw(f, at, at + 11) * 120}% -20% -10%)` : undefined}}>{t}</div>
        );
      })}
    </div>
  );
};

/* ---------- objects ---------- */

export type Shape = {at: number; w: number; h: number; r: number; bg: string; x?: number; y?: number};
/** One box that becomes the next thing (card > button > toolbar) instead of cutting. Children: one node per shape. */
export const MorphBox: React.FC<{shapes: Shape[]; children: React.ReactNode[]; style?: React.CSSProperties}> = ({shapes, children, style}) => {
  const f = useCurrentFrame();
  const v = (k: 'w' | 'h' | 'r' | 'x' | 'y') => hop(f, shapes.map((s) => [s.at, s[k] ?? 0]));
  const bg = shapes.slice(1).reduce((c, s) => interpolateColors(f, [s.at, s.at + 5], [c, s.bg]), shapes[0].bg);
  const w = v('w');
  return (
    <div style={{position: 'absolute', left: v('x') - w / 2, top: v('y') - v('h') / 2, width: w, height: v('h'), borderRadius: Math.max(0, v('r')), background: bg, overflow: 'hidden', filter: speedBlur((x) => hop(x, shapes.map((s) => [s.at, s.w])), f, 0.05, 8), ...style}}>
      {children.map((node, i) => {
        const inn = i ? lin(f, shapes[i].at + 2, shapes[i].at + 7) : 1;
        const out = shapes[i + 1] ? lin(f, shapes[i + 1].at, shapes[i + 1].at + 3) : 0;
        return inn * (1 - out) > 0 ? <div key={i} style={{...center, position: 'absolute', inset: 0, opacity: inn * (1 - out), scale: String(0.92 + 0.08 * inn + out * 0.08)}}>{node}</div> : null;
      })}
    </div>
  );
};

export type Rect = {at: number; x: number; y: number; w: number; h: number};
/** Outline that jumps from item to item to direct the eye. */
export const FocusRing: React.FC<{stops: Rect[]; pad?: number; r?: number; until?: number}> = ({stops, pad = 12, r = 36, until = 1e6}) => {
  const f = useCurrentFrame();
  const v = (k: 'x' | 'y' | 'w' | 'h') => hop(f, stops.map((s) => [s.at, s[k]]));
  return <div style={{position: 'absolute', left: v('x') - pad, top: v('y') - pad, width: v('w') + pad * 2, height: v('h') + pad * 2, borderRadius: r, border: `7px solid ${C.blue}`, boxShadow: '0 0 34px rgba(0,153,255,.35)', opacity: lin(f, stops[0].at, stops[0].at + 4) * (1 - lin(f, until, until + 4)), scale: String(1.12 - 0.12 * snap(f, stops[0].at))}} />;
};

/** Red line drawn across something wrong, then a tilted label slapped on top. */
export const StrikeOut: React.FC<{label: string; at: number; w: number; h: number}> = ({label, at, w, h}) => {
  const f = useCurrentFrame();
  const p = snap(f, at + 5);
  return (
    <div style={{...center, position: 'absolute', inset: 0}}>
      <svg width={w} height={h} style={{position: 'absolute'}}>
        <line x1={w * 0.05} y1={h * 0.88} x2={w * 0.95} y2={h * 0.12} stroke={C.red} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, at, at + 9)} opacity={f >= at ? 1 : 0} />
      </svg>
      <div style={{padding: '18px 42px', borderRadius: 18, background: C.red, color: C.white, fontFamily, fontSize: 58, fontWeight: 800, letterSpacing: '-0.02em', whiteSpace: 'nowrap', rotate: '-7deg', opacity: lin(f, at + 5, at + 7), scale: String(1.5 - 0.5 * p), boxShadow: '0 20px 44px rgba(217,45,32,.35)'}}>{label}</div>
    </div>
  );
};

/** Rounded status pill: pops in place, 4 frames to full. */
export const Pill: React.FC<{at: number; tone?: 'good' | 'bad' | 'plain'; children: React.ReactNode; size?: number}> = ({at, tone = 'plain', children, size = 44}) => {
  const f = useCurrentFrame();
  const bg = {good: C.cyan, bad: C.red, plain: C.white}[tone];
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.35, padding: `${size * 0.38}px ${size * 0.75}px`, borderRadius: 99, background: bg, color: tone === 'bad' ? C.white : C.night, fontFamily, fontSize: size, fontWeight: 800, letterSpacing: '-0.02em', whiteSpace: 'nowrap', boxShadow: '0 14px 34px rgba(6,20,35,.18)', opacity: lin(f, at, at + 4), scale: String(0.8 + 0.2 * snap(f, at))}}>
      {tone === 'plain' ? null : (
        <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={tone === 'good' ? 'M3 11 L8 16 L17 5' : 'M4 4 L16 16 M16 4 L4 16'} /></svg>
      )}
      {children}
    </span>
  );
};

/** Line that draws itself between two things, with a dot travelling along it. `d` is an SVG path in stage pixels. */
export const Connector: React.FC<{d: string; at: number; frames?: number; dot?: boolean}> = ({d, at, frames = 9, dot = true}) => {
  const f = useCurrentFrame();
  const p = tw(f, at, at + frames);
  const trip = ((f - at - frames) % 36) / 24;
  return (
    <>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <path d={d} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={f > at ? 1 : 0} />
      </svg>
      {dot && f > at + frames && trip < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: 24, height: 24, borderRadius: 24, background: C.cyan, border: `5px solid ${C.blue}`, offsetPath: `path('${d}')`, offsetDistance: `${trip * 100}%`, offsetRotate: '0deg'}} /> : null}
    </>
  );
};

/** Icon whose strokes start as glowing dots and grow into lines. Paths use a 0-100 box. */
export const DotDraw: React.FC<{paths: string[]; at: number; size: number; color?: string}> = ({paths, at, size, color = C.blue}) => {
  const f = useCurrentFrame();
  const p = tw(f, at + 6, at + 20);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" style={{overflow: 'visible', opacity: lin(f, at, at + 4), scale: String(1.25 - 0.25 * snap(f, at)), filter: `drop-shadow(0 0 ${size * 0.07}px ${color})`}}>
      {paths.map((d) => <path key={d} d={d} pathLength={1} strokeDasharray={`${Math.max(0.002, p)} 2`} strokeDashoffset={-(1 - Math.max(0.002, p)) / 2} />)}
    </svg>
  );
};

/** Flat stack that opens into labelled 3D layers. First layer is the bottom one. Centred on (540, y). */
export const ExplodedLayers: React.FC<{layers: {label: string; node: React.ReactNode; at: number}[]; y: number; w?: number; h?: number; gap?: number; dark?: boolean; cx?: number}> = ({layers, y, w = 560, h = 400, gap = 215, dark, cx = 620}) => {
  const f = useCurrentFrame();
  const turn = tw(f, layers[0].at, layers[0].at + 14);
  return (
    <>
      <div style={{position: 'absolute', left: cx - w / 2, top: y - h / 2, width: w, height: h, transformStyle: 'preserve-3d', transform: `rotateX(${turn * 57}deg) rotateZ(${turn * -36}deg)`}}>
        {layers.map(({node, at}, i) => (
          <div key={i} style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', opacity: lin(f, at, at + 4), transform: `translateZ(${i * gap * snap(f, at)}px)`, boxShadow: i ? undefined : '40px 60px 70px rgba(6,20,35,.35)', border: i ? '3px solid rgba(255,255,255,.75)' : `8px solid ${C.white}`, background: i ? 'rgba(255,255,255,.2)' : C.white}}>{node}</div>
        ))}
      </div>
      {layers.map(({label, at}, i) => (
        <div key={label} style={{position: 'absolute', left: 72, top: y - 26 - i * gap * 0.84, fontFamily, fontSize: 46, fontWeight: 800, color: dark ? C.ice : C.navy, opacity: lin(f, at + 4, at + 9), translate: `${(1 - snap(f, at + 4)) * -40}px 0`}}>{label}</div>
      ))}
    </>
  );
};

/** Two-sided tag on a string: drops in, swings, and can flip to its back. Hangs from (x, 0). */
export const HangingTag: React.FC<{x: number; drop: number; at: number; flipAt?: number; front: React.ReactNode; back?: React.ReactNode; w?: number; h?: number}> = ({x, drop, at, flipAt = 1e6, front, back, w = 560, h = 520}) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - at) / FPS;
  const swing = 9 * Math.exp(-1.7 * t) * Math.cos(6.5 * t);
  const face = (bg: string, node: React.ReactNode, flip = 0) => (
    <div style={{...center, position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: `rotateY(${flip}deg)`}}>
      <div style={{...center, position: 'absolute', inset: 0, background: bg, clipPath: 'polygon(16% 0, 84% 0, 100% 16%, 100% 100%, 0 100%, 0 16%)', borderRadius: 34}}>{node}</div>
      <div style={{position: 'absolute', top: 26, left: w / 2 - 20, width: 40, height: 40, borderRadius: 40, background: C.ice, border: `8px solid ${C.slate}`}} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: (1 - glide(f, at)) * -(drop + h + 100), width: w, transformOrigin: '50% 0', rotate: `${swing}deg`}}>
      <div style={{width: 6, height: drop + 250, margin: '-200px auto 0', background: C.night}} />
      <div style={{position: 'absolute', top: drop, width: w, height: h, filter: 'drop-shadow(26px 34px 26px rgba(6,20,35,.22))'}}>
        {/* the shadow sits on its own wrapper: a filter on the 3D element would flatten it and mirror the back */}
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `perspective(1600px) rotateY(${glide(f, flipAt) * 180}deg)`}}>
          {face(C.cyan, front)}
          {back ? face(C.blue, back, 180) : null}
        </div>
      </div>
    </div>
  );
};

/** Light running around the edge of a card. Wrap the card; give it the card's radius. */
export const GlowEdge: React.FC<{r: number; children: React.ReactNode; style?: React.CSSProperties}> = ({r, children, style}) => {
  const a = useCurrentFrame() * 5;
  const ring = `conic-gradient(from ${a}deg, rgba(0,153,255,.25) 0 55%, ${C.blue} 75%, ${C.cyan} 88%, #fff 92%, rgba(0,153,255,.25) 96%)`;
  return (
    <div style={{position: 'relative', borderRadius: r + 5, padding: 5, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: r + 5, background: ring, filter: 'blur(26px)', opacity: 0.7}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: r + 5, background: ring}} />
      <div style={{position: 'relative', borderRadius: r, overflow: 'hidden', height: '100%'}}>{children}</div>
    </div>
  );
};

/* ---------- full-screen ---------- */

/** Ring of dots that bursts from a point: lay it over a hard cut, starting on the cut. */
export const HalftoneBurst: React.FC<{at: number; x?: number; y?: number; color?: string}> = ({at, x = 540, y = 900, color = C.blue}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 20) return null;
  const r = tw(f, at - 3, at + 22) * 1500;
  return <AbsoluteFill style={{top: -200, height: 2120, pointerEvents: 'none', opacity: 1 - lin(f, at + 12, at + 20), backgroundImage: `radial-gradient(circle, ${color} 32%, transparent 36%)`, backgroundSize: '26px 26px', maskImage: `radial-gradient(circle at ${x}px ${y + 200}px, transparent ${Math.max(0, r - 330)}px, #000 ${Math.max(1, r - 130)}px, transparent ${r}px)`}} />;
};

/** Solid colour bar sweeps across and leaves the next scene behind it. */
export const WipeBar: React.FC<{at: number; frames?: number; color?: string; from: React.ReactNode; to: React.ReactNode}> = ({at, frames = 14, color = C.blue, from, to}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + frames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.2, 1)});
  const x = -120 + p * 1320;
  return (
    <AbsoluteFill>
      {p < 1 ? from : null}
      {p > 0 ? <AbsoluteFill style={{clipPath: `inset(-200px ${Math.max(0, 1080 - x)}px 0 0)`}}>{to}</AbsoluteFill> : null}
      {p > 0 && p < 1 ? <div style={{position: 'absolute', top: -200, bottom: 0, left: x - 10, width: 110, background: color}} /> : null}
    </AbsoluteFill>
  );
};

/** Camera pulls back from one card to a wall of them, which opens around whatever you put in the middle. */
export const FrameWall: React.FC<{at: number; card: (i: number) => React.ReactNode; children: React.ReactNode; cols?: number; rows?: number}> = ({at, card, children, cols = 6, rows = 10}) => {
  const f = useCurrentFrame();
  const zoom = (x: number) => 5.2 - 4.2 * glide(x, at);
  const open = glide(f, at + 5) * 250;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{scale: String(zoom(f)), filter: speedBlur(zoom, f, 9, 10)}}>
        {Array.from({length: cols * rows}, (_, i) => {
          const row = Math.floor(i / cols);
          const up = row < rows / 2;
          return <div key={i} style={{position: 'absolute', left: 540 + ((i % cols) - cols / 2) * 184 + 10, top: 900 + (row - rows / 2) * 128 + 8 + (up ? -open : open), width: 164, height: 112, rotate: `${((i * 37) % 5) - 2}deg`}}>{card(i)}</div>;
        })}
      </AbsoluteFill>
      <div style={{...center, position: 'absolute', left: 0, right: 0, top: 650, height: 500, opacity: lin(f, at + 5, at + 10)}}>{children}</div>
    </AbsoluteFill>
  );
};

/** Hundreds of small arrows circling a centre: energy around one word. Dark backgrounds only. */
export const Swarm: React.FC<{at: number; y?: number; inner?: number}> = ({at, y = 860, inner = 400}) => {
  const f = useCurrentFrame();
  const push = glide(f, at);
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 11}, (_, ring) => {
        const r = (inner + ring * 82) * (0.4 + 0.6 * push);
        const n = 22 + ring * 4;
        return Array.from({length: n}, (_, i) => {
          const a = (i / n) * Math.PI * 2 + (ring % 2 ? 1 : -1) * f * 0.004 + ring * 0.3;
          const lit = Math.sin(a * 3 + ring * 0.7 - f * 0.16);
          return <path key={`${ring}-${i}`} d="M0 -15 L10 13 L0 7 L-10 13 Z" fill={lit > 0.86 ? C.cyan : C.ice} opacity={push * (0.22 + 0.5 * Math.max(0, lit))} transform={`translate(${540 + r * Math.cos(a)} ${y + r * Math.sin(a)}) rotate(${(a * 180) / Math.PI - 90}) scale(${0.8 + ring * 0.09})`} />;
        });
      })}
    </svg>
  );
};

/** Dark room whose light changes colour on each item of a list. */
export const ColourRoom: React.FC<{stops: {at: number; color: string}[]; children?: React.ReactNode}> = ({stops, children}) => {
  const f = useCurrentFrame();
  const c = stops.slice(1).reduce((v, s) => interpolateColors(f, [s.at, s.at + 3], [v, s.color]), stops[0].color);
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <AbsoluteFill style={{background: c, maskImage: 'radial-gradient(ellipse 620px 760px at 540px 800px, rgba(0,0,0,.62), transparent)'}} />
      {children}
    </AbsoluteFill>
  );
};
