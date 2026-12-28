import React from 'react';
import {Fill} from '../../kit/lift';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, C, Cursor, FPS, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Connector, ExplodedLayers, FocusRing, HalftoneBurst, Odometer, Pill, glide, hop, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, Steps, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {ANSWERS, Cta, D, Form, Harbour, Icon, Loading, Mark, NewSite, OldSite, Phone, Search, Sent, Tooth} from './clinic';
import voice from './voice.json';

const at = wordTimer(voice);
const Night: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill>
    <Fill bg={`linear-gradient(${C.night}, #0B2338)`} />
    <svg width="1080" height="1920" style={{position: 'absolute'}}>
      {Array.from({length: 34}, (_, i) => <circle key={i} cx={(i * 317) % 1080} cy={(i * 191) % 1300} r={2 + (i % 3)} fill={C.ice} opacity={0.18 + (i % 4) * 0.09} />)}
    </svg>
    {children}
  </AbsoluteFill>
);

/** 1. The situation. */
export const Ache: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(0, 'need');
  const ache = 0.5 + 0.5 * Math.sin(f / 5);
  const up = glide(f, n - 4);
  const typed = 'dentist near me'.slice(0, Math.max(0, Math.floor((f - n) * 0.75)));
  return (
    <Night>
      <Heads dark top={118} size={180} mark={0} items={[['it’s', '9 PM', -20, -2], ['your tooth', 'Hurts', at(0, 'your'), at(0, 'hurts')], ['you need a', 'Dentist', n, at(0, 'dentist')]]} />
      <div style={{position: 'absolute', left: 250, top: 640, scale: String(1 - 0.35 * up), translate: `0 ${up * -900}px`, opacity: 1 - lin(f, n, n + 6), rotate: `${f > at(0, 'your') ? Math.sin(f * 0.9) * 2.5 : 0}deg`}}><Tooth size={580} ache={ache} /></div>
      <Phone y={452 + (1 - up) * 1600}><Search typed={typed} /></Phone>
      <Note dark top={1480} />
    </Night>
  );
};

/** 2. A real wait: the stopwatch counts the seconds of this video. */
export const Wait: React.FC = () => {
  const f = useCurrentFrame();
  const tap = at(1, 'tap');
  const open = tap + 14;
  const secs = Math.max(0, f - open) / FPS;
  const pulse = 1 + 0.03 * Math.sin(f / 3) * lin(secs, 2.5, 3);
  return (
    <Night>
      {f < open ? <Heads dark top={118} size={180} items={[['tap the', 'First one', -4, tap]]} /> : (
        <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', color: secs > 3 ? '#FF7B6E' : C.ice, scale: String(pulse)}}>
          <div style={{fontFamily, fontSize: 56, fontWeight: 700}}>still loading</div>
          <div style={{...big, fontSize: 200, fontVariantNumeric: 'tabular-nums'}}>{secs.toFixed(1)}s</div>
        </div>
      )}
      <Phone>{f < open ? <Search press={f >= tap ? 0 : -1} p={lin(f, tap, open)} /> : <Loading turn={f * 9} bar={0.12 + 0.2 * tw(f, open, open + 50)} />}</Phone>
      {f < open + 6 ? <Cursor x={hop(f, [[0, 900], [2, 640]], glide)} y={hop(f, [[0, 1500], [2, 690]], glide)} press={lin(f, tap, tap + 12)} /> : null}
      <Note dark top={1480} />
    </Night>
  );
};

/** 3. 53 of 100 phones go dark. */
export const Hundred: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(2, '53');
  const g = at(2, "google's");
  const end = at(2, 'abandoned') + 14;
  const src = at(2, 'when');
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <div style={{position: 'absolute', top: 120, width: '100%', ...center, flexDirection: 'column', color: C.cyan}}>
        <Odometer to={53} at={n - 3} frames={end - n} suffix="%" style={{fontSize: 270, opacity: lin(f, n - 4, n)}} />
        <div style={{fontFamily, fontSize: 52, fontWeight: 800, color: C.ice, opacity: lin(f, at(2, 'visits'), at(2, 'visits') + 5)}}>of mobile visits abandoned</div>
        <div style={{fontFamily, fontSize: 44, fontWeight: 700, color: C.grey, marginTop: 6, opacity: lin(f, at(2, 'more'), at(2, 'more') + 5)}}>when loading takes over 3 seconds</div>
      </div>
      {Array.from({length: 100}, (_, i) => {
        const col = i % 10, row = Math.floor(i / 10);
        const order = (i * 37) % 100;
        const gone = order < 53 ? lin(f, n + (order / 53) * (end - n), n + 6 + (order / 53) * (end - n)) : 0;
        const a = g - 6 + (col + row) * 0.6;
        return <div key={i} style={{...abs(195 + col * 70, 580 + row * 66, 34 + 6, 54), borderRadius: 9, boxSizing: 'border-box', border: `4px solid ${gone > 0.5 ? '#2A3D50' : C.cyan}`, background: gone > 0.5 ? 'transparent' : C.blue, opacity: lin(f, a, a + 4), translate: `0 ${gone * 10}px`, scale: String(1 - 0.18 * gone)}} />;
      })}
      <div style={{...abs(240, 1270, 600, 158), borderRadius: 24, overflow: 'hidden', background: '#fff', opacity: lin(f, src, src + 5), translate: `0 ${(1 - snap(f, src)) * 80}px`}}><Img src={staticFile('WebsiteTest/source.jpg')} style={{width: '100%'}} /></div>
      <div style={{position: 'absolute', top: 1462, width: '100%', textAlign: 'center', fontFamily, fontSize: 32, fontWeight: 700, color: C.grey}}>Source: Google Ads Help, using 2016 Google data</div>
    </AbsoluteFill>
  );
};

/** 4. The page opens, but it fights back. The camera pinch-zooms like a thumb would. */
export const Fights: React.FC = () => {
  const f = useCurrentFrame();
  const [tt, m, h, b, w] = [at(3, 'text'), at(3, 'menu'), at(3, 'hidden'), at(3, 'booking'), at(3, "where's")];
  const z = hop(f, [[0, 1], [tt, 2.5], [m - 3, 1], [w, 1.5], [b + 6, 2.2], [b + 26, 1]], glide);
  const ox = hop(f, [[0, 60], [m - 3, 85], [w, 60], [b + 6, 70]], glide);
  const oy = hop(f, [[0, 32], [m - 3, 5], [w, 60], [b + 6, 87]], glide);
  return (
    <Night>
      <Heads dark top={118} size={180} items={[['but you', 'Stay', -4, at(3, 'stay')], ['the text is', 'Tiny', tt - 3, at(3, 'tiny')], ['the menu is', 'Hidden', m - 4, h], ['where’s the', 'Booking?', w, b]]} />
      <Phone clock="9:15"><div style={{position: 'absolute', inset: 0, background: '#D8CFB0', scale: String(z), transformOrigin: `${ox}% ${oy}%`}}><OldSite /></div></Phone>
      {f >= m && f < w ? <FocusRing pad={10} r={18} until={w - 4} stops={[{at: m, x: 734, y: 508, w: 42, h: 18}]} /> : null}
      <div style={{position: 'absolute', left: 60, top: 700, rotate: '-5deg'}}><Pill at={at(3, 'tiny')} tone="bad" size={50}>Tiny text</Pill></div>
      <div style={{position: 'absolute', right: 50, top: 560, rotate: '4deg'}}><Pill at={h} tone="bad" size={50}>Hidden menu</Pill></div>
      <div style={{position: 'absolute', left: 70, top: 1230, rotate: '-3deg'}}><Pill at={at(3, 'button')} tone="bad" size={50}>No button</Pill></div>
      <Note dark top={1480} />
    </Night>
  );
};

/** 5. Back, next clinic. The first one's inbox stays empty. */
export const Leaves: React.FC = () => {
  const f = useCurrentFrame();
  const [back, tap, first, kn] = [at(4, 'back'), at(4, 'next'), at(4, 'first'), at(4, 'knew')];
  const side = glide(f, first);
  return (
    <Night>
      <Heads dark top={118} size={180} items={[['so you go', 'Back', 0, back], ['and tap the', 'Next clinic', at(4, 'tap'), tap], ['they never even', 'Knew', first, kn]]} />
      <Phone clock="9:16" x={540 - 330 * side} k={1.24 - 0.36 * side} y={452 + 100 * side}>
        <div style={{position: 'absolute', inset: 0}}><Search press={f >= tap ? 1 : -1} p={lin(f, tap, tap + 12)} dim={0} /></div>
        <div style={{position: 'absolute', inset: 0, background: '#D8CFB0', translate: `${glide(f, back) * 420}px 0`}}><OldSite /></div>
      </Phone>
      {f > back + 6 && f < first ? <Cursor x={hop(f, [[0, 980], [back + 8, 660]], glide)} y={hop(f, [[0, 1400], [back + 8, 850]], glide)} press={lin(f, tap, tap + 12)} /> : null}
      <div style={{...card, ...abs(440, 640, 580, 560), boxSizing: 'border-box', padding: 44, fontFamily, color: C.navy, opacity: lin(f, first + 3, first + 8), translate: `${(1 - glide(f, first + 3)) * 500}px 0`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 38, fontWeight: 800}}><Mark size={64} />Harbour Dental</div>
        <div style={{fontSize: 36, fontWeight: 700, color: C.slate, marginTop: 40}}>Requests tonight</div>
        <div style={{...big, fontSize: 230, scale: String(1 + 0.12 * Math.sin(Math.PI * lin(f, kn, kn + 10))), transformOrigin: '0 60%', color: C.red}}>0</div>
      </div>
      <Note dark top={1480} />
    </Night>
  );
};

/** 6. The night runs backwards, then the page becomes a clean plan. */
export const Rewind: React.FC = () => {
  const f = useCurrentFrame();
  const [r, b] = [at(5, 'rewind') - 2, at(5, 'build')];
  const reel = [<Search dim={0} press={1} />, <OldSite />, <Loading turn={-f * 20} bar={0.3} />, <OldSite />, <Loading turn={-f * 20} bar={0.1} />, <Search />, <Search typed="dentist" />];
  const i = Math.min(reel.length - 1, Math.max(0, Math.floor((f - r) / 3.2)));
  const run = f > r && f < b + 2;
  const plan = tw(f, b, b + 16);
  return (
    <Night>
      {f < b ? <Heads dark top={118} size={180} items={[['let’s', 'Rewind', -4, r]]} /> : <Heads dark top={118} size={180} mark={0} items={[['build it', 'Properly', b, at(5, 'properly')]]} />}
      <Phone clock={f < r ? '9:16' : ['9:16', '9:15', '9:15', '9:15', '9:14', '9:14', '9:14'][i]} style={{translate: run ? `${Math.sin(f * 2.4) * 12}px 0` : undefined}}>
        <div style={{position: 'absolute', inset: 0, filter: run ? 'blur(2px)' : undefined}}>{reel[f < r ? 0 : i]}</div>
        {run ? [0, 1, 2, 3].map((k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, height: 26, top: (k * 230 + f * 47) % 800, background: 'rgba(255,255,255,.55)'}} />) : null}
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${100 - plan * 100}% 0)`, background: '#fff'}}><NewSite load={0.1} wire={1} /></div>
      </Phone>
      {run ? <svg width="260" height="160" viewBox="0 0 130 80" style={{position: 'absolute', left: 410, top: 850, opacity: 0.6 + 0.4 * Math.sin(f)}}><path d="M62 6 L8 40 L62 74 Z M122 6 L68 40 L122 74 Z" fill={C.cyan} stroke={C.night} strokeWidth="5" /></svg> : null}
      <Note dark top={1480} />
    </Night>
  );
};

/** 7. Same start time, two pages. */
export const Speed: React.FC = () => {
  const f = useCurrentFrame();
  const [go, n] = [at(6, 'aim'), at(6, '2.5')];
  const load = lin(f, go + 6, n + 4);
  const col = (x: number, label: string, good: boolean) => <div style={{position: 'absolute', left: x - 200, width: 400, top: 1210, ...center}}><Pill at={good ? n + 6 : 6} tone={good ? 'good' : 'plain'} size={42}>{label}</Pill></div>;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={1} of={4} />
      <Heads top={155} size={180} items={[['first,', 'Speed', 0, at(6, 'speed')]]} />
      <Phone x={290} y={480} k={0.88}><Loading turn={f * 9} bar={0.15 + load * 0.15} /></Phone>
      <Phone x={790} y={480} k={0.88}><NewSite load={load * 1.05} /></Phone>
      {col(290, 'Old page', false)}{col(790, 'New page', true)}
      <div style={{...card, ...abs(110, 1310, 860, 150), borderRadius: 40, ...center, gap: 28, fontFamily, color: C.navy, opacity: lin(f, n - 6, n - 2), scale: String(0.85 + 0.15 * snap(f, n - 6))}}>
        <span style={{fontSize: 40, fontWeight: 700, color: C.slate}}>Main content in</span><Odometer to={2.5} decimals={1} at={n - 4} frames={18} style={{fontSize: 100, color: C.blue}} /><span style={{fontSize: 40, fontWeight: 800}}>seconds or less</span>
      </div>
      <Note />
    </AbsoluteFill>
  );
};

/** 8. One page, three widths, then back to the thumb. */
export const Thumb: React.FC = () => {
  const f = useCurrentFrame();
  const [sr, ph, g, mo, so, th] = [at(7, 'start') - 4, at(7, 'phone'), at(7, 'google'), at(7, 'mobile'), at(7, 'so'), at(7, 'thumb')];
    const st = (a: number, b: number, c: number) => hop(f, [[0, a], [sr, b], [ph, c]], glide);
  const mode = f < sr + 3 ? 'desktop' : f < ph + 3 ? 'tablet' : 'phone';
  const [w, h] = {phone: [390, 800], tablet: [780, 650], desktop: [1160, 490]}[mode] as [number, number];
  const W = st(960, 800, 468), H = st(405, 667, 960);
  const y = 968;
  const arc = lin(f, th - 8, th);
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={2} of={4} />
      <Heads top={155} size={180} items={[['second, start with the', 'Phone', 0, ph], ['Google ranks your', 'Mobile version', g, at(7, 'mobile')], ['it has to work for a', 'Thumb', so, th]]} />
      <div style={{position: 'absolute', left: 540 - W / 2, top: y - H / 2, width: W, height: H, borderRadius: 44, overflow: 'hidden', background: '#fff', boxShadow: '0 0 0 12px #101C28, 0 50px 90px rgba(6,20,35,.35)', filter: speedBlur((x) => hop(x, [[0, 960], [sr, 800], [ph, 468]], glide), f, 0.06, 8)}}>
        <div style={{position: 'absolute', width: w, height: h, transformOrigin: '0 0', scale: `${W / w} ${H / h}`}}><NewSite mode={mode} press={lin(f, th + 2, th + 14)} /></div>
        <div style={{position: 'absolute', right: -260, bottom: -330, width: 900, height: 900, borderRadius: 900, background: 'rgba(0,153,255,.2)', border: `6px solid ${C.blue}`, scale: String(arc), opacity: arc}} />
      </div>
      <div style={{position: 'absolute', left: 50, top: 720, rotate: '-4deg', opacity: 1 - lin(f, so, so + 5)}}><Pill at={mo} tone="good" size={46}>Google uses this one</Pill></div>
      {f >= th - 6 ? (
        <svg width="330" height="420" viewBox="0 0 110 140" style={{position: 'absolute', left: 610 + (1 - glide(f, th - 6)) * 400, top: 1330 + (1 - glide(f, th - 6)) * 300 - 6 * Math.sin(Math.PI * lin(f, th + 2, th + 14)), zIndex: 5, maskImage: 'linear-gradient(#000 26%, transparent 48%)'}}><path d="M36 140 C30 100 14 70 10 42 C8 20 34 12 42 34 C50 62 70 78 104 92 V140 Z" fill="#D99A73" stroke="#A9683F" strokeWidth="3" /><path d="M15 36 C16 22 32 20 36 34 C30 40 20 42 15 36 Z" fill="#F6D2BC" /></svg>
      ) : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 9. Three questions, three answers, before any scrolling. */
export const Answers: React.FC = () => {
  const f = useCurrentFrame();
  const q = [at(8, 'what'), at(8, 'where'), at(8, 'when')];
  const back = glide(f, q[0] - 6);
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={3} of={4} />
      <Heads top={155} size={180} items={[['third,', 'Answers first', 0, at(8, 'answer')], ['what do', 'You do?', q[0], at(8, 'do', 1)], ['where', 'Are you?', q[1], at(8, 'are')], ['when are you', 'Open?', q[2], at(8, 'open')]]} />
      <Phone style={{opacity: 1 - 0.5 * back, filter: `blur(${back * 5}px)`}}><NewSite /></Phone>
      {ANSWERS.map(([a, b, d], i) => {
        const p = snap(f, q[i] + 6);
        const hot = f >= q[i] && (i === 2 || f < q[i + 1]);
        return (
          <div key={a} style={{...card, ...abs(70, 590 + i * 270, 940, 230), boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px', borderWidth: 6, borderColor: hot ? D.aqua : C.grey, opacity: lin(f, q[i] + 5, q[i] + 9), translate: `0 ${(1 - p) * 140}px`, scale: String(0.9 + 0.1 * p)}}>
            <div style={{...center, width: 140, height: 140, borderRadius: 40, background: D.mist, flexShrink: 0}}><Icon d={d} size={92} /></div>
            <div style={{fontFamily}}><div style={{fontSize: 36, fontWeight: 700, color: C.slate}}>{a}</div><div style={{fontSize: 50, fontWeight: 900, color: D.sea, letterSpacing: '-0.03em', lineHeight: 1.1}}>{b}</div></div>
          </div>
        );
      })}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Fourteen boxes become three, and the button grows up. */
export const NextStep: React.FC = () => {
  const f = useCurrentFrame();
  const [sh, bt, no] = [at(9, 'short'), at(9, 'button'), at(9, 'nobody')];
  const cut = glide(f, sh - 2);
  const h = mix(980, 520, cut);
  const label = (i: number) => ['What do you need?', 'Best time', 'Phone number', 'Fax number', 'Date of birth', 'Street address', 'Middle name', 'Employer', 'How did you hear?', 'Referral code', 'Second phone', 'Comments', 'Title', 'Postal code'][i];
  return (
    <AbsoluteFill>
      <Backdrop />
      <Steps n={4} of={4} />
      <Heads top={155} size={175} items={[['fourth, one', 'Next step', 0, at(9, 'next')], ['a', 'Short form', at(9, 'a'), sh], ['and a', 'Big button', at(9, 'and'), bt]]} />
      <div style={{...card, ...abs(130, 470, 820, h), boxSizing: 'border-box', overflow: 'hidden', padding: '46px 50px'}}>
        {Array.from({length: 14}, (_, i) => {
          const keep = i < 3;
          const out = keep ? 0 : lin(f, sh - 3 + (i % 5), sh + 5 + (i % 5));
          const x0 = (i % 2) * 366, y0 = Math.floor(i / 2) * 118;
          return <div key={i} style={{position: 'absolute', left: keep ? mix(50 + x0, 50, cut) : 50 + x0 + out * (i % 2 ? 500 : -500), top: keep ? mix(46 + y0, 50 + i * 146, cut) : 46 + y0, width: keep ? mix(348, 708, cut) : 348, height: keep ? mix(98, 120, cut) : 98, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${keep && cut > 0.5 ? D.aqua : C.grey}`, background: '#fff', opacity: 1 - out, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily, fontSize: keep ? mix(32, 42, cut) : 32, fontWeight: 700, color: C.slate, whiteSpace: 'nowrap'}}>{label(i)}</div>;
        })}
        <div style={{position: 'absolute', right: 50, bottom: 40, fontFamily, fontSize: 24, color: '#9AA9B6', opacity: 1 - lin(f, sh, sh + 5)}}>submit</div>
      </div>
      {f >= bt - 3 ? <div style={{position: 'absolute', left: 540 - 195, top: 1120, width: 390, scale: String(2.1 * snap(f, bt - 3) + 0.08 * Math.sin(Math.PI * lin(f, no, no + 10)))}}><Cta /></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. The same night again: three taps. */
export const Again: React.FC = () => {
  const f = useCurrentFrame();
  const [t1, t2, t3, ok] = [at(10, 'tap'), at(10, 'choose'), at(10, 'send'), at(10, 'in.')];
  const page = f < t1 + 8 ? <NewSite press={lin(f, t1, t1 + 10)} /> : f < t3 + 8 ? <Form picked={f >= t2 + 4 ? 1 : 0} press={lin(f, t3, t3 + 10)} /> : <Sent p={snap(f, t3 + 10)} />;
  const cx = hop(f, [[0, 980], [t1 - 12, 560], [t2 - 12, 430], [t3 - 12, 580]], glide);
  const cy = hop(f, [[0, 1500], [t1 - 12, 1370], [t2 - 12, 690], [t3 - 12, 1370]], glide);
  const press = [t1, t2, t3].map((s) => lin(f, s, s + 12)).find((p) => p > 0 && p < 1) ?? 0;
  return (
    <Night>
      <Heads dark top={118} size={180} mark={4} items={[['same night,', 'Same tooth', -4, at(10, 'tooth')], ['one', 'Tap', t1 - 3, t1], ['two', 'Choose', t2 - 3, t2], ['three', 'Send', t3 - 3, t3], ['your request', 'Is in', at(10, 'your'), at(10, 'is')]]} />
      <Phone>{page}</Phone>
      {[t1, t2, t3].map((s, i) => <div key={i} style={{...center, position: 'absolute', left: 80, top: 700 + i * 170, width: 124, height: 124, borderRadius: 99, fontFamily, fontSize: 64, fontWeight: 900, color: f >= s ? C.night : C.slate, background: f >= s ? C.cyan : 'rgba(255,255,255,.08)', scale: String(1 + 0.25 * Math.sin(Math.PI * lin(f, s, s + 9)))}}>{i + 1}</div>)}
      {f < t3 + 18 ? <Cursor x={cx} y={cy} press={press} /> : null}
      <HalftoneBurst at={ok} y={900} color={C.cyan} />
      <Note dark top={1480} />
    </Night>
  );
};

/** 12. What we build, one layer at a time. */
export const Layers: React.FC = () => {
  const f = useCurrentFrame();
  const go = at(11, 'we') - 3;
  const L = [at(11, 'layer') + 3, at(11, 'search'), at(11, 'easy'), at(11, 'whatsapp'), at(11, 'assistant')].map((x) => x - 3);
  const bubble = (txt: string, right: boolean, c: string, ink = '#fff') => <div style={{alignSelf: right ? 'flex-end' : 'flex-start', padding: '16px 24px', borderRadius: 26, background: c, color: ink, fontFamily, fontSize: 30, fontWeight: 800}}>{txt}</div>;
  const col: React.CSSProperties = {position: 'absolute', inset: 0, padding: 26, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center'};
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <div style={{position: 'absolute', left: 120, top: 560, opacity: lin(f, 0, 6) * (1 - lin(f, go, go + 5)), scale: String(1 - 0.25 * glide(f, go))}}><Logo w={840} /></div>
      {f >= go ? <Heads dark top={140} size={180} items={[['we build it', 'Layer by layer', go, at(11, 'layer')]]} /> : null}
      {f >= L[0] - 2 ? (
        <ExplodedLayers dark cx={765} y={1260} w={420} h={370} gap={170} layers={[
          {label: 'Modern design', at: L[0], node: <div style={{position: 'absolute', inset: 0}}><Harbour w="100%" h={400} /></div>},
          {label: 'Search friendly', at: L[1], node: <div style={{...col, background: 'rgba(245,248,250,.95)'}}>{['Services', 'Toothache', 'Visit us'].map((x) => <div key={x} style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily, fontSize: 38, fontWeight: 800, color: D.sea}}><Icon d="M10 3 A7 7 0 1 1 9.9 3 M15 15 L21 21" size={44} c={C.blue} />{x}</div>)}</div>},
          {label: 'Easy forms', at: L[2], node: <div style={{...col, background: 'rgba(227,244,243,.95)'}}>{[0, 1].map((i) => <div key={i} style={{height: 70, borderRadius: 18, background: '#fff', border: `4px solid ${D.aqua}`}} />)}<Cta>Send request</Cta></div>},
          {label: 'WhatsApp chat', at: L[3], node: <div style={{...col, background: 'rgba(223,247,232,.95)'}}>{bubble('Are you open?', false, '#fff', D.ink)}{bubble('Yes, from 8.', true, '#1E8E5A')}</div>},
          {label: 'AI assistant', at: L[4], node: <div style={{...col, background: 'rgba(214,236,255,.96)'}}>{bubble('How do I book?', false, '#fff', D.ink)}{bubble('I can help with that.', true, C.blue)}</div>},
        ]} />
      ) : null}
      {f >= go ? <Note dark /> : null}
    </AbsoluteFill>
  );
};

/** 13. Same visitor, two roads. */
export const Paths: React.FC = () => {
  const f = useCurrentFrame();
  const [b, de, a, cl, fr] = [at(12, 'before'), at(12, 'dead'), at(12, 'after'), at(12, 'clear'), at(12, 'front')];
  const row = (y: number, s: number, tone: string, children: React.ReactNode) => <div style={{...abs(50, y, 980, 480), borderRadius: 50, background: tone, opacity: lin(f, s, s + 5), translate: `0 ${(1 - glide(f, s)) * 200}px`}}>{children}</div>;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heads top={120} size={170} mark={2} items={[['picture', 'Harbour Dental', 0, at(12, 'dental')], ['before, a', 'Dead end', b, de], ['after, a', 'Clear path', a, cl]]} />
      <div style={{position: 'absolute', inset: 0, translate: `0 ${(1 - glide(f, a - 6)) * 240}px`}}>
      {row(440, 4, '#E9E4D2', <Phone x={170} y={36} k={0.51}><OldSite /></Phone>)}
      <Connector d="M345 680 C450 600 520 780 640 680" at={b + 4} frames={14} dot={false} />
      <div style={{position: 'absolute', left: 610, top: 634, rotate: '-4deg'}}><Pill at={de} tone="bad" size={58}>Dead end</Pill></div>
      </div>
      {row(960, a - 3, D.mist, <Phone x={170} y={36} k={0.51}><NewSite /></Phone>)}
      <Connector d="M345 1200 C420 1110 470 1290 560 1200" at={cl} frames={14} />
      <div style={{...card, ...abs(566, 1010, 430, 380), boxSizing: 'border-box', padding: 34, fontFamily, color: C.navy, opacity: lin(f, fr - 3, fr + 2), scale: String(0.85 + 0.15 * snap(f, fr - 3))}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 800}}><Mark size={54} />Front desk</div>
        <div style={{marginTop: 26, padding: '24px 26px', borderRadius: 26, background: D.mist}}><div style={{fontSize: 30, fontWeight: 700, color: C.slate}}>New request</div><div style={{fontSize: 38, fontWeight: 900, color: D.sea, lineHeight: 1.2, whiteSpace: 'nowrap'}}>Toothache<br />Tomorrow, 8:30</div></div>
      </div>
      <Note />
    </AbsoluteFill>
  );
};

/** 14. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  const [tu, to] = [at(13, 'turn'), at(13, 'tonight')];
  return (
    <AbsoluteFill>
      <Fill bg={C.night} />
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 2, 8), translate: `0 ${(1 - glide(f, 0)) * -80}px`}}><Logo w={620} /></div>
      <Heads dark top={620} size={170} mark={1} items={[['don’t just get', 'Online', 0, at(13, 'online')], ['turn visits into', 'Opportunities', tu, at(13, 'opportunities')], ['tonight, book on', 'Your own site', to, at(13, 'your')]]} />
      <CommentBox word="WEBSITE" from={at(13, 'comment') - 6} typeAt={at(13, 'website', 1)} />
    </AbsoluteFill>
  );
};
