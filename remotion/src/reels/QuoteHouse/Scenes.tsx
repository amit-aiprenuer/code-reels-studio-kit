import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, hop, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {Face, INK, Kitchen, Shadow, Stone, SUN, Who, World} from './house';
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
  mail: 'M8 22 H92 V80 H8 Z M10 26 L50 56 L90 26', phone: 'M24 10 L40 14 L44 34 L34 42 C40 56 48 64 60 68 L70 58 L88 64 L90 80 C84 90 76 92 68 90 C38 82 18 58 12 30 C10 20 16 12 24 10 Z', form: 'M20 8 H80 V92 H20 Z M34 30 H66 M34 48 H66 M34 66 H54', chat: 'M10 16 H90 V70 H46 L26 88 V70 H10 Z',
  user: 'M50 10 A18 18 0 1 1 49.9 10 M14 90 C14 64 32 58 50 58 S86 64 86 90', link: 'M40 60 L60 40 M46 30 L58 18 C76 2 98 24 82 42 L70 54 M54 70 L42 82 C24 98 2 76 18 58 L30 46', clock: 'M50 8 A42 42 0 1 1 49.9 8 M50 26 V52 L68 62', chart: 'M10 88 H92 M22 88 V58 M46 88 V38 M70 88 V52 M88 88 V18', horn: 'M10 40 V62 H28 L74 84 V18 L28 40 Z M86 40 C92 46 92 56 86 62', page: 'M10 12 H90 V88 H10 Z M10 32 H90 M26 50 H54 M26 66 H46 M64 48 H78 V72 H64 Z', hub: 'M50 38 A12 12 0 1 1 49.9 38 M50 38 V12 M50 62 V88 M38 50 H12 M62 50 H88', flow: 'M10 20 H40 V44 H10 Z M60 56 H90 V80 H60 Z M40 32 H76 V52 M70 44 L76 54 L84 44', bell: 'M50 10 C28 10 26 34 26 50 L16 70 H84 L74 50 C74 34 72 10 50 10 Z M40 80 C42 92 58 92 60 80',
};
const Icon: React.FC<{d: keyof typeof IC; s: number; c?: string; w?: number}> = ({d, s, c = C.navy, w = 8}) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0, overflow: 'visible'}}><path d={IC[d]} /></svg>;
const Tag: React.FC<{children: React.ReactNode; c?: string; bg?: string; s?: number}> = ({children, c = C.navy, bg = '#fff', s = 34}) => <span style={{...txt(s, 800, c), background: bg, borderRadius: s * 1.4, padding: `${s * 0.24}px ${s * 0.7}px`, whiteSpace: 'nowrap'}}>{children}</span>;
const Page: React.FC<{box: [number, number, number, number]; a?: number; glow?: string; children: React.ReactNode}> = ({box, a = -6, glow, children}) => <Rise a={a} box={box} style={{borderRadius: 44, overflow: 'hidden', border: `7px solid ${glow ?? '#fff'}`, boxShadow: glow ? `0 0 90px ${glow}77` : '0 34px 80px rgba(0,0,0,.35)'}}><div style={{height: 64, background: '#E7EDF2', display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 26}}>{['#F2766B', '#F5BF4F', '#62C554'].map((c) => <span key={c} style={{width: 20, height: 20, borderRadius: 20, background: c}} />)}</div>{children}</Rise>;

/** 1. SCRIPT scene 1: a crowd pours through; only a few raise a hand. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [vi, me, po, re, st] = [at(0, 'visitors'), at(0, 'mean'), at(0, 'potential'), at(0, 'ready'), at(0, 'step')];
  const pick: Record<number, Who> = {9: 'sam', 17: 'mia', 20: 'joe'};
  const fade = lin(f, me, me + 14);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={155} mark={3} items={[['more website', 'Visitors', -40, -30], ["don't always mean", 'More business', at(0, "don't"), at(0, 'more', 1)], ['you need', 'Customers', at(0, 'what'), po], ['who are ready for the', 'Next step', re, at(0, 'next')]]} />
      <div style={{...card, position: 'absolute', left: 70, top: 440, width: 940, height: 980, borderRadius: 54, background: 'rgba(9,28,56,.82)', border: '4px solid #3B77B0', overflow: 'hidden'}}>
        {Array.from({length: 35}, (_, i) => { const r = Math.floor(i / 5), c = i % 5; const who = pick[i]; const x = 40 + c * 176, y = 30 + r * 176 - ((f * 1.2) % 176) * (f < me ? 1 : 0) - (f >= me ? (me * 1.2) % 176 : 0); const hot = who && f >= po - 4; const a = hot ? 1 : 1 - 0.78 * fade; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 150, height: 160, ...center, opacity: a * (f < vi ? 0.8 : 1), scale: String(hot ? 1 + 0.1 * snap(f, po - 4) : 1), zIndex: hot ? 2 : 1}}>{hot ? <Face who={who} size={156} ring={C.cyan} /> : <Shadow size={112} c={['#7F98B4', '#91A9C3', '#6E88A6'][i % 3]} />}</div>; })}
      </div>
      {f >= re ? <div style={{position: 'absolute', left: 0, right: 0, top: 1290, ...center, scale: String(snap(f, re) * (1 + 0.04 * Math.sin((f - st) / 5))), zIndex: 4}}><Tag s={56} bg={C.cyan} c={C.night}>Ready to ask</Tag></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. Visitors look and leave; one request becomes a person you can call. */
export const One: React.FC = () => {
  const f = useCurrentFrame();
  const [lo, le, on, qu, no, ca, ld] = [at(1, 'look'), at(1, 'leave'), at(1, 'one'), at(1, 'quote'), at(1, 'now'), at(1, 'call'), at(1, 'lead')];
  const press = lin(f, qu, qu + 10);
  const flip = tw(f, no - 2, no + 14);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} mark={3} items={[['many people look and', 'Leave', 0, le], ['one asks for', 'A quote', on, qu], ['now you know', 'Who to call', no, at(1, 'who')], ['that is', 'A lead', at(1, 'that'), ld]]} />
      <Page box={[190, 440, 700, 560]} glow={f >= qu ? C.cyan : undefined}><div style={{height: 270}}><Kitchen done={0.5 + 0.35 * Math.sin(f / 26)} /></div><div style={{...txt(46, 900), padding: '22px 34px 8px'}}>A kitchen you will love</div><div style={{...center, margin: '14px 34px', height: 100, borderRadius: 54, background: press > 0.5 ? C.cyan : C.blue, ...txt(46, 900, C.night), scale: String(1 - 0.07 * Math.sin(Math.PI * press))}}>{press > 0.5 ? 'Quote requested' : 'Ask for a quote'}</div></Page>
      {Array.from({length: 6}, (_, i) => { const a = i * 4 - 6, inn = glide(f, a), go = tw(f, le - 6 + i * 3, le + 16 + i * 3); const x = 60 + i * 164; return <div key={i} style={{position: 'absolute', left: x + (i < 3 ? -1 : 1) * go * 700, top: mix(1500, 1050, inn) + (f > lo ? Math.sin(f / 6 + i) * 6 : 0), opacity: (1 - lin(go, 0.5, 1)) * inn}}><Shadow size={140} /></div>; })}
      {f >= on - 4 ? <Rise a={on - 4} box={[110, 1050, 860, 370]} style={{borderRadius: 50, background: '#fff', border: `7px solid ${flip > 0.5 ? C.cyan : '#fff'}`, display: 'flex', alignItems: 'center', gap: 40, padding: '0 44px'}}>{flip < 0.5 ? <Shadow size={210} /> : <Face who="sam" size={236} ring={C.cyan} />}<div><div style={txt(58, 900)}>{flip < 0.5 ? 'Someone' : 'Sam Rivera'}</div><div style={{...txt(42, 700, C.slate), marginTop: 6}}>{flip < 0.5 ? 'asks for a quote' : 'Kitchen, this spring'}</div>{f >= ca - 4 ? <div style={{...center, display: 'inline-flex', gap: 18, marginTop: 22, background: C.blue, borderRadius: 60, padding: '16px 40px', ...txt(46, 900, C.night), scale: String(snap(f, ca - 4))}}><Icon d="phone" s={44} c={C.night} />Call Sam</div> : null}</div>{f >= ld - 2 ? <div style={{position: 'absolute', right: 26, top: -44, rotate: '6deg'}}><Pill at={ld - 2} tone="good" size={58}>Lead</Pill></div> : null}</Rise> : null}
      {f >= on && f < no + 4 ? <Cursor x={hop(f, [[on, 1040], [on + 6, 660]], glide)} y={hop(f, [[on, 1500], [on + 6, 920]], glide)} press={press} /> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: a pipe with four leaks. */
export const Leaks: React.FC = () => {
  const f = useCurrentFrame();
  const [un, di, sl, po, va, aw] = [at(2, 'unqualified'), at(2, 'disconnected'), at(2, 'slow'), at(2, 'poor'), at(2, 'valuable'), at(2, 'away')];
  const L: [string, string, number][] = [['Wrong', 'enquiries', un], ['Channels', 'not joined', di], ['Slow', 'follow-up', sl], ['Poor', 'tracking', po]];
  const n = L.filter(([, , a]) => f >= a).length;
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={155} mark={4} items={[['four leaks: the', 'Wrong people', 0, at(2, 'enquiries')], ['nothing is', 'Connected', di, at(2, 'channels')], ['the reply is', 'Too slow', sl, at(2, 'follow-ups')], ['nobody is', 'Tracking', po, at(2, 'tracking')], ['good chances', 'Slip away', va, at(2, 'slip')]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <rect x="-20" y="520" width="1120" height="150" fill="#4A6E92" /><rect x="-20" y="536" width="1120" height="118" fill="#173A5E" /><rect x="-20" y="520" width="1120" height="26" fill="#9CC4E8" opacity=".5" />
        {[40, 300, 560, 820, 1040].map((x) => <rect key={x} x={x - 16} y="502" width="34" height="186" rx="10" fill="#6E93B8" />)}
        {Array.from({length: 13}, (_, i) => { const x = ((i * 95 + f * 7) % 1240) - 80; const alive = x < 1080 - n * 200 || n === 0; return <circle key={i} cx={x} cy={595 + Math.sin(i * 2 + f / 9) * 16} r="24" fill={C.cyan} opacity={alive ? 0.95 : 0.15} />; })}
        {L.map(([t, , a], i) => { const x = 170 + i * 260; if (f < a) return null; return <g key={t}><path d={`M${x - 34} 672 l14 -26 l16 18 l18 -26 l14 24 l16 -10 v28 z`} fill="#061423" stroke={C.red} strokeWidth="6" />{Array.from({length: 7}, (_, k) => { const q = (f - a + k * 9) % 60; return f - a + 60 - q > 0 && f >= a + (k ? 0 : 0) ? <g key={k} opacity={1 - lin(q, 44, 58)}><path d={`M${x + Math.sin(k * 3) * 16} ${680 + q * q * 0.2} c-16 26 -20 34 -20 42 a20 20 0 0 0 40 0 c0 -8 -4 -16 -20 -42 z`} fill={C.cyan} /></g> : null; })}</g>; })}
      </svg>
      {L.map(([t, u, a], i) => <Rise key={t} a={-4 + i * 3} box={[60 + (i % 2) * 490, 900 + Math.floor(i / 2) * 266, 470, 240]} style={{...card, borderRadius: 46, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', background: f >= a ? '#3A1C24' : '#fff', border: `6px solid ${f >= a ? C.red : '#fff'}`}}><div style={{scale: String(f >= a ? snap(f, a) : 1)}}>{f >= a ? <Tick size={96} bad /> : <Icon d={(['user', 'link', 'clock', 'chart'] as const)[i]} s={96} />}</div><div><div style={txt(54, 900, f >= a ? '#FFD9D3' : C.navy)}>{t}</div><div style={txt(42, 700, f >= a ? '#F2B0A6' : C.slate)}>{u}</div></div></Rise>)}
      {f >= aw - 4 ? <div style={{position: 'absolute', right: 60, top: 720, rotate: '5deg', zIndex: 5}}><Pill at={aw - 4} tone="bad" size={54}>Gone</Pill></div> : null}
    </AbsoluteFill>
  );
};

/** 4. Requests everywhere, the same person twice, and no owner. */
export const Mess: React.FC = () => {
  const f = useCurrentFrame();
  const [em, mi, sa, tw2, no, an] = [at(3, 'email'), at(3, 'missed'), at(3, 'same'), at(3, 'twice'), at(3, 'nobody'), at(3, 'answer')];
  const K: [keyof typeof IC, string, string, number, number, number, number, Who][] = [['mail', 'Email', 'Ana: a new roof', em - 6, 70, 460, -4, 'ana'], ['phone', 'Missed call', 'Joe, at 4:10', mi - 6, 480, 690, 5, 'joe'], ['form', 'Web form', 'Mia: a bathroom', sa - 6, 60, 930, -3, 'mia'], ['chat', 'Message', 'Mia: a bathroom', tw2 - 6, 470, 1140, 4, 'mia']];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={160} mark={3} items={[['an email', 'Here', 0, at(3, 'here')], ['a missed call', 'There', at(3, 'a', 1), at(3, 'there')], ['the same person', 'Twice', at(3, 'the'), tw2], ['who should', 'Answer?', no, an]]} />
      {K.map(([ic, t, d, a, x, y, r, w], i) => { const dup = i >= 2 && f >= tw2 + 6; return f >= a ? <div key={t} style={{...card, position: 'absolute', left: x, top: y, width: 550, height: 230, boxSizing: 'border-box', borderRadius: 44, border: `7px solid ${dup ? C.red : '#fff'}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px', rotate: `${r + (1 - snap(f, a)) * 16 + Math.sin(f / 16 + i) * 1.2}deg`, scale: String(0.7 + 0.3 * snap(f, a)), opacity: lin(f, a, a + 4), zIndex: i + 1}}><Face who={w} size={140} /><div><div style={{display: 'flex', alignItems: 'center', gap: 14, ...txt(46, 900)}}><Icon d={ic} s={42} c={ic === 'phone' ? C.red : C.blue} w={10} />{t}</div><div style={{...txt(37, 700, C.slate), marginTop: 8}}>{d}</div></div></div> : null; })}
      {f >= tw2 + 6 ? <div style={{position: 'absolute', left: 430, top: 1105, zIndex: 8, scale: String(snap(f, tw2 + 6))}}><Tag s={42} bg={C.red} c="#fff">Same person</Tag></div> : null}
      {f >= no - 4 ? <div style={{...center, position: 'absolute', left: 230, top: 760, width: 620, height: 330, borderRadius: 60, background: C.night, border: `7px dashed ${C.cyan}`, boxSizing: 'border-box', gap: 34, zIndex: 9, scale: String(snap(f, no - 4)), boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}><span style={{...center, width: 170, height: 170, borderRadius: 170, border: `7px dashed ${C.ice}`, boxSizing: 'border-box', ...txt(110, 900, C.cyan)}}>?</span><div style={txt(58, 900, '#fff')}>No owner</div></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: attract, capture, follow up, as one working pipe. */
export const Flow: React.FC = () => {
  const f = useCurrentFrame();
  const [at1, cp, cr, fo] = [at(4, 'attracts'), at(4, 'captures'), at(4, 'creates'), at(4, 'follow')];
  const S: [string, string, number, keyof typeof IC, string][] = [['Attract', 'people who are interested', at1, 'horn', '#BFE6FF'], ['Capture', 'the details that matter', cp, 'form', '#FFE3A6'], ['Enquiry', 'a real request, in writing', cr, 'chat', '#F9CDBD'], ['Follow up', 'by your sales team', fo, 'phone', '#CFEBCB']];
  const k = hop(f, [[-10, 0], ...S.map(([, , a], i) => [a - 4, i + 1] as [number, number])], glide);
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={155} mark={3} items={[['lead generation', 'Attracts', 0, at1], ['it', 'Captures', cp - 4, cp], ['and creates', 'Enquiries', at(4, 'and'), at(4, 'enquiries')], ['your team can', 'Follow up', at(4, 'your'), fo]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none" strokeLinecap="round"><path d="M190 440 V1430" stroke="#5D86A8" strokeWidth="84" /><path d="M190 440 V1430" stroke="#D8ECF8" strokeWidth="60" /><path d="M190 440 V1430" stroke={C.blue} strokeWidth="60" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, k / 4)} />{Array.from({length: 7}, (_, i) => { const y = 450 + ((f * 7 + i * 142) % 990); return y < 440 + (k / 4) * 990 ? <circle key={i} cx="190" cy={y} r="13" fill="#fff" opacity=".85" /> : null; })}</svg>
      {S.map(([t, d, a, ic, c], i) => { const on = f >= a - 4; return <React.Fragment key={t}><div style={{...center, position: 'absolute', left: 112, top: 478 + i * 238, width: 156, height: 156, borderRadius: 156, background: on ? c : '#EEF3F6', border: `9px solid ${on ? INK : '#A9BCCB'}`, boxSizing: 'border-box', scale: String(1 + 0.12 * Math.sin(Math.PI * lin(f, a - 4, a + 8))), zIndex: 2}}><Icon d={ic} s={78} c={on ? INK : '#A9BCCB'} /></div><Rise a={-4 + i * 4} box={[310, 462 + i * 238, 710, 188]} from={[300, 0]} style={{borderRadius: 46, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 44, border: `6px solid ${on ? c : '#fff'}`}}><div style={txt(62, 900, on ? C.navy : '#8C9BA8')}>{t}</div><div style={txt(41, 700, on ? C.slate : '#9FACB7')}>{d}</div></Rise></React.Fragment>; })}
    </AbsoluteFill>
  );
};

/** 6. A short form: three helpful questions and clear permission. */
export const Form: React.FC = () => {
  const f = useCurrentFrame();
  const [jo, wh, wn, ma, yo] = [at(5, 'job'), at(5, 'where'), at(5, 'start'), at(5, 'may'), at(5, 'you', 1)];
  const Q: [string, string, number][] = [['What is the job?', 'New kitchen', jo], ['Where is it?', 'Maple Street', wh + 4], ['When do you want to start?', 'This spring', wn]];
  const type = (s: string, a: number) => s.slice(0, Math.max(0, Math.floor((f - a) / 1.4)));
  const tick = f >= yo - 2;
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={155} mark={4} items={[['a good form asks', 'What helps', 0, at(5, 'what')], ['what is', 'The job?', at(5, 'what', 1), jo], ['and', 'Where?', wh - 3, wh], ['and', 'When?', at(5, 'when') - 3, at(5, 'when')], ['may we', 'Contact you?', at(5, 'and'), at(5, 'contact')]]} />
      <Page box={[80, 440, 920, 990]} glow={tick ? C.cyan : undefined}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 40px 8px'}}><Stone size={86} /><div><div style={txt(46, 900)}>Ask for a quote</div><div style={txt(33, 700, C.slate)}>Stonehaven Renovations</div></div></div>
        {Q.map(([q, a, t], i) => { const hot = f >= t - 14 && f < (Q[i + 1]?.[2] ?? ma) - 14; return <div key={q} style={{margin: '18px 40px 0'}}><div style={txt(38, 800, f >= t - 14 ? C.navy : '#8C9BA8')}>{q}</div><div style={{height: 104, borderRadius: 26, marginTop: 8, border: `6px solid ${hot ? C.blue : '#D5DFE6'}`, background: '#F7FAFC', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', ...txt(46, 800)}}><span>{type(a, t + 2)}{hot && Math.floor(f / 8) % 2 ? <span style={{color: C.blue}}>|</span> : null}</span>{f >= t + 2 + a.length * 1.4 + 4 ? <Tick size={52} on={snap(f, t + 2 + a.length * 1.4 + 4)} /> : null}</div></div>; })}
        <div style={{display: 'flex', alignItems: 'center', gap: 24, margin: '28px 40px 0', padding: '18px 24px', borderRadius: 30, background: f >= ma ? '#E3FBFB' : '#F1F5F8'}}><span style={{...center, width: 78, height: 78, borderRadius: 20, border: `6px solid ${f >= ma ? C.blue : '#B9C7D2'}`, boxSizing: 'border-box', background: '#fff', flexShrink: 0}}>{tick ? <Tick size={58} on={snap(f, yo - 2)} /> : null}</span><span style={txt(42, 800)}>Yes, you may contact me</span></div>
      </Page>
      {f >= ma - 6 ? <Cursor x={hop(f, [[ma - 6, 1000], [ma, 175]], glide)} y={hop(f, [[ma - 6, 1540], [ma, 1370]], glide)} press={lin(f, yo - 2, yo + 10)} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 7. The one outside fact: a text first. */
export const Text: React.FC = () => {
  const f = useCurrentFrame();
  const [li, su, n, tx, m] = [at(6, 'like'), at(6, 'survey'), at(6, '51%'), at(6, 'text'), at(6, '29%')];
  const g51 = tw(f, n - 4, n + 24), g29 = tw(f, m - 4, m + 16);
  const bar = (label: string, h: number, v: number, a: number, c: string, sub: string) => <div style={{width: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: 690}}><div style={{opacity: lin(f, a - 4, a)}}><Odometer to={v} at={a - 4} frames={24} suffix="%" style={{fontSize: 120, color: C.navy}} /></div><div style={{width: 230, height: 14 + h * 8.4, borderRadius: '34px 34px 10px 10px', background: c, position: 'relative', overflow: 'hidden', marginTop: 10}}><div style={{...center, position: 'absolute', bottom: 24, left: 0, right: 0, opacity: h > 14 ? 1 : 0}}><Icon d="chat" s={110} c={C.night} w={7} /></div></div><div style={{...txt(50, 900), marginTop: 14}}>{label}</div><div style={txt(34, 700, C.slate)}>{sub}</div></div>;
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={155} mark={2} items={[['reply the way', 'People like', 0, li], ['in a survey, half of', 'Homeowners', at(6, 'in'), at(6, 'homeowners')], ['wanted, as first contact,', 'A text', at(6, 'preferred'), tx], ['one year before, only', '29%', at(6, 'a', 3), m]]} />
      <Rise a={-4} box={[70, 440, 940, 990]} style={{borderRadius: 54}}>
        {f < n - 6 ? <div style={{position: 'absolute', inset: 0, ...center, flexDirection: 'column', gap: 30, opacity: 1 - lin(f, n - 14, n - 7)}}><div style={{display: 'flex', alignItems: 'flex-end', gap: 24}}><Face who="kai" size={170} ring={SUN} /><div style={{...txt(50, 800), background: '#E6F3FF', borderRadius: '44px 44px 44px 8px', padding: '28px 36px', width: 560, scale: String(snap(f, 4)), transformOrigin: '0 100%'}}>Hi Sam, thanks for your request. Is Tuesday good for a call?</div></div>{f >= li ? <div style={{display: 'flex', alignItems: 'flex-end', gap: 24, alignSelf: 'flex-end', marginRight: 40}}><div style={{...txt(50, 800, C.night), background: C.cyan, borderRadius: '44px 44px 8px 44px', padding: '28px 36px', scale: String(snap(f, li)), transformOrigin: '100% 100%'}}>Yes, perfect</div><Face who="sam" size={170} ring={C.cyan} /></div> : null}</div> : null}
        <div style={{position: 'absolute', left: 60, right: 60, top: 96, display: 'flex', justifyContent: 'space-around', opacity: lin(f, n - 8, n - 2)}}>{bar('Before', g29 * 29, 29, m, '#B9CBDA', 'a year before')}{bar('Latest', g51 * 51, 51, n, C.cyan, 'want a text first')}</div>
        <div style={{position: 'absolute', left: 30, right: 30, bottom: 34, textAlign: 'center', ...txt(34, 700, '#41566A'), opacity: lin(f, su, su + 8)}}>Source: Modernize, Homeowner Insights Report</div>
      </Rise>
    </AbsoluteFill>
  );
};

/** 8. SCRIPT scene 4: four parts, joined by one line. */
export const Parts: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(7, 'connect');
  const S: [string, string, number, keyof typeof IC, string][] = [['Campaigns', 'Google and Meta', at(7, 'google'), 'horn', '#BFE6FF'], ['Landing pages', 'made to get requests', at(7, 'landing'), 'page', '#FFE3A6'], ['CRM', 'your customer list', at(7, 'crm'), 'hub', '#F9CDBD'], ['Follow-up', 'smart reminders', at(7, 'follow-up'), 'flow', '#CFEBCB']];
  const pos: [number, number][] = [[60, 450], [560, 450], [560, 950], [60, 950]];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We connect', at(7, 'at'), g]]} />
      <div style={{...center, ...abs(120, 560, 840, 660), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, S[0][2] - 10, S[0][2] - 3)), scale: String(1 - 0.2 * glide(f, S[0][2] - 10))}}><Logo w={700} /></div>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none">{['M500 680 H580', 'M790 890 V970', 'M580 1180 H500'].map((d, i) => <path key={d} d={d} stroke={C.blue} strokeWidth="26" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, S[i + 1][2] - 8, S[i + 1][2] + 2)} opacity={f >= S[i + 1][2] - 8 ? 1 : 0} />)}</svg>
      {S.map(([t, d, a, ic, c], i) => { if (f < a - 5) return null; const p = snap(f, a - 5); return <div key={t} style={{...card, ...center, flexDirection: 'column', gap: 18, position: 'absolute', left: pos[i][0], top: pos[i][1], width: 460, height: 460, borderRadius: 56, background: '#fff', border: `8px solid ${c}`, boxSizing: 'border-box', scale: String(0.7 + 0.3 * p), opacity: lin(f, a - 5, a), rotate: `${(1 - p) * (i % 2 ? 12 : -12)}deg`}}><div style={{...center, width: 190, height: 190, borderRadius: 190, background: c}}><Icon d={ic} s={104} c={INK} /></div><div style={txt(56, 900)}>{t}</div><div style={txt(39, 700, C.slate)}>{d}</div></div>; })}
    </AbsoluteFill>
  );
};

/** 9. One place, doubles joined, one owner, one reminder. */
export const Card: React.FC = () => {
  const f = useCurrentFrame();
  const [la, pl, jo, on, ow, re, se] = [at(8, 'lands'), at(8, 'place'), at(8, 'joined'), at(8, 'one', 1), at(8, 'owns'), at(8, 'reminder'), at(8, 'set')];
  const j = tw(f, jo - 6, jo + 8);
  const mini: [keyof typeof IC, string, number][] = [['mail', 'Email', 0], ['form', 'Web form', 4], ['chat', 'Message', 8]];
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={160} mark={3} items={[['every request, in', 'One place', 0, at(8, 'one')], ['doubles are', 'Joined', at(8, 'doubles'), jo], ['with', 'One owner', on, ow], ['and a', 'Reminder', at(8, 'and'), re]]} />
      <div style={{position: 'absolute', left: 60, right: 60, top: 440, display: 'flex', gap: 24}}>{mini.map(([ic, t, a], i) => { const p = tw(f, la + i * 4, la + 12 + i * 4); return <div key={t} style={{...card, ...center, gap: 18, flex: 1, height: 130, borderRadius: 40, ...txt(42, 900), translate: `${(1 - i) * 320 * p * 0.6}px ${p * 190}px`, scale: String(1 - 0.4 * p), opacity: lin(f, a - 6, a) * (1 - lin(p, 0.6, 1))}}><Icon d={ic} s={50} c={C.blue} w={10} />{t}</div>; })}</div>
      {[1, 0].map((k) => { const back = k === 1; return <Rise key={k} a={2} box={[100, 610, 880, 470]} style={{borderRadius: 54, border: `7px solid ${f >= pl && !back ? C.cyan : '#fff'}`, padding: '36px 44px', translate: back ? `${(1 - j) * 34}px ${(1 - j) * 40}px` : `${(1 - j) * -16}px 0px`, rotate: back ? `${(1 - j) * 5}deg` : `${(1 - j) * -1.5}deg`, opacity: lin(f, 2, 9) * (back ? 1 - lin(j, 0.7, 1) : 1), background: back ? '#DDE7EE' : '#fff'}}><div style={{display: 'flex', alignItems: 'center', gap: 34}}><Face who="mia" size={190} ring="#E3EAF0" /><div><div style={txt(62, 900)}>Mia Chen</div><div style={txt(42, 700, C.slate)}>Bathroom, two weeks</div></div></div>{back ? null : <div style={{display: 'flex', gap: 18, marginTop: 34}}><Tag s={38} bg="#E6F3FF">Web form</Tag><Tag s={38} bg="#E6F3FF">Message</Tag>{f >= jo ? <span style={{scale: String(snap(f, jo))}}><Tag s={38} bg={C.cyan} c={C.night}>Joined</Tag></span> : null}</div>}</Rise>; })}
      {f >= on - 4 ? <Rise a={on - 4} box={[100, 1115, 425, 300]} from={[-240, 0]} style={{...card, ...center, flexDirection: 'column', gap: 10, borderRadius: 48, border: `7px solid ${SUN}`}}><Face who="kai" size={160} ring={SUN} /><div style={txt(44, 900)}>Kai owns this</div></Rise> : null}
      {f >= re - 6 ? <Rise a={re - 6} box={[555, 1115, 425, 300]} from={[240, 0]} style={{...card, ...center, flexDirection: 'column', gap: 14, borderRadius: 48, border: `7px solid ${C.blue}`}}><div style={{rotate: `${Math.sin((f - se) * 0.9) * 16 * Math.exp(-Math.abs(f - se) / 14)}deg`, transformOrigin: '50% 0'}}><Icon d="bell" s={130} c={C.blue} /></div><div style={txt(44, 900)}>Call at 10:00</div></Rise> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. SCRIPT scene 5, before. */
export const Lost: React.FC = () => {
  const f = useCurrentFrame();
  const [st, lo, qu] = [at(9, 'stonehaven'), at(9, 'losing'), at(9, 'quote')];
  const N: [string, number, number, number, string][] = [['Roof?', 90, 640, -9, '#FFE89A'], ['Call Joe', 420, 610, 6, '#BFE6FF'], ['Kitchen', 735, 660, -5, '#F9CDBD'], ['Who is Ana?', 130, 1010, 8, '#CFEBCB'], ['Mia, again', 455, 1040, -7, '#FFE89A'], ['Quote ...', 740, 1000, 10, '#BFE6FF']];
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={155} items={[['imagine', 'Stonehaven', 0, st], ['losing track of', 'Quote requests', lo, qu]]} />
      <Rise a={-4} box={[70, 436, 940, 130]} style={{borderRadius: 80, background: INK, border: 0, display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px'}}><Stone size={86} /><span style={txt(50, 900, '#fff')}>Stonehaven Renovations</span></Rise>
      {N.map(([t, x, y, r, c], i) => { const a = 2 + i * 3, q = Math.max(0, f - lo - 4 - ((i * 5) % 11) * 3); const off = i % 2 === 0 ? 1 : 0; return <div key={t} style={{...center, position: 'absolute', left: x + off * Math.sin(q / 9) * 70, top: y + off * q * q * 0.13, width: 270, height: 300, background: c, borderRadius: 14, boxShadow: '0 18px 36px rgba(30,40,50,.28)', rotate: `${r + off * Math.sin(q / 8) * 24}deg`, opacity: lin(f, a, a + 5) * (1 - off * lin(q, 40, 62)), scale: String(0.8 + 0.2 * snap(f, a)), ...txt(50, 900, INK), textAlign: 'center'}}><span style={{position: 'absolute', top: -14, left: 85, width: 100, height: 34, background: 'rgba(255,255,255,.75)', rotate: '-3deg'}} />{t}</div>; })}
      <div style={{position: 'absolute', right: 40, top: 530, rotate: '6deg', zIndex: 5}}><Pill at={lo} tone="bad" size={52}>Before</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5, after: a request walks through the pipeline. */
export const Board: React.FC = () => {
  const f = useCurrentFrame();
  const [pi, de, ow, fo, te] = [at(10, 'pipeline'), at(10, 'details'), at(10, 'ownership'), at(10, 'follow-up'), at(10, 'team')];
  const cols = ['New', 'In progress', 'Quote sent'];
  const k = hop(f, [[0, 0], [ow - 6, 1], [fo - 2, 2]], glide);
  const cx = 60 + k * 325;
  const mini = (w: Who, t: string, c: number, r: number, a: number) => <div key={t} style={{...card, position: 'absolute', left: 74 + c * 325, top: 690 + r * 176, width: 282, height: 156, borderRadius: 32, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box', opacity: lin(f, a, a + 6), scale: String(snap(f, a))}}><Face who={w} size={92} /><div style={txt(36, 900)}>{t}</div></div>;
  const chk: [string, number][] = [['Details', de], ['Owner', ow], ['Follow-up', fo]];
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} mark={4} items={[['now, one organised', 'Pipeline', 0, pi], ['with the right', 'Details', at(10, 'relevant'), de], ['a clear', 'Owner', at(10, 'clear'), ow], ['and a timely', 'Follow-up', at(10, 'and'), fo], ['the team answers', 'Every request', te, at(10, 'each')]]} />
      <Rise a={-4} box={[70, 436, 940, 116]} style={{borderRadius: 80, background: INK, border: 0, display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px'}}><Stone size={78} /><span style={txt(46, 900, '#fff')}>Stonehaven Renovations</span></Rise>
      {cols.map((c, i) => <Rise key={c} a={i * 4} box={[60 + i * 325, 580, 310, 850]} style={{borderRadius: 44, background: ['#E3F2FD', '#FFF1CC', '#DDF2DA'][i], boxShadow: '0 20px 50px rgba(20,50,70,.18)'}}><div style={{...center, height: 100, ...txt(43, 900)}}>{c}</div></Rise>)}
      {mini('joe', 'Deck', 0, 0, 12)}{mini('ana', 'Roof', 1, 0, 16)}{mini('lee', 'Tiles', 2, 0, 20)}
      <div style={{...card, position: 'absolute', left: cx - 6, top: 880 - Math.sin(Math.PI * (k % 1)) * 40 + Math.sin(f / 11) * 9, width: 322, height: 500, borderRadius: 40, border: `7px solid ${C.cyan}`, boxSizing: 'border-box', padding: '22px 22px', boxShadow: `0 26px 70px rgba(0,120,160,.4), 0 0 ${50 + 40 * Math.sin(f / 8)}px rgba(0,220,255,${0.7 * lin(f, te, te + 12)})`, rotate: `${Math.sin(Math.PI * (k % 1)) * 5 + Math.sin(f / 15) * 0.9}deg`, opacity: lin(f, 8, 15), zIndex: 4}}>
        <div style={{...center, flexDirection: 'column'}}><Face who="sam" size={130} ring={C.cyan} /><div style={{...txt(39, 900), marginTop: 6, whiteSpace: 'nowrap'}}>Sam, kitchen</div></div>
        {chk.map(([t, a]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18, ...txt(40, 800, f >= a ? C.navy : '#9FACB7')}}>{f >= a ? <Tick size={48} on={snap(f, a)} /> : <span style={{width: 48, height: 48, borderRadius: 48, border: '5px solid #C9D5DE', boxSizing: 'border-box'}} />}{t}</div>)}
      </div>
      <div style={{position: 'absolute', right: 34, top: 452, rotate: `${6 + Math.sin(f / 9) * 2.5}deg`, zIndex: 6}}><Pill at={te} tone="good" size={52}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 6 and its call to action. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={11} />
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0.88 * lin(f, 0, 14)}} /></Full>
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 6, 16), scale: String(0.92 + 0.08 * glide(f, 6))}}><Logo w={620} /></div>
      <Heads dark top={620} size={150} mark={4} items={[['build a stronger', 'Pipeline', 0, at(11, 'pipeline')], ['one good', 'Enquiry', at(11, 'one'), at(11, 'enquiry')], ['', 'Capture', at(11, 'capture') - 3, at(11, 'capture')], ['', 'Qualify', at(11, 'qualify') - 3, at(11, 'qualify')], ['and', 'Follow up', at(11, 'follow') - 3, at(11, 'follow')]]} />
      <CommentBox word="LEADS" from={at(11, 'comment')} typeAt={at(11, 'leads')} />
    </AbsoluteFill>
  );
};
