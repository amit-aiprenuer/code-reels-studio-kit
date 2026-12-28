import React from 'react';
import {Full} from '../../kit/lift';
import {AbsoluteFill, Img, interpolateColors, staticFile, useCurrentFrame} from 'remotion';
import {C, Cursor, card, center, fontFamily, lin, tw} from '../../kit/theme';
import {Connector, DotDraw, Odometer, Pill, glide, hop, snap, speedBlur} from '../../kit/motion';
import {CommentBox, Heads, Note, abs, big, mix, wordTimer} from '../../kit/service';
import {Logo} from '../Branding/Scenes';
import {World} from './wall';
import voice from './voice.json';

const at = wordTimer(voice);
const txt = (size: number, weight = 700, color: string = C.navy): React.CSSProperties => ({fontFamily, fontSize: size, fontWeight: weight, color, letterSpacing: '-0.02em', lineHeight: 1.22});
const typed = (t: string, f: number, a: number, speed = 1.6) => t.slice(0, Math.max(0, Math.floor((f - a) * speed)));
const GOLD = '#F4C257';
const HERO = 'Waited two hours. Nobody told me why.';
const REPLY = 'Hi Dana, you’re right, and we’re sorry. If a job runs late, we now text you. May I call you today? Sam';

const Rise: React.FC<{a: number; box: [number, number, number, number]; from?: [number, number]; tilt?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({a, box, from = [0, 220], tilt = 0, children, style}) => {
  const f = useCurrentFrame();
  const p = glide(f, a);
  return <div style={{...card, ...abs(...box), boxSizing: 'border-box', opacity: lin(f, a, a + 7), translate: `${(1 - p) * from[0]}px ${(1 - p) * from[1]}px`, rotate: `${mix(tilt * 3, tilt, p)}deg`, filter: speedBlur((x) => (from[0] + from[1]) * glide(x, a), f, 0.1, 10), ...style}}>{children}</div>;
};
const Tick: React.FC<{size: number; on?: number; bad?: boolean}> = ({size, on = 1, bad}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bad ? C.red : C.cyan, scale: String(on), flexShrink: 0}}><svg width={size * 0.56} height={size * 0.56} viewBox="0 0 20 20" fill="none" stroke={bad ? '#fff' : C.night} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d={bad ? 'M4 4 L16 16 M16 4 L4 16' : 'M3 11 L8 16 L17 5'} /></svg></span>;
const Face: React.FC<{l: string; size: number; bg?: string}> = ({l, size, bg = GOLD}) => <span style={{...center, display: 'inline-flex', width: size, height: size, borderRadius: size, background: bg, flexShrink: 0, ...txt(size * 0.5, 900, C.night)}}>{l}</span>;
/** A sample review: name and words only. No star ratings are shown anywhere in this reel. */
const Review: React.FC<{who: string; text: string; size?: number; bg?: string}> = ({who, text, size = 50, bg}) => <><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Face l={who[0]} size={size * 1.3} bg={bg} /><div style={txt(size * 0.72, 800, C.slate)}>{who}</div></div><div style={{marginTop: size * 0.34, ...txt(size, 800)}}>{text}</div></>;

/** 1. SCRIPT scene 1: customers scan what others say, and one message has no reply. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const [oth, what, tell] = [at(0, 'others'), at(0, 'what', 1), at(0, 'telling')];
  const dim = lin(f, what, what + 10);
  const rows: [string, string, string, number][] = [['Priya', 'Friendly team, fair price.', '#8ED0FF', -20], ['Dana', HERO, GOLD, -11], ['Marco', 'My car is quiet again. Thanks!', '#9BE3C4', -4]];
  return (
    <AbsoluteFill>
      <World i={0} />
      <Heads dark out top={118} size={170} mark={2} items={[['before customers', 'Choose you', -24, 2], ['they check what', 'Others say', at(0, 'they') - 2, oth], ['what do reviews', 'Tell them?', what - 2, tell]]} />
      {rows.map(([w, t, bg, a], i) => {
        const hero = i === 1;
        return <Rise key={w} a={a} box={[90, 460 + i * 322, 900, 290]} from={[i % 2 ? 300 : -300, 80]} tilt={[-1.5, 0, 1.5][i]} style={{padding: '36px 46px', opacity: lin(f, a, a + 7) * (hero ? 1 : 1 - 0.65 * dim), scale: String(hero ? 1 + 0.06 * glide(f, what) : 1 - 0.05 * dim), borderColor: hero && dim ? C.red : C.grey, borderWidth: 6, zIndex: hero ? 3 : 1}}><Review who={w} text={t} bg={bg} size={52} /></Rise>;
      })}
      <div style={{position: 'absolute', right: 70, top: 1030, rotate: '-4deg', zIndex: 4}}><Pill at={tell - 4} tone="bad" size={52}>No reply</Pill></div>
      <Note dark />
    </AbsoluteFill>
  );
};

/** 2. A brake light comes on, and a driver opens the reviews. */
export const Driver: React.FC = () => {
  const f = useCurrentFrame();
  const [br, op, one, pr, no, rep] = [at(1, 'brakes'), at(1, 'they'), at(1, 'one'), at(1, 'problem'), at(1, 'nobody'), at(1, 'replied')];
  const up = glide(f, op - 2);
  const on = lin(f, br - 4, br + 2) * (0.75 + 0.25 * Math.sin(f / 3));
  const scroll = glide(f, one - 4) * 236;
  return (
    <AbsoluteFill>
      <World i={1} />
      <Heads dark out top={118} size={165} items={[['someone needs their', 'Brakes fixed', 0, br], ['they open', 'Your reviews', op, at(1, 'reviews')], ['one customer had', 'A problem', one, pr], ['and nobody ever', 'Replied', no, rep]]} />
      <div style={{position: 'absolute', left: 540, top: 880, opacity: 1 - lin(f, op, op + 10), scale: String((0.8 + 0.2 * glide(f, -4)) * (1 - 0.3 * up))}}>
        <svg width="700" height="700" viewBox="-350 -350 700 700" style={{position: 'absolute', left: -350, top: -350, overflow: 'visible'}} fill="none" strokeLinecap="round">
          <circle r="330" fill="#0B2136" stroke="#1F4666" strokeWidth="8" />
          {Array.from({length: 31}, (_, n) => { const a = ((-210 + n * 8) * Math.PI) / 180; return <path key={n} d={`M${285 * Math.cos(a)} ${285 * Math.sin(a)} L${(n % 5 ? 262 : 245) * Math.cos(a)} ${(n % 5 ? 262 : 245) * Math.sin(a)}`} stroke="#5F87A8" strokeWidth={n % 5 ? 5 : 9} />; })}
          <g style={{filter: `drop-shadow(0 0 ${40 * on}px #FF5A4A)`}} stroke={interpolateColors(on, [0, 1], ['#27435C', '#FF5A4A'])} strokeWidth="16"><circle r="88" /><path d="M-118 -92 A150 150 0 0 0 -118 92 M118 -92 A150 150 0 0 1 118 92 M0 -44 V12" /><path d="M0 44 V45" strokeWidth="22" /></g>
        </svg>
      </div>
      {f >= op - 2 ? <div style={{...abs(200, 440, 680, 990), borderRadius: 84, background: '#02090F', padding: 20, boxSizing: 'border-box', border: '4px solid #2B4C6B', opacity: lin(f, op, op + 8), translate: `0 ${(1 - glide(f, op)) * 420}px`, boxShadow: '0 50px 110px rgba(0,0,0,.6)'}}>
        <div style={{position: 'relative', height: '100%', borderRadius: 66, overflow: 'hidden', background: '#F1F5F8'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150, background: '#fff', zIndex: 3, padding: '46px 44px', boxSizing: 'border-box', borderBottom: `3px solid ${C.grey}`, ...txt(50, 900)}}>Customer reviews</div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 180 - scroll, display: 'flex', flexDirection: 'column', gap: 26}}>
            {([['Priya', 'Friendly team, fair price.', '#8ED0FF'], ['Dana', HERO, GOLD], ['Marco', 'My car is quiet again. Thanks!', '#9BE3C4']] as const).map(([w, t, bg], i) => <div key={w} style={{background: '#fff', borderRadius: 40, padding: '30px 34px', border: `6px solid ${i === 1 && f >= pr ? C.red : 'transparent'}`}}><Review who={w} text={t} bg={bg} size={44} />
              {i === 1 ? <div style={{marginTop: 26, height: 128, borderRadius: 28, border: '5px dashed #B9C6D1', ...center, gap: 20, ...txt(42, 800, f >= rep - 2 ? C.red : '#8FA3B5'), opacity: lin(f, op + 6, op + 14), scale: String(1 + 0.06 * Math.sin(Math.PI * lin(f, rep - 2, rep + 8)))}}>{f >= rep - 2 ? <Tick bad size={52} on={snap(f, rep - 2)} /> : null}{f >= rep - 2 ? 'No reply, 3 weeks' : 'Reply from owner'}</div> : null}</div>)}
          </div>
        </div>
      </div> : null}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 3. SCRIPT scene 2: each problem drains customer confidence. */
export const Drain: React.FC = () => {
  const f = useCurrentFrame();
  const t = [at(2, 'unanswered'), at(2, 'unresolved'), at(2, 'inconsistent')];
  const we = at(2, 'weaken');
  const level = 0.92 - 0.2 * glide(f, t[0] + 9) - 0.2 * glide(f, t[1] + 9) - 0.16 * glide(f, t[2] + 9) - 0.2 * glide(f, we);
  const y = 300 - level * 600;
  const wave = (k: number, s: number) => `M-340 ${y} ${Array.from({length: 18}, (_, n) => `L${-340 + n * 40} ${(y + 16 * Math.sin(n * 0.7 + f / s + k)).toFixed(1)}`).join(' ')} L340 340 L-340 340 Z`;
  const jolt = [...t.map((x) => x + 7), we].reduce((a, h) => a + (f >= h ? Math.exp(-(f - h) / 5) * Math.sin((f - h) * 1.5) * 18 : 0), 0);
  return (
    <AbsoluteFill>
      <World i={2} />
      <Heads dark out top={118} size={160} items={[['the problem:', 'Unanswered', -6, t[0] + 3], ['or', 'Unresolved', t[1] - 2, t[1]], ['or', 'Inconsistent', t[2] - 3, t[2]], ['this can weaken', 'Confidence', at(2, 'can'), at(2, 'confidence')]]} />
      <svg width="720" height="720" viewBox="-360 -360 720 720" style={{position: 'absolute', left: 180 + jolt, top: 450, overflow: 'visible', opacity: lin(f, -4, 6), scale: String(0.8 + 0.2 * glide(f, -4))}}>
        <defs><clipPath id="conf"><circle r="296" /></clipPath></defs>
        <circle r="320" fill="#0B2136" stroke="#2B5E88" strokeWidth="10" /><path d="M-210 236 L-290 350 L-110 290 Z" fill="#0B2136" stroke="#2B5E88" strokeWidth="10" strokeLinejoin="round" /><circle r="312" fill="#0B2136" />
        <g clipPath="url(#conf)"><path d={wave(2, 9)} fill="#0A6FB5" /><path d={wave(0, 7)} fill={interpolateColors(level, [0.15, 0.6], ['#D92D20', '#0099FF'])} /></g>
        <text textAnchor="middle" y="-6" fontFamily={fontFamily} fontWeight="900" fontSize="74" fill="#fff" letterSpacing="-2">Customer</text><text textAnchor="middle" y="74" fontFamily={fontFamily} fontWeight="900" fontSize="74" fill="#fff" letterSpacing="-2">confidence</text>
      </svg>
      {['No reply', 'Still not fixed', 'Mixed answers'].map((l, i) => { const p = glide(f, t[i] - 2); return f >= t[i] - 2 ? <div key={l} style={{...center, position: 'absolute', left: [70, 570, 290][i], top: [1080, 1140, 1290][i], height: 116, padding: '0 44px', borderRadius: 70, background: C.red, ...txt(50, 900, '#fff'), whiteSpace: 'nowrap', opacity: lin(f, t[i] - 2, t[i] + 3), translate: `${(1 - p) * [-400, 400, 0][i]}px ${(1 - p) * [0, 0, 300][i]}px`, rotate: `${[-5, 4, -2][i]}deg`}}>{l}</div> : null; })}
      <Note dark />
    </AbsoluteFill>
  );
};

/** 4. ADDED trend: the same reply pasted three times, and half of the readers turn away. */
export const Paste: React.FC = () => {
  const f = useCurrentFrame();
  const [cp, dont, s, gen, half] = [at(3, 'copy-paste'), at(3, 'don'), at(3, 'in'), at(3, 'generic'), at(3, 'half')];
  const up = glide(f, s - 2);
  const off = tw(f, half - 2, half + 16);
  return (
    <AbsoluteFill>
      <World i={3} />
      <Heads dark out top={118} size={165} items={[['this does not help:', 'Copy-paste', -4, cp], ['in a US survey', 'Half put off', s, half]]} />
      {([['Dana', HERO], ['Leo', 'The bill was higher than my quote.'], ['Priya', 'Friendly team, fair price.']] as const).map(([w, t], i) => {
        const a = cp + 2 + i * 9;
        return <div key={w} style={{...card, ...abs(90, 450 + i * 320, 900, 296), boxSizing: 'border-box', padding: '28px 40px', opacity: lin(f, i * 3 - 4, i * 3 + 4) * (1 - up), translate: `0 ${(1 - glide(f, i * 3 - 4)) * 160 - up * 200}px`}}>
          <Review who={w} text={t} size={40} />
          <div style={{...center, justifyContent: 'flex-start', marginTop: 20, height: 84, borderRadius: 26, padding: '0 30px', background: f >= dont ? '#FBE3E1' : '#E3EAF0', ...txt(40, 800, f >= dont ? C.red : C.slate), opacity: lin(f, a, a + 2), scale: String(1.25 - 0.25 * snap(f, a))}}>Thanks for your feedback.</div>
        </div>;
      })}
      {f >= s - 2 ? <>
        <div style={{...card, ...abs(90, 460, 900, 850), boxSizing: 'border-box', background: 'rgba(8,28,48,.95)', borderColor: '#1F4666', opacity: lin(f, s, s + 8), translate: `0 ${(1 - up) * 260}px`}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', padding: '50px 40px 0', rowGap: 34}}>
            {Array.from({length: 10}, (_, i) => { const lost = i % 2 === 1 ? off : 0; return <div key={i} style={{...center, translate: `0 ${lost * 26}px`, opacity: 1 - 0.55 * lost}}><svg width="128" height="150" viewBox="0 0 24 28" style={{scale: `${1 - 2 * Math.min(0.5, lost * 0.5) * 0.16} 1`}}><circle cx="12" cy="8" r="6.4" fill={interpolateColors(lost, [0, 1], ['#59C8FF', '#D92D20'])} /><path d="M1 28 C1 19 5 17 12 17 S23 19 23 28 Z" fill={interpolateColors(lost, [0, 1], ['#59C8FF', '#D92D20'])} />{lost < 0.5 ? <path d="M9.4 9.4 Q12 12 14.6 9.4 M9.6 6.6 V6.8 M14.4 6.6 V6.8" stroke={C.night} strokeWidth="1.3" fill="none" strokeLinecap="round" /> : null}</svg></div>; })}
          </div>
          <div style={{...center, gap: 30, marginTop: 56}}><Odometer to={50} at={half - 6} frames={18} suffix="%" style={{fontSize: 190, color: C.ice}} /></div>
          <div style={{textAlign: 'center', ...txt(46, 800, C.ice), opacity: lin(f, gen, gen + 8)}}>put off by generic replies</div>
        </div>
        <div style={{...abs(90, 1340, 430, 88), borderRadius: 18, overflow: 'hidden', background: '#fff', opacity: lin(f, s + 8, s + 16)}}><Img src={staticFile('ReviewWall/source.jpg')} style={{width: '100%'}} /></div>
        <div style={{position: 'absolute', left: 550, top: 1346, ...txt(30, 700, '#C4D7E6'), opacity: lin(f, s + 8, s + 16)}}>Source: BrightLocal survey,<br />US adults</div>
      </> : <Note dark />}
    </AbsoluteFill>
  );
};

/** 5. SCRIPT scene 3: the wall behind turns from waiting to answered. */
const ICONS = {
  listen: ['M30 40 A20 20 0 0 1 70 40 C70 56 56 56 56 70 A11 11 0 0 1 36 72', 'M42 42 A8 8 0 0 1 58 42 C58 50 50 50 50 58'],
  reply: ['M16 22 H84 V68 H46 L28 84 V68 H16 Z', 'M32 40 H68', 'M32 52 H56'],
  grow: ['M18 78 L40 54 L54 66 L82 30', 'M62 30 H82 V50'],
  eye: ['M10 50 C28 22 72 22 90 50 C72 78 28 78 10 50 Z', 'M50 38 A12 12 0 1 1 49.9 38'],
  flow: ['M16 24 H44 V44 H16 Z', 'M56 56 H84 V76 H56 Z', 'M44 34 H70 V56'],
  voice: ['M20 40 V60 H34 L54 76 V24 L34 40 Z', 'M66 38 A16 16 0 0 1 66 62', 'M76 28 A30 30 0 0 1 76 72'],
};
export const Means: React.FC = () => {
  const f = useCurrentFrame();
  const a = [at(4, 'listening'), at(4, 'responding'), at(4, 'improving')];
  const ch = at(4, 'digital');
  const items: [string, string, string[]][] = [['Listen', 'to feedback', ICONS.listen], ['Respond', 'professionally', ICONS.reply], ['Improve', 'how you communicate', ICONS.grow]];
  return (
    <AbsoluteFill>
      <World i={4} />
      <Heads out top={118} size={165} items={[['reputation management means', 'Listening', 0, a[0]], ['then', 'Responding', a[1] - 2, a[1]], ['and always', 'Improving', a[2] - 3, a[2]], ['on all your', 'Channels', at(4, 'across'), at(4, 'channels')]]} />
      {items.map(([t, s, d], i) => f >= a[i] - 4 ? <Rise key={t} a={a[i] - 4} box={[110, 470 + i * 246, 860, 218]} from={[i % 2 ? 300 : -300, 0]} style={{borderRadius: 110, display: 'flex', alignItems: 'center', gap: 44, padding: '0 34px'}}><div style={{...center, width: 158, height: 158, borderRadius: 158, background: C.night, flexShrink: 0}}><DotDraw paths={d} at={a[i] - 2} size={96} color={C.cyan} /></div><div><div style={txt(72, 900)}>{t}</div><div style={txt(42, 700, C.slate)}>{s}</div></div></Rise> : null)}
      <div style={{position: 'absolute', top: 1254, left: 0, right: 0, ...center, gap: 22}}>{['Reviews', 'Email', 'Phone', 'Social'].map((c, i) => { const s = ch + i * 5; return <div key={c} style={{...center, height: 108, padding: '0 36px', borderRadius: 60, background: C.blue, ...txt(44, 900, C.night), opacity: lin(f, s, s + 3), scale: String(snap(f, s))}}>{c}</div>; })}</div>
    </AbsoluteFill>
  );
};

/** 6. SCRIPT scene 3 shot direction: one piece of feedback goes through every step. */
export const Path: React.FC = () => {
  const f = useCurrentFrame();
  const s = [at(5, 'sort'), at(5, 'answer'), at(5, 'fix'), at(5, 'learn')];
  const steps: [string, string][] = [['Sort it', 'Topic: waiting time'], ['Answer it', 'A personal reply'], ['Fix it', 'Call the customer back'], ['Learn from it', 'New rule: text if we run late']];
  const y = hop(f, [[0, 452], ...s.map((a, i) => [a - 4, 640 + i * 208] as [number, number])], glide);
  return (
    <AbsoluteFill>
      <World i={5} />
      <Heads out top={118} size={165} mark={4} items={[['every piece of feedback takes', 'One path', 0, at(5, 'path')], ['first', 'Sort it', s[0] - 3, s[0]], ['then', 'Answer it', s[1] - 3, s[1]], ['then', 'Fix it', s[2] - 3, s[2]], ['and always', 'Learn', at(5, 'and'), s[3]]]} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}><path d="M180 520 V1390" stroke="#C6D6E2" strokeWidth="14" strokeLinecap="round" /><path d={`M180 520 V${Math.max(521, y + 90)}`} stroke={C.blue} strokeWidth="14" strokeLinecap="round" /></svg>
      {steps.map(([t, d], i) => { const on = f >= s[i]; return <div key={t} style={{...card, ...abs(280, 632 + i * 208, 710, 178), boxSizing: 'border-box', borderWidth: 6, borderColor: on ? C.blue : C.grey, padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: lin(f, 4 + i * 4, 12 + i * 4), scale: String(1 + 0.05 * Math.sin(Math.PI * lin(f, s[i], s[i] + 10)))}}><div><div style={txt(58, 900, on ? C.navy : '#8FA3B5')}>{t}</div>{on ? <div style={{...txt(38, 700, C.slate), opacity: lin(f, s[i] + 4, s[i] + 12)}}>{d}</div> : null}</div>{on ? <Tick size={74} on={snap(f, s[i] + 3)} /> : null}</div>; })}
      <div style={{...center, position: 'absolute', left: 90, top: y, width: 180, height: 150, borderRadius: '50px 50px 50px 10px', background: GOLD, boxShadow: '0 24px 50px rgba(10,26,44,.28)', scale: String(snap(f, 0))}}><svg width="110" height="70" viewBox="0 0 110 70" stroke={C.night} strokeWidth="13" strokeLinecap="round"><path d="M10 12 H100 M10 35 H84 M10 58 H56" /></svg></div>
      <div style={{position: 'absolute', left: 280, top: 456, width: 710, boxSizing: 'border-box', padding: '20px 36px', borderRadius: 40, background: '#fff', border: `4px solid ${GOLD}`, ...txt(42, 800), opacity: lin(f, 4, 12) * (1 - lin(f, s[0] - 6, s[0]))}}>“{HERO}”</div>
      <Note />
    </AbsoluteFill>
  );
};

/** 7. SCRIPT scene 4: the four services around the brand. */
export const Four: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(6, 'support');
  const s = glide(f, g - 4);
  const items: [string, string, number, string[]][] = [['Review', 'monitoring', at(6, 'monitoring') - 6, ICONS.eye], ['Personalised', 'responses', at(6, 'personalised'), ICONS.reply], ['Feedback', 'workflows', at(6, 'customer'), ICONS.flow], ['Consistent', 'communication', at(6, 'consistent'), ICONS.voice]];
  return (
    <AbsoluteFill>
      <World i={6} />
      <Heads out top={118} size={165} items={[['at AI Growth Pilot', 'We support', at(6, 'at'), g]]} />
      {items.map(([a, b, t, d], i) => f >= t ? <React.Fragment key={a}><Connector d={`M540 950 L${i % 2 ? 770 : 310} ${i > 1 ? 1200 : 700}`} at={t - 2} dot={false} /><Rise a={t} box={[i % 2 ? 555 : 85, i > 1 ? 1112 : 462, 440, 300]} from={[i % 2 ? 160 : -160, i > 1 ? 100 : -100]} style={{borderWidth: 5, borderColor: C.blue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}><DotDraw paths={d} at={t} size={104} /><div style={{textAlign: 'center', ...txt(50, 900), lineHeight: 1.08}}>{a}<br />{b}</div></Rise></React.Fragment> : null)}
      <div style={{...center, position: 'absolute', left: 540 - mix(840, 400, s) / 2, top: 937 - mix(660, 310, s) / 2, width: mix(840, 400, s), height: mix(660, 310, s), borderRadius: mix(70, 44, s), background: C.night, overflow: 'hidden', boxShadow: '0 40px 90px rgba(6,20,35,.4)', opacity: lin(f, 0, 7)}}><Logo w={mix(700, 330, s)} /></div>
    </AbsoluteFill>
  );
};

/** 8. Monitoring: messages from every channel land in one inbox. */
export const Inbox: React.FC = () => {
  const f = useCurrentFrame();
  const a0 = at(7, 'every');
  const [one, no, mi] = [at(7, 'one'), at(7, 'nothing'), at(7, 'missed')];
  const rows: [string, string, string, string][] = [['Review', 'Dana', HERO, GOLD], ['Email', 'Leo', 'Can you explain my bill?', '#9BB8FF'], ['Social', 'Marco', 'My car is quiet again. Thanks!', '#9BE3C4'], ['Phone', 'Ana', 'Is my part here yet?', '#FFB8A8']];
  return (
    <AbsoluteFill>
      <World i={7} />
      <Heads out top={118} size={165} items={[['monitoring means every', 'New review', 0, at(7, 'new')], ['lands in', 'One place', at(7, 'lands'), one], ['so nothing gets', 'Missed', no - 2, mi]]} />
      <Rise a={-4} box={[70, 450, 940, 980]} style={{overflow: 'hidden'}}>
        <div style={{height: 128, background: C.night, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', ...txt(52, 900, C.ice)}}>Your inbox<span style={{...center, minWidth: 84, height: 72, borderRadius: 50, padding: '0 22px', boxSizing: 'border-box', background: C.cyan, ...txt(44, 900, C.night)}}>{rows.filter((_, i) => f >= a0 + i * 13 + 6).length} new</span></div>
      </Rise>
      {rows.map(([ch, w, t, bg], i) => { const s = a0 + i * 13; const p = glide(f, s); return f >= s ? <div key={ch} style={{position: 'absolute', left: mix([-500, 1100, -500, 1100][i], 100, p), top: mix([300, 500, 1300, 1500][i], 604 + i * 202, p), width: 880, height: 184, borderRadius: 34, background: '#F1F6FA', border: `5px solid ${f >= mi - 4 + i * 3 ? C.cyan : C.grey}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28, padding: '0 32px', rotate: `${(1 - p) * [-20, 18, 16, -14][i]}deg`, filter: speedBlur((x) => 1000 * glide(x, s), f, 0.08, 10), boxShadow: '0 20px 44px rgba(10,26,44,.14)'}}>
        <Face l={w[0]} size={90} bg={bg} /><div style={{flex: 1}}><div style={{display: 'flex', gap: 18, alignItems: 'center', ...txt(38, 900)}}>{w}<span style={{padding: '4px 20px', borderRadius: 30, background: C.blue, ...txt(30, 800, C.night)}}>{ch}</span></div><div style={{marginTop: 8, ...txt(38, 700, '#41566A')}}>{t}</div></div>{f >= mi - 4 + i * 3 ? <Tick size={62} on={snap(f, mi - 4 + i * 3)} /> : null}
      </div> : null; })}
      <Note />
    </AbsoluteFill>
  );
};

/** 9. A personal reply, and a person approves it. */
export const Approve: React.FC = () => {
  const f = useCurrentFrame();
  const [wr, th, you, ap, se, go] = [at(8, 'written'), at(8, 'that'), at(8, 'you'), at(8, 'approve'), at(8, 'sensitive'), at(8, 'go')];
  const press = lin(f, ap + 4, ap + 16);
  const ok = press >= 0.5;
  const sent = glide(f, go);
  return (
    <AbsoluteFill>
      <World i={8} />
      <Heads out top={118} size={165} items={[['personalised means a reply', 'Written', 0, wr], ['for', 'That customer', at(8, 'for'), th], ['and', 'You approve', at(8, 'and'), ap], ['the', 'Sensitive ones', at(8, 'the'), se]]} />
      <Rise a={-4} box={[90, 460, 860, 270]} from={[-300, 0]} style={{padding: '34px 42px'}}><Review who="Dana" text={HERO} size={48} /></Rise>
      <Rise a={at(8, 'reply') - 6} box={[130, 770, 860, 420]} from={[300, 0]} style={{background: C.night, borderColor: ok ? C.cyan : '#2B5E88', borderWidth: 6, padding: '36px 44px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...txt(38, 800, C.cyan)}}>{f >= go ? 'Reply sent' : 'Reply draft'}<span style={{padding: '8px 26px', borderRadius: 40, background: ok ? C.cyan : GOLD, ...txt(34, 900, C.night), opacity: lin(f, you - 6, you), scale: String(snap(f, ok ? ap + 10 : you - 6))}}>{ok ? 'Approved' : 'Needs your OK'}</span></div>
        <div style={{marginTop: 24, ...txt(48, 700, C.ice), lineHeight: 1.3}}>{typed(REPLY, f, at(8, 'reply'), 2)}</div>
      </Rise>
      {f >= you - 6 ? <div style={{...center, gap: 22, ...abs(230, 1246, 620, 140), borderRadius: 80, background: ok ? C.cyan : C.blue, ...txt(58, 900, C.night), scale: String(snap(f, you - 6) * (1 - 0.07 * Math.sin(Math.PI * press)) * (1 + 0.05 * Math.sin(Math.PI * Math.min(1, sent)))), boxShadow: '0 24px 50px rgba(10,26,44,.25)'}}>{ok ? <Tick size={64} /> : null}{f >= go ? 'Sent' : ok ? 'Approved' : 'Approve'}</div> : null}
      {f >= you - 4 && f < go ? <Cursor x={hop(f, [[0, 1000], [you, 720]], glide)} y={hop(f, [[0, 1650], [you, 1330]], glide)} press={press} /> : null}
      <Note />
    </AbsoluteFill>
  );
};

/** 10. An owner, a date, and one voice everywhere. */
export const Board: React.FC = () => {
  const f = useCurrentFrame();
  const [ow, da, br, one, ev] = [at(9, 'owner'), at(9, 'date'), at(9, 'your'), at(9, 'one'), at(9, 'every')];
  const up = glide(f, br - 4);
  const cell = (l: string, v: string, a: number, x: number) => <div style={{position: 'absolute', left: x, top: 236, width: 386, height: 176, borderRadius: 34, boxSizing: 'border-box', padding: '26px 32px', border: f >= a ? `5px solid ${C.blue}` : '5px dashed #B9C6D1', background: f >= a ? '#E6F5FF' : '#fff', scale: String(1 + 0.06 * Math.sin(Math.PI * lin(f, a, a + 10)))}}><div style={txt(34, 800, C.slate)}>{l}</div><div style={{...txt(58, 900), opacity: lin(f, a, a + 5)}}>{v}</div></div>;
  return (
    <AbsoluteFill>
      <World i={9} />
      <Heads out top={118} size={165} items={[['a workflow gives each concern', 'An owner', 0, ow], ['and', 'A date', at(9, 'and'), da], ['and your brand keeps', 'One voice', at(9, 'and', 1), one], ['on', 'Every channel', at(9, 'on'), ev]]} />
      <Rise a={-4} box={[90, mix(600, 450, up), 900, 460]} style={{padding: '40px 44px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><Face l="D" size={100} /><div><div style={txt(48, 900)}>Late job, no update</div><div style={txt(36, 700, C.slate)}>Concern from Dana</div></div></div>
        {cell('Owner', 'Sam', ow, 44)}{cell('Follow up by', 'Friday', da, 462)}
      </Rise>
      {['Reviews', 'Email', 'Social'].map((c, i) => { const a = br + i * 7; const lit = f >= ev + i * 4; return f >= a ? <Rise key={c} a={a} box={[i % 2 ? 190 : 90, 940 + i * 168, 800, 148]} from={[i % 2 ? 300 : -300, 0]} style={{borderRadius: 60, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', background: C.night, borderColor: lit ? C.cyan : '#2B5E88', borderWidth: 5}}><span style={{...center, width: 170, height: 72, borderRadius: 40, background: lit ? C.cyan : C.blue, ...txt(36, 900, C.night)}}>{c}</span><span style={txt(44, 700, C.ice)}>Thank you for telling us.</span></Rise> : null; })}
      <Note />
    </AbsoluteFill>
  );
};

/** Clearview's inbox: the same four messages before and after. Each value 0..1 completes one column. */
const MAIL: [string, string, string, string][] = [['Dana', 'Waited two hours', 'Sam', GOLD], ['Leo', 'Bill was a surprise', 'Rosa', '#9BB8FF'], ['Ana', 'No call back', 'Sam', '#FFB8A8'], ['Marco', 'Quiet car, thanks!', 'Rosa', '#9BE3C4']];
const Clear: React.FC<{tidy?: number; owner?: number; reply?: number; follow?: number; drop?: (i: number) => number}> = ({tidy = 0, owner = 0, reply = 0, follow = 0, drop = () => 1}) => {
  const f = useCurrentFrame();
  const all = Math.min(tidy, owner, reply, follow);
  const chip = (t: string, p: number, bad: string) => <span style={{...center, flex: 1, height: 74, borderRadius: 24, boxSizing: 'border-box', background: p > 0.5 ? '#D9F6FF' : 'transparent', border: p > 0.5 ? `4px solid ${C.blue}` : '4px dashed #C3A29E', ...txt(32, 800, p > 0.5 ? C.navy : '#A4655E'), scale: String(1 + 0.08 * Math.sin(Math.PI * p))}}>{p > 0.5 ? t : bad}</span>;
  return (
    <>
      <div style={{position: 'absolute', left: 80, top: 440, width: 920, height: 96, borderRadius: 40, background: C.navy, display: 'flex', alignItems: 'center', padding: '0 40px', boxSizing: 'border-box', gap: 20, ...txt(46, 900, C.ice), opacity: Math.min(1, drop(0) * 2)}}><svg width="60" height="44" viewBox="0 0 60 44" fill="none" stroke={C.cyan} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M4 32 V22 L12 20 L20 8 H42 L50 20 L56 22 V32 Z" /><circle cx="17" cy="34" r="6" fill={C.navy} /><circle cx="44" cy="34" r="6" fill={C.navy} /></svg>Clearview Auto Care</div>
      {MAIL.map(([w, t, o, bg], i) => {
        const p = drop(i), m = 1 - tidy;
        return <div key={w} style={{...card, position: 'absolute', left: 80 + m * [-30, 46, -14, 34][i], top: 556 + i * 222 + m * [10, -8, 14, -4][i], width: 920, height: 204, boxSizing: 'border-box', padding: '20px 30px', borderWidth: 5, borderColor: all > 0.9 ? C.cyan : C.grey, rotate: `${m * [-3.2, 2.6, -1.8, 3][i] + m * Math.sin(f / 18 + i) * 0.4}deg`, opacity: Math.min(1, p * 2), translate: `${(1 - p) * [-300, 300, -300, 300][i]}px 0`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Face l={w[0]} size={66} bg={bg} /><span style={txt(44, 900)}>{t}</span></div>
          <div style={{display: 'flex', gap: 16, marginTop: 18}}>{chip(`Owner: ${o}`, owner, 'No owner')}{chip('Replied', reply, 'No reply')}{chip('Follow-up set', follow, 'No follow-up')}</div>
        </div>;
      })}
    </>
  );
};
export const Before: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={10} />
      <Heads out top={118} size={160} items={[['imagine', 'Clearview', 0, at(10, 'clearview')], ['with feedback that is', 'Scattered', at(10, 'with'), at(10, 'scattered')], ['and reviews left', 'Unanswered', at(10, 'and'), at(10, 'unanswered')]]} />
      <Clear drop={(i) => glide(f, 4 + i * 6)} />
      <div style={{position: 'absolute', right: 50, top: 420, rotate: '6deg', zIndex: 3}}><Pill at={at(10, 'reviews')} tone="bad" size={50}>Before</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};
export const After: React.FC = () => {
  const f = useCurrentFrame();
  const [e, o, r, u] = [at(11, 'every'), at(11, 'owner'), at(11, 'response'), at(11, 'follow-up')];
  const s = (a: number) => tw(f, a, a + 14);
  return (
    <AbsoluteFill>
      <World i={11} />
      <Heads out top={118} size={160} mark={3} items={[['now every concern has', 'An owner', 0, o], ['a thoughtful', 'Response', at(11, 'thoughtful') - 2, r], ['and a', 'Follow-up', at(11, 'and'), u], ['a more', 'Professional', at(11, 'creating'), at(11, 'professional')], ['customer', 'Experience', at(11, 'customer'), at(11, 'experience')]]} />
      <Clear tidy={glide(f, e - 2)} owner={s(o)} reply={s(r)} follow={s(u)} />
      <div style={{position: 'absolute', right: 50, top: 420, rotate: '6deg', zIndex: 3}}><Pill at={at(11, 'professional')} tone="good" size={50}>After</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 14. The criticism is never removed. It gets an answer. */
export const Stays: React.FC = () => {
  const f = useCurrentFrame();
  const [st, ch, an] = [at(12, 'stays'), at(12, 'changes'), at(12, 'answers')];
  return (
    <AbsoluteFill>
      <World i={12} />
      <Heads out top={118} size={165} mark={1} items={[['the honest criticism', 'Stays', 0, st], ['what changes is', 'The answer', at(12, 'what'), at(12, 'business')]]} />
      <Rise a={-2} box={[90, 470, 860, 320]} from={[-300, 0]} style={{padding: '44px 50px', borderWidth: 6, borderColor: f >= st ? GOLD : C.grey}}><Review who="Dana" text={HERO} size={56} /></Rise>
      <div style={{position: 'absolute', right: 90, top: 440, rotate: '5deg', zIndex: 3}}><Pill at={st} size={46}>Still here</Pill></div>
      <Rise a={ch - 2} box={[130, 830, 860, 420]} from={[300, 0]} style={{background: C.night, borderWidth: 6, borderColor: f >= an ? C.cyan : '#2B5E88', padding: '40px 48px', boxShadow: f >= an ? '0 0 90px rgba(0,200,255,.45)' : card.boxShadow}}><div style={{display: 'flex', alignItems: 'center', gap: 18, ...txt(40, 800, C.cyan)}}><Face l="S" size={62} bg={C.cyan} />Reply from Clearview</div><div style={{marginTop: 22, ...txt(48, 700, C.ice), lineHeight: 1.3}}>{typed(REPLY, f, ch, 2.4)}</div></Rise>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, ...center}}><Pill at={at(12, 'it')} tone="good" size={54}>Follow-up call done</Pill></div>
      <Note />
    </AbsoluteFill>
  );
};

/** 15. SCRIPT scene 6 and its call to action. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World i={13} />
      <Full><div style={{position: 'absolute', inset: 0, background: C.night, opacity: 0.9 * lin(f, 0, 14)}} /></Full>
      <div style={{position: 'absolute', top: 110, left: 230, opacity: lin(f, 6, 16), scale: String(0.92 + 0.08 * glide(f, 6))}}><Logo w={620} /></div>
      <Heads dark top={620} size={165} mark={2} items={[['your reputation is your digital', 'Impression', 0, at(13, 'impression')], ['protect it and', 'Strengthen it', at(13, 'protect'), at(13, 'strengthen')], ['through feedback', 'Build trust', at(13, 'build') - 2, at(13, 'trust')]]} />
      <CommentBox word="TRUST" from={at(13, 'comment')} typeAt={at(13, 'trust', 1)} />
    </AbsoluteFill>
  );
};
