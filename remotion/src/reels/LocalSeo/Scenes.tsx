import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {GlowEdge, Odometer, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, Steps, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {Dish, Fork, Front, World} from './city';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.15});
/** Card that rises softly from the map and settles. */
const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; tilt?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 260], tilt = 0, children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, rotate: `${mix(tilt * 3, tilt, p)}deg`, filter: speedBlur((x) => from[1] * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const Line: React.FC<{w: number | string; h?: number; c?: string}> = ({w, h = 20, c = C.grey}) => <div style={{width: w, height: h, borderRadius: h, background: c}} />;
const Stars: React.FC<{n: number; size: number}> = ({n, size}) => <div style={{display: 'flex', gap: 6}}>{[0, 1, 2, 3, 4].map((i) => <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{scale: String(0.7 + 0.3 * Math.min(1, Math.max(0, n - i)))}}><path d="M12 2 L15 9 L22 9.6 L16.6 14.3 L18.4 21.4 L12 17.5 L5.6 21.4 L7.4 14.3 L2 9.6 L9 9 Z" fill={n > i ? '#F4B63F' : C.grey} /></svg>)}</div>;

/** 1. SCRIPT scene 1: a local search, pins drop, a rival gets noticed first. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = 'restaurants near me';
  const n = Math.floor(Math.max(0, f - 4) / 2.6);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads out dark top={118} size={170} mark={1} items={[['customers search', 'Near them', -20, 2], ['does your business', 'Appear?', at(0, 'does'), at(0, 'appear')], ['or is your competition', 'Seen first?', at(0, 'or') - 2, at(0, 'noticed')]]} />
      <div style={{...card, ...abs(110, 440, 860, 118), borderRadius: 70, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px', translate: `0 ${(1 - glide(f, -10)) * -80}px`}}>
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="3" strokeLinecap="round"><path d="M10 3 A7 7 0 1 1 9.9 3 M15 15 L21 21" /></svg>
        <span style={txt(50, 700)}>{q.slice(0, n)}<span style={{color: C.blue, opacity: Math.floor(f / 8) % 2 ? 0.2 : 1}}>|</span></span>
      </div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. The camera pulls back: choices everywhere. */
export const Evening: React.FC = () => (
  <AbsoluteFill>
    <World i={1} />
    <Heads out dark top={118} size={170} items={[['picture a', 'Friday evening', 0, at(1, 'friday')], ['someone wants a', 'Restaurant', at(1, 'someone'), at(1, 'restaurant')], ['the map', 'Fills up', at(1, 'the'), at(1, 'fills')], ['yours is easy to', 'Miss', at(1, 'yours'), at(1, 'miss')]]} />
    <Note dark />
  </AbsoluteFill>
);

/** 3. SCRIPT scene 2: the three problems, stacked as they are named. */
export const Problems: React.FC = () => {
  const f = useCurrentFrame();
  const t = [at(2, 'incomplete'), at(2, 'inconsistent'), at(2, 'weak')];
  const icon = [
    <div style={{display: 'flex', flexDirection: 'column', gap: 14}}><Line w={150} c="#8FA3B5" /><div style={{width: 110, height: 20, borderRadius: 20, border: `4px dashed ${C.red}`, boxSizing: 'border-box'}} /><div style={{width: 130, height: 20, borderRadius: 20, border: `4px dashed ${C.red}`, boxSizing: 'border-box'}} /></div>,
    <div style={{display: 'flex', gap: 10}}><span style={{...txt(56, 900), padding: '10px 14px', borderRadius: 18, background: C.grey, rotate: '-6deg'}}>9</span><span style={{...txt(56, 900, '#fff'), padding: '10px 14px', borderRadius: 18, background: C.red, rotate: '7deg'}}>10</span></div>,
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 12, height: 100}}>{[34, 56, 78, 100].map((h, i) => <div key={h} style={{width: 26, height: h, borderRadius: 8, background: i ? C.grey : C.red}} />)}</div>,
  ];
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads out dark top={118} size={165} items={[['the problem:', 'Incomplete', -4, t[0] + 4], ['the problem:', 'Inconsistent', t[1] - 2, t[1]], ['the problem:', 'Weak visibility', t[2] - 2, t[2]], ['so customers can’t', 'Find you', at(2, 'difficult'), at(2, 'find')]]} />
      {['Incomplete profile', 'Inconsistent details', 'Weak local visibility'].map((x, i) => (
        <Rise key={x} a={t[i]} box={[90, 520 + i * 290, 900, 250]} from={[i % 2 ? 300 : -300, 120]} tilt={[-1.2, 1, -0.6][i]} style={{display: 'flex', alignItems: 'center', gap: 46, padding: '0 50px'}}>
          <div style={{...center, width: 190}}>{icon[i]}</div><div style={txt(54, 900)}>{x}</div>
        </Rise>
      ))}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. Two websites disagree and collide. */
export const Clash: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b, c, w] = [at(3, 'one'), at(3, 'another'), at(3, 'ten'), at(3, 'which')];
  const hit = Math.exp(-Math.max(0, f - c) / 7) * Math.sin((f - c) * 1.4) * (f >= c ? 1 : 0);
  const site = (left: boolean, hour: string, s: number, x: number) => (
    <Rise a={s} box={[x, 620, 450, 560]} from={[left ? -500 : 500, 0]} tilt={left ? -3 : 3} style={{overflow: 'hidden', marginLeft: hit * (left ? -30 : 30)}}>
      <div style={{height: 70, background: C.grey, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 28}}>{[C.red, '#F4B63F', '#4EB36B'].map((x2) => <span key={x2} style={{width: 20, height: 20, borderRadius: 20, background: x2}} />)}</div>
      <div style={{padding: 38, display: 'flex', flexDirection: 'column', gap: 20}}><Line w="80%" h={26} c="#8FA3B5" /><Line w="55%" /><div style={txt(38, 700, C.slate)}>Closes at</div><div style={{...big, fontSize: 130, color: left ? C.navy : C.red}}>{hour}</div></div>
    </Rise>
  );
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads out dark top={118} size={170} items={[['one website says', '9 PM', 0, at(3, 'nine')], ['another says', '10 PM', b, c], ['so which one do you', 'Trust?', at(3, 'so'), at(3, 'trust')]]} />
      {site(true, '9 PM', a, 70)}{site(false, '10 PM', b, 560)}
      {f >= w ? <div style={{...center, position: 'absolute', left: 440, top: 800, width: 200, height: 200, borderRadius: 200, background: C.cyan, ...big, fontSize: 150, scale: String(snap(f, w)), rotate: `${Math.sin(f / 8) * 6}deg`, boxShadow: '0 0 90px rgba(0,255,255,.5)'}}>?</div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: daylight, nearby people connect to the business, then visit or call. */
export const Discover: React.FC = () => {
  const f = useCurrentFrame();
  const [v, c] = [at(4, 'visit'), at(4, 'call')];
  const btn = (label: string, a: number, x: number, d: string) => (
    <div style={{...center, gap: 20, ...abs(x, 1296, 420, 140), borderRadius: 80, background: f >= a + 4 ? C.blue : '#fff', color: f >= a + 4 ? C.night : C.navy, ...txt(56, 900), boxShadow: '0 24px 50px rgba(10,26,44,.2)', opacity: lin(f, a - 26, a - 18), scale: String((0.7 + 0.3 * snap(f, a - 26)) * (1 + 0.1 * Math.sin(Math.PI * lin(f, a, a + 10))))}}>
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>{label}
    </div>
  );
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={170} mark={1} items={[['local SEO helps', 'Nearby people', 0, at(4, 'nearby')], ['discover', 'Your business', at(4, 'discover') - 3, at(4, 'your')], ['through', 'Search + maps', at(4, 'through'), at(4, 'search')], ['when they’re ready to', 'Visit or call', at(4, 'when'), v]]} />
      {btn('Visit', v, 100, 'M12 22 C4 13 4 11 4 9 A8 8 0 0 1 20 9 C20 11 20 13 12 22 Z M12 9 V9.1')}
      {btn('Call', c, 560, 'M5 3 H9 L11 8 L8.5 10 C9.5 13 11 14.5 14 15.5 L16 13 L21 15 V19 C21 20.5 20 21 19 21 C10 20.5 3.5 14 3 5 C3 4 4 3 5 3 Z')}
      <Note />
    </AbsoluteFill>
  );
};

/** 6. ADDED trend: people ask AI for places. */
export const AskAi: React.FC = () => {
  const f = useCurrentFrame();
  const [ask, s, j, n] = [at(5, 'ask'), at(5, 'in'), at(5, 'jumped'), at(5, '45')];
  const q = 'Where can I eat outside tonight, open late?';
  const up = glide(f, s - 4);
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={170} items={[['and today, people', 'Ask AI', 0, at(5, 'ai')], ['in one US survey', '6% to 45%', s, at(5, '6')]]} />
      <div style={{position: 'absolute', left: 90, top: mix(720, 480, up), width: 900, opacity: lin(f, 2, 9), scale: String(0.9 + 0.1 * snap(f, 2))}}>
        <GlowEdge r={44}><div style={{background: C.night, padding: '44px 48px', minHeight: 190, boxSizing: 'border-box', ...txt(56, 700, C.ice), lineHeight: 1.3}}>{q.slice(0, Math.max(0, Math.floor((f - ask + 6) * 1.5)))}<span style={{color: C.cyan}}>|</span></div></GlowEdge>
      </div>
      {f >= s - 6 ? (
        <div style={{...card, ...abs(90, 780, 900, 520), boxSizing: 'border-box', padding: '40px 50px', opacity: lin(f, s - 4, s + 4), translate: `0 ${(1 - up) * 300}px`}}>
          <div style={txt(38, 700, C.slate)}>Used AI tools to find local businesses</div>
          {([['A year earlier', 6, at(5, '6') - 2, '#8FA3B5'], ['Latest survey', 45, j + 4, C.blue]] as const).map(([l, v, a, c]) => (
            <div key={l} style={{marginTop: 34}}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={txt(40, 800)}>{l}</span><Odometer to={v} at={v === 6 ? a : n - 12} frames={v === 6 ? 8 : 20} suffix="%" style={{fontSize: 84, color: c, opacity: lin(f, a, a + 4)}} /></div>
              <div style={{height: 40, borderRadius: 40, background: C.grey, marginTop: 8}}><div style={{height: 40, borderRadius: 40, background: c, width: `${v * tw(f, v === 6 ? a : n - 12, (v === 6 ? a : n - 12) + 26)}%`}} /></div></div>
          ))}
        </div>
      ) : null}
      <div style={{...abs(90, 1326, 430, 88), borderRadius: 18, overflow: 'hidden', background: '#fff', border: `2px solid ${C.grey}`, opacity: lin(f, s + 8, s + 16)}}><Img src={staticFile('LocalSeo/source.jpg')} style={{width: '100%'}} /></div>
      <div style={{position: 'absolute', left: 550, top: 1332, ...txt(30, 700, C.slate), opacity: lin(f, s + 8, s + 16)}}>Source: BrightLocal survey,<br />US adults</div>
    </AbsoluteFill>
  );
};

/** 7. SCRIPT scene 4: who we are, and the four parts. */
const FOUR = ['Google Business Profile', 'Location-focused pages', 'Consistent citations', 'Reputation management'];
export const Four: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(6, 'strengthen');
  const small = glide(f, g);
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={165} items={[['we strengthen', 'Local visibility', g - 2, at(6, 'local')], ['in', 'Four ways', at(6, 'in') - 2, at(6, 'four')]]} />
      <div style={{...center, position: 'absolute', left: 540 - mix(840, 420, small) / 2, top: mix(620, 440, small), width: mix(840, 420, small), height: mix(660, 330, small), borderRadius: mix(70, 44, small), background: C.night, overflow: 'hidden', boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7)}}><Logo w={mix(700, 350, small)} /></div>
      {FOUR.map((x, i) => {
        const a = g + 14 + i * 7;
        return (
          <div key={x} style={{position: 'absolute', left: 120, top: 810 + i * 158, width: 840, height: 130, borderRadius: 70, boxSizing: 'border-box', background: '#fff', display: 'flex', alignItems: 'center', gap: 30, padding: '0 26px', boxShadow: '0 18px 44px rgba(10,26,44,.14)', opacity: lin(f, a, a + 6), translate: `0 ${(1 - glide(f, a)) * -120}px`}}>
            <span style={{...center, width: 82, height: 82, borderRadius: 60, background: C.blue, ...txt(48, 900, C.night)}}>{i + 1}</span><span style={txt(50, 800)}>{x}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** 8. Service 1: the profile fills in. */
export const Profile: React.FC = () => {
  const f = useCurrentFrame();
  const [cat, hr, ph] = [at(7, 'category'), at(7, 'accurate'), at(7, 'new')];
  const row = (label: string, value: string, a: number) => {
    const on = f >= a;
    return <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 118, padding: '0 34px', borderRadius: 30, boxSizing: 'border-box', background: on ? '#E6F5FF' : '#fff', border: on ? `4px solid ${C.blue}` : `4px dashed ${C.grey}`, scale: String(1 + 0.04 * Math.sin(Math.PI * lin(f, a, a + 10)))}}><div><div style={txt(30, 700, C.slate)}>{label}</div>{on ? <div style={txt(44, 800)}>{value}</div> : <Line w={240} h={18} />}</div>{on ? <Tick size={58} on={snap(f, a + 3)} /> : null}</div>;
  };
  return (
    <AbsoluteFill>
      <World i={7} />
      <Steps n={1} of={4} />
      <Heads out top={150} size={155} items={[['first, your', 'Google profile', 0, at(7, 'google')], ['the right', 'Category', at(7, 'the'), cat], ['accurate', 'Hours', hr - 2, at(7, 'hours')], ['and new', 'Photos', at(7, 'and'), at(7, 'photos')]]} />
      <Rise a={6} box={[110, 520, 860, 830]} style={{padding: 44, display: 'flex', flexDirection: 'column', gap: 26}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><div style={{...center, width: 110, height: 110, borderRadius: 60, background: C.cyan}}><Fork size={60} c={C.night} /></div><div><div style={txt(50, 900)}>Cedar Street Bistro</div><div style={txt(34, 700, C.slate)}>14 Cedar Street</div></div></div>
        {row('Category', 'Bistro, outdoor seating', cat)}{row('Hours', 'Open today until 10 PM', hr + 6)}
        <div style={{display: 'flex', gap: 20}}>{[0, 1, 2].map((i) => { const a = ph + i * 7; return <div key={i} style={{width: 244, height: 244, borderRadius: 34, overflow: 'hidden', border: `4px dashed ${C.grey}`, boxSizing: 'border-box'}}><div style={{scale: String(1.25 - 0.25 * glide(f, a)), opacity: lin(f, a, a + 4)}}><Dish kind={i} size={244} /></div></div>; })}</div>
      </Rise>
      <Full><div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.35 * Math.max(...[0, 7, 14].map((d) => lin(f, ph + d - 1, ph + d) * (1 - lin(f, ph + d, ph + d + 5))))}} /></Full>
      <Note />
    </AbsoluteFill>
  );
};

/** 9. Service 2: a page for the area. */
export const Page: React.FC = () => {
  const f = useCurrentFrame();
  const [me, di, ca] = [at(8, 'menu'), at(8, 'directions'), at(8, 'call')];
  const press = lin(f, ca + 6, ca + 18);
  const piece = (a: number, node: React.ReactNode) => <div style={{position: 'relative'}}><div style={{position: 'absolute', inset: 0, borderRadius: 28, background: '#EDF2F6', opacity: 1 - lin(f, a, a + 6)}} /><div style={{position: 'relative', opacity: lin(f, a, a + 6), translate: `0 ${(1 - glide(f, a)) * 50}px`}}>{node}</div></div>;
  return (
    <AbsoluteFill>
      <World i={8} />
      <Steps n={2} of={4} />
      <Heads out top={150} size={155} items={[['second, a', 'Location page', 0, at(8, 'location')], ['one clear page for', 'Your area', at(8, 'one'), at(8, 'your')], ['with your', 'Menu', at(8, 'with'), me], ['with', 'Directions', di - 2, di], ['and a', 'Call button', at(8, 'and'), ca]]} />
      <Rise a={at(8, 'location') - 4} box={[110, 500, 860, 930]} style={{overflow: 'hidden'}}>
        <div style={{height: 64, background: C.grey, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 30}}>{[C.red, '#F4B63F', '#4EB36B'].map((x) => <span key={x} style={{width: 20, height: 20, borderRadius: 20, background: x}} />)}<span style={{marginLeft: 20, padding: '4px 26px', borderRadius: 20, background: '#fff', ...txt(26, 700, C.slate)}}>cedar-street-bistro / visit</span></div>
        <div style={{padding: '30px 40px', display: 'flex', flexDirection: 'column', gap: 26}}>
          {piece(at(8, 'location') + 10, <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 62, lineHeight: 1.1, color: C.navy}}>Your neighbourhood bistro on Cedar Street</div>)}
          {piece(me - 3, <div style={{display: 'flex', gap: 18}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 248, borderRadius: 28, overflow: 'hidden', background: '#F3F7FA'}}><div style={{height: 170, overflow: 'hidden'}}><div style={{marginTop: -39}}><Dish kind={i} size={248} /></div></div><div style={{...txt(30, 800), padding: '12px 18px'}}>{['Pasta', 'Garden salad', 'Dessert'][i]}</div></div>)}</div>)}
          {piece(di - 3, <svg width="780" height="190" viewBox="0 0 780 190" style={{borderRadius: 28, display: 'block'}}><rect width="780" height="190" fill="#DCE7EE" />{[90, 250, 430, 620].map((x) => <path key={x} d={`M${x} 0 V190`} stroke="#fff" strokeWidth="18" />)}<path d="M0 60 H780 M0 140 H780" stroke="#fff" strokeWidth="18" /><path d="M90 175 V140 H430 V60 H600" fill="none" stroke={C.blue} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, di, di + 24)} /><circle cx="90" cy="172" r="13" fill={C.blue} stroke="#fff" strokeWidth="5" /><circle cx="620" cy="60" r="24" fill={C.cyan} stroke={C.night} strokeWidth="5" /></svg>)}
          {piece(ca - 5, <div style={{...center, height: 116, borderRadius: 60, background: C.blue, ...txt(50, 900, C.night), scale: String(1 - 0.06 * Math.sin(Math.PI * press))}}>Call the bistro</div>)}
        </div>
      </Rise>
      {f > ca - 6 ? <Cursor x={hop(f, [[0, 1000], [ca - 4, 720]], glide)} y={hop(f, [[0, 1600], [ca - 4, 1330]], glide)} press={press} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Service 3: name, address and phone snap into agreement. */
export const Citations: React.FC = () => {
  const f = useCurrentFrame();
  const [nm, ad, ph, m] = [at(9, 'name'), at(9, 'address'), at(9, 'phone'), at(9, 'matching')];
  const wrong = [['Cedar St. Bistro', 'Cedar Bistro Ltd', 'Cedar Street Bistro'], ['41 Cedar Street', '14 Cedar Street', '14 Cedar Avenue'], ['555-0141', '555-0114', '555-0142']];
  const right = ['Cedar Street Bistro', '14 Cedar Street', '555-0142'];
  const s = [nm, ad, ph];
  return (
    <AbsoluteFill>
      <World i={9} />
      <Steps n={3} of={4} />
      <Heads out top={150} size={155} items={[['third, consistent', 'Citations', 0, at(9, 'citations')], ['your', 'Name', at(9, 'your'), nm], ['your', 'Address', ad - 2, ad], ['your', 'Phone number', ph - 3, ph], ['matching', 'Everywhere', m - 2, at(9, 'everywhere')]]} />
      {['Map listing', 'Directory', 'Social page'].map((t, c) => (
        <Rise key={t} a={8 + c * 6} box={[80, 510 + c * 306, 920, 280]} from={[c % 2 ? 260 : -260, 60]} style={{padding: '26px 40px', borderColor: f >= m + c * 4 ? C.cyan : C.grey, borderWidth: 6}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 50}}><span style={txt(32, 700, C.slate)}>{t}</span>{f >= m + c * 4 ? <Tick size={50} on={snap(f, m + c * 4)} /> : null}</div>
          {right.map((r, i) => {
            const flip = s[i] + 8 + c * 3;
            const p = lin(f, flip, flip + 8);
            const bad = wrong[i][c] !== r;
            return <div key={i} style={{height: 58, overflow: 'hidden', position: 'relative', ...txt(44, 800)}}><div style={{position: 'absolute', translate: `0 ${-58 * p}px`, color: bad && f >= s[i] - 2 ? C.red : C.navy}}>{wrong[i][c]}</div><div style={{position: 'absolute', translate: `0 ${58 - 58 * p}px`}}>{r}</div></div>;
          })}
        </Rise>
      ))}
      <Note />
    </AbsoluteFill>
  );
};

/** 11. Service 4: ask, then answer. */
export const Reputation: React.FC = () => {
  const f = useCurrentFrame();
  const [as, rv, rp] = [at(10, 'asking'), at(10, 'reviews'), at(10, 'replying')];
  const reply = 'Thank you, Maya! We saved you a patio table.';
  return (
    <AbsoluteFill>
      <World i={10} />
      <Steps n={4} of={4} />
      <Heads out top={150} size={155} items={[['fourth, your', 'Reputation', 0, at(10, 'reputation')], ['ask for', 'Real reviews', as, at(10, 'real')], ['and reply', 'With care', rp - 2, at(10, 'care')]]} />
      <div style={{...center, position: 'absolute', top: 820, width: '100%', opacity: lin(f, at(10, 'reputation') - 3, at(10, 'reputation') + 3) * (1 - lin(f, as - 6, as + 2)), scale: String(1 + 0.25 * glide(f, as - 6))}}><Stars n={5 * lin(f, at(10, 'reputation'), at(10, 'reputation') + 22)} size={150} /></div>
      <Rise a={as - 4} box={[330, 540, 660, 170]} from={[300, 0]} style={{background: C.blue, border: 0, padding: '0 44px', display: 'flex', alignItems: 'center', ...txt(46, 800, C.night)}}>How was your dinner?</Rise>
      <Rise a={rv - 10} box={[90, 760, 800, 320]} from={[-300, 0]} style={{padding: '36px 44px', display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}><span style={{...center, width: 80, height: 80, borderRadius: 60, background: '#F4C257', ...txt(42, 900)}}>M</span><div><div style={txt(38, 800)}>Maya, sample review</div><Stars n={5 * lin(f, rv - 4, rv + 14)} size={48} /></div></div>
        <div style={txt(46, 700)}>Loved the patio and the pasta.</div>
      </Rise>
      <Rise a={rp - 6} box={[190, 1130, 800, 270]} from={[300, 0]} style={{background: C.night, border: 0, padding: '34px 44px'}}><div style={txt(34, 700, C.cyan)}>Reply from the owner</div><div style={{...txt(46, 700, C.ice), marginTop: 12, lineHeight: 1.25}}>{reply.slice(0, Math.max(0, Math.floor((f - rp) * 1.5)))}</div></Rise>
      <Note />
    </AbsoluteFill>
  );
};

/** Listing used by both halves of SCRIPT scene 5. Each value 0..1 completes one part. */
const Listing: React.FC<{hours?: number; photos?: number; info?: number; page?: number; drop?: number}> = ({hours = 0, photos = 0, info = 0, page = 0, drop = 1}) => {
  const all = Math.min(hours, photos, info, page);
  const field = (p: number, h: number, good: React.ReactNode, bad: string) => (
    <div style={{position: 'relative', height: h, borderRadius: 30, overflow: 'hidden', border: p > 0.5 ? '4px solid transparent' : '4px dashed #B9C6D1', boxSizing: 'border-box', background: p > 0.5 ? '#E6F5FF' : 'transparent'}}>
      <div style={{...center, position: 'absolute', inset: 0, opacity: 1 - p, ...txt(38, 700, '#8FA3B5')}}>{bad}</div>
      <div style={{position: 'absolute', inset: 0, opacity: p, translate: `0 ${(1 - p) * 40}px`}}>{good}</div>
    </div>
  );
  const line = (t: string) => <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', ...txt(44, 800)}}>{t}<Tick size={54} /></div>;
  return (
    <div style={{...card, ...abs(110, 480, 860, 950), boxSizing: 'border-box', padding: 40, display: 'flex', flexDirection: 'column', gap: 24, opacity: Math.min(1, drop * 2), translate: `0 ${(1 - drop) * 300}px`, borderWidth: 6, borderColor: all > 0.9 ? C.cyan : C.grey, boxShadow: all > 0.9 ? '0 0 90px rgba(0,200,255,.45)' : card.boxShadow}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}><div style={{...center, width: 100, height: 100, borderRadius: 60, background: hours > 0.5 ? C.cyan : C.grey}}><Fork size={54} c={hours > 0.5 ? C.night : '#8FA3B5'} /></div><div><div style={txt(52, 900)}>Cedar Street Bistro</div><div style={txt(32, 700, C.slate)}>Restaurant</div></div></div>
      {field(photos, 260, <div style={{display: 'flex', height: '100%'}}>{[0, 1, 2].map((i) => <div key={i} style={{flex: 1, overflow: 'hidden'}}><Dish kind={i} size={262} /></div>)}</div>, 'No photos')}
      {field(hours, 118, line('Open today until 10 PM'), 'Hours unknown')}
      {field(info, 118, line('14 Cedar Street, 555-0142'), 'Old address')}
      {field(page, 160, <div style={{...center, height: '100%', background: C.blue, gap: 22, ...txt(48, 900, C.night)}}>Plan your visit</div>, 'No location page')}
    </div>
  );
};
/** 12 and 13. SCRIPT scene 5: the same listing, before and after. */
export const Before: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={165} items={[['imagine', 'Cedar St. Bistro', 0, at(11, 'cedar')], ['with an', 'Incomplete listing', at(11, 'with'), at(11, 'incomplete')]]} />
      <Listing drop={glide(f, at(11, 'cedar') - 8)} />
      <div style={{position: 'absolute', right: 70, top: 440, rotate: '6deg', zIndex: 3}}><Pill at={at(11, 'listing')} tone="bad" size={52}>Before</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};
export const After: React.FC = () => {
  const f = useCurrentFrame();
  const [h, p, i, l] = [at(12, 'accurate'), at(12, 'inviting'), at(12, 'consistent'), at(12, 'dedicated')];
  const s = (a: number) => tw(f, a, a + 14);
  return (
    <AbsoluteFill>
      <World i={12} />
      <Heads out top={118} size={165} mark={4} items={[['now picture', 'Accurate hours', 0, h], ['and inviting', 'Photos', p - 2, at(12, 'photos')], ['consistent', 'Information', i - 2, at(12, 'information')], ['a dedicated', 'Location page', l - 3, at(12, 'location')], ['planning a visit is', 'Easier', at(12, 'planning'), at(12, 'easier')]]} />
      <Listing hours={s(h)} photos={s(p)} info={s(i)} page={s(l)} />
      <div style={{position: 'absolute', right: 70, top: 440, rotate: '6deg', zIndex: 3}}><Pill at={at(12, 'makes')} tone="good" size={52}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 14. SCRIPT scene 5 shot direction: tap directions, follow the route, reach the door. */
export const Route: React.FC = () => {
  const f = useCurrentFrame();
  const [t, w, d, o] = [at(13, 'taps'), at(13, 'walks'), at(13, 'door'), at(13, 'to')];
  const press = lin(f, t, t + 10);
  return (
    <AbsoluteFill>
      <World i={13} />
      <Heads out top={118} size={165} mark={1} items={[['a customer taps', 'Directions', -2, t], ['and walks right to', 'The door', w - 3, d]]} />
      {f < w + 6 ? <div style={{...center, ...abs(240, 1290, 600, 140), borderRadius: 80, background: C.blue, ...txt(58, 900, C.night), boxShadow: '0 24px 50px rgba(10,26,44,.25)', scale: String(1 - 0.07 * Math.sin(Math.PI * press)), opacity: lin(f, 0, 6) * (1 - lin(f, w - 4, w + 4))}}>Directions</div> : null}
      {f < w ? <Cursor x={680} y={1340 + (1 - glide(f, 0)) * 200} press={press} /> : null}
      {f >= o ? <div style={{...abs(190, 470, 700, 546), borderRadius: 44, overflow: 'hidden', border: '10px solid #fff', boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, o, o + 6), scale: String(0.7 + 0.3 * glide(f, o))}}><Front w={690} open={tw(f, d - 4, d + 10)} /></div> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 15. SCRIPT scene 6 and its call to action. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={14} />
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0.97 * lin(f, 0, 14)}} /></Full>
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 6, 16), scale: String(0.92 + 0.08 * glide(f, 6))}}><Logo w={620} /></div>
      <Heads dark top={620} size={165} mark={2} items={[['easier to', 'Find', at(14, 'easier'), at(14, 'find')], ['easier to', 'Choose', at(14, 'and'), at(14, 'choose')], ['be discoverable', 'Locally', at(14, 'be'), at(14, 'locally')]]} />
      <CommentBox word="LOCAL" from={at(14, 'comment')} typeAt={at(14, 'local', 1)} />
    </AbsoluteFill>
  );
};
