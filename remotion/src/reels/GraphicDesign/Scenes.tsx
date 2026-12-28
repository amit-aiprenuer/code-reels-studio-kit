import React from 'react';
import {Fill} from '../../kit/lift';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {FocusRing, HalftoneBurst, MorphBox, Odometer, Pill, WipeBar, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, Steps, abs, big, wordTimer} from '../../kit/service';
import {LOB} from '../Branding/brew';
import {Logo} from '../Branding/Scenes';
import {Bouquet, CLEAN, COURIER, FADED, Feed, Flyer, type FlyerState, M, PALE, Piece, contrast} from './florist';
import voice from './voice.json';

const at = wordTimer(voice);
const FW = 702; // flyer at 0.78
const FL = (1080 - FW) / 2;
const Framed: React.FC<{children: React.ReactNode; left?: number; top?: number; style?: React.CSSProperties}> = ({children, left = FL, top = 490, style}) => (
  <div style={{position: 'absolute', left, top, borderRadius: 26, overflow: 'hidden', boxShadow: '0 34px 80px rgba(6,20,35,.28)', ...style}}>{children}</div>
);

/** One-second test: a covered flyer is shown, then hidden again. */
const LookTest: React.FC<{lead: string; punch: string; leadAt: number; punchAt: number; go: number; flyer: FlyerState; wiggle: number}> = ({lead, punch, leadAt, punchAt, go, flyer, wiggle}) => {
  const f = useCurrentFrame();
  const away = (x: number) => -1150 * glide(x, go);
  const left = 1 - lin(f, go + 4, go + 44);
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads top={130} size={180} mark={0} items={[[lead, punch, leadAt, punchAt]]} />
      {f >= go ? <Framed><Flyer {...flyer} scale={0.78} /></Framed> : null}
      <div style={{...center, ...abs(FL, 490, FW, 920), borderRadius: 26, background: C.night, translate: `${away(f)}px ${(1 - glide(f, -6)) * 500}px`, rotate: `${2.5 * Math.sin((f - wiggle) * 0.9) * lin(f, wiggle, wiggle + 3) * (1 - lin(f, wiggle + 14, wiggle + 18))}deg`, filter: speedBlur(away, f, 0.1, 18), boxShadow: '0 34px 80px rgba(6,20,35,.35)'}}>
        <div style={{...big, fontSize: 420, color: C.cyan}}>?</div>
      </div>
      <div style={{...abs(FL, 1432, FW, 20), borderRadius: 20, background: '#CBD6E0', overflow: 'hidden', opacity: lin(f, go - 8, go - 3)}}><div style={{height: '100%', width: `${left * 100}%`, background: left < 0.35 ? C.red : C.blue}} /></div>
      <Note />
    </AbsoluteFill>
  );
};
export const Look: React.FC = () => <LookTest lead="you get" punch="1 second" leadAt={-20} punchAt={2} go={at(0, 'go.')} flyer={{}} wiggle={at(0, 'ready')} />;
export const Again: React.FC = () => <LookTest lead="same shop," punch="Try again" leadAt={0} punchAt={at(9, 'try')} go={at(9, 'go.')} flyer={CLEAN} wiggle={at(9, 'one')} />;

/** 2. The viewer guesses. */
export const Guess: React.FC = () => {
  const f = useCurrentFrame();
  const s = at(1, 'selling');
  const g: [string, number, number, number][] = [['Weddings?', 90, 640, -5], ['Gift cards?', 560, 760, 4], ['Free ribbon?', 130, 930, 3], ['Plants?', 640, 1060, -6], ['Delivery?', 190, 1240, -3]];
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <Heads dark top={200} size={210} items={[['time’s up', 'Gone', -10, 3], ['what was it', 'Selling?', at(1, 'what'), s]]} />
      <div style={{...big, position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontSize: 900, color: '#0E2A45', scale: String(0.8 + 0.2 * snap(f, s))}}>?</div>
      {g.map(([t, x, y, r], i) => <div key={t} style={{position: 'absolute', left: x, top: y + Math.sin(f / 14 + i) * 9, rotate: `${r}deg`}}><Pill at={s + 5 + i * 5} size={62}>{t}</Pill></div>)}
    </AbsoluteFill>
  );
};

/** 3. What went wrong, pointed out on the flyer. */
export const Faults: React.FC = () => {
  const f = useCurrentFrame();
  const [o, n, p, s] = [at(2, 'offers'), at(2, 'fonts'), at(2, 'stretched'), at(2, 'shouting')];
  const k = 0.78;
  const box = (x: number, y: number, w: number, h: number) => ({x: FL + x * k, y: 490 + y * k, w: w * k, h: h * k});
  const zoom = hop(f, [[0, 1], [s, 1.1]], glide);
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads top={130} size={180} items={[['it was', 'Hard to say', -4, 6], ['all shouting', 'At once', at(2, 'all'), at(2, 'at')]]} />
      <div style={{position: 'absolute', inset: 0, scale: String(zoom), transformOrigin: '540px 950px'}}>
        <Framed><Flyer scale={k} shake={f > s - 3 ? f : 0} /></Framed>
        {f >= at(2, 'six') ? <FocusRing pad={8} r={26} until={s - 4} stops={[{at: at(2, 'six'), ...box(30, 50, 440, 170)}, {at: o, ...box(500, 60, 380, 110)}, {at: n, ...box(30, 740, 400, 130)}, {at: n + 11, ...box(440, 830, 450, 130)}, {at: p, ...box(320, 320, 560, 250)}]} /> : null}
      </div>
      <div style={{position: 'absolute', right: 60, top: 640, rotate: '4deg'}}><Pill at={o} tone="bad" size={54}>6 offers</Pill></div>
      <div style={{position: 'absolute', left: 60, top: 1030, rotate: '-4deg'}}><Pill at={n} tone="bad" size={54}>5 fonts</Pill></div>
      <div style={{position: 'absolute', right: 60, top: 1180, rotate: '3deg'}}><Pill at={p} tone="bad" size={54}>Stretched photo</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 4. The study, and how short 50 milliseconds is. */
const MiniPage: React.FC<{busy: boolean}> = ({busy}) => (
  <div style={{width: 400, height: 460, position: 'relative', borderRadius: 26, overflow: 'hidden', background: '#fff'}}>
    <div style={{height: 54, background: C.grey}} />
    {busy ? Array.from({length: 24}, (_, i) => <div key={i} style={{position: 'absolute', left: 12 + (i % 4) * 97, top: 66 + Math.floor(i / 4) * 65, width: 88, height: 56, borderRadius: 8, background: ['#FDE047', '#A21CAF', '#22C55E', '#DC2626', '#1D4ED8', '#9CA3AF', '#EA580C'][(i * 5) % 7]}} />) : (
      <><div style={{...abs(40, 100, 320, 170), borderRadius: 18, background: C.blue}} /><div style={{...abs(40, 300, 250, 26), borderRadius: 20, background: C.navy}} /><div style={{...abs(40, 344, 180, 18), borderRadius: 20, background: '#B8C5D1'}} /><div style={{...abs(40, 388, 140, 44), borderRadius: 30, background: C.cyan}} /></>
    )}
  </div>
);
export const Study: React.FC = () => {
  const f = useCurrentFrame();
  const [g, ms, q, pr, si] = [at(3, 'google'), at(3, '50'), at(3, 'quicker'), at(3, 'preferred'), at(3, 'simple')];
  const bar = 760 / 400;
  const row = (y: number, label: string, w: number, a: number, col: string, from = 0) => (
    <div style={{position: 'absolute', left: 120, top: y, opacity: lin(f, a, a + 5), fontFamily, color: C.ice}}>
      <div style={{fontSize: 42, fontWeight: 800, marginBottom: 14}}>{label}</div>
      <div style={{width: 840, height: 38, borderRadius: 38, background: 'rgba(255,255,255,.1)', position: 'relative'}}><div style={{position: 'absolute', left: from * bar, height: 38, width: (w - from) * bar * tw(f, a + 2, a + 16), borderRadius: 38, background: col}} /></div>
    </div>
  );
  const out = lin(f, pr - 5, pr);
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <Heads dark top={150} size={200} items={[['people decide', 'Fast', -4, at(3, 'fast')], ['we judge a page’s look within', ' ', at(3, 'we'), 9999]]} />
      <div style={{position: 'absolute', top: 260, width: '100%', ...center, gap: 24, color: C.cyan, opacity: lin(f, ms - 4, ms)}}>
        <Odometer to={50} at={ms - 4} frames={18} style={{fontSize: 300}} /><span style={{...big, fontSize: 88}}>milliseconds</span>
      </div>
      <div style={{opacity: 1 - out, translate: `0 ${out * 60}px`}}>
        <div style={{...abs(130, 960, 820, 512), borderRadius: 34, overflow: 'hidden', background: '#fff', rotate: '-1.5deg', opacity: lin(f, g, g + 4), scale: String(0.85 + 0.15 * snap(f, g))}}><Img src={staticFile('GraphicDesign/study.jpg')} style={{width: '100%'}} /></div>
        {row(650, 'First impression', 50, ms + 6, C.cyan)}
        {row(790, 'A blink: 100 to 400 milliseconds', 400, q, C.slate, 100)}
      </div>
      {f >= pr - 2 ? [true, false].map((busy, i) => {
        const win = busy ? 0 : snap(f, si);
        const lose = busy ? lin(f, si, si + 8) : 0;
        return <div key={i} style={{position: 'absolute', left: 90 + i * 500, top: 760 + (1 - snap(f, pr + i * 4)) * 300, opacity: lin(f, pr + i * 4, pr + 4 + i * 4) * (1 - 0.65 * lose), scale: String(1 + 0.1 * win - 0.08 * lose), filter: lose ? `blur(${lose * 4}px)` : undefined}}><MiniPage busy={busy} /></div>;
      }) : null}
      {f >= si ? <div style={{position: 'absolute', left: 590, width: 400, top: 1290, ...center}}><Pill at={si} tone="good" size={46}>Preferred</Pill></div> : null}
      <div style={{position: 'absolute', top: 1494, width: '100%', textAlign: 'center', fontFamily, fontSize: 32, fontWeight: 700, color: C.grey}}>Source: Google Research, study of websites, 2012</div>
    </AbsoluteFill>
  );
};

/** 5. Decoration is struck out; the message drops and lands. */
export const Lands: React.FC = () => {
  const f = useCurrentFrame();
  const [d, m, l, fix] = [at(4, 'decoration'), at(4, 'message'), at(4, 'lands'), at(4, "let's")];
  const drop = snap(f, l - 3);
  const strike = tw(f, d + 12, d + 22);
  const up = glide(f, fix);
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads top={150} size={190} mark={1} items={[['design isn’t', 'Decoration', at(4, 'design'), d], ['it’s how fast your', 'Message lands', at(4, "it's"), m], ['now, let’s', 'Fix it', fix, at(4, 'fix')]]} />
      {f < at(4, "it's") && f > d ? <div style={{...abs(80, 340, 920 * strike, 18), borderRadius: 18, background: C.red, rotate: '-3deg', transformOrigin: '0 50%', zIndex: 9}} /> : null}
      {f < at(4, "it's") + 6 ? <div style={{position: 'absolute', left: 170, top: 640, transformOrigin: '50% 100%', scale: String(0.8 + 0.2 * snap(f, 4)), opacity: lin(f, 2, 7) * (1 - lin(f, at(4, "it's"), at(4, "it's") + 6)), filter: `grayscale(${strike})`}}><Bouquet w={740} h={694} /></div> : null}
      {f >= l - 3 && up < 0.98 ? (
        <div style={{opacity: 1 - lin(f, fix, fix + 5)}}>
          {[0, 1, 2].map((i) => { const p = lin(f, l + i * 4, l + 22 + i * 4); return <div key={i} style={{...abs(540 - 320 - p * 300, 960 - 130 - p * 200, 640 + p * 600, 260 + p * 400), borderRadius: 160, border: `8px solid ${C.blue}`, opacity: (1 - p) * (f >= l + i * 4 ? 0.7 : 0), boxSizing: 'border-box'}} />; })}
          <div style={{...center, ...abs(160, 810, 760, 300), borderRadius: 60, background: M.green, color: M.cream, fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 100, whiteSpace: 'nowrap', scale: String(2.6 - 1.6 * drop), opacity: lin(f, l - 3, l), boxShadow: '0 40px 80px rgba(6,20,35,.3)'}}>Spring bouquets</div>
        </div>
      ) : null}
      {f >= fix ? <Framed style={{translate: `0 ${(1 - up) * 1100}px`, filter: speedBlur((x) => 1100 * glide(x, fix), f, 0.08, 14)}}><Flyer scale={0.78} /></Framed> : null}
      <Note />
    </AbsoluteFill>
  );
};

/* ---------- the four repairs, on one flyer that stays in place ---------- */
const Fix: React.FC<{n: number; lead: string; punch: string; a: number; p: number; flyer: FlyerState; children?: React.ReactNode}> = ({n, lead, punch, a, p, flyer, children}) => (
  <AbsoluteFill>
    <Backdrop />
    <Steps n={n} of={4} />
    <Heads top={150} size={170} items={[[lead, punch, a, p]]} />
    <Framed><Flyer {...flyer} scale={0.78} /></Framed>
    {children}
    <Note />
  </AbsoluteFill>
);
export const FixMessage: React.FC = () => {
  const f = useCurrentFrame();
  const [pick, must, make] = [at(5, 'pick'), at(5, 'must'), at(5, 'make')];
  const g = snap(f, make);
  return (
    <Fix n={1} lead="first," punch="One message" a={0} p={at(5, 'one')} flyer={{junk: tw(f, pick, pick + 16), grow: g}}>
      {f >= must ? <FocusRing pad={14} r={30} stops={[{at: must, x: FL + 90, y: 490 + 190, w: 270, h: 118}, {at: make, x: FL + 20, y: 490 + 30, w: 662, h: 290}]} until={make + 34} /> : null}
    </Fix>
  );
};
export const FixContrast: React.FC = () => {
  const f = useCurrentFrame();
  const flip = at(6, 'people') - 2;
  const con = tw(f, flip, flip + 14);
  const bad = contrast(FADED, PALE);
  const good = contrast(M.green, M.cream);
  const ok = f >= flip;
  return (
    <Fix n={2} lead="second," punch="Contrast" a={0} p={at(6, 'contrast')} flyer={{junk: 1, grow: 1, con}}>
      <div style={{...card, ...abs(30, 880, 400, 280), borderRadius: 40, boxSizing: 'border-box', padding: '28px 36px', fontFamily, color: C.navy, opacity: lin(f, at(6, 'if'), at(6, 'if') + 5), scale: String(0.85 + 0.15 * snap(f, at(6, 'if')))}}>
        <div style={{fontSize: 34, fontWeight: 700, color: C.slate}}>Text contrast</div>
        <div style={{display: 'flex', alignItems: 'baseline', color: ok ? C.night : C.red}}>{ok ? <Odometer to={good} decimals={1} at={flip} frames={20} style={{fontSize: 110}} /> : <span style={{...big, fontSize: 110}}>{bad.toFixed(1)}</span>}<span style={{fontSize: 56, fontWeight: 800, marginLeft: 10}}>: 1</span></div>
        <div style={{fontSize: 30, fontWeight: 700, color: C.slate}}>Web standard: 4.5 : 1</div>
      </div>
    </Fix>
  );
};
export const FixFonts: React.FC = () => {
  const f = useCurrentFrame();
  const [h, d] = [at(7, 'headline') - 2, at(7, 'details') - 2];
  const chip = (x: number, y: number, label: string, a: number, before: string, after: string, it: boolean) => {
    const on = f >= a;
    return (
      <div style={{...card, ...abs(x, y, 300, 236), borderRadius: 40, boxSizing: 'border-box', textAlign: 'center', paddingTop: 14, borderColor: on ? C.blue : C.grey, borderWidth: 6, opacity: lin(f, a - 16, a - 11), scale: String(0.85 + 0.15 * snap(f, a - 16) + 0.06 * Math.sin(Math.PI * lin(f, a, a + 9)))}}>
        <div style={{fontFamily: on ? after : before, fontStyle: on && it ? 'italic' : undefined, fontWeight: on ? (it ? 600 : 800) : 400, fontSize: 130, lineHeight: 1.05, color: on ? M.green : C.slate}}>Aa</div>
        <div style={{fontFamily, fontSize: 38, fontWeight: 800, color: C.navy}}>{label}</div>
      </div>
    );
  };
  return (
    <Fix n={3} lead="third," punch="Two fonts" a={0} p={at(7, 'two')} flyer={{junk: 1, grow: 1, con: 1, f1: Number(f >= h), f2: Number(f >= d)}}>
      {chip(30, 860, 'Headline', h, LOB, serif, true)}
      {chip(30, 1120, 'Details', d, COURIER, fontFamily, false)}
    </Fix>
  );
};
export const FixSpace: React.FC = () => {
  const f = useCurrentFrame();
  const [l, p] = [at(8, 'line'), at(8, 'picture')];
  const grid = lin(f, at(8, 'space'), at(8, 'space') + 8) * (1 - lin(f, p + 10, p + 20));
  return (
    <Fix n={4} lead="fourth," punch="Space" a={0} p={at(8, 'space')} flyer={{junk: 1, grow: 1, con: 1, f1: 1, f2: 1, line: snap(f, l + 4), pic: glide(f, p)}}>
      <svg width={FW} height={920} style={{position: 'absolute', left: FL, top: 490, opacity: grid}}>
        {[0.08, 0.29, 0.5, 0.71, 0.92].map((x, i) => <line key={x} x1={FW * x} x2={FW * x} y1={0} y2={920 * tw(f, at(8, 'space') + i * 2, at(8, 'space') + 14 + i * 2)} stroke={C.blue} strokeWidth={x === 0.5 ? 6 : 3} strokeDasharray={x === 0.5 ? undefined : '14 12'} />)}
        {[0.04, 0.31, 0.84, 0.97].map((y, i) => <line key={y} y1={920 * y} y2={920 * y} x1={0} x2={FW * tw(f, at(8, 'space') + 6 + i * 2, at(8, 'space') + 20 + i * 2)} stroke={C.blue} strokeWidth={3} strokeDasharray="14 12" />)}
      </svg>
    </Fix>
  );
};

/** 11. Passed: before and after, side by side. */
export const Passed: React.FC = () => {
  const f = useCurrentFrame();
  const y = at(10, 'you');
  const k = 0.52;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads top={150} size={190} mark={1} items={[['spring', 'Bouquets', 0, at(10, 'bouquets') + 3], ['order by', 'Friday', at(10, 'order'), at(10, 'friday')]]} />
      <Framed left={50} top={620} style={{translate: `${(1 - glide(f, 2)) * -600}px 0`, opacity: 1 - 0.45 * lin(f, y, y + 8)}}><Flyer scale={k} /></Framed>
      <Framed left={562} top={620} style={{translate: `${(1 - glide(f, 5)) * 600}px 0`, scale: String(1 + 0.05 * snap(f, y))}}><Flyer {...CLEAN} scale={k} /></Framed>
      <div style={{position: 'absolute', top: 1300, left: 50, width: 468, ...center}}><Pill at={10} tone="bad" size={46}>Before</Pill></div>
      <div style={{position: 'absolute', top: 1300, left: 562, width: 468, ...center}}><Pill at={y} tone="good" size={46}>You got it</Pill></div>
      <HalftoneBurst at={y} x={796} y={930} />
      <Note />
    </AbsoluteFill>
  );
};

/** 12. One idea changes shape for every place it will be seen. */
export const Formats: React.FC = () => {
  const f = useCurrentFrame();
  const go = at(11, 'we') - 3;
  const [so, ad, ba, pr, ea] = [at(11, 'social') - 3, at(11, 'ads') - 3, at(11, 'banners') - 3, at(11, 'print') - 2, at(11, 'each') - 2];
  const set: [string, number, number, number, number, React.ReactNode][] = [
    ['Ad', 72, 470, 390, 680, <Piece w={390} h={680} bg={M.green} />],
    ['Print', 492, 470, 516, 680, <Flyer {...CLEAN} scale={516 / 900} />],
    ['Banner', 72, 1190, 638, 250, <Piece w={638} h={250} bg={M.cream} />],
    ['Social', 740, 1190, 268, 250, <Piece w={268} h={250} />],
  ];
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <div style={{position: 'absolute', left: 120, top: 560, opacity: lin(f, 0, 6) * (1 - lin(f, go, go + 5)), scale: String(1 - 0.25 * glide(f, go))}}><Logo w={840} /></div>
      {f >= go ? <Heads dark top={150} size={180} items={[['one idea, many', 'Designs', go, at(11, 'idea')], ['for your', 'Social posts', so, so + 3], ['for your', 'Ads', ad, ad + 3], ['for your', 'Banners', ba, ba + 3], ['for your', 'Print', pr, pr + 3], ['every size gets its', 'Own layout', ea, at(11, 'own')]]} /> : null}
      {f >= go && f < ea + 10 ? (
        <MorphBox style={{boxShadow: '0 40px 110px rgba(0,153,255,.3)', opacity: lin(f, go, go + 5) * (1 - lin(f, ea + 3, ea + 10))}} shapes={[{at: go, w: 300, h: 300, r: 80, bg: M.green, x: 540, y: 950}, {at: so, w: 820, h: 820, r: 36, bg: M.blush, x: 540, y: 960}, {at: ad, w: 540, h: 940, r: 36, bg: M.green, x: 540, y: 970}, {at: ba, w: 960, h: 390, r: 36, bg: M.cream, x: 540, y: 950}, {at: pr, w: 702, h: 920, r: 26, bg: M.cream, x: 540, y: 965}]}>
          <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 64, lineHeight: 1, color: M.cream, textAlign: 'center'}}>Spring<br />bouquets</div>
          <Piece w={820} h={820} /><Piece w={540} h={940} bg={M.green} /><Piece w={960} h={390} bg={M.cream} /><div style={{flexShrink: 0}}><Flyer {...CLEAN} scale={0.78} /></div>
        </MorphBox>
      ) : null}
      {f >= ea ? set.map(([t, x, y, w, h, el], i) => (
        <div key={t} style={{...abs(x, y, w, h), borderRadius: 24, overflow: 'hidden', background: M.cream, opacity: lin(f, ea + i * 3, ea + 4 + i * 3), scale: String(0.8 + 0.2 * snap(f, ea + i * 3)), translate: `0 ${(1 - snap(f, ea + i * 3)) * 80}px`}}>{el}</div>
      )) : null}
      {f >= go ? <Note dark top={1484} /> : null}
    </AbsoluteFill>
  );
};

/** 13. The shop's feed: nine strangers become one campaign. */
export const Campaign: React.FC = () => {
  const f = useCurrentFrame();
  const af = at(12, 'after');
  const [b, l] = [at(12, 'before'), at(12, 'looked')];
  const jig = (1 - lin(f, af - 6, af)) * lin(f, l, l + 6);
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads top={140} size={170} mark={2} items={[['picture', 'Maple Bloom', 0, at(12, 'maple')], ['every post, a', 'Different shop', b, at(12, 'different')], ['now, one', 'Campaign', af, at(12, 'campaign')]]} />
      <div style={{...abs(0, 470, 1080, 984), overflow: 'hidden', translate: `0 ${(1 - glide(f, 2)) * 700}px`}}>
        <WipeBar at={af - 2} frames={18} color={M.coral} from={<div style={{position: 'absolute', left: 60, top: 6, rotate: `${jig * Math.sin(f * 0.8) * 0.7}deg`}}><Feed after={false} /></div>} to={<div style={{position: 'absolute', left: 60, top: 6}}><Feed after /></div>} />
      </div>
      <Note />
    </AbsoluteFill>
  );
};

/** 14. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(13, 'give');
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 2, 8), translate: `0 ${(1 - glide(f, 0)) * -80}px`}}><Logo w={620} /></div>
      <Heads dark top={620} size={170} items={[['make every', 'Visual count', 2, at(13, 'visual')], ['give your last post the', '1 second test', g, at(13, 'one')]]} />
      <CommentBox word="DESIGN" from={at(13, 'comment')} typeAt={at(13, 'design')} />
    </AbsoluteFill>
  );
};
