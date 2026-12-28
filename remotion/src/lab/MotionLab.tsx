import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Backdrop, C, Cursor, card, center, fontFamily, lin, tw} from '../kit/theme';
import {Cascade, ColourRoom, Connector, DotDraw, ExplodedLayers, FocusRing, FrameWall, GlowEdge, HalftoneBurst, HangingTag, HeadlinePair, MorphBox, Odometer, Pill, SoftText, StrikeOut, Swarm, WipeBar, glide, hop, snap, speedBlur} from '../kit/motion';

/** Catalogue of every move in kit/motion.tsx, with its name on screen. Copy a scene from here as a starting point. */
const Name: React.FC<{children: string; dark?: boolean}> = ({children, dark}) => (
  <div style={{...center, position: 'absolute', left: 0, right: 0, top: 1610}}>
    <span style={{padding: '18px 40px', borderRadius: 99, fontFamily, fontSize: 42, fontWeight: 700, background: dark ? 'rgba(255,255,255,.14)' : C.grey, color: dark ? C.ice : C.navy}}>{children}</span>
  </div>
);
const abs = (left: number, top: number, width: number, height: number): React.CSSProperties => ({position: 'absolute', left, top, width, height});

const Headline: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <div style={{position: 'absolute', top: 560, width: '100%'}}><HeadlinePair lead="every new enquiry" punch="Answered" at={2} punchAt={20} size={190} mark /></div>
    <Name>HeadlinePair</Name>
  </AbsoluteFill>
);

const Morph: React.FC = () => {
  const f = useCurrentFrame();
  const x = hop(f, [[0, 1000], [12, 760], [58, 850], [78, 1010]], glide);
  const y = hop(f, [[0, 1500], [12, 995], [58, 1200], [78, 1500]], glide);
  const row = {fontFamily, fontSize: 46, fontWeight: 800, color: C.navy};
  return (
    <AbsoluteFill>
      <Backdrop />
      <MorphBox
        shapes={[
          {at: 0, w: 820, h: 560, r: 44, bg: C.white, x: 540, y: 860},
          {at: 34, w: 560, h: 150, r: 75, bg: C.blue, x: 540, y: 860},
          {at: 62, w: 760, h: 200, r: 60, bg: C.night, x: 540, y: 860},
        ]}
        style={{boxShadow: '0 36px 80px rgba(10,26,44,.18)'}}
      >
        <div style={{width: 700}}>
          <div style={{...row, color: C.slate, fontSize: 38}}>New enquiry</div>
          <div style={{...row, fontSize: 68, fontWeight: 900, margin: '18px 0 60px', letterSpacing: '-0.03em'}}>Can I get a quote?</div>
          <div style={{...center, ...row, height: 130, borderRadius: 65, background: C.blue, color: C.night, scale: String(1 - 0.06 * Math.sin(Math.PI * lin(f, 27, 35)))}}>Reply</div>
        </div>
        <div style={{...row, color: C.night}}>Sending</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, ...row, color: C.ice, fontSize: 54}}><DotDraw paths={['M14 54 L40 78 L88 24']} at={66} size={74} color={C.cyan} />Reply sent</div>
      </MorphBox>
      <Cursor x={x} y={y} press={lin(f, 27, 40)} />
      <Name>MorphBox</Name>
    </AbsoluteFill>
  );
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const h = 620 * snap(f, 14);
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{...card, ...abs(110, 480, 860, 820), overflow: 'hidden'}}>
        <SoftText text="Pixels per frame" at={2} style={{padding: 54, fontSize: 78, fontWeight: 900, letterSpacing: '-0.04em'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: `linear-gradient(${C.blue}, #28B4FF)`, padding: '180px 0 0 48px'}}>
          <Odometer to={2073600} at={16} frames={34} style={{fontSize: 146, color: C.night}} />
          <div style={{fontFamily, fontSize: 50, fontWeight: 700, color: C.night, marginTop: 14, opacity: lin(f, 48, 54)}}>1080 wide, 1920 tall</div>
        </div>
      </div>
      <Name>SoftText + Odometer</Name>
    </AbsoluteFill>
  );
};

const STEPS = ['Open the inbox', 'Copy the name', 'Paste in the sheet', 'Write a reply', 'Set a reminder', 'Update the report', 'Tell the team'];
const Strike: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{...card, ...abs(110, 480, 860, 760), overflow: 'hidden', scale: String(0.94 + 0.06 * snap(f, 0))}}>
        <div style={{padding: '30px 56px', translate: `0 ${-f * 1.6}px`}}>
          {STEPS.map((s, i) => <div key={s} style={{display: 'flex', gap: 30, padding: '26px 0', fontFamily, fontSize: 52, fontWeight: 700, color: C.navy, opacity: lin(f, 2 + i * 3, 7 + i * 3)}}><span style={{color: C.slate}}>{i + 1}</span>{s}</div>)}
        </div>
        <StrikeOut label="Doing it all by hand" at={34} w={860} h={760} />
      </div>
      <Name>StrikeOut</Name>
    </AbsoluteFill>
  );
};

const Tree: React.FC = () => {
  const f = useCurrentFrame();
  const list = (x: number, at: number, title: string, items: string[]) => (
    <div style={{...card, ...abs(x, 930, 420, 470), padding: 36, opacity: lin(f, at, at + 4), translate: `0 ${(1 - snap(f, at)) * 60}px`}}>
      <div style={{fontFamily, fontSize: 36, fontWeight: 700, color: C.slate, marginBottom: 26}}>{title}</div>
      {items.map((t, i) => <div key={t} style={{marginBottom: 22}}><Pill at={at + 6 + i * 4} tone="good" size={36}>{t}</Pill></div>)}
    </div>
  );
  return (
    <AbsoluteFill>
      <Backdrop />
      <Connector d="M540 520 L540 640" at={8} dot={false} />
      <Connector d="M540 780 C540 880 280 830 280 930" at={24} />
      <Connector d="M540 780 C540 880 800 830 800 930" at={30} />
      <div style={{...card, ...center, ...abs(110, 340, 860, 180), fontFamily, fontSize: 60, fontWeight: 900, letterSpacing: '-0.03em', color: C.navy, scale: String(0.9 + 0.1 * snap(f, 0))}}>Never miss a lead</div>
      <div style={{...center, ...abs(465, 630, 150, 150), borderRadius: 44, background: C.night, scale: String(snap(f, 14))}}><DotDraw paths={['M56 8 L20 56 L48 56 L42 92 L80 42 L52 42 Z']} at={14} size={84} color={C.cyan} /></div>
      {list(70, 32, 'Plan', ['Capture', 'Reply', 'Follow up'])}
      {list(590, 38, 'Channels', ['Website', 'WhatsApp', 'Email'])}
      <Name>Connector + Pill + DotDraw</Name>
    </AbsoluteFill>
  );
};

const JOBS = ['Social posts', 'Reports', 'Invoices', 'Reviews', 'Ad copy', 'Bookings', 'Lead replies', 'Emails', 'Captions', 'Support', 'Research', 'Hiring', 'Budgets', 'Surveys', 'Events'];
const Search: React.FC = () => {
  const f = useCurrentFrame();
  const HIT = 46;
  const sy = (x: number) => hop(x, [[0, 0], [2, -160], [20, -420], [34, -760]], glide);
  const lx = hop(f, [[0, 250], [4, 760], [20, 300], [34, 540]], glide);
  const ly = hop(f, [[0, 700], [4, 900], [20, 760], [34, 830]], glide);
  const hit = snap(f, HIT);
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{...abs(60, 520, 960, 640), overflow: 'hidden', maskImage: 'linear-gradient(transparent, #000 18%, #000 82%, transparent)', filter: f >= HIT ? `blur(${lin(f, HIT, HIT + 6) * 7}px)` : speedBlur(sy, f, 0.15, 6)}}>
        <div style={{translate: `0 ${sy(f)}px`, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22}}>
          {Array.from({length: 30}, (_, i) => <div key={i} style={{...center, height: 128, borderRadius: 26, background: C.white, border: `2px solid ${C.grey}`, fontFamily, fontSize: 40, fontWeight: 700, color: C.navy}}>{JOBS[(i * 7) % JOBS.length]}</div>)}
        </div>
      </div>
      {f >= HIT ? (
        <div style={{...card, ...center, ...abs(190, 730, 700, 210), border: `7px solid ${C.blue}`, fontFamily, fontSize: 76, fontWeight: 900, letterSpacing: '-0.03em', color: C.navy, scale: String(0.45 + 0.55 * hit), opacity: lin(f, HIT, HIT + 3)}}>
          Lead replies
          <div style={{position: 'absolute', right: -40, top: -46}}><Pill at={HIT + 7} tone="good">Best match</Pill></div>
        </div>
      ) : null}
      <svg width="300" height="300" viewBox="0 0 100 100" style={{position: 'absolute', left: lx - 125, top: ly - 125, opacity: 1 - lin(f, HIT, HIT + 5), scale: String(1 + 0.4 * lin(f, HIT, HIT + 5))}}>
        <circle cx="42" cy="42" r="32" fill="rgba(0,153,255,.12)" stroke={C.blue} strokeWidth="7" /><path d="M66 66 L90 90" stroke={C.blue} strokeWidth="11" strokeLinecap="round" />
      </svg>
      <Name>Search and best match</Name>
    </AbsoluteFill>
  );
};

const Plane: React.FC<{kind: number}> = ({kind}) => (
  <div style={{position: 'absolute', inset: 34, display: 'flex', gap: 18, alignItems: 'flex-end'}}>
    {kind === 0 ? <div style={{position: 'absolute', inset: -34, background: `linear-gradient(135deg, ${C.night}, ${C.blue})`}} /> : null}
    {kind === 1 ? [0.5, 0.8, 0.35].map((o, i) => <div key={i} style={{flex: 1, height: `${o * 100}%`, borderRadius: 14, background: 'rgba(255,255,255,.6)'}} />) : null}
    {kind === 2 ? <svg viewBox="0 0 100 70" width="100%" height="100%" fill="none" stroke={C.cyan} strokeWidth="3"><path d="M4 64 C40 64 46 8 96 6" /><circle cx="4" cy="64" r="4" fill={C.cyan} /><circle cx="96" cy="6" r="4" fill={C.cyan} /></svg> : null}
    {kind === 3 ? [C.ice, C.grey, C.cyan, C.slate, C.night].map((c) => <div key={c} style={{flex: 1, height: '100%', borderRadius: 14, background: c}} />) : null}
  </div>
);
const Layers: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(160deg, #28B4FF, ${C.blue})`}}>
    <ExplodedLayers y={1190} layers={[{label: 'Footage', at: 6}, {label: 'Layout', at: 20}, {label: 'Motion', at: 32}, {label: 'Colour', at: 44}].map((l, i) => ({...l, node: <Plane kind={i} />}))} />
    <Name>ExplodedLayers</Name>
  </AbsoluteFill>
);

const Wall: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop />
      <FrameWall at={14} card={(i) => (
        <div style={{height: '100%', borderRadius: 10, background: i % 9 === 4 ? C.blue : C.white, border: `1px solid ${C.grey}`, display: 'flex', alignItems: 'flex-end', gap: 7, padding: '14px 20px'}}>
          {[0.35, 0.55, 0.45, 0.8, 1].map((b, k) => <div key={k} style={{flex: 1, height: `${100 * b * tw(f, k * 2, 12 + k * 2)}%`, borderRadius: 3, background: i % 9 === 4 ? C.ice : k === 4 ? C.blue : C.night}} />)}
        </div>
      )}>
        <div style={{textAlign: 'center'}}>
          <Odometer to={30} at={16} frames={18} style={{fontSize: 330, color: C.night, justifyContent: 'center'}} />
          <SoftText text="frames a second" by="word" at={34} style={{fontSize: 74, fontWeight: 800}} />
        </div>
      </FrameWall>
      <Name>FrameWall</Name>
    </AbsoluteFill>
  );
};

const Tag: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <HangingTag x={540} drop={420} at={0} flipAt={42} w={660} h={620}
      front={<div style={{fontFamily, fontSize: 104, fontWeight: 900, lineHeight: 1, letterSpacing: '-0.04em', color: C.night}}>Free<br />growth<br />audit</div>}
      back={<div style={{fontFamily, textAlign: 'center', fontSize: 78, fontWeight: 800, lineHeight: 1.1, color: C.night}}>Comment<br /><span style={{fontSize: 148, fontWeight: 900, letterSpacing: '-0.05em'}}>LEARN</span></div>} />
    <Name>HangingTag</Name>
  </AbsoluteFill>
);

const Room: React.FC = () => {
  const items: [string, number, string][] = [['strategy', 16, C.blue], ['content', 34, '#00B8D4'], ['automation', 52, '#3D5AFE']];
  return (
    <ColourRoom stops={[{at: 0, color: C.slate}, ...items.map(([, at, color]) => ({at, color}))]}>
      {items.map(([t, at], i) => (
        <Sequence key={t} from={i ? at : 0} durationInFrames={(items[i + 1]?.[1] ?? 90) - (i ? at : 0)} layout="none">
          <div style={{position: 'absolute', left: 96, top: 660}}><Cascade size={104} words={[{t: 'We handle', at: i ? -20 : 2}, {t, at: i ? 1 : at, heart: true}]} /></div>
        </Sequence>
      ))}
      <Name dark>Cascade + ColourRoom</Name>
    </ColourRoom>
  );
};

const Energy: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.night}}>
      <Swarm at={0} />
      <div style={{...center, ...abs(0, 640, 1080, 440), flexDirection: 'column', gap: 26}}>
        <SoftText text="Every lead" at={6} color={C.ice} from={C.cyan} style={{fontSize: 104, fontWeight: 800, letterSpacing: '-0.04em'}} />
        <div style={{padding: '14px 50px', borderRadius: 30, background: C.cyan, fontFamily, fontSize: 128, fontWeight: 900, letterSpacing: '-0.05em', color: C.night, scale: String(snap(f, 20))}}>followed up</div>
      </div>
      <HalftoneBurst at={0} color={C.cyan} />
      <Name dark>Swarm + HalftoneBurst</Name>
    </AbsoluteFill>
  );
};

const Prompt: React.FC = () => {
  const f = useCurrentFrame();
  const text = 'Reply to every new enquiry in my brand voice';
  const shown = Math.floor(lin(f, 10, 52) * text.length);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #0C2A4A, ${C.night} 65%)`}}>
      <GlowEdge r={54} style={{...abs(110, 470, 860, 760), scale: String(0.9 + 0.1 * snap(f, 0))}}>
        <div style={{height: '100%', background: '#081A2E', padding: 66, fontFamily, fontSize: 82, fontWeight: 800, lineHeight: 1.24, letterSpacing: '-0.03em', color: C.ice}}>
          {text.slice(0, shown)}<span style={{display: 'inline-block', width: 7, height: 80, marginLeft: 8, verticalAlign: 'middle', background: C.cyan, opacity: f < 52 || f % 16 < 8 ? 1 : 0}} />
        </div>
      </GlowEdge>
      <Name dark>GlowEdge</Name>
    </AbsoluteFill>
  );
};

const Focus: React.FC = () => {
  const f = useCurrentFrame();
  const cells = ['Hook', 'Problem', 'Proof', 'Offer'].map((t, i) => ({t, x: 110 + (i % 2) * 445, y: 560 + Math.floor(i / 2) * 355, w: 415, h: 325}));
  return (
    <AbsoluteFill>
      <Backdrop />
      <SoftText text="Reel plan" at={2} style={{position: 'absolute', left: 110, top: 350, fontSize: 130, fontWeight: 900, letterSpacing: '-0.05em'}} />
      {cells.map(({t, x, y, w, h}, i) => <div key={t} style={{...card, ...center, ...abs(x, y, w, h), fontFamily, fontSize: 62, fontWeight: 800, color: C.navy, opacity: lin(f, 4 + i * 3, 8 + i * 3), scale: String(0.85 + 0.15 * snap(f, 4 + i * 3))}}>{t}</div>)}
      <FocusRing r={50} pad={10} stops={cells.map(({x, y, w, h}, i) => ({at: 24 + i * 13, x, y, w, h}))} />
      <Name>FocusRing</Name>
    </AbsoluteFill>
  );
};

const Wipe: React.FC = () => (
  <>
    <WipeBar
      at={24}
      from={<AbsoluteFill style={{...center, background: C.grey}}><div style={{fontFamily, fontSize: 170, fontWeight: 900, letterSpacing: '-0.05em', color: C.slate}}>Before</div></AbsoluteFill>}
      to={<AbsoluteFill style={{...center, background: C.night}}><div style={{fontFamily, fontSize: 170, fontWeight: 900, letterSpacing: '-0.05em', color: C.cyan}}>After</div></AbsoluteFill>}
    />
    <Name>WipeBar</Name>
  </>
);

export const LAB: {id: string; Comp: React.FC; frames: number}[] = [
  {id: 'Headline', Comp: Headline, frames: 66},
  {id: 'Morph', Comp: Morph, frames: 96},
  {id: 'Counter', Comp: Counter, frames: 78},
  {id: 'Strike', Comp: Strike, frames: 72},
  {id: 'Search', Comp: Search, frames: 84},
  {id: 'Tree', Comp: Tree, frames: 90},
  {id: 'Focus', Comp: Focus, frames: 84},
  {id: 'Layers', Comp: Layers, frames: 84},
  {id: 'Wall', Comp: Wall, frames: 78},
  {id: 'Wipe', Comp: Wipe, frames: 60},
  {id: 'Energy', Comp: Energy, frames: 75},
  {id: 'Room', Comp: Room, frames: 84},
  {id: 'Prompt', Comp: Prompt, frames: 78},
  {id: 'Tag', Comp: Tag, frames: 90},
];
export const LAB_FRAMES = LAB.reduce((n, s) => n + s.frames, 0);

export const MotionLab: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{background: C.ice}}>
      {LAB.map(({id, Comp, frames}) => {
        const start = from;
        from += frames;
        return <Sequence key={id} name={id} from={start} durationInFrames={frames}><Comp /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
