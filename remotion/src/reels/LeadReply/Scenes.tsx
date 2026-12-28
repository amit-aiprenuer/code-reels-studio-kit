import React from 'react';
import {Fill} from '../../kit/lift';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {LEAD} from '../../kit/ReelFrame';
import {Backdrop, C, Cursor, FPS, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Cascade, ColourRoom, Connector, DotDraw, FocusRing, HalftoneBurst, HangingTag, HeadlinePair, MorphBox, Odometer, Pill, SoftText, StrikeOut, glide, hop, snap, speedBlur} from '../../kit/motion';
import voice from './voice.json';

/** Scene-local frame at which a word is spoken. */
const at = (beat: number, word: string) => {
  const b = voice.beats[beat];
  const w = b.words.find((x) => x.w.toLowerCase().startsWith(word));
  if (!w) throw new Error(`beat ${beat}: "${word}" is not in the script`);
  return Math.round(w.s * FPS) - (beat ? Math.round(b.start * FPS) - LEAD : 0);
};
const abs = (left: number, top: number, width: number, height: number): React.CSSProperties => ({position: 'absolute', left, top, width, height});
const big: React.CSSProperties = {fontFamily, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05};
const BOLT = ['M56 8 L20 56 L48 56 L42 92 L80 42 L52 42 Z'];
const Source: React.FC<{top: number; dark?: boolean}> = ({top, dark}) => (
  <div style={{position: 'absolute', top, width: '100%', textAlign: 'center', fontFamily, fontSize: 34, fontWeight: 700, color: dark ? C.night : C.slate}}>Source: Workato lead response study</div>
);

/** 1. A message is waiting while the clock runs. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const how = at(0, 'how');
  const m = at(0, 'messaged');
  const late = lin(f, how, how + 8);
  const min = Math.max(0, f - m) * 7;
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{position: 'absolute', top: 230, width: '100%', opacity: 1 - lin(f, how - 4, how)}}><HeadlinePair lead="your next customer" punch="Just asked" at={-20} punchAt={2} size={186} /></div>
      {f >= how - 2 ? <div style={{position: 'absolute', top: 230, width: '100%'}}><HeadlinePair lead="how long until you" punch="Reply?" at={how - 2} punchAt={at(0, 'until')} size={210} mark /></div> : null}
      <div style={{...card, ...abs(110, 620, 860, 250), display: 'flex', alignItems: 'center', gap: 40, padding: '0 50px', translate: `0 ${(1 - snap(f, 0)) * 90}px`, scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, m, m + 10)))}}>
        <div style={{...center, width: 130, height: 130, borderRadius: 130, background: C.blue}}>
          <svg width="70" height="70" viewBox="0 0 24 24" fill={C.night}><circle cx="12" cy="7.5" r="5" /><path d="M2 23 C2 16 7 14 12 14 S22 16 22 23 Z" /></svg>
        </div>
        <div style={{fontFamily, color: C.navy}}>
          <div style={{fontSize: 36, fontWeight: 700, color: C.slate}}>New message</div>
          <div style={{fontSize: 60, fontWeight: 900, letterSpacing: '-0.03em', whiteSpace: 'nowrap'}}>Can I get a quote?</div>
        </div>
        <div style={{position: 'absolute', right: -14, top: -22, ...center, width: 74, height: 74, borderRadius: 74, background: C.red, color: C.white, fontFamily, fontSize: 44, fontWeight: 900, scale: String(snap(f, m))}}>1</div>
      </div>
      <svg width="440" height="440" viewBox="-110 -110 220 220" style={{position: 'absolute', left: 320, top: 960, scale: String(snap(f, 6))}}>
        <circle r="84" fill={C.white} stroke={C.night} strokeWidth="7" />
        {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -74 V-65" stroke={C.slate} strokeWidth="3" transform={`rotate(${i * 30})`} />)}
        <circle r="101" fill="none" stroke={late > 0.5 ? C.red : C.blue} strokeWidth="8" strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0.001, Math.min(1, min / 400))} 2`} transform="rotate(-90)" />
        <path d="M0 6 V-40" stroke={C.night} strokeWidth="9" strokeLinecap="round" transform={`rotate(${min / 2})`} />
        <path d="M0 8 V-62" stroke={C.night} strokeWidth="5" strokeLinecap="round" transform={`rotate(${min * 6})`} />
        <circle r="7" fill={C.blue} />
      </svg>
      <div style={{...center, position: 'absolute', top: 1420, width: '100%'}}><Pill at={at(0, 'long')} tone="bad" size={48}>No reply yet</Pill></div>
    </AbsoluteFill>
  );
};

/** 2. All 114 companies, one tile each. Then only one is left lit. */
const COLS = 6;
const HIT = 57;
export const Wall: React.FC = () => {
  const f = useCurrentFrame();
  const only = at(1, 'only');
  const one = at(1, 'one');
  const sent = at(1, 'sent');
  const zoom = (x: number) => 4.4 - 3.4 * glide(x, 8);
  const cell = (i: number) => ({x: 78 + (i % COLS) * 156, y: 540 + Math.floor(i / COLS) * 49});
  const h = cell(HIT);
  const p = snap(f, one);
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${h.x + 72}px ${h.y + 20}px`, scale: String(zoom(f)), filter: speedBlur(zoom, f, 9, 9)}}>
        {Array.from({length: 114}, (_, i) => {
          const {x, y} = cell(i);
          const off = lin(f, only + (Math.abs(i - HIT) % 17), only + (Math.abs(i - HIT) % 17) + 6);
          return i === HIT ? null : (
            <div key={i} style={{...abs(x, y, 144, 39), borderRadius: 10, background: C.white, border: `2px solid ${C.grey}`, display: 'flex', alignItems: 'center', gap: 9, padding: '0 12px', opacity: 1 - 0.72 * off}}>
              <div style={{width: 17, height: 17, borderRadius: 5, background: off > 0.5 ? C.slate : C.blue}} /><div style={{height: 8, flex: 1, maxWidth: 50 + ((i * 29) % 50), borderRadius: 8, background: C.slate, opacity: 0.55}} />
            </div>
          );
        })}
        <div style={{...center, ...abs(h.x - (h.x - 210) * p, h.y + 20 - (20 + 80 * p), 144 + 516 * p, 39 + 160 * p), borderRadius: 10 + 34 * p, background: f >= one ? C.blue : C.white, border: `2px solid ${f >= one ? C.blue : C.grey}`, boxShadow: p > 0.1 ? '0 30px 70px rgba(6,20,35,.3)' : undefined, zIndex: 3}}>
          <div style={{...big, fontSize: 62, whiteSpace: 'nowrap', color: C.night, opacity: lin(f, sent - 4, sent + 2)}}>Personal email</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: -200, height: 730, background: `linear-gradient(${C.ice} 87%, transparent)`, opacity: lin(f, 8, 14)}} />
      <div style={{...center, flexDirection: 'column', position: 'absolute', top: 150, width: '100%', opacity: lin(f, 10, 16) * (1 - lin(f, one - 4, one))}}>
        <Odometer to={114} at={12} frames={24} style={{fontSize: 230, color: C.night}} />
        <SoftText text="companies tested" by="word" at={at(1, 'companies')} style={{fontSize: 72, fontWeight: 800, letterSpacing: '-0.03em'}} />
      </div>
      {f >= one - 2 ? (
        <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center'}}>
          <div style={{...big, fontSize: 230, color: C.blue, scale: String(0.6 + 0.4 * p), opacity: lin(f, one - 2, one + 2)}}>Only 1</div>
          <SoftText text="emailed within 5 minutes" by="word" at={at(1, 'within')} style={{fontSize: 72, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 14}} />
        </div>
      ) : null}
      {f > 14 ? <Source top={1492} /> : null}
    </AbsoluteFill>
  );
};

/** 3. The average, with the passage it comes from. */
export const Average: React.FC = () => {
  const f = useCurrentFrame();
  const t = at(2, 'almost') - 4;
  return (
    <AbsoluteFill>
      <Fill bg={`linear-gradient(160deg, #35B9FF, ${C.blue})`} />
      <SoftText text="Average email reply" at={4} color={C.night} from={C.ice} style={{...big, position: 'absolute', top: 230, width: '100%', textAlign: 'center', fontSize: 104}} />
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 50, position: 'absolute', top: 440, width: '100%', color: C.night, scale: String(0.9 + 0.1 * snap(f, t))}}>
        {[[11, 'hours'], [54, 'minutes']].map(([n, u]) => (
          <div key={u} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Odometer to={n as number} at={t} frames={20} style={{fontSize: 300}} />
            <div style={{fontFamily, fontSize: 60, fontWeight: 800}}>{u}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 90, top: 930, width: 900, borderRadius: 36, overflow: 'hidden', background: C.white, boxShadow: '0 40px 80px rgba(6,20,35,.3)', translate: `0 ${(1 - snap(f, 2)) * 200}px`, rotate: '-1.5deg', display: 'flex', alignItems: 'center'}}>
        <Img src={staticFile('LeadReply/workato.jpg')} style={{width: '100%'}} />
      </div>
      <Source top={1480} dark />
    </AbsoluteFill>
  );
};

/** 4. The manual way, ticked through and then struck out. */
export const ByHand: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, number][] = [['Open the inbox', at(3, 'open')], ['Copy the details', at(3, 'copy')], ['Write the reply', at(3, 'write')]];
  const s = at(3, 'that');
  return (
    <AbsoluteFill>
      <Backdrop />
      <SoftText text="Doing it by hand" at={2} style={{...big, position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontSize: 118}} />
      <div style={{...card, ...abs(90, 520, 900, 830), scale: String(1 - 0.03 * Math.sin(Math.PI * lin(f, s + 5, s + 13)))}}>
        {rows.map(([t, on], i) => (
          <div key={t} style={{...abs(56, 60 + i * 245, 784, 215), display: 'flex', alignItems: 'center', gap: 40, padding: '0 40px', borderRadius: 34, background: '#EEF3F7', opacity: lin(f, 4 + i * 3, 9 + i * 3), translate: `0 ${(1 - snap(f, 4 + i * 3)) * 50}px`}}>
            <div style={{...center, ...big, width: 104, height: 104, borderRadius: 32, fontSize: 60, background: f >= on ? C.blue : C.grey, color: C.night}}>{i + 1}</div>
            <div style={{...big, fontSize: 70, color: f >= on ? C.night : C.slate}}>{t}</div>
          </div>
        ))}
        {f >= rows[0][1] ? <FocusRing pad={6} r={40} until={s - 2} stops={rows.map(([, on], i) => ({at: on, x: 56, y: 60 + i * 245, w: 784, h: 215}))} /> : null}
        <StrikeOut label="Too slow" at={s} w={900} h={830} />
      </div>
    </AbsoluteFill>
  );
};

/** 5. One box: waiting, enquiry, AI writing, sent. */
export const AiReply: React.FC = () => {
  const f = useCurrentFrame();
  const q = at(4, 'enquiry') - 3;
  const a = at(4, 'answers') - 3;
  const v = at(4, 'brand') - 3;
  const d = at(4, 'done') - 3;
  const reply = 'Hi! Yes, happy to help. What size do you need?';
  const label = {fontFamily, fontSize: 40, fontWeight: 700};
  return (
    <AbsoluteFill>
      <Fill bg={`radial-gradient(circle at 50% 48%, #0E3357, ${C.night} 62%)`} />
      <div style={{position: 'absolute', top: 220, width: '100%'}}><HeadlinePair lead="let AI send the" punch="First reply" at={at(4, 'let')} punchAt={at(4, 'first')} size={186} dark /></div>
      <MorphBox
        shapes={[
          {at: 0, w: 220, h: 220, r: 66, bg: '#12395F', x: 540, y: 960},
          {at: q, w: 860, h: 400, r: 50, bg: C.white, x: 540, y: 960},
          {at: a, w: 620, h: 170, r: 85, bg: C.blue, x: 540, y: 960},
          {at: v, w: 860, h: 460, r: 50, bg: C.white, x: 540, y: 960},
          {at: d, w: 700, h: 220, r: 70, bg: C.cyan, x: 540, y: 960},
        ]}
        style={{boxShadow: '0 40px 110px rgba(0,153,255,.35)'}}
      >
        <DotDraw paths={BOLT} at={6} size={120} color={C.cyan} />
        <div style={{width: 740}}><div style={{...label, color: C.slate}}>New enquiry</div><div style={{...big, fontSize: 84, color: C.night, marginTop: 20}}>Can I get a quote?</div></div>
        <div style={{...big, fontSize: 60, color: C.night, display: 'flex', alignItems: 'center', gap: 26}}>AI is writing{[0, 1, 2].map((i) => <span key={i} style={{width: 18, height: 18, marginLeft: i ? -12 : 0, borderRadius: 18, background: C.night, translate: `0 ${-10 * Math.max(0, Math.sin(f / 3 - i))}px`}} />)}</div>
        <div style={{width: 740}}><div style={{...label, color: C.blue}}>Your brand voice</div><div style={{...big, fontSize: 66, lineHeight: 1.15, color: C.night, marginTop: 20, height: 230}}>{reply.slice(0, Math.floor(lin(f, v + 3, d - 3) * reply.length))}</div></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 34, ...big, fontSize: 84, color: C.night}}><DotDraw paths={['M14 54 L40 78 L88 24']} at={d + 1} size={92} color={C.night} />Reply sent</div>
      </MorphBox>
      <HalftoneBurst at={5} y={960} color={C.cyan} />
      <div style={{position: 'absolute', top: 1400, width: '100%', textAlign: 'center', fontFamily, fontSize: 34, fontWeight: 700, color: C.grey, opacity: lin(f, q, q + 8)}}>Illustrative example</div>
    </AbsoluteFill>
  );
};

/** 6. One reply triggers three jobs. */
export const Flow: React.FC = () => {
  const f = useCurrentFrame();
  const jobs: [string, number, number, string[]][] = [
    ['Lead saved', at(5, 'saves'), 200, ['M20 22 C20 8 80 8 80 22 V78 C80 92 20 92 20 78 Z', 'M20 22 C20 36 80 36 80 22', 'M20 50 C20 64 80 64 80 50']],
    ['You’re alerted', at(5, 'alerts'), 540, ['M24 70 C32 60 28 46 30 36 C34 14 66 14 70 36 C72 46 68 60 76 70 Z', 'M42 82 C46 90 54 90 58 82']],
    ['Follow-up set', at(5, 'books'), 880, ['M14 24 H86 V86 H14 Z', 'M14 42 H86', 'M34 12 V30', 'M66 12 V30', 'M36 64 L47 74 L66 54']],
  ];
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{...center, ...abs(140, 290, 800, 190), borderRadius: 60, background: C.cyan, gap: 30, ...big, fontSize: 80, color: C.night, boxShadow: '0 30px 70px rgba(0,153,255,.25)', scale: String(0.9 + 0.1 * snap(f, 0))}}>
        <DotDraw paths={['M14 54 L40 78 L88 24']} at={-20} size={84} color={C.night} />Reply sent
      </div>
      <Connector d="M540 480 L540 610" at={3} frames={6} dot={false} />
      {jobs.map(([t, on, x]) => <Connector key={t} d={`M540 770 C540 890 ${x} 840 ${x} 960`} at={on - 7} frames={8} />)}
      <div style={{...center, ...abs(455, 600, 170, 170), borderRadius: 52, background: C.night, scale: String(snap(f, 7))}}><DotDraw paths={BOLT} at={7} size={96} color={C.cyan} /></div>
      {jobs.map(([t, on, x, icon]) => (
        <div key={t} style={{...card, ...center, flexDirection: 'column', gap: 38, ...abs(x - 155, 960, 310, 360), opacity: lin(f, on - 1, on + 3), translate: `0 ${(1 - snap(f, on - 1)) * 80}px`}}>
          <DotDraw paths={icon} at={on} size={130} />
          <div style={{...big, fontSize: 43, color: C.navy, whiteSpace: 'nowrap'}}>{t}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

/** 7. The quiet moment. */
export const Human: React.FC = () => (
  <ColourRoom stops={[{at: 0, color: C.slate}, {at: at(6, 'real'), color: C.blue}]}>
    <div style={{position: 'absolute', left: 80, top: 560}}>
      <Cascade size={80} words={[{t: 'And you', at: 6}, {t: 'step in', at: at(6, 'step')}, {t: 'for the real', at: at(6, 'for')}, {t: 'conversation', at: at(6, 'conversation'), heart: true}]} />
    </div>
  </ColourRoom>
);

/** 8. Tag flips to the keyword, which is then typed and posted. */
export const Learn: React.FC = () => {
  const f = useCurrentFrame();
  const flip = at(7, 'comment');
  const k = at(7, 'learn.');
  const post = k + 24;
  const typed = 'LEARN'.slice(0, Math.max(0, Math.floor((f - k) / 3) + 1));
  const x = hop(f, [[0, 1040], [k + 4, 868]], glide);
  const y = hop(f, [[0, 1700], [k + 4, 1230]], glide);
  return (
    <AbsoluteFill>
      <Backdrop />
      <HangingTag x={540} drop={270} at={-4} flipAt={flip - 3} w={700} h={640}
        front={<div style={{...big, fontSize: 128, lineHeight: 1, color: C.night}}>Want to<br />learn<br />how?</div>}
        back={<div style={{textAlign: 'center', color: C.night}}><div style={{fontFamily, fontSize: 84, fontWeight: 800}}>Comment</div><div style={{...big, fontSize: 176}}>LEARN</div></div>} />
      <div style={{...card, ...abs(110, 1130, 860, 160), borderRadius: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px 0 60px', opacity: lin(f, flip, flip + 5), scale: String(0.85 + 0.15 * snap(f, flip))}}>
        <span style={{...big, fontSize: 72, color: f < k ? C.slate : C.night}}>{f < k ? 'Add a comment' : typed}</span>
        <span style={{...center, height: 108, padding: '0 46px', borderRadius: 60, background: f >= post + 6 ? C.cyan : C.blue, fontFamily, fontSize: 46, fontWeight: 800, color: C.night, scale: String(1 - 0.1 * Math.sin(Math.PI * lin(f, post, post + 10)))}}>{f >= post + 6 ? 'Posted' : 'Post'}</span>
      </div>
      {f > flip ? <Cursor x={x} y={y} press={lin(f, post, post + 14)} /> : null}
    </AbsoluteFill>
  );
};
