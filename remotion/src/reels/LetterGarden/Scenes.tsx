import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Pill, glide, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {BERRY, Bird, DEEP, DEW, DUSK, FERN, FF, FINCH, Face, Fern, Item, Kind, Letter, PETAL, Pic, TERRA, Who, World} from './garden';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const IC = {
  people: 'M34 18 A16 16 0 1 1 33.9 18 M70 26 A12 12 0 1 1 69.9 26 M6 86 C6 58 62 58 62 86 M72 62 C86 62 94 72 94 86', design: 'M10 14 H90 V86 H10 Z M10 36 H90 M40 36 V86', heart: 'M50 86 C8 58 6 28 28 16 C40 10 48 22 50 30 C52 22 60 10 72 16 C94 28 92 58 50 86 Z', bolt: 'M56 6 L20 56 H46 L40 94 L80 40 H54 Z',
  mail: 'M8 22 H92 V80 H8 Z M8 24 L50 56 L92 24', cal: 'M12 22 H88 V88 H12 Z M12 42 H88 M32 10 V28 M68 10 V28', drop: 'M50 8 C74 40 82 52 82 64 A32 32 0 0 1 18 64 C18 52 26 40 50 8 Z', tag: 'M10 12 H50 L92 54 L54 92 L10 50 Z M30 32 A3 3 0 1 1 29.9 32', hand: 'M20 10 L20 74 L36 60 L48 90 L62 84 L50 56 L72 54 Z', door: 'M24 8 H76 V92 H24 Z M62 50 V54', skip: 'M12 18 L48 50 L12 82 Z M52 18 L88 50 L52 82 Z', data: 'M14 12 H46 V44 H14 Z M58 26 H90 V58 H58 Z M24 58 H56 V90 H24 Z',
};
const Icon: React.FC<{d: keyof typeof IC; s: number; c?: string; w?: number}> = ({d, s, c = C.navy, w = 8}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0, overflow: 'visible'}}><path d={IC[d]} /></svg>;
const Line: React.FC<{w: number | string; h?: number; c?: string}> = ({w, h = 18, c = '#D5DCE2'}) => <div style={{width: w, height: h, borderRadius: h, background: c}} />;
const Toggle: React.FC<{on: number; w: number}> = ({on, w}) => <span style={{width: w, height: w * 0.54, borderRadius: w, background: on > 0.5 ? C.blue : '#B8C3CD', position: 'relative', flexShrink: 0, display: 'block'}}><span style={{position: 'absolute', top: w * 0.05, left: mix(w * 0.05, w * 0.51, on), width: w * 0.44, height: w * 0.44, borderRadius: w, background: '#fff'}} /></span>;
/** A small email: picture, title, line, and always a visible unsubscribe link. */
const Mail: React.FC<{kind: Kind; title: string; sub: string; bg?: string; ph?: number; s?: number; unsub?: boolean; row?: boolean}> = ({kind, title, sub, bg, ph = 230, s = 44, unsub = true, row}) => <div style={{display: 'flex', flexDirection: row ? 'row' : 'column', height: '100%', background: '#fff'}}><div style={row ? {width: ph, height: '100%', flexShrink: 0} : {height: ph, flexShrink: 0}}><Pic kind={kind} bg={bg} /></div><div style={{padding: `${s * 0.45}px ${s * 0.6}px`, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}><div style={txt(s, 900)}>{title}</div><div style={{...txt(s * 0.82, 700, C.slate), marginTop: 6}}>{sub}</div>{unsub ? <div style={{...txt(Math.max(28, s * 0.68), 700, '#41566A'), marginTop: s * 0.35, textDecoration: 'underline'}}>Unsubscribe</div> : null}</div></div>;

/** 1. SCRIPT scene 1: noise fades, one letter lands, and the plant grows. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [to, ms, mo, br, mi] = [at(0, 'today'), at(0, 'message'), at(0, 'moment'), at(0, 'brand'), at(0, 'mind')];
  const fly = tw(f, ms - 10, mo), grow = mix(0.32, 1, tw(f, mo, mi + 6));
  const junk = 1 - lin(f, to + 4, ms - 4);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={160} mark={4} items={[['your customers may', 'Not buy today', -40, -30], ['the right', 'Message', at(0, 'the'), ms], ['at the right', 'Moment', at(0, 'at'), mo], ['brings', 'Your brand', br - 8, br], ['back to', 'Mind', at(0, 'back'), mi]]} />
      <div style={{position: 'absolute', left: 540 - 440, top: 960 - 440, width: 880, height: 880, borderRadius: 880, background: 'radial-gradient(circle, rgba(150,235,180,.55), rgba(110,210,150,.18) 48%, transparent 68%)', opacity: lin(f, mo, mi), scale: String(1 + 0.03 * Math.sin(f / 9))}} />
      <div style={{position: 'absolute', left: 170, top: 590}}><Item size={740}><Fern grow={grow} dry={0.55 * (1 - lin(f, mo, br))} /></Item></div>
      {([['BIG SALE', 80, 500, -9], ['LAST CHANCE', 610, 470, 7], ['BUY NOW', 60, 1010, 6], ['SALE AGAIN', 660, 1000, -6]] as [string, number, number, number][]).map(([t, x, y, r], i) => <div key={t} style={{position: 'absolute', left: x, top: y + Math.sin(f / 12 + i * 2) * 12 + (1 - junk) * 160, rotate: `${r + Math.sin(f / 15 + i) * 3}deg`, opacity: 0.92 * junk, scale: String(snap(f, -30 + i * 6))}}><div style={{...center, width: 350, height: 190, borderRadius: 26, background: '#A5AEBB', ...txt(44, 900, '#4B5563'), boxShadow: '0 16px 40px rgba(0,0,0,.35)'}}>{t}</div></div>)}
      {f >= ms - 10 ? <div style={{position: 'absolute', left: mix(-420, 520, fly), top: mix(480, 470, fly) - Math.sin(fly * Math.PI) * 60 + Math.sin(f / 10) * 8, zIndex: 4}}><Item size={420}><Bird flap={fly < 1 ? 0.5 + 0.5 * Math.sin(f / 1.8) : 0.15} letter={f < mo} /></Item></div> : null}
      {f >= mo ? <div style={{position: 'absolute', left: 300, top: 1210 + Math.sin(f / 11) * 5, width: 480, zIndex: 5, scale: String(snap(f, mo)), background: '#fff', borderRadius: 40, padding: '24px 30px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, boxShadow: '0 20px 50px rgba(0,0,0,.35)'}}><FF size={100} /><div style={txt(44, 900)}>A tip for your fern</div></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. Join, look, leave; a week later one small tip. */
export const Tip: React.FC = () => {
  const f = useCurrentFrame();
  const [jo, li, lo, fe, le, we, sh, ti, rm] = [at(1, 'joins'), at(1, 'list'), at(1, 'looks'), at(1, 'fern'), at(1, 'leaves'), at(1, 'week'), at(1, 'short'), at(1, 'tip'), at(1, 'remember')];
  const day = 1 + Math.round(6 * lin(f, le + 14, we + 16));
  const away = tw(f, le - 4, le + 12) * (1 - tw(f, ti - 4, ti + 8));
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={160} mark={4} items={[['someone', 'Joins your list', jo - 6, li], ['looks at', 'A fern', lo - 3, fe], ['and', 'Leaves', at(1, 'and'), le], ['a week later', 'A care tip', at(1, 'a', 2), ti], ['they', 'Remember you', at(1, 'they'), rm]]} />
      <Rise a={-6} box={[60, 440, 590, 990]} style={{borderRadius: 66, border: '14px solid #0C1220', overflow: 'hidden', background: '#F3F8F4'}}>
        <div style={{height: 120, background: DEEP, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px'}}><FF size={80} /><span style={txt(42, 900, '#fff')}>Fern & Finch</span></div>
        {f < lo - 4 ? <div style={{padding: 36}}><div style={txt(52, 900)}>Join our list</div><div style={{height: 100, borderRadius: 28, background: '#fff', border: `5px solid ${C.blue}`, marginTop: 30, display: 'flex', alignItems: 'center', paddingLeft: 26, ...txt(40, 700, '#41566A')}}>{'ada@email'.slice(0, Math.max(0, Math.floor(f / 2)))}</div><div style={{...center, gap: 18, height: 104, borderRadius: 60, marginTop: 26, background: f >= li ? C.cyan : C.blue, ...txt(44, 900, C.night)}}>{f >= li ? <><Tick size={54} on={snap(f, li)} />Joined</> : 'Yes, email me'}</div></div>
          : f < le + 8 ? <div style={{opacity: 1 - lin(f, le, le + 8)}}><div style={{height: 480}}><Pic kind="fern" zoom={1 + 0.12 * tw(f, lo, le)} /></div><div style={{padding: '26px 34px'}}><div style={txt(52, 900)}>Little fern</div><div style={{...txt(42, 700, C.slate), marginTop: 8}}>Likes soft light</div></div></div>
          : f < sh - 4 ? <div style={{...center, flexDirection: 'column', gap: 26, height: 840}}><div style={{width: 300, height: 320, borderRadius: 44, background: '#fff', overflow: 'hidden', textAlign: 'center', boxShadow: '0 14px 40px rgba(20,60,40,.18)'}}><div style={{height: 84, background: BERRY, ...center, ...txt(42, 900, '#fff')}}>Day</div><div style={{...txt(170, 900), lineHeight: '230px'}}>{day}</div></div><span style={txt(44, 800, '#41566A')}>Quiet days</span></div>
          : <div style={{padding: 26, scale: String(snap(f, sh - 4))}}><div style={{height: 740, borderRadius: 40, overflow: 'hidden', boxShadow: '0 14px 40px rgba(20,60,40,.2)'}}><Mail kind="fern" title="Is your fern thirsty?" sub="Water it once a week." ph={370} s={50} /></div></div>}
      </Rise>
      <div style={{position: 'absolute', left: 690 + away * 420, top: 900 + Math.sin(f / 13) * 7}}><Face who="ada" size={330} ring={f >= rm ? C.cyan : '#fff'} mood={f >= rm ? 1.5 : 0.8} /></div>
      {f >= rm - 4 ? <div style={{position: 'absolute', left: 690, top: 500, scale: String(snap(f, rm - 4)), transformOrigin: '50% 100%'}}><div style={{...center, width: 320, height: 270, borderRadius: 140, background: '#fff'}}><FF size={190} /></div><div style={{position: 'absolute', left: 170, top: 285, width: 46, height: 46, borderRadius: 46, background: '#fff'}} /><div style={{position: 'absolute', left: 190, top: 345, width: 26, height: 26, borderRadius: 26, background: '#fff'}} /></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: a relationship dries out. */
export const Dry: React.FC = () => {
  const f = useCurrentFrame();
  const [un, ir, mi, va, di, ma] = [at(2, 'data'), at(2, 'irrelevant'), at(2, 'missed'), at(2, 'valuable'), at(2, 'difficult'), at(2, 'maintain')];
  const R: [string, string, number, keyof typeof IC][] = [['Messy', 'customer data', un, 'data'], ['Irrelevant', 'messages', ir, 'mail'], ['Missed', 'follow-ups', mi, 'cal']];
  const dry = (lin(f, un, un + 14) + lin(f, ir, ir + 14) + lin(f, mi, di)) / 3;
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={3} items={[['messy', 'Customer data', 0, un], ['irrelevant', 'Messages', ir - 3, at(2, 'messages')], ['missed', 'Follow-ups', mi - 3, at(2, 'follow')], ['good relationships', 'Dry out', va, di]]} />
      <div style={{...card, ...abs(60, 440, 460, 990), borderRadius: 56, background: 'rgba(22,40,52,.94)', border: `5px solid ${f >= di ? C.red : '#3E6A5C'}`, boxSizing: 'border-box', overflow: 'hidden'}}><div style={{position: 'absolute', left: -20, top: 200}}><Item size={490}><Fern dry={dry} grow={1 - 0.25 * dry} /></Item></div>
        {[0, 1, 2, 3, 4].map((i) => { const t = f - di + 6 - i * 7; return t > 0 ? <div key={i} style={{position: 'absolute', left: 90 + i * 62 + Math.sin(t / 6 + i) * 20, top: Math.min(900, 380 + t * 9), width: 38, height: 16, borderRadius: 16, background: '#A08B5B', rotate: `${t * 6}deg`}} /> : null; })}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, ...center}}>{f >= ma - 4 ? <Pill at={ma - 4} tone="bad" size={48}>Hard to keep</Pill> : <span style={txt(42, 850, '#CFE6D8')}>Your customer</span>}</div></div>
      {R.map(([a, b, t, ic], i) => { const on = f >= t; return <Rise key={a} a={-4 + i * 4} box={[550, 440 + i * 337, 470, 316]} from={[260, 0]} style={{borderRadius: 50, background: on ? '#3A1C24' : '#fff', border: `6px solid ${on ? C.red : '#fff'}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16, padding: '0 40px', rotate: on ? `${Math.sin((f - t) * 1.3) * 5 * Math.exp(-(f - t) / 7)}deg` : undefined}}><Icon d={ic} s={104} c={on ? '#FF9C8F' : C.navy} /><div><div style={txt(54, 900, on ? '#FFD9D3' : C.navy)}>{a}</div><div style={txt(44, 700, on ? '#F2B0A6' : C.slate)}>{b}</div></div>{on ? <span style={{position: 'absolute', right: 26, top: 26}}><Tick size={86} bad on={snap(f, t)} /></span> : null}</Rise>; })}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. One blast; both people get the wrong thing. */
export const Blast: React.FC = () => {
  const f = useCurrentFrame();
  const [sa, ev, p1, fo, b2, po, bo, st] = [at(3, 'same'), at(3, 'everyone'), at(3, 'plant'), at(3, 'food'), at(3, 'bird', 1), at(3, 'pots'), at(3, 'both'), at(3, 'stop')];
  const go = tw(f, ev - 6, ev + 14);
  const P: [Who, string, Kind, string, Kind, number, number][] = [['ada', 'Loves plants', 'fern', 'Bird food', 'feeder', p1, fo], ['tom', 'Loves birds', 'bird', 'Plant pots', 'fern', b2, po]];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={160} mark={3} items={[['one email', 'Same for all', 0, sa], ['the plant lover gets', 'Bird food', p1 - 4, fo], ['the bird lover gets', 'Plant pots', b2 - 4, po], ['both', 'Stop reading', bo, st]]} />
      {go < 1 ? [0, 1].map((i) => <div key={i} style={{position: 'absolute', left: mix(400, i ? 650 : 150, go), top: mix(700, 880, go), scale: String(mix(1.5, 0.9, go) * snap(f, -20)), rotate: `${Math.sin(f / 8) * 4}deg`, zIndex: 5}}><Item size={280}><g transform="scale(2.4)"><Letter seal="#8E9AA8" /></g></Item></div>) : null}
      {P.map(([w, l, lk, g, gk, a, b], i) => { const act = f >= a - 4; return <Rise key={w} a={-4 + i * 4} box={[50 + i * 500, 440, 480, 990]} style={{borderRadius: 56, overflow: 'hidden', border: `6px solid ${f >= b ? C.red : '#fff'}`, opacity: lin(f, -4 + i * 4, 3 + i * 4)}}>
        <div style={{...center, flexDirection: 'column', gap: 14, height: 430, background: i ? '#FFEBC2' : DEW}}><Face who={w} size={230} mood={mix(1.1, -0.9, lin(f, b, b + 8))} /><div style={{display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 60, padding: '4px 30px 4px 10px', scale: String(act ? 1 + 0.08 * Math.sin(Math.PI * lin(f, a - 4, a + 8)) : 1)}}><Item size={92}>{lk === 'fern' ? <Fern /> : <Bird />}</Item><span style={txt(42, 900)}>{l}</span></div></div>
        <div style={{padding: 28, height: 550, boxSizing: 'border-box'}}>{f >= ev + 14 ? <div style={{height: 390, borderRadius: 36, overflow: 'hidden', border: '4px solid #E3E9EE', filter: f >= st ? 'grayscale(1)' : undefined, opacity: f >= st ? 0.55 : 1}}>{f < b - 5 ? <div style={{...center, height: '100%', flexDirection: 'column', gap: 20, background: '#F1F4F7'}}><Icon d="mail" s={120} c="#7C8A98" /><span style={txt(42, 850, '#5B6B7B')}>Our news</span></div> : <Mail kind={gk} title={g} sub="For everyone!" bg="#E9EDF1" ph={215} s={42} unsub={false} />}</div> : null}{f >= st ? <div style={{...center, marginTop: 24}}><Pill at={st + i * 5} tone="bad" size={48}>Not read</Pill></div> : null}</div>
        {f >= b ? <span style={{position: 'absolute', right: 20, top: 440}}><Tick size={96} bad on={snap(f, b)} /></span> : null}
      </Rise>; })}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: useful, offer, nurture; the plant grows with each one. */
export const Nurture: React.FC = () => {
  const f = useCurrentFrame();
  const [pe, re, sh, us, inf, pr, of, nu, la, rl] = [at(4, 'permission'), at(4, 'relevant'), at(4, 'share'), at(4, 'useful'), at(4, 'information'), at(4, 'promote'), at(4, 'offerings'), at(4, 'nurture'), at(4, 'lasting'), at(4, 'relationships')];
  const L: [string, string, number, keyof typeof IC, string][] = [['Useful', 'information', us, 'drop', '#CFE8FF'], ['Offers', 'worth seeing', pr, 'tag', '#FFE7B5'], ['Care', 'over time', nu, 'heart', PETAL]];
  const grow = 0.35 + 0.2 * lin(f, us, inf) + 0.2 * lin(f, pr, of + 6) + 0.25 * lin(f, nu, rl);
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={150} mark={4} items={[['email marketing starts with', 'Permission', 0, pe], ['share', 'Useful tips', sh, us], ['promote', 'Offers', pr - 3, of], ['nurture', 'Lasting', nu - 3, la], ['customer', 'Relationships', at(4, 'customer'), rl]]} />
      <Rise a={-6} box={[60, 440, 960, 620]} style={{borderRadius: 60, overflow: 'hidden', background: '#EFFAF2', border: `7px solid ${f >= rl ? C.cyan : '#fff'}`}}>
        <div style={{position: 'absolute', left: 385, top: 40}}><Item size={540}><Fern grow={grow} /></Item></div>
        <div style={{position: 'absolute', left: 50, top: 60, width: 370}}><Face who="lin" size={230} ring={FINCH} mood={1.2} /><div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 34, scale: String(snap(f, pe - 2)), transformOrigin: '0 50%'}}><Tick size={80} /><span style={txt(50, 900)}>I said yes</span></div><div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 24, scale: String(snap(f, re)), transformOrigin: '0 50%'}}><Tick size={80} /><span style={txt(50, 900)}>It fits me</span></div></div>
      </Rise>
      {L.map(([a, b, t, ic, c], i) => { const on = f >= t - 2; const p = tw(f, t - 2, t + 12); return <React.Fragment key={a}><Rise a={i * 4} box={[60 + i * 325, 1100, 310, 330]} style={{...card, ...center, flexDirection: 'column', gap: 10, borderRadius: 46, border: `7px solid ${on ? c : '#fff'}`}}><span style={{...center, width: 130, height: 130, borderRadius: 130, background: on ? c : '#EBF0F3', scale: String(1 + 0.14 * Math.sin(Math.PI * lin(f, t - 2, t + 10)))}}><Icon d={ic} s={76} c={on ? C.navy : '#9FACB7'} /></span><div style={{textAlign: 'center'}}><div style={txt(48, 900, on ? C.navy : '#8C9BA8')}>{a}</div><div style={txt(38, 700, on ? C.slate : '#8C9BA8')}>{b}</div></div></Rise>{p > 0 && p < 1 ? <div style={{position: 'absolute', left: mix(140 + i * 325, 640, p), top: mix(1080, 800, p), scale: String(1 - 0.4 * p), zIndex: 5}}><Item size={170}><g transform="scale(2)"><Letter /></g></Item></div> : null}</React.Fragment>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 6. The customer sets the rules. */
export const Prefs: React.FC = () => {
  const f = useCurrentFrame();
  const [ye, te, li, ea, fo, un, es, fi] = [at(5, 'yes'), at(5, 'tell'), at(5, 'like'), at(5, 'each'), at(5, 'follows'), at(5, 'unsubscribe'), at(5, 'easy'), at(5, 'find')];
  const T: [string, Kind, boolean][] = [['Plants', 'fern', true], ['Birds', 'bird', false], ['Tools', 'can', true]];
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={155} mark={3} items={[['first, they say', 'Yes', 0, ye], ['then, what', 'They like', at(5, 'then'), li], ['each email', 'Follows that', ea, fo], ['unsubscribe is', 'Easy to find', un - 3, es]]} />
      <Rise a={-6} box={[60, 440, 960, 450]} style={{borderRadius: 56, padding: '30px 40px'}}><div style={{display: 'flex', alignItems: 'center', gap: 26}}><Face who="ada" size={120} ring={FINCH} mood={1.2} /><span style={{...txt(54, 900), flex: 1}}>Email me</span><Toggle on={tw(f, ye - 4, ye + 4)} w={150} /></div>
        <div style={{display: 'flex', gap: 24, marginTop: 28}}>{T.map(([t, k, ok], i) => { const a = te + i * 7, on = f >= Math.max(a, li - 8 + i * 5) && ok; return <div key={t} style={{flex: 1, height: 238, borderRadius: 36, overflow: 'hidden', border: `7px solid ${on ? C.cyan : '#E3E9EE'}`, boxSizing: 'border-box', opacity: lin(f, a - 6, a) * (f >= li && !ok ? 0.55 : 1), position: 'relative'}}><div style={{height: 150}}><Pic kind={k} bg={i === 1 ? '#FFEBC2' : DEW} /></div><div style={{textAlign: 'center', paddingTop: 10, ...txt(42, 900)}}>{t}</div>{on ? <span style={{position: 'absolute', right: 10, top: 10}}><Tick size={62} on={snap(f, li - 8 + i * 5)} /></span> : null}</div>; })}</div></Rise>
      {([['Fern care', 'Water it once a week', 'fern'], ['A better can', 'For small pots', 'can']] as [string, string, Kind][]).map(([t, s, k], i) => { const a = ea - 4 + i * 9; return f < a ? null : <Rise key={t} a={a} box={[60 + i * 490, 925, 470, 505]} style={{borderRadius: 50, overflow: 'hidden', border: `7px solid ${f >= fo ? C.cyan : '#fff'}`}}><div style={{height: 400}}><Mail kind={k} title={t} sub={s} ph={225} s={44} unsub={false} /></div><div style={{position: 'absolute', left: 22, right: 22, bottom: 14, height: 72, borderRadius: 40, ...center, ...txt(40, 850, f >= un ? C.night : '#41566A'), textDecoration: 'underline', background: f >= un ? C.cyan : 'transparent', scale: String(1 + 0.07 * Math.sin(Math.PI * lin(f, un + i * 5, un + 12 + i * 5)) + (f >= fi ? 0.02 * Math.sin(f / 5) : 0))}}>Unsubscribe</div></Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact: Gmail's list of subscriptions. Generic design, fictional senders. */
export const List: React.FC = () => {
  const f = useCurrentFrame();
  const [gm, li, oc, ck, un, ev, ear] = [at(6, 'gmail'), at(6, 'list'), at(6, 'one', 1), at(6, 'click'), at(6, 'unsubscribe'), at(6, 'every'), at(6, 'earn')];
  const S: [string, string, string, number][] = [['Mega Deals', 'M', '#8E9AA8', ck], ['Shoe Flash', 'S', '#A58FB5', un], ['Win a Trip', 'W', '#B59A83', un + 14], ['Fern & Finch', '', '', 1e9]];
  const cy = f < un - 6 ? 0 : f < un + 8 ? 1 : 2;
  const cp = tw(f, oc - 6, ck - 2);
  const y0 = 630;
  const cy1 = mix(mix(1300, y0 + 92, cp), y0 + 92 + 180, tw(f, un - 8, un - 1)), yy = mix(cy1, y0 + 92 + 360, tw(f, un + 5, un + 13));
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={155} mark={3} items={[['this', 'Matters more', 0, at(6, 'more')], ['Gmail can show', 'One list', gm - 2, li], ['one click to', 'Unsubscribe', oc, un], ['every email must', 'Earn its place', ev, ear]]} />
      <Rise a={-4} box={[60, 440, 960, 990]} style={{borderRadius: 60, overflow: 'hidden'}}>
        <div style={{height: 160, display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px', background: '#EEF3F8'}}><Icon d="mail" s={80} c={C.blue} /><span style={txt(56, 900)}>Your subscriptions</span></div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', ...txt(34, 700, '#41566A'), opacity: lin(f, gm, gm + 8)}}>Source: Google, Gmail “Manage subscriptions”</div>
      </Rise>
      {S.map(([n, l, c, t], i) => { const me = i === 3, a = gm + i * 6, off = f >= t; const star = me && f >= ear; return f < a ? null : <div key={n} style={{position: 'absolute', left: 90, top: y0 + i * 180, width: 900, height: 160, borderRadius: 40, background: star ? '#E4FBFF' : '#fff', border: `6px solid ${star ? C.cyan : '#E3E9EE'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', opacity: lin(f, a, a + 6) * (off ? 0.45 : 1), translate: `${(1 - glide(f, a)) * 200}px 0`, scale: String(star ? 1 + 0.04 * Math.sin(Math.PI * lin(f, ear, ear + 12)) : 1), boxShadow: star ? '0 0 60px rgba(0,220,255,.5)' : undefined}}>{me ? <FF size={108} /> : <span style={{...center, width: 108, height: 108, borderRadius: 108, background: c, ...txt(56, 900, '#fff')}}>{l}</span>}<div style={{flex: 1}}><div style={{...txt(46, 900), textDecoration: off ? 'line-through' : undefined}}>{n}</div><div style={txt(36, 700, C.slate)}>{me ? 'Tips I asked for' : 'Emails every day'}</div></div><span style={{...txt(36, 900, star ? C.night : off ? '#fff' : '#41566A'), background: star ? C.cyan : off ? '#77858F' : '#E9EEF2', borderRadius: 40, padding: '18px 26px', whiteSpace: 'nowrap'}}>{star ? 'Keep' : off ? 'Gone' : 'Unsubscribe'}</span></div>; })}
      {cp > 0 && f < ev ? <svg width="110" height="110" viewBox="0 0 100 100" style={{position: 'absolute', left: mix(1000, 860, cp), top: yy, zIndex: 6, scale: String(1 - 0.18 * Math.sin(Math.PI * lin(f, S[cy][3] - 3, S[cy][3] + 4)))}}><path d={IC.hand} fill={C.navy} stroke="#fff" strokeWidth="6" strokeLinejoin="round" /></svg> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: four services, four pots that bloom. */
export const Pots: React.FC = () => {
  const f = useCurrentFrame();
  const S: [string, string, number, keyof typeof IC, string, string][] = [['Segments', 'the right people', at(7, 'audience'), 'people', '#CFE8FF', '#4E8FD0'], ['Design', 'clear and on brand', at(7, 'professional'), 'design', '#FFE7B5', TERRA], ['Personal', 'written for them', at(7, 'personalised'), 'heart', PETAL, BERRY], ['Automation', 'sent on time', at(7, 'intelligent'), 'bolt', '#E3E0F7', DUSK]];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We create', at(7, 'at'), at(7, 'create')], ['email', 'Systems', at(7, 'email'), at(7, 'systems')]]} />
      <div style={{...center, ...abs(150, 580, 780, 610), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,35,20,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, S[0][2] - 9, S[0][2] - 2)), scale: String(1 - 0.2 * glide(f, S[0][2] - 9))}}><Logo w={640} /></div>
      {S.map(([t, d, a, ic, c, p], i) => f < a - 5 ? null : <Rise key={t} a={a - 5} box={[60 + (i % 2) * 490, 440 + Math.floor(i / 2) * 505, 470, 485]} style={{borderRadius: 56, overflow: 'hidden', background: c}}><div style={{position: 'absolute', left: 95, top: -14}}><Item size={320}><Fern pot={p} grow={tw(f, a, a + 26)} /></Item></div><span style={{...center, position: 'absolute', left: 24, top: 24, width: 106, height: 106, borderRadius: 106, background: '#fff', scale: String(snap(f, a))}}><Icon d={ic} s={62} /></span><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 172, background: '#fff', textAlign: 'center', paddingTop: 20, boxSizing: 'border-box'}}><div style={txt(54, 900)}>{t}</div><div style={{...txt(40, 700, C.slate), marginTop: 4}}>{d}</div></div></Rise>)}
    </AbsoluteFill>
  );
};

/** 9. A welcome series, day 1, 4, 9. */
export const Series: React.FC = () => {
  const f = useCurrentFrame();
  const [we, d1, h, d4, t4, d9, o9, ft, ec, go, it] = [at(8, 'welcome'), at(8, 'day'), at(8, 'hello'), at(8, 'day', 1), at(8, 'tip'), at(8, 'day', 2), at(8, 'offer'), at(8, 'fits'), at(8, 'each'), at(8, 'goes'), at(8, 'itself')];
  const D: [string, string, string, Kind, string, number][] = [['1', 'Hello, welcome', 'Glad you are here', 'bird', '#FFEBC2', d1], ['4', 'A helpful tip', 'Give it soft light', 'fern', DEW, d4], ['9', 'An offer that fits', 'A can for small pots', 'can', '#E3E0F7', d9]];
  const run = f < ec ? (0.02 + 0.48 * tw(f, d4 - 8, d4 + 4) + 0.5 * tw(f, d9 - 8, d9 + 4)) : tw(f, ec, it + 14);
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={155} mark={4} items={[['take a', 'Welcome series', 0, we], ['day one', 'Hello', d1, h], ['day four', 'A helpful tip', d4, t4], ['day nine', 'A fitting offer', d9, o9], ['each one goes out', 'By itself', ec, at(8, 'by')]]} />
      <div style={{position: 'absolute', left: 133, top: 560, width: 18, height: 740, borderRadius: 18, background: '#fff'}}><div style={{width: 18, borderRadius: 18, height: `${(f < ec ? run : 1) * 100}%`, background: FERN}} /></div>
      {D.map(([n, t, s, k, c, a], i) => { const on = f >= a - 3; return <React.Fragment key={n}><div style={{...center, flexDirection: 'column', position: 'absolute', left: 56, top: 500 + i * 335, width: 172, height: 172, borderRadius: 172, background: on ? FERN : '#fff', border: '8px solid #fff', boxSizing: 'border-box', boxShadow: '0 14px 34px rgba(20,60,40,.2)', scale: String(0.94 + 0.06 * snap(f, a - 3)), opacity: lin(f, i * 4, 8 + i * 4), zIndex: 2}}><span style={txt(34, 850, on ? '#fff' : '#8C9BA8')}>Day</span><span style={{...txt(70, 900, on ? '#fff' : '#8C9BA8'), lineHeight: 1}}>{n}</span></div>
        {on ? <Rise a={a - 3} box={[262, 440 + i * 335, 758, 310]} from={[400, 0]} style={{borderRadius: 48, overflow: 'hidden', border: `7px solid ${f >= (i === 2 ? ft : 1e9) || f >= go + i * 5 ? C.cyan : '#fff'}`}}><Mail row kind={k} title={t} sub={s} bg={c} ph={270} s={44} />{f >= go + i * 5 ? <span style={{position: 'absolute', right: 18, top: 16}}><Tick size={64} on={snap(f, go + i * 5)} /></span> : null}</Rise> : null}</React.Fragment>; })}
      {f >= ec ? <div style={{position: 'absolute', left: 32, top: 400 + run * 780, zIndex: 6, opacity: 1 - lin(run, 0.86, 1)}}><Item size={220}><Bird flap={0.5 + 0.5 * Math.sin(f / 1.8)} letter /></Item></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. What people click, skip and when they leave. No figures are claimed. */
export const Look: React.FC = () => {
  const f = useCurrentFrame();
  const [cl, sk, le, ma, ne, be] = [at(9, 'click'), at(9, 'skip'), at(9, 'leave'), at(9, 'make'), at(9, 'next'), at(9, 'better')];
  const k = tw(f, ma, ne + 6);
  const M: [string, string, number, keyof typeof IC, string][] = [['Click', 'do more', cl, 'hand', '#C9F6F6'], ['Skip', 'cut it short', sk, 'skip', '#FFE7B5'], ['Leave', 'send less', le, 'door', PETAL]];
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={160} mark={3} items={[['we look at what people', 'Click', 0, cl], ['what they', 'Skip', at(9, 'what', 1), sk], ['and when they', 'Leave', at(9, 'when'), le], ['the next email is', 'Better', ma, be]]} />
      <Rise a={-4} box={[60, 440, 500, 990]} from={[-240, 0]} style={{borderRadius: 54, overflow: 'hidden', border: `8px solid ${f >= be ? C.cyan : '#fff'}`}}>
        <div style={{height: mix(300, 420, k), position: 'relative'}}><Pic kind="fern" zoom={1 + 0.1 * k} /><div style={{position: 'absolute', inset: 14, borderRadius: 34, border: `9px solid ${f >= cl ? '#12BFD0' : 'transparent'}`, boxSizing: 'border-box'}} />{f >= cl ? <span style={{position: 'absolute', right: 40, bottom: 26, scale: String(snap(f, cl) * (1 + 0.06 * Math.sin(f / 5)))}}><svg width="100" height="100" viewBox="0 0 100 100"><path d={IC.hand} fill={C.navy} stroke="#fff" strokeWidth="6" /></svg></span> : null}</div>
        <div style={{padding: '24px 32px'}}><div style={txt(46, 900)}>Fern care</div>
          <div style={{display: 'grid', gap: 22, marginTop: 24, height: mix(270, 70, k), overflow: 'hidden', alignContent: 'start', background: f >= sk && k < 0.1 ? '#FFF1CF' : undefined, borderRadius: 20, padding: 12}}>{[380, 340, 400, 300, 360].map((w, i) => <Line key={i} w={w} h={20} c={f >= sk ? '#E5C88A' : '#D5DCE2'} />)}</div>
          <div style={{...center, height: 100, borderRadius: 60, marginTop: 24, background: C.blue, ...txt(42, 900, C.night)}}>See the tip</div><div style={{...txt(38, 750, '#41566A'), textAlign: 'center', marginTop: 24, textDecoration: 'underline'}}>Unsubscribe</div></div>
        {f >= be - 2 ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, ...center}}><Pill at={be - 2} tone="good" size={48}>Shorter, clearer</Pill></div> : null}
      </Rise>
      {M.map(([a, b, t, ic, c], i) => { const on = f >= t - 2; return <Rise key={a} a={i * 4} box={[590, 440 + i * 337, 430, 316]} from={[240, 0]} style={{borderRadius: 50, background: on ? c : '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 38px', gap: 14, scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, t - 2, t + 10)))}}><Icon d={ic} s={100} c={on ? C.navy : '#9FACB7'} /><div><div style={txt(56, 900, on ? C.navy : '#8C9BA8')}>{a}</div><div style={{...txt(42, 750, '#41566A'), height: 52}}>{f >= ma + i * 5 ? `Next: ${b}` : ''}</div></div></Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: one grey email becomes a journey. */
export const Remake: React.FC = () => {
  const f = useCurrentFrame();
  const [fe, oc, ge, em, we, se, us, ti, re, of] = [at(10, 'fern'), at(10, 'occasional'), at(10, 'generic'), at(10, 'emails'), at(10, 'welcome'), at(10, 'series'), at(10, 'useful'), at(10, 'tips'), at(10, 'relevant'), at(10, 'offers')];
  const out = tw(f, we - 10, we + 2);
  const E: [string, string, Kind, string, number][] = [['Welcome in', 'Meet our little shop', 'bird', '#FFEBC2', we], ['Product tips', 'Keep your fern happy', 'fern', DEW, us], ['An offer for you', 'For your plants', 'can', '#E3E0F7', re]];
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} mark={4} items={[['imagine', 'Fern & Finch', 0, fe], ['with', 'Generic emails', oc, ge], ['now, a', 'Welcome series', we - 3, se], ['useful', 'Product tips', us - 3, ti], ['and relevant', 'Offers', re - 3, of]]} />
      <Rise a={-4} box={[70, 436, 940, 116]} style={{borderRadius: 80, background: DEEP, border: 0, display: 'flex', alignItems: 'center', gap: 22, padding: '0 18px'}}><FF size={88} /><span style={txt(50, 900, '#fff')}>Fern & Finch</span></Rise>
      {out < 1 ? <div style={{position: 'absolute', left: 200, top: 620 + 200 * out, width: 680, height: 760, rotate: `${-3 + Math.sin(f / 14) * 1.5 + out * 14}deg`, opacity: lin(f, 0, 8) * (1 - out), background: '#C9CFD6', borderRadius: 50, padding: 46, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(20,50,40,.25)'}}><div style={txt(62, 900, '#5B6670')}>NEWS</div><div style={{height: 260, borderRadius: 30, background: '#B4BCC5', marginTop: 24, ...center}}><Icon d="mail" s={130} c="#7C8792" /></div><div style={{display: 'grid', gap: 22, marginTop: 34}}><Line w={560} c="#ABB4BD" /><Line w={480} c="#ABB4BD" /><Line w={520} c="#ABB4BD" /></div><div style={{...txt(46, 850, '#5B6670'), marginTop: 34}}>{f >= em ? 'To: everyone' : 'To:'}</div></div> : null}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}><path d="M540 620 V1400" stroke={FERN} strokeWidth="20" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - (0.34 * tw(f, we, we + 10) + 0.33 * tw(f, us - 6, us + 4) + 0.33 * tw(f, re - 6, re + 4))} opacity={lin(f, we, we + 3)} /></svg>
      {E.map(([t, s, k, c, a], i) => f < a - 4 ? null : <Rise key={t} a={a - 4} box={[60 + (i % 2) * 40, 588 + i * 284, 920, 264]} from={[i % 2 ? 420 : -420, 0]} style={{borderRadius: 48, overflow: 'hidden', border: `7px solid ${C.cyan}`}}><Mail row kind={k} title={t} sub={s} bg={c} ph={290} s={48} /></Rise>)}
      <div style={{position: 'absolute', right: 34, top: 454, rotate: '5deg', zIndex: 5}}>{f < we - 8 ? <Pill at={oc} tone="bad" size={52}>Before</Pill> : <Pill at={we + 4} tone="good" size={52}>After</Pill>}</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5, end: each person gets what they like. */
export const Match: React.FC = () => {
  const f = useCurrentFrame();
  const [cu, cl, ma, pr] = [at(11, 'customers'), at(11, 'clearer'), at(11, 'matched'), at(11, 'preferences')];
  const P: [Who, string, string, Kind, string][] = [['ada', 'Loves plants', 'Fern care', 'fern', DEW], ['tom', 'Loves birds', 'Feeder tips', 'feeder', '#FFEBC2']];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={1} items={[['customers receive', 'Clearer emails', cu - 6, cl], ['matched to', 'What they like', ma, pr]]} />
      {P.map(([w, l, t, k, c], i) => { const on = f >= ma + i * 6; return <Rise key={w} a={-6 + i * 5} box={[50 + i * 500, 440, 480, 990]} style={{borderRadius: 56, overflow: 'hidden', border: `8px solid ${on ? C.cyan : '#fff'}`, boxShadow: on ? '0 0 80px rgba(0,220,255,.5)' : card.boxShadow}}><div style={{...center, flexDirection: 'column', gap: 22, height: 460, background: c}}><Face who={w} size={270} ring={FINCH} mood={1.5} /><span style={{...txt(44, 900), background: '#fff', borderRadius: 50, padding: '10px 34px'}}>{l}</span></div>
        <div style={{height: 510, scale: String(snap(f, cl - 6 + i * 6))}}><Mail kind={k} title={t} sub="Just for you" bg={i ? '#FFF4DC' : '#EDF8F0'} ph={270} s={50} /></div>{on ? <span style={{position: 'absolute', left: 184, top: 406}}><Tick size={104} on={snap(f, ma + i * 6)} /></span> : null}</Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 13. SCRIPT scene 6 and its call to action. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={12} />
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0.88 * lin(f, 0, 14)}} /></Full>
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 6, 16), scale: String(0.92 + 0.08 * glide(f, 6))}}><Logo w={620} /></div>
      <Heads dark top={620} size={150} mark={1} items={[['make every email a', 'Connection', 0, at(12, 'connection')], ['build lasting', 'Relationships', at(12, 'build'), at(12, 'relationships')]]} />
      <CommentBox word="EMAIL" from={at(12, 'comment')} typeAt={at(12, 'email', 1)} />
    </AbsoluteFill>
  );
};
