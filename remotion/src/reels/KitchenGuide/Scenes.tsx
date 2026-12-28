import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Connector, DotDraw, Odometer, Pill, glide, hop, serif, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {Thumb, World} from './kitchen';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.2});
const typed = (t: string, f: number, a: number, speed = 1.4) => t.slice(0, Math.max(0, Math.floor((f - a) * speed)));
const GOLD = '#F4C257', WARM = '#FFF3DC';

const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; tilt?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], tilt = 0, children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, rotate: `${mix(tilt * 3, tilt, p)}deg`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const Line: React.FC<{w: number | string; h?: number; c?: string}> = ({w, h = 20, c = C.grey}) => <div style={{width: w, height: h, borderRadius: h, background: c}} />;
const Glass: React.FC<{size: number; c?: string}> = ({size, c = C.blue}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" style={{flexShrink: 0}}><path d="M10 3 A7 7 0 1 1 9.9 3 M15 15 L21 21" /></svg>;
const Sale: React.FC<{w: number; h: number; size: number}> = ({w, h, size}) => <div style={{...center, width: w, height: h, background: C.red, position: 'relative', overflow: 'hidden'}}><div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, rgba(255,255,255,.08) 0 26px, transparent 26px 52px)'}} /><div style={{...big, fontSize: size, color: '#fff', rotate: '-6deg', textAlign: 'center'}}>BIG<br />SALE</div></div>;

/** 1. SCRIPT scene 1: a sales post dissolves into a practical guide. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [cmp, op, is, rea, cho] = [at(0, 'comparing'), at(0, 'options'), at(0, 'is'), at(0, 'reason'), at(0, 'choose')];
  const up = glide(f, is - 4);
  const flip = tw(f, rea - 4, rea + 12);
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={170} mark={2} items={[['your customers want', 'Answers', -24, 2], ['and they compare', 'Options', at(0, 'and') - 2, op], ['does your content help them', 'Choose you?', is, cho]]} />
      <div style={{...card, ...abs(80, 450, 920, 140), borderRadius: 80, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, padding: '0 46px', translate: `0 ${-up * 60}px`, opacity: 1 - up, ...txt(52, 700)}}><Glass size={56} />{typed('kitchen renovation ideas', f, -14, 0.9)}<span style={{color: C.blue}}>|</span></div>
      {['What comes first?', 'How long?', 'Which layout?'].map((q, i) => { const a = -14 + i * 6; return <div key={q} style={{...center, position: 'absolute', left: [90, 590, 300][i], top: [640, 700, 800][i], height: 104, padding: '0 38px', borderRadius: 60, background: C.blue, ...txt(46, 800, C.night), whiteSpace: 'nowrap', opacity: lin(f, a, a + 4) * (1 - up), scale: String(snap(f, a)), translate: `0 ${Math.sin(f / 14 + i) * 8}px`}}>{q}</div>; })}
      {(['kitchen', 'counter'] as const).map((k, i) => <Rise key={k} a={cmp - 4 + i * 6} box={[80 + i * 480, 950, 440, 480]} from={[i ? 300 : -300, 0]} style={{overflow: 'hidden', opacity: lin(f, cmp - 4 + i * 6, cmp + 3 + i * 6) * (1 - up)}}><Thumb kind={k} w={440} h={270} /><div style={{padding: 30, display: 'flex', flexDirection: 'column', gap: 18}}><div style={txt(46, 900)}>Option {i ? 'B' : 'A'}</div><Line w="86%" /><Line w="60%" /></div></Rise>)}
      {f >= is - 6 ? <div style={{...abs(150, 450, 780, 980), perspective: 1800, opacity: lin(f, is - 6, is + 2), translate: `0 ${(1 - up) * 240}px`}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip * 180}deg) scale(${1 - 0.1 * Math.sin(Math.PI * flip)})`}}>
          <div style={{...card, position: 'absolute', inset: 0, overflow: 'hidden', backfaceVisibility: 'hidden'}}><div style={{padding: '30px 36px', display: 'flex', alignItems: 'center', gap: 22, ...txt(42, 800)}}><span style={{width: 74, height: 74, borderRadius: 74, background: C.grey}} />Your latest post</div><Sale w={780} h={680} size={230} /><div style={{padding: '40px 36px'}}><Line w="60%" h={26} /></div></div>
          <div style={{...card, position: 'absolute', inset: 0, overflow: 'hidden', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderColor: C.cyan, borderWidth: 6, boxSizing: 'border-box'}}><Thumb kind="kitchen" w={780} h={400} /><div style={{padding: '34px 44px'}}><div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 72, lineHeight: 1.08, color: C.navy}}>Plan your new kitchen, step by step</div>{['Decide how you use it', 'Measure the room', 'Choose a layout'].map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 28, ...txt(46, 700), opacity: lin(f, rea + 8 + i * 4, rea + 14 + i * 4)}}><Tick size={54} />{t}</div>)}</div></div>
        </div>
      </div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. Real questions meet a sales post. */
export const Family: React.FC = () => {
  const f = useCurrentFrame();
  const [fam, w, h, post, sale] = [at(1, 'family'), at(1, 'what'), at(1, 'how'), at(1, 'latest'), at(1, 'big')];
  const slam = snap(f, sale);
  const jolt = f >= sale ? Math.exp(-(f - sale) / 6) * Math.sin((f - sale) * 1.6) * 16 : 0;
  const Body: React.FC<{x: number; s: number; c: string; i: number}> = ({x, s, c, i}) => <g transform={`translate(${x} 0) scale(${s * glide(f, fam - 6 + i * 4)})`} style={{transformOrigin: `${x}px 0`}}><circle cy="-250" r="62" fill="#F2C9A5" /><path d="M-66 -258 A66 66 0 0 1 66 -258 Q30 -300 0 -296 Q-40 -296 -66 -258 Z" fill={['#3B2A20', '#7A4A2A', '#3B2A20'][i]} /><path d="M-96 0 C-96 -130 -70 -176 0 -176 S96 -130 96 0 Z" fill={c} /></g>;
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} items={[['picture a family planning a', 'New kitchen', 0, at(1, 'new')], ['what should they', 'Plan first?', w, at(1, 'plan')], ['and how long will it', 'Take?', h, at(1, 'take')], ['your latest post just says', 'Big sale', at(1, 'and'), sale]]} />
      <svg width="1080" height="420" viewBox="0 -400 1080 420" style={{position: 'absolute', left: 0, top: 1020, overflow: 'visible'}}><Body x={330} s={1} c={C.blue} i={0} /><Body x={740} s={0.96} c="#00B9A5" i={1} /><Body x={540} s={0.66} c={GOLD} i={2} /></svg>
      {([['What should we plan first?', w, 90, 470], ['How long will it take?', h, 330, 620]] as const).map(([q, a, x, y], i) => f >= a - 2 ? <div key={q} style={{...center, position: 'absolute', left: x, top: y, height: 122, padding: '0 46px', borderRadius: i ? '64px 64px 14px 64px' : '64px 64px 64px 14px', background: '#fff', ...txt(52, 800), whiteSpace: 'nowrap', opacity: lin(f, a - 2, a + 3) * (1 - 0.7 * lin(f, sale, sale + 6)), scale: String(snap(f, a - 2))}}>{q}</div> : null)}
      {f >= post - 4 ? <div style={{...card, ...abs(250, 500, 580, 640), overflow: 'hidden', zIndex: 3, opacity: lin(f, post - 4, post + 3), translate: `${jolt}px ${(1 - glide(f, post - 4)) * -300}px`, rotate: `${mix(-8, -3, glide(f, post - 4))}deg`, boxShadow: '0 50px 120px rgba(0,0,0,.6)'}}><div style={{...txt(38, 800), padding: '22px 30px'}}>Your latest post</div><div style={{position: 'absolute', left: 30, right: 30, top: 100, height: 480, borderRadius: 24, background: '#E3EAF0'}} /><div style={{position: 'relative', scale: String(f >= sale ? 1.25 - 0.25 * slam : 1), opacity: lin(f, sale - 1, sale + 2)}}><Sale w={580} h={480} size={180} /></div></div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: random posts, an old article, and planes that miss the audience. */
export const Random: React.FC = () => {
  const f = useCurrentFrame();
  const [inc, weak, con, aud] = [at(2, 'inconsistent'), at(2, 'weak'), at(2, 'connect'), at(2, 'audience')];
  const cells: Record<number, [string, string]> = {1: ['SALE', C.red], 2: ['SALE', C.red], 8: ['Joke', '#8A7BD6'], 13: ['?', '#5F7C93'], 19: ['SALE', C.red]};
  const shots: [number, string][] = [[con - 4, 'M150 1330 C420 1180 640 1190 1120 1120'], [con + 5, 'M150 1330 C380 1240 560 1330 760 1470'], [con + 14, 'M150 1330 C360 1140 560 1080 700 1010']];
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={160} items={[['without a clear', 'Strategy', -4, at(2, 'strategy')], ['the posts are', 'Inconsistent', inc - 3, inc], ['the information is', 'Weak', weak - 3, weak], ['and it misses the right', 'Audience', con - 2, aud]]} />
      <Rise a={-4} box={[90, 450, 900, 600]} style={{padding: '30px 36px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', ...txt(44, 900)}}>Content plan<span style={{color: C.slate, fontWeight: 700}}>This month</span></div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12, marginTop: 24}}>{Array.from({length: 28}, (_, n) => { const c = cells[n]; const a = inc - 2 + [1, 2, 8, 13, 19].indexOf(n) * 4; return <div key={n} style={{...center, height: 104, borderRadius: 18, background: c && f >= a ? c[1] : '#EDF2F6', ...txt(32, 900, '#fff'), scale: String(c ? 0.7 + 0.3 * snap(f, a) : 1), rotate: c ? `${((n * 7) % 11) - 5}deg` : undefined}}>{c && f >= a ? c[0] : ''}</div>; })}</div>
      </Rise>
      {f >= weak - 4 ? <Rise a={weak - 4} box={[470, 760, 530, 330]} from={[300, 0]} tilt={4} style={{padding: '32px 38px', background: '#EFE6CF', opacity: lin(f, weak - 4, weak + 3) * (1 - lin(f, con - 8, con)), zIndex: 2}}><div style={txt(50, 900)}>Top 2016 trends</div><div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24}}><Line w="90%" c="#D6C9A6" /><Line w="70%" c="#D6C9A6" /></div><div style={{marginTop: 26}}><Pill at={weak + 6} tone="bad" size={36}>Out of date</Pill></div></Rise> : null}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: lin(f, con - 12, con - 4)}} fill="none"><g transform="translate(820 1270)">{[120, 82, 44].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#0B2136' : C.blue} stroke="#fff" strokeWidth="6" />)}</g>{shots.map(([a, d]) => <path key={d} d={d} stroke="#8ED8FF" strokeWidth="7" strokeDasharray="4 18" strokeLinecap="round" opacity={0.7 * lin(f, a + 6, a + 14)} />)}</svg>
      {shots.map(([a, d], i) => f >= a ? <div key={d} style={{position: 'absolute', left: 0, top: 0, offsetPath: `path('${d}')`, offsetDistance: `${tw(f, a, a + 24) * 100}%`, opacity: 1 - lin(f, a + 26, a + 36)}}><svg width="90" height="76" viewBox="0 0 90 76"><path d="M2 38 L86 4 L60 72 L40 48 Z" fill="#fff" /><path d="M86 4 L40 48 L38 68 Z" fill="#B9D3E6" /></svg></div> : null)}
      <div style={{...center, position: 'absolute', left: 640, top: 1400, width: 360, ...txt(44, 900, C.ice), opacity: lin(f, con - 6, con + 2)}}>Right audience</div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. SCRIPT scene 3: three steps up, while the kitchen is built behind. */
export const Stairs: React.FC = () => {
  const f = useCurrentFrame();
  const s = [at(3, 'educates'), at(3, 'builds'), at(3, 'guides')];
  const hop3 = (axis: 0 | 1) => hop(f, [[0, [-120, 1230][axis]], [s[0] - 4, [235, 1010][axis]], [s[1] - 4, [545, 810][axis]], [s[2] - 4, [855, 610][axis]]], glide);
  const air = s.reduce((a, x) => a + Math.sin(Math.PI * lin(f, x - 4, x + 8)) * 90, 0);
  const t = ['Educate', 'Build trust', 'Guide'];
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads out top={118} size={165} mark={3} items={[['content marketing is sharing', 'Helpful info', 0, at(3, 'helpful')], ['it', 'Educates', at(3, 'that'), s[0]], ['it', 'Builds trust', s[1] - 3, s[1]], ['and it', 'Guides', at(3, 'and', 1), s[2]]]} />
      {t.map((l, i) => { const p = glide(f, s[i] - 6); const h = [330, 530, 730][i]; return <div key={l} style={{position: 'absolute', left: 90 + i * 305, top: 1440 - h * p, width: 290, height: h * p, borderRadius: '36px 36px 0 0', background: [C.blue, '#1FB6E8', C.cyan][i], boxShadow: '0 -10px 50px rgba(10,60,100,.22)', overflow: 'hidden', opacity: lin(f, s[i] - 6, s[i] - 1)}}><div style={{textAlign: 'center', marginTop: 44, ...txt(52, 900, C.night)}}>{l}</div><div style={{...center, marginTop: 26}}><DotDraw at={s[i]} size={110} color={C.night} paths={[['M50 26 C36 14 22 14 12 18 V78 C24 74 38 76 50 86 C62 76 76 74 88 78 V18 C78 14 64 14 50 26 Z', 'M50 26 V86'], ['M50 12 L84 26 V50 C84 72 68 84 50 90 C32 84 16 72 16 50 V26 Z', 'M34 50 L46 62 L68 38'], ['M20 86 V16', 'M20 20 H80 L66 38 L80 56 H20']][i]} /></div></div>; })}
      <div style={{position: 'absolute', left: hop3(0) - 60, top: hop3(1) - air - 90, width: 120}}><svg width="120" height="180" viewBox="0 0 120 180"><circle cx="60" cy="40" r="34" fill="#F2C9A5" stroke="#fff" strokeWidth="6" /><path d="M8 176 C8 104 26 84 60 84 S112 104 112 176 Z" fill={C.navy} stroke="#fff" strokeWidth="6" /></svg></div>
    </AbsoluteFill>
  );
};

/** 5. One customer question becomes four useful pieces. */
export const Split: React.FC = () => {
  const f = useCurrentFrame();
  const q = at(4, 'question');
  const a = [at(4, 'guide'), at(4, 'checklist'), at(4, 'short'), at(4, 'service')];
  const names = ['Guide', 'Checklist', 'Short video', 'Service page'];
  const body = [
    <Thumb key="g" kind="kitchen" w={430} h={210} />,
    <div key="c" style={{padding: '30px 34px 0', display: 'flex', flexDirection: 'column', gap: 20}}>{[340, 280, 310].map((w, i) => <div key={w} style={{display: 'flex', gap: 18, alignItems: 'center'}}><Tick size={42} on={snap(f, a[1] + 6 + i * 4)} /><Line w={w - 80} h={22} /></div>)}</div>,
    <div key="v" style={{position: 'relative'}}><Thumb kind="lights" w={430} h={210} /><div style={{...center, position: 'absolute', inset: 0}}><div style={{...center, width: 100, height: 100, borderRadius: 100, background: '#fff', scale: String(1 + 0.05 * Math.sin(f / 5))}}><svg width="44" height="50" viewBox="0 0 44 50"><path d="M6 4 L42 25 L6 46 Z" fill={C.blue} /></svg></div></div><div style={{position: 'absolute', left: 0, bottom: 0, height: 12, width: `${lin(f, a[2], a[2] + 90) * 100}%`, background: C.cyan}} /></div>,
    <div key="s" style={{padding: '28px 34px 0', display: 'flex', flexDirection: 'column', gap: 18}}><Line w="80%" h={28} c="#8FB3CC" /><Line w="95%" /><div style={{...center, height: 82, borderRadius: 50, background: C.blue, ...txt(36, 900, C.night)}}>Plan a visit</div></div>,
  ];
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={165} items={[['one good', 'Question', 0, q], ['can become a', 'Guide', at(4, 'can'), a[0]], ['a', 'Checklist', a[1] - 3, a[1]], ['a', 'Short video', a[2] - 2, a[2]], ['and a clear', 'Service page', at(4, 'and'), a[3]]]} />
      {a.map((x, i) => <Connector key={i} d={`M540 610 L${i % 2 ? 765 : 315} ${i > 1 ? 1120 : 740}`} at={x - 8} dot={false} />)}
      <div style={{...center, ...abs(110, 470, 860, 150), borderRadius: 80, background: C.night, ...txt(56, 900, C.ice), scale: String(0.8 + 0.2 * snap(f, -2)), opacity: lin(f, -4, 3), zIndex: 2}}>What should we plan first?</div>
      {names.map((n, i) => f >= a[i] - 3 ? <Rise key={n} a={a[i] - 3} box={[i % 2 ? 550 : 90, 690 + (i > 1 ? 380 : 0), 440, 350]} from={[i % 2 ? 120 : -120, -200]} style={{overflow: 'hidden', borderWidth: 5, borderColor: C.blue}}><div style={{height: 214, overflow: 'hidden'}}>{body[i]}</div><div style={{...center, height: 122, ...txt(50, 900), background: '#fff'}}>{n}</div></Rise> : null)}
      <Note />
    </AbsoluteFill>
  );
};

/** 6. ADDED trend: people choose human expertise. */
export const Human: React.FC = () => {
  const f = useCurrentFrame();
  const [ex, s, n, br, hu, he] = [at(5, 'experience'), at(5, 'in'), at(5, '69%'), at(5, 'brands'), at(5, 'human'), at(5, 'heavy')];
  const p = tw(f, n - 4, n + 30);
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={165} items={[['this matters:', 'Real experience', 0, ex], ['in a US survey', '69%', s, n], ['more likely to choose', 'Human expertise', at(5, 'more'), hu]]} />
      <div style={{...card, ...abs(70, 450, 940, 960), boxSizing: 'border-box', opacity: lin(f, 0, 8), translate: `0 ${(1 - glide(f, 0)) * 200}px`}}>
        <svg width="560" height="560" viewBox="-280 -280 560 560" style={{position: 'absolute', left: 188, top: 40}}><circle r="225" fill="none" stroke="#E3EAF0" strokeWidth="58" /><circle r="225" fill="none" stroke={C.blue} strokeWidth="58" strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0.0001, 0.69 * p)} 2`} transform="rotate(-90)" opacity={p > 0 ? 1 : 0} />
          <g opacity={1 - lin(f, n - 8, n - 2)} transform={`scale(${0.9 + 0.1 * snap(f, 4)})`} fill="none" stroke={C.navy} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"><path d="M-96 96 L36 -36 M10 -62 L62 -10 M-2 -74 L74 2 L104 -28 C70 -62 40 -90 4 -104 Z" fill={GOLD} /></g></svg>
        <div style={{...center, position: 'absolute', left: 0, right: 0, top: 210, height: 220, opacity: lin(f, n - 4, n)}}><Odometer to={69} at={n - 4} frames={24} suffix="%" style={{fontSize: 170, color: C.navy}} /></div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 622, display: 'flex', gap: 18}}>{([['Human expertise', hu, true], ['Heavy AI use', he, false]] as const).map(([l, a, ok]) => <div key={l} style={{...center, flex: 1, gap: 14, height: 150, borderRadius: 40, border: `5px solid ${f >= a ? (ok ? C.blue : C.red) : C.grey}`, background: f >= a && ok ? '#E6F5FF' : '#fff', ...txt(41, 900, f >= a && !ok ? '#8FA3B5' : C.navy), opacity: lin(f, br - 4, br + 4), scale: String(1 + 0.07 * Math.sin(Math.PI * lin(f, a, a + 10))), whiteSpace: 'nowrap'}}>{l}{f >= a ? <Tick size={48} bad={!ok} on={snap(f, a)} /> : null}</div>)}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 812, textAlign: 'center', ...txt(36, 700, '#41566A'), lineHeight: 1.35, opacity: lin(f, s + 8, s + 16)}}>More likely to choose brands that emphasize it.<br />Source: Gartner survey, US consumers</div>
      </div>
    </AbsoluteFill>
  );
};

/** 7. SCRIPT scene 4: a cabinet with four drawers. */
export const Drawers: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(6, 'turn');
  const s = glide(f, g - 4);
  const rows: [string, string, number][] = [['Content plans', 'made for your audience', at(6, 'audience-focused')], ['Articles', 'optimised for search', at(6, 'search-optimised')], ['Helpful guides', 'people can use', at(6, 'helpful')], ['Website content', 'clear and compelling', at(6, 'compelling')]];
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot, we use your', 'Expertise', at(6, 'at'), at(6, 'expertise')]]} />
      <div style={{...center, position: 'absolute', left: 540 - mix(840, 860, s) / 2, top: mix(560, 430, s), width: mix(840, 860, s), height: mix(660, 300, s), borderRadius: mix(70, 44, s), background: C.night, overflow: 'hidden', boxShadow: '0 40px 90px rgba(6,20,35,.35)', opacity: lin(f, 0, 7), zIndex: 2}}><Logo w={mix(700, 340, s)} /></div>
      {rows.map(([t, d, a], i) => {
        const o = glide(f, a - 3);
        return <div key={t} style={{position: 'absolute', left: 110, top: 746 + i * 176, width: 860, height: 164, borderRadius: 26, background: '#235872', opacity: s, boxShadow: 'inset 0 12px 26px rgba(0,0,0,.45)'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: interpolateColors(o, [0, 1], ['#2F6F92', '#FFFFFF']), border: `5px solid ${interpolateColors(o, [0, 1], ['#235872', C.blue])}`, boxSizing: 'border-box', transform: `translateY(${o * 6}px) scale(${1 + 0.055 * o})`, boxShadow: `0 ${10 + 26 * o}px ${20 + 40 * o}px rgba(6,20,35,${0.1 + 0.2 * o})`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px'}}>
            <div style={{opacity: lin(f, a, a + 6)}}><div style={txt(56, 900)}>{t}</div><div style={txt(38, 700, C.slate)}>{d}</div></div>
            <div style={{width: 120, height: 22, borderRadius: 20, background: GOLD, position: 'absolute', left: mix(370, 690, o), top: 66}} />
          </div>
        </div>;
      })}
    </AbsoluteFill>
  );
};

/** 8. Questions from real customers are pinned on a board. */
export const Collect: React.FC = () => {
  const f = useCurrentFrame();
  const [kn, co, qu, we] = [at(7, 'know'), at(7, 'collect'), at(7, 'questions'), at(7, 'every')];
  const notes: [string, string, number][] = [['What do we plan first?', '#FFE49A', qu - 6], ['How long will it take?', '#BFE8FF', qu + 4], ['Can we stay at home?', '#C9F2DD', qu + 14], ['Which counter is easy to clean?', '#FFD3C2', we]];
  const up = glide(f, co - 4);
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['it starts with what you already', 'Know', 0, kn], ['we collect customer', 'Questions', co - 2, qu], ['the ones they ask', 'Every week', at(7, 'ask'), we]]} />
      <div style={{...card, ...abs(110, mix(660, 460, up), 860, 220), borderRadius: 110, background: C.night, border: 0, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box', opacity: lin(f, 0, 7)}}><div style={{...center, width: 140, height: 140, borderRadius: 140, background: C.cyan, flexShrink: 0}}><svg width="70" height="90" viewBox="0 0 70 90" fill="none" stroke={C.night} strokeWidth="9" strokeLinecap="round"><rect x="21" y="6" width="28" height="46" rx="14" fill={C.night} /><path d="M8 40 A27 27 0 0 0 62 40 M35 68 V84" /></svg></div><div style={{flex: 1}}><div style={txt(44, 900, C.ice)}>Your team, talking</div><div style={{display: 'flex', alignItems: 'center', gap: 10, height: 74}}>{Array.from({length: 26}, (_, i) => <div key={i} style={{width: 11, borderRadius: 10, background: C.cyan, height: 12 + 54 * Math.abs(Math.sin(i * 1.3 + f / 4) * Math.sin(i * 0.4 + f / 11))}} />)}</div></div></div>
      {notes.map(([t, c, a], i) => { const p = glide(f, a); return f >= a ? <div key={t} style={{...center, position: 'absolute', left: i % 2 ? 560 : 100, top: 736 + Math.floor(i / 2) * 354, width: 420, height: 326, background: c, borderRadius: 16, padding: 34, boxSizing: 'border-box', textAlign: 'center', ...txt(54, 800), rotate: `${mix([-22, 18, 14, -16][i], [-3, 2, 2.5, -2][i], p)}deg`, translate: `0 ${(1 - p) * -260}px`, opacity: lin(f, a, a + 4), boxShadow: '0 26px 50px rgba(10,26,44,.22)'}}>{t}<span style={{position: 'absolute', top: -18, left: 192, width: 36, height: 36, borderRadius: 36, background: C.red, boxShadow: '0 8px 12px rgba(0,0,0,.25)', scale: String(snap(f, a + 5))}} /></div> : null; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 9. The calendar, in order. */
export const Calendar: React.FC = () => {
  const f = useCurrentFrame();
  const [ca, to, re, da] = [at(8, 'calendar'), at(8, 'topic'), at(8, 'reader'), at(8, 'date')];
  const plan: Record<number, [string, string]> = {1: ['Guide', C.blue], 4: ['Video', '#00B9A5'], 8: ['Answer', GOLD], 11: ['Article', C.blue], 15: ['Guide', C.blue], 18: ['Video', '#00B9A5'], 22: ['Answer', GOLD], 25: ['Article', C.blue]};
  const keys = Object.keys(plan).map(Number);
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={165} items={[['then we plan it on a', 'Calendar', 0, ca], ['each piece has a', 'Topic', at(8, 'each'), to], ['a', 'Reader', re - 3, re], ['and a', 'Date', at(8, 'and'), da]]} />
      <Rise a={-4} box={[90, 450, 900, 600]} style={{padding: '30px 36px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', ...txt(44, 900)}}>Content plan<span style={{color: C.blue}}>This month</span></div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12, marginTop: 24}}>{Array.from({length: 28}, (_, n) => { const c = plan[n]; const a = ca - 8 + keys.indexOf(n) * 3; const open = n === 1 && f >= to - 4; return <div key={n} style={{height: 104, borderRadius: 18, background: '#EDF2F6'}}>{c && f >= a ? <div style={{...center, height: 104, borderRadius: 18, background: c[1], ...txt(29, 900, C.night), translate: `0 ${(1 - snap(f, a)) * -80}px`, opacity: lin(f, a, a + 3), outline: open ? `7px solid ${C.navy}` : undefined}}>{c[0]}</div> : null}</div>; })}</div>
      </Rise>
      {([['Topic', 'What to plan first', to], ['Reader', 'A family, first renovation', re], ['Date', 'Tuesday', da]] as const).map(([l, t, a], i) => f >= a - 3 ? <Rise key={l} a={a - 3} box={[90, 1076 + i * 124, 900, 112]} from={[i % 2 ? 300 : -300, 0]} style={{borderRadius: 60, display: 'flex', alignItems: 'center', gap: 34, padding: '0 22px', borderColor: C.blue, borderWidth: 5}}><span style={{...center, width: 200, height: 74, borderRadius: 50, background: C.blue, ...txt(42, 900, C.night)}}>{l}</span><span style={txt(48, 800)}>{t}</span></Rise> : null)}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. Every piece leads on to the next one. */
export const Next: React.FC = () => {
  const f = useCurrentFrame();
  const [le, ne, no, de] = [at(9, 'leads'), at(9, 'next'), at(9, 'nobody'), at(9, 'dead')];
  const st: [string, string][] = [['Guide', 'Plan your kitchen'], ['Checklist', 'Before the work starts'], ['Service page', 'How we work'], ['Consultation', 'Talk to a person']];
  const a = [0, le, ne, no];
  const dot = hop(f, st.map((_, i) => [i ? a[i] - 2 : -10, 540 + i * 236] as [number, number]), glide);
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={165} mark={2} items={[['each piece', 'Leads on', 0, le], ['to a', 'Next step', at(9, 'to'), ne], ['so there is', 'No dead end', no - 2, de]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}><path d="M190 540 V1250" stroke="#C6D6E2" strokeWidth="16" strokeLinecap="round" /><path d={`M190 540 V${Math.max(541, dot)}`} stroke={C.blue} strokeWidth="16" strokeLinecap="round" /></svg>
      {st.map(([t, d], i) => { const on = f >= a[i]; const last = i === 3; return <React.Fragment key={t}><Rise a={2 + i * 3} box={[290, 450 + i * 236, 700, 190]} from={[200, 0]} style={{borderWidth: 6, borderColor: on ? (last ? C.cyan : C.blue) : C.grey, background: on && last ? C.night : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px'}}><div><div style={txt(58, 900, on ? (last ? C.ice : C.navy) : '#8FA3B5')}>{t}</div><div style={txt(38, 700, on && last ? '#A9C3D9' : C.slate)}>{d}</div></div>{on ? <Tick size={72} on={snap(f, a[i] + 3)} /> : null}</Rise><div style={{position: 'absolute', left: 162, top: 512 + i * 236, width: 56, height: 56, borderRadius: 56, background: on ? C.blue : '#C6D6E2', border: '7px solid #fff', boxSizing: 'border-box'}} /></React.Fragment>; })}
      <div style={{position: 'absolute', left: 140, top: dot - 50, width: 100, height: 100, borderRadius: 100, background: C.cyan, border: `9px solid ${C.night}`, boxSizing: 'border-box', boxShadow: '0 0 60px rgba(0,200,255,.7)', scale: String(1 + 0.12 * Math.sin(Math.PI * lin(f, de, de + 12)))}} />
      <Note />
    </AbsoluteFill>
  );
};

/** 11. SCRIPT scene 5: the same website, from three sales posts to a useful hub. */
export const Hub: React.FC = () => {
  const f = useCurrentFrame();
  const [oak, sa, po] = [at(10, 'oakridge'), at(10, 'sales'), at(10, 'posts')];
  const g = [at(10, 'guides'), at(10, 'checklists'), at(10, 'answers')];
  const wi = at(10, 'with');
  const items = [['Renovation guides', 'Layouts, lights and counters', 'kitchen'], ['Planning checklists', 'Before, during and after', 'plan'], ['Helpful answers', 'Real questions, plain words', 'counter']] as const;
  const all = f >= g[2] + 8;
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={155} items={[['imagine', 'Oakridge', 0, oak], ['replacing occasional', 'Sales posts', at(10, 'replacing'), sa], ['with practical', 'Guides', wi, g[0]], ['project planning', 'Checklists', at(10, 'project'), g[1]], ['and helpful', 'Answers', at(10, 'and'), g[2]]]} />
      <Rise a={-2} box={[80, 440, 920, 1000]} style={{overflow: 'hidden', borderWidth: 6, borderColor: all ? C.cyan : C.grey, boxShadow: all ? '0 0 90px rgba(0,200,255,.45)' : card.boxShadow}}>
        <div style={{height: 118, background: C.navy, display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px', ...txt(46, 900, C.ice)}}><svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke={GOLD} strokeWidth="6" strokeLinejoin="round"><path d="M8 26 H52 V52 H8 Z M30 26 V52 M4 18 H56 M20 38 H24 M36 38 H40" /></svg>Oakridge Kitchens</div>
        {items.map(([t, d, k], i) => { const p = tw(f, g[i] - 8, g[i] + 8); return <div key={t} style={{position: 'absolute', left: 30, top: 146 + i * 282, width: 848, height: 262, perspective: 1600}}><div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${p * 180}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: '#F1F5F8', backfaceVisibility: 'hidden', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 40}}><Sale w={300} h={262} size={84} /><div style={{display: 'flex', flexDirection: 'column', gap: 22}}><div style={txt(44, 800, '#8FA3B5')}>{['Big sale', 'Another sale', 'Last chance'][i]}</div><Line w={360} /><Line w={220} /></div></div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: WARM, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 34, border: `5px solid ${GOLD}`, boxSizing: 'border-box'}}><Thumb kind={k} w={300} h={262} /><div><div style={{...txt(49, 900), whiteSpace: 'nowrap'}}>{t}</div><div style={{...txt(35, 700, '#5C6B78'), marginTop: 10}}>{d}</div></div></div>
        </div></div>; })}
      </Rise>
      <div style={{position: 'absolute', right: 46, top: 410, rotate: '6deg', zIndex: 3, opacity: 1 - lin(f, wi - 4, wi + 4)}}><Pill at={po} tone="bad" size={50}>Before</Pill></div>
      <div style={{position: 'absolute', right: 46, top: 410, rotate: '6deg', zIndex: 3}}><Pill at={g[2] + 6} tone="good" size={50}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 12. SCRIPT scene 5: the reader understands the options, then asks for a consultation. */
export const Reader: React.FC = () => {
  const f = useCurrentFrame();
  const [un, op, rq, cs] = [at(11, 'understand'), at(11, 'options'), at(11, 'requesting'), at(11, 'consultation')];
  const press = lin(f, cs + 6, cs + 18);
  const plans: [string, string][] = [['One wall', 'M10 14 H90'], ['L-shape', 'M14 10 V78 M14 14 H90'], ['Island', 'M10 14 H90 M30 58 H74']];
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={155} mark={1} items={[['customers understand their', 'Options', 0, op], ['before requesting a', 'Consultation', at(11, 'before'), cs]]} />
      <div style={{...abs(190, 430, 700, 1020), borderRadius: 88, background: '#02090F', padding: 20, boxSizing: 'border-box', boxShadow: '0 50px 110px rgba(6,20,35,.4)', opacity: lin(f, 0, 8), translate: `0 ${(1 - glide(f, 0)) * 300}px`}}>
        <div style={{height: '100%', borderRadius: 70, overflow: 'hidden', background: '#fff', padding: '54px 40px 0', boxSizing: 'border-box'}}>
          <div style={{fontFamily: serif, fontStyle: 'italic', fontWeight: 600, fontSize: 60, lineHeight: 1.1, color: C.navy}}>Which layout fits your home?</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 34}}>{plans.map(([t, d], i) => { const a = un + i * 7; const on = f >= a; return <div key={t} style={{height: 168, borderRadius: 34, border: `5px solid ${on ? C.blue : C.grey}`, background: on ? '#E6F5FF' : '#fff', display: 'flex', alignItems: 'center', gap: 34, padding: '0 32px', boxSizing: 'border-box'}}><svg width="130" height="118" viewBox="0 0 100 90"><rect x="4" y="4" width="92" height="82" rx="6" fill="#fff" stroke="#9FB4C4" strokeWidth="4" /><path d={d} stroke={C.blue} strokeWidth="15" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, a, a + 16)} /></svg><span style={{flex: 1, ...txt(52, 900)}}>{t}</span>{on ? <Tick size={62} on={snap(f, a + 6)} /> : null}</div>; })}</div>
          <div style={{...center, height: 124, borderRadius: 70, marginTop: 34, background: press >= 0.5 ? C.cyan : C.blue, ...txt(43, 900, C.night), opacity: lin(f, rq - 8, rq), scale: String((0.8 + 0.2 * snap(f, rq - 8)) * (1 - 0.07 * Math.sin(Math.PI * press)))}}>{press >= 0.5 ? 'Request sent' : 'Request a consultation'}</div>
        </div>
      </div>
      {f >= rq - 6 ? <Cursor x={hop(f, [[0, 1020], [rq, 760]], glide)} y={hop(f, [[0, 1650], [rq, 1340]], glide)} press={press} /> : null}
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
      <Heads dark top={620} size={165} mark={3} items={[['make every word work towards', 'Your growth', 0, at(12, 'your')], ['first', 'Educate', at(12, 'educate') - 3, at(12, 'educate')], ['then', 'Build trust', at(12, 'build') - 3, at(12, 'build')], ['and', 'Grow', at(12, 'grow.') - 3, at(12, 'grow.')]]} />
      <CommentBox word="CONTENT" from={at(12, 'comment')} typeAt={at(12, 'content')} />
    </AbsoluteFill>
  );
};
