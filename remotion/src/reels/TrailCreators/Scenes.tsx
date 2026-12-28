import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Odometer, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {BARK, Badge, Bottle, CORAL, FOREST, Face, Lantern, MINT, Pack, Person, Place, SUN, Who, World} from './trail';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const Item: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => <svg width={size} height={size} viewBox="-180 -190 360 360" style={{flexShrink: 0, overflow: 'visible'}}>{children}</svg>;
const Ad: React.FC<{size?: number}> = ({size = 34}) => <span style={{...txt(size, 900, C.night), background: '#fff', borderRadius: size, padding: `${size * 0.2}px ${size * 0.6}px`, whiteSpace: 'nowrap'}}>#ad</span>;
/** The creator on the trail, holding the sample product. */
const Hike: React.FC<{f: number; who?: Who; zoom?: number}> = ({f, who = 'hiker', zoom = 1}) => <Place kind="hike" w="100%" h="100%" view={`${400 - 400 / zoom} ${420 - 420 / zoom} ${800 / zoom} ${840 / zoom}`}><g transform={`translate(60 ${330 + Math.sin(f / 9) * 6}) scale(1.35)`}><Person who={who} bare /></g><g transform={`translate(540 ${590 + Math.sin(f / 9 + 1) * 8}) rotate(8) scale(.92)`}><path d="M-30 250 C60 260 140 170 62 50" stroke="#C98A5E" strokeWidth="52" strokeLinecap="round" fill="none" /><Bottle /><g fill="#C98A5E"><rect x="22" y="0" width="52" height="24" rx="12" /><rect x="18" y="27" width="58" height="24" rx="12" /><rect x="24" y="54" width="50" height="24" rx="12" /></g></g></Place>;

/** 1. SCRIPT scene 1: creators in conversation, the brand still outside the circle. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [pe, re, br, ri] = [at(0, 'perspective'), at(0, 'recommendations'), at(0, 'brand'), at(0, 'right')];
  const cs: [Who, number, number, string, number][] = [['hiker', 300, 620, 'My honest view', pe - 4], ['camper', 780, 700, 'I take this one', re - 4], ['climber', 420, 990, 'Best for rain', re + 8]];
  const nod = (i: number) => Math.sin(f / 13 + i * 2) * 8;
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={155} mark={3} items={[['people follow', 'Creators', -24, 2], ['for their', 'Perspective', pe - 4, pe], ['and', 'Advice', at(0, 'and') - 2, re], ['is your brand in the', 'Right place?', at(0, 'is'), ri]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none"><path d="M300 620 L780 700 L420 990 Z" stroke={SUN} strokeWidth="7" strokeDasharray="4 22" strokeLinecap="round" strokeDashoffset={-f * 1.2} opacity=".8" /></svg>
      {cs.map(([w, x, y, t, a], i) => <React.Fragment key={w}><div style={{position: 'absolute', left: x - 130, top: y - 130 + nod(i), scale: String(0.6 + 0.4 * glide(f, -16 + i * 4)), filter: 'drop-shadow(0 20px 40px rgba(0,0,0,.45))'}}><Face who={w} size={260} ring={f >= a ? SUN : '#fff'} /></div>
        {f >= a ? <div style={{...center, position: 'absolute', left: [440, 560, 590][i], top: [470, 860, 1010][i], height: 104, padding: '0 38px', borderRadius: '56px 56px 56px 12px', background: '#fff', ...txt(46, 800), whiteSpace: 'nowrap', opacity: lin(f, a, a + 4), scale: String(snap(f, a)), zIndex: 2}}>{t}</div> : null}</React.Fragment>)}
      {f >= br - 6 ? <div style={{...center, position: 'absolute', left: 390, top: 1170, width: 300, height: 290, scale: String(snap(f, br - 6)), rotate: `${Math.sin(f / 10) * 3}deg`}}><svg width="300" height="290" viewBox="0 0 300 290" style={{position: 'absolute', inset: 0}}><circle cx="150" cy="145" r="134" fill="#E4F4EA" stroke="#fff" strokeWidth="7" strokeDasharray="22 18" strokeDashoffset={f} /></svg><div style={{position: 'relative', display: 'flex'}}><Item size={210}><Bottle /></Item></div><span style={{...center, position: 'absolute', right: -16, top: -6, width: 100, height: 100, borderRadius: 100, background: C.cyan, ...txt(66, 900, C.night), scale: String(1 + 0.1 * Math.sin(f / 5))}}>?</span></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A match cut: the bottle stays in place while the shelf becomes a mountain. */
export const Shelf: React.FC = () => {
  const f = useCurrentFrame();
  const [bo, day, cr, wh, ma] = [at(1, 'bottle'), at(1, 'day'), at(1, 'creator'), at(1, 'why'), at(1, 'matters')];
  const cut = f >= day;
  const push = 1 + 0.0015 * Math.max(0, f - day);
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} mark={2} items={[['on a shelf, it is', 'Just a bottle', 0, at(1, 'just')], ['on a day hike, a', 'Creator', at(1, 'on', 1), cr], ['shows', 'Why it matters', at(1, 'shows'), ma]]} />
      <Rise a={-4} box={[90, 440, 900, 990]} style={{borderRadius: 60, overflow: 'hidden', border: `7px solid ${cut ? C.cyan : '#fff'}`}}>
        {!cut ? <svg width="100%" height="100%" viewBox="0 0 900 990"><rect width="900" height="990" fill="#D9DEE3" /><rect y="120" width="900" height="26" fill="#A9B4BE" /><rect y="800" width="900" height="34" fill="#A9B4BE" /><rect y="834" width="900" height="156" fill="#C3CBD3" />{[120, 300, 630, 800].map((x, i) => <g key={x} transform={`translate(${x} 648)`} opacity=".45"><rect x="-56" y={-120 + i * 12} width="112" height={272 - i * 12} rx="22" fill="#8896A3" /></g>)}<g transform="translate(450 596) scale(1.35)"><Bottle /></g><rect x="370" y="846" width="160" height="70" rx="12" fill="#fff" /><path d="M392 870 H508 M392 892 H470" stroke="#A9B4BE" strokeWidth="9" strokeLinecap="round" /></svg>
          : <><Place kind="hike" w="100%" h="100%" view={`${400 - 400 / push} ${440 - 440 / push} ${800 / push} ${880 / push}`}><g transform={`translate(${mix(-300, -10, glide(f, cr - 10))} ${290 + Math.sin(f / 9) * 6}) scale(1.5)`}><Person who="hiker" bare /></g><g transform={`translate(${mix(400, 590, glide(f, cr - 4))} ${530 + Math.sin(f / 9) * 5}) rotate(${8 * glide(f, cr - 4)}) scale(1.2)`}><path d="M-100 240 C20 280 150 190 62 50" stroke="#C98A5E" strokeWidth="50" strokeLinecap="round" fill="none" opacity={lin(f, cr, cr + 6)} /><Bottle /><g opacity={lin(f, cr, cr + 6)}><g fill="#C98A5E"><rect x="22" y="0" width="52" height="24" rx="12" /><rect x="18" y="27" width="58" height="24" rx="12" /><rect x="24" y="54" width="50" height="24" rx="12" /></g></g></g></Place>
            <div style={{position: 'absolute', left: 30, top: 28, display: 'flex', gap: 16, alignItems: 'center'}}><Ad size={42} /><span style={{...txt(34, 800, '#fff'), background: 'rgba(8,20,34,.75)', borderRadius: 40, padding: '10px 24px'}}>Sample sponsored concept</span></div>
            {f >= wh - 2 ? <div style={{position: 'absolute', left: 40, right: 40, bottom: 40, display: 'flex', gap: 18}}>{['Stays cold', 'Fits the pack', 'No leaks'].map((t, i) => <div key={t} style={{...center, flex: 1, height: 100, borderRadius: 60, background: '#fff', boxShadow: '0 10px 26px rgba(0,0,0,.3)', ...txt(38, 900, BARK), whiteSpace: 'nowrap', opacity: lin(f, wh - 2 + i * 6, wh + 3 + i * 6), scale: String(snap(f, wh - 2 + i * 6))}}>{t}</div>)}</div> : null}</>}
        {f >= day && f < day + 4 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.7 * (1 - (f - day) / 4)}} /> : null}
        {f < day && f >= bo ? <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', ...txt(46, 800, '#6A7884')}}>Shelf 4</div> : null}
      </Rise>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: a big following that does not match, no goal, and a budget running out. */
export const Wrong: React.FC = () => {
  const f = useCurrentFrame();
  const [ir, go, wa, we] = [at(2, 'irrelevant'), at(2, 'goals'), at(2, 'waste'), at(2, 'weaken')];
  const left = 1 - 0.86 * tw(f, wa, wa + 50);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={160} items={[['a big following with the', 'Wrong people', -4, ir], ['a campaign with', 'No clear goals', at(2, 'or'), go], ['this can waste', 'Budget', at(2, 'can'), at(2, 'budget')], ['and weaken your', 'Message', at(2, 'and'), at(2, 'message')]]} />
      <Rise a={-6} box={[70, 450, 440, 520]} from={[-260, 0]} style={{borderRadius: 50, padding: '30px 30px 0', display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Face who="gamer" size={210} ring="#7A5BD6" /><div style={{...txt(46, 900), marginTop: 18}}>Huge following</div><div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 20}}>{['Games', 'Tech', 'Streams'].map((t) => <span key={t} style={{...txt(36, 800, '#5A3FC0'), background: '#E9E2FF', borderRadius: 40, padding: '8px 24px'}}>{t}</span>)}</div></Rise>
      <Rise a={-2} box={[570, 450, 440, 520]} from={[260, 0]} style={{borderRadius: 50, padding: '30px 30px 0', display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={{...center, width: 210, height: 210, borderRadius: 210, background: MINT}}><Item size={170}><Bottle /></Item></div><div style={{...txt(46, 900), marginTop: 18}}>Your customers</div><div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 20}}>{['Hiking', 'Camping', 'Trails'].map((t) => <span key={t} style={{...txt(36, 800, FOREST), background: MINT, borderRadius: 40, padding: '8px 24px'}}>{t}</span>)}</div></Rise>
      {f >= ir ? <div style={{position: 'absolute', left: 475, top: 640, zIndex: 3, rotate: `${Math.sin((f - ir) * 1.4) * 14 * Math.exp(-(f - ir) / 8)}deg`}}><Tick size={130} bad on={snap(f, ir)} /></div> : null}
      <Rise a={2} box={[70, 1010, 940, 400]} style={{borderRadius: 50, background: '#12212F', border: '4px solid #33485A'}}>
        <div style={{position: 'absolute', left: 44, top: 34, display: 'flex', alignItems: 'center', gap: 22, ...txt(46, 900, '#fff')}}>Campaign goal<span style={{...txt(42, 800, f >= go ? '#FFB3A8' : '#7F94A5'), border: `4px dashed ${f >= go ? C.red : '#4B6072'}`, borderRadius: 24, padding: '8px 40px', scale: String(1 + 0.08 * Math.sin(Math.PI * lin(f, go, go + 10)))}}>{f >= go ? 'Not set' : '. . .'}</span></div>
        <div style={{position: 'absolute', left: 44, top: 164, ...txt(42, 800, '#C9D6E0')}}>Budget</div>
        <div style={{position: 'absolute', left: 44, right: 44, top: 230, height: 84, borderRadius: 50, background: '#22384B', overflow: 'hidden'}}><div style={{width: `${left * 100}%`, height: '100%', borderRadius: 50, background: left < 0.45 ? C.red : SUN}} /></div>
        {f >= wa ? Array.from({length: 9}, (_, i) => { const a = wa + i * 5, q = f - a; return q >= 0 && q < 26 ? <span key={i} style={{...center, position: 'absolute', left: 44 + 850 * (1 - 0.86 * tw(a, wa, wa + 50)) - 20, top: 240 + q * q * 0.42, width: 52, height: 52, borderRadius: 52, background: SUN, border: '5px solid #C98A1F', boxSizing: 'border-box', ...txt(28, 900, '#8A5A10'), opacity: 1 - lin(q, 16, 26)}}>$</span> : null; }) : null}
        {f >= we ? <div style={{position: 'absolute', right: 44, top: 146}}><Pill at={we} tone="bad" size={42}>Weak message</Pill></div> : null}
      </Rise>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. SCRIPT scene 3: brand, creator, people. */
export const Connect: React.FC = () => {
  const f = useCurrentFrame();
  const [br, cr, it, st, au, rl] = [at(3, 'brands'), at(3, 'creators'), at(3, 'introduce'), at(3, 'storytelling'), at(3, 'audience'), at(3, 'relationships')];
  const p = tw(f, it, it + 20);
  const fans: [number, number][] = [[250, 1330], [440, 1370], [640, 1370], [830, 1330]];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads out top={118} size={150} mark={3} items={[['influencer marketing', 'Connects', 0, at(3, 'connects')], ['brands with the right', 'Creators', at(3, 'with'), cr], ['who tell their', 'Own story', at(3, 'who'), at(3, 'own')], ['to people who', 'Trust them', at(3, 'and') - 2, rl]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none"><path d="M300 700 C420 560 600 700 740 860" stroke={C.blue} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, cr - 6, cr + 10)} />{fans.map(([x, y], i) => <path key={x} d={`M740 960 Q${(x + 740) / 2} ${1130} ${x} ${y - 60}`} stroke={CORAL} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, au - 6 + i * 3, au + 8 + i * 3)} />)}</svg>
      <div style={{...center, flexDirection: 'column', position: 'absolute', left: 90, top: 480, width: 330, scale: String(0.8 + 0.2 * snap(f, br - 8)), opacity: lin(f, 2, 12)}}><div style={{...center, width: 300, height: 300, borderRadius: 300, background: '#fff', border: `9px solid ${FOREST}`, boxSizing: 'border-box', boxShadow: '0 26px 60px rgba(30,70,60,.25)'}}><Badge size={210} /></div><span style={{...txt(48, 900), background: '#fff', borderRadius: 40, padding: '6px 32px', marginTop: -26}}>Your brand</span></div>
      <div style={{...center, flexDirection: 'column', position: 'absolute', left: 560, top: 700, width: 360, scale: String(snap(f, cr - 6)), opacity: lin(f, cr - 6, cr - 1)}}><div style={{filter: 'drop-shadow(0 26px 50px rgba(30,70,60,.3))'}}><Face who="hiker" size={340} ring={C.blue} /></div><span style={{...txt(48, 900), background: '#fff', borderRadius: 40, padding: '6px 32px', marginTop: -26}}>Creator</span></div>
      {f >= it ? <div style={{position: 'absolute', left: mix(250, 850, p) - 75, top: mix(620, 860, p) - 75 - 150 * Math.sin(Math.PI * p), rotate: `${p * 14}deg`, zIndex: 3}}><Item size={150}><Bottle /></Item></div> : null}
      {f >= st - 3 ? <div style={{...center, position: 'absolute', left: 90, top: 880, width: 440, height: 190, padding: '0 30px', boxSizing: 'border-box', borderRadius: '80px 80px 14px 80px', background: C.night, fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 48, lineHeight: 1.15, color: '#fff', textAlign: 'center', opacity: lin(f, st - 3, st + 3), scale: String(snap(f, st - 3)), zIndex: 2}}>“Day two, still cold water”</div> : null}
      {fans.map(([x, y], i) => { const a = au - 2 + i * 3; const on = f >= rl; return <div key={x} style={{position: 'absolute', left: x - 75, top: y - 85, opacity: lin(f, a, a + 5), scale: String(snap(f, a))}}><div style={{...center, width: 150, height: 150, borderRadius: 150, background: [MINT, '#FFE3B8', '#BFE3F2', '#F9C6D9'][i], border: '6px solid #fff', boxSizing: 'border-box'}}><svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="30" r="20" fill={BARK} /><path d="M10 88 C10 58 26 52 45 52 S80 58 80 88 Z" fill={BARK} /></svg></div>{on ? <svg width="70" height="70" viewBox="0 0 100 100" style={{position: 'absolute', right: -18, top: -18, scale: String(snap(f, rl + i * 3))}}><path d="M50 88 C8 58 6 28 28 18 C40 13 48 24 50 32 C52 24 60 13 72 18 C94 28 92 58 50 88 Z" fill={CORAL} stroke="#fff" strokeWidth="7" /></svg> : null}</div>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 5. Five steps up the trail. */
export const Steps5: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(4, 'clear'), at(4, 'right'), at(4, 'approved'), at(4, 'honest'), at(4, 'lessons')];
  const st: [string, string][] = [['Clear brief', 'what you want to say'], ['Right creator', 'their people fit yours'], ['Approved content', 'you see it first'], ['Ad label', 'honest and easy to see'], ['Lessons', 'better next time']];
  const y = (i: number) => 1360 - i * 196, x = (i: number) => (i % 2 ? 770 : 310);
  const w = a.map((t, i) => [t - 5, i] as [number, number]);
  const k = hop(f, [[-10, -0.6], ...w], glide);
  const i0 = Math.max(0, Math.min(3, Math.floor(k))), q = k - i0;
  const wx = k < 0 ? 310 + k * 300 : mix(x(i0), x(i0 + 1), q), wy = k < 0 ? 1360 - k * 60 : mix(y(i0), y(i0 + 1), q);
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={155} mark={0} items={[['it works', 'Step by step', 0, at(4, 'step', 1)]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}} fill="none"><path d={`M60 1420 L${x(0)} ${y(0)} L${x(1)} ${y(1)} L${x(2)} ${y(2)} L${x(3)} ${y(3)} L${x(4)} ${y(4)}`} stroke="#fff" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" /><path d={`M60 1420 L${x(0)} ${y(0)} L${x(1)} ${y(1)} L${x(2)} ${y(2)} L${x(3)} ${y(3)} L${x(4)} ${y(4)}`} stroke={SUN} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - (k + 0.6) / 4.6} /></svg>
      {st.map(([t, d], i) => { const on = f >= a[i] - 3; const r = i % 2; return <div key={t} style={{...card, position: 'absolute', left: r ? 80 : 400, top: y(i) - 82, width: 600, height: 164, borderRadius: 82, boxSizing: 'border-box', padding: r ? '0 70px 0 60px' : '0 40px 0 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderWidth: 6, borderColor: on ? C.blue : 'transparent', background: on ? '#fff' : 'rgba(255,255,255,.85)', opacity: lin(f, i * 3 - 4, i * 3 + 3), scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, a[i] - 3, a[i] + 8)))}}><div style={txt(55, 900, on ? C.navy : '#8FA3B5')}>{t}</div><div style={txt(36, 700, on ? C.slate : '#A9B8C5')}>{d}</div></div>; })}
      {st.map(([t], i) => { const on = f >= a[i] - 3; return <div key={t} style={{...center, position: 'absolute', left: x(i) - 56, top: y(i) - 56, width: 112, height: 112, borderRadius: 112, background: on ? C.blue : '#C9D8DE', border: '8px solid #fff', boxSizing: 'border-box', ...txt(54, 900, on ? C.night : '#7E93A0'), zIndex: 1}}>{i + 1}</div>; })}
      <div style={{position: 'absolute', left: wx - 72, top: wy - 190 - Math.abs(Math.sin(f / 5)) * 6, zIndex: 3, filter: 'drop-shadow(0 12px 20px rgba(0,0,0,.3))'}}><Face who="hiker" size={144} ring={C.cyan} /></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 6. ADDED trend: 43 of 100 people light up. */
export const Real: React.FC = () => {
  const f = useCurrentFrame();
  const [now, inn, n, rp, sh, ai] = [at(5, 'matter'), at(5, 'in'), at(5, '43%'), at(5, 'real', 1), at(5, 'shopping'), at(5, 'because')];
  const lit = 43 * tw(f, n - 4, n + 34);
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={160} mark={2} items={[['they matter more now:', 'Real people', 0, at(5, 'people')], ['in a US survey', '43%', inn, n], ['said they rely more on', 'Real people', at(5, 'they'), rp]]} />
      <Rise a={-2} box={[70, 440, 940, 990]} style={{borderRadius: 54}}>
        <div style={{position: 'absolute', left: 40, top: 40, width: 500, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '10px 6px'}}>{Array.from({length: 100}, (_, i) => { const on = i < lit; return <svg key={i} width="44" height="56" viewBox="0 0 44 56" style={{scale: String(on ? 1 + 0.25 * Math.max(0, 1 - (lit - i) / 5) : 1), opacity: lin(f, (i % 10) + Math.floor(i / 10) - 4, (i % 10) + Math.floor(i / 10) + 4)}}><circle cx="22" cy="14" r="12" fill={on ? C.blue : '#D5DFE6'} /><path d="M3 54 C3 34 12 30 22 30 S41 34 41 54 Z" fill={on ? C.blue : '#D5DFE6'} /></svg>; })}</div>
        <div style={{...center, flexDirection: 'column', position: 'absolute', right: 30, top: 60, width: 350, height: 600}}><div style={{opacity: lin(f, n - 4, n)}}><Odometer to={43} at={n - 4} frames={28} suffix="%" style={{fontSize: 138, color: C.navy}} /></div><div style={{...txt(46, 800, '#41566A'), textAlign: 'center', marginTop: 20, opacity: lin(f, rp - 4, rp + 4)}}>rely more on real people</div>{f < n - 6 ? <div style={{position: 'absolute', top: 150, scale: String(snap(f, now))}}><Face who="hiker" size={300} ring={C.blue} /></div> : null}</div>
        <div style={{position: 'absolute', left: 40, right: 40, top: 736, display: 'flex', gap: 20}}><div style={{...center, flex: 1, height: 110, borderRadius: 60, background: '#E6F5FF', whiteSpace: 'nowrap', ...txt(39, 900), opacity: lin(f, sh, sh + 6), scale: String(snap(f, sh))}}>For shopping advice</div><div style={{...center, flex: 1, height: 110, borderRadius: 60, background: C.night, whiteSpace: 'nowrap', ...txt(38, 900, C.ice), opacity: lin(f, ai, ai + 6), scale: String(snap(f, ai))}}>Because of AI content</div></div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', ...txt(35, 700, '#41566A'), opacity: lin(f, inn + 8, inn + 16)}}>Source: Gartner survey, US consumers</div>
      </Rise>
    </AbsoluteFill>
  );
};

/** 7. SCRIPT scene 4: five services as trail badges. */
export const Badges: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(6, 'support');
  const s = glide(f, g - 4);
  const it: [string, string, number, number, number, string, string][] = [
    ['Audience', 'research', at(6, 'audience'), 280, 680, SUN, 'M42 14 A28 28 0 1 1 41.9 14 M62 62 L88 88'],
    ['Creator', 'outreach', at(6, 'creator'), 800, 680, '#8ED8FF', 'M12 24 H88 V74 H46 L26 90 V74 H12 Z M30 44 H70 M30 58 H56'],
    ['Campaign', 'planning', at(6, 'campaign'), 540, 940, CORAL, 'M22 92 V12 M22 16 H80 L64 36 L80 56 H22'],
    ['Collaboration', 'management', at(6, 'collaboration'), 280, 1200, '#BFA8F2', 'M34 14 A16 16 0 1 1 33.9 14 M70 22 A13 13 0 1 1 69.9 22 M8 84 C8 60 18 54 34 54 S60 60 60 84 M66 56 C82 56 92 62 92 80'],
    ['Usage rights', 'planning', at(6, 'content'), 800, 1200, '#8FE0B8', 'M20 10 H62 L82 30 V90 H20 Z M34 44 H66 M34 58 H66 M34 74 L44 82 L62 66'],
  ];
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We support', at(6, 'at'), g]]} />
      <div style={{...center, ...abs(120, 560, 840, 660), borderRadius: 70, background: C.night, boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7) * (1 - lin(f, g + 2, g + 10)), scale: String(1 - 0.25 * s)}}><Logo w={700} /></div>
      {it.map(([a, b, t, x, y, c, d], i) => { const p = snap(f, t - 5); return f >= t - 5 ? <div key={a} style={{position: 'absolute', left: x - 215, top: y - 215, width: 430, height: 430, scale: String(mix(1.5, 1, p)), rotate: `${mix(i % 2 ? 40 : -40, 0, p)}deg`, opacity: lin(f, t - 5, t), filter: 'drop-shadow(0 22px 36px rgba(20,50,40,.3))'}}>
        <svg width="430" height="430" viewBox="0 0 430 430" style={{position: 'absolute', inset: 0}}><circle cx="215" cy="215" r="206" fill={c} /><circle cx="215" cy="215" r="188" fill="none" stroke={BARK} strokeWidth="7" strokeDasharray="22 14" strokeLinecap="round" strokeDashoffset={-f * 0.4} /><g transform="translate(155 58) scale(1.2)" fill="none" stroke={BARK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, t, t + 18)} /></g></svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 208, textAlign: 'center'}}><div style={txt(50, 900, BARK)}>{a}</div><div style={txt(44, 700, BARK)}>{b}</div></div>
      </div> : null; })}
    </AbsoluteFill>
  );
};

/** 8. Creator selection: three questions, one good match. */
export const Fit: React.FC = () => {
  const f = useCurrentFrame();
  const [co, wh, wa, ca, fi] = [at(7, 'count'), at(7, 'who'), at(7, 'what'), at(7, 'care'), at(7, 'fit')];
  const who: Who[] = ['gamer', 'cook', 'hiker'];
  const rows: [string, string[], number][] = [['Who watches?', ['Gamers', 'Home cooks', 'Hikers'], wh], ['They care about', ['Consoles', 'Recipes', 'Trails'], ca - 4], ['Fits you?', ['', '', ''], fi]];
  const win = f >= fi + 14;
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={155} mark={3} items={[['we look past the', 'Follower count', 0, at(7, 'follower')], ['who', 'Watches?', wh - 2, at(7, 'watches')], ['what do they', 'Care about?', wa, ca], ['and does it', 'Fit you?', at(7, 'and'), fi]]} />
      {who.map((w, i) => { const best = i === 2; return <Rise key={w} a={-4 + i * 4} box={[60 + i * 325, 440, 310, 990]} style={{borderRadius: 48, borderWidth: 7, borderColor: win && best ? C.cyan : '#fff', boxShadow: win && best ? '0 0 90px rgba(0,200,255,.55)' : card.boxShadow, opacity: lin(f, -4 + i * 4, 3 + i * 4) * (win && !best ? 0.55 : 1), scale: String(win ? (best ? 1.03 : 0.96) : 1), zIndex: best ? 2 : 1}}>
        <div style={{...center, flexDirection: 'column', paddingTop: 30}}><Face who={w} size={210} ring={win && best ? C.cyan : '#E3EAF0'} /><div style={{...center, height: 74, marginTop: 20, padding: '0 18px', whiteSpace: 'nowrap', borderRadius: 40, background: '#EEF2F6', ...txt(33, 800, '#5F7386'), textDecoration: f >= co ? 'line-through' : undefined, textDecorationThickness: 4, textDecorationColor: C.red, opacity: 1 - 0.15 * lin(f, co, co + 10)}}>{['Huge', 'Big', 'Small'][i]} following</div></div>
        {rows.map(([l, v, a], r) => <div key={l} style={{position: 'absolute', left: 16, right: 16, top: 368 + r * 202, height: 184, borderRadius: 34, background: f >= a ? (best ? '#E2F7EA' : '#F6F1EC') : '#F4F7F9', textAlign: 'center', paddingTop: 22, boxSizing: 'border-box'}}><div style={txt(34, 700, C.slate)}>{l}</div>{f >= a + i * 4 ? <div style={{...center, height: 96, ...txt(48, 900), scale: String(snap(f, a + i * 4)), whiteSpace: 'nowrap'}}>{r < 2 ? v[i] : <Tick size={88} bad={!best} />}</div> : null}</div>)}
      </Rise>; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 9. Approval first, then usage rights in writing. */
export const Rights: React.FC = () => {
  const f = useCurrentFrame();
  const [ap, po, wr, use] = [at(8, 'approve'), at(8, 'post'), at(8, 'writing'), at(8, 'use')];
  const press = lin(f, ap + 6, ap + 16);
  const done = press >= 0.5;
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={165} mark={1} items={[['you', 'Approve it', 0, ap], ['and your rights are', 'In writing', at(8, 'and'), wr]]} />
      <Rise a={-4} box={[60, 440, 460, 980]} from={[-260, 0]} style={{borderRadius: 50, overflow: 'hidden', borderWidth: 7, borderColor: done ? C.cyan : '#fff'}}><div style={{height: 660}}><Hike f={f} /></div><div style={{position: 'absolute', left: 24, top: 24}}><Ad size={36} /></div><div style={{...txt(42, 800), padding: '26px 30px'}}>Day two, still cold water.</div><div style={{...center, position: 'absolute', left: 30, right: 30, bottom: 30, height: 116, borderRadius: 60, background: done ? C.cyan : C.blue, ...txt(50, 900, C.night), gap: 16, scale: String(1 - 0.08 * Math.sin(Math.PI * press))}}>{done ? <><svg width="44" height="44" viewBox="0 0 20 20" fill="none" stroke={C.night} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 L8 16 L17 5" /></svg>Approved</> : 'Approve'}</div></Rise>
      <Rise a={0} box={[555, 440, 465, 980]} from={[260, 0]} style={{borderRadius: 50, padding: '44px 40px', background: '#FFFDF7'}}>
        <div style={txt(50, 900)}>Where you can use it</div>
        {['Your website', 'Your pages', 'Your ads', 'Until June'].map((t, i) => { const a = [wr - 12, wr - 4, wr + 4, use - 4][i]; return <div key={t} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 38, ...txt(45, 800, f >= a ? C.navy : '#A9B8C5'), whiteSpace: 'nowrap'}}><span style={{...center, width: 66, height: 66, borderRadius: 20, border: `5px solid ${f >= a ? C.cyan : C.grey}`, boxSizing: 'border-box', flexShrink: 0}}>{f >= a ? <Tick size={50} on={snap(f, a)} /> : null}</span>{t}</div>; })}
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 150, height: 5, background: '#B9C7D2'}} /><svg width="380" height="150" viewBox="0 0 380 150" style={{position: 'absolute', left: 44, bottom: 140}}><path d="M20 110 C60 10 90 10 80 90 S140 30 160 90 S200 120 220 60 S260 130 290 80 S330 90 356 60" fill="none" stroke={C.blue} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, use, use + 22)} /></svg><div style={{position: 'absolute', left: 40, bottom: 84, ...txt(36, 700, C.slate)}}>Agreed by both sides</div>
      </Rise>
      {f < po + 14 ? <Cursor x={hop(f, [[-4, 760], [0, 380]], glide)} y={hop(f, [[-4, 1650], [0, 1350]], glide)} press={press} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. The label nobody can miss. */
export const Label: React.FC = () => {
  const f = useCurrentFrame();
  const [cl, ma, ad] = [at(9, 'clearly'), at(9, 'marked'), at(9, 'ad')];
  const p = snap(f, cl - 2);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={165} mark={0} items={[['every paid post is', 'Marked as an ad', 0, ma]]} />
      <Rise a={-4} box={[190, 440, 700, 1000]} style={{borderRadius: 60, overflow: 'hidden'}}><div style={{display: 'flex', alignItems: 'center', gap: 22, height: 130, padding: '0 34px'}}><Face who="hiker" size={88} ring={C.blue} /><div><div style={txt(42, 900)}>Rae on the trail</div><div style={txt(32, 700, C.slate)}>Paid partnership with Evertrail</div></div></div><div style={{height: 870}}><Hike f={f} zoom={1.05} /></div></Rise>
      {f >= cl - 2 ? <div style={{...center, position: 'absolute', left: 140, top: 650, width: 800, height: 250, borderRadius: 60, background: SUN, border: '10px solid #fff', boxSizing: 'border-box', gap: 40, rotate: `${mix(-14, -3, p)}deg`, scale: String(mix(1.7, 1, p) * (1 + 0.05 * Math.sin(Math.PI * lin(f, ad, ad + 12)))), opacity: lin(f, cl - 2, cl + 2), boxShadow: '0 40px 90px rgba(20,50,40,.4)'}}><span style={{...big, fontSize: 170, color: BARK}}>#ad</span><span style={{...txt(50, 900, BARK), maxWidth: 300}}>Clear, and easy to see</span></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: random shout-outs turn into a planned team of outdoor creators. */
export const Board: React.FC = () => {
  const f = useCurrentFrame();
  const [ev, ra, sh, co, pa, ou] = [at(10, 'evertrail'), at(10, 'random'), at(10, 'shout-outs'), at(10, 'coordinated'), at(10, 'partnerships'), at(10, 'outdoor')];
  const old: Who[] = ['gamer', 'beauty', 'driver', 'cook', 'gamer', 'beauty'];
  const neu: Who[] = ['hiker', 'camper', 'climber', 'climber', 'hiker', 'camper'];
  const l = ['Day hikes', 'Camping', 'Climbing', 'Rainy trails', 'Family walks', 'Camp meals'];
  const j = tw(f, co - 4, co + 16);
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} mark={3} items={[['imagine', 'Evertrail', 0, ev], ['moving from random', 'Shout-outs', at(10, 'moving'), sh], ['to coordinated', 'Partnerships', at(10, 'to'), pa], ['with outdoor', 'Creators', at(10, 'with'), at(10, 'creators')]]} />
      <Rise a={-4} box={[70, 436, 940, 140]} style={{borderRadius: 80, background: BARK, border: 0, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px'}}><Badge size={92} /><span style={txt(50, 900, '#fff')}>Evertrail Essentials</span></Rise>
      {old.map((o, i) => { const c = i % 3, r = Math.floor(i / 3); const p = tw(f, co + i * 3, co + 14 + i * 3); const m = 1 - j; return <div key={i} style={{position: 'absolute', left: 70 + c * 320, top: 606 + r * 420, width: 300, height: 400, perspective: 1400, rotate: `${[-9, 6, -4, 8, -7, 5][i] * m}deg`, translate: `${[14, -10, 6, -8, 16, -12][i] * m}px ${[18, -14, 26, -20, 10, -16][i] * m}px`, opacity: lin(f, 2 + i * 3, 8 + i * 3)}}><div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${p * 180}deg)`}}>
        <div style={{...card, position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', backfaceVisibility: 'hidden'}}><svg width="300" height="290" viewBox="0 10 400 380" preserveAspectRatio="xMidYMid slice"><Person who={o} /></svg><div style={{...center, height: 104, ...txt(40, 900, '#8896A3')}}>{f >= ra + i * 3 ? 'Shout-out!' : ''}</div></div>
        <div style={{...card, position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderWidth: 6, borderColor: f >= ou ? C.cyan : FOREST, boxSizing: 'border-box'}}><svg width="288" height="284" viewBox="0 10 400 380" preserveAspectRatio="xMidYMid slice"><Person who={neu[i]} /></svg><div style={{...center, height: 100, ...txt(36, 900), whiteSpace: 'nowrap'}}>{l[i]}</div><span style={{position: 'absolute', left: 16, top: 16}}><Ad size={28} /></span></div>
      </div></div>; })}
      <div style={{position: 'absolute', right: 40, top: 540, rotate: '6deg', zIndex: 5, opacity: 1 - lin(f, co - 6, co)}}><Pill at={sh} tone="bad" size={50}>Before</Pill></div>
      <div style={{position: 'absolute', right: 40, top: 540, rotate: '6deg', zIndex: 5}}><Pill at={ou} tone="good" size={50}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5: products where they are really used, with a clear plan. */
export const Use: React.FC = () => {
  const f = useCurrentFrame();
  const [de, pr, si, dl, di] = [at(11, 'demonstrate'), at(11, 'products'), at(11, 'situations'), at(11, 'deliverables'), at(11, 'disclosure')];
  const k: ['hike' | 'camp' | 'stream', string, Who, number][] = [['stream', 'By the stream', 'hiker', de - 4], ['camp', 'At the camp', 'camper', pr - 2], ['hike', 'On the trail', 'climber', si - 6]];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={2} items={[['they show the products in', 'Real use', 0, at(11, 'relevant')], ['with a clear', 'Plan', at(11, 'with'), dl], ['and clear', 'Labels', at(11, 'and'), di]]} />
      {k.map(([p, l, w, a], i) => <Rise key={p} a={a} box={[60 + i * 325, 440, 310, 600]} from={[0, 260]} style={{borderRadius: 44, overflow: 'hidden', borderWidth: 6, borderColor: '#fff'}}><Place kind={p} w="100%" h={490} view="180 60 460 760"><g transform={`translate(${230} ${250 + Math.sin(f / 9 + i) * 5}) scale(.9)`}><Person who={w} bare /></g><g transform={`translate(${i === 1 ? 410 : 420} ${660 + Math.sin(f / 9 + i) * 5}) scale(${i === 2 ? 0.95 : 0.85})`}>{i === 0 ? <Bottle /> : i === 1 ? <Lantern glow={1 + 0.3 * Math.sin(f / 7)} /> : <Pack />}</g></Place><div style={{...center, height: 100, ...txt(41, 900), whiteSpace: 'nowrap'}}>{l}</div>{f >= di - 4 ? <span style={{position: 'absolute', left: 18, top: 18, scale: String(snap(f, di - 4 + i * 3))}}><Ad size={36} /></span> : null}</Rise>)}
      <Rise a={at(11, 'with')} box={[60, 1070, 960, 356]} style={{borderRadius: 50, background: C.night, border: 0, padding: '34px 44px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, ...txt(46, 900, C.ice)}}><Badge size={70} />The agreed plan</div>
        <div style={{display: 'flex', gap: 20, marginTop: 34}}>{[['Three reels', dl - 6], ['Two photos', dl + 4], ['Ad labels', di]].map(([t, a]) => <div key={String(t)} style={{...center, flexDirection: 'column', gap: 16, flex: 1, height: 176, borderRadius: 36, background: f >= Number(a) ? '#17364F' : '#0E2133', ...txt(42, 900, f >= Number(a) ? '#fff' : '#5B7387')}}>{f >= Number(a) ? <Tick size={62} on={snap(f, Number(a))} /> : <span style={{width: 62, height: 62, borderRadius: 62, border: '5px dashed #3B5468', boxSizing: 'border-box'}} />}{t}</div>)}</div>
      </Rise>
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
      <Heads dark top={620} size={150} mark={2} items={[['it starts with', 'Trusted voices', 0, at(12, 'voices')], ['turned into connections that are', 'Meaningful', at(12, 'into'), at(12, 'meaningful')], ['partner with the', 'Right voices', at(12, 'partner') - 3, at(12, 'right')]]} />
      <CommentBox word="CREATOR" from={at(12, 'comment')} typeAt={at(12, 'creator')} />
    </AbsoluteFill>
  );
};
