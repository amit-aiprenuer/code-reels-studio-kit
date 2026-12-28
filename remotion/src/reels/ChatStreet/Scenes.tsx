import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Pill, glide, hop, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {CORAL, Face, GRAPE, LEAF, MINT, Pic, SKY, SUN, Who, Willow, World} from './street';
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
  gear: 'M50 32 A18 18 0 1 1 49.9 32 M50 8 V22 M50 78 V92 M8 50 H22 M78 50 H92 M20 20 L30 30 M70 70 L80 80 M80 20 L70 30 M30 70 L20 80', people: 'M34 18 A16 16 0 1 1 33.9 18 M70 26 A12 12 0 1 1 69.9 26 M6 86 C6 58 62 58 62 86 M72 62 C86 62 94 72 94 86', check: 'M20 10 H80 V90 H20 Z M34 52 L46 64 L68 38', book: 'M50 24 C38 12 20 12 10 16 V82 C22 78 38 78 50 88 C62 78 78 78 90 82 V16 C80 12 62 12 50 24 Z M50 24 V88', bolt: 'M56 6 L20 56 H46 L40 94 L80 40 H54 Z',
  clock: 'M50 10 A40 40 0 1 1 49.9 10 M50 26 V52 L68 62', heart: 'M50 86 C8 58 6 28 28 16 C40 10 48 22 50 30 C52 22 60 10 72 16 C94 28 92 58 50 86 Z', plane: 'M8 48 L92 10 L62 90 L46 58 Z M46 58 L92 10', chat: 'M12 16 H88 V68 H48 L26 88 V68 H12 Z', bot: 'M18 34 H82 V82 H18 Z M50 34 V16 M36 54 V60 M64 54 V60 M38 72 H62', cal: 'M12 22 H88 V88 H12 Z M12 42 H88 M32 10 V28 M68 10 V28', mail: 'M8 22 H92 V80 H8 Z M8 24 L50 56 L92 24', globe: 'M50 10 A40 40 0 1 1 49.9 10 M10 50 H90 M50 10 C28 34 28 66 50 90 C72 66 72 34 50 10', phone: 'M28 6 H72 V94 H28 Z M44 82 H56',
};
const Icon: React.FC<{d: keyof typeof IC; s: number; c?: string; w?: number}> = ({d, s, c = C.navy, w = 8}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0, overflow: 'visible'}}><path d={IC[d]} /></svg>;
/** A chat bubble. me: sent by the shop (right side, blue tint). */
const Bub: React.FC<{a: number; me?: boolean; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({a, me, s = 42, children, style}) => { const f = useCurrentFrame(); return f < a ? null : <div style={{...txt(s, 750), alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '84%', boxSizing: 'border-box', background: me ? '#CFE8FF' : '#fff', padding: `${s * 0.45}px ${s * 0.7}px`, borderRadius: me ? `${s}px ${s}px ${s * 0.25}px ${s}px` : `${s}px ${s}px ${s}px ${s * 0.25}px`, boxShadow: '0 8px 22px rgba(20,40,70,.13)', scale: String(snap(f, a)), transformOrigin: me ? '100% 100%' : '0 100%', ...style}}>{children}</div>; };
const Dots: React.FC<{a: number; until: number; me?: boolean}> = ({a, until, me}) => { const f = useCurrentFrame(); return f < a || f >= until ? null : <div style={{alignSelf: me ? 'flex-end' : 'flex-start', display: 'flex', gap: 12, background: me ? '#CFE8FF' : '#fff', borderRadius: 40, padding: '26px 30px'}}>{[0, 1, 2].map((i) => <span key={i} style={{width: 18, height: 18, borderRadius: 18, background: '#7C93A5', translate: `0 ${Math.sin(f / 3 - i) * 6}px`}} />)}</div>; };
const Head: React.FC<{name?: string; h?: number}> = ({name = 'Willow Home', h = 120}) => <div style={{height: h, background: GRAPE, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', flexShrink: 0}}><Willow size={h * 0.62} /><span style={txt(h * 0.36, 900, '#fff')}>{name}</span></div>;
const Thread: React.FC<{children: React.ReactNode; gap?: number; pad?: number}> = ({children, gap = 24, pad = 32}) => <div style={{flex: 1, background: '#EDF1F8', display: 'flex', flexDirection: 'column', gap, padding: pad, overflow: 'hidden'}}>{children}</div>;
const Toggle: React.FC<{on: number; w: number}> = ({on, w}) => <span style={{width: w, height: w * 0.54, borderRadius: w, background: on > 0.5 ? C.blue : '#B8C3CD', position: 'relative', flexShrink: 0, display: 'block'}}><span style={{position: 'absolute', top: w * 0.05, left: mix(w * 0.05, w * 0.51, on), width: w * 0.44, height: w * 0.44, borderRadius: w, background: '#fff'}} /></span>;

/** 1. SCRIPT scene 1: loose messages, then one tidy conversation. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [me, bu, co, ea, us] = [at(0, 'messaging'), at(0, 'businesses'), at(0, 'conversations'), at(0, 'easy'), at(0, 'useful')];
  const k = tw(f, co - 6, co + 14);
  const M: [Who, string, number, number, number][] = [['nia', 'Is the sofa in green?', 60, 470, -5], ['leo', 'Are you open Sunday?', 250, 690, 4], ['may', 'How much is delivery?', 70, 910, 3], ['raj', 'Can I visit today?', 380, 1130, -4]];
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={160} mark={3} items={[['', 'Your customers', -40, -30], ['are already', 'Messaging you', at(0, 'are'), me], ['are those chats', 'Easy?', at(0, 'are', 1), ea], ['and', 'Useful?', at(0, 'and'), us]]} />
      <div style={{...card, ...abs(80, 440, 920, 990), borderRadius: 60, overflow: 'hidden', opacity: lin(k, 0.1, 0.7), scale: String(0.9 + 0.1 * k), display: 'flex', flexDirection: 'column'}}><Head name="Willow Home, all chats" /><div style={{flex: 1, background: '#EDF1F8'}} /></div>
      {M.map(([w, t, x, y, r], i) => { const a = -34 + i * 9; const wob = (1 - k); return <div key={w} style={{position: 'absolute', left: mix(x, 120, k), top: mix(y, 596 + i * 200, k) + Math.sin(f / 13 + i * 2) * 14 * wob, rotate: `${r * wob + Math.sin(f / 17 + i) * 2 * wob}deg`, display: 'flex', alignItems: 'center', gap: 20, scale: String(snap(f, a) * (1 + 0.05 * Math.sin(Math.PI * lin(f, bu + i * 3, bu + 10 + i * 3)))), width: 840}}><Face who={w} size={150} /><div style={{...txt(48, 800), background: '#fff', borderRadius: '46px 46px 46px 12px', padding: '30px 38px', whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,0,0,.25)'}}>{t}</div>{k === 1 ? <span style={{marginLeft: 'auto'}}><Tick size={64} on={snap(f, us + i * 4)} /></span> : null}</div>; })}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A question about a sofa, and silence. */
export const Silence: React.FC = () => {
  const f = useCurrentFrame();
  const [so, gr, no, h1, d1, re] = [at(1, 'sofa'), at(1, 'green'), at(1, 'nothing'), at(1, 'hour'), at(1, 'day'), at(1, 'reply')];
  const hand = f < no ? 0 : f < d1 - 6 ? 360 * tw(f, h1 - 16, h1 + 10) : 360 + 4320 * tw(f, d1 - 6, d1 + 26);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} mark={4} items={[['someone asks', 'In green?', 0, gr], ['then', 'Nothing', at(1, 'then'), no], ['', 'One hour', at(1, 'one'), h1], ['', 'One day', at(1, 'one', 1), d1], ['still', 'No reply', re - 8, re]]} />
      <Rise a={-6} box={[60, 440, 600, 990]} style={{borderRadius: 66, border: '14px solid #0C1220', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}><Head h={116} /><Thread>
        <div style={{width: 430, height: 290, borderRadius: 36, overflow: 'hidden', flexShrink: 0, scale: String(snap(f, so - 14)), transformOrigin: '0 100%', boxShadow: '0 8px 22px rgba(20,40,70,.15)'}}><Pic kind="sofa" c="#B9A8A0" /></div>
        <Bub a={so} s={46}>Do you have this sofa in green?</Bub>
        {f >= no ? <div style={{...txt(34, 700, '#5B6B7B'), alignSelf: 'center', marginTop: 20}}>{f >= d1 ? 'Seen yesterday' : f >= h1 ? 'Seen 1 hour ago' : 'Seen'}</div> : null}
        {f >= re ? <Bub a={re} s={46} style={{background: '#FFE3DE'}}>Never mind</Bub> : null}
      </Thread></Rise>
      <div style={{...center, position: 'absolute', left: 700, top: 500, width: 320, height: 320, borderRadius: 320, background: '#fff', border: `16px solid ${f >= d1 ? C.red : SUN}`, boxSizing: 'border-box', opacity: lin(f, no - 6, no + 4), scale: String(snap(f, no - 6))}}><svg width="260" height="260" viewBox="-130 -130 260 260" strokeLinecap="round">{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -112 V-96" stroke={C.navy} strokeWidth="8" transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-84" stroke={C.navy} strokeWidth="12" transform={`rotate(${hand})`} /><path d="M0 0 V-52" stroke={CORAL} strokeWidth="16" transform={`rotate(${60 + hand / 12})`} /><circle r="13" fill={C.navy} /></svg></div>
      <div style={{position: 'absolute', left: 705, top: 930 + Math.sin(f / 14) * 8}}><Face who="nia" size={310} ring={f >= d1 ? C.red : '#fff'} mood={mix(1, -0.9, lin(f, no, d1 + 10))} /></div>
      {f >= re ? <div style={{position: 'absolute', left: 725, top: 1270}}><Pill at={re} tone="bad" size={54}>Leaving</Pill></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: the bridge between customer and shop loses three planks. */
export const Gaps: React.FC = () => {
  const f = useCurrentFrame();
  const [de, sc, mi, ga, co] = [at(2, 'delayed'), at(2, 'scattered'), at(2, 'missed'), at(2, 'gaps'), at(2, 'communication')];
  const G: [string, string, number, keyof typeof IC][] = [['Delayed', 'replies', de + 4, 'clock'], ['Scattered', 'chats', sc, 'chat'], ['Missed', 'follow-ups', mi, 'cal']];
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={3} items={[['delayed', 'Replies', 0, at(2, 'replies')], ['scattered', 'Conversations', sc - 2, at(2, 'conversations')], ['missed', 'Follow-ups', mi - 2, at(2, 'follow')], ['they all create', 'Gaps', at(2, 'can'), ga]]} />
      <div style={{...card, ...abs(60, 440, 960, 520), borderRadius: 54, background: 'rgba(24,34,60,.94)', border: '4px solid #46557A', boxSizing: 'border-box', overflow: 'hidden'}}>
        <svg width="960" height="520" style={{position: 'absolute', inset: 0}}><path d="M0 520 V330 H250 L276 520 Z M960 520 V330 H710 L684 520 Z" fill="#3A4A76" /><path d="M210 330 V220 M750 330 V220" stroke="#8FA0CC" strokeWidth="14" strokeLinecap="round" /><path d={`M210 226 Q480 ${330 + Math.sin(f / 12) * 6} 750 226`} stroke="#8FA0CC" strokeWidth="8" fill="none" />
          {Array.from({length: 9}, (_, i) => { const hole = i === 2 ? G[0][2] : i === 4 ? G[1][2] : i === 6 ? G[2][2] : 1e9; const t = Math.max(0, f - hole); return <g key={i} transform={`translate(${262 + i * 50} ${322 + t * t * 0.9}) rotate(${t * 5})`} opacity={1 - lin(t, 10, 18)}><rect width="42" height="26" rx="6" x="-2" fill={SUN} /></g>; })}</svg>
        <div style={{position: 'absolute', left: 30, top: 150 + Math.sin(f / 13) * 5}}><Face who="nia" size={180} mood={mix(1, -0.9, lin(f, sc, ga))} ring={f >= ga ? C.red : '#fff'} /></div><div style={{position: 'absolute', right: 40, top: 160}}><Willow size={166} /></div>
        <div style={{position: 'absolute', left: mix(230, 338, tw(f, 0, 24)), top: 200 + 900 * Math.pow(lin(f, 34, 60), 2), rotate: `${lin(f, 34, 60) * 160}deg`}}><Icon d="mail" s={92} c="#fff" /></div>
        {f >= co - 4 ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, ...center}}><Pill at={co - 4} tone="bad" size={48}>Lost on the way</Pill></div> : null}
      </div>
      {G.map(([a, b, t, ic], i) => { const on = f >= t; return <Rise key={a} a={-4 + i * 4} box={[60 + i * 325, 1000, 310, 420]} style={{...card, ...center, flexDirection: 'column', gap: 18, borderRadius: 46, background: on ? '#3A1C24' : '#fff', border: `6px solid ${on ? C.red : '#fff'}`, rotate: on ? `${(i - 1) * 2 + Math.sin((f - t) * 1.3) * 7 * Math.exp(-(f - t) / 7)}deg` : undefined}}><Icon d={ic} s={130} c={on ? '#FF9C8F' : C.navy} /><div style={{textAlign: 'center'}}><div style={txt(50, 900, on ? '#FFD9D3' : C.navy)}>{a}</div><div style={txt(44, 700, on ? '#F2B0A6' : C.slate)}>{b}</div></div>{on ? <span style={{position: 'absolute', right: -14, top: -18}}><Tick size={82} bad on={snap(f, t)} /></span> : null}</Rise>; })}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. One question in three inboxes, and a note that falls. */
export const Triple: React.FC = () => {
  const f = useCurrentFrame();
  const [la, th, ev, rp, fo, fg] = [at(3, 'lands'), at(3, 'three'), at(3, 'everyone'), at(3, 'replied'), at(3, 'follow'), at(3, 'forgotten')];
  const I: [string, keyof typeof IC, Who, string][] = [['Phone', 'phone', 'leo', '#E4DEF5'], ['Email', 'mail', 'may', MINT], ['Website', 'globe', 'raj', SKY]];
  const t = Math.max(0, f - fg + 4);
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={160} mark={2} items={[['one question', 'Three places', 0, th], ['everyone thinks', 'Someone replied', ev, at(3, 'someone')], ['and the follow-up is', 'Forgotten', fo - 4, fg]]} />
      {I.map(([n, ic, w, c], i) => <Rise key={n} a={-4 + i * 4} box={[50 + i * 335, 640, 310, 580]} style={{borderRadius: 46, overflow: 'hidden', textAlign: 'center'}}><div style={{...center, gap: 16, height: 110, background: c, ...txt(42, 900)}}><Icon d={ic} s={50} />{n}</div><div style={{padding: '26px 20px', height: 140}}>{f >= th - 4 + i * 5 ? <div style={{...txt(40, 800), background: '#FFE3DE', borderRadius: 30, padding: '24px 10px', scale: String(snap(f, th - 4 + i * 5))}}>Green sofa?</div> : null}</div><div style={{...center, marginTop: 34}}><Face who={w} size={190} mood={f >= rp ? 0.4 : 0.9} /></div></Rise>)}
      {[0, 1, 2].map((i) => { const k = tw(f, la - 2 + i * 5, th - 4 + i * 5); return k < 1 ? <div key={i} style={{...txt(52, 850), position: 'absolute', left: mix(270, 50 + i * 335 - 60, k), top: mix(470, 760, k), scale: String(1 - 0.45 * k), background: '#fff', borderRadius: '46px 46px 46px 12px', padding: '28px 44px', whiteSpace: 'nowrap', opacity: f < 0 ? 0 : 1, zIndex: 3 - i, boxShadow: '0 14px 34px rgba(0,0,0,.3)'}}>Green sofa?</div> : null; })}
      {f >= ev ? I.map(([n], i) => <div key={n} style={{...txt(38, 800), position: 'absolute', left: 62 + i * 335, top: 500 + Math.sin(f / 12 + i) * 6, width: 286, textAlign: 'center', background: '#fff', borderRadius: 34, padding: '18px 8px', boxSizing: 'border-box', scale: String(snap(f, ev + 6 + i * 8)), opacity: lin(f, ev + 6 + i * 8, ev + 10 + i * 8)}}>{['They did it', 'Not me', 'Done, right?'][i]}</div>) : null}
      <div style={{position: 'absolute', left: 330, top: 1250 + t * t * 1.1, width: 420, height: 160, background: SUN, borderRadius: 14, ...center, gap: 20, ...txt(46, 900, '#4A3500'), rotate: `${-3 + Math.sin(f / 9) * (f >= fo ? 4 : 1) + t * 3}deg`, boxShadow: '0 20px 40px rgba(0,0,0,.35)', opacity: lin(f, 4, 10) * (1 - lin(t, 5, 13)), zIndex: 5}}><Icon d="cal" s={64} c="#4A3500" />Call Nia back</div>
      {f >= fg + 6 ? <div style={{position: 'absolute', left: 0, right: 0, top: 1270, ...center}}><Pill at={fg + 6} tone="bad" size={60}>Nobody called</Pill></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: update, answer, relationship, with permission. */
export const Useful: React.FC = () => {
  const f = useCurrentFrame();
  const [wm, sh, up, an, qu, bu, re, pe] = [at(4, 'whatsapp'), at(4, 'share'), at(4, 'updates'), at(4, 'answer'), at(4, 'questions'), at(4, 'build'), at(4, 'relationships'), at(4, 'permission')];
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={150} mark={4} items={[['', 'WhatsApp marketing', 0, wm], ['share useful', 'Updates', sh, up], ['answer', 'Questions', an, qu], ['build', 'Relationships', bu, re], ['always with', 'Permission', at(4, 'with'), pe]]} />
      <Rise a={-4} box={[60, 440, 960, 800]} style={{borderRadius: 60, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}><Head name="Willow Home and Nia" h={112} /><Thread gap={22}>
        <Bub a={-2} s={44}>Hi, when does my lamp come?</Bub>
        <Bub a={sh} me s={44} style={{display: 'flex', alignItems: 'center', gap: 24, background: '#CFE8FF'}}><Icon d="plane" s={60} c={C.blue} />Your lamp arrives Friday</Bub>
        <Bub a={an} s={44}>Great! Do you fit it too?</Bub>
        <Bub a={qu} me s={44}>Yes, we can fit it for you.</Bub>
        <Bub a={re - 6} s={44} style={{display: 'flex', alignItems: 'center', gap: 22}}>Thank you, see you Friday<span style={{scale: String(1 + 0.14 * Math.sin(f / 4)), display: 'flex'}}><Icon d="heart" s={58} c={CORAL} w={11} /></span></Bub>
      </Thread></Rise>
      <Rise a={2} box={[60, 1270, 960, 160]} style={{borderRadius: 54, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', border: `7px solid ${f >= pe ? C.cyan : '#fff'}`, boxShadow: f >= pe ? '0 0 70px rgba(0,220,255,.6)' : card.boxShadow}}><Face who="nia" size={108} ring={SUN} mood={1.3} /><span style={{...txt(50, 900), flex: 1}}>Yes, message me</span><span style={{scale: String(1 + 0.18 * Math.sin(Math.PI * lin(f, pe - 4, pe + 10)))}}><Toggle on={1} w={150} /></span></Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 6. It starts with a yes, and a stop is respected. */
export const Yes: React.FC = () => {
  const f = useCurrentFrame();
  const [ye, ag, ge, fi, st, ti] = [at(5, 'yes'), at(5, 'agrees'), at(5, 'gets'), at(5, 'fit'), at(5, 'stop'), at(5, 'time')];
  const on = tw(f, ye - 5, ye + 4) * (1 - tw(f, ti - 6, ti + 4));
  const off = f >= ti;
  const T: [string, 'sofa' | 'lamp' | 'chair', boolean][] = [['New green sofas', 'sofa', true], ['Office chairs', 'chair', false], ['Sofa care tips', 'sofa', true]];
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={160} mark={0} items={[['it starts with a', 'Yes', 0, ye], ['the customer', 'Agrees', at(5, 'customer'), ag], ['only messages that', 'Fit', ge, fi], ['and they can', 'Stop any time', at(5, 'can'), st]]} />
      <Rise a={-4} box={[60, 450, 960, 310]} style={{borderRadius: 60, display: 'flex', alignItems: 'center', gap: 40, padding: '0 44px', border: `8px solid ${on > 0.5 ? C.cyan : '#fff'}`}}><Face who="nia" size={210} ring={SUN} mood={1.2} /><div style={{flex: 1}}><div style={txt(56, 900)}>Send me updates</div><div style={{...txt(42, 700, C.slate), marginTop: 8}}>{off ? 'Off, as you asked' : on > 0.5 ? 'You said yes' : 'You choose'}</div></div><Toggle on={on} w={190} /></Rise>
      {T.map(([t, k, ok], i) => { const a = ge - 4 + i * 6, x = f >= fi && !ok; return <Rise key={t} a={a} box={[60 + i * 325, 800, 310, 390]} style={{borderRadius: 44, overflow: 'hidden', opacity: lin(f, a, a + 6) * (x || off ? 0.8 : 1), filter: x || off ? 'grayscale(1)' : undefined, border: `7px solid ${f >= fi && ok && !off ? C.cyan : '#fff'}`}}><div style={{height: 236}}><Pic kind={k} wall={['#F3E3CF', '#DDE4EA', '#E4DEF5'][i]} /></div><div style={{...center, height: 140, ...txt(38, 850), textAlign: 'center', padding: '0 14px'}}>{x ? <s>{t}</s> : t}</div>{f >= fi ? <span style={{position: 'absolute', right: 14, top: 14}}><Tick size={74} bad={!ok} on={snap(f, fi)} /></span> : null}</Rise>; })}
      <div style={{position: 'absolute', left: 60, top: 1225, width: 960, display: 'flex', flexDirection: 'column', gap: 14}}>{f >= st - 4 ? <Bub a={st - 4} s={52} style={{background: '#fff', padding: '20px 46px', fontWeight: 900}}>STOP</Bub> : null}{f >= ti - 2 ? <Bub a={ti - 2} me s={42} style={{marginTop: -20}}>Done. No more updates.</Bub> : null}</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact: Meta's current rule for US numbers. */
export const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const [ru, ri, no, ma, us, so, le, cu, st, ch] = [at(6, 'rules'), at(6, 'right'), at(6, 'not'), at(6, 'marketing'), at(6, 'us'), at(6, 'so'), at(6, 'let'), at(6, 'customers'), at(6, 'start'), at(6, 'chat')];
  const go = tw(f, ri, no + 4), back = tw(f, no + 5, no + 20);
  const flip = f >= so;
  const p2 = tw(f, cu - 6, st + 4), p3 = tw(f, ch - 6, ch + 8);
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={150} mark={3} items={[['know', 'The rules', 0, ru], ['WhatsApp does not deliver', 'Marketing messages', ri, ma], ['to US', 'Phone numbers', us - 4, at(6, 'phone')], ['let customers', 'Start the chat', le, st]]} />
      <Rise a={-4} box={[60, 440, 960, 990]} style={{borderRadius: 60, overflow: 'hidden', background: '#F6FAFD'}}>
        <div style={{position: 'absolute', left: 50, top: 60, width: 330, textAlign: 'center'}}><div style={{...center, height: 330, borderRadius: 50, background: MINT}}><Willow size={210} /></div><div style={{...txt(44, 900), marginTop: 18}}>Your shop</div></div>
        <div style={{position: 'absolute', right: 50, top: 60, width: 330, textAlign: 'center'}}><div style={{...center, height: 330, borderRadius: 50, background: SKY, border: `8px solid ${!flip && f >= no ? C.red : flip && f >= cu ? C.cyan : SKY}`, boxSizing: 'border-box'}}><Face who="raj" size={230} mood={flip ? 1.3 : 0.6} /></div><div style={{...txt(44, 900), marginTop: 18}}>US number</div></div>
        <div style={{position: 'absolute', left: 390, top: 218, width: 180, height: 12, borderRadius: 12, background: '#CAD6E0'}} />
        {!flip && f >= ri ? <div style={{position: 'absolute', left: mix(350, 520, go) - 140 * back, top: 150 + back * back * 90, rotate: `${-back * 40}deg`, opacity: 1 - 0.2 * back}}><div style={{...center, width: 170, height: 130, borderRadius: 26, background: SUN}}><Icon d="mail" s={92} c="#4A3500" /></div></div> : null}
        {!flip && f >= no ? <div style={{position: 'absolute', left: 520, top: 40}}><Tick size={120} bad on={snap(f, no)} /></div> : null}
        {flip && f >= cu - 6 ? <div style={{position: 'absolute', left: mix(520, 330, p2), top: 130}}><div style={{...center, width: 170, height: 130, borderRadius: '50px 50px 14px 50px', background: C.blue}}><Icon d="chat" s={86} c="#fff" /></div></div> : null}
        {flip && p3 > 0 ? <div style={{position: 'absolute', left: mix(360, 500, p3), top: 270}}><div style={{...center, width: 130, height: 100, borderRadius: '40px 40px 40px 12px', background: C.cyan}}><Icon d="plane" s={62} c={C.night} /></div></div> : null}
        <div style={{position: 'absolute', left: 40, right: 40, top: 500, height: 360, display: 'flex', flexDirection: 'column', gap: 20, borderRadius: 46, background: '#E8EEF6', padding: 32, boxSizing: 'border-box', justifyContent: 'center'}}>
          {!flip ? <><div style={{...txt(46, 850), background: SUN, color: '#4A3500', borderRadius: '40px 40px 12px 40px', padding: '26px 36px', alignSelf: 'flex-end', opacity: f >= no ? 0.45 : 1}}>Marketing: sofa sale this week</div>{f >= no ? <div style={{display: 'flex', alignItems: 'center', gap: 22, ...txt(48, 900, C.red), scale: String(snap(f, no)), transformOrigin: '0 50%'}}><Tick size={76} bad />{f >= us ? 'Not delivered in the US' : 'Not delivered'}</div> : null}</> : <>{f < cu ? <div style={{...txt(56, 900), textAlign: 'center', scale: String(snap(f, so))}}>The customer goes first</div> : null}<Bub a={cu} s={46}>Hi, is the green sofa in stock?</Bub><Dots a={st} until={ch} me /><Bub a={ch} me s={46}>Yes! Want to see it?</Bub></>}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center', ...txt(34, 700, '#41566A'), opacity: lin(f, no, no + 8)}}>Source: Meta developer documentation</div>
      </Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: five services arrive as a conversation. */
export const Services: React.FC = () => {
  const f = useCurrentFrame();
  const S: [string, string, number, keyof typeof IC, string][] = [['Business setup', 'profile, hours, replies', at(7, 'whatsapp'), 'gear', '#FFE3B0'], ['Customer groups', 'the right people', at(7, 'customer'), 'people', '#CFE8FF'], ['Approved messages', 'checked first', at(7, 'approved'), 'check', '#FFDAD1'], ['Product catalogue', 'easy to browse', at(7, 'product'), 'book', '#D6F2E4'], ['Smart replies', 'fast, then a person', at(7, 'intelligent'), 'bolt', '#E4DEF5']];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We support', at(7, 'at'), at(7, 'support')]]} />
      <div style={{...center, ...abs(150, 580, 780, 610), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, S[0][2] - 6, S[0][2])), scale: String(1 - 0.2 * glide(f, S[0][2] - 6))}}><Logo w={640} /></div>
      {S.map(([t, d, a, ic, c], i) => { if (f < a - 5) return null; const r = i % 2 === 1; const s = snap(f, a - 5); return <div key={t} style={{position: 'absolute', left: r ? 210 : 50, top: 440 + i * 200 + Math.sin(f / 15 + i) * 4, width: 820, height: 180, scale: String(s), transformOrigin: r ? '100% 100%' : '0 100%', background: '#fff', border: `8px solid ${c}`, boxSizing: 'border-box', borderRadius: r ? '70px 70px 18px 70px' : '70px 70px 70px 18px', display: 'flex', alignItems: 'center', gap: 32, padding: '0 34px', boxShadow: '0 20px 50px rgba(30,60,90,.22)'}}><span style={{...center, width: 120, height: 120, borderRadius: 120, background: c, flexShrink: 0, rotate: `${(1 - glide(f, a)) * -90}deg`}}><Icon d={ic} s={68} /></span><div><div style={{...txt(56, 900), whiteSpace: 'nowrap'}}>{t}</div><div style={txt(40, 700, C.slate)}>{d}</div></div></div>; })}
    </AbsoluteFill>
  );
};

/** 9. Customers walk into groups; one message is checked and sent. */
export const Groups: React.FC = () => {
  const f = useCurrentFrame();
  const [gr, ne, so, s2, ev, ck, ou] = [at(8, 'group'), at(8, 'need'), at(8, 'sofa'), at(8, 'sofas'), at(8, 'every'), at(8, 'checked'), at(8, 'out')];
  const G: [string, 'sofa' | 'lamp' | 'chair', string][] = [['Sofas', 'sofa', MINT], ['Lamps', 'lamp', '#FFE3B0'], ['Chairs', 'chair', '#FFDAD1']];
  const F: [Who, number][] = [['nia', 0], ['leo', 1], ['raj', 0], ['may', 2]];
  const k = tw(f, gr - 2, ne + 2), out = tw(f, ou - 2, ou + 18);
  const slot = [0, 0, 1, 0];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={155} mark={3} items={[['we group customers by', 'What they need', 0, ne], ['sofa shoppers see', 'Sofas', so - 4, s2], ['every campaign', 'Message', ev, at(8, 'message')], ['is', 'Checked first', at(8, 'is'), ck]]} />
      {G.map(([n, kd, c], i) => { const me = i === 0, dim = f >= so && !me; return <Rise key={n} a={-4 + i * 4} box={[50 + i * 335, 450, 310, 510]} style={{borderRadius: 46, overflow: 'hidden', background: c, opacity: lin(f, -4 + i * 4, 4 + i * 4) * (dim ? 0.5 : 1), border: `8px solid ${me && f >= so ? C.cyan : '#fff'}`}}><div style={{height: 210}}><Pic kind={kd} zoom={me && f >= s2 ? 1.12 : 1} /></div><div style={{...txt(46, 900), textAlign: 'center', marginTop: 14}}>{n}</div></Rise>; })}
      {F.map(([w, g], i) => <div key={w} style={{position: 'absolute', left: mix(90 + i * 235, 50 + g * 335 + (g === 0 ? 14 + slot[i] * 138 : 80), k), top: mix(1060, 780, k) + Math.sin(f / 12 + i) * 5 - 80 * Math.sin(Math.PI * k), opacity: lin(f, 0, 6) * (f >= so && g ? 0.5 : 1), zIndex: 3}}><Face who={w} size={mix(200, 144, k)} /></div>)}
      {f >= so - 4 ? <div style={{position: 'absolute', left: 60 + out * 700, top: 1000 - out * 560, width: 960, height: 420, scale: String(snap(f, so - 4) * (1 - 0.85 * out)), opacity: 1 - lin(out, 0.7, 1), zIndex: 4}}><div style={{...card, position: 'absolute', inset: 0, borderRadius: 54, overflow: 'hidden', display: 'flex'}}><div style={{width: 420}}><Pic kind="sofa" /></div><div style={{flex: 1, padding: '44px 36px'}}><div style={txt(52, 900)}>New green sofas</div><div style={{...txt(42, 700, C.slate), marginTop: 12}}>Come and try one</div><div style={{...txt(36, 700, '#5B6B7B'), marginTop: 26}}>Reply STOP to end</div></div></div>
        {f >= ck - 4 ? <div style={{position: 'absolute', right: 30, bottom: -14, rotate: '-7deg', scale: String(2 - Math.min(1, snap(f, ck - 4)))}}><div style={{...center, gap: 16, background: C.cyan, borderRadius: 24, padding: '16px 34px', ...txt(56, 900, C.night), border: '6px solid #fff'}}><Tick size={56} />Checked</div></div> : null}</div> : null}
      {out > 0.6 ? <div style={{position: 'absolute', left: 0, right: 0, top: 1130, ...center}}><Pill at={ou + 10} tone="good" size={64}>Sent to sofa shoppers</Pill></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Quick automatic answers, then a person with the full chat. */
export const Handoff: React.FC = () => {
  const f = useCurrentFrame();
  const [au, an, fa, wh, pe, rp, sn, se, wc] = [at(9, 'automation'), at(9, 'answers'), at(9, 'fast'), at(9, 'when'), at(9, 'personal'), at(9, 'person', 1), at(9, 'steps'), at(9, 'sees'), at(9, 'whole')];
  const sw = tw(f, rp - 6, sn + 4);
  const read = lin(f, se, wc + 14);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={155} mark={3} items={[['automation answers', 'Fast', au, fa], ['when it gets', 'Personal', wh, pe], ['a real person', 'Steps in', at(9, 'real'), sn], ['and sees the', 'Whole chat', se, wc]]} />
      <Rise a={-4} box={[60, 440, 960, 750]} style={{borderRadius: 60, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}><Head h={104} /><Thread gap={18}>
        <Bub a={-2} s={42}>Are you open on Sunday?</Bub>
        <Dots a={8} until={an + 6} me />
        <Bub a={an + 6} me s={42}>Yes, 10 to 5.</Bub>
        <Bub a={wh + 4} s={42}>Mum has a bad back. Which sofa is best?</Bub>
        <Dots a={pe + 6} until={sn + 4} me />
        <Bub a={sn + 4} me s={42} style={{background: MINT}}>Hi, I am May. Let us find one together.</Bub>
      </Thread>{f >= se ? <div style={{position: 'absolute', left: 14, right: 14, top: 118, height: 616 * read, borderRadius: 40, border: `9px solid ${C.cyan}`, boxSizing: 'border-box', boxShadow: `0 0 50px ${C.cyan}`}} /> : null}</Rise>
      <Rise a={2} box={[60, 1220, 960, 210]} style={{borderRadius: 60, overflow: 'hidden'}}>
        {[0, 1].map((i) => <div key={i} style={{position: 'absolute', inset: 0, translate: `${(i - sw) * 980}px 0`, display: 'flex', alignItems: 'center', gap: 32, padding: '0 40px', background: i ? MINT : '#fff'}}>{i ? <Face who="may" size={160} ring={LEAF} mood={1.3} /> : <span style={{...center, width: 156, height: 156, borderRadius: 156, background: GRAPE, flexShrink: 0}}><Icon d="bot" s={92} c="#fff" /></span>}<div><div style={txt(54, 900)}>{i ? 'May, a real person' : 'Automatic reply'}</div><div style={{...txt(42, 700, '#41566A'), marginTop: 4}}>{i ? (f >= wc ? 'Can see every message' : 'Takes over the chat') : f >= wh ? 'Calls a person for this' : 'For simple questions'}</div></div></div>)}
      </Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: scattered notes become one inbox. */
export const Remake: React.FC = () => {
  const f = useCurrentFrame();
  const [wi, sc, or, cv, he, cl, ti, fo, cu, ch, up] = [at(10, 'willow'), at(10, 'scattered'), at(10, 'organised'), at(10, 'conversations'), at(10, 'helpful'), at(10, 'catalogue'), at(10, 'timely'), at(10, 'follow'), at(10, 'customers'), at(10, 'choose'), at(10, 'updates')];
  const k = tw(f, or - 6, cv);
  const N: [Who, string, number, number, number, string][] = [['nia', 'Green sofa?', 90, 610, -7, '#fff'], ['leo', 'Lamp price?', 540, 680, 6, '#FFE3B0'], ['raj', 'Open today?', 130, 930, 5, SKY], ['may', 'Delivery?', 560, 1010, -5, '#FFDAD1']];
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={150} mark={5} items={[['imagine', 'Willow Home', 0, wi], ['with', 'Scattered chats', sc - 3, sc], ['now, chats are', 'Organised', or - 3, or], ['helpful', 'Catalogue links', he, cl], ['timely', 'Follow-up', ti, fo], ['and customers', 'Choose', cu, ch]]} />
      <Rise a={-4} box={[70, 436, 940, 116]} style={{borderRadius: 80, background: LEAF, border: 0, display: 'flex', alignItems: 'center', gap: 22, padding: '0 20px'}}><Willow size={86} /><span style={txt(44, 900, '#fff')}>Willow Home Furnishings</span></Rise>
      <div style={{...card, ...abs(60, 585, 960, 845), borderRadius: 50, overflow: 'hidden', opacity: lin(k, 0, 0.6), scale: String(0.92 + 0.08 * k), background: '#EDF1F8'}}>
        <div style={{position: 'absolute', left: 340, top: 0, bottom: 0, right: 0, display: 'flex', flexDirection: 'column', gap: 18, padding: 26}}>
          <Bub a={or + 6} s={42}>Do you have this in green?</Bub>
          {f >= he ? <div style={{alignSelf: 'flex-end', width: 440, borderRadius: 40, overflow: 'hidden', background: '#CFE8FF', scale: String(snap(f, he)), transformOrigin: '100% 100%', flexShrink: 0}}><div style={{height: 230}}><Pic kind="sofa" zoom={1 + 0.03 * Math.sin(f / 12)} /></div><div style={{padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={txt(38, 900)}>Green sofa</span><span style={{...txt(34, 900, C.night), background: f >= cl ? C.cyan : '#fff', borderRadius: 30, padding: '6px 22px'}}>Open</span></div></div> : null}
          <Bub a={ti} me s={40} style={{display: 'flex', gap: 18, alignItems: 'center', background: '#FFF0C9'}}><Icon d="cal" s={50} />Follow up: Friday{f >= fo ? <Tick size={48} on={snap(f, fo)} /> : null}</Bub>
        </div>
        <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: 150, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px 0 40px', opacity: lin(f, cu - 4, cu + 4), translate: `0 ${(1 - glide(f, cu - 4)) * 150}px`, zIndex: 6, borderTop: `7px solid ${C.cyan}`}}><span style={txt(46, 900)}>Updates for me?</span><div style={{display: 'flex', gap: 16}}>{['Yes', 'No'].map((t, i) => { const sel = f >= ch && (f < up ? Math.floor((f - ch) / 14) % 2 : 0) === i; return <span key={t} style={{...txt(46, 900, C.navy), background: sel ? C.cyan : '#E3E9EF', borderRadius: 40, padding: '14px 44px'}}>{t}</span>; })}</div></div>
      </div>
      {N.map(([w, t, x, y, r, c], i) => <div key={w} style={{position: 'absolute', left: mix(x, 60, k), top: mix(y, 585 + i * 172, k) + Math.sin(f / 11 + i * 2) * 10 * (1 - k), width: mix(430, 330, k), height: mix(200, 172, k), rotate: `${r * (1 - k)}deg`, background: k > 0.9 ? (i ? '#fff' : '#CFE8FF') : c, borderRadius: mix(36, i ? 0 : 6, k), borderTopLeftRadius: mix(36, i ? 0 : 50, k), borderBottom: k > 0.9 ? '3px solid #DDE5EC' : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxShadow: k > 0.9 ? undefined : '0 18px 40px rgba(30,60,90,.25)', opacity: lin(f, 2 + i * 3, 9 + i * 3), zIndex: 3}}><Face who={w} size={mix(120, 88, k)} /><span style={{...txt(mix(44, 32, k), 850), whiteSpace: 'nowrap'}}>{t}</span></div>)}
      <div style={{position: 'absolute', right: 30, top: 456, rotate: '5deg', zIndex: 7}}>{f < or - 6 ? <Pill at={sc} tone="bad" size={50}>Before</Pill> : <Pill at={cv} tone="good" size={50}>After</Pill>}</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. Browse, like, book a visit. */
export const Visit: React.FC = () => {
  const f = useCurrentFrame();
  const [se, gr, li, bo, vi] = [at(11, 'sees'), at(11, 'green'), at(11, 'likes'), at(11, 'books'), at(11, 'visit')];
  const k = hop(f, [[-20, 0], [se - 4, 1], [gr - 4, 2]], glide);
  const S = [CORAL, GRAPE, LEAF];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={160} mark={2} items={[['they see the', 'Green sofa', 0, gr], ['they', 'Like it', li - 3, li], ['and book a', 'Showroom visit', bo, vi]]} />
      <Rise a={-6} box={[60, 450, 960, 560]} style={{borderRadius: 60, overflow: 'hidden', border: `9px solid ${f >= gr ? C.cyan : '#fff'}`}}>{S.map((c, i) => <div key={c} style={{position: 'absolute', left: (i - k) * 942, top: 0, width: 942, height: '100%'}}><Pic kind="sofa" c={c} wall={['#FBE7DF', '#E9E4F6', '#E3F3EA'][i]} zoom={1.05 + 0.02 * Math.sin(f / 14)} /></div>)}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, ...center, gap: 22}}>{S.map((c, i) => <span key={c} style={{width: 58, height: 58, borderRadius: 58, background: c, border: '6px solid #fff', outline: `6px solid ${Math.round(k) === i ? C.navy : 'transparent'}`}} />)}</div>
        {f >= li - 2 ? <div style={{...center, position: 'absolute', right: 34, top: 34, width: 150, height: 150, borderRadius: 150, background: '#fff', scale: String(snap(f, li - 2) * (1 + 0.08 * Math.sin(f / 4)))}}><svg width="90" height="90" viewBox="0 0 100 100"><path d={IC.heart} fill={CORAL} /></svg></div> : null}</Rise>
      <div style={{position: 'absolute', left: 60, top: 1060 + Math.sin(f / 11) * 6}}><Face who="nia" size={300} ring={SUN} mood={1.4} /></div>
      {f >= bo - 6 ? <div style={{...card, ...abs(400, 1050, 620, 340), borderRadius: 54, overflow: 'hidden', scale: String(snap(f, bo - 6)), transformOrigin: '0 100%', boxSizing: 'border-box', border: `7px solid ${f >= vi ? C.cyan : '#fff'}`}}><div style={{...center, gap: 20, height: 104, background: GRAPE, ...txt(46, 900, '#fff')}}><Icon d="cal" s={56} c="#fff" />Showroom visit</div><div style={{...center, height: 220, gap: 28}}><div><div style={txt(58, 900)}>Saturday</div><div style={txt(46, 700, C.slate)}>11 o’clock</div></div>{f >= vi ? <Tick size={120} on={snap(f, vi)} /> : null}</div></div> : null}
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
      <Heads dark top={620} size={150} mark={1} items={[['make every conversation', 'Count', 0, at(12, 'count')], ['connect', 'Smarter', at(12, 'connect'), at(12, 'smarter')]]} />
      <CommentBox word="CHAT" from={at(12, 'comment')} typeAt={at(12, 'chat')} />
    </AbsoluteFill>
  );
};
