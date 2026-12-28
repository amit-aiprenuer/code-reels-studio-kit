import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {Full} from '../../kit/ReelFrame';
import {Logo} from '../Branding/Scenes';
import {CORAL, Clock, Face, INK, LILAC, MINT, SKY, SUN, Van, World} from './sky';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const bump = (f: number, a: number, by = 0.06) => 1 + by * Math.sin(Math.PI * lin(f, a, a + 14));
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const IC = {
  inbox: 'M12 20 H88 V82 H12 Z M12 54 H34 L42 66 H58 L66 54 H88', copy: 'M30 30 H88 V90 H30 Z M12 70 V10 H70', pen: 'M14 86 L20 62 L68 14 L86 32 L38 80 Z M58 24 L76 42', save: 'M20 24 C20 8 80 8 80 24 V78 C80 92 20 92 20 78 Z M20 24 C20 38 80 38 80 24 M20 52 C20 66 80 66 80 52', bell: 'M20 74 H80 C70 64 72 40 68 32 C62 16 38 16 32 32 C28 40 30 64 20 74 Z M42 86 H58', cal: 'M12 22 H88 V88 H12 Z M12 42 H88 M32 10 V28 M68 10 V28', spark: 'M50 8 L60 40 L92 50 L60 60 L50 92 L40 60 L8 50 L40 40 Z', price: 'M50 10 V90 M72 28 C62 14 28 18 30 36 C32 54 72 46 72 64 C72 84 34 84 26 70', chat: 'M12 16 H88 V68 H48 L26 88 V68 H12 Z', hand: 'M50 14 A18 18 0 1 1 49.9 14 M16 90 C16 56 84 56 84 90', phone: 'M20 12 L38 10 L46 34 L34 42 C40 56 48 64 60 70 L68 58 L90 66 L88 84 C80 94 60 90 40 70 C18 48 10 26 20 12 Z',
};
const Icon: React.FC<{d: keyof typeof IC; s: number; c?: string; w?: number}> = ({d, s, c = INK, w = 8}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0, overflow: 'visible'}}><path d={IC[d]} /></svg>;
const hhmm = (m: number) => { const h = Math.floor(m / 60) % 24, q = Math.floor(m % 60); return `${h % 12 || 12}:${String(q).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
const Source: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); return <div style={{...center, position: 'absolute', left: 0, width: 1080, top: 1444, opacity: lin(f, a, a + 8)}}><span style={{background: 'rgba(30,42,90,.95)', borderRadius: 30, padding: '10px 28px', ...txt(34, 750, '#E8EDFF')}}>Source: Workato study of 114 B2B companies</span></div>; };
const Dots: React.FC<{c?: string; s?: number}> = ({c = INK, s = 20}) => { const f = useCurrentFrame(); return <span style={{display: 'inline-flex', gap: s * 0.6}}>{[0, 1, 2].map((i) => <span key={i} style={{width: s, height: s, borderRadius: s, background: c, translate: `0 ${-s * 0.6 * Math.max(0, Math.sin(f / 4 - i))}px`}} />)}</span>; };

/** 1. ORIGINAL: a message arrives and the clock starts. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [me, ho, un, re] = [at(0, 'messaged'), at(0, 'how'), at(0, 'until'), at(0, 'reply')];
  const t = 540 + Math.max(0, f - me) * 2.2;
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={160} mark={1} items={[['your next customer', 'Just messaged', -40, -30], ['how long until you', 'Reply?', ho - 2, un]]} />
      <div style={{...card, ...abs(60, 440 + Math.sin(f / 14) * 6, 960, 270), borderRadius: 60, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', scale: String(snap(f, -32) * bump(f, me))}}><Face who="nora" size={190} ring={SUN} mood={1} /><div style={{flex: 1}}><div style={txt(42, 700, '#51608F')}>New message, 9:00 am</div><div style={txt(66, 900)}>Can I get a quote?</div></div>{f >= me ? <span style={{...center, position: 'absolute', right: -6, top: -24, width: 92, height: 92, borderRadius: 92, background: C.red, ...txt(54, 900, '#fff'), scale: String(snap(f, me))}}>1</span> : null}</div>
      <div style={{...center, position: 'absolute', left: 290, top: 760, width: 500, height: 500, scale: String(snap(f, -24) * bump(f, ho, 0.05))}}><Clock size={500} t={t} edge={f >= un ? CORAL : SUN} /></div>
      <div style={{...center, position: 'absolute', left: 0, width: 1080, top: 1300}}><div style={{...card, borderRadius: 60, padding: '22px 56px', background: f >= re ? C.red : '#fff', ...txt(62, 900, f >= re ? '#fff' : C.navy), scale: String(bump(f, re, 0.08))}}>{f >= re ? 'No reply yet' : f >= me ? 'The clock is running' : 'Someone wants to buy'}</div></div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. ADDED: Nora asks three companies, then waits. */
export const Nora: React.FC = () => {
  const f = useCurrentFrame();
  const [no, mo, as, th, qu, wa] = [at(1, 'nora'), at(1, 'moving'), at(1, 'asks'), at(1, 'three'), at(1, 'quote'), at(1, 'waits')];
  const T: [string, string][] = [['Maple Movers', SUN], ['City Van', MINT], ['Quick Move', LILAC]];
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={160} mark={3} items={[['this is', 'Nora', 0, no], ['she is', 'Moving house', mo - 4, mo], ['she asks', 'Three companies', as, th], ['then', 'She waits', at(1, 'then'), wa]]} />
      <Rise a={-4} box={[60, 440, 960, 430]} style={{borderRadius: 60, background: LILAC, border: 0, overflow: 'hidden'}}><div style={{position: 'absolute', left: 50, top: 50, scale: String(bump(f, no))}}><Face who="nora" size={330} ring="#fff" mood={mix(1.2, -0.7, lin(f, wa - 6, wa + 10))} /></div>
        {[0, 1, 2, 3].map((i) => { const a = mo - 4 + i * 4, x = [470, 670, 540, 740][i], y = [240, 240, 80, 110][i]; return f >= a ? <div key={i} style={{position: 'absolute', left: x, top: y - (1 - snap(f, a)) * 200, width: 180, height: 150, borderRadius: 18, background: ['#D99A5B', '#C98747', '#E3AC72', '#D08F50'][i], boxShadow: '0 14px 26px rgba(20,32,74,.2)'}}><div style={{position: 'absolute', left: 76, top: 0, width: 28, height: 150, background: 'rgba(255,255,255,.4)'}} /><div style={{position: 'absolute', left: 14, bottom: 10, ...txt(30, 900, '#5A3412')}}>{['Books', 'Plates', 'Lamps', 'Toys'][i]}</div></div> : null; })}</Rise>
      {T.map(([t, c], i) => { const a = th - 2 + i * 7; const p = tw(f, a, a + 12), sent = f >= a + 12; return <React.Fragment key={t}><Rise a={4 + i * 3} box={[60 + i * 325, 1010, 310, 420]} style={{...card, ...center, flexDirection: 'column', gap: 22, borderRadius: 50, background: '#fff', border: `8px solid ${sent ? c : '#fff'}`}}>{i ? <span style={{...center, width: 120, height: 120, borderRadius: 34, background: c, ...txt(64, 900, INK)}}>{t[0]}</span> : <Van size={120} />}<div style={{...txt(42, 900), whiteSpace: 'nowrap'}}>{t}</div><div style={{...center, height: 60}}>{f >= wa ? <Dots c="#8C97BC" /> : sent ? <Tick size={56} on={snap(f, a + 12)} /> : null}</div></Rise>
        {p > 0 && p < 1 ? <div style={{position: 'absolute', left: mix(540, 215 + i * 325, p) - 60, top: mix(840, 1030, p) - 30, zIndex: 5, background: CORAL, borderRadius: 26, padding: '12px 26px', ...txt(40, 900, '#fff'), whiteSpace: 'nowrap'}}>Quote?</div> : null}</React.Fragment>; })}
      <div style={{...center, position: 'absolute', left: 0, width: 1080, top: 905, zIndex: 4}}>{f >= qu ? <div style={{...card, borderRadius: 50, padding: '12px 40px', ...txt(48, 900), scale: String(snap(f, qu))}}>{f >= wa ? 'Who answers first?' : 'Can I get a quote?'}</div> : null}</div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. ORIGINAL: 114 companies, one lit tile each; one is left. */
const HIT = 52;
export const Wall: React.FC = () => {
  const f = useCurrentFrame();
  const [te, n1, on, one, pe, wi, fi] = [at(2, 'tested'), at(2, '114'), at(2, 'only'), at(2, 'one'), at(2, 'personal'), at(2, 'within'), at(2, 'five')];
  const p = glide(f, one);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={2} items={[['Workato tested', '114 companies', 0, n1], ['only', 'One', on - 2, one], ['sent a personal email', 'Within 5 minutes', pe, wi]]} />
      <div style={{...card, ...abs(60, 440, 960, 980), borderRadius: 54, background: 'rgba(24,34,80,.94)', border: 0, opacity: lin(f, -4, 4)}} />
      {Array.from({length: 114}, (_, i) => { const x = 92 + (i % 10) * 91, y = 474 + Math.floor(i / 10) * 77, a = -8 + Math.floor(i / 10) * 2 + (i % 10), off = lin(f, on + (Math.abs(i - HIT) % 13), on + (Math.abs(i - HIT) % 13) + 6); return i === HIT ? null : <div key={i} style={{position: 'absolute', left: x, top: y, width: 78, height: 62, borderRadius: 14, background: off > 0.5 ? '#37437F' : '#fff', opacity: 1 - 0.35 * off, scale: String(snap(f, a))}}><svg width="78" height="62" viewBox="0 0 78 62" fill="none" stroke={off > 0.5 ? '#5C6AA8' : '#8290C4'} strokeWidth="5" strokeLinejoin="round"><path d="M14 14 H64 V48 H14 Z M14 16 L39 35 L64 16" /></svg></div>; })}
      <div style={{...center, position: 'absolute', left: mix(92 + 2 * 91, 190, p), top: mix(474 + 5 * 77, 780, p), width: mix(78, 700, p), height: mix(62, 300, p), borderRadius: mix(14, 60, p), background: f >= one - 2 ? SUN : '#fff', zIndex: 4, boxShadow: `0 0 ${110 * p}px rgba(255,201,77,.6)`, scale: String(f < one ? snap(f, te + 6) : bump(f, wi, 0.05)), flexDirection: 'column', gap: 6}}>{p > 0.7 ? <><div style={txt(76, 900)}>1 of 114</div><div style={{...txt(50, 800), opacity: lin(f, pe, pe + 6)}}>{f >= fi ? 'in five minutes' : 'a personal email'}</div></> : null}</div>
      <Source a={te} />
    </AbsoluteFill>
  );
};

/** 4. ORIGINAL: the average, as a dial filling almost all of twelve hours. */
export const Average: React.FC = () => {
  const f = useCurrentFrame();
  const [av, al, tw12, hr] = [at(3, 'average'), at(3, 'almost'), at(3, 'twelve'), at(3, 'hours')];
  const p = tw(f, al - 4, hr + 12), L = 2 * Math.PI * 400;
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={155} mark={1} items={[['the', 'Average?', 0, av], ['almost', 'Twelve hours', al, tw12]]} />
      <Rise a={-4} box={[60, 440, 960, 980]} from={[0, 140]} style={{borderRadius: 60, background: 'rgba(24,34,80,.94)', border: 0}}><svg width="960" height="980" viewBox="-480 -490 960 980" style={{position: 'absolute', inset: 0}}><circle r="400" fill="none" stroke="#37437F" strokeWidth="62" /><circle r="400" fill="none" stroke={CORAL} strokeWidth="62" strokeLinecap="round" strokeDasharray={`${L * 0.992 * p} ${L}`} transform="rotate(-90)" opacity={p > 0 ? 1 : 0} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -346 V-318" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity={0.7} transform={`rotate(${i * 30})`} />)}</svg>
        <div style={{...center, position: 'absolute', inset: 0, flexDirection: 'column', gap: 26}}><div style={{...txt(50, 800, '#C8D1F6')}}>Average email reply</div>{f >= al - 6 ? <div style={{display: 'flex', gap: 44}}>{([[11, 'hours'], [54, 'minutes']] as [number, string][]).map(([n, u]) => <div key={u} style={{...center, flexDirection: 'column'}}><Odometer to={n} at={al - 4} frames={24} style={{fontSize: 220, color: '#fff'}} /><span style={txt(50, 850, SUN)}>{u}</span></div>)}</div> : <Clock size={320} t={540 + f * 14} edge={SUN} />}</div></Rise>
      <Source a={2} />
    </AbsoluteFill>
  );
};

/** 5. ADDED: nine to nine, and the customer is gone. */
export const Late: React.FC = () => {
  const f = useCurrentFrame();
  const [wr, n1, mo, t2, n2, ni, by, bo, so] = [at(4, 'writes'), at(4, 'nine'), at(4, 'morning'), at(4, 'twelve'), at(4, 'nine', 1), at(4, 'night'), at(4, 'by'), at(4, 'booked'), at(4, 'someone')];
  const p = tw(f, t2 - 2, n2 + 4), t = 540 + 720 * p, gone = f >= bo - 4;
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads dark out top={118} size={155} mark={2} items={[['Nora writes at', '9 in the morning', wr, n1], ['twelve hours later', '9 at night', t2, n2], ['by then, she may have', 'Booked elsewhere', by, bo]]} />
      <Rise a={-4} box={[60, 440, 960, 560]} style={{borderRadius: 60, overflow: 'hidden', border: 0, background: `rgb(${mix(190, 30, p)}, ${mix(226, 40, p)}, ${mix(248, 92, p)})`}}><div style={{position: 'absolute', left: 90 + 700 * p, top: 300 - Math.sin(Math.PI * (0.12 + 0.88 * p)) * 230, width: 130, height: 130, borderRadius: 130, background: p < 0.9 ? SUN : '#F3F0DC'}} /><div style={{position: 'absolute', left: -20, right: -20, bottom: -60, height: 170, borderRadius: '50% 50% 0 0', background: p < 0.6 ? '#9BD3B4' : '#1B2456'}} /><div style={{position: 'absolute', left: 310, top: 90}}><Clock size={320} t={t} edge={CORAL} /></div><div style={{...center, position: 'absolute', left: 0, right: 0, bottom: 28}}><span style={{background: '#fff', borderRadius: 40, padding: '8px 36px', ...txt(58, 900)}}>{hhmm(t)}</span></div></Rise>
      <Rise a={2} box={[60, 1030, 960, 400]} style={{borderRadius: 60, display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px', border: `9px solid ${gone ? C.red : '#fff'}`}}><Face who="nora" size={240} ring={gone ? MINT : LILAC} mood={gone ? 1.2 : mix(0.8, -0.8, p)} /><div style={{flex: 1}}><div style={txt(60, 900)}>{gone ? 'Booked City Van' : f >= ni ? 'Still no reply' : f >= t2 ? 'Still waiting' : 'Can I get a quote?'}</div><div style={{marginTop: 20}}>{f >= so ? <Pill at={so} tone="bad" size={48}>Not you</Pill> : <span style={txt(44, 750, '#51608F')}>{f >= mo ? 'To: Maple Movers' : 'New message'}</span>}</div></div></Rise>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 6. ORIGINAL: the manual steps, too slow. */
export const ByHand: React.FC = () => {
  const f = useCurrentFrame();
  const [ha, op, co, wr, th, sl] = [at(5, 'hand'), at(5, 'open'), at(5, 'copy'), at(5, 'write'), at(5, 'that'), at(5, 'slow')];
  const R: [string, string, keyof typeof IC, number, string][] = [['Open the inbox', '24 unread', 'inbox', op, SKY], ['Copy the details', 'name, date, address', 'copy', co, LILAC], ['Write the reply', 'from zero, again', 'pen', wr, '#FFE0D6']];
  const s = snap(f, sl - 2);
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads dark out top={118} size={160} mark={4} items={[['doing it', 'By hand', 0, ha], ['open', 'The inbox', op - 3, at(5, 'inbox')], ['copy', 'The details', co - 3, at(5, 'details')], ['write', 'The reply', wr - 3, at(5, 'reply')], ['that is', 'Too slow', th, sl]]} />
      {R.map(([t, d, ic, a, c], i) => { const on = f >= a - 2, end = i < 2 ? R[i + 1][3] : th; return <Rise key={t} a={-6 + i * 4} box={[60, 440 + i * 335, 960, 312]} from={[-260, 0]} style={{borderRadius: 54, display: 'flex', alignItems: 'center', gap: 36, padding: '0 42px', background: on ? '#fff' : '#C9D0EA', border: `8px solid ${on && f < end ? SUN : on ? '#fff' : '#C9D0EA'}`, scale: String(on ? bump(f, a - 2, 0.04) : 1)}}><span style={{...center, width: 170, height: 170, borderRadius: 48, background: c, flexShrink: 0}}><Icon d={ic} s={98} /></span><div style={{flex: 1}}><div style={txt(62, 900)}>{t}</div><div style={txt(44, 700, '#51608F')}>{d}</div><div style={{height: 20, borderRadius: 20, background: '#E3E7F4', marginTop: 20, overflow: 'hidden'}}><div style={{height: '100%', width: `${100 * lin(f, a, end)}%`, background: CORAL, borderRadius: 20}} /></div></div></Rise>; })}
      {f >= sl - 2 ? <div style={{...center, position: 'absolute', left: 190, top: 780, width: 700, height: 290, borderRadius: 70, background: C.red, border: '12px solid #fff', boxSizing: 'border-box', rotate: '-6deg', scale: String(mix(1.6, 1, s)), opacity: lin(f, sl - 2, sl + 3), zIndex: 5, ...txt(130, 900, '#fff')}}>Too slow</div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 7. ORIGINAL: AI sends the first reply. */
export const First: React.FC = () => {
  const f = useCurrentFrame();
  const [le, fi, en, ai, br, vo, dn] = [at(6, 'let'), at(6, 'first'), at(6, 'enquiry'), at(6, 'answers'), at(6, 'brand'), at(6, 'voice'), at(6, 'done')];
  const reply = 'Hi Nora! Thanks for writing to Maple Movers.';
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={155} mark={3} items={[['let AI send the', 'First reply', le, fi], ['an enquiry', 'Comes in', en - 2, at(6, 'comes')], ['AI answers in', 'Your brand voice', ai - 6, br], ['', 'Done', dn - 2, dn]]} />
      <Rise a={-4} box={[60, 440, 960, 990]} style={{borderRadius: 62, overflow: 'hidden', background: '#EEF3FB', border: `9px solid ${f >= dn ? C.cyan : '#fff'}`}}>
        <div style={{height: 134, background: INK, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', ...txt(50, 900, '#fff')}}><Van size={92} />Maple Movers</div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 170, display: 'flex', alignItems: 'flex-start', gap: 24}}><Face who="nora" size={130} ring={SUN} />{f >= en - 2 ? <div style={{...txt(54, 800), background: '#fff', borderRadius: '50px 50px 50px 12px', padding: '26px 40px', boxShadow: '0 10px 24px rgba(20,40,70,.13)', scale: String(snap(f, en - 2)), transformOrigin: '0 50%'}}>Can I get a quote?</div> : <div style={{height: 116, width: 520, borderRadius: 50, background: '#E0E7F3'}} />}</div>
        <div style={{...center, position: 'absolute', left: 361, top: 370, width: 220, height: 220, borderRadius: 220, background: `linear-gradient(140deg, ${C.blue}, ${C.cyan})`, scale: String(snap(f, le) * bump(f, ai, 0.14)), boxShadow: '0 0 70px rgba(0,180,255,.5)'}}><div style={{rotate: `${f * 3}deg`, display: 'flex'}}><Icon d="spark" s={120} c="#fff" /></div></div>
        {f >= ai ? <div style={{position: 'absolute', left: 100, right: 36, top: 630, minHeight: 190, boxSizing: 'border-box', ...txt(54, 800), background: '#CFE8FF', borderRadius: '50px 50px 12px 50px', padding: '28px 42px', scale: String(snap(f, ai)), transformOrigin: '100% 50%'}}>{reply.slice(0, Math.floor(lin(f, ai + 2, vo + 8) * reply.length))}</div> : f >= en + 12 ? <div style={{position: 'absolute', right: 60, top: 690}}><Dots c={C.blue} s={28} /></div> : null}
        {f >= dn - 2 ? <div style={{...center, gap: 22, position: 'absolute', left: 0, right: 0, bottom: 24, ...txt(56, 900), scale: String(snap(f, dn - 2))}}><Tick size={78} />Sent at 9:01 am</div> : null}
      </Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 8. ADDED: what a good first reply says. */
export const Good: React.FC = () => {
  const f = useCurrentFrame();
  const [th, tk, na, as, qu, sa, pe, ca] = [at(7, 'three'), at(7, 'thanks'), at(7, 'name'), at(7, 'asks'), at(7, 'question'), at(7, 'says'), at(7, 'person'), at(7, 'call')];
  const R: [string, string, number, number, string][] = [['Thanks, by name', 'Hi Nora, thanks for writing!', tk, na, SKY], ['One easy question', 'What day are you moving?', as, qu, '#FFF0C6'], ['When a person calls', 'Theo will call you at 10:00.', sa, ca, '#FFE0D6']];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={155} mark={3} items={[['a good first reply', 'Does three things', 0, th], ['it', 'Thanks her', tk - 5, tk], ['one', 'Easy question', as, at(7, 'easy')], ['and when', 'A person calls', sa, pe]]} />
      {R.map(([t, m, a, b, c], i) => { const on = f >= a - 3; return <Rise key={t} a={-6 + i * 4} box={[60, 440 + i * 335, 960, 312]} style={{borderRadius: 54, background: on ? c : '#EAF1F6', border: `8px solid ${f >= b ? C.cyan : '#fff'}`, padding: '30px 38px', scale: String(on ? bump(f, a - 3, 0.04) : 1)}}><div style={{display: 'flex', alignItems: 'center', gap: 22, ...txt(48, 900, on ? C.navy : '#7E8FA2')}}><span style={{...center, width: 76, height: 76, borderRadius: 76, background: on ? INK : '#C3D0DA', ...txt(44, 900, '#fff')}}>{i + 1}</span>{t}{f >= b ? <span style={{marginLeft: 'auto', display: 'flex'}}><Tick size={74} on={snap(f, b)} /></span> : null}</div>
        {on ? <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 24, scale: String(snap(f, a)), transformOrigin: '0 50%'}}>{i === 2 ? <Face who="theo" size={124} ring={CORAL} mood={1.4} /> : null}<div style={{...txt(50, 800), background: '#fff', borderRadius: '44px 44px 44px 12px', padding: '22px 36px'}}>{m}</div></div> : null}</Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 9. ORIGINAL: one reply sets off three jobs. */
export const Jobs: React.FC = () => {
  const f = useCurrentFrame();
  const [sa, al, bo, fo] = [at(8, 'saves'), at(8, 'alerts'), at(8, 'books'), at(8, 'follow')];
  const J: [string, string, keyof typeof IC, number, string][] = [['Lead saved', 'Nora, moving May 12', 'save', sa, SKY], ['You get an alert', 'New lead: call at 10:00', 'bell', al, '#FFF0C6'], ['Follow-up booked', 'Thursday, if no answer', 'cal', bo, '#D6F2EA']];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={155} mark={2} items={[['then it', 'Saves the lead', 0, sa], ['', 'Alerts you', al - 3, al], ['and books the', 'Follow-up', bo - 3, fo]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" strokeLinecap="round"><path d="M160 570 V1290" stroke="#fff" strokeWidth="26" /><path d="M160 570 V1290" stroke={C.blue} strokeWidth="16" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - 0.2 * tw(f, 0, sa) - 0.38 * tw(f, al - 8, al + 2) - 0.42 * tw(f, bo - 8, bo + 2)} /></svg>
      <div style={{...center, ...abs(60, 440, 960, 150), borderRadius: 80, background: C.cyan, gap: 24, ...txt(64, 900), scale: String(snap(f, -8)), boxShadow: '0 20px 50px rgba(0,120,200,.25)'}}><Icon d="chat" s={74} w={10} />Reply sent, 9:01 am</div>
      {J.map(([t, d, ic, a, c], i) => { const on = f >= a - 3; return <React.Fragment key={t}><Rise a={-2 + i * 4} box={[240, 630 + i * 270, 780, 244]} from={[300, 0]} style={{borderRadius: 50, background: on ? c : '#EAF1F6', border: `8px solid ${on ? '#fff' : '#EAF1F6'}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', scale: String(on ? bump(f, a - 3) : 1)}}><div style={{rotate: `${ic === 'bell' && on ? Math.sin(f * 1.1) * 14 * Math.exp(-(f - a) / 20) : 0}deg`, display: 'flex'}}><Icon d={ic} s={104} c={on ? INK : '#9FB0BE'} /></div><div style={{flex: 1}}><div style={txt(54, 900, on ? C.navy : '#7E8FA2')}>{t}</div><div style={{...txt(40, 700, '#41566A'), opacity: on ? 1 : 0}}>{d}</div></div></Rise><div style={{...center, position: 'absolute', left: 105, top: 697 + i * 270, width: 110, height: 110, borderRadius: 110, background: '#fff', boxShadow: '0 10px 24px rgba(20,40,70,.2)'}}>{on ? <Tick size={86} on={snap(f, a - 3)} /> : <span style={txt(50, 900, '#9FB0BE')}>{i + 1}</span>}</div></React.Fragment>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. ADDED: the limits you set. */
export const Limits: React.FC = () => {
  const f = useCurrentFrame();
  const [se, li, ne, pr, sa, as, hq, st, yo] = [at(9, 'set'), at(9, 'limits'), at(9, 'never'), at(9, 'price'), at(9, 'says'), at(9, 'assistant'), at(9, 'hard'), at(9, 'straight'), at(9, 'you', 1)];
  const R: [string, string, keyof typeof IC, number, string][] = [['No made-up prices', 'Theo will confirm the price', 'price', ne, '#FFF0C6'], ['Says what it is', "Hi, I'm an AI assistant", 'chat', sa, SKY], ['Hard questions to you', 'Can you move my piano?', 'hand', hq, '#FFE0D6']];
  const done = [pr, as, yo];
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={155} mark={3} items={[['you set', 'The limits', se - 4, li], ['it never', 'Makes up a price', ne, at(9, 'makes')], ['it says it is', 'An assistant', sa, as], ['hard questions come', 'Straight to you', hq, st]]} />
      {R.map(([t, m, ic, a, c], i) => { const on = f >= a - 3; return <Rise key={t} a={-6 + i * 4} box={[60, 440 + i * 335, 960, 312]} from={[i % 2 ? 260 : -260, 0]} style={{borderRadius: 54, background: on ? c : '#EAF1F6', border: `8px solid ${f >= done[i] ? C.cyan : '#fff'}`, display: 'flex', alignItems: 'center', gap: 34, padding: '0 38px', scale: String(on ? bump(f, a - 3, 0.04) : 1)}}>{i === 2 && on ? <Face who="theo" size={184} ring={CORAL} mood={1.3} /> : <span style={{...center, width: 170, height: 170, borderRadius: 48, background: '#fff', flexShrink: 0}}><Icon d={ic} s={100} c={on ? INK : '#9FB0BE'} /></span>}<div style={{flex: 1}}><div style={txt(54, 900, on ? C.navy : '#7E8FA2')}>{t}</div>{on ? <div style={{display: 'inline-block', marginTop: 16, ...txt(42, 750), background: '#fff', borderRadius: '34px 34px 34px 10px', padding: '14px 26px', scale: String(snap(f, a + 2)), transformOrigin: '0 50%'}}>{m}</div> : null}</div>{f >= done[i] ? <span style={{position: 'absolute', right: 20, top: 18}}><Tick size={72} on={snap(f, done[i])} /></span> : null}</Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. ORIGINAL: two people talk. */
export const Talk: React.FC = () => {
  const f = useCurrentFrame();
  const [st, re, co] = [at(10, 'step'), at(10, 'real'), at(10, 'conversation')];
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} mark={1} items={[['and', 'You step in', 0, st], ['for the', 'Real conversation', re - 5, re]]} />
      <Rise a={-6} box={[60, 440, 960, 990]} from={[0, 140]} style={{borderRadius: 62, overflow: 'hidden', background: '#FFF7E8', border: `9px solid ${f >= co ? C.cyan : '#fff'}`}}>
        <div style={{...center, height: 150, gap: 22, background: MINT, ...txt(56, 900)}}><Icon d="phone" s={70} w={10} />On the phone, 10:00 am</div>
        <div style={{position: 'absolute', left: 30, top: 210, translate: `${(1 - glide(f, st - 8)) * -260}px 0`}}><Face who="theo" size={400} ring={CORAL} mood={1.4 + 0.3 * Math.sin(f / 4)} /></div>
        <div style={{position: 'absolute', right: 30, top: 210}}><Face who="nora" size={400} ring={SUN} mood={1.4 + 0.3 * Math.sin(f / 4 + 2)} /></div>
        <div style={{...center, gap: 14, position: 'absolute', left: 0, right: 0, top: 640, height: 120}}>{Array.from({length: 19}, (_, i) => <span key={i} style={{width: 20, borderRadius: 20, height: 24 + 90 * Math.abs(Math.sin(f / 5 + i * 0.9)) * (0.3 + 0.7 * lin(f, st, re)), background: i % 2 ? CORAL : INK}} />)}</div>
        <div style={{...center, position: 'absolute', left: 0, right: 0, bottom: 40}}><div style={{background: '#fff', borderRadius: 50, padding: '22px 46px', boxShadow: '0 12px 28px rgba(20,40,70,.13)', ...txt(54, 850), scale: String(snap(f, re - 4))}}>Tell me about the piano</div></div>
      </Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. ADDED: the same message, two endings. */
export const Endings: React.FC = () => {
  const f = useCurrentFrame();
  const [en, wo, wa, da, wi, ga, an, ch, ta] = [at(11, 'endings'), at(11, 'without'), at(11, 'waits'), at(11, 'day'), at(11, 'with', 1), at(11, 'gets'), at(11, 'answer'), at(11, 'chance'), at(11, 'talk')];
  const t = 540 + 720 * tw(f, wa, da + 14);
  const off = f >= wo - 2, on = f >= wi - 3;
  const row = (a: number, label: string, time: string) => <div key={label} style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 28, padding: '16px 18px', opacity: lin(f, a, a + 5), scale: String(f >= a ? snap(f, a) : 0.8)}}><Tick size={50} /><div><div style={{...txt(40, 900), whiteSpace: 'nowrap'}}>{label}</div><div style={txt(34, 750, '#41566A')}>{time}</div></div></div>;
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={3} items={[['same message,', 'Two endings', 0, at(11, 'two')], ['without a system,', 'Nora waits', wo, wa], ['with one, she gets', 'An answer', wi, an], ['and you get', 'A chance to talk', at(11, 'and'), ch]]} />
      <div style={{...card, ...center, ...abs(60, 440, 960, 150), borderRadius: 60, gap: 24, ...txt(58, 900), scale: String(snap(f, -6) * bump(f, en, 0.04))}}><Face who="nora" size={112} ring={SUN} />Can I get a quote?</div>
      <Rise a={-2} box={[60, 620, 465, 810]} from={[-240, 0]} style={{...card, borderRadius: 56, background: off ? '#2A3466' : '#C9D3E2', border: `8px solid ${off && f >= da ? C.red : '#fff'}`, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}><Pill at={-20} tone="bad" size={44}>Without</Pill><Clock size={270} t={t} edge={SUN} /><div style={txt(62, 900, off ? '#fff' : C.navy)}>{hhmm(t)}</div>{off ? <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Face who="nora" size={150} ring="#8E9BD6" mood={mix(0.3, -1, lin(f, wa, da))} />{f >= da ? <span style={txt(44, 900, '#FFB9AE')}>No reply</span> : <Dots c="#fff" />}</div> : null}</Rise>
      <Rise a={2} box={[555, 620, 465, 810]} from={[240, 0]} style={{...card, borderRadius: 56, background: on ? MINT : '#D3E9E4', border: `8px solid ${f >= ta ? C.cyan : '#fff'}`, padding: 30, display: 'flex', flexDirection: 'column', gap: 22}}><div style={center}><Pill at={-16} tone="good" size={44}>With</Pill></div>{on ? <>{row(ga, 'First reply', '9:01 am')}{row(an, 'One question', '9:02 am')}{row(ch, 'Theo calls', '10:00 am')}</> : null}{f >= ta - 4 ? <div style={{...center, marginTop: 'auto', scale: String(snap(f, ta - 4))}}><Face who="nora" size={190} ring="#fff" mood={1.6} /><div style={{marginLeft: -34}}><Face who="theo" size={190} ring="#fff" mood={1.6} /></div></div> : null}</Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 13. ORIGINAL call to action. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={12} />
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0.88 * lin(f, 0, 14)}} /></Full>
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 6, 16), scale: String(0.92 + 0.08 * glide(f, 6))}}><Logo w={620} /></div>
      <Heads dark top={620} size={150} mark={0} items={[['want to', 'Learn how?', 0, at(12, 'learn')]]} />
      <CommentBox word="LEARN" from={at(12, 'comment')} typeAt={at(12, 'learn', 1)} />
    </AbsoluteFill>
  );
};
